"use client";

import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";
import { roles, type Role } from "@/lib/auth/roles";
import { updateUserRole } from "../actions";

export function RoleSelect({ userId, role, disabled }: { userId: string; role: Role; disabled: boolean }) {
  const t = useTranslations("admin");
  const tr = useTranslations("roles");
  const [value, setValue] = useState(role);
  const [note, setNote] = useState("");
  const [pending, start] = useTransition();

  return (
    <div className="flex items-center gap-2">
      <label className="sr-only" htmlFor={`role-${userId}`}>
        {t("changeRole")}
      </label>
      <select
        id={`role-${userId}`}
        value={value}
        disabled={disabled || pending}
        title={disabled ? t("ownRole") : undefined}
        onChange={(e) => {
          const next = e.target.value as Role;
          const previous = value;
          setValue(next);
          start(async () => {
            const r = await updateUserRole(userId, next);
            if (r.ok) setNote(t("roleSaved"));
            else {
              setValue(previous);
              setNote(r.code === "ownRole" ? t("ownRole") : t("forbidden"));
            }
          });
        }}
        className="input h-9 w-40 py-1"
      >
        {roles.map((r) => (
          <option key={r} value={r}>
            {tr(r)}
          </option>
        ))}
      </select>
      <span role="status" className="text-xs text-slate-500">
        {note}
      </span>
    </div>
  );
}
