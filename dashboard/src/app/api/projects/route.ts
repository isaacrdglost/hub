import { apiRoute, readJson } from "@/lib/api/handler";
import { createProject } from "@/lib/board/mutations";
import { listProjects } from "@/lib/board/queries";
import { projectInput } from "@/lib/board/validation";

export const GET = apiRoute(async () => ({ projects: await listProjects() }));

export const POST = apiRoute(async (request) => {
  const body = await readJson(request);
  const project = await createProject(projectInput.parse(body), String(body.actor ?? "claude"));
  return { project };
});
