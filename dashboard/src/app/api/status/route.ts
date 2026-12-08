import { apiRoute } from "@/lib/api/handler";
import { listActiveTasks, listProjects, listRuns } from "@/lib/board/queries";

export const GET = apiRoute(async () => {
  const [projects, activeTasks, runs] = await Promise.all([
    listProjects(),
    listActiveTasks(20),
    listRuns({ activeOnly: true, limit: 10 }),
  ]);
  return { projects, activeTasks, runs };
});
