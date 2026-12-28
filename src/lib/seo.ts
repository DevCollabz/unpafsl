import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { localeInfo, localizedPath, routing, type Locale } from "@/i18n/routing";
import { loose } from "@/i18n/loose";

/** Picture shown when a page link is shared (WhatsApp, Facebook, X). */
export const SHARE_IMAGE = "/media/brand/og-image.jpg";
/** hreflang alternates for one path (each language plus x-default). */
export function languageAlternates(path: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of routing.locales) out[l] = localizedPath(l, path);
  out["x-default"] = localizedPath(routing.defaultLocale, path);
  return out;
}

/**
 * Per-page metadata in the current language: title, description, canonical
 * URL, hreflang alternates and Open Graph locale.
 */
export async function pageMetadata(path: string, page?: string, opts: { title?: string; index?: boolean } = {}): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = loose(await getTranslations("meta"));
  const title = opts.title ?? (page && t.has(`pages.${page}`) ? t(`pages.${page}`) : undefined);
  const description = page && t.has(`descriptions.${page}`) ? t(`descriptions.${page}`) : t("description");
  return {
    // Left out when a page has no title of its own (the home page): an undefined title would remove the site default set in the layout.
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: localizedPath(locale, path), languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: t("siteName"),
      title: title ?? t("title"),
      description,
      locale: localeInfo[locale].og,
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => localeInfo[l].og),
      url: localizedPath(locale, path),
      images: [{ url: SHARE_IMAGE, width: 1200, height: 630, alt: t("siteName") }],
    },
    robots: opts.index === false ? { index: false, follow: false } : undefined,
  };
}
