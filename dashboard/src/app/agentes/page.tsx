import type { Metadata } from "next";
import { Suspense } from "react";
import { AgentGrid } from "@/components/agents/agent-card";
import { Code } from "@/components/ui/code";
import { PageHeader } from "@/components/ui/page-header";
import { PageSkeleton } from "@/components/ui/skeleton";
import { getAgents } from "@/lib/hub/agents";
import { getSkills } from "@/lib/hub/skills";
import { summarizeAgents } from "@/lib/hub/summary";

export const metadata: Metadata = { title: "Agentes" };

export default function AgentsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <AgentsContent />
    </Suspense>
  );
}

async function AgentsContent() {
  const [agents, skills] = await Promise.all([getAgents(), getSkills()]);
  const summaries = await summarizeAgents(agents, skills);

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Agentes"
        description="Cada agente cuida de uma frente e tem uma pasta de conhecimento própria que cresce com o uso."
      />
      <AgentGrid summaries={summaries} />
      <p className="text-sm text-muted">
        As definições ficam em <Code>.claude/agents/</Code> e o conhecimento em <Code>knowledge/</Code>.
      </p>
    </div>
  );
}
