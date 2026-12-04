import { Inbox, LayoutDashboard, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link, redirect } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { can } from "@/lib/auth/roles";
import { getCurrentUser } from "@/lib/auth/server";
import { formIds } from "@/lib/forms/definitions";

export const metadata = { robots: { index: false, follow: false } };

/** Every admin page is gated here (the proxy redirect is only a UX shortcut). */
export default async function AdminLayout({ children, params }: LayoutProps<"/[locale]/admin">) {
  const { locale } = await params;
  const user = await getCurrentUser();
  if (!user) return redirect({ href: "/sign-in?next=/admin", locale: locale as Locale });
  const t = await getTranslations("admin");
  const tr = await getTranslations("roles");

  if (!can(user.role, "admin.access")) {
    return (
      <section className="container-page py-20">
        <h1 className="text-3xl">{t("title")}</h1>
        <p className="mt-4 text-slate-600">{t("forbidden")}</p>
      </section>
    );
  }

  const link = "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-un-50 hover:text-un-800";
  return (
    <div className="bg-slate-50">
      <div className="container-page grid gap-8 py-10 lg:grid-cols-[230px_1fr]">
        <aside>
          <p className="px-3 text-xs font-bold uppercase tracking-[0.14em] text-un-600">{t("title")}</p>
          <p className="mt-1 truncate px-3 text-sm text-slate-500">{t("signedInAs", { name: user.name, role: tr(user.role) })}</p>
          <nav aria-label={t("title")} className="mt-5 space-y-1">
            <Link href="/admin" className={link}>
              <LayoutDashboard aria-hidden className="size-4" />
              {t("overview")}
            </Link>
            {formIds.map((id) => (
              <Link key={id} href={`/admin/${id}`} className={link}>
                <Inbox aria-hidden className="size-4" />
                {t(`formNames.${id}`)}
              </Link>
            ))}
            {can(user.role, "users.read") && (
              <Link href="/admin/users" className={link}>
                <Users aria-hidden className="size-4" />
                {t("users")}
              </Link>
            )}
          </nav>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
