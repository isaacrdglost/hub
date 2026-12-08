export type SkillCategory = "copy" | "video" | "design" | "hub" | "other";
export type SkillStatus = "installed" | "evaluate" | "rejected";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  status: SkillStatus;
  repo: string;
  license: string;
  agents: string[];
  summary: string;
  note: string;
}

export interface KnowledgeNote {
  slug: string;
  title: string;
  source: string | null;
  added: string | null;
  tags: string[];
}

export interface InboxItem {
  agent: string;
  file: string;
  sizeBytes: number;
  modifiedAt: Date;
}

export interface Agent {
  slug: string;
  name: string;
  description: string;
  tools: string[];
  instructions: string;
}

export interface AgentKnowledge {
  notes: KnowledgeNote[];
  inbox: InboxItem[];
  sourcesCount: number;
  feedbackRules: number;
  feedbackMarkdown: string;
}
