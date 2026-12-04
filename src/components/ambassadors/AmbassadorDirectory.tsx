"use client";

import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { ambassadorTiers, type AmbassadorTier } from "@/types";
import { AmbassadorCard, type AmbassadorView } from "./AmbassadorCard";

type Filter = "all" | AmbassadorTier;

/** Filterable ambassador directory: group chips, country select and name search. */
export function AmbassadorDirectory({ people }: { people: AmbassadorView[] }) {
  const t = useTranslations("ambassadors");
  const [filter, setFilter] = useState<Filter>("all");
  const [country, setCountry] = useState("");
  const [query, setQuery] = useState("");

  const countries = useMemo(
    () => [...new Set(people.map((p) => p.country).filter((c): c is string => Boolean(c)))].sort((a, b) => a.localeCompare(b)),
    [people],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return people.filter(
      (p) =>
        (filter === "all" || p.tiers.includes(filter)) &&
        (!country || p.country === country) &&
        (!q || p.name.toLowerCase().includes(q)),
    );
  }, [people, filter, country, query]);

  const filtered = filter !== "all" || country || query;
  const chip = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${active ? "bg-un-700 text-white" : "bg-white text-slate-700 ring-1 ring-inset ring-slate-200 hover:bg-un-50"}`;

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label={t("filtersLabel")} className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {(["all", ...ambassadorTiers] as Filter[]).map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`shrink-0 ${chip(filter === f)}`}>
              {t(`filters.${f}`)}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative sm:w-64">
            <span className="sr-only">{t("search")}</span>
            <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("search")} className="input pl-9" />
          </label>
          <label className="sm:w-52">
            <span className="sr-only">{t("country")}</span>
            <select value={country} onChange={(e) => setCountry(e.target.value)} className="input">
              <option value="">{t("allCountries")}</option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
        <p role="status">{t("count", { count: visible.length })}</p>
        {filtered && (
          <button
            type="button"
            onClick={() => {
              setFilter("all");
              setCountry("");
              setQuery("");
            }}
            className="inline-flex items-center gap-1 font-semibold text-un-700 hover:underline"
          >
            <X aria-hidden className="size-4" />
            {t("clear")}
          </button>
        )}
      </div>

      {visible.length ? (
        <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {visible.map((p, i) => (
            <li key={p.slug} className="flex">
              <div className="w-full [&>article]:h-full">
                <AmbassadorCard a={p} priority={i < 4} />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">{t("empty")}</p>
      )}
    </div>
  );
}
