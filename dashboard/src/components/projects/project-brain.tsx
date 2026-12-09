import type { ReactNode } from "react";
import { Code } from "@/components/ui/code";
import { EmptyState } from "@/components/ui/empty-state";
import { Markdown } from "@/components/ui/markdown";
import { Section } from "@/components/ui/section";
import type { ProjectBrain as Brain } from "@/lib/hub/projects";

export function ProjectBrain({ brain }: { brain: Brain | null }) {
  if (!brain) {
    return (
      <Section title="Cérebro">
        <EmptyState title="Este projeto ainda não tem cérebro">
          Copie <Code>projetos/_modelo/</Code> para uma pasta nova e coloque o nome deste quadro no campo{" "}
          <Code>hub</Code> do README.
        </EmptyState>
      </Section>
    );
  }

  const location = `projetos/${brain.folder}/`;
  return (
    <Section
      title="Cérebro"
      description={brain.agent ? `${location} · agente ${brain.agent}` : location}
    >
      <div className="flex flex-col gap-2">
        <BrainPanel title="Visão geral" defaultOpen>
          <Markdown>{brain.overview}</Markdown>
        </BrainPanel>
        {brain.feedback ? (
          <BrainPanel title="Feedback">
            <Markdown>{brain.feedback}</Markdown>
          </BrainPanel>
        ) : null}
        {brain.history ? (
          <BrainPanel title="Histórico">
            <Markdown>{brain.history}</Markdown>
          </BrainPanel>
        ) : null}
        {brain.notes.map((note) => (
          <BrainPanel key={note.slug} title={note.title} label="Conhecimento">
            <Markdown>{note.body}</Markdown>
          </BrainPanel>
        ))}
      </div>
    </Section>
  );
}

interface BrainPanelProps {
  title: string;
  label?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

function BrainPanel({ title, label, defaultOpen = false, children }: BrainPanelProps) {
  return (
    <details open={defaultOpen} className="group rounded-lg border border-border bg-surface">
      <summary className="flex cursor-pointer list-none items-baseline gap-2 px-4 py-3 text-sm font-medium text-fg">
        <span
          aria-hidden
          className="inline-block text-subtle transition-transform duration-150 group-open:rotate-90 motion-reduce:transition-none"
        >
          ›
        </span>
        {title}
        {label ? <span className="text-xs font-normal text-subtle">{label}</span> : null}
      </summary>
      <div className="border-t border-border px-5 py-4">{children}</div>
    </details>
  );
}
