"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/", label: "Visão geral" },
  { href: "/projetos", label: "Projetos" },
  { href: "/atividade", label: "Atividade" },
  { href: "/agentes", label: "Agentes" },
  { href: "/skills", label: "Skills" },
] as const;

const UPCOMING = ["Editor de vídeo"] as const;

function isActive(pathname: string | null, href: string): boolean {
  if (pathname === null) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Reads the current path, so it must render inside a Suspense boundary. */
export function Nav() {
  return <NavLinks pathname={usePathname()} />;
}

/** Static version used while the current path is unknown (prerender fallback). */
export function NavLinks({ pathname }: { pathname: string | null }) {
  return (
    <nav aria-label="Principal" className="flex flex-col gap-6">
      <ul className="flex gap-1 overflow-x-auto md:flex-col">
        {ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`block whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm transition-colors duration-150 ${
                  active
                    ? "bg-surface font-medium text-fg shadow-[0_0_0_1px_var(--border)]"
                    : "text-muted hover:bg-surface-muted hover:text-fg"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="hidden md:block">
        <p className="px-2.5 text-xs font-medium text-subtle">Em breve</p>
        <ul className="mt-1.5 flex flex-col gap-0.5">
          {UPCOMING.map((label) => (
            <li key={label} className="px-2.5 py-1 text-sm text-subtle">
              {label}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
