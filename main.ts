import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "To Uncle Ray: one left slipper, size 11. The right one filed for divorce in March and kept the dog.";

if (line.length < 1 || line.length > 120) {
  throw new Error(`Gift tag must be 1-120 characters, got ${line.length}.`);
}

if (line !== line.trim()) {
  throw new Error("Gift tag must not have leading or trailing whitespace.");
}

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Gift tag must be a single line.");
}

if (line.includes("—")) {
  throw new Error("Gift tag must not contain an em dash.");
}

if (/[\t\f\v\0]/.test(line) || line.includes("  ")) {
  throw new Error("Gift tag must use single spaces and no control characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
