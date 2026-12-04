import { desc } from "drizzle-orm";
import { getFormatter, getTranslations } from "next-intl/server";
import { asRole, can } from "@/lib/auth/roles";
import { requirePermission } from "@/lib/auth/server";
import { getDb } from "@/lib/db/client";
import { user as userTable } from "@/lib/db/schema";
import { pageMetadata } from "@/lib/seo";
import { Forbidden } from "../Forbidden";
import { RoleSelect } from "./RoleSelect";

export const generateMetadata = () => pageMetadata("/admin/users", "admin", { index: false });

export default async function UsersPage() {
  const me = await requirePermission("users.read");
  if (!me) return <Forbidden />;
  const t = await getTranslations("admin");
  const format = await getFormatter();
  const db = getDb();
  const users = db
    ? await db
        .select({ id: userTable.id, name: userTable.name, email: userTable.email, role: userTable.role, createdAt: userTable.createdAt })
        .from(userTable)
        .orderBy(desc(userTable.createdAt))
        .limit(200)
    : [];

  return (
    <div>
      <h1 className="text-3xl">{t("users")}</h1>
      {!db && <p className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-900">{t("dbMissing")}</p>}
      {users.length > 0 && (
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                {(["name", "email", "joined", "role"] as const).map((c) => (
                  <th key={c} scope="col" className="px-4 py-3 font-semibold">
                    {t(`columns.${c}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-4 py-3 font-medium text-slate-900">{u.name}</td>
                  <td className="px-4 py-3 text-slate-600">{u.email}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-500">{format.dateTime(u.createdAt, { dateStyle: "medium" })}</td>
                  <td className="px-4 py-3">
                    <RoleSelect userId={u.id} role={asRole(u.role)} disabled={u.id === me.id || !can(me.role, "users.manage")} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
