import { CalendarClock, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { StoryCard } from "@/components/news/StoryCard";
import { storyViews } from "@/components/news/story-view";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { splitEvents, storiesOfType } from "@/data/news";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";
import type { StoryType } from "@/types";

export const generateMetadata = () => pageMetadata("/news", "news");

const filters = ["all", "news", "event"] as const;
type Filter = (typeof filters)[number];

export default async function NewsPage({ searchParams }: PageProps<"/[locale]/news">) {
  const t = await getTranslations("news");
  const tc = await getTranslations("common");
  const raw = (await searchParams).type;
  const filter: Filter = filters.includes(raw as Filter) ? (raw as Filter) : "all";

  const list = await storyViews(storiesOfType(filter === "all" ? undefined : (filter as StoryType)));
  const upcoming = await storyViews(splitEvents().upcoming);
  const [first, ...others] = list;

  const chip = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${active ? "bg-un-700 text-white" : "bg-white text-slate-700 ring-1 ring-inset ring-slate-200 hover:bg-un-50"}`;

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: t("title") }]} />

      {/* Upcoming events strip */}
      <section className="border-b border-slate-200 bg-un-50">
        <div className="container-page py-6">
          <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-un-800">{t("upcoming")}</h2>
          {upcoming.length ? (
            <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {upcoming.map((e) => (
                <li key={e.slug}>
                  <Link href={`/news/${e.slug}`} className="flex gap-4 rounded-xl bg-white p-4 ring-1 ring-un-100 hover:ring-un-300">
                    <CalendarClock aria-hidden className="size-6 shrink-0 text-un-700" />
                    <span>
                      <span className="block font-semibold text-un-950">{e.title}</span>
                      <span className="mt-1 flex flex-wrap gap-x-3 text-sm text-slate-600">
                        <time dateTime={e.date}>{e.when}</time>
                        {e.location && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin aria-hidden className="size-3.5" />
                            {e.location}
                          </span>
                        )}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-slate-600">{t("noUpcoming")}</p>
          )}
        </div>
      </section>

      <Section>
        <nav aria-label={t("filtersLabel")} className="no-scrollbar -mx-1 mb-8 flex gap-2 overflow-x-auto px-1">
          {filters.map((f) => (
            <Link
              key={f}
              href={f === "all" ? "/news" : { pathname: "/news", query: { type: f } }}
              aria-current={filter === f ? "page" : undefined}
              className={`shrink-0 ${chip(filter === f)}`}
            >
              {t(`filters.${f}`)}
            </Link>
          ))}
        </nav>

        {first ? (
          <div className="space-y-6">
            <StoryCard s={first} cta={t("readMore")} layout="horizontal" priority />
            {others.length > 0 && (
              <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {others.map((s) => (
                  <li key={s.slug} className="flex [&>article]:w-full">
                    <StoryCard s={s} cta={t("readMore")} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">{t("empty")}</p>
        )}
      </Section>
    </>
  );
}
