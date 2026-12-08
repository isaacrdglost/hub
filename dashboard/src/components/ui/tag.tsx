import type { ReactNode } from "react";

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded border border-border bg-surface-muted px-1.5 py-0.5 text-xs text-muted">
      {children}
    </span>
  );
}
