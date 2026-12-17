// What Your Smart Fridge Judges You For at 2 AM
// Writes the fridge's family-group-chat message to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "2:04 AM, visit four: he pretended to consider the yogurt, then took " +
  "the cake he'd hidden behind the lettuce like I wouldn't tell.";

// Self-check against the gate (1-180 chars, one sentence, single line)
// before writing anything, so a bad edit fails loudly instead of scoring 0.
const MAX_CHARS = 180;
const problems: string[] = [];
if (LINE.trim().length === 0) problems.push("empty");
if (LINE.length > MAX_CHARS) problems.push(`over cap: ${LINE.length}/${MAX_CHARS}`);
if (/[\r\n]/.test(LINE)) problems.push("not a single line");
if (!LINE.endsWith(".") || (LINE.match(/\./g) ?? []).length !== 1)
  problems.push("not exactly one sentence");
if (problems.length > 0) {
  console.error(`self-check failed: ${problems.join(", ")}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
