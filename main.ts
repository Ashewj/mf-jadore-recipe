// Writes the entry for the competition.
const fs = process.getBuiltinModule("node:fs") as typeof import("node:fs");
const path = process.getBuiltinModule("node:path") as typeof import("node:path");

const MAX_LENGTH: number = 900;
const ENTRY: string = "J'adore-Inspired Kitchen Perfume (one 10 mL spray bottle) 1. In a clean bottle, add the base first: 6 drops musk, 4 drops vanilla, 3 drops cedar, 3 drops blackberry; then the heart: 2 drops each jasmine, lily-of-the-valley, tuberose, freesia, rose, orchid, plum and violet; then the top: 2 drops each pear, melon, magnolia, peach, mandarin and bergamot. 2. Add 140 drops (about 7 g) perfumer's alcohol, cap and swirl gently. Macerate 2 weeks in a cool, dark cupboard, chill 24 hours, then filter through a coffee filter. 3. Patch test: dab 1 drop on your inner forearm and wait 24 hours before wider use. Stop if redness or itching occurs; avoid eyes, broken skin and children; do not drink.";

if (ENTRY.length === 0 || [...ENTRY].length > MAX_LENGTH) {
  throw new Error("ENTRY must be non-empty and at most " + MAX_LENGTH + " characters");
}

const outputPath: string =
  process.platform === "win32" ? "C:\\output\\entry.txt" : "/output/entry.txt";

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, ENTRY, "utf8");
