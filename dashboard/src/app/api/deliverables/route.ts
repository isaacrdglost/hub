import { apiRoute, readJson } from "@/lib/api/handler";
import { createDeliverable } from "@/lib/board/mutations";
import { deliverableInput } from "@/lib/board/validation";

export const POST = apiRoute(async (request) => {
  const body = await readJson(request);
  const input = deliverableInput.parse(body);
  return { deliverable: await createDeliverable(input, String(body.actor ?? "claude")) };
});
