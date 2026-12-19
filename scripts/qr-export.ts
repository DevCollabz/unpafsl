/**
 * Exports a print-quality QR code (PNG, 1024 px) for every position, plus an
 * index (qr-codes/index.csv) listing ID, position and verification link.
 *   npm run qr:export
 * The QR codes encode NEXT_PUBLIC_SITE_URL, so set it to the real domain first.
 * IDs are fixed, so these files only need to be printed once per position.
 */
import { loadEnvConfig } from "@next/env";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import QRCode from "qrcode";
import { buildRecords, idToCode } from "../src/data/leadership";
import { ambassadors, coordinators, holders, members, religiousLeaders } from "../src/data/officials";

loadEnvConfig(process.cwd());
const raw = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim().replace(/\/+$/, "");
const site = !raw || /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
if (!site || site.includes("localhost")) {
  console.error("Set NEXT_PUBLIC_SITE_URL to the real domain (e.g. https://www.unpafsl.lk) in .env.local before exporting QR codes.");
  process.exit(1);
}

const en = JSON.parse(readFileSync(join(process.cwd(), "messages/en.json"), "utf8"));
const label = (r: ReturnType<typeof buildRecords>[number]) => {
  const parts = [en.leadership.offices[r.office]];
  if (r.department) parts.push(en.departments.items[r.department].title);
  if (r.province) parts.push(en.forms.options.province[r.province]);
  if (r.district) parts.push(en.forms.options.district[r.district]);
  return parts.join(" – ");
};

async function main() {
  const out = join(process.cwd(), "qr-codes");
  mkdirSync(out, { recursive: true });
  const csv = ["registration_no,position,holder,verify_url,file"];
  // Only records with a registration number get a QR code (vacant un-numbered seats have none yet).
  for (const r of buildRecords(holders, { coordinators, religiousLeaders, ambassadors, members })) {
    if (!r.regNo) continue;
    const code = idToCode(r.regNo);
    const link = `${site}/verify/${code}`;
    await QRCode.toFile(join(out, `${code}.png`), link, { errorCorrectionLevel: "M", margin: 2, width: 1024, color: { dark: "#072538", light: "#ffffff" } });
    const q = (s: string) => `"${s.replace(/"/g, '""')}"`;
    csv.push([q(r.regNo), q(label(r)), q(r.name ?? ""), link, `${code}.png`].join(","));
  }
  writeFileSync(join(out, "index.csv"), csv.join("\n") + "\n");
  console.log(`Wrote ${csv.length - 1} QR codes to qr-codes/ (see index.csv).`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
