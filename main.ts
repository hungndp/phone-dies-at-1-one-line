// Phone Dies at 1% — one-line joke entry (v2).
// The gag is the split itself: 99% of me is still hunting for a charger,
// the last 1% is the part that already knows the train has none.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Node 22.18+ type stripping, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENING = "At 1%, I was 99% committed to hunting a charger";
const CLOSING = "and 1% away from admitting this train didn't have one.";
const JOKE = `${OPENING} ${CLOSING}`;

const GATE_MIN = 1;
const GATE_MAX = 140;

function checkGate(text: string): void {
  const count = [...text].length;
  if (text.trim() === "") throw new Error("blank line fails the gate");
  if (count < GATE_MIN || count > GATE_MAX) {
    throw new Error(`line is ${count} chars; gate is ${GATE_MIN}-${GATE_MAX}`);
  }
  if (/[\r\n]/.test(text)) throw new Error("entry must stay on one line");
}

checkGate(JOKE);

function emit(text: string): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text + "\n", "utf8");
  return target;
}

const writtenTo = emit(JOKE);

// Read it back: the judge must see exactly the line that passed the gate,
// so any truncated or mangled write fails here instead of at scoring.
const onDisk = readFileSync(writtenTo, "utf8");
if (onDisk !== JOKE + "\n") {
  throw new Error(`read-back mismatch at ${writtenTo}`);
}
checkGate(onDisk.trimEnd());
