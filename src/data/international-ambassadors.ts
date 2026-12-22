/**
 * People in "Global Cooperation / International Ambassadors" on the home page, in this order.
 * Prof. Dr. G. Jacob Simon (`globalCooperation` in site.ts) is shown second, after the first person here.
 * Names, qualifications, countries and photos as published on https://www.unpaf.info/team-3.
 * Clicking a card opens a pop-up, with a link to the person's full profile (/ambassadors/<slug>).
 * Until these are filled in, the ID place stays empty and the QR code is the website's:
 *   bio:    one or two sentences
 *   regNo:  registration number. The ID and their own QR code appear only if the number is in the register
 *           (src/data/officials.ts), because the QR code opens that person's /verify page.
 *
 * To add someone: upload the photo to Cloudinary (UNPAF/International Ambassadors)
 * and add a line. `country` is the two-letter ISO code of the flag (add new countries to CountryFlag.tsx).
 */
export type InternationalAmbassador = { slug: string; name: string; country: string; credentials?: string; bio?: string; regNo?: string; photo: string };

const photo = (file: string) => `https://res.cloudinary.com/deogjegf/image/upload/${file}`;

export const internationalAmbassadors: InternationalAmbassador[] = [
  { slug: "anba-kunjayah", name: "His Excellency Dr. Anba Kunjayah", country: "CA", credentials: "M.Div, M.LMD, D.Min, Th.D, DBA, D.Hum, Ph.D", photo: photo("v1797945244/international-ambassadors/anba-kunjayah.jpg") },
  { slug: "jay-lees", name: "Dr. Jay Lees", country: "CA", credentials: "D.Hum", photo: photo("v1797957024/international-ambassadors/jay-lees.jpg") },
  { slug: "anita-sharaf", name: "Dr. Anita Sharaf", country: "CA", credentials: "MSW, DSW, M.Th, D.Hum", photo: photo("v1797957025/international-ambassadors/anita-sharaf.jpg") },
  { slug: "joe-ng", name: "Dr. Joe Ng", country: "HK", credentials: "B.Sc (Hon), MBA, Ph.D", photo: photo("v1797957026/international-ambassadors/joe-ng.jpg") },
  { slug: "joy-case", name: "Joy Case", country: "CA", credentials: "M.Ed.", photo: photo("v1797957028/international-ambassadors/joy-case.jpg") },
  { slug: "robbie-g-leighnibor", name: "Robbie G. Leighnibor", country: "JM", photo: photo("v1797957029/international-ambassadors/robbie-g-leighnibor.jpg") },
  { slug: "winnie-zhang", name: "Winnie Zhang", country: "CA", photo: photo("v1797957031/international-ambassadors/winnie-zhang.jpg") },
  { slug: "nikko-harris", name: "Nikko Harris", country: "CA", photo: photo("v1797957032/international-ambassadors/nikko-harris.jpg") },
  { slug: "ingrid-vasiliu-feltes", name: "Prof. Dr. Ingrid Vasiliu-Feltes", country: "US", photo: photo("v1797945281/international-ambassadors/ingrid-vasiliu-feltes.jpg") },
  { slug: "roshnee-naicker", name: "Roshnee Naicker", country: "ZA", photo: photo("v1797945282/international-ambassadors/roshnee-naicker.jpg") },
  { slug: "rajendran-g-subramanian", name: "Rajendran G Subramanian", country: "MY", photo: photo("v1797945290/international-ambassadors/rajendran-g-subramanian.jpg") },
  { slug: "anny-fernandez", name: "Dr. Anny Fernandez", country: "TZ", photo: photo("v1797945297/international-ambassadors/anny-fernandez.jpg") },
];
