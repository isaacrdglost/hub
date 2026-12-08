import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Markdown } from "@/components/ui/markdown";
import { PageHeader } from "@/components/ui/page-header";
import { PageSkeleton } from "@/components/ui/skeleton";
import { Tag } from "@/components/ui/tag";
import { getAgent } from "@/lib/hub/agents";
import { getNote } from "@/lib/hub/knowledge";

type Params = PageProps<"/agentes/[slug]/notas/[note]">["params"];

export default function NotePage({ params }: PageProps<"/agentes/[slug]/notas/[note]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <NoteContent params={params} />
    </Suspense>
  );
}

async function NoteContent({ params }: { params: Params }) {
  const { slug, note: noteSlug } = await params;
  const [agent, note] = await Promise.all([getAgent(slug), getNote(slug, noteSlug)]);
  if (!agent || !note) notFound();

  const { meta, body } = note;

  return (
    <article className="flex flex-col gap-8">
      <PageHeader
        eyebrow={
          <span className="flex gap-1.5">
            <Link href="/agentes" className="hover:text-fg">
              Agentes
            </Link>
            <span aria-hidden>/</span>
            <Link href={`/agentes/${slug}`} className="hover:text-fg">
              {agent.name}
            </Link>
          </span>
        }
        title={meta.title}
      />
      <dl className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
        {meta.source ? (
          <div>
            <dt className="text-subtle">Fonte</dt>
            <dd className="text-fg">{meta.source}</dd>
          </div>
        ) : null}
        {meta.added ? (
          <div>
            <dt className="text-subtle">Adicionada em</dt>
            <dd className="text-fg">{meta.added}</dd>
          </div>
        ) : null}
        {meta.tags.length > 0 ? (
          <div>
            <dt className="text-subtle">Tags</dt>
            <dd className="mt-0.5 flex gap-1">
              {meta.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </dd>
          </div>
        ) : null}
      </dl>
      <div className="max-w-3xl">
        <Markdown>{body}</Markdown>
      </div>
    </article>
  );
}
