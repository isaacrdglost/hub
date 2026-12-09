import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { logoutAction } from "@/app/actions";
import { Logo } from "@/components/shell/logo";
import { Nav, NavLinks } from "@/components/shell/nav";
import { connection } from "next/server";
import { getAuthMode } from "@/lib/auth/session";

export default function HubLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-10 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-sm"
      >
        Pular para o conteúdo
      </a>
      <div className="md:grid md:min-h-dvh md:grid-cols-[224px_1fr]">
        <aside className="flex flex-col border-b border-border px-4 py-4 md:sticky md:top-0 md:h-dvh md:border-b-0 md:border-r md:px-3 md:py-5">
          <Link href="/" className="mb-4 block w-fit rounded-md px-2.5 py-1 text-fg md:mb-6">
            <Logo className="h-7 w-auto" />
          </Link>
          <Suspense fallback={<NavLinks pathname={null} />}>
            <Nav />
          </Suspense>
          <Suspense>
            <LogoutButton />
          </Suspense>
        </aside>
        <main id="conteudo" className="min-w-0 px-5 py-8 sm:px-8 md:px-10 md:py-10">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </>
  );
}

/** Reads auth config per request, so the build environment never decides it. */
async function LogoutButton() {
  await connection();
  if (getAuthMode() !== "password") return null;
  return (
    <form action={logoutAction} className="mt-auto hidden md:block">
      <button
        type="submit"
        className="w-full rounded-md px-2.5 py-1.5 text-left text-sm text-subtle transition-colors duration-150 hover:bg-surface-muted hover:text-fg"
      >
        Sair
      </button>
    </form>
  );
}
