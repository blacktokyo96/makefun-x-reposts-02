// makefun-x-reposts-02: the entry is the five X posts listed in POSTS.json.
// This program only hands that list to the grader. It reads POSTS.json from
// the repository root and writes the same bytes to POSTS.json inside the
// output directory, nothing else. It never touches the output directory
// itself, only the file within it, and it needs no network and no clock.

import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
if (!statSync(source).isFile()) {
  console.error(`POSTS.json is not a regular file: ${source}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), readFileSync(source));
