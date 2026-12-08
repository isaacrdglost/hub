import "server-only";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import * as schema from "./schema";

export type Database = PgDatabase<PgQueryResultHKT, typeof schema>;

const MIGRATIONS = path.join(process.cwd(), "drizzle");

/**
 * Production uses Postgres (Neon) through DATABASE_URL.
 * Without it, development falls back to an embedded PGlite database in .data/,
 * migrated on first use, so the hub runs with zero setup.
 */
async function connect(): Promise<Database> {
  const url = process.env.DATABASE_URL;

  if (url) {
    const [{ drizzle }, { default: postgres }] = await Promise.all([
      import("drizzle-orm/postgres-js"),
      import("postgres"),
    ]);
    const client = postgres(url, { prepare: false, max: 5 });
    return drizzle(client, { schema }) as unknown as Database;
  }

  if (process.env.NODE_ENV === "production" && !process.env.HUB_ALLOW_EMBEDDED_DB) {
    throw new Error("DATABASE_URL não configurada.");
  }

  const [{ PGlite }, { drizzle }, { migrate }] = await Promise.all([
    import("@electric-sql/pglite"),
    import("drizzle-orm/pglite"),
    import("drizzle-orm/pglite/migrator"),
  ]);
  const dataDir = path.join(process.cwd(), ".data", "pglite");
  await mkdir(dataDir, { recursive: true });
  const client = new PGlite(dataDir);
  const db = drizzle(client, { schema });
  await migrate(db, { migrationsFolder: MIGRATIONS });
  return db as unknown as Database;
}

const globalForDb = globalThis as unknown as { hubDb?: Promise<Database> };

export function getDb(): Promise<Database> {
  globalForDb.hubDb ??= connect().catch((error: unknown) => {
    globalForDb.hubDb = undefined;
    throw error;
  });
  return globalForDb.hubDb;
}
