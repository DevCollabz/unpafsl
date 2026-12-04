import { loadEnvConfig } from "@next/env";
import { defineConfig } from "drizzle-kit";

// Read .env.local / .env the same way Next.js does.
loadEnvConfig(process.cwd());

/**
 * Schema lives in src/lib/db/schema.ts; SQL migrations are generated into
 * drizzle/ and committed. `npm run db:generate` after schema changes,
 * `npm run db:migrate` to apply them to DATABASE_URL.
 *
 * For migrations use a direct (session) connection string, not a
 * transaction-mode pooler (see README: Database).
 */
export default defineConfig({
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url: process.env.DATABASE_MIGRATION_URL ?? process.env.DATABASE_URL ?? "" },
  strict: true,
});
