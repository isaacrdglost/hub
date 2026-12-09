export const FLOWS = {
  dev: {
    label: "Desenvolvimento",
    stages: ["A fazer", "Em andamento", "Revisão", "Concluído"],
  },
  content: {
    label: "Conteúdo",
    stages: ["Ideias", "Roteiro", "Produção", "Edição", "Publicado"],
  },
  sales: {
    label: "Vendas",
    stages: ["Leads", "Em conversa", "Proposta enviada", "Produção", "Entregue"],
  },
  simple: {
    label: "Simples",
    stages: ["A fazer", "Fazendo", "Feito"],
  },
} as const;

export type FlowKey = keyof typeof FLOWS;
export const FLOW_KEYS = Object.keys(FLOWS) as FlowKey[];

export const PRIORITIES = {
  low: "Baixa",
  medium: "Média",
  high: "Alta",
} as const;

export type Priority = keyof typeof PRIORITIES;
export const PRIORITY_KEYS = Object.keys(PRIORITIES) as Priority[];

export const PROJECT_STATUSES = {
  active: "Ativo",
  paused: "Pausado",
  archived: "Arquivado",
} as const;

export type ProjectStatus = keyof typeof PROJECT_STATUSES;
export const PROJECT_STATUS_KEYS = Object.keys(PROJECT_STATUSES) as ProjectStatus[];

export const DELIVERABLE_STATUSES = {
  draft: "Rascunho",
  review: "Em revisão",
  changes: "Ajustar",
  approved: "Aprovada",
} as const;

export type DeliverableStatus = keyof typeof DELIVERABLE_STATUSES;
export const DELIVERABLE_STATUS_KEYS = Object.keys(DELIVERABLE_STATUSES) as DeliverableStatus[];

export const RUN_STATUSES = {
  working: "Trabalhando",
  waiting: "Aguardando você",
  ended: "Encerrada",
} as const;

export type RunStatus = keyof typeof RUN_STATUSES;

/** Agents a task can be assigned to. Mirrors .claude/agents. */
export const AGENT_OPTIONS = [
  { value: "copywriter", label: "Copywriter" },
  { value: "video", label: "Vídeo" },
  { value: "frontend", label: "Frontend" },
  { value: "backend", label: "Backend" },
  { value: "ux-reviewer", label: "Revisor de UX" },
  { value: "code-reviewer", label: "Revisor de código" },
  { value: "research", label: "Pesquisa" },
  { value: "sites", label: "Sites" },
  { value: "captalento", label: "CapTalento" },
  { value: "guiado", label: "Guiado" },
] as const;

export function actorLabel(actor: string): string {
  if (actor === "user") return "Você";
  if (actor === "claude") return "Claude";
  return AGENT_OPTIONS.find((a) => a.value === actor)?.label ?? actor;
}
