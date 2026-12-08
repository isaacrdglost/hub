import "server-only";
import { findProject, getBoard } from "@/lib/board/queries";
import { NotFoundError } from "@/lib/board/mutations";
import type { Project } from "@/lib/db/schema";

export async function resolveProject(ref: unknown): Promise<Project> {
  if (typeof ref !== "string" || ref.trim() === "") throw new NotFoundError("Informe o projeto.");
  const project = await findProject(ref.trim());
  if (!project) throw new NotFoundError(`Projeto não encontrado: ${ref}`);
  return project;
}

/** Accepts a stage id, a name (case-insensitive) or "@done" for the last completion stage. */
export async function resolveStage(projectId: string, ref: unknown): Promise<string | undefined> {
  if (typeof ref !== "string" || ref.trim() === "") return undefined;
  const board = await getBoard(projectId);
  const wanted = ref.trim().toLowerCase();
  const stage =
    wanted === "@done"
      ? board?.stages.findLast((s) => s.isDone)
      : board?.stages.find((s) => s.id === ref || s.name.toLowerCase() === wanted);
  if (!stage) throw new NotFoundError(`Etapa não encontrada: ${ref}`);
  return stage.id;
}
