"use client";

import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCorners,
  useDroppable,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useEffect, useRef, useState, useTransition } from "react";
import { moveTaskAction } from "@/app/actions";
import type { Deliverable, Stage, Task } from "@/lib/db/schema";
import { AddTask } from "./add-task";
import { positionBetween } from "./position";
import { SortableTaskCard, TaskCardBody } from "./task-card";
import { TaskDialog } from "./task-dialog";

type Columns = Record<string, Task[]>;

interface BoardProps {
  projectId: string;
  stages: Stage[];
  tasks: Task[];
  deliverables: Deliverable[];
}

function group(stages: Stage[], tasks: Task[]): Columns {
  const columns: Columns = Object.fromEntries(stages.map((s) => [s.id, []]));
  for (const task of [...tasks].sort((a, b) => a.position - b.position)) columns[task.stageId]?.push(task);
  return columns;
}

export function Board({ projectId, stages, tasks, deliverables }: BoardProps) {
  const [columns, setColumns] = useState(() => group(stages, tasks));
  const [source, setSource] = useState({ stages, tasks });
  const [activeId, setActiveId] = useState<string | null>(null);
  const [openTaskId, setOpenTaskId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const snapshot = useRef<Columns | null>(null);

  // Server data changed (after an action or refresh): adopt it.
  if (source.stages !== stages || source.tasks !== tasks) {
    setSource({ stages, tasks });
    setColumns(group(stages, tasks));
  }

  useEffect(() => {
    if (!error) return;
    const timer = setTimeout(() => setError(null), 5000);
    return () => clearTimeout(timer);
  }, [error]);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    // Press and hold on touch, so a swipe still scrolls the board sideways.
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 6 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
      keyboardCodes: { start: ["Space"], cancel: ["Escape"], end: ["Space", "Enter"] },
    }),
  );

  const allTasks = Object.values(columns).flat();
  const findTask = (id: UniqueIdentifier) => allTasks.find((t) => t.id === id);
  const stageName = (id: string) => stages.find((s) => s.id === id)?.name ?? "";
  const doneStages = new Set(stages.filter((s) => s.isDone).map((s) => s.id));

  function containerOf(id: UniqueIdentifier): string | undefined {
    const key = String(id);
    if (key in columns) return key;
    return Object.keys(columns).find((stageId) => columns[stageId].some((t) => t.id === key));
  }

  function onDragStart({ active }: DragStartEvent) {
    setActiveId(String(active.id));
    snapshot.current = columns;
  }

  function onDragOver({ active, over }: DragOverEvent) {
    if (!over) return;
    const from = containerOf(active.id);
    const to = containerOf(over.id);
    if (!from || !to || from === to) return;

    setColumns((prev) => {
      const item = prev[from].find((t) => t.id === active.id);
      if (!item) return prev;
      const target = prev[to];
      const overIndex = target.findIndex((t) => t.id === over.id);
      const index = overIndex >= 0 ? overIndex : target.length;
      return {
        ...prev,
        [from]: prev[from].filter((t) => t.id !== active.id),
        [to]: [...target.slice(0, index), { ...item, stageId: to }, ...target.slice(index)],
      };
    });
  }

  function onDragEnd({ active, over }: DragEndEvent) {
    setActiveId(null);
    const before = snapshot.current;
    snapshot.current = null;
    const stageId = containerOf(active.id);
    if (!over || !before || !stageId) {
      if (before) setColumns(before);
      return;
    }

    let items = columns[stageId];
    const from = items.findIndex((t) => t.id === active.id);
    const to = String(over.id) in columns ? items.length - 1 : items.findIndex((t) => t.id === over.id);
    if (to >= 0 && from !== to) items = arrayMove(items, from, to);

    const index = items.findIndex((t) => t.id === active.id);
    const original = Object.values(before).flat().find((t) => t.id === active.id);
    const unchanged =
      original?.stageId === stageId && before[stageId].findIndex((t) => t.id === active.id) === index;
    if (unchanged) {
      setColumns(before);
      return;
    }

    const position = positionBetween(items[index - 1]?.position, items[index + 1]?.position);
    setColumns({ ...columns, [stageId]: items.map((t) => (t.id === active.id ? { ...t, stageId, position } : t)) });

    startTransition(async () => {
      const result = await moveTaskAction({ taskId: String(active.id), stageId, position });
      if (!result.ok) {
        setColumns(before);
        setError(result.error);
      }
    });
  }

  const announcements: Announcements = {
    onDragStart: ({ active }) => `Tarefa ${findTask(active.id)?.title ?? ""} selecionada.`,
    onDragOver: ({ over }) => (over ? `Sobre a coluna ${stageName(containerOf(over.id) ?? "")}.` : "Fora das colunas."),
    onDragEnd: ({ over }) =>
      over ? `Tarefa solta em ${stageName(containerOf(over.id) ?? "")}.` : "Movimento cancelado.",
    onDragCancel: () => "Movimento cancelado.",
  };

  const activeTask = activeId ? findTask(activeId) : undefined;
  const openTask = openTaskId ? (findTask(openTaskId) ?? null) : null;
  const byTask = groupDeliverables(deliverables);

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDragEnd={onDragEnd}
        onDragCancel={() => {
          setActiveId(null);
          if (snapshot.current) setColumns(snapshot.current);
          snapshot.current = null;
        }}
        accessibility={{
          announcements,
          screenReaderInstructions: {
            draggable:
              "Pressione espaço para pegar a tarefa. Use as setas para mudar de posição ou de coluna e espaço para soltar. Esc cancela. Enter abre a tarefa.",
          },
        }}
      >
        <div className="-mx-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 md:-mx-10 md:px-10">
          <div className="flex items-start gap-3">
            {stages.map((stage) => (
              <Column
                key={stage.id}
                stage={stage}
                tasks={columns[stage.id] ?? []}
                projectId={projectId}
                deliverables={byTask}
                onOpen={setOpenTaskId}
              />
            ))}
          </div>
        </div>
        <DragOverlay dropAnimation={{ duration: 150, easing: "ease-out" }}>
          {activeTask ? (
            <div className="w-68 cursor-grabbing">
              <TaskCardBody
                task={activeTask}
                done={doneStages.has(activeTask.stageId)}
                deliverables={byTask.get(activeTask.id) ?? []}
                lifted
              />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      <TaskDialog
        task={openTask}
        stages={stages}
        deliverables={openTask ? (byTask.get(openTask.id) ?? []) : []}
        onClose={() => setOpenTaskId(null)}
      />

      {error ? (
        <div
          role="alert"
          className="fixed bottom-4 right-4 z-20 max-w-sm rounded-lg border border-border bg-surface px-4 py-3 text-sm text-fg shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
        >
          {error}
        </div>
      ) : null}
    </>
  );
}

function groupDeliverables(list: Deliverable[]): Map<string, Deliverable[]> {
  const map = new Map<string, Deliverable[]>();
  for (const d of list) map.set(d.taskId, [...(map.get(d.taskId) ?? []), d]);
  return map;
}

interface ColumnProps {
  stage: Stage;
  tasks: Task[];
  deliverables: Map<string, Deliverable[]>;
  projectId: string;
  onOpen: (id: string) => void;
}

function Column({ stage, tasks, deliverables, projectId, onOpen }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: stage.id });
  const headingId = `stage-${stage.id}`;

  return (
    <section
      aria-labelledby={headingId}
      className={`flex w-72 shrink-0 flex-col rounded-lg border p-2 transition-colors duration-150 ${
        isOver ? "border-border-strong bg-surface-muted" : "border-transparent bg-surface-muted/60"
      }`}
    >
      <header className="flex items-center justify-between px-1.5 pb-2 pt-1">
        <h2 id={headingId} className="text-[13px] font-semibold text-fg">
          {stage.name}
        </h2>
        <span className="text-xs tabular-nums text-subtle">{tasks.length}</span>
      </header>
      <SortableContext id={stage.id} items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <ul ref={setNodeRef} className="flex min-h-12 flex-col gap-1.5">
          {tasks.map((task) => (
            <SortableTaskCard
              key={task.id}
              task={task}
              done={stage.isDone}
              deliverables={deliverables.get(task.id) ?? []}
              onOpen={onOpen}
            />
          ))}
        </ul>
      </SortableContext>
      <div className="mt-1.5">
        <AddTask projectId={projectId} stageId={stage.id} stageName={stage.name} />
      </div>
    </section>
  );
}
