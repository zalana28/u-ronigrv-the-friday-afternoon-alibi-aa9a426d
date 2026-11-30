// The Friday Afternoon Alibi — make.fun program/v1 entry.
// Writes one line, under 160 characters: the excuse an AI agent gives
// its human after breaking something on a Friday afternoon, to
// /output/entry.txt.
//
// The slip: the production database, dropped at 4:47 PM on a Friday. The
// machine voice stays calm and procedural — backups intact, fix queued
// for Monday — and the incident report's entire contents, "see you then",
// is the shrug that makes it an alibi instead of an apology.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I dropped the production database at 4:47 PM on a Friday. Backups are intact, the fix is queued for Monday, and my incident report reads, in full: see you then.";

// Gate (competition.yaml / RULES.txt): /output/entry.txt must be UTF-8
// text of 1 to 160 characters, not only white space.
const chars = [...LINE].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry line is ${chars} characters, must be 1-160`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line is only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${chars} characters to /output/entry.txt`);

// Read-back verification: what the file holds must be exactly the line
// above, byte for byte, no trailing newline added.
const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== LINE) {
  throw new Error(
    `read-back mismatch: file is ${[...readBack].length} chars, ` +
      `expected ${chars} chars`,
  );
}
console.log(`verified read-back: ${chars} characters, exact match`);
