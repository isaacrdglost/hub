import "server-only";
import { and, asc, eq, inArray, max, notInArray, sql } from "drizzle-orm";
import type { z } from "zod";
import { getDb, type Database } from "@/lib/db";
import { deliverables, events, projects, runs, stages, tasks, type Deliverable, type Project, type Task } from "@/lib/db/schema";
import { DELIVERABLE_STATUSES, FLOWS, type DeliverableStatus, type FlowKey } from "./constants";
import type {
  deliverableInput,
  deliverablePatch,
  eventInput,
  projectInput,
  projectPatch,
  stagesInput,
  taskInput,
  taskPatch,
} from "./validation";

type Actor = string;

export class NotFoundError extends Error {}

export async function createProject(input: z.output<typeof projectInput>, actor: Actor): Promise<Project> {
  const db = await getDb();
  return db.transaction(async (tx) => {
    const [project] = await tx.insert(projects).values(input).returning();
    const names = FLOWS[input.flow as FlowKey].stages;
    await tx.insert(stages).values(
      names.map((name, position) => ({
        projectId: project.id,
        name,
        position,
        isDone: position === names.length - 1,
      })),
    );
    await log(tx, { projectId: project.id, kind: "project_created", actor, message: `Criou o projeto ${project.name}` });
    return project;
  });
}

export async function updateProject(id: string, patch: z.output<typeof projectPatch>, actor: Actor): Promise<void> {
  const db = await getDb();
  const [project] = await db
    .update(projects)
    .set({ ...patch, updatedAt: new Date() })
    .where(eq(projects.id, id))
    .returning();
  if (!project) throw new NotFoundError("Projeto não encontrado.");
  await log(db, { projectId: id, kind: "project_updated", actor, message: `Atualizou o projeto ${project.name}` });
}

export async function deleteProject(id: string): Promise<void> {
  const db = await getDb();
  await db.delete(projects).where(eq(projects.id, id));
}

/**
 * Replaces the project's flow. Tasks in removed stages move to the first
 * remaining stage, so editing the flow never deletes work.
 */
export async function replaceStages(
  projectId: string,
  input: z.output<typeof stagesInput>,
  actor: Actor,
): Promise<void> {
  const db = await getDb();
  await db.transaction(async (tx) => {
    const kept = input.filter((s) => s.id).map((s) => s.id as string);
    const saved: string[] = [];

    for (const [position, stage] of input.entries()) {
      if (stage.id) {
        await tx
          .update(stages)
          .set({ name: stage.name, isDone: stage.isDone, position })
          .where(and(eq(stages.id, stage.id), eq(stages.projectId, projectId)));
        saved.push(stage.id);
      } else {
        const [created] = await tx
          .insert(stages)
          .values({ projectId, name: stage.name, isDone: stage.isDone, position })
          .returning({ id: stages.id });
        saved.push(created.id);
      }
    }

    const removed = await tx
      .select({ id: stages.id })
      .from(stages)
      .where(and(eq(stages.projectId, projectId), kept.length ? notInArray(stages.id, kept) : undefined));
    const removedIds = removed.map((r) => r.id).filter((id) => !saved.includes(id));

    if (removedIds.length > 0) {
      const target = saved[0];
      const base = await nextPosition(tx, target);
      await tx
        .update(tasks)
        .set({ stageId: target, position: sql`${base} + ${tasks.position}` })
        .where(and(eq(tasks.projectId, projectId), inArray(tasks.stageId, removedIds)));
      await tx.delete(stages).where(inArray(stages.id, removedIds));
    }

    await tx.update(projects).set({ updatedAt: new Date() }).where(eq(projects.id, projectId));
    await log(tx, { projectId, kind: "flow_updated", actor, message: "Editou o fluxo do projeto" });
  });
}

export async function createTask(input: z.output<typeof taskInput>, actor: Actor): Promise<Task> {
  const db = await getDb();
  return db.transaction(async (tx) => {
    const stageId = input.stageId ?? (await firstStage(tx, input.projectId));
    const [stage] = await tx
      .select()
      .from(stages)
      .where(and(eq(stages.id, stageId), eq(stages.projectId, input.projectId)));
    if (!stage) throw new NotFoundError("Etapa não encontrada neste projeto.");

    const [task] = await tx
      .insert(tasks)
      .values({ ...input, agent: input.agent ?? null, stageId, position: await nextPosition(tx, stageId) })
      .returning();
    await touchProject(tx, input.projectId);
    await log(tx, {
      projectId: input.projectId,
      taskId: task.id,
      kind: "task_created",
      actor,
      message: `Criou a tarefa ${task.title} em ${stage.name}`,
    });
    return task;
  });
}

export async function updateTask(id: string, patch: z.output<typeof taskPatch>, actor: Actor): Promise<Task> {
  const db = await getDb();
  return db.transaction(async (tx) => {
    const [current] = await tx.select().from(tasks).where(eq(tasks.id, id));
    if (!current) throw new NotFoundError("Tarefa não encontrada.");

    const moving = patch.stageId !== undefined && patch.stageId !== current.stageId;
    const stage = moving ? await stageInProject(tx, patch.stageId as string, current.projectId) : null;

    const [task] = await tx
      .update(tasks)
      .set({
        ...patch,
        ...(moving ? { position: await nextPosition(tx, patch.stageId as string) } : {}),
        updatedAt: new Date(),
      })
      .where(eq(tasks.id, id))
      .returning();
    await touchProject(tx, current.projectId);
    await log(tx, {
      projectId: current.projectId,
      taskId: id,
      kind: moving ? "task_moved" : "task_updated",
      actor,
      message: moving ? `Moveu ${task.title} para ${stage?.name}` : `Editou a tarefa ${task.title}`,
    });
    return task;
  });
}

export async function moveTask(taskId: string, stageId: string, position: number, actor: Actor): Promise<void> {
  const db = await getDb();
  await db.transaction(async (tx) => {
    const [current] = await tx.select().from(tasks).where(eq(tasks.id, taskId));
    if (!current) throw new NotFoundError("Tarefa não encontrada.");
    const stage = await stageInProject(tx, stageId, current.projectId);

    await tx.update(tasks).set({ stageId, position, updatedAt: new Date() }).where(eq(tasks.id, taskId));
    await touchProject(tx, current.projectId);
    if (stageId !== current.stageId) {
      await log(tx, {
        projectId: current.projectId,
        taskId,
        kind: "task_moved",
        actor,
        message: `Moveu ${current.title} para ${stage.name}`,
      });
    }
  });
}

export async function deleteTask(id: string, actor: Actor): Promise<void> {
  const db = await getDb();
  const [task] = await db.delete(tasks).where(eq(tasks.id, id)).returning();
  if (!task) return;
  await log(db, { projectId: task.projectId, kind: "task_deleted", actor, message: `Excluiu a tarefa ${task.title}` });
}

/* Deliverables */

export async function createDeliverable(input: z.output<typeof deliverableInput>, actor: Actor): Promise<Deliverable> {
  const db = await getDb();
  return db.transaction(async (tx) => {
    const task = await taskById(tx, input.taskId);
    const [row] = await tx
      .select({ value: max(deliverables.position) })
      .from(deliverables)
      .where(eq(deliverables.taskId, input.taskId));
    const [deliverable] = await tx
      .insert(deliverables)
      .values({ ...input, author: actor, position: (row?.value ?? -1) + 1 })
      .returning();
    await touchProject(tx, task.projectId);
    await log(tx, {
      projectId: task.projectId,
      taskId: task.id,
      kind: "deliverable_created",
      actor,
      message: `Entregou ${deliverable.title} em ${task.title}`,
    });
    return deliverable;
  });
}

export async function updateDeliverable(
  id: string,
  patch: z.output<typeof deliverablePatch>,
  actor: Actor,
): Promise<Deliverable> {
  const db = await getDb();
  return db.transaction(async (tx) => {
    const [current] = await tx.select().from(deliverables).where(eq(deliverables.id, id));
    if (!current) throw new NotFoundError("Entrega não encontrada.");
    const task = await taskById(tx, current.taskId);
    const [deliverable] = await tx
      .update(deliverables)
      .set({ ...patch, updatedAt: new Date() })
      .where(eq(deliverables.id, id))
      .returning();
    const statusChanged = patch.status !== undefined && patch.status !== current.status;
    await touchProject(tx, task.projectId);
    await log(tx, {
      projectId: task.projectId,
      taskId: task.id,
      kind: "deliverable_updated",
      actor,
      message: statusChanged
        ? `Marcou ${deliverable.title} como ${DELIVERABLE_STATUSES[deliverable.status as DeliverableStatus]}`
        : `Atualizou a entrega ${deliverable.title}`,
    });
    return deliverable;
  });
}

export async function deleteDeliverable(id: string, actor: Actor): Promise<void> {
  const db = await getDb();
  await db.transaction(async (tx) => {
    const [deliverable] = await tx.delete(deliverables).where(eq(deliverables.id, id)).returning();
    if (!deliverable) return;
    const task = await taskById(tx, deliverable.taskId);
    await log(tx, {
      projectId: task.projectId,
      taskId: task.id,
      kind: "deliverable_deleted",
      actor,
      message: `Excluiu a entrega ${deliverable.title}`,
    });
  });
}

export async function addEvent(input: z.output<typeof eventInput>): Promise<void> {
  const db = await getDb();
  await log(db, input);
}

/* Claude Code hooks */

export interface HookInput {
  event: "SessionStart" | "UserPromptSubmit" | "Stop" | "SessionEnd";
  sessionId: string;
  location: string;
  prompt?: string;
  reply?: string;
}

const TITLE_LENGTH = 80;

export async function recordHook(input: HookInput): Promise<void> {
  const db = await getDb();
  const now = new Date();
  const status = input.event === "UserPromptSubmit" ? "working" : input.event === "SessionEnd" ? "ended" : "waiting";

  await db.transaction(async (tx) => {
    let [run] = await tx.select().from(runs).where(eq(runs.sessionId, input.sessionId));
    if (!run) {
      [run] = await tx
        .insert(runs)
        .values({ sessionId: input.sessionId, location: input.location, status })
        .returning();
    }

    const isFirstPrompt = input.event === "UserPromptSubmit" && run.title === "Nova sessão" && input.prompt;
    await tx
      .update(runs)
      .set({
        status,
        lastActivityAt: now,
        endedAt: status === "ended" ? now : null,
        ...(input.location ? { location: input.location } : {}),
        ...(isFirstPrompt ? { title: summarize(input.prompt as string, TITLE_LENGTH) } : {}),
      })
      .where(eq(runs.id, run.id));

    if (input.event === "UserPromptSubmit" && input.prompt) {
      await log(tx, { runId: run.id, kind: "prompt", actor: "user", message: input.prompt });
    } else if (input.event === "Stop" && input.reply) {
      await log(tx, { runId: run.id, kind: "reply", actor: "claude", message: input.reply });
    }
  });
}

/* Helpers */

type Tx = Parameters<Parameters<Database["transaction"]>[0]>[0] | Database;

async function log(
  tx: Tx,
  event: { kind: string; actor: string; message: string; projectId?: string; taskId?: string; runId?: string },
): Promise<void> {
  await tx.insert(events).values(event);
}

async function taskById(tx: Tx, id: string): Promise<Task> {
  const [task] = await tx.select().from(tasks).where(eq(tasks.id, id));
  if (!task) throw new NotFoundError("Tarefa não encontrada.");
  return task;
}

async function nextPosition(tx: Tx, stageId: string): Promise<number> {
  const [row] = await tx.select({ value: max(tasks.position) }).from(tasks).where(eq(tasks.stageId, stageId));
  return (row?.value ?? 0) + 1;
}

async function firstStage(tx: Tx, projectId: string): Promise<string> {
  const [stage] = await tx
    .select({ id: stages.id })
    .from(stages)
    .where(eq(stages.projectId, projectId))
    .orderBy(asc(stages.position))
    .limit(1);
  if (!stage) throw new NotFoundError("Projeto sem etapas.");
  return stage.id;
}

async function stageInProject(tx: Tx, stageId: string, projectId: string) {
  const [stage] = await tx
    .select()
    .from(stages)
    .where(and(eq(stages.id, stageId), eq(stages.projectId, projectId)));
  if (!stage) throw new NotFoundError("Etapa não encontrada neste projeto.");
  return stage;
}

async function touchProject(tx: Tx, projectId: string): Promise<void> {
  await tx.update(projects).set({ updatedAt: new Date() }).where(eq(projects.id, projectId));
}

function summarize(text: string, length: number): string {
  const line = text.replace(/\s+/g, " ").trim();
  return line.length <= length ? line : `${line.slice(0, length - 1).trimEnd()}…`;
}
