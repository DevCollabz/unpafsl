import { getTranslations } from "next-intl/server";
import { VerifyForm } from "@/components/leadership/VerifyForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { normalizeCode } from "@/data/leadership";
import { redirect } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/verify", "verify");

/** ID lookup. Submitting the form (?id=...) goes straight to that ID's record. */
export default async function VerifyPage({ params, searchParams }: PageProps<"/[locale]/verify">) {
  const { locale } = await params;
  const raw = (await searchParams).id;
  const input = Array.isArray(raw) ? raw[0] : raw;
  const code = input ? normalizeCode(input) : "";
  if (code) redirect({ href: `/verify/${code}`, locale: locale as Locale });

  const t = await getTranslations("verify");
  const tc = await getTranslations("common");
  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: t("title") }]}>
        <div className="mt-8">
          <VerifyForm tone="dark" />
        </div>
      </PageHeader>
      <Section narrow>
        <h2 className="text-2xl">{t("howTitle")}</h2>
        <p className="mt-3 text-slate-600">{t("howBody")}</p>
        <p className="mt-8 rounded-xl border-l-4 border-un-500 bg-un-50 p-5 text-sm text-un-950">{t("disclaimer")}</p>
      </Section>
    </>
  );
}
