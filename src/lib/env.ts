import "server-only";

/**
 * Single source of truth for server configuration. Every optional integration
 * (database, Google, email, Cloudinary) is switched on by its env vars and
 * reported through `features`, so the site keeps working (and says so
 * honestly) when something is not configured yet.
 */

const read = (name: string) => {
  const v = process.env[name]?.trim();
  return v ? v : undefined;
};

function siteUrl(): string {
  const explicit = read("NEXT_PUBLIC_SITE_URL") ?? read("BETTER_AUTH_URL");
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = read("VERCEL_PROJECT_PRODUCTION_URL") ?? read("VERCEL_URL");
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

const secret = read("BETTER_AUTH_SECRET");

export const env = {
  siteUrl: siteUrl(),
  databaseUrl: read("DATABASE_URL"),
  authSecret: secret && secret.length >= 32 ? secret : undefined,
  google: {
    clientId: read("GOOGLE_CLIENT_ID"),
    clientSecret: read("GOOGLE_CLIENT_SECRET"),
  },
  email: {
    resendApiKey: read("RESEND_API_KEY"),
    from: read("EMAIL_FROM"),
  },
  cloudinary: {
    cloudName: read("CLOUDINARY_CLOUD_NAME"),
    apiKey: read("CLOUDINARY_API_KEY"),
    apiSecret: read("CLOUDINARY_API_SECRET"),
    folder: read("CLOUDINARY_FOLDER") ?? "unpaf",
  },
  /** Comma-separated emails that become administrators on first verified sign-in. */
  adminEmails: (read("ADMIN_EMAILS") ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean),
  isProduction: process.env.NODE_ENV === "production",
} as const;

export const features = {
  database: Boolean(env.databaseUrl),
  auth: Boolean(env.databaseUrl && env.authSecret),
  google: Boolean(env.databaseUrl && env.authSecret && env.google.clientId && env.google.clientSecret),
  /** Email + password sign-in needs an email sender, because addresses must be verified. */
  emailPassword: Boolean(env.databaseUrl && env.authSecret && env.email.resendApiKey && env.email.from),
  uploads: Boolean(env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret),
} as const;

/** Subset that is safe to send to the browser. */
export function publicFeatures() {
  return {
    auth: features.auth,
    google: features.google,
    emailPassword: features.emailPassword,
    uploads: features.uploads,
  };
}

export type PublicFeatures = ReturnType<typeof publicFeatures>;
