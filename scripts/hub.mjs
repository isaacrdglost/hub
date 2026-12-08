#!/usr/bin/env node
// CLI do hub: conecta esta conversa ao dashboard.
// Config: HUB_URL e HUB_API_TOKEN no ambiente ou em .env.hub na raiz do repositório.

import { existsSync, readFileSync } from "node:fs";
import { hostname } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadEnvFile() {
  const file = path.join(ROOT, ".env.hub");
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const match = /^\s*([A-Z_]+)\s*=\s*(.*)\s*$/.exec(line);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
}

loadEnvFile();
const BASE = (process.env.HUB_URL ?? "http://localhost:3000").replace(/\/$/, "");
const TOKEN = process.env.HUB_API_TOKEN ?? "";

async function api(method, route, body, timeoutMs = 10000) {
  const response = await fetch(`${BASE}/api${route}`, {
    method,
    headers: { "content-type": "application/json", ...(TOKEN ? { authorization: `Bearer ${TOKEN}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(timeoutMs),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error ?? `HTTP ${response.status}`);
  return data;
}

/** Splits argv into positionals and --flags. */
function parse(argv) {
  const args = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--")) {
      const key = argv[i].slice(2);
      const next = argv[i + 1];
      flags[key] = next === undefined || next.startsWith("--") ? true : (i++, next);
    } else args.push(argv[i]);
  }
  return { args, flags };
}

const commands = {
  async status() {
    const { projects, activeTasks, runs } = await api("GET", "/status");
    console.log(`Projetos (${projects.length})`);
    for (const p of projects) console.log(`  ${p.name}  ${p.doneTasks}/${p.totalTasks} feitas  [${p.status}]  ${p.id}`);
    console.log(`\nEm andamento (${activeTasks.length})`);
    for (const t of activeTasks) console.log(`  ${t.title}  (${t.projectName} · ${t.stageName})  ${t.id}`);
    console.log(`\nSessões abertas (${runs.length})`);
    for (const r of runs) console.log(`  ${r.title}  [${r.status}]`);
  },

  async projects() {
    const { projects } = await api("GET", "/projects");
    for (const p of projects) console.log(`${p.id}  ${p.name}  ${p.doneTasks}/${p.totalTasks}  [${p.status}]`);
  },

  async project({ args, flags }) {
    const [sub, name] = args;
    if (sub !== "add" || !name) throw new Error('Uso: hub project add "Nome" [--flow dev|content|simple] [--desc "..."]');
    const { project } = await api("POST", "/projects", { name, flow: flags.flow, description: flags.desc ?? "" });
    console.log(`Projeto criado: ${project.name} (${project.id})`);
  },

  async board({ args }) {
    const [ref] = args;
    if (!ref) throw new Error("Uso: hub board <projeto>");
    const { project, stages, tasks } = await api("GET", `/tasks?project=${encodeURIComponent(ref)}`);
    console.log(`${project.name}\n`);
    for (const stage of stages) {
      const items = tasks.filter((t) => t.stageId === stage.id);
      console.log(`${stage.name} (${items.length})${stage.isDone ? " ✓" : ""}`);
      for (const t of items) console.log(`  ${t.id}  ${t.title}${t.agent ? `  @${t.agent}` : ""}`);
    }
  },

  async task({ args, flags }) {
    const [sub, ...rest] = args;
    const fields = {
      ...(flags.title ? { title: flags.title } : {}),
      ...(flags.desc !== undefined ? { description: String(flags.desc) } : {}),
      ...(flags.agent !== undefined ? { agent: flags.agent === true ? "" : flags.agent } : {}),
      ...(flags.priority ? { priority: flags.priority } : {}),
      ...(flags.stage ? { stage: flags.stage } : {}),
    };
    if (sub === "add") {
      const [project, title] = rest;
      if (!project || !title) throw new Error('Uso: hub task add <projeto> "Título" [--stage ...] [--agent ...] [--priority high] [--desc ...]');
      const { task } = await api("POST", "/tasks", { project, title, ...fields });
      console.log(`Tarefa criada: ${task.title} (${task.id})`);
    } else if (sub === "move" || sub === "done") {
      const [id, stage] = rest;
      const target = sub === "done" ? "@done" : stage;
      if (!id || !target) throw new Error("Uso: hub task move <id> <etapa>  |  hub task done <id>");
      const { task } = await api("PATCH", `/tasks/${id}`, { stage: target });
      console.log(`Movida: ${task.title}`);
    } else if (sub === "update") {
      const [id] = rest;
      if (!id) throw new Error("Uso: hub task update <id> [--title ...] [--desc ...] [--agent ...] [--priority ...]");
      const { task } = await api("PATCH", `/tasks/${id}`, fields);
      console.log(`Atualizada: ${task.title}`);
    } else if (sub === "rm") {
      await api("DELETE", `/tasks/${rest[0]}`);
      console.log("Excluída.");
    } else throw new Error("Subcomandos: add, move, done, update, rm");
  },

  /** Agents hand work in here instead of in the task's notes, which belong to the user. */
  async deliver({ args, flags }) {
    const [sub, ...rest] = args;
    const body = flags.file ? readFileSync(path.resolve(String(flags.file)), "utf8") : undefined;
    const fields = {
      ...(flags.title ? { title: flags.title } : {}),
      ...(body !== undefined ? { body } : {}),
      ...(flags.status ? { status: flags.status } : {}),
      ...(flags.actor ? { actor: flags.actor } : {}),
    };
    if (sub === "add") {
      const [taskId, title] = rest;
      if (!taskId || !title) throw new Error('Uso: hub deliver add <tarefa> "Título" --file entrega.md [--status review] [--actor copywriter]');
      const { deliverable } = await api("POST", "/deliverables", { taskId, title, ...fields });
      console.log(`Entrega criada: ${deliverable.title} (${deliverable.id})`);
    } else if (sub === "update") {
      const [id] = rest;
      if (!id) throw new Error("Uso: hub deliver update <id> [--file ...] [--title ...] [--status draft|review|changes|approved]");
      const { deliverable } = await api("PATCH", `/deliverables/${id}`, fields);
      console.log(`Entrega atualizada: ${deliverable.title}`);
    } else if (sub === "rm") {
      await api("DELETE", `/deliverables/${rest[0]}`);
      console.log("Entrega excluída.");
    } else throw new Error("Subcomandos: add, update, rm");
  },

  async log({ args, flags }) {
    const [message] = args;
    if (!message) throw new Error('Uso: hub log "mensagem" [--project ...] [--actor ...]');
    await api("POST", "/events", { message, project: flags.project, actor: flags.actor ?? "claude", kind: "note" });
    console.log("Registrado.");
  },

  /** Called by Claude Code hooks. Silent and never fails, so it can't block a session. */
  async hook() {
    if (!process.env.HUB_API_TOKEN || process.env.HUB_HOOKS === "off") return;
    try {
      const input = JSON.parse(readFileSync(0, "utf8") || "{}");
      const event = input.hook_event_name;
      if (!["SessionStart", "UserPromptSubmit", "Stop", "SessionEnd"].includes(event) || !input.session_id) return;
      await api(
        "POST",
        "/hooks",
        {
          event,
          sessionId: input.session_id,
          location: process.env.CODESPACE_NAME ?? hostname(),
          prompt: event === "UserPromptSubmit" ? userPrompt(input.prompt) : undefined,
          reply: event === "Stop" ? lastReply(input.transcript_path) : undefined,
        },
        3000,
      );
    } catch {
      // Hub offline or misconfigured: the session goes on without it.
    }
  },
};

/** Harness notifications also arrive as prompts; only text typed by the user belongs in the hub. */
function userPrompt(prompt) {
  if (typeof prompt !== "string" || /^\s*<(task-notification|system-reminder)>/.test(prompt)) return undefined;
  return prompt;
}

/** Last assistant text in the session transcript (JSONL). */
function lastReply(transcriptPath) {
  if (!transcriptPath || !existsSync(transcriptPath)) return undefined;
  const lines = readFileSync(transcriptPath, "utf8").trim().split("\n").reverse();
  for (const line of lines) {
    try {
      const entry = JSON.parse(line);
      if (entry.type !== "assistant") continue;
      const content = entry.message?.content;
      const text = Array.isArray(content)
        ? content.filter((c) => c.type === "text").map((c) => c.text).join("\n")
        : typeof content === "string" ? content : "";
      if (text.trim()) return text.slice(0, 20000);
    } catch {
      // Skip partial lines.
    }
  }
  return undefined;
}

const HELP = `hub: CLI do dashboard

  hub status                              visão geral
  hub projects                            lista projetos
  hub project add "Nome" [--flow dev|content|simple] [--desc "..."]
  hub board <projeto>                     quadro de um projeto (nome ou id)
  hub task add <projeto> "Título" [--stage "Etapa"] [--agent copywriter] [--priority high] [--desc "..."]
  hub task move <id> "Etapa"
  hub task done <id>
  hub task update <id> [--title ...] [--desc ...] [--agent ...] [--priority low|medium|high]
  hub task rm <id>
  hub deliver add <tarefa> "Título" --file entrega.md [--status review] [--actor copywriter]
  hub deliver update <id> [--file ...] [--title ...] [--status draft|review|changes|approved]
  hub deliver rm <id>
  hub log "mensagem" [--project ...]      registra na linha do tempo

Config: HUB_URL e HUB_API_TOKEN (ou arquivo .env.hub). Atual: ${BASE}`;

const [name, ...rest] = process.argv.slice(2);
const command = commands[name];
if (!command) {
  console.log(HELP);
} else {
  try {
    await command(parse(rest));
  } catch (error) {
    if (name === "hook") process.exit(0);
    console.error(`Erro: ${error.message}`);
    process.exit(1);
  }
}
