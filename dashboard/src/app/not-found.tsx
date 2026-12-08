import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-3 py-16">
      <h1 className="text-xl font-semibold text-fg">Página não encontrada</h1>
      <p className="text-muted">O endereço pode ter mudado ou o item foi removido.</p>
      <Link href="/" className="text-sm text-accent underline underline-offset-2">
        Voltar para a visão geral
      </Link>
    </div>
  );
}
