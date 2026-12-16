import { QrCode as QrIcon, UserRound } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import type { Appointment } from "@/data/leadership";
import { isCloudinary, portraitUrl } from "@/lib/photo";
import { IdCardDialog } from "./IdCardDialog";
import { idCardProps } from "./id-card";

/**
 * Card for an official position (Board, Executive Leadership, Department
 * Directors, Ambassadors): portrait photo, role, name, credentials, a short
 * bio and a "View ID & QR" button. The whole card opens the ID card.
 * A vacant position shows its fixed ID and "To be appointed".
 */
export async function PersonCard({ office, seat, duty, accent }: { office: string; seat?: Appointment; duty?: string; accent?: string }) {
  const t = await getTranslations("leadership");
  const bar = accent ? <span aria-hidden className="absolute inset-x-0 top-0 z-[2] h-1" style={{ backgroundColor: accent }} /> : null;

  if (!seat || seat.status === "vacant" || !seat.name) {
    return (
      <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-slate-50/70">
        {bar}
        <div className="flex min-h-32 flex-1 items-center justify-center text-slate-300">
          <UserRound aria-hidden className="size-12" strokeWidth={1.5} />
        </div>
        <div className="border-t border-dashed border-slate-200 p-4">
          <p className="text-xs font-semibold text-un-700">{office}</p>
          <p className="mt-1 font-semibold text-slate-500">{t("vacant")}</p>
          {seat && <p className="mt-1 font-mono text-xs text-slate-400">{seat.id}</p>}
        </div>
      </article>
    );
  }

  const card = await idCardProps(seat, office, true);
  const text = seat.bio ?? duty;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/80">
      {bar}
      <div className="relative aspect-[4/5] overflow-hidden bg-un-50">
        {seat.photo ? (
          <Image
            src={portraitUrl(seat.photo, 640)}
            alt={seat.name}
            fill
            unoptimized={isCloudinary(seat.photo)}
            sizes="(min-width:1024px) 300px, (min-width:640px) 45vw, 90vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <span className="flex h-full items-center justify-center text-un-200">
            <UserRound aria-hidden className="size-16" strokeWidth={1.5} />
          </span>
        )}
        {/* Role over the bottom of the photo, readable on any picture */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-un-950/90 via-un-950/55 to-transparent px-4 pb-3 pt-12">
          <p className="text-[0.8125rem] font-semibold leading-snug text-white">{office}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg leading-snug text-un-950">{seat.name}</h3>
        {seat.credentials && <p className="mt-1 text-sm text-slate-500">{seat.credentials}</p>}
        {text && <p className="mt-3 line-clamp-3 text-sm text-slate-600">{text}</p>}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-3 [margin-top:max(1rem,auto)]">
          <span className="font-mono text-xs text-slate-500">{seat.id}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-un-50 px-3 py-1.5 text-xs font-semibold text-un-800 group-hover:bg-un-100">
            <QrIcon aria-hidden className="size-3.5" />
            {t("viewId")}
          </span>
        </div>
      </div>
      <IdCardDialog data={card.data} labels={card.labels} />
    </article>
  );
}
