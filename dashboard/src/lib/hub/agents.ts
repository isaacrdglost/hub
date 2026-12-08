import path from "node:path";
import { connection } from "next/server";
import { parseMarkdown, readString } from "./frontmatter";
import { listEntries, readTextOrNull } from "./fs";
import { isSafeSlug, paths } from "./paths";
import type { Agent } from "./types";

/** Display names in Portuguese; falls back to the slug for new agents. */
const DISPLAY_NAMES: Record<string, string> = {
  copywriter: "Copywriter",
  video: "Vídeo",
  frontend: "Frontend",
  backend: "Backend",
  "ux-reviewer": "Revisor de UX",
  "code-reviewer": "Revisor de código",
  research: "Pesquisa",
};

const ORDER = Object.keys(DISPLAY_NAMES);

export async function getAgents(): Promise<Agent[]> {
  await connection();
  const files = (await listEntries(paths.agents)).filter((f) => f.endsWith(".md"));
  const agents = await Promise.all(files.map((f) => readAgent(f.replace(/\.md$/, ""))));
  return agents
    .filter((a): a is Agent => a !== null)
    .sort((a, b) => rank(a.slug) - rank(b.slug) || a.slug.localeCompare(b.slug));
}

export async function getAgent(slug: string): Promise<Agent | null> {
  await connection();
  if (!isSafeSlug(slug)) return null;
  return readAgent(slug);
}

async function readAgent(slug: string): Promise<Agent | null> {
  const source = await readTextOrNull(path.join(paths.agents, `${slug}.md`));
  if (source === null) return null;

  const { data, body } = parseMarkdown(source);
  const tools = readString(data, "tools");
  return {
    slug,
    name: DISPLAY_NAMES[slug] ?? readString(data, "name") ?? slug,
    description: readString(data, "description") ?? "",
    tools: tools ? tools.split(",").map((t) => t.trim()).filter(Boolean) : [],
    instructions: body.trim(),
  };
}

function rank(slug: string): number {
  const index = ORDER.indexOf(slug);
  return index === -1 ? ORDER.length : index;
}
