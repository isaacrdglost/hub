"use client";

import { useId, useState, useTransition } from "react";
import { deleteTaskAction, updateTaskAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field, FormError, Input, Select, Textarea } from "@/components/ui/field";
import { AGENT_OPTIONS, PRIORITIES, PRIORITY_KEYS } from "@/lib/board/constants";
import type { Stage, Task } from "@/lib/db/schema";
import { formatDateTime } from "@/lib/format";

interface TaskDialogProps {
  task: Task | null;
  stages: Stage[];
  onClose: () => void;
}

export function TaskDialog({ task, stages, onClose }: TaskDialogProps) {
  return (
    <Dialog open={task !== null} onClose={onClose} title="Tarefa" size="lg">
      {task ? <TaskForm key={task.id} task={task} stages={stages} onDone={onClose} /> : null}
    </Dialog>
  );
}

function TaskForm({ task, stages, onDone }: { task: Task; stages: Stage[]; onDone: () => void }) {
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
      if (result.ok) onDone();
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
      if (result.ok) onDone();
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

      <Field label="Descrição" htmlFor={`${id}-description`} hint="Contexto, links e critérios de pronto. Aceita Markdown.">
        <Textarea id={`${id}-description`} name="description" defaultValue={task.description} rows={8} maxLength={10000} />
      </Field>

      <FormError message={error} />

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Button variant="danger" size="sm" onClick={remove} disabled={pending}>
            {confirmDelete ? "Confirmar exclusão" : "Excluir"}
          </Button>
          <span className="text-xs text-subtle">Atualizada em {formatDateTime(task.updatedAt)}</span>
        </div>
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
