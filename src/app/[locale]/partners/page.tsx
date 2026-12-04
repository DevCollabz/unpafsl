import { Check } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { DynamicForm } from "@/components/forms/DynamicForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { loose } from "@/i18n/loose";
import { publicFeatures } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/partners", "partners");

export default async function PartnersPage() {
  const t = await getTranslations("partners");
  const ti = await getTranslations("involve");
  const tc = await getTranslations("common");
  const list = loose(t).list;
  const f = publicFeatures();

  return (
    <>
      <PageHeader
        eyebrow={ti("eyebrow")}
        title={t("heading")}
        lead={t("intro")}
        crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: ti("pageTitle"), href: "/get-involved" }, { label: ti("partner.title") }]}
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-14">
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            {(
              [
                ["eligibility", "eligibilityItems"],
                ["expect", "expectItems"],
              ] as const
            ).map(([h, items]) => (
              <div key={h} className="rounded-xl border border-slate-200 p-6">
                <h2 className="text-lg">{t(h)}</h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  {list(items).map((x) => (
                    <li key={x} className="flex gap-2">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-un-700" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>
          <DynamicForm id="partners" features={{ uploads: f.uploads, auth: f.auth }} />
        </div>
      </Section>
    </>
  );
}
