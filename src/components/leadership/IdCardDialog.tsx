"use client";

import { Download, X } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { Link } from "@/i18n/navigation";

export interface IdCardData {
  id: string;
  code: string;
  name: string;
  office: string;
  credentials?: string;
  photo?: string;
  /** Officials show a photo; coordinators and members show the QR code only. */
  withPhoto: boolean;
  /** Inline SVG of the QR code (rendered on the server). */
  qrSvg: string;
  url: string;
}

export interface IdCardLabels {
  open: string;
  register: string;
  scan: string;
  download: string;
  profile: string;
  close: string;
  qrAlt: string;
}

/**
 * Stretched button over a person card that opens their ID card (like the
 * ugcsl.lk research directors): ID, photo, QR code, download, full profile.
 * Uses the native <dialog>, so focus, Esc and the backdrop work by default.
 */
export function IdCardDialog({ data, labels }: { data: IdCardData; labels: IdCardLabels }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()} className="absolute inset-0 z-[1] rounded-xl focus-visible:outline-2 focus-visible:outline-un-500">
        <span className="sr-only">{labels.open}</span>
      </button>
      <dialog
        ref={ref}
        aria-label={labels.open}
        onClick={(e) => e.target === ref.current && ref.current?.close()}
        className="m-auto w-[min(92vw,720px)] overflow-hidden rounded-2xl p-0 shadow-2xl backdrop:bg-un-950/60 backdrop:backdrop-blur-sm"
      >
        <div className="relative isolate overflow-hidden bg-un-950 px-6 py-5 text-white">
          <div aria-hidden className="absolute -right-12 -top-16 -z-10 size-48 rounded-full bg-un-700/40" />
          <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-un-200">{labels.register}</p>
          <p className="mt-1 font-mono text-xl font-bold tracking-wide text-un-300 md:text-2xl">{data.id}</p>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-white text-un-950 hover:bg-un-50"
          >
            <X aria-hidden className="size-4" />
            <span className="sr-only">{labels.close}</span>
          </button>
        </div>
        <div className="grid gap-6 bg-white p-6 sm:grid-cols-[1fr_220px]">
          <div className="flex gap-5">
            {data.withPhoto && (
              <div className="relative aspect-[4/5] w-28 shrink-0 overflow-hidden rounded-xl bg-un-50 ring-1 ring-slate-200">
                {data.photo && <Image src={data.photo} alt={data.name} fill sizes="112px" className="object-cover object-top" />}
              </div>
            )}
            <div className="min-w-0">
              <p className="text-xl font-bold leading-snug text-un-950">{data.name}</p>
              <p className="mt-1 font-semibold text-un-700">{data.office}</p>
              {data.credentials && <p className="mt-1 text-sm text-slate-500">{data.credentials}</p>}
            </div>
          </div>
          <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <div role="img" aria-label={labels.qrAlt} className="size-40 rounded-lg bg-white p-2 [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: data.qrSvg }} />
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-600">{labels.scan}</p>
            <p className="mt-1 break-all text-[0.6875rem] text-slate-500">{data.url}</p>
            <a
              href={`/api/qr/${data.code}`}
              download
              className="mt-3 inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg border border-un-700 bg-white text-sm font-semibold text-un-700 hover:bg-un-50"
            >
              <Download aria-hidden className="size-4" />
              {labels.download}
            </a>
            <Link href={`/verify/${data.code}`} className="mt-2 inline-flex h-9 w-full items-center justify-center rounded-lg bg-un-700 text-sm font-semibold text-white hover:bg-un-800">
              {labels.profile}
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
