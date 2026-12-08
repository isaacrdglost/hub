import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import { Nav, NavLinks } from "@/components/shell/nav";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Hub", template: "%s · Hub" },
  description: "Agentes, skills e conhecimento do hub.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-dvh">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-10 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-sm"
        >
          Pular para o conteúdo
        </a>
        <div className="md:grid md:min-h-dvh md:grid-cols-[224px_1fr]">
          <aside className="border-b border-border px-4 py-4 md:sticky md:top-0 md:h-dvh md:border-b-0 md:border-r md:px-3 md:py-5">
            <Link href="/" className="mb-4 block px-2.5 text-[15px] font-semibold tracking-tight md:mb-6">
              Hub
            </Link>
            <Suspense fallback={<NavLinks pathname={null} />}>
              <Nav />
            </Suspense>
          </aside>
          <main id="conteudo" className="min-w-0 px-5 py-8 sm:px-8 md:px-10 md:py-10">
            <div className="mx-auto max-w-5xl">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
