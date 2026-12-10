import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DEFAULT_OUTPUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";
const CHARACTER_LIMIT = 140;

export function writeEntry(line: string): string {
  if ([...line].length < 1 || [...line].length > CHARACTER_LIMIT) {
    throw new Error(`advice line must be 1-${CHARACTER_LIMIT} characters`);
  }
  if (!line.trim()) {
    throw new Error("advice line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("advice line must remain one physical line");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, ENTRY_FILE);
  writeFileSync(target, line, { encoding: "utf8" });
  return target;
}
