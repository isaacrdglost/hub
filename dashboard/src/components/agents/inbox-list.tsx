import Link from "next/link";
import { formatBytes, formatDate } from "@/lib/format";
import type { InboxItem } from "@/lib/hub/types";

interface InboxListProps {
  items: InboxItem[];
  agentNames?: Record<string, string>;
}

export function InboxList({ items, agentNames }: InboxListProps) {
  return (
    <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
      {items.map((item) => (
        <li key={`${item.agent}/${item.file}`} className="flex items-center gap-4 px-4 py-2.5 text-sm">
          <span className="min-w-0 flex-1 truncate font-mono text-[13px] text-fg">{item.file}</span>
          {agentNames ? (
            <Link href={`/agentes/${item.agent}`} className="text-muted hover:text-fg">
              {agentNames[item.agent] ?? item.agent}
            </Link>
          ) : null}
          <span className="hidden w-16 text-right tabular-nums text-subtle sm:inline">{formatBytes(item.sizeBytes)}</span>
          <time dateTime={item.modifiedAt.toISOString()} className="whitespace-nowrap text-right text-subtle">
            {formatDate(item.modifiedAt)}
          </time>
        </li>
      ))}
    </ul>
  );
}
