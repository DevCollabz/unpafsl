import { forms, isPresentational, type FormId } from "./definitions";
import { validate, type FieldErrors } from "./validate";

export type SubmitResult =
  | { ok: true }
  | { ok: false; status: number; code: "invalid"; fields: FieldErrors }
  | { ok: false; status: number; code: "unavailable" | "rate_limited" | "forbidden" | "bad_request" | "send_failed" };

export interface SubmitContext {
  headers: Headers;
  siteUrl: string;
  /** Delivers the cleaned submission (by email in production). Null when not configured. */
  deliver: ((formId: FormId, data: Record<string, string>, locale: string) => Promise<void>) | null;
  now?: number;
}

const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

/**
 * Best-effort limit of 5 submissions per 10 minutes per address. It is kept in
 * memory, so it resets on restart; with the honeypot that is enough for a
 * small site.
 */
export function rateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

/** Reject cross-site posts: the browser's Origin must match the site. */
function sameOrigin(headers: Headers, siteUrl: string): boolean {
  const origin = headers.get("origin");
  if (!origin) return true;
  try {
    const host = new URL(origin).host;
    return host === headers.get("host") || host === new URL(siteUrl).host;
  } catch {
    return false;
  }
}

const clientIp = (h: Headers) => h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";

/** Validates one submission and hands it to `deliver`. Framework-free so it can be unit tested. */
export async function submitForm(formId: FormId, body: unknown, ctx: SubmitContext): Promise<SubmitResult> {
  if (!sameOrigin(ctx.headers, ctx.siteUrl)) return { ok: false, status: 403, code: "forbidden" };
  if (!body || typeof body !== "object" || Array.isArray(body)) return { ok: false, status: 400, code: "bad_request" };
  const input = body as Record<string, unknown>;

  // Honeypot: bots fill this hidden field. Pretend success without sending.
  if (typeof input.company_fax === "string" && input.company_fax) return { ok: true };

  const { errors, clean } = validate(forms[formId], input);
  if (Object.keys(errors).length) return { ok: false, status: 422, code: "invalid", fields: errors };
  if (!ctx.deliver) return { ok: false, status: 503, code: "unavailable" };
  if (rateLimited(`${formId}:${clientIp(ctx.headers)}`, ctx.now)) return { ok: false, status: 429, code: "rate_limited" };

  try {
    await ctx.deliver(formId, clean, typeof input.locale === "string" ? input.locale.slice(0, 5) : "en");
    return { ok: true };
  } catch (error) {
    console.error("Delivering submission failed", error);
    return { ok: false, status: 502, code: "send_failed" };
  }
}

/** Field names in form order, for the email body. */
export function orderedFields(formId: FormId, data: Record<string, string>): [string, string][] {
  return forms[formId].fields.filter((f) => !isPresentational(f) && data[f.name]).map((f) => [f.name, data[f.name]]);
}
