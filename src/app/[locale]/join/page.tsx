import { Check } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { DynamicForm } from "@/components/forms/DynamicForm";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { isDepartmentId } from "@/data/leadership";
import { loose } from "@/i18n/loose";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/join", "join");

export default async function JoinPage({ searchParams }: PageProps<"/[locale]/join">) {
  const t = await getTranslations("join");
  const ti = await getTranslations("involve");
  const tc = await getTranslations("common");
  const tf = await getTranslations("forms");
  const list = loose(t).list;
  // Links such as /join?interest=volunteer&department=youth pre-fill the form.
  const sp = await searchParams;
  const initial: Record<string, string> = {};
  if (sp.interest === "volunteer") initial.involvement = "volunteer";
  if (isDepartmentId(sp.department)) initial.department = sp.department;

  return (
    <>
      <PageHeader
        eyebrow={ti("eyebrow")}
        title={ti("member.title")}
        lead={t("p1")}
        crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: ti("pageTitle"), href: "/get-involved" }, { label: ti("member.title") }]}
      >
        <p className="mt-4 max-w-2xl text-un-100">{t.rich("p2", { b: (c) => <strong className="font-semibold text-white">{c}</strong> })}</p>
      </PageHeader>

      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[320px_1fr] lg:gap-14">
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border border-slate-200 p-6">
              <h2 className="text-lg">{t("eligibility")}</h2>
              <p className="mt-2 text-sm text-slate-600">{t("eligibilityText")}</p>
              <h3 className="mt-5 text-base">{t("age")}</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                {list("ageItems").map((x) => (
                  <li key={x} className="flex gap-2">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-un-700" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-slate-200 p-6">
              <h2 className="text-lg">{t("documents")}</h2>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                {list("documentItems").map((x) => (
                  <li key={x} className="flex gap-2">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-un-700" />
                    {x}
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-lg bg-un-50 p-3 text-sm text-un-950">{tf("documentsNote")}</p>
            </div>
            <ButtonLink href="/partners" variant="secondary" className="w-full">
              {t("partnerCta")}
            </ButtonLink>
          </aside>
          <DynamicForm id="join" email={site.email} initial={Object.keys(initial).length ? initial : undefined} />
        </div>
      </Section>
    </>
  );
}
