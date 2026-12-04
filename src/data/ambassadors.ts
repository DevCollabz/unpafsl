import type { Ambassador, AmbassadorRole, AmbassadorTier, CountryKey } from "@/types";

/*
  Names, post-nominals, roles, photos and flags match the reference site
  (unpaf.info/team-3). Roles and countries are translation keys
  (ambassadors.roles.* / ambassadors.countries.*); names stay as written.
  To add an ambassador: add the photo to public/media/ambassadors/<slug>.jpg
  and an entry below. People with the Sri Lankan flag join the "Sri Lanka" group.
*/

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Flag image file -> country key (some countries have two artworks). */
const FLAG_FILES = {
  canada: "canada",
  "hong-kong": "hongKong",
  philippines: "philippines",
  jamaica: "jamaica",
  usa: "usa",
  india: "india",
  "sri-lanka": "sriLanka",
  "south-africa": "southAfrica",
  "south-africa-2": "southAfrica",
  thailand: "thailand",
  tanzania: "tanzania",
  pakistan: "pakistan",
  "saudi-arabia": "saudiArabia",
  malaysia: "malaysia",
  "malaysia-2": "malaysia",
  singapore: "singapore",
  switzerland: "switzerland",
  sweden: "sweden",
  china: "china",
} as const satisfies Record<string, CountryKey>;

type FlagFile = keyof typeof FLAG_FILES;

function person(name: string, tier: AmbassadorTier, flag?: FlagFile, opts: Partial<Ambassador> = {}): Ambassador {
  const slug = opts.slug ?? slugify(name);
  const country = flag ? FLAG_FILES[flag] : undefined;
  const tiers: AmbassadorTier[] = [tier];
  if (country === "sriLanka") tiers.push("sriLanka");
  return {
    name,
    roles: ["peaceAmbassador"],
    photo: `/media/ambassadors/${slug}.jpg`,
    flag: flag && country ? { src: `/media/flags/${flag}.png`, country } : undefined,
    ...opts,
    slug,
    tiers: opts.tiers ?? tiers,
  };
}

const anbaRoles: AmbassadorRole[] = ["unAmbassador", "au6rgGovernor"];

export const ambassadors: Ambassador[] = [
  // Board of Directors
  person("His Excellency Dr. Anba Kunjayah", "board", undefined, {
    credentials: "M.Div, M. LMD, D. Min, Th. D, DBA., D. Hum, Ph.D",
    roles: anbaRoles,
    tiers: ["board", "international"],
  }),
  person("Dr. Jay Lees", "board", "canada", { credentials: "D.Hum" }),
  person("Dr. Anita Sharaf", "board", "canada", { credentials: "MSW, DSW, M.Th, D.Hum" }),
  person("Dr. Joe Ng", "board", "hong-kong", { credentials: "B. Sc (Hon)., MBA., Ph. D.," }),
  person("Juan Mbanta", "board", "philippines"),
  person("Joy Case", "board", "canada", { credentials: "M.Ed.," }),
  person("Robbie G. Leighnibor", "board", "jamaica"),
  person("Winnie Zhang", "board", "canada"),
  person("Nikko Harris", "board", "canada"),
  person("Zahed Haftlang", "board", "canada"),
  // International Peace Ambassadors
  person("Dr. Shelli Brunswick", "international", "usa"),
  person("Prof. Dr. Jacob Simon", "international", "india", { credentials: "D.D, D. Hum, Ph.D" }),
  person("Prof. Dr. Ingrid Vasiliu-Feltes", "international", "usa"),
  person("Dr. B.H. Saiyadeen", "international", "sri-lanka", { credentials: "D. Hum, Ph.D" }),
  person("Roshnee Naicker", "international", "south-africa"),
  person("Derasen Naicker", "international", "south-africa-2"),
  person("Dr. Dhammarut Khiaokaeo", "international", "thailand"),
  person("Dr. Vernon Fernandez", "international", "tanzania"),
  person("Atif Iqbal", "international", "pakistan"),
  person("Dr. Khulood Almani", "international", "saudi-arabia"),
  person("Rajendran G Subramanian", "international", "malaysia"),
  person("Asir Sabir", "international", "pakistan"),
  person("Dato Dr. Steve Low Shu Nyok", "international", "malaysia-2"),
  person("Dr. Kyla L. Tennin", "international", "usa"),
  person("Hun Jun", "international", "canada"),
  person("Sharesz T. Wilkinson", "international", "singapore"),
  person("Dr. Anny Fernandez", "international", "tanzania"),
  person("Ur-Jin Ozzin Jun", "international", "switzerland"),
  person("Dr. Sadaf Mushtaq", "international", "malaysia-2"),
  person("Dr. Bjorn Soderberg", "international", "sweden"),
  person("Stanley Alexander Pillai", "international", "india"),
  person("Dr. Martha Boeckenfeld", "international", "switzerland"),
  person("Dr. Sridhar Dasari", "international", "switzerland"),
  person("Dr. Edward Young", "international", "china"),
];

export function findAmbassador(slug: string) {
  return ambassadors.find((a) => a.slug === slug);
}

export function ambassadorsInTier(tier: AmbassadorTier) {
  return ambassadors.filter((a) => a.tiers.includes(tier));
}

/** Figures shown on the home page, computed from the roster so they never drift. */
export function rosterStats() {
  const countries = new Set(ambassadors.map((a) => a.flag?.country).filter(Boolean));
  return { ambassadors: ambassadors.length, countries: countries.size };
}
