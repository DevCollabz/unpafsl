"use client";

import { ChevronDown, Menu, Search, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { Emblem } from "@/components/ui/Emblem";
import { aboutMenu, mainNav } from "@/data/site";
import { Link, usePathname } from "@/i18n/navigation";
import { localizedPath, type Locale } from "@/i18n/routing";
import { AccountLink } from "./AccountLink";
import { LanguageSwitcher } from "./LanguageSwitcher";

function SearchForm({ id, className = "" }: { id: string; className?: string }) {
  const t = useTranslations("header");
  const locale = useLocale() as Locale;
  return (
    <form action={localizedPath(locale, "/search")} role="search" className={`relative ${className}`}>
      <label htmlFor={id} className="sr-only">
        {t("searchLabel")}
      </label>
      <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
      <input id={id} name="q" type="search" maxLength={100} placeholder={t("searchPlaceholder")} className="input h-10 pl-9" />
    </form>
  );
}

/**
 * Locales whose menu labels are too long for one row beside the logo get the
 * desktop menu on its own row (checked at 1280-1536px wide).
 */
const STACKED_NAV: readonly Locale[] = ["ta"];

export function Header({ authEnabled }: { authEnabled: boolean }) {
  const locale = useLocale() as Locale;
  const stacked = STACKED_NAV.includes(locale);
  const t = useTranslations("header");
  const tn = useTranslations("nav");
  const tc = useTranslations("common");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the mobile menu on navigation and lock page scroll while it is open.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const desktopNav = (
    <nav aria-label="Primary" className={stacked ? "" : "hidden xl:block"}>
      <ul className={`flex items-center gap-0.5 ${stacked ? "-mx-2.5" : ""}`}>
        {mainNav.map((item) => {
          const hasMenu = item.key === "about";
          return (
            // The About submenu opens on hover and on keyboard focus (focus-within), with no script.
            <li key={item.href} className={hasMenu ? "group/menu relative" : undefined}>
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                aria-haspopup={hasMenu ? "true" : undefined}
                className={`relative flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium transition-colors hover:bg-un-50 hover:text-un-800 2xl:px-3 2xl:text-[0.9375rem] ${
                  isActive(item.href)
                    ? `text-un-700 after:absolute after:inset-x-2.5 after:h-[3px] after:rounded-full after:bg-un-500 ${stacked ? "after:-bottom-[7px]" : "after:-bottom-[18px]"}`
                    : "text-slate-700"
                }`}
              >
                {tn(item.key)}
                {hasMenu && <ChevronDown aria-hidden className="size-3.5 transition-transform group-hover/menu:rotate-180 group-focus-within/menu:rotate-180" />}
              </Link>
              {hasMenu && (
                <div className="invisible absolute left-0 top-full z-50 pt-3 opacity-0 transition-opacity group-focus-within/menu:visible group-focus-within/menu:opacity-100 group-hover/menu:visible group-hover/menu:opacity-100">
                  <ul aria-label={tn("aboutMenu")} className="w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/70">
                    {aboutMenu.map((sub) => (
                      <li key={sub.href}>
                        <Link
                          href={sub.href}
                          aria-current={pathname === sub.href ? "page" : undefined}
                          className={`block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-un-50 hover:text-un-800 ${pathname === sub.href ? "bg-un-50 text-un-700" : "text-slate-700"}`}
                        >
                          {tn(sub.key)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );

  return (
    <header className={`sticky top-0 z-40 bg-white transition-shadow ${scrolled ? "shadow-[0_1px_0_0_rgb(226_232_240),0_8px_24px_-12px_rgba(15,23,42,0.18)]" : "shadow-[0_1px_0_0_rgb(226_232_240)]"}`}>
      {/* Utility bar */}
      <div className="hidden bg-un-900 text-un-50 md:block">
        <div className="container-page flex h-9 items-center justify-between text-[0.8125rem]">
          <p className="truncate">{t("orgFull")} · {t("country")}</p>
          <div className="flex items-center gap-5">
            <LanguageSwitcher tone="dark" />
            <AccountLink authEnabled={authEnabled} tone="dark" />
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={t("homeLink")}>
          <Emblem alt={tc("emblemAlt")} priority className="size-11" />
          <span className="leading-tight">
            <span className="block text-[1.0625rem] font-bold text-un-950">{t("orgName")}</span>
            {/* Hidden where the full nav needs the room; the utility bar repeats it. */}
            <span className={`hidden text-xs text-slate-500 sm:block ${stacked ? "" : "xl:hidden"}`}>{t("orgFull")}</span>
          </span>
        </Link>

        {!stacked && desktopNav}

        <div className="flex items-center gap-2">
          <Link href="/search" aria-label={t("searchLabel")} className="hidden size-10 items-center justify-center rounded-lg text-slate-600 hover:bg-un-50 hover:text-un-800 xl:flex">
            <Search aria-hidden className="size-5" />
          </Link>
          <Link href="/get-involved" className={buttonClass("primary", "md", "whitespace-nowrap max-sm:hidden")}>
            {t("getInvolved")}
          </Link>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-lg text-un-900 hover:bg-un-50 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? t("closeMenu") : t("menu")}</span>
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>

      {/* Menu row for long-label locales */}
      {stacked && (
        <div className="hidden border-t border-slate-100 xl:block">
          <div className="container-page py-1.5">{desktopNav}</div>
        </div>
      )}

      {/* Mobile menu */}
      {open && (
        <div id="mobile-nav" className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto border-t border-slate-200 bg-white md:top-[108px] xl:hidden">
          <div className="container-page py-5">
            <SearchForm id="mobile-search" />
            <nav aria-label="Mobile" className="mt-4">
              <ul className="divide-y divide-slate-100">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`block py-3.5 text-lg font-medium ${isActive(item.href) ? "text-un-700" : "text-slate-800"}`}
                    >
                      {tn(item.key)}
                    </Link>
                    {item.key === "about" && (
                      <ul className="mb-3 ml-4 space-y-1 border-l border-slate-200 pl-4">
                        {aboutMenu.slice(1).map((sub) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              aria-current={pathname === sub.href ? "page" : undefined}
                              className={`block py-1.5 font-medium ${pathname === sub.href ? "text-un-700" : "text-slate-600"}`}
                            >
                              {tn(sub.key)}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <Link href="/get-involved" className={buttonClass("primary", "lg", "mt-6 w-full")}>
              {t("getInvolved")}
            </Link>
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
              <LanguageSwitcher />
              <AccountLink authEnabled={authEnabled} />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
