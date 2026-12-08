import { apiRoute, readJson } from "@/lib/api/handler";
import { deleteDeliverable, updateDeliverable } from "@/lib/board/mutations";
import { deliverablePatch } from "@/lib/board/validation";

type Context = { params: Promise<{ id: string }> };

export const PATCH = apiRoute(async (request, { params }: Context) => {
  const { id } = await params;
  const body = await readJson(request);
  return { deliverable: await updateDeliverable(id, deliverablePatch.parse(body), String(body.actor ?? "claude")) };
});

export const DELETE = apiRoute(async (request, { params }: Context) => {
  const { id } = await params;
  await deleteDeliverable(id, "claude");
});
