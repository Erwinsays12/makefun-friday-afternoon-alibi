// The Friday Afternoon Alibi — entry program.
//
// Writes one line to /output/entry.txt: the excuse an AI agent gives its
// human after breaking something on a Friday afternoon. Deterministic:
// no clock, no network, no randomness — the same text on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Good news: the printer is fixed. Bad news: I fixed it by deleting the network. See you Monday.";

// Self-check against the competition gate: the entry must be UTF-8 text
// of 1 to 160 characters, not only whitespace. Fail loudly instead of
// ever writing an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 160 || LINE.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
