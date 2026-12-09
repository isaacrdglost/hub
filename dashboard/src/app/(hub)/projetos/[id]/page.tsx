import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EventList } from "@/components/activity/event-list";
import { Board } from "@/components/board/board";
import { EditProjectButton } from "@/components/projects/edit-project-dialog";
import { ProjectBrain } from "@/components/projects/project-brain";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { Skeleton } from "@/components/ui/skeleton";
import { FLOWS, PROJECT_STATUSES, type FlowKey, type ProjectStatus } from "@/lib/board/constants";
import { getBoard, listEvents } from "@/lib/board/queries";
import { getProjectBrain } from "@/lib/hub/projects";

export default function ProjectPage({ params }: PageProps<"/projetos/[id]">) {
  return (
    <Suspense fallback={<BoardSkeleton />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: PageProps<"/projetos/[id]">["params"] }) {
  const { id } = await params;
  const board = await getBoard(id);
  if (!board) notFound();

  const { project, stages, tasks, deliverables } = board;
  const [events, brain] = await Promise.all([
    listEvents({ projectId: id, limit: 15 }),
    getProjectBrain(project.name),
  ]);
  const taskCounts = Object.fromEntries(stages.map((s) => [s.id, tasks.filter((t) => t.stageId === s.id).length]));
  const flow = FLOWS[project.flow as FlowKey]?.label ?? "Personalizado";

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow={
          <span className="flex gap-1.5">
            <Link href="/projetos" className="hover:text-fg">
              Projetos
            </Link>
            <span aria-hidden>/</span>
            <span>
              {flow}
              {project.status !== "active" ? ` · ${PROJECT_STATUSES[project.status as ProjectStatus]}` : ""}
            </span>
          </span>
        }
        title={project.name}
        description={project.description || undefined}
        actions={<EditProjectButton project={project} stages={stages} taskCounts={taskCounts} />}
      />

      <Board projectId={project.id} stages={stages} tasks={tasks} deliverables={deliverables} />

      <ProjectBrain brain={brain} />

      <Section title="Atividade do projeto">
        {events.length === 0 ? (
          <p className="text-sm text-muted">Nada registrado ainda.</p>
        ) : (
          <EventList events={events} showProject={false} />
        )}
      </Section>
    </div>
  );
}

function BoardSkeleton() {
  return (
    <div role="status" aria-label="Carregando" className="flex flex-col gap-8">
      <div className="flex flex-col gap-2 border-b border-border pb-6">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-7 w-64" />
      </div>
      <div className="flex gap-3">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-80 w-72 shrink-0" />
        ))}
      </div>
    </div>
  );
}
