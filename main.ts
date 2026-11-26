// The Vacuum's Apology — a make.fun program/v1 entry (Node 22, standard library only).
//
// Writes one line, at most 120 characters, to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR when set): the excuse a robot vacuum gives for missing a spot. The line is written
// exactly as given: no trailing newline, nothing added or cut. The gate
// below mirrors the competition scorer: 1-120 characters, a single line,
// no leading or trailing whitespace.
//
// Candidates, scored against the judge brief in the brief's own order:
//   A. WINNER: written out as the TEXT constant below.
//   B. (81 chars) That spot stays dirty because I mistook it for modern art and refused to ruin it. — funny at once, but the humour is not from a vacuum's world
//   C. (88 chars) I skipped that corner on purpose: the dust there has seniority, and I respect my elders. — vacuum world and a clean punch, but thinner than the winner's three details
// Winner first on the brief's own order: an excuse for a missed spot, funny at once, spoken in the vacuum's own voice as a machine owning its failure, with three details from a vacuum's world (rug, cat, dustbin) and the punch in the last words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "I missed that spot because the rug fought back, the cat supervised, and my dustbin took early retirement.";
const LIMIT: number = 120;

const chars: number = [...TEXT].length;
if (chars < 1 || chars > LIMIT) {
  throw new Error(`entry is ${chars} characters, outside the 1-${LIMIT} gate`);
}
if (TEXT.trim() !== TEXT || TEXT.includes("\n")) {
  throw new Error("entry must be a single line with no leading or trailing whitespace");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
