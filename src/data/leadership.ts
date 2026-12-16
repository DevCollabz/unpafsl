import type { District, Province } from "@/data/regions";

/*
  Positions of UNPAF Sri Lanka ("UNPAFLK – Board and Executive Responsibilities")
  and their FIXED IDs. Every position has its ID and QR code from the start;
  the person holding it (name, photo) is set in src/data/officials.ts and can
  change later without changing the ID or reprinting the QR code.

  ID FORMAT  UNPAFLK/<series>/<number>
    BD/001  President / Chairperson          EL/001  Vice President / Deputy President
    BD/002  Secretary-General                EL/002  Deputy Secretary / Secretary Coordinator
    BD/003  Finance Director                 EL/003  Finance Officer
                                             EL/004  National Executive Director
    DD/<department 01-15><1 Director | 2 Deputy Director>   e.g. DD/061 = Youth, Director
    PC/<province 01-09><seat>                               e.g. PC/011 = Western
    DC/<district 01-25><1 Coordinator | 2 Secretary | 3 Finance | 4 Programme | 5 Volunteer>
                                                            e.g. DC/042 = Kandy, District Secretary
    PA/<number>  Peace Ambassadors, MB/<number> Members (numbered as they are appointed)

  Numbers never change. To add a seat (e.g. a second Finance Director, BD/004), raise
  the count in SEATS below; existing IDs stay the same.
*/

/** How many seats some positions have. Raising a number adds seats; it never renumbers existing ones. */
export const SEATS = {
  financeDirectors: 1,
  provincialCoordinatorsPerProvince: 1,
} as const;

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

/** The five positions in every district team, in display order (= the last digit of the ID). */
export const districtRoles = ["coordinator", "secretary", "finance", "programme", "volunteer"] as const;
export type DistrictRole = (typeof districtRoles)[number];
export const districtRoleOffice: Record<DistrictRole, Office> = {
  coordinator: "districtCoordinator",
  secretary: "districtSecretary",
  finance: "districtFinanceCoordinator",
  programme: "districtProgrammeCoordinator",
  volunteer: "districtVolunteerCoordinator",
};

/** Coordinators and members are shown with a QR code only (no photo). */
export const qrOnlyOffices: readonly Office[] = ["provincialCoordinator", ...Object.values(districtRoleOffice), "member"];

/** Governance levels. Text: messages `leadership.levels.<level>`. */
export const governanceLevels = ["board", "executive", "departments", "provinces", "districts"] as const;
export type GovernanceLevel = (typeof governanceLevels)[number];

/** Departments and programme areas (manual section 8), in the manual's order. Text: messages `departments.items.<id>`. */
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

/** Fixed numbers used in IDs. Written out (not computed from list order) so they never shift. */
const departmentNo: Record<DepartmentId, number> = {
  "peace-security": 1, "human-rights": 2, humanitarian: 3, women: 4, children: 5, youth: 6, education: 7, elderly: 8,
  "drug-prevention": 9, health: 10, livelihoods: 11, climate: 12, volunteer: 13, international: 14, research: 15,
};
/** Order from the Board and Executive Responsibilities document. */
const provinceNo: Record<Province, number> = {
  western: 1, southern: 2, uva: 3, sabaragamuwa: 4, central: 5, northern: 6, eastern: 7, "north-western": 8, "north-central": 9,
};
const districtNo: Record<District, number> = {
  colombo: 1, gampaha: 2, kalutara: 3, kandy: 4, matale: 5, "nuwara-eliya": 6, galle: 7, matara: 8, hambantota: 9,
  jaffna: 10, kilinochchi: 11, mannar: 12, vavuniya: 13, mullaitivu: 14, batticaloa: 15, ampara: 16, trincomalee: 17,
  kurunegala: 18, puttalam: 19, anuradhapura: 20, polonnaruwa: 21, badulla: 22, monaragala: 23, ratnapura: 24, kegalle: 25,
};

/** Department colours following the manual's tiles, darkened so white text passes WCAG AA. */
const palette = ["#0b3a57", "#0e7c6b", "#1f6fbf", "#6b3fb8", "#c2410c"] as const;
export const departmentColor = (id: DepartmentId) => palette[departmentIds.indexOf(id) % palette.length];

export function isDepartmentId(v: unknown): v is DepartmentId {
  return typeof v === "string" && (departmentIds as readonly string[]).includes(v);
}

export const appointmentStatuses = ["vacant", "active", "pending", "expired", "suspended", "revoked"] as const;
export type AppointmentStatus = (typeof appointmentStatuses)[number];

/** One position, and who holds it. */
export interface Appointment {
  id: string;
  office: Office;
  department?: DepartmentId;
  province?: Province;
  district?: District;
  /** Empty while the position is vacant. */
  name?: string;
  credentials?: string;
  /** One or two sentences about the person (English). Shown on the card and verification page. */
  bio?: string;
  /** Cloudinary URL (or a /media/... path). Not used for coordinators. */
  photo?: string;
  since?: string;
  until?: string;
  status: AppointmentStatus;
  /** Display order. */
  sort: number;
}

export type Position = Pick<Appointment, "id" | "office" | "department" | "province" | "district" | "sort">;

const pad = (n: number, width: number) => String(n).padStart(width, "0");

/** Every fixed position, in display order. */
export function positions(): Position[] {
  const out: Position[] = [];
  const add = (p: Omit<Position, "sort">) => out.push({ ...p, sort: out.length });
  add({ id: "UNPAFLK/BD/001", office: "president" });
  add({ id: "UNPAFLK/BD/002", office: "secretaryGeneral" });
  for (let i = 0; i < SEATS.financeDirectors; i++) add({ id: `UNPAFLK/BD/${pad(3 + i, 3)}`, office: "financeDirector" });
  add({ id: "UNPAFLK/EL/001", office: "vicePresident" });
  add({ id: "UNPAFLK/EL/002", office: "deputySecretary" });
  add({ id: "UNPAFLK/EL/003", office: "financeOfficer" });
  add({ id: "UNPAFLK/EL/004", office: "nationalExecutiveDirector" });
  for (const d of departmentIds) {
    add({ id: `UNPAFLK/DD/${pad(departmentNo[d], 2)}1`, office: "departmentDirector", department: d });
    add({ id: `UNPAFLK/DD/${pad(departmentNo[d], 2)}2`, office: "deputyDirector", department: d });
  }
  for (const p of Object.keys(provinceNo) as Province[]) {
    for (let s = 1; s <= SEATS.provincialCoordinatorsPerProvince; s++) add({ id: `UNPAFLK/PC/${pad(provinceNo[p], 2)}${s}`, office: "provincialCoordinator", province: p });
  }
  for (const d of Object.keys(districtNo) as District[]) {
    districtRoles.forEach((r, i) => add({ id: `UNPAFLK/DC/${pad(districtNo[d], 2)}${i + 1}`, office: districtRoleOffice[r], district: d }));
  }
  return out;
}

/** Details of the person holding a position (from src/data/officials.ts or the database). */
export interface Holder {
  name: string;
  credentials?: string;
  bio?: string;
  photo?: string;
  since?: string;
  until?: string;
  status?: Exclude<AppointmentStatus, "vacant">;
}

/** Merges fixed positions with their holders, plus ambassadors and members (their own IDs). */
export function buildRecords(holders: Record<string, Holder>, extra: { ambassadors: (Holder & { id: string })[]; members: (Holder & { id: string })[] }): Appointment[] {
  const seats = positions();
  const known = new Set(seats.map((s) => s.id));
  const unknown = Object.keys(holders).filter((id) => !known.has(id));
  if (unknown.length) throw new Error(`Unknown position IDs in officials data: ${unknown.join(", ")}`);
  const fill = (p: Position, h?: Holder): Appointment =>
    h?.name?.trim() ? { ...p, ...h, name: h.name.trim(), status: h.status ?? "active" } : { ...p, status: "vacant" };
  let sort = seats.length;
  return [
    ...seats.map((p) => fill(p, holders[p.id])),
    ...extra.ambassadors.map(({ id, ...h }) => fill({ id, office: "peaceAmbassador", sort: sort++ }, h)),
    ...extra.members.map(({ id, ...h }) => fill({ id, office: "member", sort: sort++ }, h)),
  ];
}

/** URL-safe form of an ID: "UNPAFLK/BD/001" -> "UNPAFLK-BD-001". */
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

const current = (a: Appointment) => a.status === "active" || a.status === "pending";

/** Lookups over one set of records (from the database or the local file). */
export function makeRegister(records: Appointment[]) {
  const sorted = [...records].sort((a, b) => a.sort - b.sort);
  const match = (a: Appointment, office: Office, where: { department?: DepartmentId; district?: District; province?: Province }) =>
    a.office === office &&
    (!where.department || a.department === where.department) &&
    (!where.district || a.district === where.district) &&
    (!where.province || a.province === where.province);
  return {
    all: sorted,
    find: (code: string) => {
      const c = normalizeCode(code);
      return sorted.find((a) => idToCode(a.id) === c);
    },
    /** Every seat of an office (filled or vacant), for showing the structure. */
    seatsOf: (office: Office, where: { department?: DepartmentId; district?: District; province?: Province } = {}) =>
      sorted.filter((a) => match(a, office, where) && (a.status === "vacant" || current(a))),
    /** People currently holding an office. */
    holdersOf: (office: Office, where: { department?: DepartmentId; district?: District; province?: Province } = {}) =>
      sorted.filter((a) => match(a, office, where) && current(a)),
  };
}
export type Register = ReturnType<typeof makeRegister>;
