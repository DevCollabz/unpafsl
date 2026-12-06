import { ArrowRight, FileText, Landmark, MapPin, Network, ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { departmentIcons } from "@/components/leadership/departments";
import { PersonCard } from "@/components/leadership/PersonCard";
import { VerifyForm } from "@/components/leadership/VerifyForm";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { departmentColor, departmentIds, governanceLevels, holderOf, holdersOf, idToCode, nationalOfficers } from "@/data/leadership";
import { districts, provinceDistricts, provinces } from "@/data/regions";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/about/leadership", "leadership");

const levelAnchors = { board: "board", executive: "officers", secretariat: "secretariat", departments: "departments", districts: "districts" } as const;
const documents = ["constitution", "annualReport", "financials", "registration"] as const;

export default async function LeadershipPage() {
  const t = await getTranslations("leadership");
  const td = await getTranslations("departments");
  const tf = await getTranslations("forms");
  const tc = await getTranslations("common");
  const ta = await getTranslations("about");

  const board = holdersOf("boardDirector");
  const executive = holdersOf("executiveMember");
  const national = holdersOf("nationalCoordinator");
  const covered = districts.filter((d) => holderOf("districtCoordinator", { district: d })).length;
  const card = { vacantLabel: t("vacant"), viewIdLabel: t("viewId") };

  return (
    <>
      <PageHeader
        eyebrow={t("eyebrow")}
        title={t("title")}
        lead={t("lead")}
        crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: ta("title"), href: "/about" }, { label: t("title") }]}
      />

      {/* Structure */}
      <Section>
        <SectionHeading eyebrow={t("structureEyebrow")} title={t("structureTitle")} lead={t("structureLead")} />
        <ol className="grid gap-3 md:grid-cols-5">
          {governanceLevels.map((level, i) => (
            <li key={level} className="relative">
              <a
                href={`#${levelAnchors[level]}`}
                className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-un-300 hover:bg-un-50/60"
              >
                <span className="flex size-9 items-center justify-center rounded-lg bg-un-900 text-sm font-bold text-white">{i + 1}</span>
                <span className="mt-4 font-semibold text-un-950">{t(`levels.${level}.title`)}</span>
                <span className="mt-1.5 text-sm text-slate-600">{t(`levels.${level}.body`)}</span>
              </a>
              {i < governanceLevels.length - 1 && (
                <ArrowRight aria-hidden className="absolute -right-3 top-1/2 z-10 hidden size-4 -translate-y-1/2 rounded-full bg-white text-un-500 md:block rtl:rotate-180" />
              )}
            </li>
          ))}
        </ol>
      </Section>

      {/* National officers */}
      <Section tone="muted" id="officers">
        <SectionHeading eyebrow={t("officersEyebrow")} title={t("officersTitle")} lead={t("officersLead")} />
        <ul className="grid gap-5 md:grid-cols-2">
          {nationalOfficers.map((office) => (
            <li key={office}>
              <PersonCard office={t(`offices.${office}`)} person={holderOf(office)} duty={t(`duties.${office}`)} {...card} />
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-sm text-slate-500">{t("note")}</p>
      </Section>

      {/* Board, Executive, Secretariat, Finance */}
      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <article id="board" className="scroll-mt-32 rounded-xl border border-slate-200 p-6 md:p-8">
            <Landmark aria-hidden className="size-7 text-un-700" />
            <h2 className="mt-4 text-2xl">{t("boardTitle")}</h2>
            <p className="mt-3 text-slate-600">{t("boardBody")}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {board.length > 0 ? (
                board.map((p) => (
                  <li key={p.id}>
                    <PersonCard compact office={t("offices.boardDirector")} person={p} {...card} />
                  </li>
                ))
              ) : (
                <li className="sm:col-span-2">
                  <PersonCard compact office={t("offices.boardDirector")} vacantLabel={t("toBeAnnounced")} viewIdLabel={t("viewId")} />
                  <p className="mt-2 text-sm text-slate-500">{t("boardEmpty")}</p>
                </li>
              )}
            </ul>
          </article>
          <article className="scroll-mt-32 rounded-xl border border-slate-200 p-6 md:p-8">
            <Network aria-hidden className="size-7 text-un-700" />
            <h2 className="mt-4 text-2xl">{t("executiveTitle")}</h2>
            <p className="mt-3 text-slate-600">{t("executiveBody")}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {executive.length > 0 ? (
                executive.map((p) => (
                  <li key={p.id}>
                    <PersonCard compact office={t("offices.executiveMember")} person={p} {...card} />
                  </li>
                ))
              ) : (
                <li className="sm:col-span-2">
                  <PersonCard compact office={t("offices.executiveMember")} vacantLabel={t("toBeAnnounced")} viewIdLabel={t("viewId")} />
                  <p className="mt-2 text-sm text-slate-500">{t("executiveEmpty")}</p>
                </li>
              )}
            </ul>
          </article>
          <article id="secretariat" className="scroll-mt-32 rounded-xl bg-un-50 p-6 md:p-8">
            <h2 className="text-xl">{t("secretariatTitle")}</h2>
            <p className="mt-3 text-slate-700">{t("secretariatBody")}</p>
          </article>
          <article className="rounded-xl bg-un-50 p-6 md:p-8">
            <h2 className="text-xl">{t("financeTitle")}</h2>
            <p className="mt-3 text-slate-700">{t("financeBody")}</p>
          </article>
        </div>
      </Section>

      {/* Department directors */}
      <Section tone="muted" id="departments" className="scroll-mt-20">
        <SectionHeading
          eyebrow={t("departmentsEyebrow")}
          title={t("departmentsTitle")}
          lead={t("departmentsLead")}
          action={
            <ButtonLink href="/programmes#departments" variant="secondary">
              {td("title")}
            </ButtonLink>
          }
        />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {departmentIds.map((id) => {
            const Icon = departmentIcons[id];
            const director = holderOf("departmentDirector", { department: id });
            return (
              <li key={id}>
                <Link href={`/programmes/${id}`} className="group flex h-full items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 hover:shadow-md">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg text-white" style={{ backgroundColor: departmentColor(id) }}>
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold leading-snug text-un-950 group-hover:text-un-700">{td(`items.${id}.title`)}</span>
                    <span className="mt-1 block text-sm text-slate-500">
                      {td("director")}: {director ? director.name : t("vacant")}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* District network */}
      <Section id="districts" className="scroll-mt-20">
        <SectionHeading eyebrow={t("districtsEyebrow")} title={t("districtsTitle")} lead={t("districtsLead")} />
        <div className="mb-8 grid gap-5 lg:grid-cols-[1fr_2fr]">
          <div className="rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg">{t("nationalCoordinatorsTitle")}</h3>
            <p className="mt-2 text-sm text-slate-600">{t("nationalCoordinatorsBody")}</p>
            <ul className="mt-4 space-y-3">
              {national.length > 0 ? (
                national.map((p) => (
                  <li key={p.id}>
                    <PersonCard compact office={t("offices.nationalCoordinator")} person={p} {...card} />
                  </li>
                ))
              ) : (
                <li>
                  <PersonCard compact office={t("offices.nationalCoordinator")} {...card} />
                </li>
              )}
            </ul>
          </div>
          <div className="rounded-xl border border-slate-200 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg">{t("offices.districtCoordinator")}</h3>
              <Badge tone={covered > 0 ? "green" : "gray"}>{t("districtsCount", { count: covered, total: districts.length })}</Badge>
            </div>
            <div className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2 xl:grid-cols-3">
              {provinces.map((p) => (
                <div key={p}>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-un-600">{tf(`options.province.${p}`)}</p>
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {provinceDistricts[p].map((d) => {
                      const c = holderOf("districtCoordinator", { district: d });
                      return (
                        <li key={d} className="flex items-start gap-2">
                          <MapPin aria-hidden className={`mt-0.5 size-3.5 shrink-0 ${c ? "text-un-600" : "text-slate-300"}`} />
                          <span>
                            <span className="font-medium text-un-950">{tf(`options.district.${d}`)}</span>
                            <span className="text-slate-500">
                              {" · "}
                              {c ? (
                                <Link href={`/verify/${idToCode(c.id)}`} className="text-un-700 hover:underline">
                                  {c.name}
                                </Link>
                              ) : (
                                t("vacant")
                              )}
                            </span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Documents */}
      <Section tone="muted">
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

      {/* Verify */}
      <section className="bg-un-900 text-white">
        <div className="container-page grid gap-8 py-14 md:grid-cols-[1fr_1.1fr] md:items-center md:py-16">
          <div>
            <ShieldCheck aria-hidden className="size-8 text-un-300" />
            <h2 className="mt-4 text-3xl text-white">{t("verifyTitle")}</h2>
            <p className="mt-3 text-un-100">{t("verifyBody")}</p>
          </div>
          <VerifyForm id="leadership-verify" tone="dark" />
        </div>
      </section>
    </>
  );
}
