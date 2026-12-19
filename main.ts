import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short line: the out-of-office reply a cat leaves while its human is on vacation.
const LINE =
  "Out of office: my human packed a suitcase, so I moved into it first. Will reply once it's unpacked and I'm done sitting in it.";

// Limits from the rules: 1 to 200 characters, not only white space.
if (LINE.trim().length === 0 || LINE.length > 200) {
  throw new Error(`line length ${LINE.length} is outside 1..200`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
