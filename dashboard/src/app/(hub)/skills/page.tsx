import type { Metadata } from "next";
import { Suspense } from "react";
import { SkillBrowser } from "@/components/skills/skill-browser";
import { Code } from "@/components/ui/code";
import { PageHeader } from "@/components/ui/page-header";
import { PageSkeleton } from "@/components/ui/skeleton";
import { getAgents } from "@/lib/hub/agents";
import { getSkills } from "@/lib/hub/skills";

export const metadata: Metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <SkillsContent />
    </Suspense>
  );
}

async function SkillsContent() {
  const [skills, agents] = await Promise.all([getSkills(), getAgents()]);
  const agentNames = Object.fromEntries(agents.map((a) => [a.slug, a.name]));

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Skills"
        description="Curadoria de skills do GitHub para copy, vídeo e design. Toda skill instalada foi lida e revisada antes de entrar no hub."
      />
      <SkillBrowser skills={skills} agentNames={agentNames} />
      <p className="text-sm text-muted">
        O catálogo fica em <Code>catalog/skills.json</Code> e a origem de cada skill instalada em{" "}
        <Code>.claude/skills/SOURCES.md</Code>.
      </p>
    </div>
  );
}
