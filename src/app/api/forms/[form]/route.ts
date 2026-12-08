import { getTranslations } from "next-intl/server";
import { loose } from "@/i18n/loose";
import { env, formsEnabled } from "@/lib/env";
import { forms, isFormId, type FormId } from "@/lib/forms/definitions";
import { orderedFields, submitForm } from "@/lib/forms/submit";
import { splitMulti } from "@/lib/forms/validate";
import { escapeHtml, sendMail } from "@/lib/mail";

const MAX_BODY_BYTES = 64 * 1024;

/** Emails a submission to FORMS_TO, with English labels so the team can read every application. */
async function deliver(formId: FormId, data: Record<string, string>, locale: string) {
  const t = loose(await getTranslations({ locale: "en", namespace: "forms" }));
  const rows = orderedFields(formId, data).map(([name, value]) => {
    const f = forms[formId].fields.find((x) => x.name === name)!;
    const label = f.type === "consent" ? "Consent" : t(`${formId}.fields.${name}`);
    const shown = f.type === "consent" ? "Yes" : f.optionSet ? splitMulti(value).map((v) => t(`options.${f.optionSet}.${v}`)).join(", ") : value;
    return [label, shown] as const;
  });
  const title = `${t(`${formId}.title`)} (${locale.toUpperCase()})`;
  const summary = forms[formId].summary.name.map((k) => data[k] ?? "").join(" ").trim();
  await sendMail({
    to: env.email.formsTo!,
    replyTo: data[forms[formId].summary.email],
    subject: `[UNPAF Sri Lanka] ${title}: ${summary}`,
    text: `${title}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`,
    html: `<h2>${escapeHtml(title)}</h2><table cellpadding="6" style="border-collapse:collapse">${rows
      .map(([k, v]) => `<tr><th align="left" valign="top" style="border-bottom:1px solid #eee">${escapeHtml(k)}</th><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`)
      .join("")}</table>`,
  });
}

/** POST /api/forms/join | partners | contact */
export async function POST(req: Request, ctx: RouteContext<"/api/forms/[form]">) {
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

  const result = await submitForm(form, body, { headers: req.headers, siteUrl: env.siteUrl, deliver: formsEnabled ? deliver : null });
  if (result.ok) return Response.json({ ok: true });
  const { status, ...rest } = result;
  return Response.json(rest, { status });
}
