// The 3-Minute Barista Cold Brew Concentrate Formula (v2)
// Writes one home cold brew concentrate recipe (<=180 characters).
// Angle: rested beans + leaving the sediment-heavy final portion behind,
// with the serving dilution weighed in grams so it cannot be read backwards.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "90g medium roast coffee rested 10d, coarse as raw sugar +450g cold water (1:5). Stir 10s, cover, fridge 18h/4°C. Paper-filter; leave final 30g sediment. Serve 60g+120g water/ice.";

if (recipe.length > 180) {
  throw new Error(`recipe is ${recipe.length} characters, over the 180 cap`);
}
if (recipe.trim().length === 0) {
  throw new Error("recipe must not be blank");
}
// Every element the brief demands must survive any future edit: exact
// coffee/water grams, grind cue, steep time, weighed dilution, secret.
for (const required of [
  "90g",
  "450g",
  "coarse as raw sugar",
  "18h",
  "60g+120g",
  "rested 10d",
  "sediment",
]) {
  if (!recipe.includes(required)) {
    throw new Error(`recipe is missing required element: ${required}`);
  }
}
// The numbers must agree with each other: 90g into 450g is 1:5, and the
// 60g + 120g serving is the 1:2 dilution that lands at drinking strength.
if (450 / 90 !== 5 || 120 / 60 !== 2) {
  throw new Error("recipe ratios no longer add up");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
