import { ArrowRight, Badge as BadgeIcon, MapPin, Network } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PersonCard } from "@/components/leadership/PersonCard";
import { VerifyBand } from "@/components/leadership/VerifyBand";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { departmentColor, departmentIds, holderOf, holdersOf } from "@/data/leadership";
import { districts, provinceDistricts, provinces } from "@/data/regions";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/about/executive-council", "executiveCouncil");

/**
 * National Executive Council and everyone appointed under it (manual section 5):
 * council members, department directors, national and district coordinators.
 * Every appointed official gets an ID card with QR code.
 */
export default async function ExecutiveCouncilPage() {
  const t = await getTranslations("leadership");
  const td = await getTranslations("departments");
  const tf = await getTranslations("forms");
  const tc = await getTranslations("common");
  const ta = await getTranslations("about");

  const members = holdersOf("executiveMember");
  const national = holdersOf("nationalCoordinator");
  const covered = districts.filter((d) => holderOf("districtCoordinator", { district: d })).length;
  const vacant = t("vacant");

  return (
    <>
      <PageHeader
        eyebrow={t("councilEyebrow")}
        title={t("councilTitle")}
        lead={t("councilLead")}
        crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: ta("title"), href: "/about" }, { label: t("councilTitle") }]}
      >
        <nav className="mt-7 flex flex-wrap gap-2 text-sm">
          {(
            [
              ["#members", t("councilMembersTitle")],
              ["#departments", t("departmentsTitle")],
              ["#national", t("coordinatorsTitle")],
              ["#districts", t("offices.districtCoordinator")],
            ] as const
          ).map(([href, label]) => (
            <a key={href} href={href} className="rounded-full bg-white/10 px-3.5 py-1.5 font-semibold text-white ring-1 ring-inset ring-white/25 hover:bg-white/20">
              {label}
            </a>
          ))}
        </nav>
      </PageHeader>

      {/* Council members */}
      <Section id="members" className="scroll-mt-20">
        <div className="mb-10 max-w-3xl">
          <Network aria-hidden className="size-8 text-un-700" />
          <h2 className="mt-4 text-3xl md:text-[2.5rem]">{t("councilMembersTitle")}</h2>
          <p className="mt-4 text-lg text-slate-600">{t("executiveBody")}</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {members.length > 0 ? (
            members.map((p) => (
              <li key={p.id}>
                <PersonCard compact office={t("offices.executiveMember")} person={p} vacantLabel={vacant} />
              </li>
            ))
          ) : (
            <li className="sm:col-span-2 lg:col-span-3">
              <PersonCard compact office={t("offices.executiveMember")} vacantLabel={t("toBeAnnounced")} />
              <p className="mt-2 text-sm text-slate-500">{t("executiveEmpty")}</p>
            </li>
          )}
        </ul>
        <p className="mt-6 text-sm text-slate-600">
          <Link href="/about/governing-body#officers" className="font-semibold text-un-700 hover:underline">
            {t("officersTitle")}
          </Link>
          {" · "}
          {t("officersLead")}
        </p>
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
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {departmentIds.map((id) => (
            <li key={id} className="flex flex-col gap-2">
              <PersonCard
                compact
                accent={departmentColor(id)}
                office={td(`items.${id}.title`)}
                person={holderOf("departmentDirector", { department: id })}
                vacantLabel={`${td("director")}: ${vacant}`}
              />
              <Link href={`/programmes/${id}`} className="inline-flex items-center gap-1 self-start px-1 text-sm font-semibold text-un-700 hover:underline">
                {td("viewDepartment")}
                <ArrowRight aria-hidden className="size-3.5 rtl:rotate-180" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* National coordinators */}
      <Section id="national" className="scroll-mt-20">
        <SectionHeading eyebrow={t("districtsEyebrow")} title={t("coordinatorsTitle")} lead={t("nationalCoordinatorsBody")} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {national.length > 0 ? (
            national.map((p) => (
              <li key={p.id}>
                <PersonCard compact office={t("offices.nationalCoordinator")} person={p} vacantLabel={vacant} />
              </li>
            ))
          ) : (
            <li>
              <PersonCard compact office={t("offices.nationalCoordinator")} vacantLabel={vacant} />
            </li>
          )}
        </ul>
      </Section>

      {/* District coordinators */}
      <Section tone="muted" id="districts" className="scroll-mt-20">
        <SectionHeading
          eyebrow={t("districtsEyebrow")}
          title={t("offices.districtCoordinator")}
          lead={t("districtsLead")}
          action={<Badge tone={covered > 0 ? "green" : "gray"}>{t("districtsCount", { count: covered, total: districts.length })}</Badge>}
        />
        <div className="space-y-10">
          {provinces.map((p) => (
            <div key={p}>
              <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.12em] text-un-700">
                <MapPin aria-hidden className="size-4" />
                {tf(`options.province.${p}`)}
              </h3>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {provinceDistricts[p].map((d) => (
                  <li key={d}>
                    <PersonCard compact office={tf(`options.district.${d}`)} person={holderOf("districtCoordinator", { district: d })} vacantLabel={vacant} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 flex items-center gap-2 text-sm text-slate-500">
          <BadgeIcon aria-hidden className="size-4" />
          {t("note")}
        </p>
      </Section>

      <VerifyBand id="council-verify" />
    </>
  );
}
