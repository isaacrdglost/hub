import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { InboxList } from "@/components/agents/inbox-list";
import { Code } from "@/components/ui/code";
import { Command } from "@/components/ui/command";
import { EmptyState } from "@/components/ui/empty-state";
import { Markdown } from "@/components/ui/markdown";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { PageSkeleton } from "@/components/ui/skeleton";
import { Tag } from "@/components/ui/tag";
import { getAgent } from "@/lib/hub/agents";
import { getAgentKnowledge } from "@/lib/hub/knowledge";
import { getSkills } from "@/lib/hub/skills";

export default function AgentPage({ params }: PageProps<"/agentes/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <AgentContent params={params} />
    </Suspense>
  );
}

async function AgentContent({ params }: { params: PageProps<"/agentes/[slug]">["params"] }) {
  const { slug } = await params;
  const agent = await getAgent(slug);
  if (!agent) notFound();

  const [knowledge, skills] = await Promise.all([getAgentKnowledge(slug), getSkills()]);
  const agentSkills = skills.filter((s) => s.status === "installed" && s.agents.includes(slug));
  const feedbackBody = onlyRules(knowledge.feedbackMarkdown);

  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        eyebrow={
          <Link href="/agentes" className="hover:text-fg">
            Agentes
          </Link>
        }
        title={agent.name}
        description={agent.description}
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
        <div className="flex min-w-0 flex-col gap-10">
          <Section title="Notas de conhecimento" description="O que este agente já aprendeu.">
            {knowledge.notes.length === 0 ? (
              <EmptyState title="Nenhuma nota ainda">
                Coloque material na inbox e peça <Code>/aprender {slug}</Code> no chat.
              </EmptyState>
            ) : (
              <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
                {knowledge.notes.map((note) => (
                  <li key={note.slug}>
                    <Link
                      href={`/agentes/${slug}/notas/${note.slug}`}
                      className="flex flex-col gap-1.5 px-4 py-3 transition-colors duration-150 hover:bg-surface-muted sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span className="font-medium text-fg">{note.title}</span>
                      <span className="flex flex-wrap items-center gap-1.5">
                        {note.tags.map((t) => (
                          <Tag key={t}>{t}</Tag>
                        ))}
                        {note.added ? <span className="ml-1 text-xs text-subtle">{note.added}</span> : null}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Section>

          <Section title="Caixa de entrada" description="Material bruto esperando processamento.">
            {knowledge.inbox.length === 0 ? (
              <EmptyState title="Inbox vazia" />
            ) : (
              <InboxList items={knowledge.inbox} />
            )}
          </Section>

          <Section title="Regras de feedback" description="Vêm dos seus feedbacks e têm prioridade sobre as skills.">
            {knowledge.feedbackRules === 0 ? (
              <EmptyState title="Nenhuma regra registrada">
                Quando algo não sair como você quer, diga no chat, por exemplo:{" "}
                <Code>feedback para o {slug}: ...</Code>
              </EmptyState>
            ) : (
              <div className="rounded-lg border border-border bg-surface px-5 py-4">
                <Markdown>{feedbackBody}</Markdown>
              </div>
            )}
          </Section>

          <details className="group rounded-lg border border-border bg-surface">
            <summary className="cursor-pointer list-none px-4 py-3 text-sm font-medium text-fg">
              <span className="mr-2 inline-block text-subtle transition-transform duration-150 group-open:rotate-90">
                ›
              </span>
              Instruções do agente
            </summary>
            <div className="border-t border-border px-5 py-4">
              <Markdown>{agent.instructions}</Markdown>
            </div>
          </details>
        </div>

        <aside className="flex flex-col gap-8">
          <Section title="Alimentar este agente">
            <div className="flex flex-col gap-2 text-sm text-muted">
              <p>1. Salve o material em:</p>
              <Command value={`knowledge/${slug}/inbox/`} label="Pasta da inbox" />
              <p className="mt-2">2. Peça no chat:</p>
              <Command value={`/aprender ${slug}`} label="Comando" />
              <p className="mt-2 text-xs text-subtle">
                {knowledge.sourcesCount} {knowledge.sourcesCount === 1 ? "fonte processada" : "fontes processadas"}
              </p>
            </div>
          </Section>

          <Section title="Skills">
            {agentSkills.length === 0 ? (
              <p className="text-sm text-muted">Nenhuma skill específica.</p>
            ) : (
              <ul className="flex flex-col gap-1.5 text-sm">
                {agentSkills.map((s) => (
                  <li key={s.id} className="flex items-baseline justify-between gap-2">
                    <span className="text-fg">{s.name}</span>
                    <code className="truncate font-mono text-xs text-subtle">{s.id}</code>
                  </li>
                ))}
              </ul>
            )}
          </Section>

          <Section title="Ferramentas">
            <div className="flex flex-wrap gap-1">
              {agent.tools.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </Section>
        </aside>
      </div>
    </div>
  );
}

/** Keeps only the rule list, dropping the file's heading and intro text. */
function onlyRules(markdown: string): string {
  return markdown
    .split("\n")
    .filter((line) => /^\s*- /.test(line))
    .join("\n");
}
