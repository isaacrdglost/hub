import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RunStatusLabel } from "@/components/activity/run-list";
import { Markdown } from "@/components/ui/markdown";
import { PageHeader } from "@/components/ui/page-header";
import { PageSkeleton } from "@/components/ui/skeleton";
import { getRun } from "@/lib/board/queries";
import { formatDateTime, formatTime } from "@/lib/format";

export default function RunPage({ params }: PageProps<"/atividade/[id]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <RunContent params={params} />
    </Suspense>
  );
}

async function RunContent({ params }: { params: PageProps<"/atividade/[id]">["params"] }) {
  const { id } = await params;
  const data = await getRun(id);
  if (!data) notFound();
  const { run, events } = data;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow={
          <Link href="/atividade" className="hover:text-fg">
            Atividade
          </Link>
        }
        title={run.title}
      />
      <dl className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
        <div>
          <dt className="text-subtle">Situação</dt>
          <dd className="mt-0.5">
            <RunStatusLabel status={run.status} />
          </dd>
        </div>
        <div>
          <dt className="text-subtle">Início</dt>
          <dd className="text-fg">{formatDateTime(run.startedAt)}</dd>
        </div>
        {run.location ? (
          <div>
            <dt className="text-subtle">Onde</dt>
            <dd className="text-fg">{run.location}</dd>
          </div>
        ) : null}
      </dl>

      {events.length === 0 ? (
        <p className="text-sm text-muted">Sessão sem mensagens registradas.</p>
      ) : (
        <ol className="flex max-w-3xl flex-col gap-4">
          {events.map((event) => {
            const fromUser = event.actor === "user";
            return (
              <li
                key={event.id}
                className={`rounded-lg border px-4 py-3 ${
                  fromUser ? "border-border bg-surface-muted" : "border-border bg-surface"
                }`}
              >
                <div className="mb-1.5 flex items-baseline justify-between gap-3 text-xs">
                  <span className="font-medium text-fg">{fromUser ? "Você" : "Claude"}</span>
                  <time dateTime={event.createdAt.toISOString()} className="text-subtle">
                    {formatTime(event.createdAt)}
                  </time>
                </div>
                {fromUser ? (
                  <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-fg">{event.message}</p>
                ) : (
                  <Markdown>{event.message}</Markdown>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
