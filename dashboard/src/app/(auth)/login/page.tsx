import type { Metadata } from "next";
import { Suspense } from "react";
import { Logo } from "@/components/shell/logo";
import { getAuthMode } from "@/lib/auth/session";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Entrar" };

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <div className="mx-auto flex max-w-sm flex-col gap-6 py-16">
      <div>
        <Logo className="mb-6 h-9 w-auto text-fg" />
        <h1 className="text-xl font-semibold tracking-tight text-fg">Entrar no hub</h1>
        <p className="mt-1 text-sm text-muted">Acesso pessoal protegido por senha.</p>
      </div>
      <Suspense>
        <LoginContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function LoginContent({ searchParams }: { searchParams: PageProps<"/login">["searchParams"] }) {
  const { next } = await searchParams;
  if (getAuthMode() === "misconfigured") {
    return (
      <p role="alert" className="rounded-lg border border-border bg-surface px-4 py-3 text-sm text-fg">
        Defina a variável <code className="font-mono">HUB_PASSWORD</code> no projeto da Vercel e faça um novo deploy.
      </p>
    );
  }
  return <LoginForm next={typeof next === "string" ? next : "/"} />;
}
