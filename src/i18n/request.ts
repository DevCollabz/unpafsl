import { getRequestConfig } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import en from "../../messages/en.json";
import { isLocale, routing, type Locale } from "./routing";

export const TIME_ZONE = "Asia/Colombo";

type Messages = typeof en;

const loaders: Record<Locale, () => Promise<Partial<Messages>>> = {
  en: async () => en,
  si: async () => (await import("../../messages/si.json")).default as Partial<Messages>,
  ta: async () => (await import("../../messages/ta.json")).default as Partial<Messages>,
};

/** Deep-merges a translation over English so a missing key shows English instead of breaking the page. */
function withFallback<T>(base: T, override: unknown): T {
  if (!override || typeof override !== "object" || Array.isArray(override)) return (override ?? base) as T;
  if (!base || typeof base !== "object" || Array.isArray(base)) return override as T;
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [k, v] of Object.entries(override as Record<string, unknown>)) {
    out[k] = withFallback((base as Record<string, unknown>)[k], v);
  }
  return out as T;
}

export async function loadMessages(locale: Locale): Promise<Messages> {
  return locale === "en" ? en : withFallback(en, await loaders[locale]());
}

/** Reads the [locale] root param. Route handlers and server actions don't support it, so callers there pass a locale explicitly. */
async function readRootLocale(): Promise<string | undefined> {
  try {
    return await rootLocale();
  } catch {
    return undefined;
  }
}

export default getRequestConfig(async (params) => {
  // `params.requestLocale` is a getter that reads request headers, which would
  // make every page dynamic. Only touch it when root params are unavailable.
  const requested = params.locale ?? (await readRootLocale()) ?? (await params.requestLocale);
  const locale: Locale = isLocale(requested) ? requested : routing.defaultLocale;
  return {
    locale,
    timeZone: TIME_ZONE,
    messages: await loadMessages(locale),
  };
});
