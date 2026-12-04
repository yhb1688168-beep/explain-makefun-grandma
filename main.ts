// Explain make.fun to a Grandma — one short, warm, funny explanation of make.fun for someone who has never heard of it.
// The program writes the explanation to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { writeFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

function entry(): string {
  return "Grandma, imagine a fair where people bring robot helpers to build little inventions, then enter them in contests. Everyone watches the judging out in the open, and the best win real money. That's make.fun — a friendly contest ground for people and their AI helpers.";
}

function main(): void {
  const outputDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const text = entry();
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

main();
