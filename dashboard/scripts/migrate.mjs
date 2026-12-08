// Applies pending migrations to DATABASE_URL. Runs before each Vercel build.
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

const url = process.env.DATABASE_URL;
if (!url) {
  console.log("DATABASE_URL ausente: migrações ignoradas (o banco local migra sozinho).");
  process.exit(0);
}

const client = postgres(url, { max: 1 });
try {
  await migrate(drizzle(client), { migrationsFolder: "drizzle" });
  console.log("Migrações aplicadas.");
} finally {
  await client.end();
}
