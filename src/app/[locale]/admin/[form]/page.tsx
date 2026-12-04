import { getFormatter, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Link } from "@/i18n/navigation";
import { requirePermission } from "@/lib/auth/server";
import { getDb } from "@/lib/db/client";
import { isFormId } from "@/lib/forms/definitions";
import { pageMetadata } from "@/lib/seo";
import { listSubmissions, submissionStatuses, submissionSummary, type SubmissionStatus } from "@/lib/submissions";
import { Forbidden } from "../Forbidden";

export const generateMetadata = () => pageMetadata("/admin", "admin", { index: false });

const statusTone = { new: "blue", reviewed: "gray", accepted: "green", rejected: "red" } as const;

export default async function SubmissionList({ params, searchParams }: PageProps<"/[locale]/admin/[form]">) {
  const { form } = await params;
  if (!isFormId(form)) notFound();
  if (!(await requirePermission("submissions.read"))) return <Forbidden />;
  const pageRaw = Number((await searchParams).page ?? 1);
  const page = Number.isInteger(pageRaw) && pageRaw > 0 ? pageRaw : 1;
  const t = await getTranslations("admin");
  const format = await getFormatter();
  const db = getDb();
  const data = db ? await listSubmissions(db, form, page) : null;

  return (
    <div>
      <h1 className="text-3xl">{t(`formNames.${form}`)}</h1>
      {!data ? (
        <p className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-900">{t("dbMissing")}</p>
      ) : data.rows.length === 0 ? (
        <p className="mt-6 text-slate-600">{t("empty")}</p>
      ) : (
        <>
          <p className="mt-2 text-slate-500">{t("count", { count: data.total })}</p>
          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  {(["received", "name", "email", "language", "status"] as const).map((c) => (
                    <th key={c} scope="col" className="px-4 py-3 font-semibold">
                      {t(`columns.${c}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.rows.map((r) => {
                  const s = submissionSummary(r);
                  const status = (submissionStatuses.includes(r.status as SubmissionStatus) ? r.status : "new") as SubmissionStatus;
                  return (
                    <tr key={r.id} className="hover:bg-un-50/50">
                      <td className="whitespace-nowrap px-4 py-3 text-slate-500">{format.dateTime(r.createdAt, { dateStyle: "medium", timeStyle: "short" })}</td>
                      <td className="px-4 py-3">
                        <Link href={`/admin/${form}/${r.id}`} className="font-semibold text-un-800 hover:underline">
                          {s.name || "—"}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{s.email}</td>
                      <td className="px-4 py-3 uppercase text-slate-500">{r.locale}</td>
                      <td className="px-4 py-3">
                        <Badge tone={statusTone[status]}>{t(`status.${status}`)}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {data.pages > 1 && (
            <nav aria-label={t("pagination", { page, pages: data.pages })} className="mt-5 flex items-center justify-between text-sm">
              {page > 1 ? (
                <Link href={{ pathname: `/admin/${form}`, query: { page: page - 1 } }} className="font-semibold text-un-700 hover:underline">
                  ← {t("newer")}
                </Link>
              ) : (
                <span />
              )}
              <span className="text-slate-500">{t("pagination", { page, pages: data.pages })}</span>
              {page < data.pages ? (
                <Link href={{ pathname: `/admin/${form}`, query: { page: page + 1 } }} className="font-semibold text-un-700 hover:underline">
                  {t("older")} →
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </>
      )}
    </div>
  );
}
