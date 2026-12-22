import type { District, Province } from "@/data/regions";

/*
  Positions of UNPAF Sri Lanka and their registration numbers.

  REGISTRATION NUMBER (UNPAF standard, as issued on the ID cards)
    <HS/SL/000{no}{type}>>UNPAFSL>2027>IDC      e.g. <HS/SL/0007AMB>>UNPAFSL>2027>IDC
      no    issued in order: 1-33 the officials list (GOVERNANCE PRINCIPLES AND STRUCTURE),
            34-39, 41-48 and 50-54 General Coordinators (UNPAF MEMBER DETAILS - 2027); 40 and 49 withdrawn;
            next free number 55, then 57
      type  GP Founding President, AMB Peace Ambassador, DRT Director/Officer, COD Coordinator
  Web links and QR codes use only the distinct part, e.g. /verify/0007AMB.
  The number (7) alone identifies the record, so a link keeps working if the type changes.

  Positions 1-33 have their number from the list. Other positions (the Peace &
  Security and Humanitarian departments, provincial and district teams) get a
  number only when someone is appointed: set `regNo` on their line in
  src/data/officials.ts. Never reuse a number.
*/

/** Year printed in registration numbers. */
export const REG_YEAR = "2027";
/** The Founding President's number differs from the pattern (as issued). */
const FOUNDER_REG_NO = `<HS/SL/0001GP>>GOLBAL<UNPAF>${REG_YEAR}>IDC`;
/** Holders registered as Peace Ambassadors (type AMB). Other officials are DRT, coordinators COD. */
const ambassadorNos = new Set([2, 3, 4, 6, 7, 13]);

export const regNo = (no: number, type: string) => (no === 1 ? FOUNDER_REG_NO : `<HS/SL/000${no}${type}>>UNPAFSL>${REG_YEAR}>IDC`);
/** Example shown on the verification page. */
export const EXAMPLE_REG_NO = regNo(7, "AMB");
const officialType = (no: number) => (ambassadorNos.has(no) ? "AMB" : "DRT");

export const offices = [
  "president",
  "secretaryGeneral",
  "financeDirector",
  "asiaCoordinator",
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
  "generalCoordinator",
  "religiousLeader",
  "member",
  "peaceAmbassador",
] as const;
export type Office = (typeof offices)[number];

export const boardOffices = ["president", "secretaryGeneral", "financeDirector"] as const satisfies readonly Office[];
/** Shown last in the Global Cooperation section of the home page, not with the Board of Directors. */
export const cooperationOffice = "asiaCoordinator" satisfies Office;
export const executiveOffices = ["deputySecretary", "financeOfficer", "nationalExecutiveDirector"] as const satisfies readonly Office[];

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

/** Coordinators and members are shown with a QR code only (no photo). */
export const qrOnlyOffices: readonly Office[] = ["generalCoordinator", "provincialCoordinator", ...Object.values(districtRoleOffice), "member"];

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

/** Registration number of each department's Director (the Deputy Director is the next number), from the officials list. */
const departmentNo: Partial<Record<DepartmentId, number>> = {
  "human-rights": 7, women: 9, children: 11, youth: 13, education: 15, elderly: 17, "drug-prevention": 19, health: 21,
  livelihoods: 23, climate: 25, volunteer: 27, international: 29, research: 31,
};
/** Order from the Board and Executive Responsibilities document. */
const provinces: Province[] = ["western", "southern", "uva", "sabaragamuwa", "central", "northern", "eastern", "north-western", "north-central"];
const districtOrder: District[] = [
  "colombo", "gampaha", "kalutara", "kandy", "matale", "nuwara-eliya", "galle", "matara", "hambantota",
  "jaffna", "kilinochchi", "mannar", "vavuniya", "mullaitivu", "batticaloa", "ampara", "trincomalee",
  "kurunegala", "puttalam", "anuradhapura", "polonnaruwa", "badulla", "monaragala", "ratnapura", "kegalle",
];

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
  /** Fixed key: the registration number for numbered positions, otherwise e.g. "seat/colombo/district-coordinator". */
  id: string;
  /** Registration number shown on the ID and encoded in the QR link. Unset for an un-numbered vacant position. */
  regNo?: string;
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
  /** Photo for the Ambassadors page, if the person is also a Peace Ambassador. Falls back to `photo`. */
  ambassadorPhoto?: string;
  since?: string;
  until?: string;
  status: AppointmentStatus;
  /** Display order. */
  sort: number;
}

export type Position = Pick<Appointment, "id" | "regNo" | "office" | "department" | "province" | "district" | "sort">;

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/** Every fixed position, in display order. */
export function positions(): Position[] {
  const out: Position[] = [];
  const numbered = (no: number, p: Omit<Position, "sort" | "id" | "regNo">) => {
    const r = regNo(no, officialType(no));
    out.push({ ...p, id: r, regNo: r, sort: out.length });
  };
  const open = (key: string, p: Omit<Position, "sort" | "id" | "regNo">) => out.push({ ...p, id: `seat/${key}`, sort: out.length });
  numbered(1, { office: "president" });
  numbered(2, { office: "secretaryGeneral" });
  numbered(3, { office: "financeDirector" }); // Deputy President & Finance Director
  numbered(33, { office: "asiaCoordinator" });
  numbered(4, { office: "deputySecretary" });
  numbered(5, { office: "financeOfficer" });
  numbered(6, { office: "nationalExecutiveDirector" });
  for (const d of departmentIds) {
    const no = departmentNo[d];
    if (no) {
      numbered(no, { office: "departmentDirector", department: d });
      numbered(no + 1, { office: "deputyDirector", department: d });
    } else {
      open(`${d}/director`, { office: "departmentDirector", department: d });
      open(`${d}/deputy-director`, { office: "deputyDirector", department: d });
    }
  }
  for (const p of provinces) open(`${p}/provincial-coordinator`, { office: "provincialCoordinator", province: p });
  for (const d of districtOrder) {
    for (const r of districtRoles) open(`${d}/${kebab(districtRoleOffice[r])}`, { office: districtRoleOffice[r], district: d });
  }
  return out;
}

/** Details of the person holding a position (from src/data/officials.ts or the database). */
export interface Holder {
  /** Registration number, required when appointing someone to an un-numbered position ("seat/..."). */
  regNo?: string;
  name: string;
  credentials?: string;
  bio?: string;
  photo?: string;
  /** Photo for the Ambassadors page (officials who are also Peace Ambassadors). */
  ambassadorPhoto?: string;
  since?: string;
  until?: string;
  status?: Exclude<AppointmentStatus, "vacant">;
}

type Listed = Holder & { id: string };

/**
 * Merges fixed positions with their holders, plus the people listed by
 * registration number (General Coordinators, ambassadors, members).
 */
export function buildRecords(
  holders: Record<string, Holder>,
  extra: { coordinators?: Listed[]; religiousLeaders?: Listed[]; ambassadors: Listed[]; members: Listed[] },
): Appointment[] {
  const seats = positions();
  const known = new Set(seats.map((s) => s.id));
  const unknown = Object.keys(holders).filter((id) => !known.has(id));
  if (unknown.length) throw new Error(`Unknown position IDs in officials data: ${unknown.join(", ")}`);
  const fill = (p: Position, h?: Holder): Appointment => {
    if (!h?.name?.trim()) return { ...p, status: "vacant" };
    const reg = p.regNo ?? h.regNo?.trim();
    if (!reg) throw new Error(`${p.id}: add the person's registration number (regNo) before appointing them.`);
    if (regNumberOf(reg) === undefined) throw new Error(`${p.id}: "${reg}" is not a registration number.`);
    return { ...p, ...h, regNo: reg, name: h.name.trim(), status: h.status ?? "active" };
  };
  let sort = seats.length;
  const list = (people: Listed[] | undefined, office: Office) => (people ?? []).map(({ id, ...h }) => fill({ id, regNo: id, office, sort: sort++ }, h));
  return [
    ...seats.map((p) => fill(p, holders[p.id])),
    ...list(extra.coordinators, "generalCoordinator"),
    ...list(extra.religiousLeaders, "religiousLeader"),
    ...list(extra.ambassadors, "peaceAmbassador"),
    ...list(extra.members, "member"),
  ];
}

/**
 * Accepts what people type, paste or scan and returns the URL code (the distinct
 * part of the registration number): "<HS/SL/0007AMB>>UNPAFSL>2027>IDC", "hs/sl/0007amb",
 * "0007AMB" -> "0007AMB". Anything else is cleaned up but otherwise kept.
 */
export function normalizeCode(input: string): string {
  const s = input.trim().toUpperCase();
  const m = s.match(/HS\W*SL\W*(\d+)\s*([A-Z]*)/) ?? s.match(/^\W*(\d+)\s*([A-Z]*)\W*$/);
  if (m) return `${m[1]}${m[2]}`;
  return s.replace(/[^A-Z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
}

/** URL-safe code of a registration number: "<HS/SL/0007AMB>>UNPAFSL>2027>IDC" -> "0007AMB". */
export const idToCode = (id: string) => normalizeCode(id);

/** The number that identifies a record ("0007AMB" -> 7), or undefined. */
export function regNumberOf(code: string): number | undefined {
  const m = normalizeCode(code).match(/^(\d+)[A-Z]*$/);
  return m ? Number(m[1]) : undefined;
}

/** Officials registered as Peace Ambassadors (AMB) and the Founding President (GP). */
export const isAmbassadorId = (id: string) => /^\d+(AMB|GP)$/.test(idToCode(id));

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
    /** Finds a record by its number, so "0007AMB", "0007DRT", "7" and the full registration number all match. */
    find: (code: string) => {
      const n = regNumberOf(code);
      return n === undefined ? undefined : sorted.find((a) => a.regNo && regNumberOf(a.regNo) === n);
    },
    /** Current Peace Ambassadors: officials registered as ambassadors, then other appointed ambassadors. */
    ambassadors: () => sorted.filter((a) => current(a) && (a.office === "peaceAmbassador" || (a.regNo && isAmbassadorId(a.regNo)))),
    /** Every seat of an office (filled or vacant), for showing the structure. */
    seatsOf: (office: Office, where: { department?: DepartmentId; district?: District; province?: Province } = {}) =>
      sorted.filter((a) => match(a, office, where) && (a.status === "vacant" || current(a))),
    /** People currently holding an office. */
    holdersOf: (office: Office, where: { department?: DepartmentId; district?: District; province?: Province } = {}) =>
      sorted.filter((a) => match(a, office, where) && current(a)),
  };
}
export type Register = ReturnType<typeof makeRegister>;
