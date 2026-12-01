// One Pack, One Seriously Upgraded Bowl — make.fun entry
// Writes one complete upgraded instant-noodle recipe (1-1000 chars)
// to /output/entry.txt. Node 22+ stdlib only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 1000;

const RECIPE = `MISO-BUTTER RAMEN — one 85 g pack Indomie Ayam Bawang.
Broth: 1 tsp miso, 15 g butter, 1 tsp sesame oil, 1 tsp vinegar, 1/2 tsp chilli crisp.
Protein: 100 g chicken thigh. Veg: 1 spring onion, 40 g spinach, 50 g sweetcorn. Egg: 1 egg. Top: 1 tsp fried garlic, 1 tsp sesame seeds.
1. Boil 500 ml water; egg in 6 min 30 s, ice water, halve.
2. Same pot, medium-high: sear chicken 2 min a side, slice.
3. 450 ml water, high heat: sachet in, noodles 2 min 30 s, spinach last 30 s.
4. Off heat, whisk miso with a ladle of broth, stir back with butter, oil, vinegar, chilli crisp.
5. Bowl noodles, ladle broth, top: chicken, egg, corn, spring onion, garlic, sesame.
V1 Tom yum: 1 tbsp tom yum paste and lime instead of miso and butter; 8 prawns, 2 min.
V2 Breakfast: skip chicken; fry egg sunny-side in butter, add 2 rashers bacon, crumbled.
Tips: noodles 30 s short, they finish in the broth. Miso off the boil or it turns dull. Toppings on top, never stirred in — garlic stays crisp.`;

// The gate rejects anything over 1000 chars or whitespace-only, so fail
// loudly here instead of shipping an invalid entry.
if (RECIPE.length > MAX_CHARS) {
  throw new Error(`recipe is ${RECIPE.length} chars, over the ${MAX_CHARS} limit`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("recipe must not be blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE + "\n", "utf8");
