import type { MetadataRoute } from "next";
import { ambassadors } from "@/data/ambassadors";
import { albums } from "@/data/gallery";
import { departmentIds } from "@/data/leadership";
import { stories } from "@/data/news";
import { publicPaths } from "@/data/site";
import { localizedPath, routing } from "@/i18n/routing";
import { env } from "@/lib/env";

/** Every public page in every language, with hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...publicPaths,
    ...stories.map((s) => `/news/${s.slug}`),
    ...albums.map((a) => `/gallery/${a.id}`),
    ...departmentIds.map((d) => `/programmes/${d}`),
    // Profiles are indexed only once a biography is published.
    ...ambassadors.filter((a) => a.bio).map((a) => `/ambassadors/${a.slug}`),
  ];
  const abs = (locale: (typeof routing.locales)[number], p: string) => `${env.siteUrl}${localizedPath(locale, p)}`;
  return paths.flatMap((p) =>
    routing.locales.map((locale) => ({
      url: abs(locale, p),
      changeFrequency: p.startsWith("/news") ? ("weekly" as const) : ("monthly" as const),
      priority: p === "/" ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(routing.locales.map((l) => [l, abs(l, p)])) },
    })),
  );
}
