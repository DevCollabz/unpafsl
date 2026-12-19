import { ArrowLeft, CalendarDays, FileText, Images, MapPin } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ShareButtons } from "@/components/news/ShareButtons";
import { StoryCard } from "@/components/news/StoryCard";
import { storyViews } from "@/components/news/story-view";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { findStory, sortedStories, stories } from "@/data/news";
import { Link } from "@/i18n/navigation";
import { localizedPath, routing, type Locale } from "@/i18n/routing";
import { env } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => stories.map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/news/[slug]">) {
  const { slug } = await params;
  const story = findStory(slug);
  if (!story) return {};
  const [view] = await storyViews([story]);
  const meta = await pageMetadata(`/news/${slug}`, "news", { title: view.title });
  return {
    ...meta,
    description: view.excerpt,
    openGraph: { ...meta.openGraph, type: "article", images: story.image ? [{ url: story.image }] : undefined, description: view.excerpt },
  };
}

export default async function StoryPage({ params }: PageProps<"/[locale]/news/[slug]">) {
  const { slug } = await params;
  const story = findStory(slug);
  if (!story) notFound();
  const t = await getTranslations("news");
  const locale = (await getLocale()) as Locale;
  const [s] = await storyViews([story]);
  const more = await storyViews(sortedStories.filter((x) => x.slug !== slug).slice(0, 3));
  const url = `${env.siteUrl}${localizedPath(locale, `/news/${slug}`)}`;

  return (
    <>
      <article>
        <header className="bg-un-900 text-white">
          <div className="container-page max-w-[880px] py-12 md:py-16">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-un-100">
              <Link href="/news" className="inline-flex items-center gap-1.5 hover:text-white hover:underline">
                <ArrowLeft aria-hidden className="size-4 rtl:rotate-180" />
                {t("back")}
              </Link>
            </nav>
            <Badge tone="white">{s.typeLabel}</Badge>
            <h1 className="mt-4 text-3xl text-white md:text-5xl">{s.title}</h1>
            <p className="mt-5 text-lg text-un-100">{s.excerpt}</p>
            <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-sm text-un-100">
              <div className="flex items-center gap-2">
                <dt className="sr-only">{t("when")}</dt>
                <CalendarDays aria-hidden className="size-4 text-un-300" />
                <dd>
                  <time dateTime={s.date}>{s.when}</time>
                </dd>
              </div>
              {s.location && (
                <div className="flex items-center gap-2">
                  <dt className="sr-only">{t("where")}</dt>
                  <MapPin aria-hidden className="size-4 text-un-300" />
                  <dd>{s.location}</dd>
                </div>
              )}
            </dl>
          </div>
        </header>

        <div className="container-page max-w-[880px] py-12 md:py-16">
          {s.image && (
            <figure className={`relative mb-10 overflow-hidden rounded-2xl bg-slate-100 ${s.imageIsPoster ? "mx-auto aspect-[1/1.41] max-w-md" : "aspect-[16/9]"}`}>
              <Image
                src={s.image}
                alt={s.imageIsPoster ? t("posterAlt", { title: s.title }) : ""}
                fill
                priority
                sizes="(min-width:880px) 820px, 100vw"
                className={s.imageIsPoster ? "object-contain" : "object-cover"}
              />
            </figure>
          )}
          <div className="prose-body mx-auto max-w-prose">
            {s.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {(s.album || s.attachments?.length) && (
            <div className="mx-auto mt-10 flex max-w-prose flex-wrap gap-3">
              {s.album && (
                <ButtonLink href={`/gallery/${s.album}`} variant="secondary">
                  <Images aria-hidden className="size-4" />
                  {t("viewPhotos")}
                </ButtonLink>
              )}
              {s.attachments?.map((a) => (
                <a key={a} href={a} target="_blank" rel="noopener" className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-300 px-5 font-semibold text-slate-700 hover:bg-slate-50">
                  <FileText aria-hidden className="size-4" />
                  {t("programmeDetails")}
                </a>
              ))}
            </div>
          )}

          <div className="mx-auto mt-12 max-w-prose border-t border-slate-200 pt-8">
            <ShareButtons url={url} title={s.title} />
          </div>
        </div>
      </article>

      <Section tone="muted">
        <h2 className="mb-8 text-2xl md:text-3xl">{t("related")}</h2>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((m) => (
            <li key={m.slug} className="flex [&>article]:w-full">
              <StoryCard s={m} cta={t("readMore")} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
