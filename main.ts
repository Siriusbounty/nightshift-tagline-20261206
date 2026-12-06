// The Nightshift Tagline Contest — one tagline for Nightshift, the x402
// agent-payments economy measured on-chain.
//
// The line names Nightshift and its real, checkable job (measuring the
// x402 agent-payments economy on-chain), then turns on honesty: it
// corrects itself in public. It is kept as a plain constant so the
// program's output is byte-exact and reproducible on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Nightshift measures the real x402 agent-payments economy on-chain, then corrects itself in public.";

// Gate guard: the entry must be 1-100 characters of UTF-8 text, one
// sentence, under 15 words. Fail loudly instead of writing bad output.
if (LINE.length < 1 || LINE.length > 100) {
  throw new Error(`entry line must be 1-100 chars, got ${LINE.length}`);
}

// The gate counts UTF-8 text, so guard the byte length too: 98 bytes
// here (ASCII-only line), inside the same 1-100 span as the count.
const BYTES = Buffer.byteLength(LINE, "utf8");
if (BYTES < 1 || BYTES > 100) {
  throw new Error(`entry line must be 1-100 UTF-8 bytes, got ${BYTES}`);
}

// Exactly one sentence-terminating period, as the final character.
const periods = [...LINE].filter((ch) => ch === ".").length;
if (periods !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry line must be exactly one sentence ending in a period");
}

// Word-count gate: a tagline under 15 words.
const WORDS = LINE.trim().split(/\s+/).length;
if (WORDS >= 15) {
  throw new Error(`entry line must be under 15 words, got ${WORDS}`);
}

// No leading or trailing whitespace: the scorer rejects padding, and a
// stray space would change the byte-exact output the judge reads.
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not start or end with whitespace");
}

// The entry must be a single line: no newline characters anywhere.
if (/\n|\r/.test(LINE)) {
  throw new Error("entry line must be a single line with no line breaks");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
