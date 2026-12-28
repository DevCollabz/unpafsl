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
/** `globalAmbassador`: "Global Ambassador" is shown above the name instead of "Peace Ambassador". */
export type InternationalAmbassador = { slug: string; globalAmbassador?: boolean; name: string; country: string; credentials?: string; bio?: string; regNo?: string; photo: string };

const photo = (file: string) => `https://res.cloudinary.com/deogjegf/image/upload/${file}`;

export const internationalAmbassadors: InternationalAmbassador[] = [
  { slug: "anba-kunjayah", globalAmbassador: true, name: "His Excellency Dr. Anba Kunjayah", country: "CA", credentials: "M.Div, M.LMD, D.Min, Th.D, DBA, D.Hum, Ph.D", bio: "His Excellency Dr. Anba Kunjayah is the Peace Ambassador to the United Nations and African Union 6RG Governor of Western Canada.", photo: photo("v1797945244/international-ambassadors/anba-kunjayah.jpg") },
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

/**
 * Longer text on a person's full profile page only, as supplied, below the `bio` (which is the
 * first paragraph of the supplied text). Stays in English on the Sinhala and Tamil pages.
 */
export const fullProfiles: Record<string, { title: string; paragraphs: string[] } | undefined> = {
  "anba-kunjayah": {
    title: "His Excellency Dr. Anba Kunjayah",
    paragraphs: [
      "Dr. Kunjayah's passion for peace transcends boundaries, making him a revered figure in international diplomatic circles.",
      "As the Founder and President of the U.N. Peace Ambassador Foundation in Canada, Dr. Kunjayah has been at the forefront of initiatives that champion global unity and understanding. His foundation has become a beacon for those who believe in a world where dialogue and understanding outweigh conflict.",
      "Beyond his ambassadorial duties, Dr. Kunjayah is celebrated as a World Peace Catalyst. He has consistently used his influence to bring together disparate communities, encouraging them to find common ground and mutual respect. His tireless efforts in the realm of peace advocacy have touched countless lives and inspired many to join the cause of world harmony.",
      "With a magnanimous heart, Dr. Kunjayah is also a dedicated philanthropist. He has generously contributed to numerous charitable causes, leaving an indelible mark on societies globally. His endeavours are a testament to his belief that peace and prosperity go hand in hand.",
      "In the world of finance and business, Dr. Kunjayah stands out as a Commercial Financial Analyst. His astute insights and depth of experience have facilitated numerous businesses in realizing their potential and achieving financial success. Additionally, as a Business Consultant, he has been the guiding hand behind the rise of many enterprises, ensuring their growth and sustainability in challenging economic landscapes.",
      "For the last four decades, Dr. Kunjayah has also been a prominent Motivational Speaker. With his eloquence and depth of knowledge, he has galvanized audiences worldwide. Whether speaking on peace, business, or personal development, his words resonate deeply, inspiring change and action.",
      "In sum, His Excellency Dr. Anba Kunjayah, Ph.D. is not just a title but a testament to a life dedicated to the service of humanity, peace, and prosperity. His multifaceted achievements span various domains, but at the core, his commitment to creating a better world remains unwavering.",
    ],
  },
};
