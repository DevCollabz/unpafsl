"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export interface GridPhoto {
  id: string;
  src: string;
  alt: string;
}

/** Responsive photo grid with an accessible lightbox (Esc, arrow keys, swipe, focus return). */
export function PhotoGrid({ photos }: { photos: GridPhoto[] }) {
  const t = useTranslations("gallery");
  const c = useTranslations("common");
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  const show = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + photos.length) % photos.length)), [photos.length]);
  const close = useCallback(() => {
    setOpen(null);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") show(1);
      if (e.key === "ArrowLeft") show(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, show]);

  const current = open !== null ? photos[open] : null;
  const lbBtn = "flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25";

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3 lg:grid-cols-4">
        {photos.map((p, i) => (
          <li key={p.id}>
            <button
              type="button"
              aria-label={t("open", { alt: p.alt })}
              onClick={(e) => {
                lastFocus.current = e.currentTarget;
                setOpen(i);
              }}
              className="group relative block aspect-square w-full overflow-hidden rounded-lg bg-slate-100"
            >
              <Image
                src={p.src}
                alt=""
                fill
                loading={i < 8 ? "eager" : "lazy"}
                sizes="(min-width:1024px) 280px, (min-width:640px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-50 flex flex-col bg-un-950/95"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) show(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between p-4 text-sm text-un-100">
            <span>{t("counter", { current: (open ?? 0) + 1, total: photos.length })}</span>
            <button ref={closeRef} type="button" className={lbBtn} onClick={close} aria-label={c("close")}>
              <X aria-hidden />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 pb-6">
            <button type="button" className={`${lbBtn} absolute left-3 z-10 md:left-6`} onClick={() => show(-1)} aria-label={c("previous")}>
              <ChevronLeft aria-hidden />
            </button>
            <div className="relative h-full w-full max-w-5xl">
              <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <button type="button" className={`${lbBtn} absolute right-3 z-10 md:right-6`} onClick={() => show(1)} aria-label={c("next")}>
              <ChevronRight aria-hidden />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
