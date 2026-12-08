interface StatProps {
  label: string;
  value: number;
  hint?: string;
}

export function Stat({ label, value, hint }: StatProps) {
  return (
    <div className="rounded-lg border border-border bg-surface px-4 py-3.5">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 text-2xl font-semibold tabular-nums tracking-tight text-fg">{value}</dd>
      {hint ? <dd className="mt-0.5 text-xs text-subtle">{hint}</dd> : null}
    </div>
  );
}
