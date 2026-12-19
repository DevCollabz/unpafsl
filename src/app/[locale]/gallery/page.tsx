import { getFormatter, getTranslations } from "next-intl/server";
import { ContentCard } from "@/components/ui/ContentCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { albums } from "@/data/gallery";
import { loose } from "@/i18n/loose";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/gallery", "gallery");

export default async function GalleryPage() {
  const t = await getTranslations("gallery");
  const tc = await getTranslations("common");
  const format = await getFormatter();

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} lead={t("intro")} crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: t("title") }]} />
      <Section>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {albums.map((a, i) => (
            <li key={a.id} className="flex [&>article]:w-full">
              <ContentCard
                href={`/gallery/${a.id}`}
                image={a.cover}
                priority={i < 3}
                badge={tc("photos", { count: a.photos.length })}
                title={loose(t)(`albums.${a.id}`)}
                meta={a.date ? <time dateTime={a.date}>{format.dateTime(new Date(`${a.date}T12:00:00Z`), { day: "numeric", month: "long", year: "numeric" })}</time> : undefined}
                cta={t("viewAlbum")}
              />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
