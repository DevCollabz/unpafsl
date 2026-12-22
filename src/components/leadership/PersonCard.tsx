import { QrCode as QrIcon, UserRound } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import type { Appointment } from "@/data/leadership";
import { isCloudinary, portraitUrl } from "@/lib/photo";
import { CountryFlag } from "./CountryFlag";
import { IdCardDialog } from "./IdCardDialog";
import { idCardProps } from "./id-card";

/**
 * Compact card for an official position (Board, Executive Leadership,
 * Department Directors, Ambassadors): a face-centred square photo beside the
 * role, name and credentials, a short bio, and "View ID & QR". The whole card
 * opens the ID card. A vacant position shows its fixed ID and "To be appointed".
 */
export async function PersonCard({ office, seat, duty, accent, country }: { office: string; seat?: Appointment; duty?: string; accent?: string; country?: string }) {
  const t = await getTranslations("leadership");
  const bar = accent ? <span aria-hidden className="absolute inset-x-0 top-0 z-[2] h-1" style={{ backgroundColor: accent }} /> : null;
  const thumb = "relative size-20 shrink-0 overflow-hidden rounded-xl sm:size-24";

  if (!seat || seat.status === "vacant" || !seat.name) {
    return (
      <article className="relative flex h-full gap-4 overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-4">
        {bar}
        <span className={`${thumb} flex items-center justify-center bg-white text-slate-300 ring-1 ring-slate-200`}>
          <UserRound aria-hidden className="size-9" strokeWidth={1.5} />
        </span>
        <div className="min-w-0 self-center">
          <p className="text-xs font-semibold text-un-700">{office}</p>
          <p className="mt-1 font-semibold text-slate-500">{t("vacant")}</p>
          {seat?.regNo && <p className="mt-1 break-all font-mono text-xs text-slate-400">{seat.regNo}</p>}
        </div>
      </article>
    );
  }

  const card = await idCardProps(seat, office, true);
  const text = seat.bio ?? duty;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/80">
      {bar}
      <div className="flex gap-4">
        <span className={`${thumb} bg-un-50 ring-1 ring-slate-200`}>
          {seat.photo ? (
            <Image src={portraitUrl(seat.photo, 240, "square")} alt="" fill unoptimized={isCloudinary(seat.photo)} sizes="96px" className="object-cover" />
          ) : (
            <span className="flex h-full items-center justify-center text-un-200">
              <UserRound aria-hidden className="size-9" strokeWidth={1.5} />
            </span>
          )}
        </span>
        <div className="min-w-0 self-center">
          <p className="text-xs font-semibold leading-snug text-un-700">{office}</p>
          <h3 className="mt-1 text-base leading-snug text-un-950 group-hover:text-un-700">{seat.name}</h3>
          {seat.credentials && <p className="mt-0.5 text-xs leading-snug text-slate-500">{seat.credentials}</p>}
        </div>
      </div>
      {text && <p className="mt-3 line-clamp-2 text-sm text-slate-600">{text}</p>}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-3">
        <span className="min-w-0 break-all font-mono text-xs text-slate-500">{seat.regNo}</span>
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-un-50 px-3 py-1.5 text-xs font-semibold text-un-800 group-hover:bg-un-100">
          <QrIcon aria-hidden className="size-3.5" />
          {t("viewId")}
        </span>
        {country && <CountryFlag country={country} />}
      </div>
      <IdCardDialog data={card.data} labels={card.labels} />
    </article>
  );
}
