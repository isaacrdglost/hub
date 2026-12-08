import { apiRoute, readJson } from "@/lib/api/handler";
import { resolveProject, resolveStage } from "@/lib/api/resolve";
import { createTask } from "@/lib/board/mutations";
import { getBoard } from "@/lib/board/queries";
import { taskInput } from "@/lib/board/validation";

export const GET = apiRoute(async (request) => {
  const project = await resolveProject(new URL(request.url).searchParams.get("project"));
  return getBoard(project.id);
});

export const POST = apiRoute(async (request) => {
  const body = await readJson(request);
  const project = await resolveProject(body.project);
  const input = taskInput.parse({
    ...body,
    projectId: project.id,
    stageId: await resolveStage(project.id, body.stage),
  });
  return { task: await createTask(input, String(body.actor ?? "claude")) };
});
