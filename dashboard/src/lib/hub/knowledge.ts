import { stat } from "node:fs/promises";
import path from "node:path";
import { connection } from "next/server";
import { parseMarkdown, readString, readStringList } from "./frontmatter";
import { listEntries, readTextOrNull } from "./fs";
import { isSafeSlug, paths } from "./paths";
import type { AgentKnowledge, InboxItem, KnowledgeNote } from "./types";

export async function getAgentKnowledge(agent: string): Promise<AgentKnowledge> {
  await connection();
  const dir = path.join(paths.knowledge, agent);
  const [notes, inbox, sources, feedback] = await Promise.all([
    readNotes(dir),
    readInbox(agent),
    listEntries(path.join(dir, "sources")),
    readTextOrNull(path.join(dir, "feedback.md")),
  ]);
  const feedbackMarkdown = feedback ?? "";
  return {
    notes,
    inbox,
    sourcesCount: sources.length,
    feedbackRules: feedbackMarkdown.split("\n").filter((line) => /^\s*- /.test(line)).length,
    feedbackMarkdown,
  };
}

export async function getNote(
  agent: string,
  slug: string,
): Promise<{ meta: KnowledgeNote; body: string } | null> {
  await connection();
  if (!isSafeSlug(agent) || !isSafeSlug(slug)) return null;
  const source = await readTextOrNull(path.join(paths.knowledge, agent, "notes", `${slug}.md`));
  if (source === null) return null;
  const { data, body } = parseMarkdown(source);
  return { meta: toNote(slug, data, body), body };
}

export async function getInbox(agents: string[]): Promise<InboxItem[]> {
  await connection();
  const lists = await Promise.all(agents.map(readInbox));
  return lists.flat().sort((a, b) => b.modifiedAt.getTime() - a.modifiedAt.getTime());
}

async function readNotes(dir: string): Promise<KnowledgeNote[]> {
  const files = (await listEntries(path.join(dir, "notes"))).filter((f) => f.endsWith(".md"));
  const notes = await Promise.all(
    files.map(async (file) => {
      const source = (await readTextOrNull(path.join(dir, "notes", file))) ?? "";
      const { data, body } = parseMarkdown(source);
      return toNote(file.replace(/\.md$/, ""), data, body);
    }),
  );
  return notes.sort((a, b) => (b.added ?? "").localeCompare(a.added ?? ""));
}

async function readInbox(agent: string): Promise<InboxItem[]> {
  const dir = path.join(paths.knowledge, agent, "inbox");
  const files = await listEntries(dir);
  const items = await Promise.all(
    files.map(async (file): Promise<InboxItem | null> => {
      const info = await stat(path.join(dir, file));
      if (!info.isFile()) return null;
      return { agent, file, sizeBytes: info.size, modifiedAt: info.mtime };
    }),
  );
  return items.filter((item): item is InboxItem => item !== null);
}

function toNote(slug: string, data: Record<string, unknown>, body: string): KnowledgeNote {
  const heading = /^#\s+(.+)$/m.exec(body)?.[1];
  return {
    slug,
    title: readString(data, "title") ?? heading ?? slug,
    source: readString(data, "source"),
    added: readString(data, "added"),
    tags: readStringList(data, "tags"),
  };
}
