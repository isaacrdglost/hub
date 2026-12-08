import path from "node:path";
import { connection } from "next/server";
import { parseMarkdown, readString } from "./frontmatter";
import { isDirectory, listEntries, readTextOrNull } from "./fs";
import { paths } from "./paths";
import type { Skill, SkillCategory, SkillStatus } from "./types";

const CATEGORIES: readonly SkillCategory[] = ["copy", "video", "design", "hub", "other"];
const STATUSES: readonly SkillStatus[] = ["installed", "evaluate", "rejected"];

/**
 * Merges the curated catalog with what is actually on disk:
 * a skill counts as installed only if its folder exists in .claude/skills,
 * and installed skills missing from the catalog still show up.
 */
export async function getSkills(): Promise<Skill[]> {
  await connection();
  const [catalog, installedIds] = await Promise.all([readCatalog(), listInstalled()]);
  const installed = new Set(installedIds);

  const fromCatalog = catalog.map((skill): Skill => {
    if (installed.has(skill.id)) return { ...skill, status: "installed" };
    if (skill.status === "installed") return { ...skill, status: "evaluate" };
    return skill;
  });

  const known = new Set(catalog.map((s) => s.id));
  const uncataloged = await Promise.all(
    installedIds.filter((id) => !known.has(id)).map(readUncataloged),
  );

  return [...fromCatalog, ...uncataloged];
}

async function listInstalled(): Promise<string[]> {
  const entries = await listEntries(paths.skills);
  const checks = await Promise.all(
    entries.map(async (name) => ((await isDirectory(path.join(paths.skills, name))) ? name : null)),
  );
  return checks.filter((name): name is string => name !== null);
}

async function readCatalog(): Promise<Skill[]> {
  const source = await readTextOrNull(paths.catalog);
  if (source === null) return [];
  const parsed: unknown = JSON.parse(source);
  if (!isObject(parsed) || !Array.isArray(parsed.skills)) return [];
  return parsed.skills.filter(isObject).map(toSkill).filter((s): s is Skill => s !== null);
}

async function readUncataloged(id: string): Promise<Skill> {
  const source = (await readTextOrNull(path.join(paths.skills, id, "SKILL.md"))) ?? "";
  const { data } = parseMarkdown(source);
  return {
    id,
    name: readString(data, "name") ?? id,
    category: "other",
    status: "installed",
    repo: "",
    license: "",
    agents: [],
    summary: readString(data, "description") ?? "",
    note: "Instalada fora do catálogo.",
  };
}

function toSkill(raw: Record<string, unknown>): Skill | null {
  const { id, name, category, status, repo, license, agents, summary, note } = raw;
  if (typeof id !== "string" || typeof name !== "string") return null;
  return {
    id,
    name,
    category: CATEGORIES.includes(category as SkillCategory) ? (category as SkillCategory) : "other",
    status: STATUSES.includes(status as SkillStatus) ? (status as SkillStatus) : "evaluate",
    repo: typeof repo === "string" ? repo : "",
    license: typeof license === "string" ? license : "",
    agents: Array.isArray(agents) ? agents.filter((a): a is string => typeof a === "string") : [],
    summary: typeof summary === "string" ? summary : "",
    note: typeof note === "string" ? note : "",
  };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
