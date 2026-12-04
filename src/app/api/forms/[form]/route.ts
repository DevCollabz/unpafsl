import { getCurrentUser } from "@/lib/auth/server";
import { getDb } from "@/lib/db/client";
import { env } from "@/lib/env";
import { isFormId } from "@/lib/forms/definitions";
import { submitForm } from "@/lib/submissions";

const MAX_BODY_BYTES = 64 * 1024;

/** POST /api/forms/join | partners | contact */
export async function POST(req: Request, ctx: { params: Promise<{ form: string }> }) {
  const { form } = await ctx.params;
  if (!isFormId(form)) return Response.json({ ok: false, code: "bad_request" }, { status: 404 });

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return Response.json({ ok: false, code: "bad_request" }, { status: 413 });
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false, code: "bad_request" }, { status: 400 });
  }

  const user = await getCurrentUser();
  const locale = typeof (body as { locale?: unknown })?.locale === "string" ? String((body as { locale: string }).locale) : "en";
  const result = await submitForm(form, body, {
    db: getDb(),
    headers: req.headers,
    userId: user?.id ?? null,
    locale,
    secret: env.authSecret ?? null,
  });

  if (result.ok) return Response.json({ ok: true });
  const { status, ...rest } = result;
  return Response.json(rest, { status });
}
