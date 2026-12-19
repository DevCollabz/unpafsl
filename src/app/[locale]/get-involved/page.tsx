import { ArrowRight, HandHeart, Handshake, UserPlus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { involvePaths } from "@/data/site";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/get-involved", "getInvolved");

const icons = { member: UserPlus, partner: Handshake, volunteer: HandHeart } as const;

export default async function GetInvolvedPage() {
  const t = await getTranslations("involve");
  const tc = await getTranslations("common");
  const tj = await getTranslations("join");

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("pageTitle")}
        lead={t("pageLead")}
        image="/media/gallery/vancouver-leaders/01.jpg"
        crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: t("pageTitle") }]}
      />
      <Section>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {involvePaths.map((p) => {
            const Icon = icons[p.key];
            return (
              <li key={p.key}>
                <Link href={p.href} className="group flex h-full flex-col rounded-2xl border border-slate-200 p-7 transition-shadow hover:shadow-lg hover:shadow-slate-200/70">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-un-50 text-un-700">
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <h2 className="mt-5 text-2xl">{t(`${p.key}.title`)}</h2>
                  <p className="mt-3 flex-1 text-slate-600">{t(`${p.key}.body`)}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-un-700">
                    {t(`${p.key}.cta`)}
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-12 rounded-2xl bg-un-50 p-7 md:p-9">
          <h2 className="text-xl">{tj("eligibility")}</h2>
          <p className="mt-2 text-slate-700">{tj("eligibilityText")}</p>
        </div>
      </Section>
    </>
  );
}
