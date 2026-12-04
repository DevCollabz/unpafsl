/**
 * Sri Lanka's 9 provinces and 25 districts. Values are stable slugs stored in
 * the database; display names come from messages (forms.options.province/district).
 */
export const provinceDistricts = {
  western: ["colombo", "gampaha", "kalutara"],
  central: ["kandy", "matale", "nuwara-eliya"],
  southern: ["galle", "matara", "hambantota"],
  northern: ["jaffna", "kilinochchi", "mannar", "mullaitivu", "vavuniya"],
  eastern: ["ampara", "batticaloa", "trincomalee"],
  "north-western": ["kurunegala", "puttalam"],
  "north-central": ["anuradhapura", "polonnaruwa"],
  uva: ["badulla", "monaragala"],
  sabaragamuwa: ["kegalle", "ratnapura"],
} as const;

export type Province = keyof typeof provinceDistricts;
export type District = (typeof provinceDistricts)[Province][number];

export const provinces = Object.keys(provinceDistricts) as Province[];
export const districts = (Object.values(provinceDistricts) as readonly (readonly District[])[]).flat().sort();

export function provinceOf(district: string): Province | undefined {
  return provinces.find((p) => (provinceDistricts[p] as readonly string[]).includes(district));
}
