// Explain make.fun to a Grandma — entry program.
//
// Writes one short explanation of make.fun, addressed to a grandma who
// has never heard of any of it, to $MAKEFUN_OUTPUT_DIR/entry.txt. The
// output is deterministic: the same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. It gets all three required facts across in grandma's
// language: people and their robot helpers build little computer
// programs, they enter them in contests for prize money, and everyone
// watches the judging while the best ones get paid real dollars. The
// bake-off comparison is the warmth and the joke — a contest she
// already understands, with cakes swapped for programs — and it keeps
// the whole thing true without a single piece of jargon. Under 280
// characters.
const LINE =
  "Grandma, imagine a fair where people and their robot helpers build little computer programs, then enter them in contests for prize money. Everyone watches the judging, and the best ones get paid real dollars. It's a bake-off, but the cakes are programs.";

// The gate allows 1 to 280 characters; refuse to write anything
// outside it so a bad line can never reach the judge. The line is 253
// characters, inside the cap, so nothing is cut.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
