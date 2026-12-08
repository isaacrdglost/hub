import type { Metadata } from "next";
import { Suspense } from "react";
import { EventList } from "@/components/activity/event-list";
import { RunList } from "@/components/activity/run-list";
import { Code } from "@/components/ui/code";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { PageSkeleton } from "@/components/ui/skeleton";
import { listEvents, listRuns } from "@/lib/board/queries";

export const metadata: Metadata = { title: "Atividade" };

export default function ActivityPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        title="Atividade"
        description="As sessões com o Claude e tudo o que mudou nos projetos."
      />
      <Suspense fallback={<PageSkeleton />}>
        <ActivityContent />
      </Suspense>
    </div>
  );
}

async function ActivityContent() {
  const [runs, events] = await Promise.all([
    listRuns({ limit: 30 }),
    listEvents({ limit: 80, excludeConversation: true }),
  ]);

  return (
    <>
      <Section title="Sessões" description="Cada conversa com o Claude Code vira uma sessão. Abra para ver o histórico.">
        {runs.length === 0 ? (
          <EmptyState title="Nenhuma sessão registrada">
            As sessões aparecem aqui quando os hooks do Claude Code estão configurados com <Code>HUB_URL</Code> e{" "}
            <Code>HUB_API_TOKEN</Code>.
          </EmptyState>
        ) : (
          <RunList runs={runs} />
        )}
      </Section>

      <Section title="Linha do tempo">
        {events.length === 0 ? (
          <EmptyState title="Nada aconteceu ainda" />
        ) : (
          <EventList events={events} />
        )}
      </Section>
    </>
  );
}
