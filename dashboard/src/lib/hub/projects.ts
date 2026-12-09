import path from "node:path";
import { connection } from "next/server";
import { parseMarkdown, readString } from "./frontmatter";
import { isDirectory, listEntries, readTextOrNull } from "./fs";
import { paths } from "./paths";

export interface BrainNote {
  slug: string;
  title: string;
  body: string;
}

export interface ProjectBrain {
  folder: string;
  agent: string | null;
  overview: string;
  feedback: string | null;
  history: string | null;
  notes: BrainNote[];
}

/** Finds the folder in projetos/ whose README frontmatter `hub` matches the board's project name. */
export async function getProjectBrain(projectName: string): Promise<ProjectBrain | null> {
  await connection();
  const wanted = projectName.trim().toLowerCase();
  const folders = (await listEntries(paths.projects)).filter((name) => !name.startsWith("_"));

  for (const folder of folders) {
    const dir = path.join(paths.projects, folder);
    if (!(await isDirectory(dir))) continue;
    const readme = await readTextOrNull(path.join(dir, "README.md"));
    if (readme === null) continue;
    const { data, body } = parseMarkdown(readme);
    if (readString(data, "hub")?.toLowerCase() !== wanted) continue;

    const [feedback, history, notes] = await Promise.all([
      readTextOrNull(path.join(dir, "feedback.md")),
      readTextOrNull(path.join(dir, "historico.md")),
      readBrainNotes(path.join(dir, "conhecimento")),
    ]);
    return { folder, agent: readString(data, "agente"), overview: body, feedback, history, notes };
  }
  return null;
}

async function readBrainNotes(dir: string): Promise<BrainNote[]> {
  const files = (await listEntries(dir)).filter((file) => file.endsWith(".md"));
  return Promise.all(
    files.map(async (file): Promise<BrainNote> => {
      const { data, body } = parseMarkdown((await readTextOrNull(path.join(dir, file))) ?? "");
      const slug = file.replace(/\.md$/, "");
      const heading = /^#\s+(.+)$/m.exec(body)?.[1];
      return { slug, title: readString(data, "title") ?? heading ?? slug, body };
    }),
  );
}
