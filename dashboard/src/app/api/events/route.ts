import { apiRoute, readJson } from "@/lib/api/handler";
import { resolveProject } from "@/lib/api/resolve";
import { addEvent } from "@/lib/board/mutations";
import { listEvents } from "@/lib/board/queries";
import { eventInput } from "@/lib/board/validation";

export const GET = apiRoute(async () => ({ events: await listEvents({ limit: 30 }) }));

export const POST = apiRoute(async (request) => {
  const body = await readJson(request);
  const projectId = body.project ? (await resolveProject(body.project)).id : undefined;
  await addEvent(eventInput.parse({ ...body, projectId }));
});
