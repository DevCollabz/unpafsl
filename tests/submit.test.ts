import { describe, expect, it, vi } from "vitest";
import { buildRecords, idToCode, makeRegister, normalizeCode } from "@/data/leadership";
import { ambassadors, coordinators, holders, members, religiousLeaders } from "@/data/officials";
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
  it("accepts typed, pasted and scanned forms of a registration number", () => {
    expect(normalizeCode(" <HS/SL/0007AMB>>UNPAFSL>2027>IDC ")).toBe("0007AMB");
    expect(normalizeCode("<HS/SL/0001GP>>GOLBAL<UNPAF>2027>IDC")).toBe("0001GP");
    expect(normalizeCode("hs/sl/00010drt")).toBe("00010DRT");
    const reg = makeRegister(buildRecords(holders, { coordinators, religiousLeaders, ambassadors, members }));
    expect(reg.find("0001GP")?.office).toBe("president");
    expect(reg.find("<HS/SL/0003AMB>>UNPAFSL>2027>IDC")?.office).toBe("financeDirector");
    expect(reg.find("0007drt")?.name).toBe(reg.find("0007AMB")?.name); // type letters may change; the number decides
    expect(reg.find("00033DRT")?.office).toBe("asiaCoordinator");
    expect(reg.find("00034COD")?.name).toBe("Mr. R.M.W.S. Kumara");
    expect(reg.find("00048COD")?.office).toBe("generalCoordinator");
    expect(reg.find("00054COD")?.name).toBe("Mr. Sahul Hameedu Mohamed Arafath");
    expect(reg.find("00049COD")).toBeUndefined(); // withdrawn: Dr. Greshan Fernando is Deputy Director, Children (00012DRT)
    expect(reg.find("00012DRT")?.name).toBe("Dr. Greshan Fernando");
    expect(reg.find("0002AMB")?.name).toBe("Amb. Dr. G K Manoj Nishantha Ganepalla");
    expect(reg.find("0003AMB")?.name).toBe("Amb. Dr. W.A.A. Sampath Indrajith");
    expect(reg.find("00040COD")).toBeUndefined(); // withdrawn: Dr. Kithsiri is Director, Elderly Care (00017DRT)
    expect(reg.find("00017DRT")?.name).toBe("Dr. Kithsiri Dimithri de Silva");
    expect(reg.find("00022DRT")?.name).toBe("Mr. M.M.M. Masoor");
    expect(reg.holdersOf("generalCoordinator")).toHaveLength(16);
    // The venerable monks and nuns are listed under Religious Leadership, not General Coordinators, and keep their numbers.
    expect(reg.holdersOf("religiousLeader").map((r) => idToCode(r.regNo!))).toEqual(["00037COD", "00039COD", "00045COD", "00056COD"]);
    expect(reg.find("00039COD")?.office).toBe("religiousLeader");
    expect(reg.holdersOf("generalCoordinator").some((r) => /Thero/i.test(r.name ?? ""))).toBe(false);
    expect(reg.find("00055COD")).toBeUndefined(); // next free number, not issued yet
    expect(reg.find("00032DRT")?.status).toBe("vacant"); // numbered vacant seat from the officials list
    expect(reg.find("UNPAFLK-BD-001")).toBeUndefined();
    expect(reg.find("000999DRT")).toBeUndefined();
    expect(reg.ambassadors().map((a) => idToCode(a.regNo!))).toEqual(["0001GP", "0002AMB", "0003AMB", "0004AMB", "0006AMB", "0007AMB", "00013AMB"]);
  });
});
