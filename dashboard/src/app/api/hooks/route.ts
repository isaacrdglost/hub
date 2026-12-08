import { z } from "zod";
import { apiRoute, readJson } from "@/lib/api/handler";
import { recordHook } from "@/lib/board/mutations";

const hookInput = z.object({
  event: z.enum(["SessionStart", "UserPromptSubmit", "Stop", "SessionEnd"]),
  sessionId: z.string().min(1).max(200),
  location: z.string().max(200).default(""),
  prompt: z.string().max(20000).optional(),
  reply: z.string().max(20000).optional(),
});

/** Receives Claude Code hook events forwarded by scripts/hub.mjs. */
export const POST = apiRoute(async (request) => {
  await recordHook(hookInput.parse(await readJson(request)));
});
