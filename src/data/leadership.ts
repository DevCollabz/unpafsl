import type { District } from "@/data/regions";

/*
  UNPAF Sri Lanka governance, following the Constitution & Governance Manual
  (2026): Board of Directors -> National Executive (national officers) ->
  Secretariat -> Departments -> District operations.

  HOW TO APPOINT SOMEONE
  Add one entry to `appointments` below. Everything else (leadership page,
  department page, district list, verification page and QR code) updates
  automatically. Offices with no entry show "To be appointed".

    {
      id: "UNPAFLK/DD/2026/001",           // printed on the ID card and QR code
      name: "Full name as it should appear",
      office: "departmentDirector",
      department: "youth",                 // for department directors
      // district: "kandy",                // for district coordinators
      photo: "/media/leadership/<file>.jpg", // square or portrait, 600px+
      since: "2026-01-01", until: "2027-12-31",
      status: "active",
    },

  ID FORMAT  UNPAFLK/<series>/<year of appointment>/<3-digit number>
  Series: NO national officer, BD board director, NE National Executive member,
          DD department director, NC national coordinator, DC district coordinator,
          PA Peace Ambassador.
  Never reuse an ID. When an appointment ends, change its status instead of
  deleting it, so an old card still shows that it is no longer valid.

  Names, titles and responsibilities come from the manual. Records marked
  `placeholder` still need their ID number and dates confirmed by the Board.
*/

/** Offices in the governance structure. Labels: messages `leadership.offices.<office>`. */
export const offices = [
  "president",
  "vicePresident",
  "secretaryGeneral",
  "treasurer",
  "boardDirector",
  "executiveMember",
  "departmentDirector",
  "nationalCoordinator",
  "districtCoordinator",
  // Peace Ambassador appointments made by UNPAF Sri Lanka (manual section 7).
  // Link to the profile with `ambassador`; set `district` or `department` as the scope.
  "peaceAmbassador",
] as const;
export type Office = (typeof offices)[number];

/** The four national officers, in display order. */
export const nationalOfficers = ["president", "vicePresident", "secretaryGeneral", "treasurer"] as const satisfies readonly Office[];

/** ID series per office (the second part of an appointment ID). */
export const officeSeries: Record<Office, string> = {
  president: "NO",
  vicePresident: "NO",
  secretaryGeneral: "NO",
  treasurer: "NO",
  boardDirector: "BD",
  executiveMember: "NE",
  departmentDirector: "DD",
  nationalCoordinator: "NC",
  districtCoordinator: "DC",
  peaceAmbassador: "PA",
};

/** Governance levels from the manual (section 1). Text: messages `leadership.levels.<level>`. */
export const governanceLevels = ["board", "executive", "secretariat", "departments", "districts"] as const;
export type GovernanceLevel = (typeof governanceLevels)[number];

/**
 * Departments and programme areas (manual section 8), in the manual's order.
 * Text: messages `departments.items.<id>` (title, summary, focus list).
 */
export const departmentIds = [
  "peace-security",
  "human-rights",
  "humanitarian",
  "women",
  "children",
  "youth",
  "education",
  "elderly",
  "drug-prevention",
  "health",
  "livelihoods",
  "climate",
  "volunteer",
  "international",
  "research",
] as const;
export type DepartmentId = (typeof departmentIds)[number];

/**
 * Department colours, following the manual's tiles (navy, teal, blue, purple,
 * orange). Shades are darkened so white text on them meets WCAG AA.
 */
const palette = ["#0b3a57", "#0e7c6b", "#1f6fbf", "#6b3fb8", "#c2410c"] as const;
export const departmentColor = (id: DepartmentId) => palette[departmentIds.indexOf(id) % palette.length];

export function isDepartmentId(v: unknown): v is DepartmentId {
  return typeof v === "string" && (departmentIds as readonly string[]).includes(v);
}

/** Lifecycle of an appointment (manual section 7: appointments may be reviewed, suspended or revoked). */
export const appointmentStatuses = ["active", "pending", "expired", "suspended", "revoked"] as const;
export type AppointmentStatus = (typeof appointmentStatuses)[number];

export interface Appointment {
  /** Official ID, e.g. "UNPAFLK/NO/2026/001". */
  id: string;
  /** Shown as written in every language. */
  name: string;
  office: Office;
  credentials?: string;
  photo?: string;
  department?: DepartmentId;
  district?: District;
  /** ISO dates (yyyy-mm-dd). */
  since?: string;
  until?: string;
  status: AppointmentStatus;
  /** Slug of the same person's ambassador profile, if any. */
  ambassador?: string;
  /** ID number and dates still to be confirmed by the Board. */
  placeholder?: boolean;
}

export const appointments: Appointment[] = [
  {
    id: "UNPAFLK/NO/2026/001",
    name: "Dr. Badurdeen Hameed Saiyadeen",
    office: "president",
    credentials: "D. Hum, Ph.D",
    photo: "/media/ambassadors/dr-b-h-saiyadeen.jpg",
    status: "pending",
    ambassador: "dr-b-h-saiyadeen",
    placeholder: true,
  },
  {
    id: "UNPAFLK/NO/2026/002",
    name: "Dr. G K Manoj Nishantha Ganepalla",
    office: "secretaryGeneral",
    status: "pending",
    placeholder: true,
  },
];

// ---------------------------------------------------------------------------
// Lookups

/** URL-safe form of an ID: "UNPAFLK/NO/2026/001" -> "UNPAFLK-NO-2026-001". */
export const idToCode = (id: string) => id.replace(/\//g, "-");

/** Accepts what people type or scan (any case, "/", "-", spaces) and returns the URL code. */
export function normalizeCode(input: string): string {
  return input
    .trim()
    .toUpperCase()
    .replace(/[\s/\\_.]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
}

export function findAppointment(code: string): Appointment | undefined {
  const c = normalizeCode(code);
  return appointments.find((a) => idToCode(a.id) === c);
}

/** Current holder of an office (active or pending), optionally for a department or district. */
export function holderOf(office: Office, where: { department?: DepartmentId; district?: District } = {}): Appointment | undefined {
  return appointments.find(
    (a) =>
      a.office === office &&
      (a.status === "active" || a.status === "pending") &&
      (!where.department || a.department === where.department) &&
      (!where.district || a.district === where.district),
  );
}

/** Everyone currently holding an office (for lists such as the Board). */
export function holdersOf(office: Office): Appointment[] {
  return appointments.filter((a) => a.office === office && (a.status === "active" || a.status === "pending"));
}

export function appointmentsForAmbassador(slug: string): Appointment[] {
  return appointments.filter((a) => a.ambassador === slug);
}
