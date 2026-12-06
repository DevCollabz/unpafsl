import { departmentIds } from "@/data/leadership";
import { districts, provinces } from "@/data/regions";

/*
  Form definitions shared by the browser and the API, so both validate the
  same way. Labels are message keys under `forms.<formId>.fields.<name>`;
  option labels live under `forms.options.<optionSet>.<value>`. Stored values
  are stable slugs, so changing a translation never changes the data.

  To add a field: add it here, then add its label (and placeholder) to all
  three files in messages/. To add a form: add a definition and its messages.
*/

export type FieldType =
  | "text"
  | "email"
  | "tel"
  | "date"
  | "url"
  | "select"
  | "textarea"
  | "radio"
  | "checkboxes"
  | "consent"
  | "upload"
  // Presentation only (never submitted):
  | "heading"
  | "disclaimer";

export interface FieldDef {
  name: string;
  type: FieldType;
  required?: boolean;
  /** Option values; labels come from `forms.options.<optionSet>.<value>`. */
  options?: readonly string[];
  optionSet?: string;
  max?: number;
  autoComplete?: string;
  /** Span both columns of the form grid. */
  wide?: boolean;
  /** Extra format check; the message is `forms.errors.<code>`. */
  pattern?: { regex: RegExp; code: "nic" };
  /** Dates that must not be in the future (dates of birth). */
  past?: boolean;
  /** Only render/validate when another field has a given value. */
  showIf?: { field: string; equals: string };
  /** Upload kind: decides allowed file types. */
  accept?: "image" | "document";
}

export const formIds = ["join", "partners", "contact"] as const;
export type FormId = (typeof formIds)[number];

export interface FormDef {
  id: FormId;
  fields: readonly FieldDef[];
  /** Which fields describe the person, for admin lists. */
  summary: { name: readonly string[]; email: string };
}

const PRESENTATIONAL: readonly FieldType[] = ["heading", "disclaimer"];
export const isPresentational = (f: FieldDef) => PRESENTATIONAL.includes(f.type);

// Sri Lankan NIC (old: 9 digits + V/X, new: 12 digits) or a passport number.
const NIC_OR_PASSPORT = /^(?:\d{9}[VvXx]|\d{12}|[A-Za-z]\d{7,8})$/;

const location = [
  { name: "district", type: "select", required: true, options: districts, optionSet: "district" },
  { name: "province", type: "select", required: true, options: provinces, optionSet: "province" },
] as const satisfies readonly FieldDef[];

export const forms: Record<FormId, FormDef> = {
  join: {
    id: "join",
    summary: { name: ["firstName", "lastName"], email: "email" },
    fields: [
      { name: "personal", type: "heading" },
      { name: "firstName", type: "text", required: true, max: 80, autoComplete: "given-name" },
      { name: "lastName", type: "text", required: true, max: 80, autoComplete: "family-name" },
      { name: "email", type: "email", required: true, max: 160, autoComplete: "email" },
      { name: "phone", type: "tel", required: true, autoComplete: "tel" },
      { name: "dob", type: "date", required: true, past: true, autoComplete: "bday" },
      { name: "countryOfBirth", type: "text", required: true, max: 80 },
      {
        name: "organization",
        type: "radio",
        required: true,
        options: ["business", "faith", "civil", "professional", "none"],
        optionSet: "organization",
      },
      { name: "address", type: "text", required: true, max: 300, autoComplete: "street-address" },
      ...location,
      {
        name: "education",
        type: "select",
        required: true,
        options: ["primary", "ol", "al", "diploma", "bachelor", "master", "doctorate"],
        optionSet: "education",
      },
      {
        name: "expertise",
        type: "checkboxes",
        required: true,
        options: ["management", "it", "artistic", "communication", "sales", "writing", "leadership", "other"],
        optionSet: "expertise",
      },
      {
        name: "involvement",
        type: "checkboxes",
        required: true,
        wide: true,
        options: ["volunteer", "donate", "member", "organization", "sponsorship"],
        optionSet: "involvement",
      },
      // Optional: routes the application to a department in the admin area.
      { name: "department", type: "select", options: departmentIds, optionSet: "department" },
      { name: "family", type: "heading" },
      { name: "fatherName", type: "text", required: true, max: 120 },
      { name: "motherName", type: "text", required: true, max: 120 },
      { name: "fatherDob", type: "date", required: true, past: true },
      { name: "motherDob", type: "date", required: true, past: true },
      { name: "fatherPob", type: "text", required: true, max: 120 },
      { name: "motherPob", type: "text", required: true, max: 120 },
      { name: "maritalStatus", type: "radio", required: true, options: ["single", "married", "commonLaw"], optionSet: "maritalStatus" },
      { name: "homeNumber", type: "tel" },
      { name: "emergency", type: "heading" },
      { name: "emergencyName", type: "text", required: true, max: 120 },
      { name: "emergencyNumber", type: "tel", required: true },
      { name: "relation", type: "text", required: true, max: 60 },
      { name: "identity", type: "heading" },
      { name: "photoUpload", type: "upload", accept: "image" },
      { name: "idUpload", type: "upload", accept: "document" },
      { name: "nic", type: "text", required: true, max: 12, pattern: { regex: NIC_OR_PASSPORT, code: "nic" } },
      { name: "biography", type: "textarea", required: true, wide: true, max: 3000 },
      { name: "value", type: "textarea", required: true, wide: true, max: 2000 },
      { name: "social", type: "heading" },
      { name: "facebook", type: "text", max: 200 },
      { name: "twitter", type: "text", max: 200 },
      { name: "linkedin", type: "text", max: 200 },
      { name: "instagram", type: "text", max: 200 },
      { name: "signature", type: "text", required: true, max: 120, autoComplete: "name" },
      { name: "date", type: "date", required: true },
      { name: "disclaimer", type: "disclaimer", wide: true },
      { name: "consent", type: "consent", required: true, wide: true },
    ],
  },
  partners: {
    id: "partners",
    summary: { name: ["organization"], email: "email" },
    fields: [
      { name: "organization", type: "text", required: true, max: 160, autoComplete: "organization" },
      { name: "chief", type: "text", required: true, max: 120 },
      { name: "designation", type: "text", required: true, max: 120 },
      { name: "chiefPhone", type: "tel" },
      { name: "registered", type: "radio", required: true, options: ["yes", "no"], optionSet: "yesNo" },
      { name: "registrationNumber", type: "text", required: true, max: 80, showIf: { field: "registered", equals: "yes" } },
      { name: "email", type: "email", required: true, max: 160 },
      { name: "address", type: "text", required: true, max: 300 },
      ...location,
      { name: "logoUpload", type: "upload", accept: "image", wide: true },
      { name: "projects", type: "textarea", required: true, wide: true, max: 3000 },
      { name: "social", type: "heading" },
      { name: "website", type: "url", max: 200 },
      { name: "facebook", type: "text", max: 200 },
      { name: "twitter", type: "text", max: 200 },
      { name: "instagram", type: "text", max: 200 },
      { name: "disclaimer", type: "disclaimer" },
      { name: "date", type: "date", required: true },
      { name: "consent", type: "consent", required: true, wide: true },
    ],
  },
  contact: {
    id: "contact",
    summary: { name: ["fullName"], email: "email" },
    fields: [
      { name: "fullName", type: "text", required: true, max: 120, autoComplete: "name" },
      { name: "email", type: "email", required: true, max: 160, autoComplete: "email" },
      { name: "subject", type: "text", required: true, max: 160, wide: true },
      { name: "message", type: "textarea", required: true, max: 3000, wide: true },
    ],
  },
};

export function isFormId(v: string): v is FormId {
  return (formIds as readonly string[]).includes(v);
}
