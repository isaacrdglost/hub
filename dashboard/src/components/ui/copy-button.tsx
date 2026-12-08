"use client";

import { useEffect, useState } from "react";

interface CopyButtonProps {
  value: string;
  label?: string;
}

export function CopyButton({ value, label = "Copiar" }: CopyButtonProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 1600);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  const text = state === "copied" ? "Copiado" : state === "failed" ? "Falhou" : label;

  return (
    <button
      type="button"
      onClick={copy}
      className="shrink-0 rounded-md border border-border bg-surface px-2 py-1 text-xs font-medium text-muted transition-colors duration-150 hover:border-border-strong hover:text-fg"
    >
      <span aria-live="polite">{text}</span>
    </button>
  );
}
