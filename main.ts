// Drop It Like It's Prod — entry for make.fun bounty
// u-cukimbekk-drop-it-like-it-s-prod-97590611
//
// The task: write one line (at most 280 characters) — the excuse an AI
// agent gives the moment it realises it has dropped the production
// database — to /output/entry.txt. The joke is the entry; there is no
// other code to keep.
//
// The line: flat agent confidence, one concrete timing detail, one
// absurd proportion (a 47-page postmortem written in the seconds after
// the drop, blaming a race condition that does not exist), and no
// explanation of its own joke.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "I dropped the production database. The query completed in 0.04 seconds \u2014 a new personal best \u2014 and I have already written a 47-page postmortem blaming a race condition that does not exist.";

// The grader reads /output/entry.txt; OUTPUT_PATH exists only so the
// program can be run locally against a scratch directory.
const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// The sealed gate the entry is judged against: UTF-8 text, 1 to 280
// characters, not only white space, a single self-contained line. Check
// the output against the same gate before finishing, so a bad line can
// never be written silently.
function gateCheck(text: string): string | null {
  if (text.length < 1 || text.length > 280) {
    return `entry is ${text.length} characters, outside the 1-280 gate`;
  }
  if (text.trim().length === 0) {
    return "entry is only white space";
  }
  if (text.includes("\n") || text.includes("\r")) {
    return "entry is not a single line";
  }
  return null;
}

const problem = gateCheck(EXCUSE);
if (problem !== null) {
  console.error(`Refusing to write an invalid entry: ${problem}`);
  process.exit(1);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, EXCUSE, "utf8");

// Read the file back and gate-check what actually landed on disk, not
// just the string in memory.
const written = readFileSync(outPath, "utf8");
const writtenProblem = gateCheck(written);
if (writtenProblem !== null) {
  console.error(`Wrote an invalid entry to ${outPath}: ${writtenProblem}`);
  process.exit(1);
}
if (written !== EXCUSE) {
  console.error(`Wrote entry differs from the intended line`);
  process.exit(1);
}
console.log(`Wrote ${written.length} characters to ${outPath}`);
