import { QrCode as QrIcon, UserRound } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import QRCode from "qrcode";
import { idToCode, type Appointment } from "@/data/leadership";
import { env } from "@/lib/env";
import { IdCardDialog } from "./IdCardDialog";

const initials = (name: string) =>
  name
    .replace(/^(Dr|Prof|Mr|Mrs|Ms|Rev)\.?\s+/gi, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

/**
 * One office in the governance structure. An appointed person gets an ID badge
 * and opens their ID card with QR code; a vacant office shows a placeholder
 * whose QR is issued once someone is appointed.
 */
export async function PersonCard({
  office,
  person,
  duty,
  vacantLabel,
  compact = false,
  accent,
}: {
  office: string;
  person?: Appointment;
  duty?: string;
  vacantLabel: string;
  /** Kept for existing callers; the label now comes from messages. */
  viewIdLabel?: string;
  compact?: boolean;
  /** Department colour for the eyebrow bar. */
  accent?: string;
}) {
  const t = await getTranslations("leadership");
  const bar = accent ? <span aria-hidden className="absolute inset-x-0 top-0 h-1 rounded-t-xl" style={{ backgroundColor: accent }} /> : null;

  if (!person) {
    return (
      <article className="relative flex h-full flex-col rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-5">
        {bar}
        <div className="flex items-center gap-4">
          <span className={`flex shrink-0 items-center justify-center rounded-full bg-white text-slate-400 ring-1 ring-slate-200 ${compact ? "size-12" : "size-16"}`}>
            <UserRound aria-hidden className={compact ? "size-6" : "size-8"} />
          </span>
          <div className="min-w-0">
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-un-600">{office}</p>
            <p className={`mt-1 font-semibold text-slate-500 ${compact ? "text-sm" : ""}`}>{vacantLabel}</p>
          </div>
        </div>
        {duty && <p className="mt-4 text-sm text-slate-600">{duty}</p>}
        <p className="mt-auto flex items-center gap-1.5 pt-4 text-xs text-slate-400">
          <QrIcon aria-hidden className="size-3.5" />
          {t("idOnAppointment")}
        </p>
      </article>
    );
  }

  const tv = await getTranslations("verify");
  const tc = await getTranslations("common");
  const code = idToCode(person.id);
  const url = `${env.siteUrl}/verify/${code}`;
  const qrSvg = await QRCode.toString(url, { type: "svg", errorCorrectionLevel: "M", margin: 1, color: { dark: "#072538", light: "#ffffff" } });

  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-lg hover:shadow-slate-200/70">
      {bar}
      <div className="flex items-center gap-4">
        <span className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-un-50 font-bold text-un-800 ring-1 ring-un-100 ${compact ? "size-12 text-sm" : "size-16 text-lg"}`}>
          {person.photo ? <Image src={person.photo} alt="" fill sizes="64px" className="object-cover object-top" /> : initials(person.name)}
        </span>
        <div className="min-w-0">
          <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-un-600">{office}</p>
          <h3 className="mt-1 text-base leading-snug group-hover:text-un-700">{person.name}</h3>
          {person.credentials && <p className="mt-0.5 text-xs text-slate-500">{person.credentials}</p>}
        </div>
      </div>
      {duty && <p className="mt-4 text-sm text-slate-600">{duty}</p>}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
        <span className="rounded-md bg-un-950 px-2 py-1 font-mono text-[0.6875rem] font-semibold tracking-wide text-white">{person.id}</span>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-un-700 group-hover:underline">
          <QrIcon aria-hidden className="size-4" />
          {t("viewId")}
        </span>
      </div>
      <IdCardDialog
        data={{ id: person.id, code, name: person.name, office, credentials: person.credentials, photo: person.photo, qrSvg, url }}
        labels={{
          open: t("cardFor", { name: person.name }),
          register: tv("register"),
          scan: tv("scan"),
          download: tv("downloadQr"),
          profile: t("openProfile"),
          close: tc("close"),
          qrAlt: tv("qrAlt"),
        }}
      />
    </article>
  );
}
