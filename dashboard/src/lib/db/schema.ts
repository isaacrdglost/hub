import { relations } from "drizzle-orm";
import {
  boolean,
  doublePrecision,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
};

export const projects = pgTable("projects", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  /** Flow template the project started from: dev, content or simple. */
  flow: text("flow").notNull().default("simple"),
  /** active, paused or archived. */
  status: text("status").notNull().default("active"),
  ...timestamps,
});

/** Kanban columns. Each project owns its own flow of stages. */
export const stages = pgTable(
  "stages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    position: integer("position").notNull(),
    /** Tasks in a done stage count as completed. */
    isDone: boolean("is_done").notNull().default(false),
  },
  (t) => [index("stages_project_idx").on(t.projectId)],
);

export const tasks = pgTable(
  "tasks",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    stageId: uuid("stage_id")
      .notNull()
      .references(() => stages.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    description: text("description").notNull().default(""),
    agent: text("agent"),
    /** low, medium or high. */
    priority: text("priority").notNull().default("medium"),
    /** Fractional ordering inside a stage, so a move updates a single row. */
    position: doublePrecision("position").notNull(),
    ...timestamps,
  },
  (t) => [index("tasks_project_idx").on(t.projectId), index("tasks_stage_idx").on(t.stageId)],
);

/** Work an agent hands in for a task (a script, prompts, a proposal), reviewed apart from the task's notes. */
export const deliverables = pgTable(
  "deliverables",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    taskId: uuid("task_id")
      .notNull()
      .references(() => tasks.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    /** Markdown. */
    body: text("body").notNull().default(""),
    /** draft, review, changes or approved. */
    status: text("status").notNull().default("review"),
    /** Agent slug or user. */
    author: text("author").notNull().default("claude"),
    position: integer("position").notNull().default(0),
    ...timestamps,
  },
  (t) => [index("deliverables_task_idx").on(t.taskId)],
);

/** A Claude Code session, reported by hooks. */
export const runs = pgTable("runs", {
  id: uuid("id").primaryKey().defaultRandom(),
  sessionId: text("session_id").notNull().unique(),
  title: text("title").notNull().default("Nova sessão"),
  /** Where the session runs, e.g. the codespace name. */
  location: text("location").notNull().default(""),
  /** working, waiting or ended. */
  status: text("status").notNull().default("working"),
  projectId: uuid("project_id").references(() => projects.id, { onDelete: "set null" }),
  startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
  lastActivityAt: timestamp("last_activity_at", { withTimezone: true }).notNull().defaultNow(),
  endedAt: timestamp("ended_at", { withTimezone: true }),
});

export const events = pgTable(
  "events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    runId: uuid("run_id").references(() => runs.id, { onDelete: "cascade" }),
    projectId: uuid("project_id").references(() => projects.id, { onDelete: "cascade" }),
    taskId: uuid("task_id").references(() => tasks.id, { onDelete: "set null" }),
    /** prompt, reply, note, task_created, task_moved, task_updated, project_created, session_started, session_ended. */
    kind: text("kind").notNull(),
    /** user, claude or an agent slug. */
    actor: text("actor").notNull(),
    message: text("message").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("events_created_idx").on(t.createdAt),
    index("events_run_idx").on(t.runId),
    index("events_project_idx").on(t.projectId),
  ],
);

export const projectsRelations = relations(projects, ({ many }) => ({
  stages: many(stages),
  tasks: many(tasks),
}));

export const stagesRelations = relations(stages, ({ one, many }) => ({
  project: one(projects, { fields: [stages.projectId], references: [projects.id] }),
  tasks: many(tasks),
}));

export const tasksRelations = relations(tasks, ({ one, many }) => ({
  project: one(projects, { fields: [tasks.projectId], references: [projects.id] }),
  stage: one(stages, { fields: [tasks.stageId], references: [stages.id] }),
  deliverables: many(deliverables),
}));

export const deliverablesRelations = relations(deliverables, ({ one }) => ({
  task: one(tasks, { fields: [deliverables.taskId], references: [tasks.id] }),
}));

export type Project = typeof projects.$inferSelect;
export type Stage = typeof stages.$inferSelect;
export type Task = typeof tasks.$inferSelect;
export type Deliverable = typeof deliverables.$inferSelect;
export type Run = typeof runs.$inferSelect;
export type HubEvent = typeof events.$inferSelect;
