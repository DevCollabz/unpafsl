/**
 * Writes src/data/officials.ts to the Neon database.
 *   npm run db:seed
 * Creates the table on first run, then inserts or updates every position.
 * Safe to run as often as you like. Rows that are no longer in the file are
 * removed only if nobody holds them; held rows are reported and kept
 * (set their status to "expired" or "revoked" instead of deleting).
 */
import { loadEnvConfig } from "@next/env";
import { neon } from "@neondatabase/serverless";
import { buildRecords, qrOnlyOffices } from "../src/data/leadership";
import { ambassadors, holders, members } from "../src/data/officials";
import { readDatabaseUrl } from "../src/lib/database-url";
import { DELETE_VACANT_STALE_SQL, OFFICIALS_SETUP_SQL, STALE_OFFICIALS_SQL, UPSERT_OFFICIALS_SQL } from "../src/lib/db-schema";

loadEnvConfig(process.cwd());
const url = readDatabaseUrl();
if (!url) {
  console.error("DATABASE_URL is not set. Add your Neon connection string to .env.local first.");
  process.exit(1);
}
const sql = neon(url);

const records = buildRecords(holders, { ambassadors, members });
const ids = records.map((r) => r.id);
const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
if (dupes.length) throw new Error(`Duplicate IDs: ${[...new Set(dupes)].join(", ")}`);
for (const r of records) {
  if (r.photo && qrOnlyOffices.includes(r.office)) console.warn(`Note: ${r.id} is a coordinator/member; its photo is not shown on the site.`);
}

const rows = records.map((r) => ({
  id: r.id,
  office: r.office,
  department: r.department ?? null,
  province: r.province ?? null,
  district: r.district ?? null,
  name: r.name || null,
  credentials: r.credentials || null,
  bio: r.bio || null,
  photo_url: r.photo || null,
  since: r.since ?? null,
  until: r.until ?? null,
  status: r.status,
  sort: r.sort,
}));

async function main() {
  for (const statement of OFFICIALS_SETUP_SQL) await sql.query(statement);
  await sql.query(UPSERT_OFFICIALS_SQL, [JSON.stringify(rows)]);

  const removed = (await sql.query(DELETE_VACANT_STALE_SQL, [ids])) as { id: string }[];
  if (removed.length) console.log(`Removed empty positions no longer in the structure: ${removed.map((r) => r.id).join(", ")}`);
  const stale = (await sql.query(STALE_OFFICIALS_SQL, [ids])) as { id: string }[];
  const filled = records.filter((r) => r.status !== "vacant").length;
  console.log(`Seeded ${records.length} positions (${filled} filled, ${records.length - filled} vacant).`);
  if (stale.length) console.warn(`In the database but not in the file (left unchanged): ${stale.map((r) => r.id).join(", ")}`);
  console.log("The website shows the changes within about a minute.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
