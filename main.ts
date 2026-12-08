import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula: string = readFileSync(join(import.meta.dirname, "formula.txt"), "utf8").trim();
const MIN_FORMULA_LENGTH = 1;
const MAX_FORMULA_LENGTH = 1000;
const len = [...formula].length;
if (len < MIN_FORMULA_LENGTH || len > MAX_FORMULA_LENGTH) {
  throw new Error(`formula must be ${MIN_FORMULA_LENGTH}-${MAX_FORMULA_LENGTH} characters, got ${len}`);
}
// The gate scores UTF-8 text: reject control characters (other than tab and
// line breaks) that could corrupt the entry, before anything is written.
if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(formula)) {
  throw new Error("formula contains control characters");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, formula, "utf8");
// Verify the write: read back and require byte-identical content at the
// validated length, so a partial or altered write can never ship silently.
const written: string = readFileSync(outPath, "utf8");
if (written !== formula || [...written].length !== len) {
  throw new Error(`entry.txt verification failed: expected ${len} chars, got ${[...written].length}`);
}
console.log(`wrote ${outPath} (${[...formula].length} chars, verified)`);
