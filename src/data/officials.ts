import type { Holder } from "./leadership";

/*
  ============================================================================
  UNPAF SRI LANKA – OFFICIALS  (edit this file, then run `npm run db:seed`)
  ============================================================================
  Every position below already has its fixed ID and QR code. To appoint or
  change someone, fill in `name` (and `photo` for officials) on the position's
  line. The ID and the printed QR code never change.

    "UNPAFLK/EL/001": {
      name: "Full Name",                         // empty name = position shown as "To be appointed"
      credentials: "Ph.D",                       // optional
      bio: "One or two sentences.",              // optional
      photo: "https://res.cloudinary.com/<cloud>/image/upload/c_fill,g_face,w_600,h_750/v1/unpaf/full-name.jpg",
      since: "2026-01-01", until: "2028-12-31",  // optional
      status: "active",                          // optional: active (default), pending, suspended, revoked, expired
    },

  Photos: upload to Cloudinary (Media Library → Upload), copy the image URL and
  paste it into `photo`. Coordinators and members are shown with a QR code only.
*/

export const holders: Record<string, Holder> = {
  // ==========================================================================
  // 01  BOARD OF DIRECTORS (photo)
  // ==========================================================================
  "UNPAFLK/BD/001": {
    name: "Ambassador Dr. Badurdeen H. Saiyadeen",
    credentials: "D. Hum, Ph.D",
    bio: "Committed to advancing peacebuilding, humanitarian service, interfaith harmony, human dignity and international cooperation.",
    photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797401594/hameed.jpg",
  }, // Founder & Founding President / Chairperson
  "UNPAFLK/BD/002": {
    name: "Dr. G K Manoj Nishantha Ganepalla",
    photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797401594/ganepalla.jpg",
  }, // Secretary-General
  "UNPAFLK/BD/003": {
    name: "Dr. W.A.A. Sampath Indrajith",
    credentials: "Dip in Law / BSc. Psychology / Dip in Human Rights",
    photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797401594/inrajith.jpg",
  }, // Finance Director

  // ==========================================================================
  // 02  EXECUTIVE LEADERSHIP (photo)
  // ==========================================================================
  "UNPAFLK/EL/001": { name: "", photo: "" }, // Vice President / Deputy President
  "UNPAFLK/EL/002": { name: "", photo: "" }, // Deputy Secretary / Secretary Coordinator
  "UNPAFLK/EL/003": { name: "", photo: "" }, // Finance Officer
  "UNPAFLK/EL/004": { name: "", photo: "" }, // National Executive Director

  // ==========================================================================
  // 03  NATIONAL DEPARTMENT DIRECTORS: Director and Deputy Director per department (photo)
  // ==========================================================================

  // Peace and Security / Peacebuilding
  "UNPAFLK/DD/011": { name: "", photo: "" }, // Director
  "UNPAFLK/DD/012": { name: "", photo: "" }, // Deputy Director

  // Human Rights and Human Dignity
  "UNPAFLK/DD/021": { name: "", photo: "" }, // Director
  "UNPAFLK/DD/022": { name: "", photo: "" }, // Deputy Director

  // Humanitarian Assistance
  "UNPAFLK/DD/031": { name: "", photo: "" }, // Director
  "UNPAFLK/DD/032": { name: "", photo: "" }, // Deputy Director

  // Women’s Safety and Empowerment
  "UNPAFLK/DD/041": { name: "", photo: "" }, // Director
  "UNPAFLK/DD/042": { name: "", photo: "" }, // Deputy Director

  // Children’s Development and Protection
  "UNPAFLK/DD/051": { name: "", photo: "" }, // Director
  "UNPAFLK/DD/052": { name: "", photo: "" }, // Deputy Director

  // Youth Development and Leadership
  "UNPAFLK/DD/061": { name: "", photo: "" }, // Director
  "UNPAFLK/DD/062": { name: "", photo: "" }, // Deputy Director

  // Education and Capacity Building
  "UNPAFLK/DD/071": { name: "", photo: "" }, // Director
  "UNPAFLK/DD/072": { name: "", photo: "" }, // Deputy Director

  // Elderly Care and Support
  "UNPAFLK/DD/081": { name: "", photo: "" }, // Director
  "UNPAFLK/DD/082": { name: "", photo: "" }, // Deputy Director

  // Drug Prevention and Counselling
  "UNPAFLK/DD/091": { name: "", photo: "" }, // Director
  "UNPAFLK/DD/092": { name: "", photo: "" }, // Deputy Director

  // Medical and Community Health Initiatives
  "UNPAFLK/DD/101": { name: "", photo: "" }, // Director
  "UNPAFLK/DD/102": { name: "", photo: "" }, // Deputy Director

  // Sustainable Development and Livelihoods
  "UNPAFLK/DD/111": { name: "", photo: "" }, // Director
  "UNPAFLK/DD/112": { name: "", photo: "" }, // Deputy Director

  // Climate Change and Environment
  "UNPAFLK/DD/121": { name: "", photo: "" }, // Director
  "UNPAFLK/DD/122": { name: "", photo: "" }, // Deputy Director

  // Volunteer Program
  "UNPAFLK/DD/131": { name: "", photo: "" }, // Director
  "UNPAFLK/DD/132": { name: "", photo: "" }, // Deputy Director

  // International Relations and Partnerships
  "UNPAFLK/DD/141": { name: "", photo: "" }, // Director
  "UNPAFLK/DD/142": { name: "", photo: "" }, // Deputy Director

  // Research, Advocacy and Communications
  "UNPAFLK/DD/151": { name: "", photo: "" }, // Director
  "UNPAFLK/DD/152": { name: "", photo: "" }, // Deputy Director

  // ==========================================================================
  // PROVINCIAL COORDINATORS (QR only, no photo)
  // ==========================================================================

  // Western
  "UNPAFLK/PC/011": { name: "" }, // Provincial Coordinator

  // Southern
  "UNPAFLK/PC/021": { name: "" }, // Provincial Coordinator

  // Uva
  "UNPAFLK/PC/031": { name: "" }, // Provincial Coordinator

  // Sabaragamuwa
  "UNPAFLK/PC/041": { name: "" }, // Provincial Coordinator

  // Central
  "UNPAFLK/PC/051": { name: "" }, // Provincial Coordinator

  // Northern
  "UNPAFLK/PC/061": { name: "" }, // Provincial Coordinator

  // Eastern
  "UNPAFLK/PC/071": { name: "" }, // Provincial Coordinator

  // North Western
  "UNPAFLK/PC/081": { name: "" }, // Provincial Coordinator

  // North Central
  "UNPAFLK/PC/091": { name: "" }, // Provincial Coordinator

  // ==========================================================================
  // DISTRICT TEAMS: Coordinator, Secretary, Finance, Programme, Volunteer (QR only, no photo)
  // ==========================================================================

  // Colombo
  "UNPAFLK/DC/011": { name: "" }, // District Coordinator
  "UNPAFLK/DC/012": { name: "" }, // District Secretary
  "UNPAFLK/DC/013": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/014": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/015": { name: "" }, // District Volunteer Coordinator

  // Gampaha
  "UNPAFLK/DC/021": { name: "" }, // District Coordinator
  "UNPAFLK/DC/022": { name: "" }, // District Secretary
  "UNPAFLK/DC/023": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/024": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/025": { name: "" }, // District Volunteer Coordinator

  // Kalutara
  "UNPAFLK/DC/031": { name: "" }, // District Coordinator
  "UNPAFLK/DC/032": { name: "" }, // District Secretary
  "UNPAFLK/DC/033": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/034": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/035": { name: "" }, // District Volunteer Coordinator

  // Kandy
  "UNPAFLK/DC/041": { name: "" }, // District Coordinator
  "UNPAFLK/DC/042": { name: "" }, // District Secretary
  "UNPAFLK/DC/043": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/044": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/045": { name: "" }, // District Volunteer Coordinator

  // Matale
  "UNPAFLK/DC/051": { name: "" }, // District Coordinator
  "UNPAFLK/DC/052": { name: "" }, // District Secretary
  "UNPAFLK/DC/053": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/054": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/055": { name: "" }, // District Volunteer Coordinator

  // Nuwara Eliya
  "UNPAFLK/DC/061": { name: "" }, // District Coordinator
  "UNPAFLK/DC/062": { name: "" }, // District Secretary
  "UNPAFLK/DC/063": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/064": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/065": { name: "" }, // District Volunteer Coordinator

  // Galle
  "UNPAFLK/DC/071": { name: "" }, // District Coordinator
  "UNPAFLK/DC/072": { name: "" }, // District Secretary
  "UNPAFLK/DC/073": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/074": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/075": { name: "" }, // District Volunteer Coordinator

  // Matara
  "UNPAFLK/DC/081": { name: "" }, // District Coordinator
  "UNPAFLK/DC/082": { name: "" }, // District Secretary
  "UNPAFLK/DC/083": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/084": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/085": { name: "" }, // District Volunteer Coordinator

  // Hambantota
  "UNPAFLK/DC/091": { name: "" }, // District Coordinator
  "UNPAFLK/DC/092": { name: "" }, // District Secretary
  "UNPAFLK/DC/093": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/094": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/095": { name: "" }, // District Volunteer Coordinator

  // Jaffna
  "UNPAFLK/DC/101": { name: "" }, // District Coordinator
  "UNPAFLK/DC/102": { name: "" }, // District Secretary
  "UNPAFLK/DC/103": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/104": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/105": { name: "" }, // District Volunteer Coordinator

  // Kilinochchi
  "UNPAFLK/DC/111": { name: "" }, // District Coordinator
  "UNPAFLK/DC/112": { name: "" }, // District Secretary
  "UNPAFLK/DC/113": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/114": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/115": { name: "" }, // District Volunteer Coordinator

  // Mannar
  "UNPAFLK/DC/121": { name: "" }, // District Coordinator
  "UNPAFLK/DC/122": { name: "" }, // District Secretary
  "UNPAFLK/DC/123": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/124": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/125": { name: "" }, // District Volunteer Coordinator

  // Vavuniya
  "UNPAFLK/DC/131": { name: "" }, // District Coordinator
  "UNPAFLK/DC/132": { name: "" }, // District Secretary
  "UNPAFLK/DC/133": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/134": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/135": { name: "" }, // District Volunteer Coordinator

  // Mullaitivu
  "UNPAFLK/DC/141": { name: "" }, // District Coordinator
  "UNPAFLK/DC/142": { name: "" }, // District Secretary
  "UNPAFLK/DC/143": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/144": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/145": { name: "" }, // District Volunteer Coordinator

  // Batticaloa
  "UNPAFLK/DC/151": { name: "" }, // District Coordinator
  "UNPAFLK/DC/152": { name: "" }, // District Secretary
  "UNPAFLK/DC/153": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/154": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/155": { name: "" }, // District Volunteer Coordinator

  // Ampara
  "UNPAFLK/DC/161": { name: "" }, // District Coordinator
  "UNPAFLK/DC/162": { name: "" }, // District Secretary
  "UNPAFLK/DC/163": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/164": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/165": { name: "" }, // District Volunteer Coordinator

  // Trincomalee
  "UNPAFLK/DC/171": { name: "" }, // District Coordinator
  "UNPAFLK/DC/172": { name: "" }, // District Secretary
  "UNPAFLK/DC/173": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/174": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/175": { name: "" }, // District Volunteer Coordinator

  // Kurunegala
  "UNPAFLK/DC/181": { name: "" }, // District Coordinator
  "UNPAFLK/DC/182": { name: "" }, // District Secretary
  "UNPAFLK/DC/183": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/184": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/185": { name: "" }, // District Volunteer Coordinator

  // Puttalam
  "UNPAFLK/DC/191": { name: "" }, // District Coordinator
  "UNPAFLK/DC/192": { name: "" }, // District Secretary
  "UNPAFLK/DC/193": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/194": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/195": { name: "" }, // District Volunteer Coordinator

  // Anuradhapura
  "UNPAFLK/DC/201": { name: "" }, // District Coordinator
  "UNPAFLK/DC/202": { name: "" }, // District Secretary
  "UNPAFLK/DC/203": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/204": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/205": { name: "" }, // District Volunteer Coordinator

  // Polonnaruwa
  "UNPAFLK/DC/211": { name: "" }, // District Coordinator
  "UNPAFLK/DC/212": { name: "" }, // District Secretary
  "UNPAFLK/DC/213": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/214": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/215": { name: "" }, // District Volunteer Coordinator

  // Badulla
  "UNPAFLK/DC/221": { name: "" }, // District Coordinator
  "UNPAFLK/DC/222": { name: "" }, // District Secretary
  "UNPAFLK/DC/223": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/224": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/225": { name: "" }, // District Volunteer Coordinator

  // Monaragala
  "UNPAFLK/DC/231": { name: "" }, // District Coordinator
  "UNPAFLK/DC/232": { name: "" }, // District Secretary
  "UNPAFLK/DC/233": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/234": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/235": { name: "" }, // District Volunteer Coordinator

  // Ratnapura
  "UNPAFLK/DC/241": { name: "" }, // District Coordinator
  "UNPAFLK/DC/242": { name: "" }, // District Secretary
  "UNPAFLK/DC/243": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/244": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/245": { name: "" }, // District Volunteer Coordinator

  // Kegalle
  "UNPAFLK/DC/251": { name: "" }, // District Coordinator
  "UNPAFLK/DC/252": { name: "" }, // District Secretary
  "UNPAFLK/DC/253": { name: "" }, // District Finance Coordinator
  "UNPAFLK/DC/254": { name: "" }, // District Programme Coordinator
  "UNPAFLK/DC/255": { name: "" }, // District Volunteer Coordinator
};

/** Peace Ambassadors (photo + QR). Give each a new PA number; never reuse one. */
export const ambassadors: (Holder & { id: string })[] = [
  {
    id: "UNPAFLK/PA/001",
    name: "Ambassador Dr. Badurdeen H. Saiyadeen",
    credentials: "D. Hum, Ph.D",
    photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797401594/hameed.jpg",
  },
  {
    id: "UNPAFLK/PA/002",
    name: "Dr. W.A.A. Sampath Indrajith",
    credentials: "Dip in Law / BSc. Psychology / Dip in Human Rights",
    photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797401594/inrajith.jpg", // paste Cloudinary URL
  },
  // { id: "UNPAFLK/PA/003", name: "Full Name", photo: "" },
];

/** Members (QR only, verifiable by ID; not listed on the site). */
export const members: (Holder & { id: string })[] = [
  // { id: "UNPAFLK/MB/0001", name: "Full Name" },
];
