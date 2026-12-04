import "server-only";
import { env } from "@/lib/env";

export interface MailMessage {
  to: string;
  subject: string;
  text: string;
  html: string;
}

export interface Mailer {
  send(message: MailMessage): Promise<void>;
}

/** Sends through Resend's REST API (no SDK dependency). Swap this file to use another provider. */
export function createResendMailer(apiKey: string, from: string): Mailer {
  return {
    async send({ to, subject, text, html }) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [to], subject, text, html }),
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`Email send failed with status ${res.status}`);
    },
  };
}

export function getMailer(): Mailer | null {
  const { resendApiKey, from } = env.email;
  return resendApiKey && from ? createResendMailer(resendApiKey, from) : null;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Plain transactional email with one call-to-action link. */
export function linkEmail(opts: { to: string; subject: string; intro: string; action: string; url: string }): MailMessage {
  const { to, subject, intro, action, url } = opts;
  return {
    to,
    subject,
    text: `${intro}\n\n${action}: ${url}\n\nUNPAF Sri Lanka`,
    html: `<p>${escapeHtml(intro)}</p><p><a href="${escapeHtml(url)}">${escapeHtml(action)}</a></p><p>UNPAF Sri Lanka</p>`,
  };
}
