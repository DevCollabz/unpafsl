import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/Button";

/** Localized 404 for unknown paths and for pages that call notFound(). */
export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <section className="container-page py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-un-600">404</p>
      <h1 className="mt-3 text-4xl text-un-950">{t("title")}</h1>
      <p className="mx-auto mt-4 max-w-xl text-slate-600">{t("body")}</p>
      <ButtonLink href="/" className="mt-8">
        {t("home")}
      </ButtonLink>
    </section>
  );
}
