/**
 * Roles and permissions. To add a capability, add a permission here and check
 * it with `can()`; pages, server actions and API routes all use this table.
 */
export const roles = ["member", "viewer", "editor", "admin"] as const;
export type Role = (typeof roles)[number];

const permissions = {
  /** See the admin area at all. */
  "admin.access": ["viewer", "editor", "admin"],
  "submissions.read": ["viewer", "editor", "admin"],
  "submissions.update": ["editor", "admin"],
  "submissions.delete": ["admin"],
  "users.read": ["admin"],
  "users.manage": ["admin"],
} as const satisfies Record<string, readonly Role[]>;

export type Permission = keyof typeof permissions;

export function asRole(value: unknown): Role {
  return roles.includes(value as Role) ? (value as Role) : "member";
}

export function can(role: unknown, permission: Permission): boolean {
  return (permissions[permission] as readonly Role[]).includes(asRole(role));
}
