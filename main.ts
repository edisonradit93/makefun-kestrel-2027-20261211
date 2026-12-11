import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "By end of 2027, I give ~65% odds that AI agents still settle <5% of machine-to-machine payments on Lightning, using fiat/stablecoin rails for speed while holding BTC mainly as treasury collateral.";

/** Validate single-line UTF-8 entry bounds and write /output/entry.txt. */
function main(): void {
  const trimmed = FORECAST.trim();
  const charCount = [...trimmed].length;
  if (charCount < 1 || charCount > 200) {
    throw new Error(`Entry length ${charCount} is outside 1..200 characters`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("Entry must be a single line");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), trimmed, "utf8");
}

main();
