import { UserRound } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import type { Appointment } from "@/data/leadership";
import { IdCardDialog } from "./IdCardDialog";
import { idCardProps } from "./id-card";

/**
 * Card for an official position (Board, Executive Leadership, Department
 * Directors, Ambassadors): photo, fixed ID, name, role and QR code. Clicking
 * opens the ID card. A vacant position shows its ID and "To be appointed".
 */
export async function PersonCard({ office, seat, duty, accent }: { office: string; seat?: Appointment; duty?: string; accent?: string }) {
  const t = await getTranslations("leadership");
  const bar = accent ? <span aria-hidden className="absolute inset-x-0 top-0 z-[2] h-1" style={{ backgroundColor: accent }} /> : null;
  const idBadge = (id: string, muted = false) => (
    <span className={`absolute right-2 top-3 rounded-md px-2 py-0.5 font-mono text-[0.6875rem] font-semibold tracking-wide ${muted ? "bg-white text-slate-500 ring-1 ring-slate-200" : "bg-un-950/85 text-white"}`}>{id}</span>
  );

  if (!seat || seat.status === "vacant" || !seat.name) {
    return (
      <article className="relative flex h-full flex-col overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50/60">
        {bar}
        <div className="relative flex h-28 items-center justify-center bg-slate-100/70 text-slate-300">
          <UserRound aria-hidden className="size-10" />
          {seat && idBadge(seat.id, true)}
        </div>
        <div className="flex flex-1 flex-col p-4">
          <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-un-600">{office}</p>
          <p className="mt-1 font-semibold text-slate-500">{t("vacant")}</p>
          {duty && <p className="mt-2 text-sm text-slate-600">{duty}</p>}
        </div>
      </article>
    );
  }

  const card = await idCardProps(seat, office, true);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg hover:shadow-slate-200/70">
      {bar}
      <div className="relative aspect-[4/3] bg-un-50">
        {seat.photo ? (
          <Image src={seat.photo} alt="" fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover object-top" />
        ) : (
          <span className="flex h-full items-center justify-center text-un-200">
            <UserRound aria-hidden className="size-14" />
          </span>
        )}
        {idBadge(seat.id)}
      </div>
      <div className="flex flex-1 gap-3 p-4">
        <div className="min-w-0 flex-1">
          <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-un-600">{office}</p>
          <h3 className="mt-1 text-base leading-snug group-hover:text-un-700">{seat.name}</h3>
          {seat.credentials && <p className="mt-0.5 text-xs text-slate-500">{seat.credentials}</p>}
          {(seat.bio ?? duty) && <p className="mt-2 text-sm text-slate-600">{seat.bio ?? duty}</p>}
        </div>
        <div aria-hidden className="size-14 shrink-0 self-end rounded-md bg-white p-0.5 ring-1 ring-slate-200 [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: card.data.qrSvg }} />
      </div>
      <IdCardDialog data={card.data} labels={card.labels} />
    </article>
  );
}
