"use client";

import { useRef, useState, useTransition } from "react";
import { createTaskAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { controlClass } from "@/components/ui/field";

interface AddTaskProps {
  projectId: string;
  stageId: string;
  stageName: string;
}

export function AddTask({ projectId, stageId, stageName }: AddTaskProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const inputRef = useRef<HTMLTextAreaElement>(null);

  function submit() {
    const value = title.trim();
    if (!value) return;
    startTransition(async () => {
      const result = await createTaskAction({ projectId, stageId, title: value });
      if (result.ok) {
        setTitle("");
        setError(null);
        inputRef.current?.focus();
      } else {
        setError(result.error);
      }
    });
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-sm text-subtle transition-colors duration-150 hover:bg-surface hover:text-fg"
      >
        <span aria-hidden>+</span> Adicionar tarefa
      </button>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="flex flex-col gap-2"
    >
      <label htmlFor={`add-${stageId}`} className="sr-only">
        Nova tarefa em {stageName}
      </label>
      <textarea
        id={`add-${stageId}`}
        ref={inputRef}
        autoFocus
        rows={2}
        value={title}
        maxLength={200}
        disabled={pending}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
          if (e.key === "Escape") setOpen(false);
        }}
        placeholder="Título da tarefa"
        className={`${controlClass} resize-none py-2`}
      />
      {error ? (
        <p role="alert" className="text-xs text-danger">
          {error}
        </p>
      ) : null}
      <div className="flex gap-1.5">
        <Button type="submit" variant="primary" size="sm" disabled={pending || !title.trim()}>
          {pending ? "Salvando…" : "Adicionar"}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
