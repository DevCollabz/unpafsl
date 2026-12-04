import { getTranslations } from "next-intl/server";
import { AuthForm } from "@/components/auth/AuthForm";
import { AuthShell } from "@/components/auth/AuthShell";
import { MIN_PASSWORD_LENGTH } from "@/lib/auth/create-auth";
import { features } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/forgot-password", "forgotPassword", { index: false });

export default async function ForgotPasswordPage() {
  const t = await getTranslations("auth");
  const c = await getTranslations("common");
  return (
    <AuthShell title={t("forgotTitle")} intro={t("forgotIntro")} emblemAlt={c("emblemAlt")}>
      {features.auth ? (
        <AuthForm mode="forgot" google={false} emailPassword={features.emailPassword} minPassword={MIN_PASSWORD_LENGTH} next="/account" />
      ) : (
        <p className="rounded-lg bg-slate-50 p-4 text-center text-slate-600">{t("notConfigured")}</p>
      )}
    </AuthShell>
  );
}
