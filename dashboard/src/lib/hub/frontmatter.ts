import { parse } from "yaml";

export interface ParsedMarkdown {
  data: Record<string, unknown>;
  body: string;
}

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

export function parseMarkdown(source: string): ParsedMarkdown {
  const match = FRONTMATTER.exec(source);
  if (!match) return { data: {}, body: source };

  let data: unknown;
  try {
    data = parse(match[1]);
  } catch {
    data = {};
  }
  const isRecord = typeof data === "object" && data !== null && !Array.isArray(data);
  return {
    data: isRecord ? (data as Record<string, unknown>) : {},
    body: source.slice(match[0].length),
  };
}

export function readString(data: Record<string, unknown>, key: string): string | null {
  const value = data[key];
  if (typeof value === "string") return value.trim();
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return null;
}

export function readStringList(data: Record<string, unknown>, key: string): string[] {
  const value = data[key];
  if (Array.isArray(value)) return value.filter((v): v is string => typeof v === "string");
  if (typeof value === "string") return value.split(",").map((v) => v.trim()).filter(Boolean);
  return [];
}
