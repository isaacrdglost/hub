"use client";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-start gap-3 py-16">
      <h1 className="text-xl font-semibold text-fg">Não foi possível carregar esta página</h1>
      <p className="max-w-xl text-muted">
        Algum arquivo do hub pode estar com formato inválido.
        {error.digest ? <span className="block text-xs text-subtle">Código: {error.digest}</span> : null}
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm font-medium text-fg hover:border-border-strong"
      >
        Tentar de novo
      </button>
    </div>
  );
}
