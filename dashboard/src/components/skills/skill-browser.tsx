"use client";

import { useId, useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/empty-state";
import { StatusDot } from "@/components/ui/status-dot";
import { Tag } from "@/components/ui/tag";
import { CATEGORY_LABELS, STATUS_LABELS } from "@/lib/labels";
import type { Skill, SkillCategory, SkillStatus } from "@/lib/hub/types";

interface SkillBrowserProps {
  skills: Skill[];
  agentNames: Record<string, string>;
}

type CategoryFilter = SkillCategory | "all";
type StatusFilter = SkillStatus | "all";

const ALL_AGENT_COUNT_THRESHOLD = 5;

export function SkillBrowser({ skills, agentNames }: SkillBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [status, setStatus] = useState<StatusFilter>("all");
  const searchId = useId();

  const categories = useMemo(() => {
    const present = new Set(skills.map((s) => s.category));
    return (Object.keys(CATEGORY_LABELS) as SkillCategory[]).filter((c) => present.has(c));
  }, [skills]);

  const visible = useMemo(() => {
    const q = normalize(query);
    return skills.filter(
      (s) =>
        (category === "all" || s.category === category) &&
        (status === "all" || s.status === status) &&
        (q === "" || normalize(`${s.name} ${s.id} ${s.summary} ${s.repo}`).includes(q)),
    );
  }, [skills, query, category, status]);

  const filtered = query !== "" || category !== "all" || status !== "all";

  function reset() {
    setQuery("");
    setCategory("all");
    setStatus("all");
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-3">
          <Segmented
            label="Categoria"
            value={category}
            onChange={setCategory}
            options={[
              { value: "all", label: "Todas", count: skills.length },
              ...categories.map((c) => ({
                value: c,
                label: CATEGORY_LABELS[c],
                count: skills.filter((s) => s.category === c).length,
              })),
            ]}
          />
          <Segmented
            label="Situação"
            value={status}
            onChange={setStatus}
            options={[
              { value: "all", label: "Todas" },
              ...(Object.keys(STATUS_LABELS) as SkillStatus[]).map((s) => ({
                value: s,
                label: STATUS_LABELS[s],
              })),
            ]}
          />
        </div>
        <div className="relative">
          <label htmlFor={searchId} className="sr-only">
            Buscar skill
          </label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar"
            className="h-8 w-full rounded-md border border-border bg-surface px-2.5 text-sm text-fg placeholder:text-subtle focus:border-border-strong focus:outline-none focus-visible:outline-2 lg:w-56"
          />
        </div>
      </div>

      <p className="text-sm text-muted" aria-live="polite">
        {visible.length} {visible.length === 1 ? "skill" : "skills"}
      </p>

      {visible.length === 0 ? (
        <EmptyState title="Nenhuma skill encontrada">
          <button type="button" onClick={reset} className="text-accent underline underline-offset-2">
            Limpar filtros
          </button>
        </EmptyState>
      ) : (
        <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
          {visible.map((skill) => (
            <SkillRow key={skill.id} skill={skill} agentNames={agentNames} />
          ))}
        </ul>
      )}

      {filtered && visible.length > 0 ? (
        <button
          type="button"
          onClick={reset}
          className="self-start text-sm text-muted underline underline-offset-2 hover:text-fg"
        >
          Limpar filtros
        </button>
      ) : null}
    </div>
  );
}

function SkillRow({ skill, agentNames }: { skill: Skill; agentNames: Record<string, string> }) {
  const forEveryone = skill.agents.length >= ALL_AGENT_COUNT_THRESHOLD;

  return (
    <li className="grid gap-3 px-4 py-4 sm:grid-cols-[1fr_auto] sm:gap-8">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="font-medium text-fg">{skill.name}</h3>
          <code className="font-mono text-xs text-subtle">{skill.id}</code>
          <StatusDot status={skill.status} />
        </div>
        <p className="mt-1 text-sm text-muted">{skill.summary}</p>
        {skill.note ? <p className="mt-1.5 text-xs text-subtle">{skill.note}</p> : null}
      </div>
      <div className="flex flex-col gap-2 text-xs sm:items-end sm:text-right">
        <div className="flex flex-wrap gap-1 sm:justify-end">
          {forEveryone ? (
            <Tag>Todos os agentes</Tag>
          ) : (
            skill.agents.map((a) => <Tag key={a}>{agentNames[a] ?? a}</Tag>)
          )}
        </div>
        <div className="text-subtle">
          {skill.repo && skill.repo !== "hub" ? (
            <a
              href={`https://github.com/${skill.repo}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-fg hover:underline"
            >
              {skill.repo}
            </a>
          ) : (
            <span>Própria do hub</span>
          )}
          {skill.license && skill.repo !== "hub" ? <span> · {skill.license}</span> : null}
        </div>
      </div>
    </li>
  );
}

interface SegmentedProps<T extends string> {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string; count?: number }[];
}

function Segmented<T extends string>({ label, value, onChange, options }: SegmentedProps<T>) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-md border border-border bg-surface-muted p-0.5">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`rounded px-2.5 py-1 text-sm transition-colors duration-150 ${
              active ? "bg-surface font-medium text-fg shadow-[0_0_0_1px_var(--border)]" : "text-muted hover:text-fg"
            }`}
          >
            {option.label}
            {option.count !== undefined ? (
              <span className="ml-1.5 tabular-nums text-subtle">{option.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

function normalize(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}
