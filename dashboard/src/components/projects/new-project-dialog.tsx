"use client";

import { useActionState, useId, useState } from "react";
import { createProjectAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field, FormError, Input, Textarea } from "@/components/ui/field";
import { FLOW_KEYS, FLOWS, type FlowKey } from "@/lib/board/constants";

export function NewProjectButton({ variant = "primary" }: { variant?: "primary" | "secondary" }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant={variant} onClick={() => setOpen(true)}>
        Novo projeto
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} title="Novo projeto" description="Escolha o fluxo que melhor descreve o trabalho. Dá para editar as etapas depois.">
        <NewProjectForm onCancel={() => setOpen(false)} />
      </Dialog>
    </>
  );
}

function NewProjectForm({ onCancel }: { onCancel: () => void }) {
  const [state, action, pending] = useActionState(createProjectAction, null);
  const [flow, setFlow] = useState<FlowKey>("dev");
  const id = useId();

  return (
    <form action={action} className="flex flex-col gap-5">
      <Field label="Nome" htmlFor={`${id}-name`}>
        <Input id={`${id}-name`} name="name" required maxLength={80} autoFocus autoComplete="off" />
      </Field>
      <Field label="Descrição" htmlFor={`${id}-description`} hint="Opcional. O objetivo do projeto em uma ou duas frases.">
        <Textarea id={`${id}-description`} name="description" rows={2} maxLength={2000} />
      </Field>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1.5 text-[13px] font-medium text-fg">Fluxo</legend>
        {FLOW_KEYS.map((key) => (
          <label
            key={key}
            className={`flex cursor-pointer flex-col gap-1 rounded-lg border px-3.5 py-3 transition-colors duration-150 ${
              flow === key ? "border-fg bg-surface" : "border-border hover:border-border-strong"
            }`}
          >
            <span className="flex items-center gap-2 text-sm font-medium text-fg">
              <input
                type="radio"
                name="flow"
                value={key}
                checked={flow === key}
                onChange={() => setFlow(key)}
                className="accent-fg"
              />
              {FLOWS[key].label}
            </span>
            <span className="pl-5 text-xs text-muted">{FLOWS[key].stages.join(" · ")}</span>
          </label>
        ))}
      </fieldset>

      <FormError message={state && !state.ok ? state.error : null} />

      <div className="flex justify-end gap-2">
        <Button variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" variant="primary" disabled={pending}>
          {pending ? "Criando…" : "Criar projeto"}
        </Button>
      </div>
    </form>
  );
}
