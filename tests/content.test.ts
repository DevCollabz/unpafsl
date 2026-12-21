import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildRecords, departmentIds, positions, regNumberOf } from "@/data/leadership";
import { ambassadors, coordinators, holders, members, religiousLeaders } from "@/data/officials";
import { albums } from "@/data/gallery";
import { splitEvents, stories } from "@/data/news";
import { forms } from "@/lib/forms/definitions";
import { checkMessages, flatten } from "../scripts/check-messages";

const en = flatten(JSON.parse(readFileSync(join(process.cwd(), "messages/en.json"), "utf8")));
const publicFile = (p: string) => existsSync(join(process.cwd(), "public", p));

describe("translations", () => {
  it("Sinhala and Tamil match English keys and placeholders", () => {
    expect(checkMessages()).toEqual([]);
  });

  it("every story, album, form field and option has English text", () => {
    const missing: string[] = [];
    for (const s of stories) for (const k of ["title", "excerpt", "body"]) if (!(`news.items.${s.slug}.${k}` in en)) missing.push(`${s.slug}.${k}`);
    for (const a of albums) if (!(`gallery.albums.${a.id}` in en)) missing.push(`album ${a.id}`);
    for (const def of Object.values(forms)) {
      for (const f of def.fields) {
        if (f.type === "heading" && !(`forms.${def.id}.headings.${f.name}` in en)) missing.push(`${def.id} heading ${f.name}`);
        if (!["heading", "disclaimer", "consent"].includes(f.type) && !(`forms.${def.id}.fields.${f.name}` in en)) missing.push(`${def.id}.${f.name}`);
        for (const o of f.options ?? []) if (f.optionSet && !(`forms.options.${f.optionSet}.${o}` in en)) missing.push(`${f.optionSet}.${o}`);
      }
    }
    expect(missing).toEqual([]);
  });
});

describe("content files", () => {
  it("positions 1-33 carry the numbers from the officials list; the rest wait for a number", () => {
    const all = positions();
    // 4 Board + 3 Executive + 30 department + 9 provincial + 125 district seats
    expect(all).toHaveLength(171);
    expect(new Set(all.map((p) => p.id)).size).toBe(all.length);
    const numbered = all.filter((p) => p.regNo);
    expect(numbered.map((p) => regNumberOf(p.regNo!)).sort((a, b) => a! - b!)).toEqual(Array.from({ length: 33 }, (_, i) => i + 1));
    for (const p of numbered.slice(1)) expect(p.regNo).toMatch(/^<HS\/SL\/000\d+(AMB|DRT)>>UNPAFSL>2027>IDC$/);
    expect(numbered[0].regNo).toBe("<HS/SL/0001GP>>GOLBAL<UNPAF>2027>IDC");
    expect(numbered.map((p) => p.regNo)).toContain("<HS/SL/00013AMB>>UNPAFSL>2027>IDC"); // Youth – Director
    expect(all.find((p) => p.id === "seat/kandy/district-secretary")?.regNo).toBeUndefined();
    expect(all.find((p) => p.id === "seat/peace-security/director")).toBeDefined();
  });

  it("officials data refers to real positions and registration numbers are unique", () => {
    const records = buildRecords(holders, { coordinators, religiousLeaders, ambassadors, members });
    expect(new Set(records.map((r) => r.id)).size).toBe(records.length);
    const nos = records.flatMap((r) => (r.regNo ? [regNumberOf(r.regNo)] : []));
    expect(new Set(nos).size).toBe(nos.length);
    // 1-56 are issued, except 40 and 49 (withdrawn: nobody may hold them again) and 55 (not issued yet).
    expect([...nos].sort((a, b) => a! - b!)).toEqual(Array.from({ length: 56 }, (_, i) => i + 1).filter((n) => ![40, 49, 55].includes(n)));
    for (const r of records) {
      if (r.status !== "vacant") expect(r.regNo, r.id).toBeTruthy();
      if (r.photo?.startsWith("/")) expect(publicFile(r.photo), r.photo).toBe(true);
      if (r.department) expect(departmentIds).toContain(r.department);
    }
    const none = { ambassadors: [], members: [] };
    expect(() => buildRecords({ "<HS/SL/000999DRT>>UNPAFSL>2027>IDC": { name: "x" } }, none)).toThrow();
    // Appointing to an un-numbered seat needs a registration number.
    expect(() => buildRecords({ "seat/colombo/district-coordinator": { name: "x" } }, none)).toThrow(/regNo/);
    const filled = buildRecords({ "seat/colombo/district-coordinator": { name: "x", regNo: "<HS/SL/00055COD>>UNPAFSL>2027>IDC" } }, none);
    expect(filled.find((r) => r.id === "seat/colombo/district-coordinator")?.regNo).toBe("<HS/SL/00055COD>>UNPAFSL>2027>IDC");
  });
  it("story and album images exist and links resolve", () => {
    for (const s of stories) {
      if (s.image) expect(publicFile(s.image), s.image).toBe(true);
      if (s.album) expect(albums.some((a) => a.id === s.album)).toBe(true);
    }
    for (const a of albums) {
      expect(publicFile(a.cover), a.cover).toBe(true);
      for (const p of a.photos) expect(publicFile(p.src), p.src).toBe(true);
      if (a.story) expect(stories.some((s) => s.slug === a.story)).toBe(true);
    }
  });

  it("splits events by end date", () => {
    const { upcoming, past } = splitEvents(new Date("2024-10-06T00:00:00Z"));
    expect(upcoming.map((e) => e.slug)).toContain("youth-leadership-event-2024");
    expect(past.map((e) => e.slug)).not.toContain("diplomatic-summit-2024");
  });
});
