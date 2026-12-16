/**
 * Accepts the connection string in the forms the Neon console offers
 * (plain, quoted, `psql '...'`, or `DATABASE_URL=...`) and returns the bare
 * postgresql:// URL. Returns undefined when nothing is set.
 */
export function readDatabaseUrl(raw = process.env.DATABASE_URL): string | undefined {
  const value = raw?.trim();
  if (!value) return undefined;
  const match = value.match(/postgres(?:ql)?:\/\/[^\s'"]+/);
  if (!match) {
    throw new Error(
      "DATABASE_URL is set but does not contain a postgresql:// connection string. " +
        "Copy it from Neon → Connect (choose the plain connection string, not psql) and save it without quotes.",
    );
  }
  return match[0];
}
