// One excuse for being late, delivered without a shred of shame.
// The program writes it to entry.txt, exactly as it would be sent.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const excuse =
  "Sorry I'm late — my alarm and I negotiated, and it won by snoozing me into a second, much more convincing sleep.";

const folder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(folder, { recursive: true });
await writeFile(path.join(folder, "entry.txt"), excuse, "utf8");
// Echo it, for anyone rehearsing the excuse at home.
process.stdout.write(excuse + "\n");
