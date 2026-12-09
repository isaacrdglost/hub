import path from "node:path";
import type { NextConfig } from "next";

const hubRoot = path.join(__dirname, "..");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  serverExternalPackages: ["@electric-sql/pglite"],
  // Agents, skills, knowledge and project brains live outside the app folder; ship them with the server.
  outputFileTracingRoot: hubRoot,
  outputFileTracingIncludes: {
    "/*": ["../.claude/agents/**/*.md", "../.claude/skills/*/SKILL.md", "../knowledge/**/*", "../catalog/**/*", "../projetos/**/*.md"],
  },
  turbopack: {
    root: hubRoot,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
