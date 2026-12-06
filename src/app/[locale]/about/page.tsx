import { Check } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { PersonCard } from "@/components/leadership/PersonCard";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { holderOf, nationalOfficers } from "@/data/leadership";
import { loose } from "@/i18n/loose";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/about", "about");

/** Official UN Sustainable Development Goal colours, goals 1–17. */
const SDG_COLORS = [
  "#E5243B", "#DDA63A", "#4C9F38", "#C5192D", "#FF3A21", "#26BDE2", "#FCC30B", "#A21942", "#FD6925",
  "#DD1367", "#FD9D24", "#BF8B2E", "#3F7E44", "#0A97D9", "#56C02B", "#00689D", "#19486A",
];

export default async function AboutPage() {
  const t = await getTranslations("about");
  const tc = await getTranslations("common");
  const tl = await getTranslations("leadership");
  const list = loose(t).list;

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("headline")}
        lead={t("p1")}
        image="/media/gallery/colombo-launch/01.jpg"
        crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: t("title") }]}
      />

      {/* Who we are */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <h2 className="text-3xl md:text-[2.25rem]">{t("orgTitle")}</h2>
            <div className="mt-6 space-y-4 text-lg text-slate-700">
              <p>{t("p2")}</p>
              <p>{t("p3")}</p>
            </div>
            <p className="mt-8 border-l-4 border-un-500 pl-5 text-xl font-semibold text-un-900">{t("motto")}</p>
          </div>
          <div className="rounded-2xl bg-un-50 p-7 md:p-9">
            <ul className="space-y-4">
              {list("facts").map((f) => (
                <li key={f} className="flex gap-3 text-slate-700">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-un-700 text-white">
                    <Check aria-hidden className="size-3.5" strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Learning + diversity */}
      <Section tone="muted">
        <div className="grid gap-6 md:grid-cols-2">
          {(
            [
              ["learning", "/media/about/learning.jpg"],
              ["diverse", "/media/about/diverse.jpg"],
            ] as const
          ).map(([k, img]) => (
            <article key={k} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="relative aspect-[16/9]">
                <Image src={img} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6 md:p-8">
                <h2 className="text-2xl">{t(k)}</h2>
                <p className="mt-3 text-slate-600">{t(`${k}Text`)}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Sri Lanka leadership (the global board is on the Ambassadors page) */}
      <Section>
        <SectionHeading
          eyebrow={tl("officersEyebrow")}
          title={tl("officersTitle")}
          lead={tl("officersLead")}
          action={<ButtonLink href="/about/leadership">{tl("aboutCta")}</ButtonLink>}
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {nationalOfficers.map((office) => (
            <li key={office}>
              <PersonCard compact office={tl(`offices.${office}`)} person={holderOf(office)} vacantLabel={tl("vacant")} viewIdLabel={tl("viewId")} />
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 rounded-xl bg-un-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-un-950">{tl("globalNote")}</p>
          <ButtonLink href="/ambassadors" variant="secondary" className="shrink-0">
            {tl("globalCta")}
          </ButtonLink>
        </div>
      </Section>

      {/* SDGs */}
      <Section tone="muted">
        <SectionHeading eyebrow={t("sdgEyebrow")} title={t("sdgTitle")} lead={t("sdgLead")} />
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {list("sdgs").map((goal, i) => (
            <li key={goal} style={{ backgroundColor: SDG_COLORS[i] }} className="flex aspect-square flex-col rounded-xl p-4 text-white">
              <span className="text-3xl font-extrabold leading-none">{i + 1}</span>
              <span className="mt-auto text-sm font-semibold leading-snug">{goal}</span>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
