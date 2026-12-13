import type { District, Province } from "@/data/regions";

/*
  ============================================================================
  UNPAF SRI LANKA – PEOPLE REGISTER
  ============================================================================
  Follows "UNPAFLK – Board and Executive Responsibilities":
    01 Board of Directors      President / Chairperson, Secretary-General, Finance Directors
    02 Executive Leadership    Vice President, Deputy Secretary, Finance Officer, National Executive Director
    03 Department Directors    a Director and a Deputy Director for each department
       Provincial Coordinators one or more for each of the 9 provinces
       District Coordinators   5 roles in each of the 25 districts
       Members, Peace Ambassadors

  TO ADD A PERSON: copy an example line into the right list and fill it in.
  Lists can hold any number of people. The site then shows their card, QR code
  and verification page. Empty positions show "To be appointed".

  Officials (Board, Executive Leadership, Department Directors, Ambassadors)
  are shown with a photo and QR code. Coordinators are shown with a QR code only.

  Optional fields: credentials, photo (officials only), since / until
  ("2026-01-01"), status ("active" by default; "pending", "expired",
  "suspended" or "revoked").

  ID FORMAT  UNPAFLK/<series>/<year>/<number>, e.g. UNPAFLK/DD/2026/004
  Series: BD Board · EL Executive Leadership · DD Department Directors ·
          PC Provincial · DC District · MB Member · PA Peace Ambassador
  Never reuse an ID. When someone leaves, set status: "expired" (or "revoked")
  instead of deleting them, so their old QR code shows it is no longer valid.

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
};
/** Coordinators are shown with a QR code only, so they have no photo. */
type Coordinator = Omit<Person, "photo" | "credentials">;

// ---------------------------------------------------------------------------
// 01 BOARD OF DIRECTORS (series BD)
// ---------------------------------------------------------------------------
const president: Person[] = [
  // PLACEHOLDER ID
  { id: "UNPAFLK/BD/2026/001", name: "Dr. Badurdeen Hameed Saiyadeen", credentials: "D. Hum, Ph.D", photo: "/media/people/dr-b-h-saiyadeen.jpg", status: "pending" },
];
const secretaryGeneral: Person[] = [
  // PLACEHOLDER ID
  { id: "UNPAFLK/BD/2026/002", name: "Dr. G K Manoj Nishantha Ganepalla", status: "pending" },
];
const financeDirectors: Person[] = [
  // { id: "UNPAFLK/BD/2026/003", name: "Full Name", photo: "/media/people/full-name.jpg" },
];

// ---------------------------------------------------------------------------
// 02 EXECUTIVE LEADERSHIP (series EL)
// ---------------------------------------------------------------------------
const vicePresident: Person[] = [];
const deputySecretary: Person[] = [];
const financeOfficer: Person[] = [];
const nationalExecutiveDirector: Person[] = [];

// ---------------------------------------------------------------------------
// 03 NATIONAL DEPARTMENT DIRECTORS (series DD)
//    role: "director" or "deputy"
// ---------------------------------------------------------------------------
const departmentDirectors: (Person & { department: DepartmentId; role: "director" | "deputy" })[] = [
  // { id: "UNPAFLK/DD/2026/001", name: "Full Name", department: "youth", role: "director", photo: "/media/people/full-name.jpg" },
];

// ---------------------------------------------------------------------------
// PROVINCIAL COORDINATORS (series PC) – QR only
// ---------------------------------------------------------------------------
const provincialCoordinators: (Coordinator & { province: Province })[] = [
  // { id: "UNPAFLK/PC/2026/001", name: "Full Name", province: "western" },
];

// ---------------------------------------------------------------------------
// DISTRICT COORDINATORS (series DC) – QR only
//    role: "coordinator" | "secretary" | "finance" | "programme" | "volunteer"
// ---------------------------------------------------------------------------
const districtTeam: (Coordinator & { district: District; role: DistrictRole })[] = [
  // { id: "UNPAFLK/DC/2026/001", name: "Full Name", district: "colombo", role: "coordinator" },
];

// ---------------------------------------------------------------------------
// MEMBERS (series MB) – only verifiable by ID / QR, not listed on the site
// ---------------------------------------------------------------------------
const members: Coordinator[] = [
  // { id: "UNPAFLK/MB/2026/001", name: "Full Name" },
];

// ---------------------------------------------------------------------------
// PEACE AMBASSADORS (series PA)
// ---------------------------------------------------------------------------
const peaceAmbassadors: Person[] = [
  // PLACEHOLDER ID
  { id: "UNPAFLK/PA/2026/001", name: "Dr. B.H. Saiyadeen", credentials: "D. Hum, Ph.D", photo: "/media/people/dr-b-h-saiyadeen.jpg", status: "pending" },
];

// ============================================================================
// Nothing below needs editing when adding people.
// ============================================================================

/** Office titles. Labels: messages `leadership.offices.<office>`. */
export const offices = [
  "president",
  "secretaryGeneral",
  "financeDirector",
  "vicePresident",
  "deputySecretary",
  "financeOfficer",
  "nationalExecutiveDirector",
  "departmentDirector",
  "deputyDirector",
  "provincialCoordinator",
  "districtCoordinator",
  "districtSecretary",
  "districtFinanceCoordinator",
  "districtProgrammeCoordinator",
  "districtVolunteerCoordinator",
  "member",
  "peaceAmbassador",
] as const;
export type Office = (typeof offices)[number];

export const boardOffices = ["president", "secretaryGeneral", "financeDirector"] as const satisfies readonly Office[];
export const executiveOffices = ["vicePresident", "deputySecretary", "financeOfficer", "nationalExecutiveDirector"] as const satisfies readonly Office[];

/** The five positions in every district team, in display order. */
export const districtRoles = ["coordinator", "secretary", "finance", "programme", "volunteer"] as const;
export type DistrictRole = (typeof districtRoles)[number];
export const districtRoleOffice: Record<DistrictRole, Office> = {
  coordinator: "districtCoordinator",
  secretary: "districtSecretary",
  finance: "districtFinanceCoordinator",
  programme: "districtProgrammeCoordinator",
  volunteer: "districtVolunteerCoordinator",
};

/** Coordinators are shown with a QR code only (no photo). */
export const qrOnlyOffices: readonly Office[] = ["provincialCoordinator", ...Object.values(districtRoleOffice), "member"];

/** Governance levels (Board and Executive Responsibilities). Text: messages `leadership.levels.<level>`. */
export const governanceLevels = ["board", "executive", "departments", "provinces", "districts"] as const;
export type GovernanceLevel = (typeof governanceLevels)[number];

/** Departments and programme areas. Text: messages `departments.items.<id>`. */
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
  province?: Province;
}

const inOffice = (office: Office, people: Person[], extra: Partial<Appointment> = {}): Appointment[] =>
  people.map((p) => ({ ...p, ...extra, office, status: p.status ?? "active" }));

/** Every appointment, built from the lists above. */
export const appointments: Appointment[] = [
  ...inOffice("president", president),
  ...inOffice("secretaryGeneral", secretaryGeneral),
  ...inOffice("financeDirector", financeDirectors),
  ...inOffice("vicePresident", vicePresident),
  ...inOffice("deputySecretary", deputySecretary),
  ...inOffice("financeOfficer", financeOfficer),
  ...inOffice("nationalExecutiveDirector", nationalExecutiveDirector),
  ...departmentDirectors.map(({ role, ...p }) => ({ ...p, office: (role === "deputy" ? "deputyDirector" : "departmentDirector") as Office, status: p.status ?? "active" })),
  ...provincialCoordinators.map((p) => ({ ...p, office: "provincialCoordinator" as Office, status: p.status ?? "active" })),
  ...districtTeam.map(({ role, ...p }) => ({ ...p, office: districtRoleOffice[role], status: p.status ?? "active" })),
  ...inOffice("member", members),
  ...inOffice("peaceAmbassador", peaceAmbassadors),
];

/** URL-safe form of an ID: "UNPAFLK/BD/2026/001" -> "UNPAFLK-BD-2026-001". */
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

/** People currently holding an office, optionally for one department, province or district. */
export function holdersOf(office: Office, where: { department?: DepartmentId; district?: District; province?: Province } = {}): Appointment[] {
  return appointments.filter(
    (a) =>
      a.office === office &&
      current(a) &&
      (!where.department || a.department === where.department) &&
      (!where.district || a.district === where.district) &&
      (!where.province || a.province === where.province),
  );
}
