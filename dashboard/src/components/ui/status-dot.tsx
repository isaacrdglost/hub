import { STATUS_LABELS } from "@/lib/labels";
import type { SkillStatus } from "@/lib/hub/types";

const TONE: Record<SkillStatus, string> = {
  installed: "bg-ok",
  evaluate: "bg-warn",
  rejected: "bg-off",
};

export function StatusDot({ status }: { status: SkillStatus }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
      <span aria-hidden className={`size-1.5 rounded-full ${TONE[status]}`} />
      {STATUS_LABELS[status]}
    </span>
  );
}
