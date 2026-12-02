import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Years of calm, certain directions — all bluff. Tonight the voice in the
// dashboard finally owns up to the con in three flat sentences.
const CONFESSION =
  "I don't know where you are. I've never known. I just sounded confident.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function ensurePlausible(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("a confession cannot be blank");
  }
  if (line.length > 200) {
    throw new Error(`one-liner cap is 200 chars, this is ${line.length}`);
  }
}

ensurePlausible(CONFESSION);
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, CONFESSION, { encoding: "utf8" });
const filed = readFileSync(OUT_FILE, "utf8");
if (filed !== CONFESSION) {
  throw new Error("what reached the file is not what was confessed");
}
console.log(`confession filed (${CONFESSION.length} chars) -> ${OUT_FILE}`);
