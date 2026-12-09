import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CLIENTS, findClient } from "@/clients";
import type { BioClient } from "@/clients/types";
import { BioPage } from "@/components/bio-page";

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return CLIENTS.map((client) => ({ slug: client.slug }));
}

function initials(client: BioClient): string {
  if (client.monogram) return client.monogram;
  return client.name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

function initialsIcon(client: BioClient): string {
  const { accent, bg } = client.theme;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${bg}"/><text x="32" y="42" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-weight="700" fill="${accent}">${initials(client)}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const client = findClient((await params).slug);
  if (!client) return {};
  return {
    title: client.name,
    description: `${client.tagline}. ${client.question}`,
    icons: { icon: client.favicon ?? initialsIcon(client) },
    openGraph: { title: client.name, description: client.tagline, images: client.avatar ? [client.avatar.src] : undefined },
  };
}

export default async function ClientPage({ params }: PageProps<"/[slug]">) {
  const client = findClient((await params).slug);
  if (!client) notFound();
  return <BioPage client={client} />;
}
