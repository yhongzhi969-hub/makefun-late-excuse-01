// The Funniest One-Line Excuse for Being Late — a make.fun one-line entry.
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry I'm late — my alarm and I negotiated, and it won by snoozing me into a second, much more convincing sleep.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
