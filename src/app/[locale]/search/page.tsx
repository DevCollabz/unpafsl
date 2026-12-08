import { Search } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { buttonClass } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ambassadors } from "@/data/ambassadors";
import { albums } from "@/data/gallery";
import { appointments, departmentIds, idToCode } from "@/data/leadership";
import { stories } from "@/data/news";
import { mainNav } from "@/data/site";
import { Link } from "@/i18n/navigation";
import { loose } from "@/i18n/loose";
import { localizedPath, type Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/search", "search", { index: false });

interface Hit {
  href: string;
  title: string;
  kind: string;
  detail?: string;
}

/** Site search across pages, ambassadors, stories and albums, in the current language. */
export default async function SearchPage({ searchParams }: PageProps<"/[locale]/search">) {
  const t = await getTranslations("search");
  const tn = await getTranslations("nav");
  const ta = await getTranslations("ambassadors");
  const news = loose(await getTranslations("news"));
  const tg = loose(await getTranslations("gallery"));
  const tc = await getTranslations("common");
  const tl = await getTranslations("leadership");
  const tv = await getTranslations("verify");
  const tap = await getTranslations("appointments");
  const td = await getTranslations("departments");
  const locale = (await getLocale()) as Locale;

  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : (raw ?? "")).trim().slice(0, 100);
  const needle = q.toLocaleLowerCase(locale);

  const index: Hit[] = [
    ...mainNav.map((n) => ({ href: n.href, title: tn(n.key), kind: t("kinds.page") })),
    ...ambassadors.map((a) => ({
      href: `/ambassadors/${a.slug}`,
      title: a.name,
      kind: t("kinds.ambassador"),
      detail: [ta(`roles.${a.roles[0]}`), a.flag ? ta(`countries.${a.flag.country}`) : ""].filter(Boolean).join(" · "),
    })),
    ...stories.map((s) => ({
      href: `/news/${s.slug}`,
      title: news(`items.${s.slug}.title`),
      kind: t("kinds.story"),
      detail: news(`items.${s.slug}.excerpt`),
    })),
    ...albums.map((a) => ({ href: `/gallery/${a.id}`, title: tg(`albums.${a.id}`), kind: t("kinds.album") })),
    { href: "/about/governing-body", title: tl("governingTitle"), kind: t("kinds.page"), detail: tl("governingLead") },
    { href: "/about/executive-council", title: tl("councilTitle"), kind: t("kinds.page"), detail: tl("councilLead") },
    { href: "/verify", title: tv("title"), kind: t("kinds.page"), detail: tv("lead") },
    { href: "/ambassadors/appointments", title: tap("title"), kind: t("kinds.page"), detail: tap("lead") },
    ...departmentIds.map((d) => ({
      href: `/programmes/${d}`,
      title: td(`items.${d}.title`),
      kind: t("kinds.department"),
      detail: td(`items.${d}.summary`),
    })),
    ...appointments
      .filter((a) => a.status === "active" || a.status === "pending")
      .map((a) => ({ href: `/verify/${idToCode(a.id)}`, title: a.name, kind: t("kinds.person"), detail: `${tl(`offices.${a.office}`)} · ${a.id}` })),
  ];
  const results = needle
    ? index.filter((r) => `${r.title} ${r.detail ?? ""} ${r.kind}`.toLocaleLowerCase(locale).includes(needle))
    : [];

  return (
    <>
      <PageHeader title={t("title")} crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: t("title") }]}>
        <form action={localizedPath(locale, "/search")} role="search" className="mt-7 flex max-w-xl gap-2">
          <label htmlFor="q" className="sr-only">
            {t("label")}
          </label>
          <div className="relative flex-1">
            <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <input id="q" name="q" type="search" defaultValue={q} maxLength={100} className="input h-12 pl-9" />
          </div>
          <button className={buttonClass("onDark", "lg")}>{t("submit")}</button>
        </form>
      </PageHeader>
      <Section narrow>
        {q && (
          <p className="mb-6 text-slate-600" role="status">
            {t("results", { count: results.length, query: q })}
          </p>
        )}
        <ul className="divide-y divide-slate-200">
          {results.map((r, i) => (
            <li key={`${r.href}-${i}`} className="py-4">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-un-600">{r.kind}</p>
              <Link href={r.href} className="mt-1 block text-lg font-semibold text-un-950 hover:text-un-700 hover:underline">
                {r.title}
              </Link>
              {r.detail && <p className="mt-1 line-clamp-2 text-sm text-slate-600">{r.detail}</p>}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
