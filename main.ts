// The Funniest One-Line Excuse for Being Late — make.fun entry (program/v1, Node 22, stdlib only).
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt),
// exactly as-is with no trailing newline, after passing the kit's gate checks:
// UTF-8 text, 1–120 characters, not only whitespace, a single line.
// Revised (v2): pre-write validateEntry() gate + post-write byte-level round-trip
// verification. The entry sentence itself is unchanged from v1.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My coffee machine staged a walkout and I refuse to cross a picket line before 9am.";

// Pre-write validation gate: reject the entry before writing anything.
function validateEntry(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`gate failed: entry is ${chars} characters, must be 1–120`);
  }
  if (entry.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate failed: entry must be a single line (contains newline)");
  }
  if (entry !== entry.trim()) {
    throw new Error("gate failed: entry must not start or end with whitespace");
  }
}

validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Post-write verification: read the file back and verify round-trip equality.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("gate failed: round-trip read does not match entry");
}
if (roundTrip.endsWith("\n") || roundTrip.endsWith("\r")) {
  throw new Error("gate failed: file must not end with a trailing newline");
}

console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
