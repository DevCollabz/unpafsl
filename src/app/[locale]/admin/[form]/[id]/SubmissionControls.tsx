"use client";

import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { useRouter } from "@/i18n/navigation";
import type { FormId } from "@/lib/forms/definitions";
import type { SubmissionStatus } from "@/lib/submissions";
import { deleteSubmission, updateSubmissionStatus } from "../../actions";

const statuses: SubmissionStatus[] = ["new", "reviewed", "accepted", "rejected"];

export function SubmissionControls({
  form,
  id,
  status,
  canUpdate,
  canDelete,
}: {
  form: FormId;
  id: string;
  status: SubmissionStatus;
  canUpdate: boolean;
  canDelete: boolean;
}) {
  const t = useTranslations("admin");
  const router = useRouter();
  const [value, setValue] = useState(status);
  const [message, setMessage] = useState("");
  const [pending, start] = useTransition();

  if (!canUpdate && !canDelete) return null;

  return (
    <div className="mt-6 flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 bg-white p-4">
      {canUpdate && (
        <>
          <label className="text-sm">
            <span className="mb-1 block font-medium text-slate-700">{t("changeStatus")}</span>
            <select value={value} onChange={(e) => setValue(e.target.value as SubmissionStatus)} className="input h-10 w-48">
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {t(`status.${s}`)}
                </option>
              ))}
            </select>
          </label>
          <Button
            size="sm"
            disabled={pending || value === status}
            onClick={() =>
              start(async () => {
                const r = await updateSubmissionStatus(form, id, value);
                setMessage(r.ok ? t("saved") : t("forbidden"));
                router.refresh();
              })
            }
          >
            {t("save")}
          </Button>
        </>
      )}
      {canDelete && (
        <Button
          size="sm"
          variant="danger"
          className="ml-auto"
          disabled={pending}
          onClick={() => {
            if (!window.confirm(t("confirmDelete"))) return;
            start(async () => {
              const r = await deleteSubmission(form, id);
              if (r.ok) router.replace(`/admin/${form}`);
              else setMessage(t("forbidden"));
            });
          }}
        >
          {t("delete")}
        </Button>
      )}
      <p role="status" className="w-full text-sm text-slate-600 empty:hidden">
        {message}
      </p>
    </div>
  );
}
