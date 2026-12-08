import { CopyButton } from "./copy-button";

/** A copyable line, used for paths and chat commands. */
export function Command({ value, label }: { value: string; label?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-surface-muted py-1.5 pl-3 pr-1.5">
      {label ? <span className="sr-only">{label}</span> : null}
      <code className="min-w-0 break-all font-mono text-[13px] text-fg">{value}</code>
      <CopyButton value={value} />
    </div>
  );
}
