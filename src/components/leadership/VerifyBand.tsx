import { ShieldCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { VerifyForm } from "./VerifyForm";

/** Dark band inviting visitors to verify an ID (end of the leadership pages). */
export async function VerifyBand({ id }: { id: string }) {
  const t = await getTranslations("leadership");
  return (
    <section className="bg-un-900 text-white">
      <div className="container-page grid grid-cols-1 gap-8 py-14 md:grid-cols-[1fr_1.1fr] md:items-center md:py-16">
        <div>
          <ShieldCheck aria-hidden className="size-8 text-un-300" />
          <h2 className="mt-4 text-3xl text-white">{t("verifyTitle")}</h2>
          <p className="mt-3 text-un-100">{t("verifyBody")}</p>
        </div>
        <VerifyForm id={id} tone="dark" />
      </div>
    </section>
  );
}
