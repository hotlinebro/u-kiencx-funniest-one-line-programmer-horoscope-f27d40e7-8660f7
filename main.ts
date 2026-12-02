import { mkdirSync, writeFileSync } from "node:fs";

// Funniest one-line programmer horoscope: sounds like a real horoscope
// until the last few words. Star-sign framing, second person, real dev
// life (deploy + on-call), twist lands at the end.
const ENTRY =
  "Mercury retrograde means your deploy will fail at 3 a.m., but the on-call page will at least spell your name right this time.";

// Self-check gate: entry must be 1-159 characters, not only whitespace.
// Counted in code points ([...ENTRY].length) so the gate matches the
// scorer's character count even for non-ASCII text.
const CHARS = [...ENTRY].length;
if (CHARS < 1 || CHARS > 159 || !ENTRY.trim()) {
  throw new Error(`entry gate failed: ${CHARS} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${CHARS} chars)`);
