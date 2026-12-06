import { Info, ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { AmbassadorDirectory } from "@/components/ambassadors/AmbassadorDirectory";
import { ButtonLink } from "@/components/ui/Button";
import { toViews } from "@/components/ambassadors/view";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ambassadors } from "@/data/ambassadors";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/ambassadors", "ambassadors");

export default async function AmbassadorsPage() {
  const t = await getTranslations("ambassadors");
  const tc = await getTranslations("common");
  const people = await toViews(ambassadors);

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        lead={t("whatIsBody")}
        crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: t("title") }]}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href="/ambassadors/appointments" variant="onDark">
            {t("appointmentsCta")}
          </ButtonLink>
          <ButtonLink href="/verify" variant="onDarkOutline">
            <ShieldCheck aria-hidden className="size-4" />
            {t("verifyCta")}
          </ButtonLink>
        </div>
      </PageHeader>
      <Section>
        <p className="mb-8 flex gap-3 rounded-xl border-l-4 border-un-500 bg-un-50 p-4 text-sm text-un-950">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-un-700" />
          {t("disclaimer")}
        </p>
        <AmbassadorDirectory people={people} />
      </Section>
    </>
  );
}
