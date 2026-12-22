/**
 * International Peace Ambassadors, shown on the Ambassadors page in this order.
 * Names, qualifications, countries and photos as published on https://www.unpaf.info/team-3.
 * Clicking a card opens the person's profile. The places for the ID, QR code and text about the
 * person stay empty until they are filled in here:
 *   bio:    one or two sentences
 *   regNo:  registration number. The ID and QR code appear only if the number is in the register
 *           (src/data/officials.ts), because the QR code opens that person's /verify page.
 *
 * The home page shows a shorter list: `homeAmbassadors`, at the end of this file.
 *
 * To add someone: upload the photo to Cloudinary (UNPAF/International Ambassadors)
 * and add a line. `slug` is the address of the full profile (/ambassadors/<slug>), which only the
 * people on the home page have. `country` is the two-letter ISO code. It gives the flag on the home page cards
 * (add new countries to CountryFlag.tsx) and the number of countries in the Ambassadors page text.
 */
export type InternationalAmbassador = { slug: string; name: string; country: string; credentials?: string; bio?: string; regNo?: string; photo: string };

const photo = (file: string) => `https://res.cloudinary.com/deogjegf/image/upload/${file}`;

export const internationalAmbassadors: InternationalAmbassador[] = [
  { slug: "anba-kunjayah", name: "His Excellency Dr. Anba Kunjayah", country: "IN", credentials: "M.Div, M.LMD, D.Min, Th.D, DBA, D.Hum, Ph.D", photo: photo("v1797945244/international-ambassadors/anba-kunjayah.jpg") },
  { slug: "shelli-brunswick", name: "Dr. Shelli Brunswick", country: "US", photo: photo("v1797945278/international-ambassadors/shelli-brunswick.jpg") },
  { slug: "jacob-simon", name: "Prof. Dr. Jacob Simon", country: "IN", credentials: "D.D, D.Hum, Ph.D", photo: photo("v1797945280/international-ambassadors/jacob-simon.jpg") },
  { slug: "ingrid-vasiliu-feltes", name: "Prof. Dr. Ingrid Vasiliu-Feltes", country: "US", photo: photo("v1797945281/international-ambassadors/ingrid-vasiliu-feltes.jpg") },
  { slug: "badurdeen-h-saiyadeen", name: "Amb. Dr. Badurdeen H. Saiyadeen", country: "LK", regNo: "0001GP", credentials: "D.Hum, Ph.D", photo: photo("v1797945653/international-ambassadors/badurdeen-h-saiyadeen.jpg") },
  { slug: "roshnee-naicker", name: "Roshnee Naicker", country: "ZA", photo: photo("v1797945282/international-ambassadors/roshnee-naicker.jpg") },
  { slug: "derasen-naicker", name: "Derasen Naicker", country: "ZA", photo: photo("v1797945284/international-ambassadors/derasen-naicker.jpg") },
  { slug: "dhammarut-khiaokaeo", name: "Dr. Dhammarut Khiaokaeo", country: "TH", photo: photo("v1797945285/international-ambassadors/dhammarut-khiaokaeo.jpg") },
  { slug: "vernon-fernandez", name: "Dr. Vernon Fernandez", country: "TZ", photo: photo("v1797945286/international-ambassadors/vernon-fernandez.jpg") },
  { slug: "atif-iqbal", name: "Atif Iqbal", country: "PK", photo: photo("v1797945287/international-ambassadors/atif-iqbal.jpg") },
  { slug: "khulood-almani", name: "Dr. Khulood Almani", country: "SA", photo: photo("v1797945288/international-ambassadors/khulood-almani.jpg") },
  { slug: "rajendran-g-subramanian", name: "Rajendran G Subramanian", country: "MY", photo: photo("v1797945290/international-ambassadors/rajendran-g-subramanian.jpg") },
  { slug: "asir-sabir", name: "Asir Sabir", country: "PK", photo: photo("v1797945291/international-ambassadors/asir-sabir.jpg") },
  { slug: "steve-low-shu-nyok", name: "Dato Dr. Steve Low Shu Nyok", country: "MY", photo: photo("v1797945292/international-ambassadors/steve-low-shu-nyok.jpg") },
  { slug: "kyla-l-tennin", name: "Dr. Kyla L. Tennin", country: "US", photo: photo("v1797945293/international-ambassadors/kyla-l-tennin.jpg") },
  { slug: "hun-jun", name: "Hun Jun", country: "CA", photo: photo("v1797945294/international-ambassadors/hun-jun.jpg") },
  { slug: "sharesz-t-wilkinson", name: "Sharesz T. Wilkinson", country: "SG", photo: photo("v1797945295/international-ambassadors/sharesz-t-wilkinson.jpg") },
  { slug: "anny-fernandez", name: "Dr. Anny Fernandez", country: "TZ", photo: photo("v1797945297/international-ambassadors/anny-fernandez.jpg") },
  { slug: "ur-jin-ozzin-jun", name: "Ur-Jin Ozzin Jun", country: "CH", photo: photo("v1797945298/international-ambassadors/ur-jin-ozzin-jun.jpg") },
  { slug: "sadaf-mushtaq", name: "Dr. Sadaf Mushtaq", country: "MY", photo: photo("v1797945299/international-ambassadors/sadaf-mushtaq.jpg") },
  { slug: "bjorn-soderberg", name: "Dr. Bjorn Soderberg", country: "SE", photo: photo("v1797945300/international-ambassadors/bjorn-soderberg.jpg") },
  { slug: "stanley-alexander-pillai", name: "Stanley Alexander Pillai", country: "IN", photo: photo("v1797945301/international-ambassadors/stanley-alexander-pillai.jpg") },
  { slug: "martha-boeckenfeld", name: "Dr. Martha Boeckenfeld", country: "CH", photo: photo("v1797945303/international-ambassadors/martha-boeckenfeld.jpg") },
  { slug: "sridhar-dasari", name: "Dr. Sridhar Dasari", country: "CH", photo: photo("v1797945304/international-ambassadors/sridhar-dasari.png") },
  { slug: "edward-young", name: "Dr. Edward Young", country: "CN", photo: photo("v1797945305/international-ambassadors/edward-young.jpg") },
];

/** Members of the international UNPAF Board of Directors (same source). Shown on the home page only. */
const internationalBoard: InternationalAmbassador[] = [
  { slug: "jay-lees", name: "Dr. Jay Lees", country: "CA", credentials: "D.Hum", photo: photo("v1797957024/international-ambassadors/jay-lees.jpg") },
  { slug: "anita-sharaf", name: "Dr. Anita Sharaf", country: "CA", credentials: "MSW, DSW, M.Th, D.Hum", photo: photo("v1797957025/international-ambassadors/anita-sharaf.jpg") },
  { slug: "joe-ng", name: "Dr. Joe Ng", country: "HK", credentials: "B.Sc (Hon), MBA, Ph.D", photo: photo("v1797957026/international-ambassadors/joe-ng.jpg") },
  { slug: "joy-case", name: "Joy Case", country: "CA", credentials: "M.Ed.", photo: photo("v1797957028/international-ambassadors/joy-case.jpg") },
  { slug: "robbie-g-leighnibor", name: "Robbie G. Leighnibor", country: "JM", photo: photo("v1797957029/international-ambassadors/robbie-g-leighnibor.jpg") },
  { slug: "winnie-zhang", name: "Winnie Zhang", country: "CA", photo: photo("v1797957031/international-ambassadors/winnie-zhang.jpg") },
  { slug: "nikko-harris", name: "Nikko Harris", country: "CA", photo: photo("v1797957032/international-ambassadors/nikko-harris.jpg") },
];

const byName = (name: string) => {
  const person = internationalAmbassadors.find((a) => a.name === name);
  if (!person) throw new Error(`No international ambassador named "${name}"`);
  return person;
};

/**
 * "Global Cooperation / International Ambassadors" on the home page: `first`, then
 * Prof. Dr. G. Jacob Simon (`globalCooperation` in site.ts), then `others` in this order.
 * Each of them has a full profile page, opened from the pop-up.
 */
export const homeAmbassadors = {
  first: byName("His Excellency Dr. Anba Kunjayah"),
  others: [
    ...internationalBoard,
    byName("Prof. Dr. Ingrid Vasiliu-Feltes"),
    byName("Roshnee Naicker"),
    byName("Rajendran G Subramanian"),
    byName("Dr. Anny Fernandez"),
  ],
};
