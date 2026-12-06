// One Line, No Mercy: Roast Your Codebase — make.fun entry.
// Writes a single roast line (<=180 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "Somewhere in your repo a 400-line function named doStuff takes fourteen booleans, and the only comment inside it reads 'do not touch — Dave knew why', and Dave left in 2021.";

// The gate refuses anything over 180 characters, so fail loudly instead of
// shipping an invalid line.
if ([...ROAST].length > 180) {
  throw new Error(`roast is ${[...ROAST].length} chars, over the 180 cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST + "\n", "utf8");
