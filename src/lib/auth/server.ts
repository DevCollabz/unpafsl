import "server-only";
import { headers } from "next/headers";
import { cache } from "react";
import { getDb } from "@/lib/db/client";
import { env, features } from "@/lib/env";
import { getMailer } from "@/lib/mail";
import { createAuth, type Auth } from "./create-auth";
import { asRole, can, type Permission, type Role } from "./roles";

const globalForAuth = globalThis as unknown as { __unpafAuth?: Auth };

/** The Better Auth instance, or null while DATABASE_URL / BETTER_AUTH_SECRET are missing. */
export function getAuth(): Auth | null {
  if (!features.auth) return null;
  if (!globalForAuth.__unpafAuth) {
    const db = getDb()!;
    const { clientId, clientSecret } = env.google;
    globalForAuth.__unpafAuth = createAuth({
      db,
      secret: env.authSecret!,
      baseURL: env.siteUrl,
      google: clientId && clientSecret ? { clientId, clientSecret } : undefined,
      mailer: getMailer() ?? undefined,
      adminEmails: env.adminEmails,
    });
  }
  return globalForAuth.__unpafAuth;
}

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: Role;
}

/**
 * The signed-in user for this request (validated against the database).
 * Cached per request, so calling it from several components is cheap.
 */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  // Read headers first so every caller renders per request, even when auth is
  // not configured (otherwise the page would be prerendered at build time).
  const requestHeaders = await headers();
  const auth = getAuth();
  if (!auth) return null;
  try {
    const session = await auth.api.getSession({ headers: requestHeaders });
    if (!session) return null;
    const u = session.user as typeof session.user & { role?: unknown };
    return { id: u.id, name: u.name, email: u.email, image: u.image ?? null, role: asRole(u.role) };
  } catch (error) {
    console.error("Session lookup failed", error);
    return null;
  }
});

/** Throws-free permission check for server actions and route handlers. */
export async function requirePermission(permission: Permission): Promise<CurrentUser | null> {
  const user = await getCurrentUser();
  return user && can(user.role, permission) ? user : null;
}
