import Link from "next/link";
import { RUN_STATUSES, type RunStatus } from "@/lib/board/constants";
import type { Run } from "@/lib/db/schema";
import { formatRelative } from "@/lib/format";

const TONE: Record<RunStatus, string> = {
  working: "bg-accent",
  waiting: "bg-warn",
  ended: "bg-off",
};

export function RunStatusLabel({ status }: { status: string }) {
  const key = (status in RUN_STATUSES ? status : "ended") as RunStatus;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
      <span aria-hidden className={`size-1.5 rounded-full ${TONE[key]} ${key === "working" ? "motion-safe:animate-pulse" : ""}`} />
      {RUN_STATUSES[key]}
    </span>
  );
}

export function RunList({ runs }: { runs: Run[] }) {
  return (
    <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
      {runs.map((run) => (
        <li key={run.id}>
          <Link
            href={`/atividade/${run.id}`}
            className="flex flex-col gap-1 px-4 py-3 transition-colors duration-150 hover:bg-surface-muted"
          >
            <span className="truncate text-sm text-fg">{run.title}</span>
            <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <RunStatusLabel status={run.status} />
              <span className="text-xs text-subtle">{formatRelative(run.lastActivityAt)}</span>
              {run.location ? <span className="truncate text-xs text-subtle">{run.location}</span> : null}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
