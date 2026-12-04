import "server-only";
import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { env } from "@/lib/env";
import * as schema from "./schema";

export type Database = PostgresJsDatabase<typeof schema>;

const globalForDb = globalThis as unknown as { __unpafDb?: Database };

/**
 * Lazily created Postgres connection (one per server instance; reused across
 * hot reloads in development). Returns null when DATABASE_URL is not set.
 *
 * `prepare: false` keeps it compatible with transaction-mode poolers such as
 * Supabase's pooler (port 6543) and Neon's pooled endpoint, which are the
 * right choice on serverless hosts like Vercel.
 */
export function getDb(): Database | null {
  if (!env.databaseUrl) return null;
  if (!globalForDb.__unpafDb) {
    const client = postgres(env.databaseUrl, { prepare: false, max: env.isProduction ? 5 : 3 });
    globalForDb.__unpafDb = drizzle(client, { schema });
  }
  return globalForDb.__unpafDb;
}
