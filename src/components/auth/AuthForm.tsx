"use client";

import { CheckCircle2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { Link, useRouter } from "@/i18n/navigation";
import { localizedPath, type Locale } from "@/i18n/routing";
import { authClient } from "@/lib/auth/client";

export type AuthMode = "signIn" | "signUp" | "forgot" | "reset";

interface Props {
  mode: AuthMode;
  google: boolean;
  emailPassword: boolean;
  minPassword: number;
  next: string;
  token?: string;
  notice?: "verified" | "resetDone" | "resetInvalid";
}

type ErrorKey = "invalid" | "exists" | "weak" | "unverified" | "rate" | "unknown";

/** Maps Better Auth error codes to translated messages. */
function errorKey(error: { code?: string; status?: number } | null | undefined): ErrorKey {
  if (!error) return "unknown";
  if (error.status === 429) return "rate";
  switch (error.code) {
    case "INVALID_EMAIL_OR_PASSWORD":
    case "INVALID_EMAIL":
    case "INVALID_PASSWORD":
      return "invalid";
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
      return "exists";
    case "PASSWORD_TOO_SHORT":
      return "weak";
    case "EMAIL_NOT_VERIFIED":
      return "unverified";
    default:
      return "unknown";
  }
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-5">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z" />
    </svg>
  );
}

export function AuthForm({ mode, google, emailPassword, minPassword, next, token, notice }: Props) {
  const t = useTranslations("auth");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<ErrorKey | null>(null);
  const [done, setDone] = useState<string | null>(null);

  const callbackURL = localizedPath(locale, next);

  async function run(fn: () => Promise<{ error?: { code?: string; status?: number } | null } | undefined>) {
    setBusy(true);
    setError(null);
    try {
      const res = await fn();
      if (res?.error) {
        setError(errorKey(res.error));
        return false;
      }
      return true;
    } catch {
      setError("unknown");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? "").trim();
    const password = String(f.get("password") ?? "");

    if (mode === "signIn") {
      if (await run(() => authClient.signIn.email({ email, password, callbackURL }))) {
        router.replace(next);
        router.refresh();
      }
    } else if (mode === "signUp") {
      const name = String(f.get("name") ?? "").trim();
      if (await run(() => authClient.signUp.email({ name, email, password, callbackURL }))) setDone(t("checkEmail", { email }));
    } else if (mode === "forgot") {
      // Always show the same message, whether or not the account exists.
      await run(() => authClient.requestPasswordReset({ email, redirectTo: localizedPath(locale, "/reset-password") }));
      setError(null);
      setDone(t("resetSent"));
    } else if (mode === "reset" && token) {
      if (await run(() => authClient.resetPassword({ newPassword: password, token }))) {
        router.replace("/sign-in?notice=resetDone");
      }
    }
  }

  const googleButton = google && (mode === "signIn" || mode === "signUp") && (
    <button
      type="button"
      disabled={busy}
      onClick={() => run(() => authClient.signIn.social({ provider: "google", callbackURL }))}
      className="flex h-12 w-full items-center justify-center gap-3 rounded-lg border border-slate-300 bg-white font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:opacity-60"
    >
      <GoogleIcon />
      {t("google")}
    </button>
  );

  if (done) {
    return (
      <div role="status" className="flex gap-3 rounded-xl bg-emerald-50 p-5 text-emerald-900">
        <CheckCircle2 aria-hidden className="size-6 shrink-0" />
        <p>{done}</p>
      </div>
    );
  }

  const showEmail = emailPassword || mode === "reset";
  const noticeText = notice === "verified" ? t("verified") : notice === "resetDone" ? t("resetDone") : notice === "resetInvalid" ? t("resetInvalid") : null;

  return (
    <div className="space-y-5">
      {noticeText && (
        <p role="status" className={`rounded-lg p-3 text-sm ${notice === "resetInvalid" ? "bg-amber-50 text-amber-900" : "bg-emerald-50 text-emerald-900"}`}>
          {noticeText}
        </p>
      )}
      {googleButton}
      {googleButton && showEmail && (
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          {t("or")}
          <span className="h-px flex-1 bg-slate-200" />
        </div>
      )}
      {!google && !emailPassword && mode !== "reset" && <p className="rounded-lg bg-slate-50 p-4 text-center text-slate-600">{t("nothingEnabled")}</p>}
      {!showEmail && google && mode !== "forgot" && <p className="text-center text-sm text-slate-500">{t("emailDisabled")}</p>}
      {!showEmail && mode === "forgot" && <p className="rounded-lg bg-slate-50 p-4 text-center text-slate-600">{t("emailDisabled")}</p>}

      {showEmail && (
        <form onSubmit={onSubmit} className="space-y-4" noValidate={false}>
          {mode === "signUp" && (
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-800">
                {t("name")}
              </label>
              <input id="name" name="name" required maxLength={120} autoComplete="name" className="input h-11" />
            </div>
          )}
          {mode !== "reset" && (
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-800">
                {t("email")}
              </label>
              <input id="email" name="email" type="email" required autoComplete="email" dir="ltr" className="input h-11" />
            </div>
          )}
          {mode !== "forgot" && (
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium text-slate-800">
                  {mode === "reset" ? t("newPassword") : t("password")}
                </label>
                {mode === "signIn" && (
                  <Link href="/forgot-password" className="text-sm font-semibold text-un-700 hover:underline">
                    {t("forgot")}
                  </Link>
                )}
              </div>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={mode === "signIn" ? undefined : minPassword}
                maxLength={128}
                autoComplete={mode === "signIn" ? "current-password" : "new-password"}
                aria-describedby={mode === "signIn" ? undefined : "password-hint"}
                className="input h-11"
              />
              {mode !== "signIn" && (
                <p id="password-hint" className="mt-1.5 text-xs text-slate-500">
                  {t("passwordHint", { min: minPassword })}
                </p>
              )}
            </div>
          )}
          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
              {t(`errors.${error}`)}
            </p>
          )}
          <button type="submit" disabled={busy} className={buttonClass("primary", "lg", "w-full")}>
            {busy
              ? t("working")
              : mode === "signIn"
                ? t("signIn")
                : mode === "signUp"
                  ? t("signUp")
                  : mode === "forgot"
                    ? t("sendReset")
                    : t("savePassword")}
          </button>
        </form>
      )}
      {!showEmail && error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          {t(`errors.${error}`)}
        </p>
      )}

      {(mode === "signIn" || mode === "signUp") && (
        <p className="text-center text-sm text-slate-600">
          {t.rich(mode === "signIn" ? "noAccount" : "haveAccount", {
            link: (c) => (
              <Link href={{ pathname: mode === "signIn" ? "/sign-up" : "/sign-in", query: next !== "/account" ? { next } : {} }} className="font-semibold text-un-700 hover:underline">
                {c}
              </Link>
            ),
          })}
        </p>
      )}
    </div>
  );
}
