import { describe, expect, it, vi } from "vitest";
import { buildRecords, makeRegister, normalizeCode } from "@/data/leadership";
import { ambassadors, holders, members } from "@/data/officials";
import { rateLimited, submitForm } from "@/lib/forms/submit";

const headers = (origin?: string, ip = "1.2.3.4") => new Headers({ host: "unpaf.lk", "x-forwarded-for": ip, ...(origin ? { origin } : {}) });
const contact = { fullName: "Nimal", email: "n@example.lk", subject: "Hello", message: "Hi" };

describe("submitForm", () => {
  it("validates, then delivers the cleaned values", async () => {
    const deliver = vi.fn().mockResolvedValue(undefined);
    const res = await submitForm("contact", { ...contact, locale: "si" }, { headers: headers("https://unpaf.lk", "10.0.0.1"), siteUrl: "https://unpaf.lk", deliver });
    expect(res).toEqual({ ok: true });
    expect(deliver).toHaveBeenCalledWith("contact", contact, "si");
  });

  it("rejects cross-site posts and invalid input", async () => {
    const deliver = vi.fn();
    expect(await submitForm("contact", contact, { headers: headers("https://evil.example"), siteUrl: "https://unpaf.lk", deliver })).toMatchObject({ code: "forbidden" });
    expect(await submitForm("contact", {}, { headers: headers(undefined, "10.0.0.2"), siteUrl: "https://unpaf.lk", deliver })).toMatchObject({ code: "invalid" });
    expect(deliver).not.toHaveBeenCalled();
  });

  it("drops honeypot submissions silently and reports when email is not set up", async () => {
    const deliver = vi.fn();
    expect(await submitForm("contact", { ...contact, company_fax: "x" }, { headers: headers(), siteUrl: "https://unpaf.lk", deliver })).toEqual({ ok: true });
    expect(deliver).not.toHaveBeenCalled();
    expect(await submitForm("contact", contact, { headers: headers(undefined, "10.0.0.3"), siteUrl: "https://unpaf.lk", deliver: null })).toMatchObject({ code: "unavailable" });
  });

  it("limits repeated submissions from one address", () => {
    const now = 1_000_000;
    for (let i = 0; i < 5; i++) expect(rateLimited("k", now + i)).toBe(false);
    expect(rateLimited("k", now + 6)).toBe(true);
    expect(rateLimited("k", now + 11 * 60 * 1000)).toBe(false);
  });
});

describe("appointment IDs", () => {
  it("accepts typed and scanned forms of an ID", () => {
    expect(normalizeCode(" unpaflk/bd/001 ")).toBe("UNPAFLK-BD-001");
    const reg = makeRegister(buildRecords(holders, { ambassadors, members }));
    expect(reg.find("unpaflk bd 001")?.office).toBe("president");
    expect(reg.find("UNPAFLK-DC-255")?.status).toBe("vacant");
    expect(reg.find("UNPAFLK-XX-999")).toBeUndefined();
  });
});
