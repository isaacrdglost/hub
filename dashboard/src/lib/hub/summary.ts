import { getAgentKnowledge } from "./knowledge";
import type { Agent, AgentKnowledge, Skill } from "./types";

export interface AgentSummary {
  agent: Agent;
  knowledge: AgentKnowledge;
  skills: Skill[];
}

export async function summarizeAgents(agents: Agent[], skills: Skill[]): Promise<AgentSummary[]> {
  const knowledge = await Promise.all(agents.map((a) => getAgentKnowledge(a.slug)));
  return agents.map((agent, i) => ({
    agent,
    knowledge: knowledge[i],
    skills: skills.filter((s) => s.status === "installed" && s.agents.includes(agent.slug)),
  }));
}

/** First sentence of an agent description, for compact cards. */
export function shortDescription(description: string): string {
  const end = description.indexOf(". ");
  return end === -1 ? description : description.slice(0, end + 1);
}
