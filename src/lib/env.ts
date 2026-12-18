import "server-only";

/**
 * Server configuration. Only two things are configurable:
 * the public site address, and the email account that delivers form submissions.
 */

const read = (name: string) => {
  const v = process.env[name]?.trim();
  return v ? v : undefined;
};

/** "www.unpafsl.lk" or "https://www.unpafsl.lk/" -> "https://www.unpafsl.lk". */
export function normalizeSiteUrl(value: string): string {
  const v = value.trim().replace(/\/+$/, "");
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
}

function siteUrl(): string {
  const explicit = read("NEXT_PUBLIC_SITE_URL");
  if (explicit) return normalizeSiteUrl(explicit);
  const vercel = read("VERCEL_PROJECT_PRODUCTION_URL") ?? read("VERCEL_URL");
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const env = {
  siteUrl: siteUrl(),
  email: {
    resendApiKey: read("RESEND_API_KEY"),
    /** Sender, e.g. "UNPAF Sri Lanka <forms@unpafsl.lk>" (must be a verified Resend domain). */
    from: read("EMAIL_FROM"),
    /** Inbox that receives Join, Partner and Contact submissions. */
    formsTo: read("FORMS_TO"),
  },
} as const;

/** Forms are delivered by email; without these settings the forms explain that and show the email address. */
export const formsEnabled = Boolean(env.email.resendApiKey && env.email.from && env.email.formsTo);
