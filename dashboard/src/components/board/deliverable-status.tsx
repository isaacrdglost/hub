import { DELIVERABLE_STATUSES, type DeliverableStatus } from "@/lib/board/constants";
import type { Deliverable } from "@/lib/db/schema";

const TONE: Record<DeliverableStatus, string> = {
  draft: "bg-off",
  review: "bg-accent",
  changes: "bg-warn",
  approved: "bg-ok",
};

export function DeliverableStatusTag({ status }: { status: string }) {
  const key = (status in DELIVERABLE_STATUSES ? status : "draft") as DeliverableStatus;
  return (
    <span className="inline-flex items-center gap-1.5 rounded border border-border bg-surface px-1.5 py-0.5 text-xs text-muted">
      <span aria-hidden className={`size-1.5 rounded-full ${TONE[key]}`} />
      {DELIVERABLE_STATUSES[key]}
    </span>
  );
}

/** What most needs attention: anything to fix, then anything waiting for review. */
const URGENCY: DeliverableStatus[] = ["changes", "review", "draft", "approved"];

export function pendingStatus(list: Deliverable[]): DeliverableStatus | null {
  return URGENCY.find((status) => list.some((d) => d.status === status)) ?? null;
}
