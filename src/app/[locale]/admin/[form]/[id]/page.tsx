import { ArrowLeft, FileText } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { loose } from "@/i18n/loose";
import { can } from "@/lib/auth/roles";
import { requirePermission } from "@/lib/auth/server";
import { getDb } from "@/lib/db/client";
import { env } from "@/lib/env";
import { forms, isFormId, isPresentational } from "@/lib/forms/definitions";
import { splitMulti } from "@/lib/forms/validate";
import { pageMetadata } from "@/lib/seo";
import { getSubmission, submissionStatuses, type SubmissionStatus } from "@/lib/submissions";
import { privateFileUrl } from "@/lib/uploads/cloudinary";
import { verifyUploadRef } from "@/lib/uploads/token";
import { Forbidden } from "../../Forbidden";
import { SubmissionControls } from "./SubmissionControls";

export const generateMetadata = () => pageMetadata("/admin", "admin", { index: false });

export default async function SubmissionDetail({ params }: PageProps<"/[locale]/admin/[form]/[id]">) {
  const { form, id } = await params;
  if (!isFormId(form)) notFound();
  const user = await requirePermission("submissions.read");
  if (!user) return <Forbidden />;
  const db = getDb();
  const row = db ? await getSubmission(db, form, id) : undefined;
  if (!row) notFound();

  const t = await getTranslations("admin");
  const tf = loose(await getTranslations("forms"));
  const format = await getFormatter();
  const def = forms[form];

  const value = (name: string, raw: string) => {
    const f = def.fields.find((x) => x.name === name);
    if (!f) return raw;
    if (f.type === "consent") return "✓";
    if (f.optionSet) return splitMulti(raw).map((v) => tf(`options.${f.optionSet}.${v}`)).join(", ");
    return raw;
  };

  return (
    <div>
      <Link href={`/admin/${form}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-un-700 hover:underline">
        <ArrowLeft aria-hidden className="size-4 rtl:rotate-180" />
        {t(`formNames.${form}`)}
      </Link>
      <h1 className="mt-4 text-3xl">{t("detailTitle")}</h1>
      <p className="mt-2 text-slate-500">
        {format.dateTime(row.createdAt, { dateStyle: "long", timeStyle: "short" })} · {row.locale.toUpperCase()}
      </p>

      <SubmissionControls
        form={form}
        id={row.id}
        status={(submissionStatuses.includes(row.status as SubmissionStatus) ? row.status : "new") as SubmissionStatus}
        canUpdate={can(user.role, "submissions.update")}
        canDelete={can(user.role, "submissions.delete")}
      />

      <dl className="mt-8 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
        {def.fields
          .filter((f) => !isPresentational(f) && row.data[f.name])
          .map((f) => {
            const raw = row.data[f.name];
            const ref = f.type === "upload" && env.authSecret ? verifyUploadRef(raw, env.authSecret) : null;
            const fileUrl = ref ? privateFileUrl(ref.publicId, ref.resourceType, ref.format) : null;
            return (
              <div key={f.name} className="grid gap-1 px-5 py-4 sm:grid-cols-[240px_1fr] sm:gap-6">
                <dt className="text-sm font-medium text-slate-500">{f.type === "consent" ? tf("disclaimer.title") : tf(`${form}.fields.${f.name}`)}</dt>
                <dd className="whitespace-pre-wrap break-words text-slate-900">
                  {f.type === "upload" ? (
                    fileUrl ? (
                      <a href={fileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-un-700 hover:underline">
                        <FileText aria-hidden className="size-4" />
                        {t("attachment")} ({ref?.name})
                      </a>
                    ) : (
                      <span className="text-slate-500">{t("attachmentMissing")}</span>
                    )
                  ) : (
                    value(f.name, raw)
                  )}
                </dd>
              </div>
            );
          })}
      </dl>
    </div>
  );
}
