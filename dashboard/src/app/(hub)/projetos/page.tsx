import type { Metadata } from "next";
import { Suspense } from "react";
import { NewProjectButton } from "@/components/projects/new-project-dialog";
import { ProjectGrid } from "@/components/projects/project-card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { PageSkeleton } from "@/components/ui/skeleton";
import { listProjects } from "@/lib/board/queries";

export const metadata: Metadata = { title: "Projetos" };

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Projetos"
        description="Cada projeto tem o próprio fluxo de etapas e um quadro para acompanhar as tarefas."
        actions={<NewProjectButton />}
      />
      <Suspense fallback={<PageSkeleton />}>
        <ProjectsContent />
      </Suspense>
    </div>
  );
}

async function ProjectsContent() {
  const projects = await listProjects();
  if (projects.length === 0) {
    return (
      <EmptyState title="Nenhum projeto ainda">
        Crie o primeiro projeto para organizar tarefas em um quadro. Eu também consigo criar e atualizar projetos daqui
        da conversa.
      </EmptyState>
    );
  }
  return <ProjectGrid projects={projects} />;
}
