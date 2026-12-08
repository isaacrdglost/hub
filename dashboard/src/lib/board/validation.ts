import { z } from "zod";
import { DELIVERABLE_STATUS_KEYS, FLOW_KEYS, PRIORITY_KEYS, PROJECT_STATUS_KEYS } from "./constants";

const text = (max: number) => z.string().trim().max(max);
const optionalAgent = z
  .string()
  .trim()
  .max(40)
  .transform((v) => (v === "" ? null : v))
  .nullable()
  .optional();

export const projectInput = z.object({
  name: text(80).min(1, "Dê um nome ao projeto."),
  description: text(2000).default(""),
  flow: z.enum(FLOW_KEYS as [string, ...string[]]).default("simple"),
});

export const projectPatch = z.object({
  name: text(80).min(1, "Dê um nome ao projeto.").optional(),
  description: text(2000).optional(),
  status: z.enum(PROJECT_STATUS_KEYS as [string, ...string[]]).optional(),
});

export const stagesInput = z
  .array(
    z.object({
      id: z.uuid().optional(),
      name: text(40).min(1, "Toda etapa precisa de nome."),
      isDone: z.boolean().default(false),
    }),
  )
  .min(1, "O fluxo precisa de pelo menos uma etapa.")
  .max(12);

export const taskInput = z.object({
  projectId: z.uuid(),
  stageId: z.uuid().optional(),
  title: text(200).min(1, "Escreva um título."),
  description: text(50000).default(""),
  agent: optionalAgent,
  priority: z.enum(PRIORITY_KEYS as [string, ...string[]]).default("medium"),
});

export const taskPatch = z.object({
  title: text(200).min(1, "Escreva um título.").optional(),
  description: text(50000).optional(),
  agent: optionalAgent,
  priority: z.enum(PRIORITY_KEYS as [string, ...string[]]).optional(),
  stageId: z.uuid().optional(),
});

export const taskMove = z.object({
  taskId: z.uuid(),
  stageId: z.uuid(),
  position: z.number().finite(),
});

const deliverableStatus = z.enum(DELIVERABLE_STATUS_KEYS as [string, ...string[]]);

export const deliverableInput = z.object({
  taskId: z.uuid(),
  title: text(200).min(1, "Dê um nome à entrega."),
  body: text(100000).default(""),
  status: deliverableStatus.default("review"),
});

export const deliverablePatch = z.object({
  title: text(200).min(1, "Dê um nome à entrega.").optional(),
  body: text(100000).optional(),
  status: deliverableStatus.optional(),
});

export const eventInput = z.object({
  message: text(4000).min(1),
  kind: text(40).default("note"),
  actor: text(40).default("claude"),
  projectId: z.uuid().optional(),
  taskId: z.uuid().optional(),
});

/** First validation message, ready to show in a form. */
export function firstIssue(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Dados inválidos.";
}
