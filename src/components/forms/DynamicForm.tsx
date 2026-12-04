"use client";

import { CheckCircle2, ChevronRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { provinceDistricts, provinceOf, type Province } from "@/data/regions";
import { loose } from "@/i18n/loose";
import { forms, type FieldDef, type FormId } from "@/lib/forms/definitions";
import { splitMulti, validate, type FieldError, type FieldErrors } from "@/lib/forms/validate";
import { UploadField } from "./UploadField";

export interface FormFeatures {
  uploads: boolean;
  auth: boolean;
}

type ApiCode = "invalid" | "storage_unconfigured" | "rate_limited" | "forbidden" | "bad_request" | "save_failed" | "network";

/** Renders a form definition: translated labels, options and errors, client + server validation. */
export function DynamicForm({ id, features, initial }: { id: FormId; features: FormFeatures; initial?: Record<string, string> }) {
  const def = forms[id];
  const locale = useLocale();
  const t = loose(useTranslations("forms"));
  const [values, setValues] = useState<Record<string, string>>(initial ?? {});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [apiCode, setApiCode] = useState<ApiCode | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const label = (f: FieldDef) => (f.type === "consent" ? t("consent") : t(`${id}.fields.${f.name}`));
  const placeholder = (f: FieldDef) => (t.has(`${id}.placeholders.${f.name}`) ? t(`${id}.placeholders.${f.name}`) : undefined);
  const optionLabel = (f: FieldDef, value: string) => (f.optionSet ? t(`options.${f.optionSet}.${value}`) : value);
  const errorText = (e?: FieldError) => (e ? t(`errors.${e.code}`, e.max ? { max: e.max } : undefined) : undefined);

  const set = (name: string, v: string) =>
    setValues((s) => {
      const next = { ...s, [name]: v };
      // Picking a district fills its province, so the pair is always consistent.
      if (name === "district") {
        const p = provinceOf(v);
        if (p) next.province = p;
      }
      // Changing the province clears a district that is not in it.
      if (name === "province" && next.district && provinceOf(next.district) !== v) next.district = "";
      return next;
    });

  const toggleMulti = (name: string, opt: string, on: boolean) => {
    const cur = new Set(splitMulti(values[name] ?? ""));
    if (on) cur.add(opt);
    else cur.delete(opt);
    set(name, [...cur].join("|"));
  };

  /** Districts shown for the current province (all, when no province is chosen). */
  const optionsFor = (f: FieldDef) => {
    if (f.name !== "district" || !values.province) return f.options ?? [];
    return (provinceDistricts[values.province as Province] as readonly string[] | undefined) ?? f.options ?? [];
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const honeypot = (new FormData(e.currentTarget).get("company_fax") as string) || "";
    // Client-side check for fast feedback; the server validates everything again.
    const { errors: errs } = validate(def, values, { verifyUpload: () => true });
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus("error");
      setApiCode("invalid");
      document.getElementById(`${id}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    setApiCode(null);
    try {
      const res = await fetch(`/api/forms/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company_fax: honeypot, locale }),
      });
      const json = await res.json().catch(() => ({ ok: false, code: "save_failed" }));
      if (json.ok) {
        setStatus("done");
        setValues({});
        return;
      }
      setErrors(json.fields ?? {});
      setStatus("error");
      setApiCode((json.code as ApiCode) ?? "save_failed");
    } catch {
      setStatus("error");
      setApiCode("network");
    }
  }

  const labelCls = "mb-1.5 block text-sm font-medium text-slate-800";

  function renderField(f: FieldDef) {
    if (f.showIf && values[f.showIf.field] !== f.showIf.equals) return null;
    const fid = `${id}-${f.name}`;
    const err = errorText(errors[f.name]);
    const span = f.wide || f.type === "heading" ? "md:col-span-2" : "";
    const req = f.required ? <span className="text-red-700"> *</span> : null;
    const aria = { "aria-invalid": err ? true : undefined, "aria-describedby": err ? `${fid}-err` : undefined } as const;
    const errEl = err ? (
      <p id={`${fid}-err`} className="mt-1.5 text-sm text-red-700">
        {err}
      </p>
    ) : null;

    switch (f.type) {
      case "heading":
        return (
          <h3 key={f.name} className={`${span} border-t border-slate-200 pt-6 text-lg first:border-0 first:pt-0`}>
            {t(`${id}.headings.${f.name}`)}
          </h3>
        );
      case "upload":
        return (
          <div key={f.name} className={span}>
            <UploadField
              id={fid}
              label={label(f)}
              required={f.required}
              kind={f.accept ?? "document"}
              value={values[f.name] ?? ""}
              onChange={(v) => set(f.name, v)}
              error={err}
              uploadsEnabled={features.uploads}
              authEnabled={features.auth}
            />
          </div>
        );
      case "disclaimer":
        return (
          <div key={f.name} className={`${span} self-end`}>
            <button type="button" onClick={() => dialogRef.current?.showModal()} className="inline-flex items-center gap-1 font-semibold text-un-700 hover:underline">
              {t("disclaimer.open")}
              <ChevronRight aria-hidden className="size-4 rtl:rotate-180" />
            </button>
          </div>
        );
      case "radio":
      case "checkboxes": {
        const multi = f.type === "checkboxes";
        const sel = new Set(splitMulti(values[f.name] ?? ""));
        return (
          <fieldset key={f.name} className={span} {...aria}>
            <legend className={labelCls}>
              {label(f)}
              {req}
            </legend>
            <div className="mt-1 grid gap-2 sm:grid-cols-2">
              {f.options?.map((o, i) => (
                <label key={o} className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 has-[:checked]:border-un-600 has-[:checked]:bg-un-50">
                  <input
                    type={multi ? "checkbox" : "radio"}
                    id={i === 0 ? fid : undefined}
                    name={f.name}
                    value={o}
                    checked={multi ? sel.has(o) : values[f.name] === o}
                    onChange={(e) => (multi ? toggleMulti(f.name, o, e.target.checked) : set(f.name, o))}
                    className="size-4 shrink-0 cursor-pointer accent-un-700"
                  />
                  {optionLabel(f, o)}
                </label>
              ))}
            </div>
            {errEl}
          </fieldset>
        );
      }
      case "consent":
        return (
          <div key={f.name} className={span}>
            <label className="flex cursor-pointer items-start gap-3 rounded-lg bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
              <input
                id={fid}
                type="checkbox"
                checked={values[f.name] === "true"}
                onChange={(e) => set(f.name, e.target.checked ? "true" : "")}
                className="mt-1 size-4 shrink-0 cursor-pointer accent-un-700"
                {...aria}
              />
              <span>
                {label(f)}
                {req}
              </span>
            </label>
            {errEl}
          </div>
        );
      default: {
        const common = {
          id: fid,
          name: f.name,
          required: f.required,
          autoComplete: f.autoComplete,
          maxLength: f.max,
          placeholder: placeholder(f),
          className: "input",
          value: values[f.name] ?? "",
          ...aria,
        };
        let control: React.ReactNode;
        if (f.type === "textarea") {
          control = <textarea {...common} rows={5} onChange={(e) => set(f.name, e.target.value)} className="input resize-y" />;
        } else if (f.type === "select") {
          control = (
            <select {...common} onChange={(e) => set(f.name, e.target.value)}>
              <option value="">{placeholder(f) ?? t("select")}</option>
              {optionsFor(f).map((o) => (
                <option key={o} value={o}>
                  {optionLabel(f, o)}
                </option>
              ))}
            </select>
          );
        } else {
          control = (
            <input
              {...common}
              type={f.type}
              inputMode={f.type === "tel" ? "tel" : undefined}
              dir={f.type === "tel" || f.type === "email" || f.type === "url" ? "ltr" : undefined}
              max={f.type === "date" && f.past ? new Date().toISOString().slice(0, 10) : undefined}
              onChange={(e) => set(f.name, e.target.value)}
            />
          );
        }
        return (
          <div key={f.name} className={span}>
            <label htmlFor={fid} className={labelCls}>
              {label(f)}
              {req}
            </label>
            {control}
            {errEl}
          </div>
        );
      }
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
      <h2 className="text-2xl">{t(`${id}.title`)}</h2>
      {status === "done" ? (
        <div role="status" className="mt-6 flex gap-3 rounded-xl bg-emerald-50 p-6 text-emerald-900">
          <CheckCircle2 aria-hidden className="size-6 shrink-0" />
          <p className="text-lg">{t("success")}</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="mt-8">
          <div className="grid gap-x-6 gap-y-6 md:grid-cols-2">{def.fields.map(renderField)}</div>
          {/* Honeypot, hidden from people and assistive tech */}
          <div aria-hidden className="absolute -left-[9999px]">
            <label>
              Leave empty
              <input type="text" name="company_fax" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <p className="mt-6 text-sm text-slate-500">{t("privacy")}</p>
          {status === "error" && apiCode && (
            <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              {t(`api.${apiCode}`)}
            </p>
          )}
          <button type="submit" disabled={status === "sending"} className={buttonClass("primary", "lg", "mt-8 w-full sm:w-auto")}>
            {status === "sending" ? t("sending") : t(`${id}.submit`)}
          </button>
        </form>
      )}

      {def.fields.some((f) => f.type === "disclaimer") && (
        <dialog
          ref={dialogRef}
          aria-labelledby={`${id}-disclaimer-title`}
          className="m-auto max-w-lg rounded-2xl p-0 shadow-2xl backdrop:bg-un-950/60"
          onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        >
          <div className="p-7">
            <h3 id={`${id}-disclaimer-title`} className="text-xl">
              {t("disclaimer.title")}
            </h3>
            <p className="mt-4 text-slate-700">{t("disclaimer.body")}</p>
            <form method="dialog" className="mt-6 text-right">
              <button className={buttonClass("primary", "md")}>{t("disclaimer.close")}</button>
            </form>
          </div>
        </dialog>
      )}
    </div>
  );
}
