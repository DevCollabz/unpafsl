import "server-only";
import { and, count, desc, eq } from "drizzle-orm";
import { routing, type Locale } from "@/i18n/routing";
import type { Database } from "@/lib/db/client";
import { submissions, type SubmissionRow } from "@/lib/db/schema";
import { env } from "@/lib/env";
import { forms, type FormId } from "@/lib/forms/definitions";
import { validate, type FieldErrors } from "@/lib/forms/validate";
import { clientIp, hitRateLimit } from "@/lib/rate-limit";
import { verifyUploadRef } from "@/lib/uploads/token";

export const submissionStatuses = ["new", "reviewed", "accepted", "rejected"] as const;
export type SubmissionStatus = (typeof submissionStatuses)[number];

export type SubmitResult =
  | { ok: true }
  | { ok: false; status: number; code: "invalid"; fields: FieldErrors }
  | { ok: false; status: number; code: "storage_unconfigured" | "rate_limited" | "forbidden" | "bad_request" | "save_failed" };

export interface SubmitContext {
  db: Database | null;
  headers: Headers;
  userId: string | null;
  locale: string;
  secret: string | null;
}

const LIMIT_PER_WINDOW = 5;
const WINDOW_SECONDS = 10 * 60;

/** Reject cross-site posts: the browser's Origin must match the site. */
function sameOrigin(headers: Headers): boolean {
  const origin = headers.get("origin");
  if (!origin) return true;
  try {
    const host = new URL(origin).host;
    return host === headers.get("host") || host === new URL(env.siteUrl).host;
  } catch {
    return false;
  }
}

/** Validates and stores one form submission. Framework-free so it can be unit tested. */
export async function submitForm(formId: FormId, body: unknown, ctx: SubmitContext): Promise<SubmitResult> {
  if (!sameOrigin(ctx.headers)) return { ok: false, status: 403, code: "forbidden" };
  if (!body || typeof body !== "object" || Array.isArray(body)) return { ok: false, status: 400, code: "bad_request" };
  const input = body as Record<string, unknown>;

  // Honeypot: bots fill this hidden field. Pretend success without storing.
  if (typeof input.company_fax === "string" && input.company_fax) return { ok: true };

  const def = forms[formId];
  const { errors, clean } = validate(def, input, {
    verifyUpload: (value) => Boolean(ctx.secret && ctx.userId && verifyUploadRef(value, ctx.secret, ctx.userId)),
  });
  if (Object.keys(errors).length) return { ok: false, status: 422, code: "invalid", fields: errors };

  if (!ctx.db) return { ok: false, status: 503, code: "storage_unconfigured" };

  try {
    const key = `form:${formId}:${ctx.userId ?? clientIp(ctx.headers)}`;
    if (await hitRateLimit(ctx.db, key, LIMIT_PER_WINDOW, WINDOW_SECONDS)) {
      return { ok: false, status: 429, code: "rate_limited" };
    }
    const locale: Locale = (routing.locales as readonly string[]).includes(ctx.locale) ? (ctx.locale as Locale) : "en";
    await ctx.db.insert(submissions).values({ form: formId, data: clean, locale, userId: ctx.userId });
    return { ok: true };
  } catch (error) {
    console.error("Saving submission failed", error);
    return { ok: false, status: 500, code: "save_failed" };
  }
}

/* ---------------------------- admin queries ---------------------------- */

export const PAGE_SIZE = 20;

export async function listSubmissions(db: Database, formId: FormId, page: number) {
  const where = eq(submissions.form, formId);
  const [rows, [{ total }]] = await Promise.all([
    db
      .select()
      .from(submissions)
      .where(where)
      .orderBy(desc(submissions.createdAt))
      .limit(PAGE_SIZE)
      .offset((page - 1) * PAGE_SIZE),
    db.select({ total: count() }).from(submissions).where(where),
  ]);
  return { rows, total, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export async function countByForm(db: Database) {
  const rows = await db
    .select({ form: submissions.form, status: submissions.status, n: count() })
    .from(submissions)
    .groupBy(submissions.form, submissions.status);
  const out = {} as Record<FormId, { total: number; new: number }>;
  for (const id of Object.keys(forms) as FormId[]) out[id] = { total: 0, new: 0 };
  for (const r of rows) {
    const bucket = out[r.form as FormId];
    if (!bucket) continue;
    bucket.total += r.n;
    if (r.status === "new") bucket.new += r.n;
  }
  return out;
}

export async function getSubmission(db: Database, formId: FormId, id: string): Promise<SubmissionRow | undefined> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return undefined;
  const [row] = await db
    .select()
    .from(submissions)
    .where(and(eq(submissions.id, id), eq(submissions.form, formId)));
  return row;
}

export function submissionSummary(row: Pick<SubmissionRow, "form" | "data">) {
  const def = forms[row.form as FormId];
  if (!def) return { name: "", email: "" };
  const name = def.summary.name.map((k) => row.data[k] ?? "").join(" ").trim();
  return { name, email: row.data[def.summary.email] ?? "" };
}
