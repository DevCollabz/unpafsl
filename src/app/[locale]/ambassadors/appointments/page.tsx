import { Check, Scale, ShieldAlert } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { VerifyForm } from "@/components/leadership/VerifyForm";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { loose } from "@/i18n/loose";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/ambassadors/appointments", "appointments");

/** How Peace Ambassadors are appointed (governance manual, section 7). */
export default async function AppointmentsPage() {
  const t = await getTranslations("appointments");
  const ta = await getTranslations("ambassadors");
  const tc = await getTranslations("common");
  const list = loose(t).list;

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        lead={t("lead")}
        crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: ta("title"), href: "/ambassadors" }, { label: t("title") }]}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <h2 className="text-2xl md:text-3xl">{t("standardsTitle")}</h2>
            <ol className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
              {list("standards").map((s, i) => (
                <li key={s} className="flex gap-4 py-4">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-un-50 text-sm font-bold text-un-800">{i + 1}</span>
                  <span className="text-slate-700">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-6">
            <article className="rounded-xl border border-slate-200 p-6">
              <Check aria-hidden className="size-6 text-un-700" />
              <h2 className="mt-3 text-xl">{t("responsibilitiesTitle")}</h2>
              <p className="mt-2 text-slate-600">{t("responsibilities")}</p>
            </article>
            <article className="rounded-xl border border-slate-200 p-6">
              <Scale aria-hidden className="size-6 text-un-700" />
              <h2 className="mt-3 text-xl">{t("reviewTitle")}</h2>
              <p className="mt-2 text-slate-600">{t("review")}</p>
            </article>
          </div>
        </div>
      </Section>
      <Section tone="tint">
        <div className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
          <div>
            <ShieldAlert aria-hidden className="size-8 text-un-700" />
            <h2 className="mt-3 text-2xl md:text-3xl">{t("concernTitle")}</h2>
            <p className="mt-3 text-slate-700">{t("concernBody")}</p>
            <ButtonLink href="/contact" variant="secondary" className="mt-6">
              {t("concernCta")}
            </ButtonLink>
          </div>
          <VerifyForm id="appointments-verify" />
        </div>
      </Section>
    </>
  );
}
