import { ArrowRight, MapPin, Network } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PeopleGrid } from "@/components/leadership/PeopleGrid";
import { VerifyBand } from "@/components/leadership/VerifyBand";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { departmentColor, departmentIds, holdersOf } from "@/data/leadership";
import { districts, provinceDistricts, provinces } from "@/data/regions";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/about/executive-council", "executiveCouncil");

/**
 * The Executive Council and everyone appointed under it (manual section 5):
 * council members, department directors, national and district coordinators.
 */
export default async function ExecutiveCouncilPage() {
  const t = await getTranslations("leadership");
  const td = await getTranslations("departments");
  const tf = await getTranslations("forms");
  const tc = await getTranslations("common");
  const ta = await getTranslations("about");
  const covered = districts.filter((d) => holdersOf("districtCoordinator", { district: d }).length > 0).length;

  const jump = [
    ["#members", t("councilMembersTitle")],
    ["#departments", t("departmentsTitle")],
    ["#national", t("coordinatorsTitle")],
    ["#districts", t("offices.districtCoordinator")],
  ] as const;

  return (
    <>
      <PageHeader
        eyebrow={t("councilEyebrow")}
        title={t("councilTitle")}
        lead={t("councilLead")}
        crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: ta("title"), href: "/about" }, { label: t("councilTitle") }]}
      >
        <nav className="mt-7 flex flex-wrap gap-2 text-sm">
          {jump.map(([href, label]) => (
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
        <PeopleGrid office={t("offices.executiveMember")} people={holdersOf("executiveMember")} vacantLabel={t("toBeAnnounced")} />
      </Section>

      {/* Department directors */}
      <Section tone="muted" id="departments" className="scroll-mt-20">
        <SectionHeading
          eyebrow={t("departmentsEyebrow")}
          title={t("departmentsTitle")}
          lead={t("departmentsLead")}
          action={
            <ButtonLink href="/programmes" variant="secondary">
              {td("title")}
            </ButtonLink>
          }
        />
        <ul className="grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {departmentIds.map((id) => (
            <li key={id}>
              <Link href={`/programmes/${id}`} className="group mb-2 flex items-center justify-between gap-2 text-sm font-semibold text-un-950 hover:text-un-700">
                <span className="flex items-center gap-2">
                  <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: departmentColor(id) }} />
                  {td(`items.${id}.title`)}
                </span>
                <ArrowRight aria-hidden className="size-4 shrink-0 opacity-60 group-hover:opacity-100 rtl:rotate-180" />
              </Link>
              <PeopleGrid columns="" accent={departmentColor(id)} office={td("director")} people={holdersOf("departmentDirector", { department: id })} />
            </li>
          ))}
        </ul>
      </Section>

      {/* National coordinators */}
      <Section id="national" className="scroll-mt-20">
        <SectionHeading eyebrow={t("districtsEyebrow")} title={t("coordinatorsTitle")} lead={t("nationalCoordinatorsBody")} />
        <PeopleGrid office={t("offices.nationalCoordinator")} people={holdersOf("nationalCoordinator")} />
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
                    <PeopleGrid columns="" office={tf(`options.district.${d}`)} people={holdersOf("districtCoordinator", { district: d })} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <VerifyBand id="council-verify" />
    </>
  );
}
