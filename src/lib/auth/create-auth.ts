import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { and, eq } from "drizzle-orm";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { account, authSchema, user as userTable } from "@/lib/db/schema";
import { linkEmail, type Mailer } from "@/lib/mail";

export const MIN_PASSWORD_LENGTH = 10;

// Any Drizzle Postgres database (postgres-js in production, PGlite in tests).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyPgDatabase = PgDatabase<PgQueryResultHKT, any>;

export interface AuthConfig {
  db: AnyPgDatabase;
  secret: string;
  baseURL: string;
  google?: { clientId: string; clientSecret: string };
  /** Enables email + password sign-in (verification emails are mandatory). */
  mailer?: Mailer;
  /** Emails promoted to admin once the address is verified. */
  adminEmails?: readonly string[];
  trustedOrigins?: string[];
}

/**
 * Builds the Better Auth instance. Kept free of env access so tests can create
 * an instance against an in-memory database.
 */
export function createAuth(config: AuthConfig) {
  const { db, mailer, google } = config;
  const admins = new Set((config.adminEmails ?? []).map((e) => e.toLowerCase()));
  const isAdminEmail = (email: string) => admins.has(email.toLowerCase());

  return betterAuth({
    appName: "UNPAF Sri Lanka",
    baseURL: config.baseURL,
    secret: config.secret,
    trustedOrigins: config.trustedOrigins,
    database: drizzleAdapter(db, { provider: "pg", schema: authSchema }),
    user: {
      additionalFields: {
        // Server-owned: never accepted from sign-up input or the Google profile.
        role: { type: "string", required: false, defaultValue: "member", input: false },
      },
    },
    emailAndPassword: {
      enabled: Boolean(mailer),
      requireEmailVerification: true,
      minPasswordLength: MIN_PASSWORD_LENGTH,
      maxPasswordLength: 128,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: mailer
        ? async ({ user, url }) =>
            mailer.send(
              linkEmail({
                to: user.email,
                subject: "Reset your UNPAF Sri Lanka password",
                intro: "We received a request to reset your password. If this wasn't you, ignore this email.",
                action: "Choose a new password",
                url,
              }),
            )
        : undefined,
    },
    emailVerification: mailer
      ? {
          sendOnSignUp: true,
          sendOnSignIn: true,
          autoSignInAfterVerification: true,
          sendVerificationEmail: async ({ user, url }) =>
            mailer.send(
              linkEmail({
                to: user.email,
                subject: "Verify your UNPAF Sri Lanka account",
                intro: "Please confirm your email address to activate your UNPAF Sri Lanka account.",
                action: "Verify email",
                url,
              }),
            ),
          afterEmailVerification: async (verified) => {
            if (isAdminEmail(verified.email)) {
              await db.update(userTable).set({ role: "admin" }).where(eq(userTable.id, verified.id));
            }
          },
        }
      : undefined,
    socialProviders: google
      ? { google: { clientId: google.clientId, clientSecret: google.clientSecret, prompt: "select_account" } }
      : undefined,
    account: {
      accountLinking: { enabled: true, trustedProviders: ["google"] },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 7,
      updateAge: 60 * 60 * 24,
    },
    rateLimit: {
      enabled: true,
      window: 60,
      max: 100,
      customRules: {
        "/sign-in/email": { window: 60, max: 5 },
        "/sign-up/email": { window: 60, max: 3 },
        "/request-password-reset": { window: 60, max: 3 },
      },
    },
    databaseHooks: {
      user: {
        create: {
          // Bootstrap admins: only for addresses already verified (e.g. Google).
          before: async (data) => ({
            data: { ...data, role: data.emailVerified && isAdminEmail(data.email) ? "admin" : "member" },
          }),
        },
      },
      account: {
        create: {
          // Pre-hijack defence: when Google is linked to an account whose email was
          // never verified, drop any password someone else may have set on it.
          before: async (data) => {
            if (data.providerId !== "credential") {
              const [owner] = await db
                .select({ emailVerified: userTable.emailVerified })
                .from(userTable)
                .where(eq(userTable.id, data.userId));
              if (owner && !owner.emailVerified) {
                await db.delete(account).where(and(eq(account.userId, data.userId), eq(account.providerId, "credential")));
              }
            }
            return { data };
          },
        },
      },
    },
    // Must be last: lets server actions set auth cookies.
    plugins: [nextCookies()],
  });
}

export type Auth = ReturnType<typeof createAuth>;
