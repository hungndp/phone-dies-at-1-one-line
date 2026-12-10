// Phone Dies at 1%: One-Line Joke Contest — make.fun entry.
// Writes a single funny line about the moment a phone hits 1% and dies
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// No dependencies; runs on Node 22.18+ TypeScript stripping.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 1%, my phone held a vote: 99% chose death, and the last 1% was me filibustering with a charger and no outlet.";

// Gate guard: the sealed scorer accepts UTF-8 text of 1 to 140 characters,
// not only white space. Fail loudly here rather than ship an invalid entry.
function assertGate(line: string): void {
  const chars = [...line].length;
  if (line.trim().length === 0) {
    throw new Error("entry line is blank; the gate requires non-blank text");
  }
  if (chars < 1 || chars > 140) {
    throw new Error(`entry line is ${chars} characters; the gate allows 1-140`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

assertGate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, LINE + "\n", "utf8");

// Read-back verification: what landed on disk must be exactly the one line,
// so a truncated or mangled write can never reach the judge unnoticed.
const written = readFileSync(entryPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error(`read-back mismatch: wrote ${JSON.stringify(LINE)}, read ${JSON.stringify(written)}`);
}
assertGate(written.trimEnd());
