import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { departmentColor, departmentIds } from "@/data/leadership";
import { Link } from "@/i18n/navigation";
import { departmentIcons } from "./departments";

/** The 15 departments as coloured tiles, following the governance manual. */
export async function DepartmentGrid() {
  const t = await getTranslations("departments");
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {departmentIds.map((id) => {
        const Icon = departmentIcons[id];
        return (
          <li key={id}>
            <Link
              href={`/programmes/${id}`}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg hover:shadow-slate-200/70"
            >
              <span className="flex items-center gap-3 px-5 py-4 text-white" style={{ backgroundColor: departmentColor(id) }}>
                <Icon aria-hidden className="size-6 shrink-0" />
                <span className="font-semibold leading-snug">{t(`items.${id}.title`)}</span>
              </span>
              <span className="flex flex-1 flex-col p-5">
                <span className="text-sm text-slate-600">{t(`items.${id}.summary`)}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-un-700 group-hover:underline">
                  {t("viewDepartment")}
                  <ArrowRight aria-hidden className="size-4 rtl:rotate-180" />
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
