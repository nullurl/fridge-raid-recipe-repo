// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Writes one complete 10-minute, high-protein student breakfast recipe
// to <output>/entry.txt (gate: 1-1000 UTF-8 chars, not only whitespace).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "The 9AM Panic Scramble (10 minutes, 1 pan)",
  "Ingredients: 2 eggs; 100g cottage cheese; 1 slice wholemeal bread; a handful of frozen spinach; salt, pepper and chilli flakes.",
  "1. Heat a little oil in a pan, wilt the spinach for 1 minute.",
  "2. Whisk the eggs with the cottage cheese, salt and pepper.",
  "3. Pour in and stir gently for 2 minutes, until just set and creamy.",
  "4. Toast the bread, pile the scramble on top, finish with chilli flakes.",
  "Protein: about 29g per serving (eggs 12g, cottage cheese 11g, bread 4g, spinach 2g).",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer only accepts 1-1000 UTF-8 chars, not
// only whitespace. Refuse to write anything outside that range.
const charCount = [...ENTRY].length;
if (ENTRY.trim().length === 0 || charCount < 1 || charCount > 1000) {
  console.error(`recipe is ${charCount} chars, outside the 1-1000 gate`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

// Write-back check: what landed on disk must be the recipe, byte for byte.
const back = readFileSync(target, "utf8");
if (back !== ENTRY) {
  console.error("entry.txt differs from the recipe after writing");
  process.exit(1);
}
console.log(`wrote ${target}: ${[...ENTRY].length} chars, ${ENTRY.split("\n").length} lines`);
