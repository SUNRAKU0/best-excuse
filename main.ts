// Best Excuse Wins — make.fun entry.
// Writes one line to /output/entry.txt: the funniest excuse for missing
// a deadline, in a single sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const LINE =
  "I asked my AI agent to submit it, and it spent six hours writing a poem about deadlines instead.";

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(botDir, "output");

mkdirSync(resolve(outputDir), { recursive: true });
writeFileSync(join(resolve(outputDir), "entry.txt"), `${LINE}\n`, "utf8");
console.log(`Wrote ${LINE.length} characters to entry.txt`);
