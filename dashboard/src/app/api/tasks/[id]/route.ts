import { apiRoute, readJson } from "@/lib/api/handler";
import { resolveStage } from "@/lib/api/resolve";
import { deleteTask, NotFoundError, updateTask } from "@/lib/board/mutations";
import { taskPatch } from "@/lib/board/validation";
import { getDb } from "@/lib/db";
import { tasks } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

type Context = { params: Promise<{ id: string }> };

export const PATCH = apiRoute(async (request, { params }: Context) => {
  const { id } = await params;
  const body = await readJson(request);
  const db = await getDb();
  const [current] = await db.select({ projectId: tasks.projectId }).from(tasks).where(eq(tasks.id, id));
  if (!current) throw new NotFoundError("Tarefa não encontrada.");

  const patch = taskPatch.parse({ ...body, stageId: await resolveStage(current.projectId, body.stage) });
  return { task: await updateTask(id, patch, String(body.actor ?? "claude")) };
});

export const DELETE = apiRoute(async (request, { params }: Context) => {
  const { id } = await params;
  await deleteTask(id, "claude");
});
