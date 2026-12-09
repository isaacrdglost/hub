import type { Metadata } from "next";
import type { ReactNode } from "react";
import { body, rounded, serif } from "@/components/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Links",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${body.variable} ${rounded.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
