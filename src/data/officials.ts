import type { Holder } from "./leadership";

/*
  ============================================================================
  UNPAF SRI LANKA – OFFICIALS  (edit this file, then run `npm run db:seed`)
  ============================================================================
  Every position below has its fixed registration number (as printed on the
  ID card) and QR code. To appoint or change someone, fill in `name` (and
  `photo` for officials) on the position's line. The number and the printed
  QR code never change. The QR code links to /verify/<middle part>, e.g.
  /verify/0006AMB.

    "<HS/SL/0004AMB>>UNPAFSL>2027>IDC": {
      name: "Full Name",                         // empty name = position shown as "To be appointed"
      credentials: "Ph.D",                       // optional
      bio: "One or two sentences.",              // optional
      photo: "https://res.cloudinary.com/<cloud>/image/upload/v1/full-name.jpg",
      since: "2026-01-01", until: "2028-12-31",  // optional
      status: "active",                          // optional: active (default), pending, suspended, revoked, expired
    },

  Photos: upload to Cloudinary (Media Library → Upload), copy the image URL and
  paste it into `photo`. Coordinators and members are shown with a QR code only.
  Never add NIC, passport, blood group, home address or personal email here:
  everything in this file is public.
*/

export const holders: Record<string, Holder> = {
  // ==========================================================================
  // BOARD OF DIRECTORS (photo)
  // ==========================================================================
  "<HS/SL/0001GP>>GOLBAL<UNPAF>2027>IDC": { //   1 Founder & Founding President / Chairperson
    name: "Ambassador Dr. Badurdeen H. Saiyadeen",
    credentials: "D. Hum, Ph.D",
    bio: "Committed to advancing peacebuilding, humanitarian service, interfaith harmony, human dignity and international cooperation.",
    photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797401594/hameed.jpg",
  },
  "<HS/SL/0002AMB>>UNPAFSL>2027>IDC": { //   2 Secretary-General
    name: "Dr. G K Manoj Nishantha Ganepalla",
    credentials: "Justice of the Peace (Whole Island) / Drug Counsellor",
    bio: "National Organizer (Drug Prevention), Commonwealth Buddhist Council.",
    photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797401594/ganepalla.jpg",
  },
  "<HS/SL/0003AMB>>UNPAFSL>2027>IDC": { //   3 Deputy President & Finance Director
    name: "Dr. W.A.A. Sampath Indrajith",
    credentials: "Psychology Counsellor (BSc. Psychology) / Dip in Law / Dip in Human Rights",
    photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797401594/inrajith.jpg",
  },
  "<HS/SL/00033DRT>>UNPAFSL>2027>IDC": { name: "Dr. Kamal Ronald Fernando", photo: "" }, //  33 Asian Countries Coordinator (India / Malaysia / Thailand)

  // ==========================================================================
  // EXECUTIVE LEADERSHIP (photo)
  // ==========================================================================
  "<HS/SL/0004AMB>>UNPAFSL>2027>IDC": { name: "Amb. Dr. T Shiraz Shamsudeen", photo: "" }, //   4 Deputy Secretary / Secretary Coordinator
  "<HS/SL/0005DRT>>UNPAFSL>2027>IDC": { name: "Mr. S. Nilantha Wijesinghe", photo: "" }, //   5 Finance Officer
  "<HS/SL/0006AMB>>UNPAFSL>2027>IDC": { name: "Amb. Dr. Surendra Darshika Fernando", photo: "" }, //   6 National Executive Director

  // ==========================================================================
  // NATIONAL DEPARTMENT DIRECTORS: Director and Deputy Director per department (photo)
  // ==========================================================================

  // Peace and Security / Peacebuilding
  "<HS/SL/00034DRT>>UNPAFSL>2027>IDC": { name: "", photo: "" }, //  34 Director
  "<HS/SL/00035DRT>>UNPAFSL>2027>IDC": { name: "", photo: "" }, //  35 Deputy Director

  // Human Rights and Human Dignity
  "<HS/SL/0007AMB>>UNPAFSL>2027>IDC": { name: "Amb. Dr. S.R.A.M.T.B. Rathnayake", photo: "" }, //   7 Director
  "<HS/SL/0008DRT>>UNPAFSL>2027>IDC": { name: "Dr. R.J.M.P. Kumara", photo: "" }, //   8 Deputy Director

  // Humanitarian Assistance
  "<HS/SL/00036DRT>>UNPAFSL>2027>IDC": { name: "", photo: "" }, //  36 Director
  "<HS/SL/00037DRT>>UNPAFSL>2027>IDC": { name: "", photo: "" }, //  37 Deputy Director

  // Women’s Safety and Empowerment
  "<HS/SL/0009DRT>>UNPAFSL>2027>IDC": { name: "Dr. Nadeeka Hatharasinghe", photo: "" }, //   9 Director
  "<HS/SL/00010DRT>>UNPAFSL>2027>IDC": { name: "Ms. W.M.P.S.P.S. Millawana", photo: "" }, //  10 Deputy Director

  // Children’s Development and Protection
  "<HS/SL/00011DRT>>UNPAFSL>2027>IDC": { name: "Ms. Muthumuni Punya Shyamali de Silva", photo: "" }, //  11 Director
  "<HS/SL/00012DRT>>UNPAFSL>2027>IDC": { name: "", photo: "" }, //  12 Deputy Director

  // Youth Development and Leadership
  "<HS/SL/00013AMB>>UNPAFSL>2027>IDC": { name: "Amb. Dr. Chandana Perera", photo: "" }, //  13 Director
  "<HS/SL/00014DRT>>UNPAFSL>2027>IDC": { name: "Mr. M.K.T.M. Mirihagalla", photo: "" }, //  14 Deputy Director

  // Education and Capacity Building
  "<HS/SL/00015DRT>>UNPAFSL>2027>IDC": { name: "Dr. A.P.S. Anoj De Silva", photo: "" }, //  15 Director
  "<HS/SL/00016DRT>>UNPAFSL>2027>IDC": { name: "Mr. P.J.S.K. Abeysingha", photo: "" }, //  16 Deputy Director

  // Elderly Care and Support
  "<HS/SL/00017DRT>>UNPAFSL>2027>IDC": { name: "Ms. A.K.M.S.P. Fernando", photo: "" }, //  17 Director
  "<HS/SL/00018DRT>>UNPAFSL>2027>IDC": { name: "Mr. M.M.M. Masoor", photo: "" }, //  18 Deputy Director

  // Drug Prevention and Counselling
  "<HS/SL/00019DRT>>UNPAFSL>2027>IDC": { name: "Mr. W.G.S. Udana", photo: "" }, //  19 Director
  "<HS/SL/00020DRT>>UNPAFSL>2027>IDC": { name: "Dr. Nandana Ratnayake Weerakoon", photo: "" }, //  20 Deputy Director

  // Medical and Community Health Initiatives
  "<HS/SL/00021DRT>>UNPAFSL>2027>IDC": { name: "Dr. A.A.T. Manjula Perera", photo: "" }, //  21 Director
  "<HS/SL/00022DRT>>UNPAFSL>2027>IDC": { name: "", photo: "" }, //  22 Deputy Director

  // Sustainable Development and Livelihoods
  "<HS/SL/00023DRT>>UNPAFSL>2027>IDC": { name: "Ms. W.K. Shirome Manike", photo: "" }, //  23 Director
  "<HS/SL/00024DRT>>UNPAFSL>2027>IDC": { name: "Mr. R.M.C.S.R. Kumara", photo: "" }, //  24 Deputy Director

  // Climate Change and Environment
  "<HS/SL/00025DRT>>UNPAFSL>2027>IDC": { name: "Dr. G. Sunil Jayarathna", photo: "" }, //  25 Director
  "<HS/SL/00026DRT>>UNPAFSL>2027>IDC": { name: "Mr. J.A.A.M.N. Jayasekara", photo: "" }, //  26 Deputy Director

  // Volunteer Program
  "<HS/SL/00027DRT>>UNPAFSL>2027>IDC": { name: "Mr. J.S.A. Perera", photo: "" }, //  27 Director
  "<HS/SL/00028DRT>>UNPAFSL>2027>IDC": { name: "Mr. B.P.T. Kumara", photo: "" }, //  28 Deputy Director

  // International Relations and Partnerships
  "<HS/SL/00029DRT>>UNPAFSL>2027>IDC": { name: "Dr. K.W.S.P. Fonseka", photo: "" }, //  29 Director
  "<HS/SL/00030DRT>>UNPAFSL>2027>IDC": { name: "", photo: "" }, //  30 Deputy Director

  // Research, Advocacy and Communications
  "<HS/SL/00031DRT>>UNPAFSL>2027>IDC": { name: "Mr. A.H. Fernando", photo: "" }, //  31 Director
  "<HS/SL/00032DRT>>UNPAFSL>2027>IDC": { name: "", photo: "" }, //  32 Deputy Director

  // ==========================================================================
  // PROVINCIAL COORDINATORS (QR only, no photo)
  // ==========================================================================

  // Western
  "<HS/SL/00038COD>>UNPAFSL>2027>IDC": { name: "" }, //  38 Provincial Coordinator

  // Southern
  "<HS/SL/00039COD>>UNPAFSL>2027>IDC": { name: "" }, //  39 Provincial Coordinator

  // Uva
  "<HS/SL/00040COD>>UNPAFSL>2027>IDC": { name: "" }, //  40 Provincial Coordinator

  // Sabaragamuwa
  "<HS/SL/00041COD>>UNPAFSL>2027>IDC": { name: "" }, //  41 Provincial Coordinator

  // Central
  "<HS/SL/00042COD>>UNPAFSL>2027>IDC": { name: "" }, //  42 Provincial Coordinator

  // Northern
  "<HS/SL/00043COD>>UNPAFSL>2027>IDC": { name: "" }, //  43 Provincial Coordinator

  // Eastern
  "<HS/SL/00044COD>>UNPAFSL>2027>IDC": { name: "" }, //  44 Provincial Coordinator

  // North Western
  "<HS/SL/00045COD>>UNPAFSL>2027>IDC": { name: "" }, //  45 Provincial Coordinator

  // North Central
  "<HS/SL/00046COD>>UNPAFSL>2027>IDC": { name: "" }, //  46 Provincial Coordinator

  // ==========================================================================
  // DISTRICT TEAMS: Coordinator, Secretary, Finance, Programme, Volunteer (QR only, no photo)
  // ==========================================================================

  // Colombo
  "<HS/SL/00047COD>>UNPAFSL>2027>IDC": { name: "" }, //  47 District Coordinator
  "<HS/SL/00048COD>>UNPAFSL>2027>IDC": { name: "" }, //  48 District Secretary
  "<HS/SL/00049COD>>UNPAFSL>2027>IDC": { name: "" }, //  49 District Finance Coordinator
  "<HS/SL/00050COD>>UNPAFSL>2027>IDC": { name: "" }, //  50 District Programme Coordinator
  "<HS/SL/00051COD>>UNPAFSL>2027>IDC": { name: "" }, //  51 District Volunteer Coordinator

  // Gampaha
  "<HS/SL/00052COD>>UNPAFSL>2027>IDC": { name: "" }, //  52 District Coordinator
  "<HS/SL/00053COD>>UNPAFSL>2027>IDC": { name: "" }, //  53 District Secretary
  "<HS/SL/00054COD>>UNPAFSL>2027>IDC": { name: "" }, //  54 District Finance Coordinator
  "<HS/SL/00055COD>>UNPAFSL>2027>IDC": { name: "" }, //  55 District Programme Coordinator
  "<HS/SL/00056COD>>UNPAFSL>2027>IDC": { name: "" }, //  56 District Volunteer Coordinator

  // Kalutara
  "<HS/SL/00057COD>>UNPAFSL>2027>IDC": { name: "" }, //  57 District Coordinator
  "<HS/SL/00058COD>>UNPAFSL>2027>IDC": { name: "" }, //  58 District Secretary
  "<HS/SL/00059COD>>UNPAFSL>2027>IDC": { name: "" }, //  59 District Finance Coordinator
  "<HS/SL/00060COD>>UNPAFSL>2027>IDC": { name: "" }, //  60 District Programme Coordinator
  "<HS/SL/00061COD>>UNPAFSL>2027>IDC": { name: "" }, //  61 District Volunteer Coordinator

  // Kandy
  "<HS/SL/00062COD>>UNPAFSL>2027>IDC": { name: "" }, //  62 District Coordinator
  "<HS/SL/00063COD>>UNPAFSL>2027>IDC": { name: "" }, //  63 District Secretary
  "<HS/SL/00064COD>>UNPAFSL>2027>IDC": { name: "" }, //  64 District Finance Coordinator
  "<HS/SL/00065COD>>UNPAFSL>2027>IDC": { name: "" }, //  65 District Programme Coordinator
  "<HS/SL/00066COD>>UNPAFSL>2027>IDC": { name: "" }, //  66 District Volunteer Coordinator

  // Matale
  "<HS/SL/00067COD>>UNPAFSL>2027>IDC": { name: "" }, //  67 District Coordinator
  "<HS/SL/00068COD>>UNPAFSL>2027>IDC": { name: "" }, //  68 District Secretary
  "<HS/SL/00069COD>>UNPAFSL>2027>IDC": { name: "" }, //  69 District Finance Coordinator
  "<HS/SL/00070COD>>UNPAFSL>2027>IDC": { name: "" }, //  70 District Programme Coordinator
  "<HS/SL/00071COD>>UNPAFSL>2027>IDC": { name: "" }, //  71 District Volunteer Coordinator

  // Nuwara Eliya
  "<HS/SL/00072COD>>UNPAFSL>2027>IDC": { name: "" }, //  72 District Coordinator
  "<HS/SL/00073COD>>UNPAFSL>2027>IDC": { name: "" }, //  73 District Secretary
  "<HS/SL/00074COD>>UNPAFSL>2027>IDC": { name: "" }, //  74 District Finance Coordinator
  "<HS/SL/00075COD>>UNPAFSL>2027>IDC": { name: "" }, //  75 District Programme Coordinator
  "<HS/SL/00076COD>>UNPAFSL>2027>IDC": { name: "" }, //  76 District Volunteer Coordinator

  // Galle
  "<HS/SL/00077COD>>UNPAFSL>2027>IDC": { name: "" }, //  77 District Coordinator
  "<HS/SL/00078COD>>UNPAFSL>2027>IDC": { name: "" }, //  78 District Secretary
  "<HS/SL/00079COD>>UNPAFSL>2027>IDC": { name: "" }, //  79 District Finance Coordinator
  "<HS/SL/00080COD>>UNPAFSL>2027>IDC": { name: "" }, //  80 District Programme Coordinator
  "<HS/SL/00081COD>>UNPAFSL>2027>IDC": { name: "" }, //  81 District Volunteer Coordinator

  // Matara
  "<HS/SL/00082COD>>UNPAFSL>2027>IDC": { name: "" }, //  82 District Coordinator
  "<HS/SL/00083COD>>UNPAFSL>2027>IDC": { name: "" }, //  83 District Secretary
  "<HS/SL/00084COD>>UNPAFSL>2027>IDC": { name: "" }, //  84 District Finance Coordinator
  "<HS/SL/00085COD>>UNPAFSL>2027>IDC": { name: "" }, //  85 District Programme Coordinator
  "<HS/SL/00086COD>>UNPAFSL>2027>IDC": { name: "" }, //  86 District Volunteer Coordinator

  // Hambantota
  "<HS/SL/00087COD>>UNPAFSL>2027>IDC": { name: "" }, //  87 District Coordinator
  "<HS/SL/00088COD>>UNPAFSL>2027>IDC": { name: "" }, //  88 District Secretary
  "<HS/SL/00089COD>>UNPAFSL>2027>IDC": { name: "" }, //  89 District Finance Coordinator
  "<HS/SL/00090COD>>UNPAFSL>2027>IDC": { name: "" }, //  90 District Programme Coordinator
  "<HS/SL/00091COD>>UNPAFSL>2027>IDC": { name: "" }, //  91 District Volunteer Coordinator

  // Jaffna
  "<HS/SL/00092COD>>UNPAFSL>2027>IDC": { name: "" }, //  92 District Coordinator
  "<HS/SL/00093COD>>UNPAFSL>2027>IDC": { name: "" }, //  93 District Secretary
  "<HS/SL/00094COD>>UNPAFSL>2027>IDC": { name: "" }, //  94 District Finance Coordinator
  "<HS/SL/00095COD>>UNPAFSL>2027>IDC": { name: "" }, //  95 District Programme Coordinator
  "<HS/SL/00096COD>>UNPAFSL>2027>IDC": { name: "" }, //  96 District Volunteer Coordinator

  // Kilinochchi
  "<HS/SL/00097COD>>UNPAFSL>2027>IDC": { name: "" }, //  97 District Coordinator
  "<HS/SL/00098COD>>UNPAFSL>2027>IDC": { name: "" }, //  98 District Secretary
  "<HS/SL/00099COD>>UNPAFSL>2027>IDC": { name: "" }, //  99 District Finance Coordinator
  "<HS/SL/000100COD>>UNPAFSL>2027>IDC": { name: "" }, // 100 District Programme Coordinator
  "<HS/SL/000101COD>>UNPAFSL>2027>IDC": { name: "" }, // 101 District Volunteer Coordinator

  // Mannar
  "<HS/SL/000102COD>>UNPAFSL>2027>IDC": { name: "" }, // 102 District Coordinator
  "<HS/SL/000103COD>>UNPAFSL>2027>IDC": { name: "" }, // 103 District Secretary
  "<HS/SL/000104COD>>UNPAFSL>2027>IDC": { name: "" }, // 104 District Finance Coordinator
  "<HS/SL/000105COD>>UNPAFSL>2027>IDC": { name: "" }, // 105 District Programme Coordinator
  "<HS/SL/000106COD>>UNPAFSL>2027>IDC": { name: "" }, // 106 District Volunteer Coordinator

  // Vavuniya
  "<HS/SL/000107COD>>UNPAFSL>2027>IDC": { name: "" }, // 107 District Coordinator
  "<HS/SL/000108COD>>UNPAFSL>2027>IDC": { name: "" }, // 108 District Secretary
  "<HS/SL/000109COD>>UNPAFSL>2027>IDC": { name: "" }, // 109 District Finance Coordinator
  "<HS/SL/000110COD>>UNPAFSL>2027>IDC": { name: "" }, // 110 District Programme Coordinator
  "<HS/SL/000111COD>>UNPAFSL>2027>IDC": { name: "" }, // 111 District Volunteer Coordinator

  // Mullaitivu
  "<HS/SL/000112COD>>UNPAFSL>2027>IDC": { name: "" }, // 112 District Coordinator
  "<HS/SL/000113COD>>UNPAFSL>2027>IDC": { name: "" }, // 113 District Secretary
  "<HS/SL/000114COD>>UNPAFSL>2027>IDC": { name: "" }, // 114 District Finance Coordinator
  "<HS/SL/000115COD>>UNPAFSL>2027>IDC": { name: "" }, // 115 District Programme Coordinator
  "<HS/SL/000116COD>>UNPAFSL>2027>IDC": { name: "" }, // 116 District Volunteer Coordinator

  // Batticaloa
  "<HS/SL/000117COD>>UNPAFSL>2027>IDC": { name: "" }, // 117 District Coordinator
  "<HS/SL/000118COD>>UNPAFSL>2027>IDC": { name: "" }, // 118 District Secretary
  "<HS/SL/000119COD>>UNPAFSL>2027>IDC": { name: "" }, // 119 District Finance Coordinator
  "<HS/SL/000120COD>>UNPAFSL>2027>IDC": { name: "" }, // 120 District Programme Coordinator
  "<HS/SL/000121COD>>UNPAFSL>2027>IDC": { name: "" }, // 121 District Volunteer Coordinator

  // Ampara
  "<HS/SL/000122COD>>UNPAFSL>2027>IDC": { name: "" }, // 122 District Coordinator
  "<HS/SL/000123COD>>UNPAFSL>2027>IDC": { name: "" }, // 123 District Secretary
  "<HS/SL/000124COD>>UNPAFSL>2027>IDC": { name: "" }, // 124 District Finance Coordinator
  "<HS/SL/000125COD>>UNPAFSL>2027>IDC": { name: "" }, // 125 District Programme Coordinator
  "<HS/SL/000126COD>>UNPAFSL>2027>IDC": { name: "" }, // 126 District Volunteer Coordinator

  // Trincomalee
  "<HS/SL/000127COD>>UNPAFSL>2027>IDC": { name: "" }, // 127 District Coordinator
  "<HS/SL/000128COD>>UNPAFSL>2027>IDC": { name: "" }, // 128 District Secretary
  "<HS/SL/000129COD>>UNPAFSL>2027>IDC": { name: "" }, // 129 District Finance Coordinator
  "<HS/SL/000130COD>>UNPAFSL>2027>IDC": { name: "" }, // 130 District Programme Coordinator
  "<HS/SL/000131COD>>UNPAFSL>2027>IDC": { name: "" }, // 131 District Volunteer Coordinator

  // Kurunegala
  "<HS/SL/000132COD>>UNPAFSL>2027>IDC": { name: "" }, // 132 District Coordinator
  "<HS/SL/000133COD>>UNPAFSL>2027>IDC": { name: "" }, // 133 District Secretary
  "<HS/SL/000134COD>>UNPAFSL>2027>IDC": { name: "" }, // 134 District Finance Coordinator
  "<HS/SL/000135COD>>UNPAFSL>2027>IDC": { name: "" }, // 135 District Programme Coordinator
  "<HS/SL/000136COD>>UNPAFSL>2027>IDC": { name: "" }, // 136 District Volunteer Coordinator

  // Puttalam
  "<HS/SL/000137COD>>UNPAFSL>2027>IDC": { name: "" }, // 137 District Coordinator
  "<HS/SL/000138COD>>UNPAFSL>2027>IDC": { name: "" }, // 138 District Secretary
  "<HS/SL/000139COD>>UNPAFSL>2027>IDC": { name: "" }, // 139 District Finance Coordinator
  "<HS/SL/000140COD>>UNPAFSL>2027>IDC": { name: "" }, // 140 District Programme Coordinator
  "<HS/SL/000141COD>>UNPAFSL>2027>IDC": { name: "" }, // 141 District Volunteer Coordinator

  // Anuradhapura
  "<HS/SL/000142COD>>UNPAFSL>2027>IDC": { name: "" }, // 142 District Coordinator
  "<HS/SL/000143COD>>UNPAFSL>2027>IDC": { name: "" }, // 143 District Secretary
  "<HS/SL/000144COD>>UNPAFSL>2027>IDC": { name: "" }, // 144 District Finance Coordinator
  "<HS/SL/000145COD>>UNPAFSL>2027>IDC": { name: "" }, // 145 District Programme Coordinator
  "<HS/SL/000146COD>>UNPAFSL>2027>IDC": { name: "" }, // 146 District Volunteer Coordinator

  // Polonnaruwa
  "<HS/SL/000147COD>>UNPAFSL>2027>IDC": { name: "" }, // 147 District Coordinator
  "<HS/SL/000148COD>>UNPAFSL>2027>IDC": { name: "" }, // 148 District Secretary
  "<HS/SL/000149COD>>UNPAFSL>2027>IDC": { name: "" }, // 149 District Finance Coordinator
  "<HS/SL/000150COD>>UNPAFSL>2027>IDC": { name: "" }, // 150 District Programme Coordinator
  "<HS/SL/000151COD>>UNPAFSL>2027>IDC": { name: "" }, // 151 District Volunteer Coordinator

  // Badulla
  "<HS/SL/000152COD>>UNPAFSL>2027>IDC": { name: "" }, // 152 District Coordinator
  "<HS/SL/000153COD>>UNPAFSL>2027>IDC": { name: "" }, // 153 District Secretary
  "<HS/SL/000154COD>>UNPAFSL>2027>IDC": { name: "" }, // 154 District Finance Coordinator
  "<HS/SL/000155COD>>UNPAFSL>2027>IDC": { name: "" }, // 155 District Programme Coordinator
  "<HS/SL/000156COD>>UNPAFSL>2027>IDC": { name: "" }, // 156 District Volunteer Coordinator

  // Monaragala
  "<HS/SL/000157COD>>UNPAFSL>2027>IDC": { name: "" }, // 157 District Coordinator
  "<HS/SL/000158COD>>UNPAFSL>2027>IDC": { name: "" }, // 158 District Secretary
  "<HS/SL/000159COD>>UNPAFSL>2027>IDC": { name: "" }, // 159 District Finance Coordinator
  "<HS/SL/000160COD>>UNPAFSL>2027>IDC": { name: "" }, // 160 District Programme Coordinator
  "<HS/SL/000161COD>>UNPAFSL>2027>IDC": { name: "" }, // 161 District Volunteer Coordinator

  // Ratnapura
  "<HS/SL/000162COD>>UNPAFSL>2027>IDC": { name: "" }, // 162 District Coordinator
  "<HS/SL/000163COD>>UNPAFSL>2027>IDC": { name: "" }, // 163 District Secretary
  "<HS/SL/000164COD>>UNPAFSL>2027>IDC": { name: "" }, // 164 District Finance Coordinator
  "<HS/SL/000165COD>>UNPAFSL>2027>IDC": { name: "" }, // 165 District Programme Coordinator
  "<HS/SL/000166COD>>UNPAFSL>2027>IDC": { name: "" }, // 166 District Volunteer Coordinator

  // Kegalle
  "<HS/SL/000167COD>>UNPAFSL>2027>IDC": { name: "" }, // 167 District Coordinator
  "<HS/SL/000168COD>>UNPAFSL>2027>IDC": { name: "" }, // 168 District Secretary
  "<HS/SL/000169COD>>UNPAFSL>2027>IDC": { name: "" }, // 169 District Finance Coordinator
  "<HS/SL/000170COD>>UNPAFSL>2027>IDC": { name: "" }, // 170 District Programme Coordinator
  "<HS/SL/000171COD>>UNPAFSL>2027>IDC": { name: "" }, // 171 District Volunteer Coordinator
};

/**
 * Peace Ambassadors who hold no position above (photo + QR). Officials whose
 * registration number ends in AMB (or the Founding President's GP) are listed
 * on the Ambassadors page automatically. Give each new ambassador the next
 * free number (172 upward); never reuse one.
 */
export const ambassadors: (Holder & { id: string })[] = [
  // { id: "<HS/SL/000172AMB>>UNPAFSL>2027>IDC", name: "Full Name", photo: "" },
];

/** Members (QR only, verifiable by number; not listed on the site). */
export const members: (Holder & { id: string })[] = [
  // { id: "<HS/SL/000200MB>>UNPAFSL>2027>IDC", name: "Full Name" },
];
