"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { actorLabel, PRIORITIES, type Priority } from "@/lib/board/constants";
import type { Deliverable, Task } from "@/lib/db/schema";
import { DeliverableStatusTag, pendingStatus } from "./deliverable-status";

interface TaskCardProps {
  task: Task;
  done: boolean;
  deliverables: Deliverable[];
  onOpen: (id: string) => void;
}

export function SortableTaskCard({ task, done, deliverables, onOpen }: TaskCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      {...attributes}
      {...listeners}
      onClick={() => onOpen(task.id)}
      onKeyDown={(event) => {
        listeners?.onKeyDown?.(event);
        if (event.key === "Enter" && !event.defaultPrevented) onOpen(task.id);
      }}
      className={`cursor-grab touch-manipulation list-none rounded-md active:cursor-grabbing ${isDragging ? "opacity-40" : ""}`}
    >
      <TaskCardBody task={task} done={done} deliverables={deliverables} />
    </li>
  );
}

interface TaskCardBodyProps {
  task: Task;
  done: boolean;
  deliverables: Deliverable[];
  lifted?: boolean;
}

export function TaskCardBody({ task, done, deliverables, lifted = false }: TaskCardBodyProps) {
  const priority = task.priority as Priority;
  const status = pendingStatus(deliverables);
  return (
    <div
      className={`rounded-md border bg-surface px-3 py-2.5 transition-colors duration-150 ${
        lifted ? "border-border-strong shadow-[0_6px_20px_rgba(0,0,0,0.12)]" : "border-border hover:border-border-strong"
      }`}
    >
      <p className={`text-sm leading-snug ${done ? "text-muted" : "text-fg"}`}>{task.title}</p>
      {status ? (
        <div className="mt-2 flex items-center gap-2 text-xs text-subtle">
          <DeliverableStatusTag status={status} />
          <span>
            {deliverables.length} {deliverables.length === 1 ? "entrega" : "entregas"}
          </span>
        </div>
      ) : null}
      {task.agent || priority !== "medium" || task.description ? (
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-subtle">
          {task.agent ? <span>{actorLabel(task.agent)}</span> : null}
          {priority === "high" ? <span className="font-medium text-warn">Prioridade alta</span> : null}
          {priority === "low" ? <span>{PRIORITIES.low}</span> : null}
          {task.description ? (
            <span className="inline-flex items-center gap-1" aria-label="Tem observações">
              <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 3h8M2 6h8M2 9h5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
