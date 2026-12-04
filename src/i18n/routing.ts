import { defineRouting } from "next-intl/routing";

/**
 * Locale routing. English stays at the root (/about); Sinhala and Tamil are
 * prefixed (/si/about, /ta/about) so every language has its own shareable,
 * indexable URL.
 */
export const routing = defineRouting({
  locales: ["en", "si", "ta"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (routing.locales as readonly string[]).includes(value);
}

/** Metadata used by the language switcher, <html lang>, Open Graph and hreflang. */
export const localeInfo: Record<Locale, { label: string; short: string; og: string; intl: string }> = {
  en: { label: "English", short: "EN", og: "en_LK", intl: "en-LK" },
  si: { label: "සිංහල", short: "සිං", og: "si_LK", intl: "si-LK" },
  ta: { label: "தமிழ்", short: "தமி", og: "ta_LK", intl: "ta-LK" },
};

/** Path for `pathname` in `locale`, honouring the "as-needed" prefix rule. */
export function localizedPath(locale: Locale, pathname: string): string {
  const clean = pathname === "/" ? "" : pathname;
  return locale === routing.defaultLocale ? clean || "/" : `/${locale}${clean}`;
}
