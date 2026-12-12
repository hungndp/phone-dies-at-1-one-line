// Phone Dies at 1% — one-line joke entry (vNext)
//
// The phone narrates its own death. At 1% it can offer Linh a measured
// 47-second window to find a charger, and she spends 46 of those seconds
// photographing her own battery at a smug, plugged-in 100%. The arithmetic
// is the punchline: nearly the whole rescue window burned on evidence
// that no rescue was coming, and the final words land on the charger
// she never had to look for.
//
// Output contract (from the competition rules): write a single UTF-8
// line to entry.txt inside $MAKEFUN_OUTPUT_DIR (default /output),
// between 1 and 140 characters, not only white space.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: the dying phone grants a counted rescue window. Punch: Linh
// spends all but one second of it documenting her own full battery.
const SETUP = "I'm at 1%, so I gave Linh 47 seconds to find a charger;";
const PUNCH =
  "she used 46 to photograph her own battery at 100%, plugged in.";

const LINE = `${SETUP} ${PUNCH}`;

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function assertGate(line: string): void {
  const chars = [...line].length;
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry line is ${chars} chars, outside the ${MIN_CHARS}-${MAX_CHARS} gate`,
    );
  }
}

function main(): void {
  assertGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE + "\n", "utf8");

  const written = readFileSync(outPath, "utf8");
  const readBack = written.endsWith("\n") ? written.slice(0, -1) : written;
  assertGate(readBack);
  if (readBack !== LINE) {
    throw new Error("read-back verification failed: entry.txt mismatch");
  }
}

main();
