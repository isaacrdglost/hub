"use client";

import { useId, useState, useTransition } from "react";
import { deleteProjectAction, replaceStagesAction, updateProjectAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field, FormError, Input, Select, Textarea } from "@/components/ui/field";
import { PROJECT_STATUS_KEYS, PROJECT_STATUSES } from "@/lib/board/constants";
import type { Project, Stage } from "@/lib/db/schema";

interface EditableStage {
  key: string;
  id?: string;
  name: string;
  isDone: boolean;
  taskCount: number;
}

interface EditProjectProps {
  project: Project;
  stages: Stage[];
  taskCounts: Record<string, number>;
}

export function EditProjectButton(props: EditProjectProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Editar projeto</Button>
      <Dialog open={open} onClose={() => setOpen(false)} title="Editar projeto" size="lg">
        {open ? <EditProjectForm {...props} onDone={() => setOpen(false)} /> : null}
      </Dialog>
    </>
  );
}

function EditProjectForm({ project, stages, taskCounts, onDone }: EditProjectProps & { onDone: () => void }) {
  const id = useId();
  const [items, setItems] = useState<EditableStage[]>(() =>
    stages.map((s) => ({ key: s.id, id: s.id, name: s.name, isDone: s.isDone, taskCount: taskCounts[s.id] ?? 0 })),
  );
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [pending, startTransition] = useTransition();

  const update = (key: string, patch: Partial<EditableStage>) =>
    setItems((list) => list.map((s) => (s.key === key ? { ...s, ...patch } : s)));

  const move = (index: number, delta: number) =>
    setItems((list) => {
      const next = [...list];
      const [item] = next.splice(index, 1);
      next.splice(index + delta, 0, item);
      return next;
    });

  function save(form: FormData) {
    startTransition(async () => {
      const projectResult = await updateProjectAction(project.id, {
        name: form.get("name"),
        description: form.get("description"),
        status: form.get("status"),
      });
      if (!projectResult.ok) return setError(projectResult.error);
      const stagesResult = await replaceStagesAction(
        project.id,
        items.map(({ id: stageId, name, isDone }) => ({ id: stageId, name, isDone })),
      );
      if (!stagesResult.ok) return setError(stagesResult.error);
      onDone();
    });
  }

  function remove() {
    if (!confirmDelete) return setConfirmDelete(true);
    startTransition(async () => {
      const result = await deleteProjectAction(project.id);
      if (!result.ok) setError(result.error);
    });
  }

  const movedTasks = items.length > 0 ? stages.filter((s) => !items.some((i) => i.id === s.id)).reduce((n, s) => n + (taskCounts[s.id] ?? 0), 0) : 0;

  return (
    <form action={save} className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
        <Field label="Nome" htmlFor={`${id}-name`}>
          <Input id={`${id}-name`} name="name" defaultValue={project.name} required maxLength={80} />
        </Field>
        <Field label="Situação" htmlFor={`${id}-status`}>
          <Select id={`${id}-status`} name="status" defaultValue={project.status}>
            {PROJECT_STATUS_KEYS.map((s) => (
              <option key={s} value={s}>
                {PROJECT_STATUSES[s]}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <Field label="Descrição" htmlFor={`${id}-description`}>
        <Textarea id={`${id}-description`} name="description" defaultValue={project.description} rows={2} maxLength={2000} />
      </Field>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-[13px] font-medium text-fg">Etapas do fluxo</legend>
        <p className="mb-1 text-xs text-subtle">
          Tarefas em etapas marcadas como conclusão contam como feitas. Ao remover uma etapa, as tarefas dela vão para a
          primeira etapa.
        </p>
        <ol className="flex flex-col gap-1.5">
          {items.map((stage, index) => (
            <li key={stage.key} className="flex items-center gap-2">
              <span className="w-5 text-right text-xs tabular-nums text-subtle">{index + 1}</span>
              <label htmlFor={`${id}-stage-${stage.key}`} className="sr-only">
                Nome da etapa {index + 1}
              </label>
              <Input
                id={`${id}-stage-${stage.key}`}
                value={stage.name}
                maxLength={40}
                required
                onChange={(e) => update(stage.key, { name: e.target.value })}
              />
              <label className="flex shrink-0 items-center gap-1.5 text-xs text-muted">
                <input
                  type="checkbox"
                  checked={stage.isDone}
                  onChange={(e) => update(stage.key, { isDone: e.target.checked })}
                  className="accent-fg"
                />
                Conclusão
              </label>
              <div className="flex shrink-0">
                <IconButton label={`Subir ${stage.name}`} disabled={index === 0} onClick={() => move(index, -1)}>
                  <path d="M6 9.5V2.5M3 5.5l3-3 3 3" />
                </IconButton>
                <IconButton
                  label={`Descer ${stage.name}`}
                  disabled={index === items.length - 1}
                  onClick={() => move(index, 1)}
                >
                  <path d="M6 2.5v7M3 6.5l3 3 3-3" />
                </IconButton>
                <IconButton
                  label={`Remover ${stage.name}`}
                  disabled={items.length === 1}
                  onClick={() => setItems((list) => list.filter((s) => s.key !== stage.key))}
                >
                  <path d="M3 3l6 6M9 3l-6 6" />
                </IconButton>
              </div>
            </li>
          ))}
        </ol>
        <div className="flex items-center justify-between gap-3">
          <Button
            size="sm"
            variant="ghost"
            disabled={items.length >= 12}
            onClick={() =>
              setItems((list) => [...list, { key: crypto.randomUUID(), name: "Nova etapa", isDone: false, taskCount: 0 }])
            }
          >
            + Adicionar etapa
          </Button>
          {movedTasks > 0 ? (
            <span className="text-xs text-warn">
              {movedTasks} {movedTasks === 1 ? "tarefa vai" : "tarefas vão"} para {items[0]?.name}
            </span>
          ) : null}
        </div>
      </fieldset>

      <FormError message={error} />

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-4 sm:flex-row sm:justify-between">
        <Button variant="danger" size="sm" onClick={remove} disabled={pending}>
          {confirmDelete ? "Excluir projeto e todas as tarefas" : "Excluir projeto"}
        </Button>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onDone}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" disabled={pending}>
            {pending ? "Salvando…" : "Salvar"}
          </Button>
        </div>
      </div>
    </form>
  );
}

function IconButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className="rounded-md p-1.5 text-subtle transition-colors duration-150 hover:bg-surface-muted hover:text-fg disabled:opacity-30"
    >
      <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
    </button>
  );
}
