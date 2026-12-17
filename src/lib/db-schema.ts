/**
 * The one table the site uses. Created (if missing) by `npm run db:seed`.
 * Dates are stored as text (yyyy-mm-dd) so no time zone can shift them.
 */
export const OFFICIALS_SETUP_SQL: string[] = [
  `
create table if not exists officials (
  id          text primary key,           -- position key: registration number, or "seat/..." for an un-numbered position
  reg_no      text,                       -- registration number, e.g. <HS/SL/0007AMB>>UNPAFSL>2027>IDC
  office      text not null,
  department  text,
  province    text,
  district    text,
  name        text,                       -- null while the position is vacant
  credentials text,
  bio         text,
  photo_url   text,                       -- Cloudinary URL
  ambassador_photo_url text,              -- photo on the Ambassadors page (optional)
  since       text,
  until       text,
  status      text not null default 'vacant',
  sort        integer not null default 0,
  updated_at  timestamptz not null default now()
)`,
  // For databases created before these columns existed.
  "alter table officials add column if not exists bio text",
  "alter table officials add column if not exists ambassador_photo_url text",
  "alter table officials add column if not exists reg_no text",
];

/** Inserts or updates every row of a JSON array ($1) in one statement. */
export const UPSERT_OFFICIALS_SQL = `insert into officials (id, reg_no, office, department, province, district, name, credentials, bio, photo_url, ambassador_photo_url, since, until, status, sort)
  select id, reg_no, office, department, province, district, name, credentials, bio, photo_url, ambassador_photo_url, since, until, status, sort
  from json_to_recordset($1::json) as x(id text, reg_no text, office text, department text, province text, district text, name text,
  credentials text, bio text, photo_url text, ambassador_photo_url text, since text, until text, status text, sort integer)
  on conflict (id) do update set
  reg_no = excluded.reg_no, office = excluded.office, department = excluded.department, province = excluded.province, district = excluded.district,
  name = excluded.name, credentials = excluded.credentials, bio = excluded.bio, photo_url = excluded.photo_url,
  ambassador_photo_url = excluded.ambassador_photo_url, since = excluded.since,
  until = excluded.until, status = excluded.status, sort = excluded.sort, updated_at = now()`;

/** Rows in the database that are not in the given ID list ($1). */
export const STALE_OFFICIALS_SQL = "select id from officials where not (id = any($1::text[])) and id not like 'UNPAFLK/%'";

/** Removes rows no longer in the file that nobody holds (e.g. a seat that was removed). Held rows are kept. */
export const DELETE_VACANT_STALE_SQL = "delete from officials where not (id = any($1::text[])) and name is null and id not like 'UNPAFLK/%' returning id";

/** One-time clean-up: rows with the old "UNPAFLK/BD/001" IDs, replaced by registration numbers. */
export const DELETE_OLD_FORMAT_SQL = "delete from officials where id like 'UNPAFLK/%' returning id";

/** select * so a table created before a column was added (e.g. bio) still reads; missing columns are undefined. */
export const SELECT_OFFICIALS_SQL = "select * from officials";

export interface OfficialRow {
  id: string;
  reg_no?: string | null;
  office: string;
  department: string | null;
  province: string | null;
  district: string | null;
  name: string | null;
  credentials: string | null;
  bio?: string | null;
  photo_url: string | null;
  ambassador_photo_url?: string | null;
  since: string | null;
  until: string | null;
  status: string;
  sort: number;
}
