import { ArrowRight } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { PhotoGrid } from "@/components/gallery/PhotoGrid";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { albums, findAlbum } from "@/data/gallery";
import { loose } from "@/i18n/loose";
import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => albums.map((a) => ({ locale, album: a.id })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/gallery/[album]">) {
  const { album } = await params;
  const a = findAlbum(album);
  if (!a) return {};
  const t = loose(await getTranslations("gallery"));
  return pageMetadata(`/gallery/${album}`, "gallery", { title: t(`albums.${a.id}`) });
}

export default async function AlbumPage({ params }: PageProps<"/[locale]/gallery/[album]">) {
  const { album } = await params;
  const a = findAlbum(album);
  if (!a) notFound();
  const t = await getTranslations("gallery");
  const tc = await getTranslations("common");
  const format = await getFormatter();
  const title = loose(t)(`albums.${a.id}`);
  const date = a.date ? format.dateTime(new Date(`${a.date}T12:00:00Z`), { day: "numeric", month: "long", year: "numeric" }) : undefined;

  return (
    <>
      <PageHeader
        eyebrow={[date, tc("photos", { count: a.photos.length })].filter(Boolean).join(" · ")}
        title={title}
        image={a.cover}
        crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: t("title"), href: "/gallery" }, { label: title }]}
      >
        {a.story && (
          <ButtonLink href={`/news/${a.story}`} variant="onDark" className="mt-7">
            {t("relatedStory")}
            <ArrowRight aria-hidden className="size-4 rtl:rotate-180" />
          </ButtonLink>
        )}
      </PageHeader>
      <Section>
        <PhotoGrid photos={a.photos.map((p, i) => ({ id: p.id, src: p.src, alt: t("photoAlt", { album: title, number: i + 1 }) }))} />
        <div className="mt-10">
          <ButtonLink href="/gallery" variant="secondary">
            {t("back")}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
