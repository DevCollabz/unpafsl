import { ArrowRight, FileText, Landmark } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PersonCard } from "@/components/leadership/PersonCard";
import { VerifyBand } from "@/components/leadership/VerifyBand";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { governanceLevels, holderOf, holdersOf, nationalOfficers, type GovernanceLevel } from "@/data/leadership";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/about/governing-body", "governingBody");

/** Where each level of the structure is described. */
const levelHref: Record<GovernanceLevel, string> = {
  board: "/about/governing-body#board",
  executive: "/about/executive-council",
  secretariat: "/about/governing-body#secretariat",
  departments: "/about/executive-council#departments",
  districts: "/about/executive-council#districts",
};
const documents = ["constitution", "annualReport", "financials", "registration"] as const;

/** Governing body: Board of Directors and the national officers (manual sections 1, 4 and 5). */
export default async function GoverningBodyPage() {
  const t = await getTranslations("leadership");
  const tc = await getTranslations("common");
  const ta = await getTranslations("about");
  const board = holdersOf("boardDirector");

  return (
    <>
      <PageHeader
        eyebrow={t("governingEyebrow")}
        title={t("governingTitle")}
        lead={t("governingLead")}
        crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: ta("title"), href: "/about" }, { label: t("governingTitle") }]}
      />

      {/* Structure */}
      <Section>
        <SectionHeading eyebrow={t("structureEyebrow")} title={t("structureTitle")} lead={t("structureLead")} />
        <ol className="grid gap-3 md:grid-cols-5">
          {governanceLevels.map((level, i) => (
            <li key={level} className="relative">
              <Link
                href={levelHref[level]}
                className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-un-300 hover:bg-un-50/60"
              >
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

      {/* National officers */}
      <Section tone="muted" id="officers" className="scroll-mt-20">
        <SectionHeading eyebrow={t("officersEyebrow")} title={t("officersTitle")} lead={t("officersLead")} />
        <ul className="grid gap-5 md:grid-cols-2">
          {nationalOfficers.map((office) => (
            <li key={office}>
              <PersonCard office={t(`offices.${office}`)} person={holderOf(office)} duty={t(`duties.${office}`)} vacantLabel={t("vacant")} />
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-sm text-slate-500">{t("note")}</p>
      </Section>

      {/* Board of Directors */}
      <Section id="board" className="scroll-mt-20">
        <div className="mb-10 max-w-3xl">
          <Landmark aria-hidden className="size-8 text-un-700" />
          <h2 className="mt-4 text-3xl md:text-[2.5rem]">{t("boardTitle")}</h2>
          <p className="mt-4 text-lg text-slate-600">{t("boardBody")}</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {board.length > 0 ? (
            board.map((p) => (
              <li key={p.id}>
                <PersonCard compact office={t("offices.boardDirector")} person={p} vacantLabel={t("vacant")} />
              </li>
            ))
          ) : (
            <li className="sm:col-span-2 lg:col-span-3">
              <PersonCard compact office={t("offices.boardDirector")} vacantLabel={t("toBeAnnounced")} />
              <p className="mt-2 text-sm text-slate-500">{t("boardEmpty")}</p>
            </li>
          )}
        </ul>
      </Section>

      {/* Secretariat and finance */}
      <Section tone="muted" id="secretariat" className="scroll-mt-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
            <h2 className="text-xl">{t("secretariatTitle")}</h2>
            <p className="mt-3 text-slate-700">{t("secretariatBody")}</p>
          </article>
          <article className="rounded-xl border border-slate-200 bg-white p-6 md:p-8">
            <h2 className="text-xl">{t("financeTitle")}</h2>
            <p className="mt-3 text-slate-700">{t("financeBody")}</p>
          </article>
        </div>
        <div className="mt-8 flex flex-col gap-3 rounded-xl bg-un-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-un-950">{t("executiveBody")}</p>
          <ButtonLink href="/about/executive-council" className="shrink-0">
            {t("seeCouncil")}
          </ButtonLink>
        </div>
      </Section>

      {/* Documents */}
      <Section>
        <SectionHeading eyebrow={t("documentsEyebrow")} title={t("documentsTitle")} lead={t("documentsLead")} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
