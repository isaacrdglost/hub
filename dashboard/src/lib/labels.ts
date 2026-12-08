import type { SkillCategory, SkillStatus } from "@/lib/hub/types";

export const CATEGORY_LABELS: Record<SkillCategory, string> = {
  copy: "Copy",
  video: "Vídeo",
  design: "Design",
  hub: "Hub",
  other: "Outras",
};

export const STATUS_LABELS: Record<SkillStatus, string> = {
  installed: "Instalada",
  evaluate: "Avaliar",
  rejected: "Descartada",
};
