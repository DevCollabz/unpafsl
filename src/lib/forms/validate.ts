import { provinceOf } from "@/data/regions";
import { isPresentational, type FormDef } from "./definitions";

/**
 * Error codes map to messages at `forms.errors.<code>`, so the same validator
 * runs in the browser and on the server and every error is translated.
 */
export type ErrorCode =
  | "required"
  | "email"
  | "phone"
  | "url"
  | "date"
  | "pastDate"
  | "option"
  | "options"
  | "max"
  | "nic"
  | "provinceMismatch"
  | "consent"
  | "upload";

export interface FieldError {
  code: ErrorCode;
  max?: number;
}

export type FieldErrors = Record<string, FieldError>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Sri Lankan numbers: +94 / 0094 / 0 followed by 9 digits (spaces, dashes, brackets allowed).
const LK_PHONE = /^(?:\+94|0094|0)\d{9}$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const URL = /^https?:\/\/[^\s]+$/i;

/** Multi-select values travel as a single "|"-joined string. */
export const splitMulti = (v: string) => v.split("|").filter(Boolean);

function isRealDate(v: string) {
  if (!ISO_DATE.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(v);
}

export interface ValidateOptions {
  /** Checks an upload value (a signed reference). Missing = uploads not accepted. */
  verifyUpload?: (value: string) => boolean;
  now?: Date;
}

/** Validates raw input against a form definition. Returns errors and the cleaned values. */
export function validate(def: FormDef, input: Record<string, unknown>, opts: ValidateOptions = {}) {
  const errors: FieldErrors = {};
  const clean: Record<string, string> = {};
  const today = (opts.now ?? new Date()).toISOString().slice(0, 10);

  for (const f of def.fields) {
    if (isPresentational(f)) continue;
    if (f.showIf && String(input[f.showIf.field] ?? "") !== f.showIf.equals) continue;
    const raw = input[f.name];
    let v = typeof raw === "string" ? raw.trim() : raw === true ? "true" : "";
    if (f.type === "tel") v = v.replace(/[\s()-]/g, "");

    if (!v) {
      if (f.required) errors[f.name] = { code: f.type === "consent" ? "consent" : "required" };
      continue;
    }

    let error: FieldError | undefined;
    if (f.max && v.length > f.max) error = { code: "max", max: f.max };
    else if (f.type === "email" && !EMAIL.test(v)) error = { code: "email" };
    else if (f.type === "tel" && !LK_PHONE.test(v)) error = { code: "phone" };
    else if (f.type === "url" && !URL.test(v)) error = { code: "url" };
    else if (f.type === "date" && !isRealDate(v)) error = { code: "date" };
    else if (f.type === "date" && f.past && v > today) error = { code: "pastDate" };
    else if ((f.type === "select" || f.type === "radio") && !f.options?.includes(v)) error = { code: "option" };
    else if (f.type === "checkboxes" && !splitMulti(v).every((x) => f.options?.includes(x))) error = { code: "options" };
    else if (f.type === "consent" && v !== "true") error = { code: "consent" };
    else if (f.type === "upload" && !(opts.verifyUpload?.(v) ?? false)) error = { code: "upload" };
    else if (f.pattern && !f.pattern.regex.test(v)) error = { code: f.pattern.code };

    if (error) errors[f.name] = error;
    else clean[f.name] = f.type === "checkboxes" ? splitMulti(v).join("|") : v;
  }

  // Cross-field rule: the district must belong to the chosen province.
  if (clean.district && clean.province && provinceOf(clean.district) !== clean.province) {
    errors.district = { code: "provinceMismatch" };
    delete clean.district;
  }

  return { errors, clean };
}
