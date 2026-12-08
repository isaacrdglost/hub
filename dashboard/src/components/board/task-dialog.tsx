"use client";

import { useId, useState, useTransition } from "react";
import { deleteTaskAction, updateTaskAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field, FormError, Input, Select, Textarea } from "@/components/ui/field";
import { Markdown } from "@/components/ui/markdown";
import { Tag } from "@/components/ui/tag";
import { actorLabel, AGENT_OPTIONS, PRIORITIES, PRIORITY_KEYS, type Priority } from "@/lib/board/constants";
import type { Deliverable, Stage, Task } from "@/lib/db/schema";
import { formatDateTime } from "@/lib/format";
import { DeliverableItem } from "./deliverable-item";

interface TaskDialogProps {
  task: Task | null;
  stages: Stage[];
  deliverables: Deliverable[];
  onClose: () => void;
}

export function TaskDialog({ task, stages, deliverables, onClose }: TaskDialogProps) {
  return (
    <Dialog open={task !== null} onClose={onClose} title={task?.title ?? "Tarefa"} size="xl">
      {task ? <TaskPanel key={task.id} task={task} stages={stages} deliverables={deliverables} onDone={onClose} /> : null}
    </Dialog>
  );
}

interface TaskPanelProps {
  task: Task;
  stages: Stage[];
  deliverables: Deliverable[];
  onDone: () => void;
}

function TaskPanel({ task, stages, deliverables, onDone }: TaskPanelProps) {
  const [editing, setEditing] = useState(false);
  if (editing) return <TaskForm task={task} stages={stages} onSaved={() => setEditing(false)} onDeleted={onDone} />;

  const stage = stages.find((s) => s.id === task.stageId);
  const priority = task.priority as Priority;

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-wrap items-center gap-2">
        {stage ? <Tag>{stage.name}</Tag> : null}
        {task.agent ? <Tag>{actorLabel(task.agent)}</Tag> : null}
        <Tag>Prioridade {PRIORITIES[priority].toLowerCase()}</Tag>
        <Button size="sm" variant="secondary" onClick={() => setEditing(true)} className="ml-auto">
          Editar tarefa
        </Button>
      </div>

      <section aria-labelledby={`deliverables-${task.id}`} className="flex flex-col gap-3">
        <h3 id={`deliverables-${task.id}`} className="text-[13px] font-semibold text-fg">
          Entregas {deliverables.length ? <span className="font-normal text-subtle">({deliverables.length})</span> : null}
        </h3>
        {deliverables.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border px-4 py-5 text-sm text-muted">
            Nenhuma entrega ainda. Quando um agente terminar o trabalho, ele aparece aqui para você revisar.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {deliverables.map((d) => (
              <DeliverableItem key={d.id} deliverable={d} defaultOpen={deliverables.length === 1} />
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby={`notes-${task.id}`} className="flex flex-col gap-3">
        <h3 id={`notes-${task.id}`} className="text-[13px] font-semibold text-fg">
          Observações
        </h3>
        {task.description ? (
          <div className="rounded-lg border border-border px-4 py-3">
            <Markdown>{task.description}</Markdown>
          </div>
        ) : (
          <p className="text-sm text-muted">Sem observações.</p>
        )}
      </section>

      <p className="text-xs text-subtle">Atualizada em {formatDateTime(task.updatedAt)}</p>
    </div>
  );
}

interface TaskFormProps {
  task: Task;
  stages: Stage[];
  onSaved: () => void;
  onDeleted: () => void;
}

function TaskForm({ task, stages, onSaved, onDeleted }: TaskFormProps) {
  const id = useId();
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [pending, startTransition] = useTransition();

  function save(form: FormData) {
    startTransition(async () => {
      const result = await updateTaskAction(task.id, {
        title: form.get("title"),
        description: form.get("description"),
        stageId: form.get("stageId"),
        agent: form.get("agent"),
        priority: form.get("priority"),
      });
      if (result.ok) onSaved();
      else setError(result.error);
    });
  }

  function remove() {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    startTransition(async () => {
      const result = await deleteTaskAction(task.id);
      if (result.ok) onDeleted();
      else setError(result.error);
    });
  }

  return (
    <form action={save} className="flex flex-col gap-5">
      <Field label="Título" htmlFor={`${id}-title`}>
        <Input id={`${id}-title`} name="title" defaultValue={task.title} required maxLength={200} />
      </Field>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Etapa" htmlFor={`${id}-stage`}>
          <Select id={`${id}-stage`} name="stageId" defaultValue={task.stageId}>
            {stages.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Responsável" htmlFor={`${id}-agent`}>
          <Select id={`${id}-agent`} name="agent" defaultValue={task.agent ?? ""}>
            <option value="">Ninguém</option>
            {AGENT_OPTIONS.map((a) => (
              <option key={a.value} value={a.value}>
                {a.label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Prioridade" htmlFor={`${id}-priority`}>
          <Select id={`${id}-priority`} name="priority" defaultValue={task.priority}>
            {PRIORITY_KEYS.map((p) => (
              <option key={p} value={p}>
                {PRIORITIES[p]}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field label="Observações" htmlFor={`${id}-description`} hint="Briefing, contexto e links. Aceita Markdown.">
        <Textarea id={`${id}-description`} name="description" defaultValue={task.description} rows={12} maxLength={50000} />
      </Field>

      <FormError message={error} />

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        <Button variant="danger" size="sm" onClick={remove} disabled={pending}>
          {confirmDelete ? "Confirmar exclusão" : "Excluir tarefa"}
        </Button>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onSaved}>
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
