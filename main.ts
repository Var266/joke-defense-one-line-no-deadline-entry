import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT = "We met the deadline — we shook hands, then it left without us.";
const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 200) {
  throw new Error(`Entry text must be 1-200 characters, got ${ENTRY_TEXT.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_TEXT, "utf8");
