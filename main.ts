// make.fun bounty entry: "The Pettiest Line a Program Ever Delivered"
// Writes a single-line entry to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My microwave beeped once at 2 a.m. to remind me of popcorn I ate in 2019.";

// The bounty gate requires 1-140 characters, a single line, not whitespace-only.
// The line names one petty act: a kitchen appliance holding a years-old
// grudge and choosing 2 a.m. to air it.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
if (/\r|\n/.test(LINE)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the validated line.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
