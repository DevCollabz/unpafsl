import "server-only";
import { neon } from "@neondatabase/serverless";
import { cache } from "react";
import { ambassadors, coordinators, holders, members, religiousLeaders } from "@/data/officials";
import { buildRecords, makeRegister, positions, regNumberOf, type Appointment, type AppointmentStatus, type Office } from "@/data/leadership";
import type { District, Province } from "@/data/regions";
import { readDatabaseUrl } from "./database-url";
import { SELECT_OFFICIALS_SQL, type OfficialRow } from "./db-schema";

/** How often pages that show officials re-read the database (seconds). */
export const OFFICIALS_REVALIDATE = 60;

const toAppointment = (r: OfficialRow): Appointment => ({
  id: r.id,
  regNo: r.reg_no ?? (regNumberOf(r.id) !== undefined ? r.id : undefined),
  office: r.office as Office,
  department: (r.department ?? undefined) as Appointment["department"],
  province: (r.province ?? undefined) as Province | undefined,
  district: (r.district ?? undefined) as District | undefined,
  name: r.name ?? undefined,
  credentials: r.credentials ?? undefined,
  bio: r.bio ?? undefined,
  photo: r.photo_url ?? undefined,
  ambassadorPhoto: r.ambassador_photo_url ?? undefined,
  since: r.since ?? undefined,
  until: r.until ?? undefined,
  status: (r.name ? r.status : "vacant") as AppointmentStatus,
  sort: r.sort,
});

/**
 * Reads officials from Neon (DATABASE_URL). Every fixed position is always
 * present: a position missing from the database shows as vacant. Without
 * DATABASE_URL (local development), src/data/officials.ts is used directly.
 * A database error is thrown on purpose, so a page refresh keeps serving the
 * last good version instead of wrong data.
 */
async function loadRecords(): Promise<Appointment[]> {
  const url = readDatabaseUrl();
  if (!url) return buildRecords(holders, { coordinators, religiousLeaders, ambassadors, members });
  const sql = neon(url);
  const rows = (await sql.query(SELECT_OFFICIALS_SQL)) as OfficialRow[];
  const byId = new Map(rows.map((r) => [r.id, toAppointment(r)]));
  const seats = positions().map((p) => {
    const row = byId.get(p.id);
    byId.delete(p.id);
    return row ? { ...row, ...p } : { ...p, status: "vacant" as const };
  });
  // Besides the fixed seats, General Coordinators, Religious Leaders, ambassadors and members come from the database.
  // (Rows with old-format IDs, e.g. UNPAFLK/PA/001, are ignored until the next seed removes them.)
  const appointed = [...byId.values()].filter((r) => (r.office === "generalCoordinator" || r.office === "religiousLeader" || r.office === "peaceAmbassador" || r.office === "member") && regNumberOf(r.id) !== undefined);
  return [...seats, ...appointed];
}

/** The register for this request (read once per render). */
export const getRegister = cache(async () => makeRegister(await loadRecords()));
