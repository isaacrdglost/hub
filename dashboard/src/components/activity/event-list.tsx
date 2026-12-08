import Link from "next/link";
import { actorLabel } from "@/lib/board/constants";
import type { EventWithContext } from "@/lib/board/queries";
import { dayKey, formatDay, formatTime } from "@/lib/format";

/** Activity timeline grouped by day. */
export function EventList({ events, showProject = true }: { events: EventWithContext[]; showProject?: boolean }) {
  const days = new Map<string, EventWithContext[]>();
  for (const event of events) {
    const key = dayKey(event.createdAt);
    days.set(key, [...(days.get(key) ?? []), event]);
  }

  return (
    <div className="flex flex-col gap-6">
      {[...days.values()].map((dayEvents) => (
        <section key={dayKey(dayEvents[0].createdAt)} aria-label={formatDay(dayEvents[0].createdAt)}>
          <h3 className="mb-2 text-xs font-medium text-subtle">{formatDay(dayEvents[0].createdAt)}</h3>
          <ol className="divide-y divide-border rounded-lg border border-border bg-surface">
            {dayEvents.map((event) => (
              <li key={event.id} className="flex items-baseline gap-4 px-4 py-2.5 text-sm">
                <time dateTime={event.createdAt.toISOString()} className="w-11 shrink-0 tabular-nums text-subtle">
                  {formatTime(event.createdAt)}
                </time>
                <p className="min-w-0 flex-1 text-fg">
                  <span className="font-medium">{actorLabel(event.actor)}</span>{" "}
                  <span className="text-muted">{lowerFirst(event.message)}</span>
                </p>
                {showProject && event.projectName && event.projectId ? (
                  <Link
                    href={`/projetos/${event.projectId}`}
                    className="hidden shrink-0 text-xs text-subtle hover:text-fg sm:inline"
                  >
                    {event.projectName}
                  </Link>
                ) : null}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}
