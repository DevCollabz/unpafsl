import type { Holder } from "./leadership";

/*
  ============================================================================
  UNPAF SRI LANKA – OFFICIALS (edit this file, then run `npm run db:seed`)
  ============================================================================
  Every position already has a fixed ID and QR code (see src/data/leadership.ts
  or the exported list in qr-codes/index.csv). To appoint someone, add their
  details under the position's ID. To replace someone, change the name and
  photo; the ID and printed QR code stay the same.

    "UNPAFLK/EL/001": {
      name: "Full Name",
      credentials: "Ph.D",                     // optional
      photo: "https://res.cloudinary.com/<cloud>/image/upload/c_fill,g_face,w_600,h_750/unpaf/full-name.jpg",
      since: "2026-01-01", until: "2028-12-31", // optional
      status: "active",                         // optional: active (default), pending, suspended, revoked, expired
    },

  Photos: upload to Cloudinary (Media Library → Upload), copy the image URL and
  paste it here. Officials only; coordinators are shown with a QR code only.

  Positions without an entry are shown as "To be appointed".
*/

export const holders: Record<string, Holder> = {
  // 01 Board of Directors
  "UNPAFLK/BD/001": {
    name: "Dr. Badurdeen Hameed Saiyadeen",
    credentials: "D. Hum, Ph.D",
    photo: "/media/people/dr-b-h-saiyadeen.jpg", // PLACEHOLDER: replace with the Cloudinary URL
  },
  "UNPAFLK/BD/002": {
    name: "Dr. G K Manoj Nishantha Ganepalla",
    // photo: "https://res.cloudinary.com/...",  // PLACEHOLDER: add photo
  },
  // "UNPAFLK/BD/003": { name: "", photo: "" },  // Finance Director
  // "UNPAFLK/BD/004": { name: "", photo: "" },  // Finance Director

  // 02 Executive Leadership
  // "UNPAFLK/EL/001": { name: "", photo: "" },  // Vice President / Deputy President
  // "UNPAFLK/EL/002": { name: "", photo: "" },  // Deputy Secretary / Secretary Coordinator
  // "UNPAFLK/EL/003": { name: "", photo: "" },  // Finance Officer
  // "UNPAFLK/EL/004": { name: "", photo: "" },  // National Executive Director

  // 03 Department Directors: DD/<department><1 Director | 2 Deputy>
  // "UNPAFLK/DD/061": { name: "", photo: "" },  // Youth Development and Leadership – Director

  // Provincial Coordinators (QR only): PC/<province><seat>
  // "UNPAFLK/PC/011": { name: "" },             // Western

  // District Coordinators (QR only): DC/<district><role>
  // "UNPAFLK/DC/011": { name: "" },             // Colombo – District Coordinator
};

/** Peace Ambassadors (photo + QR). Give each a new PA number; never reuse one. */
export const ambassadors: (Holder & { id: string })[] = [
  { id: "UNPAFLK/PA/001", name: "Dr. B.H. Saiyadeen", credentials: "D. Hum, Ph.D", photo: "/media/people/dr-b-h-saiyadeen.jpg" },
];

/** Members (QR only, verifiable by ID; not listed on the site). */
export const members: (Holder & { id: string })[] = [
  // { id: "UNPAFLK/MB/0001", name: "Full Name" },
];
