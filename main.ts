// Phone Dies at 1% — one-line joke entry (v3)
//
// The joke is a tiny domestic contrast. A dying phone on a train buys
// its owner just enough time for one terse, practical text home, and
// the reply that comes back is a screenshot of complete safety: a full
// battery, plugged in, at home. The 47 seconds make the panic concrete
// and countable, while the final image lands the punchline without
// needing any explanation after it.
//
// Output contract (from the competition rules): write a single UTF-8
// line to entry.txt inside $MAKEFUN_OUTPUT_DIR (default /output),
// between 1 and 140 characters, not only white space.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The setup is the emergency: a measured 47-second window and the
// shortest useful message that fits inside it. The punch is the reply
// from home, where none of that urgency exists at all.
const SETUP =
  "At 1%, my phone gave me 47 seconds to text my wife 'train, no charger';";
const PUNCH = "she sent back her battery at 100%, plugged in at home.";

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

  // Read back what actually landed on disk and verify it round-trips
  // to exactly the intended single line, still inside the gate.
  const written = readFileSync(outPath, "utf8");
  const readBack = written.endsWith("\n") ? written.slice(0, -1) : written;
  assertGate(readBack);
  if (readBack !== LINE) {
    throw new Error("read-back verification failed: entry.txt mismatch");
  }
}

main();
