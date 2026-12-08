import "server-only";
import { and, asc, desc, eq, ilike, inArray, ne, sql } from "drizzle-orm";
import { connection } from "next/server";
import { getDb } from "@/lib/db";
import {
  deliverables,
  events,
  projects,
  runs,
  stages,
  tasks,
  type Deliverable,
  type HubEvent,
  type Project,
  type Run,
  type Stage,
  type Task,
} from "@/lib/db/schema";

export interface ProjectSummary extends Project {
  totalTasks: number;
  doneTasks: number;
  inProgressTasks: number;
}

export interface Board {
  project: Project;
  stages: Stage[];
  tasks: Task[];
  deliverables: Deliverable[];
}

export interface ActiveTask extends Task {
  projectName: string;
  stageName: string;
}

export interface EventWithContext extends HubEvent {
  projectName: string | null;
  taskTitle: string | null;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function listProjects(): Promise<ProjectSummary[]> {
  await connection();
  const db = await getDb();

  const counts = db
    .select({
      projectId: tasks.projectId,
      total: sql<number>`count(*)::int`.as("total"),
      done: sql<number>`count(*) filter (where ${stages.isDone})::int`.as("done"),
      inProgress: sql<number>`count(*) filter (where not ${stages.isDone} and ${stages.position} > 0)::int`.as(
        "in_progress",
      ),
    })
    .from(tasks)
    .innerJoin(stages, eq(tasks.stageId, stages.id))
    .groupBy(tasks.projectId)
    .as("counts");

  const rows = await db
    .select({ project: projects, total: counts.total, done: counts.done, inProgress: counts.inProgress })
    .from(projects)
    .leftJoin(counts, eq(counts.projectId, projects.id))
    .orderBy(sql`case ${projects.status} when 'active' then 0 when 'paused' then 1 else 2 end`, desc(projects.updatedAt));

  return rows.map((r) => ({
    ...r.project,
    totalTasks: r.total ?? 0,
    doneTasks: r.done ?? 0,
    inProgressTasks: r.inProgress ?? 0,
  }));
}

export async function getBoard(projectId: string): Promise<Board | null> {
  await connection();
  if (!UUID.test(projectId)) return null;
  const db = await getDb();
  const [project] = await db.select().from(projects).where(eq(projects.id, projectId));
  if (!project) return null;
  const [stageRows, taskRows] = await Promise.all([
    db.select().from(stages).where(eq(stages.projectId, projectId)).orderBy(asc(stages.position)),
    db.select().from(tasks).where(eq(tasks.projectId, projectId)).orderBy(asc(tasks.position)),
  ]);
  const deliverableRows = taskRows.length
    ? await db
        .select()
        .from(deliverables)
        .where(inArray(deliverables.taskId, taskRows.map((t) => t.id)))
        .orderBy(asc(deliverables.position))
    : [];
  return { project, stages: stageRows, tasks: taskRows, deliverables: deliverableRows };
}

/** Resolves a project by id or by name (case-insensitive), for the CLI. */
export async function findProject(ref: string): Promise<Project | null> {
  const db = await getDb();
  const condition = UUID.test(ref) ? eq(projects.id, ref) : ilike(projects.name, ref);
  const [project] = await db.select().from(projects).where(condition).limit(1);
  return project ?? null;
}

/** Tasks past the first stage and not done, across active projects. */
export async function listActiveTasks(limit = 12): Promise<ActiveTask[]> {
  await connection();
  const db = await getDb();
  const rows = await db
    .select({ task: tasks, projectName: projects.name, stageName: stages.name })
    .from(tasks)
    .innerJoin(stages, eq(tasks.stageId, stages.id))
    .innerJoin(projects, eq(tasks.projectId, projects.id))
    .where(and(eq(stages.isDone, false), sql`${stages.position} > 0`, eq(projects.status, "active")))
    .orderBy(desc(tasks.updatedAt))
    .limit(limit);
  return rows.map((r) => ({ ...r.task, projectName: r.projectName, stageName: r.stageName }));
}

export async function listRuns(options: { limit?: number; activeOnly?: boolean } = {}): Promise<Run[]> {
  await connection();
  const db = await getDb();
  return db
    .select()
    .from(runs)
    .where(options.activeOnly ? ne(runs.status, "ended") : undefined)
    .orderBy(desc(runs.lastActivityAt))
    .limit(options.limit ?? 50);
}

export async function getRun(id: string): Promise<{ run: Run; events: HubEvent[] } | null> {
  await connection();
  if (!UUID.test(id)) return null;
  const db = await getDb();
  const [run] = await db.select().from(runs).where(eq(runs.id, id));
  if (!run) return null;
  const runEvents = await db.select().from(events).where(eq(events.runId, id)).orderBy(asc(events.createdAt));
  return { run, events: runEvents };
}

export async function listEvents(
  options: { limit?: number; projectId?: string; excludeConversation?: boolean } = {},
): Promise<EventWithContext[]> {
  await connection();
  const db = await getDb();
  const conditions = [
    options.projectId ? eq(events.projectId, options.projectId) : undefined,
    options.excludeConversation ? sql`${events.kind} not in ('prompt', 'reply')` : undefined,
  ].filter((c) => c !== undefined);

  const rows = await db
    .select({ event: events, projectName: projects.name, taskTitle: tasks.title })
    .from(events)
    .leftJoin(projects, eq(events.projectId, projects.id))
    .leftJoin(tasks, eq(events.taskId, tasks.id))
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(events.createdAt))
    .limit(options.limit ?? 50);
  return rows.map((r) => ({ ...r.event, projectName: r.projectName, taskTitle: r.taskTitle }));
}

