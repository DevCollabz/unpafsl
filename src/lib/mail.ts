import "server-only";
import { env } from "@/lib/env";

export interface MailMessage {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}

/** Sends through Resend's REST API (no SDK). Swap this function to use another provider. */
export async function sendMail({ to, replyTo, subject, text, html }: MailMessage): Promise<void> {
  const { resendApiKey, from } = env.email;
  if (!resendApiKey || !from) throw new Error("Email is not configured");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${resendApiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: replyTo, subject, text, html }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Email send failed with status ${res.status}`);
}

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
