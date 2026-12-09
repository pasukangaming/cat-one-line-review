// Your Cat's One-Line Review of Your Life Choices
// make.fun bounty entry — writes the cat's review to $MAKEFUN_OUTPUT_DIR/entry.txt
// and checks it against the competition gate (1-199 chars, single line, valid UTF-8)
// before exiting. Node 22, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Two stars: he works fourteen hours a day to afford a flat I sleep in, a car I ignore, and a girlfriend allergic to me.";

const MAX_CHARS = 199;

function fail(message: string): never {
  console.error(`gate check failed: ${message}`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  fail("MAKEFUN_OUTPUT_DIR is not set");
}

const entryPath = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, REVIEW, { encoding: "utf8" });

// Read it back and verify the gate on the bytes actually written.
const written = readFileSync(entryPath, { encoding: "utf8" });
const charCount = [...written].length;

if (written !== REVIEW) fail("entry.txt does not match the review line");
if (charCount < 1 || charCount > MAX_CHARS) {
  fail(`entry is ${charCount} characters, outside the 1-${MAX_CHARS} range`);
}
if (written.includes("\n") || written.includes("\r")) {
  fail("entry must be a single line");
}
if (written.trim() !== written) fail("entry has leading or trailing whitespace");
if (written.trim().length === 0) fail("entry is only whitespace");

const byteCount = Buffer.byteLength(written, "utf8");
console.log(
  `wrote ${charCount} characters (${byteCount} bytes) to ${entryPath} — gate passed`,
);
