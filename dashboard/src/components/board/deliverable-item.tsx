"use client";

import { useId, useState, useTransition } from "react";
import { deleteDeliverableAction, updateDeliverableAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { FormError, Select, Textarea } from "@/components/ui/field";
import { Markdown } from "@/components/ui/markdown";
import { actorLabel, DELIVERABLE_STATUSES, DELIVERABLE_STATUS_KEYS } from "@/lib/board/constants";
import type { Deliverable } from "@/lib/db/schema";
import { formatRelative } from "@/lib/format";
import { DeliverableStatusTag } from "./deliverable-status";

interface DeliverableItemProps {
  deliverable: Deliverable;
  defaultOpen: boolean;
}

export function DeliverableItem({ deliverable, defaultOpen }: DeliverableItemProps) {
  const id = useId();
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function save(patch: { status?: string; body?: string }, after?: () => void) {
    setError(null);
    startTransition(async () => {
      const result = await updateDeliverableAction(deliverable.id, patch);
      if (result.ok) after?.();
      else setError(result.error);
    });
  }

  function remove() {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    startTransition(async () => {
      const result = await deleteDeliverableAction(deliverable.id);
      if (!result.ok) setError(result.error);
    });
  }

  return (
    <details open={defaultOpen} className="group rounded-lg border border-border bg-surface">
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-lg px-4 py-3 hover:bg-surface-muted [&::-webkit-details-marker]:hidden">
        <svg
          aria-hidden
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className="shrink-0 text-subtle transition-transform duration-150 group-open:rotate-90 motion-reduce:transition-none"
        >
          <path d="M4.5 3l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-fg">{deliverable.title}</span>
          <span className="block text-xs text-subtle">
            {actorLabel(deliverable.author)} · {formatRelative(deliverable.updatedAt)}
          </span>
        </span>
        <DeliverableStatusTag status={deliverable.status} />
      </summary>

      <div className="border-t border-border px-4 pb-4 pt-3">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <label htmlFor={`${id}-status`} className="sr-only">
            Status da entrega
          </label>
          <Select
            id={`${id}-status`}
            value={deliverable.status}
            disabled={pending}
            onChange={(e) => save({ status: e.target.value })}
            className="w-auto"
          >
            {DELIVERABLE_STATUS_KEYS.map((key) => (
              <option key={key} value={key}>
                {DELIVERABLE_STATUSES[key]}
              </option>
            ))}
          </Select>
          <CopyButton value={deliverable.body} label="Copiar tudo" />
          <div className="ml-auto flex gap-2">
            {editing ? null : (
              <Button size="sm" variant="ghost" onClick={() => setEditing(true)}>
                Editar
              </Button>
            )}
            <Button size="sm" variant="ghost" onClick={remove} disabled={pending} className="text-danger">
              {confirmDelete ? "Confirmar" : "Excluir"}
            </Button>
          </div>
        </div>

        <FormError message={error} />

        {editing ? (
          <form
            action={(form) => save({ body: String(form.get("body") ?? "") }, () => setEditing(false))}
            className="flex flex-col gap-3"
          >
            <label htmlFor={`${id}-body`} className="sr-only">
              Conteúdo da entrega
            </label>
            <Textarea id={`${id}-body`} name="body" defaultValue={deliverable.body} rows={18} className="font-mono text-[13px]" />
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setEditing(false)}>
                Cancelar
              </Button>
              <Button type="submit" variant="primary" disabled={pending}>
                {pending ? "Salvando…" : "Salvar"}
              </Button>
            </div>
          </form>
        ) : deliverable.body ? (
          <Markdown>{deliverable.body}</Markdown>
        ) : (
          <p className="text-sm text-muted">Entrega vazia.</p>
        )}
      </div>
    </details>
  );
}
