import { ScanSearch } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { buttonClass } from "@/components/ui/Button";
import { EXAMPLE_REG_NO } from "@/data/leadership";
import { localizedPath, type Locale } from "@/i18n/routing";

/** ID lookup. A plain GET form, so it works without JavaScript. */
export async function VerifyForm({ id = "verify-id", tone = "light", defaultValue }: { id?: string; tone?: "light" | "dark"; defaultValue?: string }) {
  const t = await getTranslations("verify");
  const locale = (await getLocale()) as Locale;
  return (
    <form action={localizedPath(locale, "/verify")} className="flex w-full max-w-xl flex-col gap-2 sm:flex-row">
      <label htmlFor={id} className="sr-only">
        {t("label")}
      </label>
      <div className="relative flex-1">
        <ScanSearch aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
        <input
          id={id}
          name="id"
          required
          maxLength={60}
          autoComplete="off"
          spellCheck={false}
          defaultValue={defaultValue}
          placeholder={EXAMPLE_REG_NO}
          className="input h-12 pl-9 font-mono uppercase placeholder:normal-case"
        />
      </div>
      <button className={buttonClass(tone === "dark" ? "onDark" : "primary", "lg")}>{t("submit")}</button>
    </form>
  );
}
