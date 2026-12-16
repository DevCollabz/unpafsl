import { describe, expect, it } from "vitest";
import { readDatabaseUrl } from "@/lib/database-url";

describe("readDatabaseUrl", () => {
  const url = "postgresql://u:p@ep-x-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require";
  it.each([url, `  ${url}  `, `"${url}"`, `psql '${url}'`, `DATABASE_URL="${url}"`])("accepts %s", (v) => {
    expect(readDatabaseUrl(v)).toBe(url);
  });
  it("returns undefined when unset and explains a bad value", () => {
    expect(readDatabaseUrl(" ")).toBeUndefined();
    expect(() => readDatabaseUrl("my-password")).toThrow(/postgresql:\/\//);
  });
});
