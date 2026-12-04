import { getTranslations } from "next-intl/server";
import { AmbassadorDirectory } from "@/components/ambassadors/AmbassadorDirectory";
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
      />
      <Section>
        <AmbassadorDirectory people={people} />
      </Section>
    </>
  );
}
