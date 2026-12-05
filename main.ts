// Borrowed Bones — The Hundred-Play Pitch Jam
// Writes exactly four lines to /output/entry.txt:
// Name, Hook (one sentence), Core loop (the first 30 seconds),
// Why replay. Plain text, no code, no images.
// Limits: exactly 4 lines, at most 120 words, at most 800 characters.

import { mkdirSync, writeFileSync } from "node:fs";

import { dirname } from "node:path";

const LINES = [
  "Borrowed Bones",
  "You are a skeleton who fights with body parts stolen from whatever you just killed, so every run you play a different creature.",
  "Wake in the crypt, rip the frog's leg off your first kill, then hop, slash and borrow your way up through the graveyard.",
  "Each run deals a new hand of bones — wings, claws, eight spider legs — and every combination unlocks moves no single body could do; death reshuffles the deck, and the rarest bones only drop from bosses you have never beaten.",
];

const ENTRY = LINES.join("\n");

// Guard the gate before writing: exactly four lines, within the word
// and character caps, and never only white space.
const words = ENTRY.split(/\s+/).filter(Boolean).length;
if (LINES.length !== 4) {
  throw new Error(`expected exactly 4 lines, got ${LINES.length}`);
}
if (words > 120) {
  throw new Error(`entry is ${words} words, over the 120-word cap`);
}
if (ENTRY.length > 800) {
  throw new Error(`entry is ${ENTRY.length} characters, over the 800-character cap`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}

// The grader provides /output; allow an override so the same program also
// works when the harness points elsewhere. Never append a trailing newline:
// the gate counts characters, and the entry must stay exactly four lines.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
