import { Check, Scale, ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PeopleGrid } from "@/components/leadership/PeopleGrid";
import { PersonCard } from "@/components/leadership/PersonCard";
import { GlobalCooperationCard } from "@/components/leadership/GlobalCooperationCard";
import { ProfileCard } from "@/components/leadership/ProfileCard";
import { VerifyBand } from "@/components/leadership/VerifyBand";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { internationalAmbassadors } from "@/data/international-ambassadors";
import { globalCooperation } from "@/data/site";
import { loose } from "@/i18n/loose";
import { getRegister } from "@/lib/officials";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/ambassadors", "ambassadors");
// Re-read officials from the database at most once a minute.
export const revalidate = 60;

/** Sri Lanka's Peace Ambassadors and how they are appointed (manual section 7). */
export default async function AmbassadorsPage() {
  const t = await getTranslations("ambassadors");
  const tp = await getTranslations("appointments");
  const tl = await getTranslations("leadership");
  const tc = await getTranslations("common");
  const td = await getTranslations("departments");
  const list = loose(tp).list;
  const ambassadors = (await getRegister()).ambassadors();
  const countries = new Set(internationalAmbassadors.map((a) => a.country)).size;

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: t("title") }]}>
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href="/join" variant="onDark">
            {t("applyCta")}
          </ButtonLink>
          <ButtonLink href="/verify" variant="onDarkOutline">
            <ShieldCheck aria-hidden className="size-4" />
            {t("verifyCta")}
          </ButtonLink>
        </div>
      </PageHeader>

      <Section>
        {/* Officials registered as Peace Ambassadors keep their one ID; each card shows their position. */}
        {ambassadors.length ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ambassadors.map((a) => (
              <PersonCard key={a.id} seat={{ ...a, photo: a.ambassadorPhoto || a.photo }} office={a.department ? `${tl(`offices.${a.office}`)} · ${td(`items.${a.department}.title`)}` : tl(`offices.${a.office}`)} />
            ))}
          </div>
        ) : (
          <PeopleGrid office={tl("offices.peaceAmbassador")} seats={[]} />
        )}
      </Section>

      {/* International Peace Ambassadors. */}
      <Section tone="tint" id="international" className="scroll-mt-20">
        <SectionHeading title={t("internationalTitle")} lead={t("internationalLead", { count: countries })} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {internationalAmbassadors.map((a) =>
            // Prof. Dr. G. Jacob Simon has the same card here as on the home page.
            a.slug === globalCooperation.slug ? (
              <GlobalCooperationCard key={a.slug} group={t("internationalTitle")} />
            ) : (
              <ProfileCard key={a.slug} person={a} role={tl("offices.peaceAmbassador")} group={t("internationalTitle")} />
            ),
          )}
        </div>
      </Section>

      <Section tone="muted" id="appointments" className="scroll-mt-20">
        <SectionHeading eyebrow={tp("eyebrow")} title={tp("title")} />
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <div>
            <h3 className="text-xl">{tp("standardsTitle")}</h3>
            <ol className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
              {list("standards").map((s, i) => (
                <li key={s} className="flex gap-4 py-3.5">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-un-800 ring-1 ring-slate-200">{i + 1}</span>
                  <span className="text-slate-700">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-5">
            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <Check aria-hidden className="size-6 text-un-700" />
              <h3 className="mt-3 text-lg">{tp("responsibilitiesTitle")}</h3>
              <p className="mt-2 text-slate-600">{tp("responsibilities")}</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <Scale aria-hidden className="size-6 text-un-700" />
              <h3 className="mt-3 text-lg">{tp("reviewTitle")}</h3>
              <p className="mt-2 text-slate-600">{tp("review")}</p>
            </article>
          </div>
        </div>
      </Section>

      <VerifyBand id="ambassadors-verify" />
    </>
  );
}
