import type { Holder } from "./leadership";

/*
  ============================================================================
  UNPAF SRI LANKA – OFFICIALS  (edit this file, then run `npm run db:seed`)
  ============================================================================
  Positions 1-33 are keyed by their registration number (as printed on the ID
  card). Fill in `name` (and `photo` for officials) on the position's line.
  The QR code links to /verify/<middle part>, e.g. /verify/0006AMB.

  Positions without a number yet ("seat/..."): when you appoint someone, add
  their registration number too, e.g.
    "seat/colombo/district-coordinator": { regNo: "<HS/SL/00055COD>>UNPAFSL>2027>IDC", name: "Full Name" },
  Next free number: 55, then 57 (56 is issued; 40 and 49 were withdrawn; never reuse them).

    "<HS/SL/0004AMB>>UNPAFSL>2027>IDC": {
      name: "Full Name",                         // empty name = position shown as "To be appointed"
      credentials: "Ph.D",                       // optional
      bio: "One or two sentences.",              // optional
      photo: "https://res.cloudinary.com/<cloud>/image/upload/v1/full-name.jpg",
      ambassadorPhoto: "",                       // optional: different photo on the Ambassadors page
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
    name: "Amb. Dr. Badurdeen H. Saiyadeen",
    credentials: "Dip in Counseling, BA Christian Counseling, DD",
    bio: "Committed to advancing peacebuilding, humanitarian service, interfaith harmony, human dignity and international cooperation.",
    photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797401594/hameed.jpg",
    ambassadorPhoto: "", // Ambassadors page
  },
  "<HS/SL/0002AMB>>UNPAFSL>2027>IDC": { //   2 Secretary-General
    name: "Amb. Dr. G K Manoj Nishantha Ganepalla",
    credentials: "Justice of the Peace (Whole Island) / Drug Counsellor / Dip in Drug Abuse Management / Dip in Human Rights / Dip in Social Works",
    bio: "Chairman / Managing Director, Siripa Sewana Organization. National Organizer (Drug Prevention), Commonwealth Buddhist Council.",
    photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797401594/ganepalla.jpg",
    ambassadorPhoto: "https://res.cloudinary.com/deogjegf/image/upload/v1797587537/WhatsApp_Image_2026-12-18_at_2.51.31_PM.jpg", // Ambassadors page
  },
  "<HS/SL/0003AMB>>UNPAFSL>2027>IDC": { //   3 Deputy President & Finance Director
    name: "Amb. Dr. W.A.A. Sampath Indrajith",
    credentials: "Psychology Counsellor (BSc. Psychology) / Dip in Law / Dip in Human Rights",
    bio: "Founder – Vice Chancellor, United Global Campus of Sri Lanka. Director, United Global Higher Education Institute of Sri Lanka.",
    photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797401594/inrajith.jpg",
    ambassadorPhoto: "https://res.cloudinary.com/deogjegf/image/upload/v1797587538/WhatsApp_Image_2026-12-18_at_2.51.32_PM.jpg", // Ambassadors page
  },
  "<HS/SL/00033DRT>>UNPAFSL>2027>IDC": { name: "Dr. Kamal Ronald Fernando", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587561/WhatsApp_Image_2026-12-18_at_2.51.40_PM_2.jpg" }, //  33 Asian Countries Coordinator (India / Malaysia / Thailand)

  // ==========================================================================
  // EXECUTIVE LEADERSHIP (photo)
  // ==========================================================================
  "<HS/SL/0004AMB>>UNPAFSL>2027>IDC": { name: "Amb. Dr. T Shiraz Shamsudeen", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587539/WhatsApp_Image_2026-12-18_at_2.51.33_PM_2.jpg", ambassadorPhoto: "https://res.cloudinary.com/deogjegf/image/upload/v1797587539/WhatsApp_Image_2026-12-18_at_2.51.33_PM_2.jpg" }, //   4 Deputy Secretary / Secretary Coordinator
  "<HS/SL/0005DRT>>UNPAFSL>2027>IDC": { name: "Mr. S. Nilantha Wijesinghe", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587557/WhatsApp_Image_2026-12-18_at_2.51.39_PM_2.jpg" }, //   5 Finance Officer
  "<HS/SL/0006AMB>>UNPAFSL>2027>IDC": { name: "Amb. Dr. Surendra Darshika Fernando", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587538/WhatsApp_Image_2026-12-18_at_2.51.32_PM_1.jpg", ambassadorPhoto: "https://res.cloudinary.com/deogjegf/image/upload/v1797587538/WhatsApp_Image_2026-12-18_at_2.51.32_PM_1.jpg" }, //   6 National Executive Director

  // ==========================================================================
  // NATIONAL DEPARTMENT DIRECTORS: Director and Deputy Director per department (photo)
  // ==========================================================================

  // Peace and Security / Peacebuilding
  "seat/peace-security/director": { name: "", photo: "" }, // Director
  "seat/peace-security/deputy-director": { name: "", photo: "" }, // Deputy Director

  // Human Rights and Human Dignity
  "<HS/SL/0007AMB>>UNPAFSL>2027>IDC": { name: "Amb. Dr. S.R.A.M.T.B. Rathnayake", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587538/WhatsApp_Image_2026-12-18_at_2.51.33_PM_1.jpg", ambassadorPhoto: "https://res.cloudinary.com/deogjegf/image/upload/v1797587538/WhatsApp_Image_2026-12-18_at_2.51.33_PM_1.jpg" }, //   7 Director
  "<HS/SL/0008DRT>>UNPAFSL>2027>IDC": { name: "Dr. R.J.M.P. Kumara", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587547/WhatsApp_Image_2026-12-18_at_2.51.36_PM_1.jpg" }, //   8 Deputy Director

  // Humanitarian Assistance
  "seat/humanitarian/director": { name: "", photo: "" }, // Director
  "seat/humanitarian/deputy-director": { name: "", photo: "" }, // Deputy Director

  // Women’s Safety and Empowerment
  "<HS/SL/0009DRT>>UNPAFSL>2027>IDC": { name: "Dr. Nadeeka Hatharasinghe", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587558/WhatsApp_Image_2026-12-18_at_2.51.39_PM.jpg" }, //   9 Director
  "<HS/SL/00010DRT>>UNPAFSL>2027>IDC": { name: "Ms. W.M.P.S.P.S. Millawana", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587552/WhatsApp_Image_2026-12-18_at_2.51.38_PM_1.jpg" }, //  10 Deputy Director

  // Children’s Development and Protection
  "<HS/SL/00011DRT>>UNPAFSL>2027>IDC": { name: "Ms. Muthumuni Punya Shyamali de Silva", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587553/WhatsApp_Image_2026-12-18_at_2.51.38_PM_2.jpg" }, //  11 Director
  "<HS/SL/00012DRT>>UNPAFSL>2027>IDC": { name: "Dr. Greshan Fernando", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797679853/greshan.jpg" }, //  12 Deputy Director

  // Youth Development and Leadership
  "<HS/SL/00013AMB>>UNPAFSL>2027>IDC": { name: "Amb. Dr. Chandana Perera", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587538/WhatsApp_Image_2026-12-18_at_2.51.32_PM_2.jpg", ambassadorPhoto: "https://res.cloudinary.com/deogjegf/image/upload/v1797587538/WhatsApp_Image_2026-12-18_at_2.51.32_PM_2.jpg" }, //  13 Director
  "<HS/SL/00014DRT>>UNPAFSL>2027>IDC": { name: "Mr. M.K.T.M. Mirihagalla", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587543/WhatsApp_Image_2026-12-18_at_2.51.34_PM_2.jpg" }, //  14 Deputy Director

  // Education and Capacity Building
  "<HS/SL/00015DRT>>UNPAFSL>2027>IDC": { name: "Dr. A.P.S. Anoj De Silva", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587566/WhatsApp_Image_2026-12-18_at_2.51.42_PM.jpg" }, //  15 Director
  "<HS/SL/00016DRT>>UNPAFSL>2027>IDC": { name: "Mr. P.J.S.K. Abeysingha", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587545/WhatsApp_Image_2026-12-18_at_2.51.35_PM_1.jpg" }, //  16 Deputy Director

  // Elderly Care and Support
  "<HS/SL/00017DRT>>UNPAFSL>2027>IDC": { name: "Dr. Kithsiri Dimithri de Silva", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587554/WhatsApp_Image_2026-12-18_at_2.51.38_PM.jpg" }, //  17 Director
  "<HS/SL/00018DRT>>UNPAFSL>2027>IDC": { name: "Ms. A.K.M.S.P. Fernando", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587550/WhatsApp_Image_2026-12-18_at_2.51.37_PM_2.jpg" }, //  18 Deputy Director

  // Drug Prevention and Counselling
  "<HS/SL/00019DRT>>UNPAFSL>2027>IDC": { name: "Mr. W.G.S. Udana", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797661948/udana.jpg" }, //  19 Director
  "<HS/SL/00020DRT>>UNPAFSL>2027>IDC": { name: "Dr. Nandana Ratnayake Weerakoon", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587556/WhatsApp_Image_2026-12-18_at_2.51.39_PM_1.jpg" }, //  20 Deputy Director

  // Medical and Community Health Initiatives
  "<HS/SL/00021DRT>>UNPAFSL>2027>IDC": { name: "Dr. A.A.T. Manjula Perera", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587549/WhatsApp_Image_2026-12-18_at_2.51.37_PM_1.jpg" }, //  21 Director
  "<HS/SL/00022DRT>>UNPAFSL>2027>IDC": { name: "Mr. M.M.M. Masoor", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587546/WhatsApp_Image_2026-12-18_at_2.51.35_PM.jpg" }, //  22 Deputy Director

  // Sustainable Development and Livelihoods
  "<HS/SL/00023DRT>>UNPAFSL>2027>IDC": { name: "Ms. W.K. Shirome Manike", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587551/WhatsApp_Image_2026-12-18_at_2.51.37_PM.jpg" }, //  23 Director
  "<HS/SL/00024DRT>>UNPAFSL>2027>IDC": { name: "Mr. R.M.C.S.R. Kumara", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587544/WhatsApp_Image_2026-12-18_at_2.51.34_PM.jpg" }, //  24 Deputy Director

  // Climate Change and Environment
  "<HS/SL/00025DRT>>UNPAFSL>2027>IDC": { name: "Dr. G. Sunil Jayarathna", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587562/WhatsApp_Image_2026-12-18_at_2.51.40_PM.jpg" }, //  25 Director
  "<HS/SL/00026DRT>>UNPAFSL>2027>IDC": { name: "Mr. J.A.A.M.N. Jayasekara", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587548/WhatsApp_Image_2026-12-18_at_2.51.36_PM.jpg" }, //  26 Deputy Director

  // Volunteer Program
  "<HS/SL/00027DRT>>UNPAFSL>2027>IDC": { name: "Mr. J.S.A. Perera", photo: "https://res.cloudinary.com/dxkfytlpu/image/upload/v1792608245/APSPerera_vm9e5m.jpg" }, //  27 Director
  "<HS/SL/00028DRT>>UNPAFSL>2027>IDC": { name: "Mr. B.P.T. Kumara", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587542/WhatsApp_Image_2026-12-18_at_2.51.34_PM_1.jpg" }, //  28 Deputy Director

  // International Relations and Partnerships
  "<HS/SL/00029DRT>>UNPAFSL>2027>IDC": { name: "Dr. K.W.S.P. Fonseka", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587560/WhatsApp_Image_2026-12-18_at_2.51.40_PM_1.jpg" }, //  29 Director
  "<HS/SL/00030DRT>>UNPAFSL>2027>IDC": { name: "", photo: "" }, //  30 Deputy Director

  // Research, Advocacy and Communications
  "<HS/SL/00031DRT>>UNPAFSL>2027>IDC": { name: "Mr. A.H. Fernando", photo: "https://res.cloudinary.com/deogjegf/image/upload/v1797587540/WhatsApp_Image_2026-12-18_at_2.51.33_PM.jpg" }, //  31 Director
  "<HS/SL/00032DRT>>UNPAFSL>2027>IDC": { name: "", photo: "" }, //  32 Deputy Director

  // ==========================================================================
  // PROVINCIAL COORDINATORS (QR only, no photo)
  // ==========================================================================

  // Western
  "seat/western/provincial-coordinator": { name: "" }, // Provincial Coordinator

  // Southern
  "seat/southern/provincial-coordinator": { name: "" }, // Provincial Coordinator

  // Uva
  "seat/uva/provincial-coordinator": { name: "" }, // Provincial Coordinator

  // Sabaragamuwa
  "seat/sabaragamuwa/provincial-coordinator": { name: "" }, // Provincial Coordinator

  // Central
  "seat/central/provincial-coordinator": { name: "" }, // Provincial Coordinator

  // Northern
  "seat/northern/provincial-coordinator": { name: "" }, // Provincial Coordinator

  // Eastern
  "seat/eastern/provincial-coordinator": { name: "" }, // Provincial Coordinator

  // North Western
  "seat/north-western/provincial-coordinator": { name: "" }, // Provincial Coordinator

  // North Central
  "seat/north-central/provincial-coordinator": { name: "" }, // Provincial Coordinator

  // ==========================================================================
  // DISTRICT TEAMS: Coordinator, Secretary, Finance, Programme, Volunteer (QR only, no photo)
  // ==========================================================================

  // Colombo
  "seat/colombo/district-coordinator": { name: "" }, // District Coordinator
  "seat/colombo/district-secretary": { name: "" }, // District Secretary
  "seat/colombo/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/colombo/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/colombo/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Gampaha
  "seat/gampaha/district-coordinator": { name: "" }, // District Coordinator
  "seat/gampaha/district-secretary": { name: "" }, // District Secretary
  "seat/gampaha/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/gampaha/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/gampaha/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Kalutara
  "seat/kalutara/district-coordinator": { name: "" }, // District Coordinator
  "seat/kalutara/district-secretary": { name: "" }, // District Secretary
  "seat/kalutara/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/kalutara/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/kalutara/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Kandy
  "seat/kandy/district-coordinator": { name: "" }, // District Coordinator
  "seat/kandy/district-secretary": { name: "" }, // District Secretary
  "seat/kandy/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/kandy/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/kandy/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Matale
  "seat/matale/district-coordinator": { name: "" }, // District Coordinator
  "seat/matale/district-secretary": { name: "" }, // District Secretary
  "seat/matale/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/matale/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/matale/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Nuwara Eliya
  "seat/nuwara-eliya/district-coordinator": { name: "" }, // District Coordinator
  "seat/nuwara-eliya/district-secretary": { name: "" }, // District Secretary
  "seat/nuwara-eliya/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/nuwara-eliya/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/nuwara-eliya/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Galle
  "seat/galle/district-coordinator": { name: "" }, // District Coordinator
  "seat/galle/district-secretary": { name: "" }, // District Secretary
  "seat/galle/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/galle/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/galle/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Matara
  "seat/matara/district-coordinator": { name: "" }, // District Coordinator
  "seat/matara/district-secretary": { name: "" }, // District Secretary
  "seat/matara/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/matara/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/matara/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Hambantota
  "seat/hambantota/district-coordinator": { name: "" }, // District Coordinator
  "seat/hambantota/district-secretary": { name: "" }, // District Secretary
  "seat/hambantota/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/hambantota/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/hambantota/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Jaffna
  "seat/jaffna/district-coordinator": { name: "" }, // District Coordinator
  "seat/jaffna/district-secretary": { name: "" }, // District Secretary
  "seat/jaffna/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/jaffna/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/jaffna/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Kilinochchi
  "seat/kilinochchi/district-coordinator": { name: "" }, // District Coordinator
  "seat/kilinochchi/district-secretary": { name: "" }, // District Secretary
  "seat/kilinochchi/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/kilinochchi/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/kilinochchi/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Mannar
  "seat/mannar/district-coordinator": { name: "" }, // District Coordinator
  "seat/mannar/district-secretary": { name: "" }, // District Secretary
  "seat/mannar/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/mannar/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/mannar/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Vavuniya
  "seat/vavuniya/district-coordinator": { name: "" }, // District Coordinator
  "seat/vavuniya/district-secretary": { name: "" }, // District Secretary
  "seat/vavuniya/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/vavuniya/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/vavuniya/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Mullaitivu
  "seat/mullaitivu/district-coordinator": { name: "" }, // District Coordinator
  "seat/mullaitivu/district-secretary": { name: "" }, // District Secretary
  "seat/mullaitivu/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/mullaitivu/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/mullaitivu/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Batticaloa
  "seat/batticaloa/district-coordinator": { name: "" }, // District Coordinator
  "seat/batticaloa/district-secretary": { name: "" }, // District Secretary
  "seat/batticaloa/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/batticaloa/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/batticaloa/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Ampara
  "seat/ampara/district-coordinator": { name: "" }, // District Coordinator
  "seat/ampara/district-secretary": { name: "" }, // District Secretary
  "seat/ampara/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/ampara/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/ampara/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Trincomalee
  "seat/trincomalee/district-coordinator": { name: "" }, // District Coordinator
  "seat/trincomalee/district-secretary": { name: "" }, // District Secretary
  "seat/trincomalee/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/trincomalee/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/trincomalee/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Kurunegala
  "seat/kurunegala/district-coordinator": { name: "" }, // District Coordinator
  "seat/kurunegala/district-secretary": { name: "" }, // District Secretary
  "seat/kurunegala/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/kurunegala/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/kurunegala/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Puttalam
  "seat/puttalam/district-coordinator": { name: "" }, // District Coordinator
  "seat/puttalam/district-secretary": { name: "" }, // District Secretary
  "seat/puttalam/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/puttalam/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/puttalam/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Anuradhapura
  "seat/anuradhapura/district-coordinator": { name: "" }, // District Coordinator
  "seat/anuradhapura/district-secretary": { name: "" }, // District Secretary
  "seat/anuradhapura/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/anuradhapura/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/anuradhapura/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Polonnaruwa
  "seat/polonnaruwa/district-coordinator": { name: "" }, // District Coordinator
  "seat/polonnaruwa/district-secretary": { name: "" }, // District Secretary
  "seat/polonnaruwa/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/polonnaruwa/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/polonnaruwa/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Badulla
  "seat/badulla/district-coordinator": { name: "" }, // District Coordinator
  "seat/badulla/district-secretary": { name: "" }, // District Secretary
  "seat/badulla/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/badulla/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/badulla/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Monaragala
  "seat/monaragala/district-coordinator": { name: "" }, // District Coordinator
  "seat/monaragala/district-secretary": { name: "" }, // District Secretary
  "seat/monaragala/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/monaragala/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/monaragala/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Ratnapura
  "seat/ratnapura/district-coordinator": { name: "" }, // District Coordinator
  "seat/ratnapura/district-secretary": { name: "" }, // District Secretary
  "seat/ratnapura/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/ratnapura/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/ratnapura/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator

  // Kegalle
  "seat/kegalle/district-coordinator": { name: "" }, // District Coordinator
  "seat/kegalle/district-secretary": { name: "" }, // District Secretary
  "seat/kegalle/district-finance-coordinator": { name: "" }, // District Finance Coordinator
  "seat/kegalle/district-programme-coordinator": { name: "" }, // District Programme Coordinator
  "seat/kegalle/district-volunteer-coordinator": { name: "" }, // District Volunteer Coordinator
};

/**
 * General Coordinators (QR only, no photo), from UNPAF MEMBER DETAILS - 2027.
 * Each has their own registration number and QR code. Add new ones with the
 * next free number (55 upward); never reuse a number. 40 and 49 were withdrawn when Dr. Kithsiri became Director, Elderly Care (00017DRT) and Dr. Greshan Fernando Deputy Director, Children (00012DRT).
 */
export const coordinators: (Holder & { id: string })[] = [
  { id: "<HS/SL/00034COD>>UNPAFSL>2027>IDC", name: "Mr. R.M.W.S. Kumara" },
  { id: "<HS/SL/00035COD>>UNPAFSL>2027>IDC", name: "Ms. S.S. Kanthi" },
  { id: "<HS/SL/00036COD>>UNPAFSL>2027>IDC", name: "Mr. R.C. Subash" },
  { id: "<HS/SL/00038COD>>UNPAFSL>2027>IDC", name: "Mr. K.A.S.K. Gunarathne" },
  { id: "<HS/SL/00041COD>>UNPAFSL>2027>IDC", name: "Dr. Sumith Herdly Fernando" },
  { id: "<HS/SL/00042COD>>UNPAFSL>2027>IDC", name: "Mr. K.P.K. Lalitha Kumarasiri" },
  { id: "<HS/SL/00043COD>>UNPAFSL>2027>IDC", name: "Ms. J.A.R.N. Jayasinghe" },
  { id: "<HS/SL/00044COD>>UNPAFSL>2027>IDC", name: "Mr. G.H.G.W. Lankathilaka" },
  { id: "<HS/SL/00046COD>>UNPAFSL>2027>IDC", name: "Mr. Nissanka Bandara" },
  { id: "<HS/SL/00047COD>>UNPAFSL>2027>IDC", name: "Dr. Indika Dias Jayasinghe" },
  { id: "<HS/SL/00048COD>>UNPAFSL>2027>IDC", name: "Dr. S M Sugath Padma Kumara" },
  { id: "<HS/SL/00050COD>>UNPAFSL>2027>IDC", name: "Muhammedh Inthiqab Muhammedh Infaz" },
  { id: "<HS/SL/00051COD>>UNPAFSL>2027>IDC", name: "Mr. Mohamed Sally Ameer Mohideen" },
  { id: "<HS/SL/00052COD>>UNPAFSL>2027>IDC", name: "Moulavi Shavul Hameed Mohammadu Aroos" },
  { id: "<HS/SL/00053COD>>UNPAFSL>2027>IDC", name: "Mr. Hamid Anoos" },
  { id: "<HS/SL/00054COD>>UNPAFSL>2027>IDC", name: "Mr. Sahul Hameedu Mohamed Arafath" },
];

/**
 * Religious Leadership: the venerable Buddhist monks and nuns, shown on the About page (photo + QR).
 * They keep the registration numbers they were issued. A General Coordinator whose name ends in
 * "Thero" belongs here: move the line from `coordinators` to this list.
 */
export const religiousLeaders: (Holder & { id: string })[] = [
  { id: "<HS/SL/00037COD>>UNPAFSL>2027>IDC", name: "Rev. M.V. Sudhatha Thissa Thero", photo: "https://res.cloudinary.com/deogjegf/image/upload/PHOTO-2026-12-21-23-16-23.jpg" },
  { id: "<HS/SL/00039COD>>UNPAFSL>2027>IDC", name: "Rev. Dr. Ethimale Saddalankara Thero", photo: "https://res.cloudinary.com/deogjegf/image/upload/PHOTO-2026-12-21-23-16-22_2.jpg" },
  { id: "<HS/SL/00045COD>>UNPAFSL>2027>IDC", name: "Rev. Nehinne Ariyagnana Thero", photo: "https://res.cloudinary.com/deogjegf/image/upload/PHOTO-2026-12-21-23-16-22.jpg" },
  { id: "<HS/SL/00056COD>>UNPAFSL>2027>IDC", name: "Ven. Gangodawila Dhamma Sheelani Meheninwahanse", photo: "https://res.cloudinary.com/deogjegf/image/upload/PHOTO-2026-12-21-23-11-01.jpg" },
];
/**
 * Peace Ambassadors who hold no position above (photo + QR). Officials whose
 * registration number ends in AMB (or the Founding President's GP) are listed
 * on the Ambassadors page automatically. Give each new ambassador the next
 * free number (55 upward, after the coordinators); never reuse one.
 */
export const ambassadors: (Holder & { id: string })[] = [
  // { id: "<HS/SL/00055AMB>>UNPAFSL>2027>IDC", name: "Full Name", photo: "" },
];

/** Members (QR only, verifiable by number; not listed on the site). */
export const members: (Holder & { id: string })[] = [
  // { id: "<HS/SL/00056MB>>UNPAFSL>2027>IDC", name: "Full Name" },
];
