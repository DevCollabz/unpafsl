import { getTranslations } from "next-intl/server";

/** Shown by admin pages when the user lacks the needed permission. */
export async function Forbidden() {
  const t = await getTranslations("admin");
  return <p className="text-slate-600">{t("forbidden")}</p>;
}
