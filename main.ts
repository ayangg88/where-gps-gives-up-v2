import { mkdirSync, writeFileSync } from "node:fs";

// The GPS has been faking it the whole time. This is its confession:
// three short sentences, each one pulling the rug out from under the last.
const ENTRY =
  "I don't know where you are. I've never known. I just sounded confident.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

function checkEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.length < MIN_LENGTH || text.length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}-${MAX_LENGTH} chars, got ${text.length}`,
    );
  }
}

checkEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
