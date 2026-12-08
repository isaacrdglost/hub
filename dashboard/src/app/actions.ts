"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { refresh } from "next/cache";
import { requireUser } from "@/lib/auth/guards";
import { createSessionToken, isValidPassword, SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/auth/session";
import * as board from "@/lib/board/mutations";
import {
  deliverablePatch,
  firstIssue,
  projectInput,
  projectPatch,
  stagesInput,
  taskInput,
  taskMove,
  taskPatch,
} from "@/lib/board/validation";

export type ActionResult = { ok: true } | { ok: false; error: string };

const USER = "user";

async function run(fn: () => Promise<void>): Promise<ActionResult> {
  try {
    await requireUser();
    await fn();
    refresh();
    return { ok: true };
  } catch (error) {
    if (error instanceof board.NotFoundError) return { ok: false, error: error.message };
    console.error(error);
    return { ok: false, error: "Não foi possível salvar. Tente de novo." };
  }
}

/* Auth */

export async function loginAction(_: ActionResult | null, form: FormData): Promise<ActionResult> {
  const password = String(form.get("password") ?? "");
  if (!isValidPassword(password)) return { ok: false, error: "Senha incorreta." };

  (await cookies()).set(SESSION_COOKIE, await createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });

  const next = String(form.get("next") ?? "/");
  redirect(next.startsWith("/") && !next.startsWith("//") ? next : "/");
}

export async function logoutAction(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/login");
}

/* Projects */

export async function createProjectAction(_: ActionResult | null, form: FormData): Promise<ActionResult> {
  const parsed = projectInput.safeParse({
    name: form.get("name"),
    description: form.get("description") ?? "",
    flow: form.get("flow") ?? undefined,
  });
  if (!parsed.success) return { ok: false, error: firstIssue(parsed.error) };

  let id = "";
  const result = await run(async () => {
    id = (await board.createProject(parsed.data, USER)).id;
  });
  if (result.ok) redirect(`/projetos/${id}`);
  return result;
}

export async function updateProjectAction(id: string, input: unknown): Promise<ActionResult> {
  const parsed = projectPatch.safeParse(input);
  if (!parsed.success) return { ok: false, error: firstIssue(parsed.error) };
  return run(() => board.updateProject(id, parsed.data, USER));
}

export async function replaceStagesAction(projectId: string, input: unknown): Promise<ActionResult> {
  const parsed = stagesInput.safeParse(input);
  if (!parsed.success) return { ok: false, error: firstIssue(parsed.error) };
  return run(() => board.replaceStages(projectId, parsed.data, USER));
}

export async function deleteProjectAction(id: string): Promise<ActionResult> {
  const result = await run(() => board.deleteProject(id));
  if (result.ok) redirect("/projetos");
  return result;
}

/* Tasks */

export async function createTaskAction(input: unknown): Promise<ActionResult> {
  const parsed = taskInput.safeParse(input);
  if (!parsed.success) return { ok: false, error: firstIssue(parsed.error) };
  return run(async () => {
    await board.createTask(parsed.data, USER);
  });
}

export async function updateTaskAction(id: string, input: unknown): Promise<ActionResult> {
  const parsed = taskPatch.safeParse(input);
  if (!parsed.success) return { ok: false, error: firstIssue(parsed.error) };
  return run(async () => {
    await board.updateTask(id, parsed.data, USER);
  });
}

export async function moveTaskAction(input: unknown): Promise<ActionResult> {
  const parsed = taskMove.safeParse(input);
  if (!parsed.success) return { ok: false, error: firstIssue(parsed.error) };
  return run(() => board.moveTask(parsed.data.taskId, parsed.data.stageId, parsed.data.position, USER));
}

export async function deleteTaskAction(id: string): Promise<ActionResult> {
  return run(() => board.deleteTask(id, USER));
}

/* Deliverables */

export async function updateDeliverableAction(id: string, input: unknown): Promise<ActionResult> {
  const parsed = deliverablePatch.safeParse(input);
  if (!parsed.success) return { ok: false, error: firstIssue(parsed.error) };
  return run(async () => {
    await board.updateDeliverable(id, parsed.data, USER);
  });
}

export async function deleteDeliverableAction(id: string): Promise<ActionResult> {
  return run(() => board.deleteDeliverable(id, USER));
}
