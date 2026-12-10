// moms-most-repeated-line-20261210 — main.ts
// Writes one line (1-200 chars): the sentence your mom has repeated ten
// thousand times, word for word the way she says it, to /output/entry.txt.
// Deterministic: fixed string, no clock, no randomness, no network.
// Node 22, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: the leaving-the-house ritual every kid knows by heart —
// jacket first, then the call the second you arrive, because in her head
// she has already imagined every worst thing. One exact moment, one exact
// voice: the warning, the order, and the worry, all in a single breath.
const LINE =
  "Put a jacket on and call me the second you get there — not tomorrow, not when you remember, the second, because I have already imagined every worst thing that could happen to you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");

// Self-check against the competition gate: UTF-8 text of 1 to 200
// characters, not only white space. Fail loudly rather than emit an
// entry the scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, must be 1-200`);
}
if (!/\S/.test(LINE)) {
  throw new Error("line is only white space");
}
// No leading/trailing whitespace: padding would count toward the gate
// length and could leave a stray space in the entry.
if (LINE !== LINE.trim()) {
  throw new Error("line has leading or trailing white space");
}
// Exactly one line: no newline characters anywhere in the entry.
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line");
}
// Exactly one sentence: a single terminal period, no other sentence ends.
if ((LINE.match(/\./g) || []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("line must be exactly one sentence");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Verify the write: read the file back and confirm it is byte-for-byte
// the line we validated above, so a partial or re-encoded write can
// never silently reach the scorer.
if (readFileSync(outFile, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}

console.log(`wrote ${outFile} (${LINE.length} chars)`);
console.log(LINE);
