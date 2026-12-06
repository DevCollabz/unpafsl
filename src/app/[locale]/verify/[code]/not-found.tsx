"use client";

import { SearchX } from "lucide-react";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";

/** Shown when an ID is not in the register (e.g. a forged or mistyped card). */
export default function UnknownAppointment() {
  const t = useTranslations("verify");
  const params = useParams<{ code?: string }>();
  const id = decodeURIComponent(params.code ?? "").slice(0, 40).replace(/-/g, "/");
  return (
    <section className="container-page py-20">
      <div className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <SearchX aria-hidden className="mx-auto size-10 text-red-700" />
        <h1 className="mt-4 text-3xl text-red-950">{t("notFoundTitle")}</h1>
        <p className="mt-3 text-red-900">{t("notFoundBody", { id: id || "—" })}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/verify">{t("title")}</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            {t("report")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
