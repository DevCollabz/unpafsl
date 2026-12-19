"use client";

import { Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { localeInfo, routing, type Locale } from "@/i18n/routing";

/** Language switcher: keeps the same page (and query string) in the new language. */
export function LanguageSwitcher({ tone = "light" }: { tone?: "light" | "dark" }) {
  const t = useTranslations("header");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function change(next: Locale) {
    const search = typeof window === "undefined" ? "" : window.location.search;
    startTransition(() => router.replace(`${pathname}${search}`, { locale: next }));
  }

  const dark = tone === "dark";
  return (
    <div role="group" aria-label={t("language")} className={`flex items-center ${dark ? "gap-1.5" : "gap-2"}`}>
      <Globe aria-hidden className={`size-4 ${dark ? "text-un-300" : "text-un-700"}`} />
      {routing.locales.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            lang={l}
            disabled={pending}
            aria-pressed={active}
            onClick={() => !active && change(l)}
            className={`rounded ${dark ? "px-1.5 py-0.5 text-[0.8125rem]" : "min-h-11 min-w-11 px-3 text-base"} font-semibold transition-colors disabled:opacity-60 ${
              active
                ? dark
                  ? "bg-white/15 text-white"
                  : "bg-un-50 text-un-800"
                : dark
                  ? "text-un-100 hover:text-white"
                  : "text-slate-600 hover:text-un-800"
            }`}
          >
            {localeInfo[l].short}
          </button>
        );
      })}
    </div>
  );
}
