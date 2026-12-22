import { ArrowRight, FileText, Globe2, Landmark, Network } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { PeopleGrid } from "@/components/leadership/PeopleGrid";
import { VerifyBand } from "@/components/leadership/VerifyBand";
import { Badge } from "@/components/ui/Badge";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { boardOffices, executiveOffices, governanceLevels, type GovernanceLevel } from "@/data/leadership";
import { globalCooperation } from "@/data/site";
import { Link } from "@/i18n/navigation";
import { loose } from "@/i18n/loose";
import { getRegister } from "@/lib/officials";
import { isCloudinary, portraitUrl } from "@/lib/photo";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/about/governing-body", "governingBody");
// Re-read officials from the database at most once a minute.
export const revalidate = 60;

/** Where each level of the structure is shown. */
const levelHref: Record<GovernanceLevel, string> = {
  board: "/about/governing-body#board",
  executive: "/about/governing-body#executive",
  departments: "/about/officials#departments",
  provinces: "/about/officials#provinces",
  districts: "/about/officials#districts",
};
const documents = ["constitution", "annualReport", "financials", "registration"] as const;
const principles = ["legality", "accountability", "transparency", "separation", "participation", "safeguarding", "evidence"] as const;

/** Governing body: Board of Directors and Executive Leadership. */
export default async function GoverningBodyPage() {
  const t = await getTranslations("leadership");
  const tc = await getTranslations("common");
  const ta = await getTranslations("about");
  const reg = await getRegister();
  const duty = (office: string) => (loose(t).has(`duties.${office}`) ? loose(t)(`duties.${office}`) : undefined);

  const group = (offices: readonly (typeof boardOffices)[number][] | readonly (typeof executiveOffices)[number][]) => (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {offices.map((office) => (
        <PeopleGrid key={office} inline office={t(`offices.${office}`)} seats={reg.seatsOf(office)} duty={duty(office)} />
      ))}
    </div>
  );

  return (
    <>
      <PageHeader
        eyebrow={t("governingEyebrow")}
        title={t("governingTitle")}
        lead={t("governingLead")}
        crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: ta("title"), href: "/about" }, { label: t("governingTitle") }]}
      />

      {/* Global Cooperation */}
      <Section tone="tint" id="global-cooperation" className="scroll-mt-20">
        <div className="mb-10 max-w-3xl">
          <Globe2 aria-hidden className="size-8 text-un-700" />
          <h2 className="mt-4 text-3xl md:text-[2.5rem]">{ta("cooperationTitle")}</h2>
        </div>
        <article className="flex max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:flex-row">
          <div className="relative aspect-[4/5] w-full shrink-0 bg-un-50 sm:w-64">
            <Image
              src={portraitUrl(globalCooperation.photo, 800)}
              alt=""
              fill
              unoptimized={isCloudinary(globalCooperation.photo)}
              sizes="(min-width:640px) 256px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="p-6 sm:self-center md:p-10">
            <p className="font-semibold text-un-700">{ta("cooperationHonorific")}</p>
            <h3 className="mt-1 text-2xl md:text-3xl">{globalCooperation.name}</h3>
            <p className="mt-3 text-lg text-slate-600">{ta("cooperationRole")}</p>
          </div>
        </article>
      </Section>

      {/* 01 Board of Directors */}
      <Section id="board" className="scroll-mt-20">
        <div className="mb-10 max-w-3xl">
          <Landmark aria-hidden className="size-8 text-un-700" />
          <h2 className="mt-4 text-3xl md:text-[2.5rem]">{t("boardTitle")}</h2>
          <p className="mt-4 text-lg text-slate-600">{t("boardBody")}</p>
        </div>
        {group(boardOffices)}
      </Section>

      {/* 02 Executive Leadership */}
      <Section tone="muted" id="executive" className="scroll-mt-20">
        <div className="mb-10 max-w-3xl">
          <Network aria-hidden className="size-8 text-un-700" />
          <h2 className="mt-4 text-3xl md:text-[2.5rem]">{t("executiveTitle")}</h2>
          <p className="mt-4 text-lg text-slate-600">{t("executiveBody")}</p>
        </div>
        {group(executiveOffices)}
      </Section>

      {/* Governance principles (Constitution & Governance Manual, section 3) */}
      <Section>
        <SectionHeading title={t("principlesTitle")} />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((k) => (
            <li key={k} className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="font-semibold text-un-950">{t(`principles.${k}.title`)}</p>
              <p className="mt-1.5 text-sm text-slate-600">{t(`principles.${k}.body`)}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Structure */}
      <Section tone="muted">
        <SectionHeading eyebrow={t("structureEyebrow")} title={t("structureTitle")} lead={t("structureLead")} />
        <ol className="grid grid-cols-1 gap-3 md:grid-cols-5">
          {governanceLevels.map((level, i) => (
            <li key={level} className="relative">
              <Link href={levelHref[level]} className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-un-300 hover:bg-un-50/60">
                <span className="flex size-9 items-center justify-center rounded-lg bg-un-900 text-sm font-bold text-white">{i + 1}</span>
                <span className="mt-4 font-semibold text-un-950">{t(`levels.${level}.title`)}</span>
                <span className="mt-1.5 text-sm text-slate-600">{t(`levels.${level}.body`)}</span>
              </Link>
              {i < governanceLevels.length - 1 && (
                <ArrowRight aria-hidden className="absolute -right-3 top-1/2 z-10 hidden size-4 -translate-y-1/2 rounded-full bg-white text-un-500 md:block rtl:rotate-180" />
              )}
            </li>
          ))}
        </ol>
      </Section>

      {/* Documents */}
      <Section>
        <SectionHeading eyebrow={t("documentsEyebrow")} title={t("documentsTitle")} lead={t("documentsLead")} />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {documents.map((d) => (
            <li key={d} className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5">
              <FileText aria-hidden className="size-6 text-un-700" />
              <p className="mt-3 font-semibold text-un-950">{t(`documents.${d}.title`)}</p>
              <p className="mt-1 text-sm text-slate-600">{t(`documents.${d}.body`)}</p>
              <span className="mt-auto pt-4">
                <Badge tone="gray">{t("documentPending")}</Badge>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <VerifyBand id="governing-verify" />
    </>
  );
}
