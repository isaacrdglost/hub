import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CLIENTS, findClient } from "@/clients";
import { BioPage } from "@/components/bio-page";

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return CLIENTS.map((client) => ({ slug: client.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const client = findClient((await params).slug);
  if (!client) return {};
  return {
    title: client.name,
    description: `${client.tagline}. ${client.question}`,
    openGraph: { title: client.name, description: client.tagline, images: client.avatar ? [client.avatar.src] : undefined },
  };
}

export default async function ClientPage({ params }: PageProps<"/[slug]">) {
  const client = findClient((await params).slug);
  if (!client) notFound();
  return <BioPage client={client} />;
}
