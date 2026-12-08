import Link from "next/link";
import { Suspense } from "react";
import { EventList } from "@/components/activity/event-list";
import { RunList } from "@/components/activity/run-list";
import { AgentGrid } from "@/components/agents/agent-card";
import { InboxList } from "@/components/agents/inbox-list";
import { NewProjectButton } from "@/components/projects/new-project-dialog";
import { ProjectGrid } from "@/components/projects/project-card";
import { Code } from "@/components/ui/code";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { PageSkeleton } from "@/components/ui/skeleton";
import { Stat } from "@/components/ui/stat";
import { actorLabel } from "@/lib/board/constants";
import { listActiveTasks, listEvents, listProjects, listRuns, type ActiveTask } from "@/lib/board/queries";
import { getAgents } from "@/lib/hub/agents";
import { getSkills } from "@/lib/hub/skills";
import { summarizeAgents } from "@/lib/hub/summary";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        title="Visão geral"
        description="O que está rodando, o andamento dos projetos e o que os agentes já sabem."
        actions={<NewProjectButton variant="secondary" />}
      />
      <Suspense fallback={<PageSkeleton />}>
        <Overview />
      </Suspense>
    </div>
  );
}

async function Overview() {
  const [projects, activeTasks, runs, events, agents, skills] = await Promise.all([
    listProjects(),
    listActiveTasks(8),
    listRuns({ activeOnly: true, limit: 5 }),
    listEvents({ limit: 8, excludeConversation: true }),
    getAgents(),
    getSkills(),
  ]);
  const summaries = await summarizeAgents(agents, skills);
  const inbox = summaries.flatMap((s) => s.knowledge.inbox);
  const agentNames = Object.fromEntries(agents.map((a) => [a.slug, a.name]));
  const activeProjects = projects.filter((p) => p.status === "active");
  const openTasks = activeProjects.reduce((n, p) => n + p.totalTasks - p.doneTasks, 0);

  return (
    <>
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Projetos ativos" value={activeProjects.length} />
        <Stat label="Tarefas abertas" value={openTasks} hint={`${activeTasks.length} em andamento`} />
        <Stat label="Sessões abertas" value={runs.length} />
        <Stat label="Na caixa de entrada" value={inbox.length} hint="Aguardando processamento" />
      </dl>

      <div className="grid gap-10 lg:grid-cols-2">
        <Section title="Rodando agora" action={<SeeAll href="/atividade" />}>
          {runs.length === 0 ? (
            <EmptyState title="Nenhuma sessão aberta">Quando eu estiver trabalhando, a sessão aparece aqui.</EmptyState>
          ) : (
            <RunList runs={runs} />
          )}
        </Section>

        <Section title="Em andamento">
          {activeTasks.length === 0 ? (
            <EmptyState title="Nada em andamento">Mova uma tarefa para além da primeira etapa do quadro.</EmptyState>
          ) : (
            <ActiveTaskList tasks={activeTasks} />
          )}
        </Section>
      </div>

      <Section title="Projetos" action={<SeeAll href="/projetos" />}>
        {projects.length === 0 ? (
          <EmptyState title="Nenhum projeto ainda">
            Use o botão Novo projeto ou peça no chat para eu criar um.
          </EmptyState>
        ) : (
          <ProjectGrid projects={activeProjects.slice(0, 6)} />
        )}
      </Section>

      <Section title="Atividade recente" action={<SeeAll href="/atividade" />}>
        {events.length === 0 ? <EmptyState title="Nada aconteceu ainda" /> : <EventList events={events} />}
      </Section>

      <Section title="Agentes" action={<SeeAll href="/agentes" />}>
        <AgentGrid summaries={summaries} />
      </Section>

      <Section title="Caixa de entrada" description="Material bruto esperando para virar conhecimento.">
        {inbox.length === 0 ? (
          <EmptyState title="Nada para processar">
            Coloque uma transcrição ou anotação em <Code>knowledge/&lt;agente&gt;/inbox/</Code> e peça no chat:{" "}
            <Code>/aprender copywriter</Code>.
          </EmptyState>
        ) : (
          <InboxList items={inbox} agentNames={agentNames} />
        )}
      </Section>
    </>
  );
}

function ActiveTaskList({ tasks }: { tasks: ActiveTask[] }) {
  return (
    <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
      {tasks.map((task) => (
        <li key={task.id}>
          <Link
            href={`/projetos/${task.projectId}`}
            className="flex flex-col gap-0.5 px-4 py-2.5 transition-colors duration-150 hover:bg-surface-muted"
          >
            <span className="truncate text-sm text-fg">{task.title}</span>
            <span className="text-xs text-subtle">
              {task.projectName} · {task.stageName}
              {task.agent ? ` · ${actorLabel(task.agent)}` : ""}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function SeeAll({ href }: { href: string }) {
  return (
    <Link href={href} className="text-sm text-muted hover:text-fg">
      Ver tudo
    </Link>
  );
}
