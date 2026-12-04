import { getTranslations } from "next-intl/server";
import { AuthForm } from "@/components/auth/AuthForm";
import { AuthShell } from "@/components/auth/AuthShell";
import { ButtonLink } from "@/components/ui/Button";
import { MIN_PASSWORD_LENGTH } from "@/lib/auth/create-auth";
import { features } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/reset-password", "resetPassword", { index: false });

/** Landing page for the emailed reset link (?token=... or ?error=INVALID_TOKEN). */
export default async function ResetPasswordPage({ searchParams }: PageProps<"/[locale]/reset-password">) {
  const sp = await searchParams;
  const token = typeof sp.token === "string" && /^[\w-]{10,200}$/.test(sp.token) ? sp.token : undefined;
  const t = await getTranslations("auth");
  const c = await getTranslations("common");

  return (
    <AuthShell title={t("resetTitle")} emblemAlt={c("emblemAlt")}>
      {!features.auth ? (
        <p className="rounded-lg bg-slate-50 p-4 text-center text-slate-600">{t("notConfigured")}</p>
      ) : token && !sp.error ? (
        <AuthForm mode="reset" google={false} emailPassword={features.emailPassword} minPassword={MIN_PASSWORD_LENGTH} next="/account" token={token} />
      ) : (
        <div className="space-y-5 text-center">
          <p className="rounded-lg bg-amber-50 p-4 text-amber-900">{t("resetInvalid")}</p>
          <ButtonLink href="/forgot-password" variant="secondary">
            {t("sendReset")}
          </ButtonLink>
        </div>
      )}
    </AuthShell>
  );
}
