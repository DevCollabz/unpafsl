/**
 * International Peace Ambassadors, shown on the Ambassadors page in this order.
 * Names, qualifications, countries and photos as published on https://www.unpaf.info/team-3.
 * Clicking a card opens the person's profile. The places for the ID, QR code and text about the
 * person stay empty until they are filled in here:
 *   bio:    one or two sentences
 *   regNo:  registration number. The ID and QR code appear only if the number is in the register
 *           (src/data/officials.ts), because the QR code opens that person's /verify page.
 *
 * To add someone: upload the photo to Cloudinary (UNPAF/International Ambassadors)
 * and add a line. `country` is the two-letter ISO code. It is not shown on the card; it is used
 * only for the number of countries in the section text.
 */
export type InternationalAmbassador = { name: string; country: string; credentials?: string; bio?: string; regNo?: string; photo: string };

const photo = (file: string) => `https://res.cloudinary.com/deogjegf/image/upload/${file}`;

export const internationalAmbassadors: InternationalAmbassador[] = [
  { name: "His Excellency Dr. Anba Kunjayah", country: "IN", credentials: "M.Div, M.LMD, D.Min, Th.D, DBA, D.Hum, Ph.D", photo: photo("v1797945244/international-ambassadors/anba-kunjayah.jpg") },
  { name: "Dr. Shelli Brunswick", country: "US", photo: photo("v1797945278/international-ambassadors/shelli-brunswick.jpg") },
  { name: "Prof. Dr. Jacob Simon", country: "IN", credentials: "D.D, D.Hum, Ph.D", photo: photo("v1797945280/international-ambassadors/jacob-simon.jpg") },
  { name: "Prof. Dr. Ingrid Vasiliu-Feltes", country: "US", photo: photo("v1797945281/international-ambassadors/ingrid-vasiliu-feltes.jpg") },
  { name: "Amb. Dr. Badurdeen H. Saiyadeen", country: "LK", regNo: "0001GP", credentials: "D.Hum, Ph.D", photo: photo("v1797945653/international-ambassadors/badurdeen-h-saiyadeen.jpg") },
  { name: "Roshnee Naicker", country: "ZA", photo: photo("v1797945282/international-ambassadors/roshnee-naicker.jpg") },
  { name: "Derasen Naicker", country: "ZA", photo: photo("v1797945284/international-ambassadors/derasen-naicker.jpg") },
  { name: "Dr. Dhammarut Khiaokaeo", country: "TH", photo: photo("v1797945285/international-ambassadors/dhammarut-khiaokaeo.jpg") },
  { name: "Dr. Vernon Fernandez", country: "TZ", photo: photo("v1797945286/international-ambassadors/vernon-fernandez.jpg") },
  { name: "Atif Iqbal", country: "PK", photo: photo("v1797945287/international-ambassadors/atif-iqbal.jpg") },
  { name: "Dr. Khulood Almani", country: "SA", photo: photo("v1797945288/international-ambassadors/khulood-almani.jpg") },
  { name: "Rajendran G Subramanian", country: "MY", photo: photo("v1797945290/international-ambassadors/rajendran-g-subramanian.jpg") },
  { name: "Asir Sabir", country: "PK", photo: photo("v1797945291/international-ambassadors/asir-sabir.jpg") },
  { name: "Dato Dr. Steve Low Shu Nyok", country: "MY", photo: photo("v1797945292/international-ambassadors/steve-low-shu-nyok.jpg") },
  { name: "Dr. Kyla L. Tennin", country: "US", photo: photo("v1797945293/international-ambassadors/kyla-l-tennin.jpg") },
  { name: "Hun Jun", country: "CA", photo: photo("v1797945294/international-ambassadors/hun-jun.jpg") },
  { name: "Sharesz T. Wilkinson", country: "SG", photo: photo("v1797945295/international-ambassadors/sharesz-t-wilkinson.jpg") },
  { name: "Dr. Anny Fernandez", country: "TZ", photo: photo("v1797945297/international-ambassadors/anny-fernandez.jpg") },
  { name: "Ur-Jin Ozzin Jun", country: "CH", photo: photo("v1797945298/international-ambassadors/ur-jin-ozzin-jun.jpg") },
  { name: "Dr. Sadaf Mushtaq", country: "MY", photo: photo("v1797945299/international-ambassadors/sadaf-mushtaq.jpg") },
  { name: "Dr. Bjorn Soderberg", country: "SE", photo: photo("v1797945300/international-ambassadors/bjorn-soderberg.jpg") },
  { name: "Stanley Alexander Pillai", country: "IN", photo: photo("v1797945301/international-ambassadors/stanley-alexander-pillai.jpg") },
  { name: "Dr. Martha Boeckenfeld", country: "CH", photo: photo("v1797945303/international-ambassadors/martha-boeckenfeld.jpg") },
  { name: "Dr. Sridhar Dasari", country: "CH", photo: photo("v1797945304/international-ambassadors/sridhar-dasari.png") },
  { name: "Dr. Edward Young", country: "CN", photo: photo("v1797945305/international-ambassadors/edward-young.jpg") },
];
