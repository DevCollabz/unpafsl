import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getDb } from "@/lib/db/client";
import { formIds } from "@/lib/forms/definitions";
import { requirePermission } from "@/lib/auth/server";
import { pageMetadata } from "@/lib/seo";
import { countByForm } from "@/lib/submissions";
import { Forbidden } from "./Forbidden";

export const generateMetadata = () => pageMetadata("/admin", "admin", { index: false });

export default async function AdminOverview() {
  // Layouts and pages render in parallel, so each page checks access itself.
  if (!(await requirePermission("submissions.read"))) return <Forbidden />;
  const t = await getTranslations("admin");
  const db = getDb();
  const counts = db ? await countByForm(db) : null;

  return (
    <div>
      <h1 className="text-3xl">{t("overview")}</h1>
      {!db && <p className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-900">{t("dbMissing")}</p>}
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {formIds.map((id) => (
          <li key={id}>
            <Link href={`/admin/${id}`} className="group block rounded-xl border border-slate-200 bg-white p-6 hover:shadow-md">
              <p className="font-semibold text-un-950">{t(`formNames.${id}`)}</p>
              <p className="mt-3 text-3xl font-bold tabular-nums text-un-700">{counts?.[id].total ?? 0}</p>
              <p className="mt-1 text-sm text-slate-500">{t("newCount", { count: counts?.[id].new ?? 0 })}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-un-700">
                {t("viewAll")}
                <ArrowRight aria-hidden className="size-4 rtl:rotate-180" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg">{t("sections.content")}</h2>
        <p className="mt-2 text-sm text-slate-600">{t("sections.contentNote")}</p>
      </div>
    </div>
  );
}
