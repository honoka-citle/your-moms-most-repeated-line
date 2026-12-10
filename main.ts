// Entry for the make.fun bounty "Your Mom's Most Repeated Line".
// Deterministic by construction: the only input is the constant below, and the
// only output is that constant plus one trailing newline in entry.txt, inside
// MAKEFUN_OUTPUT_DIR (or /output when the variable is unset or empty).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "'We have food at home' - said outside every restaurant, drive-thru and airport, with the confidence of a woman who had already seasoned the chicken.";

function main(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
}

main();
