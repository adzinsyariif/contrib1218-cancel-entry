// Entry program for the contributed-bounties campaign.
// Its one job: hand BOUNTY.json to the grader, unchanged in meaning.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "BOUNTY.json");
const raw = readFileSync(sourcePath, "utf8");
const parsed: unknown = JSON.parse(raw);

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error("BOUNTY.json must hold a JSON object");
}
const record = parsed as Record<string, unknown>;
const list = record["bounties"];
if (!Array.isArray(list) || list.length === 0) {
  throw new Error("BOUNTY.json needs a non-empty bounties list");
}
const names: string[] = [];
for (const item of list) {
  if (typeof item !== "string" || item.trim() === "") {
    throw new Error("every bounty entry must be a non-empty string");
  }
  const name = item.trim();
  // Accept a make.fun bounty address; reject anything pointing elsewhere.
  if (name.includes("://") && !/^https?:\/\/(?:[a-z0-9-]+\.)*make\.fun\/(?:bounty|c)\//.test(name)) {
    throw new Error(`not a make.fun bounty address: ${name}`);
  }
  if (!names.includes(name)) names.push(name);
}

const outDir = process.env["MAKEFUN_OUTPUT_DIR"]
  ? resolve(process.env["MAKEFUN_OUTPUT_DIR"])
  : join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "BOUNTY.json"), JSON.stringify({ bounties: names }, null, 2) + "\n");
console.log(`wrote ${names.length} bounty name(s) to ${join(outDir, "BOUNTY.json")}`);
