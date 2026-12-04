/** Only allow same-site relative paths as the post-login destination (prevents open redirects). */
export function safeNext(value: unknown, fallback = "/account"): string {
  const v = Array.isArray(value) ? value[0] : value;
  return typeof v === "string" && v.startsWith("/") && !v.startsWith("//") && !v.startsWith("/\\") ? v : fallback;
}
