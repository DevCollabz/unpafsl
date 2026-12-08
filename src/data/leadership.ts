import type { District } from "@/data/regions";

/*
  ============================================================================
  UNPAF SRI LANKA – PEOPLE REGISTER
  ============================================================================
  Everyone shown on the website lives in this one file: national officers,
  Board of Directors, Executive Council, department directors, national and
  district coordinators, and Peace Ambassadors.

  TO ADD A PERSON: copy an example line into the right list below and fill it
  in. Each list can hold as many people as you need. The website then shows
  their card, ID card, QR code and verification page automatically. Lists
  that are empty show "To be appointed".

    { id: "UNPAFLK/BD/2026/001", name: "Full Name", photo: "/media/people/full-name.jpg" },

  Optional fields:
    credentials: "Ph.D"              shown under the name
    photo: "/media/people/x.jpg"     portrait, at least 600px wide (put the file in public/media/people/)
    since: "2026-01-01"              start of term
    until: "2028-12-31"              end of term
    status: "active"                 active (default) | pending | expired | suspended | revoked
    title: "Deputy Director"         replaces the default title on the card

  ID FORMAT  UNPAFLK/<series>/<year>/<number>, e.g. UNPAFLK/DD/2026/004.
  Never reuse an ID. When someone leaves, set status to "expired" (or
  "revoked") instead of deleting them, so their old QR code shows the card
  is no longer valid.

  Entries marked PLACEHOLDER still need their real ID and dates confirmed.
*/

type Person = {
  id: string;
  name: string;
  credentials?: string;
  photo?: string;
  since?: string;
  until?: string;
  status?: AppointmentStatus;
  /** Custom title instead of the office name (e.g. "Deputy Director"). */
  title?: string;
};

// ---------------------------------------------------------------------------
// 1. NATIONAL OFFICERS (series NO) – one list per office
// ---------------------------------------------------------------------------
const president: Person[] = [
  // PLACEHOLDER ID
  { id: "UNPAFLK/NO/2026/001", name: "Dr. Badurdeen Hameed Saiyadeen", credentials: "D. Hum, Ph.D", photo: "/media/people/dr-b-h-saiyadeen.jpg", status: "pending" },
];
const vicePresident: Person[] = [];
const secretaryGeneral: Person[] = [
  // PLACEHOLDER ID
  { id: "UNPAFLK/NO/2026/002", name: "Dr. G K Manoj Nishantha Ganepalla", status: "pending" },
];
const treasurer: Person[] = [];

// ---------------------------------------------------------------------------
// 2. BOARD OF DIRECTORS (series BD)
// ---------------------------------------------------------------------------
const boardOfDirectors: Person[] = [
  // { id: "UNPAFLK/BD/2026/001", name: "Full Name" },
];

// ---------------------------------------------------------------------------
// 3. EXECUTIVE COUNCIL / NATIONAL EXECUTIVE (series NE)
// ---------------------------------------------------------------------------
const executiveCouncil: Person[] = [
  // { id: "UNPAFLK/NE/2026/001", name: "Full Name" },
];

// ---------------------------------------------------------------------------
// 4. DEPARTMENT DIRECTORS (series DD) – add people under their department.
//    More than one person per department is fine (e.g. title: "Deputy Director").
// ---------------------------------------------------------------------------
const departmentDirectors: Partial<Record<DepartmentId, Person[]>> = {
  // youth: [{ id: "UNPAFLK/DD/2026/001", name: "Full Name" }],
};

// ---------------------------------------------------------------------------
// 5. NATIONAL COORDINATORS (series NC)
// ---------------------------------------------------------------------------
const nationalCoordinators: Person[] = [
  // { id: "UNPAFLK/NC/2026/001", name: "Full Name" },
];

// ---------------------------------------------------------------------------
// 6. DISTRICT COORDINATORS (series DC) – add people under their district.
// ---------------------------------------------------------------------------
const districtCoordinators: Partial<Record<District, Person[]>> = {
  // kandy: [{ id: "UNPAFLK/DC/2026/001", name: "Full Name" }],
};

// ---------------------------------------------------------------------------
// 7. PEACE AMBASSADORS – Sri Lanka (series PA)
// ---------------------------------------------------------------------------
const peaceAmbassadors: Person[] = [
  // PLACEHOLDER ID
  { id: "UNPAFLK/PA/2026/001", name: "Dr. B.H. Saiyadeen", credentials: "D. Hum, Ph.D", photo: "/media/people/dr-b-h-saiyadeen.jpg", status: "pending" },
];

// ============================================================================
// Nothing below needs editing when adding people.
// ============================================================================

/** Offices. Labels: messages `leadership.offices.<office>`. */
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
  "peaceAmbassador",
] as const;
export type Office = (typeof offices)[number];

/** The four national officers, in display order. */
export const nationalOfficers = ["president", "vicePresident", "secretaryGeneral", "treasurer"] as const satisfies readonly Office[];

/** Governance levels from the manual (section 1). Text: messages `leadership.levels.<level>`. */
export const governanceLevels = ["board", "executive", "secretariat", "departments", "districts"] as const;
export type GovernanceLevel = (typeof governanceLevels)[number];

/** Departments and programme areas (manual section 8). Text: messages `departments.items.<id>`. */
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

/** Department colours following the manual's tiles, darkened so white text passes WCAG AA. */
const palette = ["#0b3a57", "#0e7c6b", "#1f6fbf", "#6b3fb8", "#c2410c"] as const;
export const departmentColor = (id: DepartmentId) => palette[departmentIds.indexOf(id) % palette.length];

export function isDepartmentId(v: unknown): v is DepartmentId {
  return typeof v === "string" && (departmentIds as readonly string[]).includes(v);
}

export const appointmentStatuses = ["active", "pending", "expired", "suspended", "revoked"] as const;
export type AppointmentStatus = (typeof appointmentStatuses)[number];

export interface Appointment extends Person {
  office: Office;
  status: AppointmentStatus;
  department?: DepartmentId;
  district?: District;
}

const inOffice = (office: Office, people: Person[], extra: Partial<Appointment> = {}): Appointment[] =>
  people.map((p) => ({ ...p, ...extra, office, status: p.status ?? "active" }));

/** Every appointment, built from the lists above. */
export const appointments: Appointment[] = [
  ...inOffice("president", president),
  ...inOffice("vicePresident", vicePresident),
  ...inOffice("secretaryGeneral", secretaryGeneral),
  ...inOffice("treasurer", treasurer),
  ...inOffice("boardDirector", boardOfDirectors),
  ...inOffice("executiveMember", executiveCouncil),
  ...Object.entries(departmentDirectors).flatMap(([d, people]) => inOffice("departmentDirector", people ?? [], { department: d as DepartmentId })),
  ...inOffice("nationalCoordinator", nationalCoordinators),
  ...Object.entries(districtCoordinators).flatMap(([d, people]) => inOffice("districtCoordinator", people ?? [], { district: d as District })),
  ...inOffice("peaceAmbassador", peaceAmbassadors),
];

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

const current = (a: Appointment) => a.status === "active" || a.status === "pending";

/** People currently holding an office, optionally for one department or district. */
export function holdersOf(office: Office, where: { department?: DepartmentId; district?: District } = {}): Appointment[] {
  return appointments.filter(
    (a) => a.office === office && current(a) && (!where.department || a.department === where.department) && (!where.district || a.district === where.district),
  );
}
