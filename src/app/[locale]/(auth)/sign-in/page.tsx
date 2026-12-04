import { getTranslations } from "next-intl/server";
import { AuthForm } from "@/components/auth/AuthForm";
import { AuthShell } from "@/components/auth/AuthShell";
import { safeNext } from "@/lib/auth/safe-next";
import { redirect } from "@/i18n/navigation";
import { type Locale } from "@/i18n/routing";
import { getCurrentUser } from "@/lib/auth/server";
import { MIN_PASSWORD_LENGTH } from "@/lib/auth/create-auth";
import { features } from "@/lib/env";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/sign-in", "signIn", { index: false });

export default async function SignInPage({ params, searchParams }: PageProps<"/[locale]/sign-in">) {
  const { locale } = await params;
  const sp = await searchParams;
  const next = safeNext(sp.next);
  if (await getCurrentUser()) redirect({ href: next, locale: locale as Locale });
  const t = await getTranslations("auth");
  const c = await getTranslations("common");
  const notice = sp.notice === "resetDone" || sp.notice === "verified" ? sp.notice : undefined;

  return (
    <AuthShell title={t("signInTitle")} intro={t("signInIntro")} emblemAlt={c("emblemAlt")}>
      {features.auth ? (
        <AuthForm mode="signIn" google={features.google} emailPassword={features.emailPassword} minPassword={MIN_PASSWORD_LENGTH} next={next} notice={notice} />
      ) : (
        <p className="rounded-lg bg-slate-50 p-4 text-center text-slate-600">{t("notConfigured")}</p>
      )}
    </AuthShell>
  );
}
