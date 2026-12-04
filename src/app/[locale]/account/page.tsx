import { desc, eq } from "drizzle-orm";
import { getFormatter, getTranslations } from "next-intl/server";
import { SignOutButton } from "@/components/auth/SignOutButton";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { redirect } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { can } from "@/lib/auth/roles";
import { getCurrentUser } from "@/lib/auth/server";
import { getDb } from "@/lib/db/client";
import { submissions } from "@/lib/db/schema";
import { isFormId } from "@/lib/forms/definitions";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = () => pageMetadata("/account", "account", { index: false });

export default async function AccountPage({ params }: PageProps<"/[locale]/account">) {
  const { locale } = await params;
  const user = await getCurrentUser();
  if (!user) return redirect({ href: "/sign-in?next=/account", locale: locale as Locale });

  const t = await getTranslations("account");
  const ta = await getTranslations("admin");
  const tr = await getTranslations("roles");
  const format = await getFormatter();
  const db = getDb();
  const mine = db
    ? await db
        .select({ id: submissions.id, form: submissions.form, status: submissions.status, createdAt: submissions.createdAt })
        .from(submissions)
        .where(eq(submissions.userId, user.id))
        .orderBy(desc(submissions.createdAt))
        .limit(50)
    : [];

  return (
    <>
      <PageHeader title={t("title")} lead={t("signedInAs", { email: user.email })}>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Badge tone="white">{t("role", { role: tr(user.role) })}</Badge>
          {can(user.role, "admin.access") && (
            <ButtonLink href="/admin" variant="onDark" size="sm">
              {t("admin")}
            </ButtonLink>
          )}
          <SignOutButton />
        </div>
      </PageHeader>
      <Section narrow>
        <h2 className="text-2xl">{t("applications")}</h2>
        {mine.length ? (
          <ul className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200">
            {mine.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-semibold text-un-950">{isFormId(s.form) ? ta(`formNames.${s.form}`) : s.form}</p>
                  <p className="text-sm text-slate-500">{t("submittedOn", { date: format.dateTime(s.createdAt, { dateStyle: "medium" }) })}</p>
                </div>
                <Badge tone={s.status === "accepted" ? "green" : s.status === "rejected" ? "red" : "blue"}>
                  {ta(`status.${(["new", "reviewed", "accepted", "rejected"] as const).find((x) => x === s.status) ?? "new"}`)}
                </Badge>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-slate-600">{t("none")}</p>
        )}
      </Section>
    </>
  );
}
