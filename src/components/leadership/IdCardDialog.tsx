"use client";

import { Download, ExternalLink, QrCode as QrIcon, UserRound, X } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { Link } from "@/i18n/navigation";
import { isCloudinary, portraitUrl } from "@/lib/photo";

export interface IdCardData {
  /** Registration number and its URL code. Without them (International Ambassadors) the ID and QR places stay empty. */
  id?: string;
  code?: string;
  name: string;
  office: string;
  credentials?: string;
  bio?: string;
  photo?: string;
  /** Officials show a photo; coordinators and members show the QR code only. */
  withPhoto: boolean;
  /** Inline SVG of the QR code (rendered on the server). */
  qrSvg?: string;
  url?: string;
  /** Page behind "Open full profile". Default: the /verify page of `code`. */
  profileHref?: string;
  /** File behind "Download QR code". Default: the QR code of `code`. */
  downloadHref?: string;
}

export interface IdCardLabels {
  open: string;
  register: string;
  scan: string;
  download: string;
  profile: string;
  close: string;
  qrAlt: string;
  /** Shown in the empty ID and QR places. */
  pending?: string;
}

/**
 * Stretched button over a card that opens the person's ID card (like the
 * ugcsl.lk research directors): ID, photo, name, role, QR code, download and
 * full profile. Native <dialog>: Esc, focus and backdrop work by default.
 */
export function IdCardDialog({ data, labels }: { data: IdCardData; labels: IdCardLabels }) {
  const profileHref = data.profileHref ?? (data.code ? `/verify/${data.code}` : undefined);
  const downloadHref = data.downloadHref ?? (data.code ? `/api/qr/${data.code}` : undefined);
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()} className="absolute inset-0 z-[3] rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-un-500">
        <span className="sr-only">{labels.open}</span>
      </button>
      <dialog
        ref={ref}
        aria-label={labels.open}
        onClick={(e) => e.target === ref.current && close()}
        className="m-auto max-h-[92dvh] w-[min(94vw,760px)] overflow-y-auto overscroll-contain rounded-2xl p-0 shadow-2xl backdrop:bg-un-950/70 backdrop:backdrop-blur-sm"
      >
        {/* ID band */}
        <div className="relative isolate flex items-center justify-between gap-4 overflow-hidden bg-un-950 px-5 py-4 text-white sm:px-7">
          <div aria-hidden className="absolute -right-10 -top-14 -z-10 size-44 rounded-full bg-un-700/40" />
          <div className="min-w-0">
            <p className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-un-200">{labels.register}</p>
            {data.id ? (
              <p className="mt-1 break-all font-mono text-base font-bold text-un-300 sm:text-lg">{data.id}</p>
            ) : (
              <p className="mt-1 text-base text-un-200 sm:text-lg">ID: {labels.pending}</p>
            )}
          </div>
          <button type="button" onClick={close} className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-un-950 hover:bg-un-50">
            <X aria-hidden className="size-5" />
            <span className="sr-only">{labels.close}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 bg-white p-5 sm:grid-cols-[1fr_210px] sm:p-7">
          <div className={data.withPhoto ? "grid grid-cols-1 gap-5 sm:grid-cols-[180px_1fr]" : ""}>
            {data.withPhoto && (
              <div className="relative mx-auto aspect-[4/5] w-36 overflow-hidden rounded-xl bg-un-50 ring-1 ring-slate-200 sm:mx-0 sm:w-full">
                {data.photo ? (
                  <Image src={portraitUrl(data.photo, 480)} alt={data.name} fill unoptimized={isCloudinary(data.photo)} sizes="180px" className="object-cover" />
                ) : (
                  <span className="flex h-full items-center justify-center text-un-200">
                    <UserRound aria-hidden className="size-14" strokeWidth={1.5} />
                  </span>
                )}
              </div>
            )}
            <div className="min-w-0 text-center sm:text-start">
              <p className="text-sm font-semibold text-un-700">{data.office}</p>
              <p className="mt-1 text-2xl font-bold leading-snug text-un-950">{data.name}</p>
              {data.credentials && <p className="mt-1 text-sm text-slate-500">{data.credentials}</p>}
              {data.bio && <p className="mt-4 text-sm leading-relaxed text-slate-700">{data.bio}</p>}
            </div>
          </div>

          <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            {data.qrSvg ? (
              <>
                <div role="img" aria-label={labels.qrAlt} className="size-40 rounded-lg bg-white p-2 ring-1 ring-slate-200 [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: data.qrSvg }} />
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-slate-600">{labels.scan}</p>
                {downloadHref && (
                  <a href={downloadHref} download className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-un-700 bg-white text-sm font-semibold text-un-700 hover:bg-un-50">
                    <Download aria-hidden className="size-4" />
                    {labels.download}
                  </a>
                )}
              </>
            ) : (
              <>
                <div className="flex size-40 items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-white text-slate-300">
                  <QrIcon aria-hidden className="size-12" strokeWidth={1.25} />
                </div>
                <p className="mt-3 text-xs font-semibold text-slate-600">QR: {labels.pending}</p>
              </>
            )}
            {profileHref && (
              <Link href={profileHref} className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-un-700 text-sm font-semibold text-white hover:bg-un-800">
                {labels.profile}
                <ExternalLink aria-hidden className="size-4" />
              </Link>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
