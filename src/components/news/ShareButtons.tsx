"use client";

import { Check, Link2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

/** Share links that need no third-party scripts: WhatsApp, Facebook, X, LinkedIn and copy-link. */
export function ShareButtons({ url, title }: { url: string; title: string }) {
  const t = useTranslations("news");
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const text = encodeURIComponent(title);
  const targets = [
    { name: "WhatsApp", href: `https://wa.me/?text=${text}%20${u}` },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { name: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${text}` },
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
  ];
  const pill = "inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-sm font-semibold text-slate-700 transition-colors hover:border-un-300 hover:bg-un-50";

  return (
    <div>
      <p className="mb-3 text-sm font-semibold text-un-950">{t("share")}</p>
      <div className="flex flex-wrap gap-2">
        {targets.map((s) => (
          <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className={pill}>
            {s.name}
          </a>
        ))}
        <button
          type="button"
          className={pill}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(url);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            } catch {
              /* clipboard blocked: nothing to do */
            }
          }}
        >
          {copied ? <Check aria-hidden className="size-4 text-emerald-600" /> : <Link2 aria-hidden className="size-4" />}
          <span aria-live="polite">{copied ? t("copied") : t("copyLink")}</span>
        </button>
      </div>
    </div>
  );
}
