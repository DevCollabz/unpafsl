import { ArrowRight, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { CoordinatorRow } from "@/components/leadership/CoordinatorRow";
import { departmentIcons } from "@/components/leadership/departments";
import { PeopleGrid } from "@/components/leadership/PeopleGrid";
import { VerifyBand } from "@/components/leadership/VerifyBand";
import { Badge } from "@/components/ui/Badge";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { departmentColor, departmentIds, districtRoleOffice, districtRoles } from "@/data/leadership";
import { districts, provinceDistricts, provinces } from "@/data/regions";
import { Link } from "@/i18n/navigation";
import { getRegister } from "@/lib/officials";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/about/officials", "officials");
// Re-read officials from the database at most once a minute.
export const revalidate = 60;

/**
 * National Department Directors (photo + QR), General, Provincial and
 * District Coordinators (QR only).
 */
export default async function OfficialsPage() {
  const t = await getTranslations("leadership");
  const td = await getTranslations("departments");
  const tf = await getTranslations("forms");
  const tc = await getTranslations("common");
  const ta = await getTranslations("about");
  const reg = await getRegister();
  // Departments with both seats filled come first, then those with one seat vacant, then fully vacant ones (stable: the usual order within each group).
  const vacantSeats = (id: (typeof departmentIds)[number]) =>
    [...reg.seatsOf("departmentDirector", { department: id }), ...reg.seatsOf("deputyDirector", { department: id })].filter((s) => s.status === "vacant").length;
  const orderedDepartments = departmentIds.map((id, i) => ({ id, i, v: vacantSeats(id) })).sort((a, b) => a.v - b.v || a.i - b.i).map((d) => d.id);
  const covered = districts.filter((d) => reg.holdersOf("districtCoordinator", { district: d }).length > 0).length;

  const jump = [
    ["#departments", t("levels.departments.title")],
    ["#coordinators", t("generalTitle")],
    ["#provinces", t("levels.provinces.title")],
    ["#districts", t("levels.districts.title")],
  ] as const;

  return (
    <>
      <PageHeader
        eyebrow={t("governingEyebrow")}
        title={t("officialsTitle")}
        lead={t("officialsLead")}
        crumbs={[{ label: tc("breadcrumbHome"), href: "/" }, { label: ta("title"), href: "/about" }, { label: t("officialsTitle") }]}
      >
        <nav className="mt-7 flex flex-wrap gap-2 text-sm">
          {jump.map(([href, label]) => (
            <a key={href} href={href} className="rounded-full bg-white/10 px-3.5 py-1.5 font-semibold text-white ring-1 ring-inset ring-white/25 hover:bg-white/20">
              {label}
            </a>
          ))}
        </nav>
      </PageHeader>

      {/* National Department Directors: Director + Deputy Director per department */}
      <Section id="departments" className="scroll-mt-20">
        <SectionHeading eyebrow={t("departmentsEyebrow")} title={t("levels.departments.title")} lead={t("departmentsLead")} />
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-2">
          {orderedDepartments.map((id) => {
            const Icon = departmentIcons[id];
            const color = departmentColor(id);
            return (
              <section key={id} aria-labelledby={`dep-${id}`}>
                <Link href={`/programmes/${id}`} className="group mb-4 flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg text-white" style={{ backgroundColor: color }}>
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 id={`dep-${id}`} className="text-lg group-hover:text-un-700">
                    {td(`items.${id}.title`)}
                  </h3>
                  <ArrowRight aria-hidden className="size-4 text-slate-400 group-hover:text-un-700 rtl:rotate-180" />
                </Link>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <PeopleGrid inline accent={color} office={t("offices.departmentDirector")} seats={reg.seatsOf("departmentDirector", { department: id })} />
                  <PeopleGrid inline accent={color} office={t("offices.deputyDirector")} seats={reg.seatsOf("deputyDirector", { department: id })} />
                </div>
              </section>
            );
          })}
        </div>
      </Section>

      {/* General Coordinators: national, no area yet (QR only) */}
      <Section tone="muted" id="coordinators" className="scroll-mt-20">
        <SectionHeading eyebrow={t("districtsEyebrow")} title={t("generalTitle")} lead={t("generalLead")} />
        <ul className="grid grid-cols-1 gap-x-6 rounded-xl border border-slate-200 bg-white px-4 py-2 sm:grid-cols-2 lg:grid-cols-3">
          <CoordinatorRow role={t("offices.generalCoordinator")} seats={reg.holdersOf("generalCoordinator")} />
        </ul>
      </Section>

      {/* Provincial Coordinators (QR only) */}
      <Section id="provinces" className="scroll-mt-20">        <SectionHeading eyebrow={t("districtsEyebrow")} title={t("levels.provinces.title")} lead={t("provincesLead")} />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {provinces.map((p) => (
            <li key={p} className="rounded-xl border border-slate-200 bg-white px-4 py-3">
              <p className="flex items-center gap-2 text-sm font-bold text-un-950">
                <MapPin aria-hidden className="size-4 text-un-600" />
                {tf(`options.province.${p}`)}
              </p>
              <ul className="mt-1 divide-y divide-slate-100">
                <CoordinatorRow role={t("offices.provincialCoordinator")} seats={reg.seatsOf("provincialCoordinator", { province: p })} />
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      {/* District Coordinators: five positions per district (QR only) */}
      <Section tone="muted" id="districts" className="scroll-mt-20">
        <SectionHeading
          eyebrow={t("districtsEyebrow")}
          title={t("levels.districts.title")}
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
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {provinceDistricts[p].map((d) => (
                  <li key={d} className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                    <p className="font-semibold text-un-950">{tf(`options.district.${d}`)}</p>
                    <ul className="mt-1 divide-y divide-slate-100">
                      {districtRoles.map((r) => (
                        <CoordinatorRow key={r} role={t(`offices.${districtRoleOffice[r]}`)} seats={reg.seatsOf(districtRoleOffice[r], { district: d })} />
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <VerifyBand id="officials-verify" />
    </>
  );
}
