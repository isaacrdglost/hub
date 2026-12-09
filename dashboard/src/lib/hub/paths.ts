import path from "node:path";

/** Root of the hub repository. The dashboard lives one level below it. */
export const HUB_ROOT = process.env.HUB_ROOT ?? path.resolve(process.cwd(), "..");

export const paths = {
  agents: path.join(HUB_ROOT, ".claude", "agents"),
  skills: path.join(HUB_ROOT, ".claude", "skills"),
  knowledge: path.join(HUB_ROOT, "knowledge"),
  projects: path.join(HUB_ROOT, "projetos"),
  catalog: path.join(HUB_ROOT, "catalog", "skills.json"),
};

/** Rejects slugs that could escape their folder (e.g. "../"). */
export function isSafeSlug(slug: string): boolean {
  return /^[a-z0-9][a-z0-9-]*$/.test(slug);
}
