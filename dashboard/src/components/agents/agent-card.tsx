import Link from "next/link";
import { plural } from "@/lib/format";
import { shortDescription, type AgentSummary } from "@/lib/hub/summary";

export function AgentCard({ summary }: { summary: AgentSummary }) {
  const { agent, knowledge, skills } = summary;
  const pending = knowledge.inbox.length;

  return (
    <Link
      href={`/agentes/${agent.slug}`}
      className="group flex h-full flex-col rounded-lg border border-border bg-surface p-4 transition-colors duration-150 hover:border-border-strong"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-medium text-fg">{agent.name}</h3>
        {pending > 0 ? (
          <span className="rounded bg-accent-soft px-1.5 py-0.5 text-xs font-medium text-accent">
            {plural(pending, "na inbox", "na inbox")}
          </span>
        ) : null}
      </div>
      <p className="mt-1.5 line-clamp-2 text-sm text-muted">{shortDescription(agent.description)}</p>
      <dl className="mt-auto flex gap-4 pt-4 text-xs text-subtle">
        <div className="flex gap-1">
          <dt className="sr-only">Skills</dt>
          <dd>{plural(skills.length, "skill", "skills")}</dd>
        </div>
        <div className="flex gap-1">
          <dt className="sr-only">Notas</dt>
          <dd>{plural(knowledge.notes.length, "nota", "notas")}</dd>
        </div>
        <div className="flex gap-1">
          <dt className="sr-only">Regras de feedback</dt>
          <dd>{plural(knowledge.feedbackRules, "regra", "regras")}</dd>
        </div>
      </dl>
    </Link>
  );
}

export function AgentGrid({ summaries }: { summaries: AgentSummary[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {summaries.map((summary) => (
        <li key={summary.agent.slug}>
          <AgentCard summary={summary} />
        </li>
      ))}
    </ul>
  );
}
