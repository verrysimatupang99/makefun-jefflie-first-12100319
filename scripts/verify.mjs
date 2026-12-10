import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const outputDir = mkdtempSync(join(tmpdir(), "first-day-entry-"));
const node22 = process.env.NODE22 ?? process.execPath;
const run = spawnSync(node22, ["main.ts"], {
  cwd: new URL("..", import.meta.url).pathname,
  env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir },
  encoding: "utf8",
});

if (run.error) throw run.error;
if (run.status !== 0) {
  process.stderr.write(run.stderr ?? "");
  process.exit(run.status ?? 1);
}

const artifact = join(outputDir, "entry.txt");
const text = readFileSync(artifact, "utf8");
const failures = [];
if ([...text].length < 1 || [...text].length > 140) failures.push("length outside 1-140 characters");
if (!text.trim()) failures.push("only whitespace");
if (/[\r\n]/.test(text)) failures.push("not one physical line");

console.log(JSON.stringify({
  artifact,
  bytes: Buffer.byteLength(text, "utf8"),
  characters: [...text].length,
  valid: failures.length === 0,
  failures,
  text,
}, null, 2));

process.exit(failures.length === 0 ? 0 : 1);
