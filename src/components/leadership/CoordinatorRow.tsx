import { QrCode as QrIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Appointment } from "@/data/leadership";
import { IdCardDialog } from "./IdCardDialog";
import { idCardProps } from "./id-card";

/**
 * One coordinator position (provincial or district): role, name, ID and QR
 * code, without a photo. Clicking opens the ID card. A vacant position shows
 * "To be appointed".
 */
export async function CoordinatorRow({ role, people }: { role: string; people: Appointment[] }) {
  const t = await getTranslations("leadership");
  if (people.length === 0) {
    return (
      <li className="flex items-center gap-3 py-2.5">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-md border border-dashed border-slate-300 text-slate-300">
          <QrIcon aria-hidden className="size-5" />
        </span>
        <span className="min-w-0">
          <span className="block text-xs font-semibold text-un-700">{role}</span>
          <span className="block text-sm text-slate-400">{t("vacant")}</span>
        </span>
      </li>
    );
  }
  return (
    <>
      {await Promise.all(
        people.map(async (p) => {
          const card = await idCardProps(p, role, false);
          return (
            <li key={p.id} className="group relative flex items-center gap-3 rounded-lg py-2.5 hover:bg-un-50/70">
              <span aria-hidden className="size-11 shrink-0 rounded-md bg-white p-0.5 ring-1 ring-slate-200 [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: card.data.qrSvg }} />
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-un-700">{role}</span>
                <span className="block truncate text-sm font-semibold text-un-950 group-hover:text-un-700">{p.name}</span>
                <span className="block font-mono text-[0.6875rem] text-slate-500">{p.id}</span>
              </span>
              <IdCardDialog data={card.data} labels={card.labels} />
            </li>
          );
        }),
      )}
    </>
  );
}
