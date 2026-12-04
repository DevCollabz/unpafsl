/**
 * Checks that messages/si.json and messages/ta.json have exactly the keys of
 * messages/en.json, with the same {placeholders} and <tags>.
 * Run: npm run i18n:check  (also covered by the test suite).
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

type Tree = { [k: string]: string | string[] | Tree };

export function flatten(o: Tree, prefix = "", out: Record<string, string | string[]> = {}) {
  for (const [k, v] of Object.entries(o)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) flatten(v, key, out);
    else out[key] = v as string | string[];
  }
  return out;
}

/** Signature of an ICU message: argument names and tags, ignoring plural branches' text. */
export function tokens(v: string | string[]): string {
  if (Array.isArray(v)) return `list:${v.length}`;
  const args = new Set<string>();
  for (const m of v.matchAll(/\{\s*(\w+)\s*(?:[,}])/g)) args.add(m[1]);
  for (const m of v.matchAll(/<\/?(\w+)>/g)) args.add(`<${m[1]}>`);
  return [...args].sort().join(",");
}

export function checkMessages(dir = join(process.cwd(), "messages")) {
  const load = (l: string) => flatten(JSON.parse(readFileSync(join(dir, `${l}.json`), "utf8")));
  const en = load("en");
  const problems: string[] = [];
  for (const l of ["si", "ta"]) {
    const m = load(l);
    for (const k of Object.keys(en)) {
      if (!(k in m)) problems.push(`${l}: missing ${k}`);
      else if (tokens(en[k]) !== tokens(m[k])) problems.push(`${l}: placeholders differ in ${k} (${tokens(en[k])} vs ${tokens(m[k])})`);
    }
    for (const k of Object.keys(m)) if (!(k in en)) problems.push(`${l}: extra ${k}`);
  }
  return problems;
}

if (process.argv[1]?.endsWith("check-messages.ts")) {
  const problems = checkMessages();
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  console.log("messages: OK");
}
