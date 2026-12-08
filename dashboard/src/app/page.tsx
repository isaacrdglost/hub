import { Suspense } from "react";
import { AgentGrid } from "@/components/agents/agent-card";
import { InboxList } from "@/components/agents/inbox-list";
import { Code } from "@/components/ui/code";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { PageSkeleton } from "@/components/ui/skeleton";
import { Stat } from "@/components/ui/stat";
import { getAgents } from "@/lib/hub/agents";
import { getSkills } from "@/lib/hub/skills";
import { summarizeAgents } from "@/lib/hub/summary";

export default function HomePage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Overview />
    </Suspense>
  );
}

async function Overview() {
  const [agents, skills] = await Promise.all([getAgents(), getSkills()]);
  const summaries = await summarizeAgents(agents, skills);

  const installed = skills.filter((s) => s.status === "installed").length;
  const toEvaluate = skills.filter((s) => s.status === "evaluate").length;
  const notes = summaries.reduce((sum, s) => sum + s.knowledge.notes.length, 0);
  const inbox = summaries
    .flatMap((s) => s.knowledge.inbox)
    .sort((a, b) => b.modifiedAt.getTime() - a.modifiedAt.getTime());
  const agentNames = Object.fromEntries(agents.map((a) => [a.slug, a.name]));

  return (
    <div className="flex flex-col gap-10">
      <PageHeader title="Visão geral" description="Seus agentes, as skills que eles usam e o que já aprenderam." />

      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Agentes" value={agents.length} />
        <Stat label="Skills instaladas" value={installed} hint={`${toEvaluate} para avaliar`} />
        <Stat label="Notas de conhecimento" value={notes} />
        <Stat label="Na caixa de entrada" value={inbox.length} hint="Aguardando processamento" />
      </dl>

      <Section title="Agentes">
        <AgentGrid summaries={summaries} />
      </Section>

      <Section
        title="Caixa de entrada"
        description="Material bruto esperando para virar conhecimento."
      >
        {inbox.length === 0 ? (
          <EmptyState title="Nada para processar">
            Coloque uma transcrição ou anotação em <Code>knowledge/&lt;agente&gt;/inbox/</Code> e peça no chat:{" "}
            <Code>/aprender copywriter</Code>.
          </EmptyState>
        ) : (
          <InboxList items={inbox} agentNames={agentNames} />
        )}
      </Section>

      <Section title="Próximo módulo">
        <div className="rounded-lg border border-border bg-surface p-5">
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-fg">Editor de vídeo</h3>
            <span className="text-xs text-subtle">Planejado</span>
          </div>
          <p className="mt-1.5 max-w-2xl text-sm text-muted">
            Uma timeline visual para acompanhar o que a IA editou e ajustar à mão: cortes, posição dos
            elementos, legendas e trilha. A base técnica é o Remotion, com as skills de composição editável
            e renderização já instaladas.
          </p>
        </div>
      </Section>
    </div>
  );
}
