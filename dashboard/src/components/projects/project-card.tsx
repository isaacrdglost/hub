import Link from "next/link";
import { FLOWS, PROJECT_STATUSES, type FlowKey, type ProjectStatus } from "@/lib/board/constants";
import type { ProjectSummary } from "@/lib/board/queries";
import { formatRelative, plural } from "@/lib/format";

export function ProjectCard({ project }: { project: ProjectSummary }) {
  const progress = project.totalTasks === 0 ? 0 : Math.round((project.doneTasks / project.totalTasks) * 100);
  const flow = FLOWS[project.flow as FlowKey]?.label ?? "Personalizado";
  const inactive = project.status !== "active";

  return (
    <Link
      href={`/projetos/${project.id}`}
      className={`flex h-full flex-col rounded-lg border border-border bg-surface p-4 transition-colors duration-150 hover:border-border-strong ${
        inactive ? "opacity-70" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-medium text-fg">{project.name}</h3>
        <span className="shrink-0 text-xs text-subtle">
          {inactive ? PROJECT_STATUSES[project.status as ProjectStatus] : flow}
        </span>
      </div>
      {project.description ? (
        <p className="mt-1 line-clamp-2 text-sm text-muted">{project.description}</p>
      ) : null}

      <div className="mt-auto pt-4">
        <div
          className="h-1 overflow-hidden rounded-full bg-surface-muted"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${progress}% concluído`}
        >
          <div className="h-full rounded-full bg-fg/70" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-2 flex justify-between gap-2 text-xs text-subtle">
          <span>
            {project.doneTasks} de {plural(project.totalTasks, "tarefa", "tarefas")}
            {project.inProgressTasks > 0 ? ` · ${project.inProgressTasks} em andamento` : ""}
          </span>
          <span>{formatRelative(project.updatedAt)}</span>
        </div>
      </div>
    </Link>
  );
}

export function ProjectGrid({ projects }: { projects: ProjectSummary[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <li key={project.id}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
