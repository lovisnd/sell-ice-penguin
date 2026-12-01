// Sell Ice to a Penguin in One Line — make.fun entry.
// Writes a single pitch line (<= 199 chars) to /output/entry.txt.
// The output directory is MAKEFUN_OUTPUT_DIR when set (local testing),
// otherwise /output (the grader's path).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Your iceberg is a starter home — this one is glacier-aged, hand-carved, small-batch, and comes with a view the whole colony will waddle over to envy.";

// The gate requires UTF-8 text of 1-199 characters, not only whitespace.
// Count Unicode code points (not UTF-16 units, not bytes) and fail loudly
// rather than writing an entry the gate would refuse.
if (PITCH.trim().length === 0 || [...PITCH].length > 199) {
  throw new Error(
    `Pitch is ${[...PITCH].length} characters; the gate allows 1-199.`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
console.log(
  `Wrote ${[...PITCH].length} characters to ${join(outDir, "entry.txt")}`,
);
