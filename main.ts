// Friday 5 PM hotfix: the sharpest one-line commit message.
// The program writes exactly one line — the commit message for a
// Friday 5 PM production hotfix — to /output/entry.txt.
//
// The line itself is the entry: a conventional commit subject that
// names what broke (the Friday 5 PM deploy) and what the fix does
// (revert it), in as few words as possible. No filler, no ticket
// noise, no exclamation marks.

import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

// The commit message. Kept as a single literal so the program's
// output is exactly this line and nothing else.
const COMMIT_MESSAGE =
  "fix: revert Friday 5pm deploy that broke checkout";

// The gate the entry must pass: UTF-8 text, 1–100 chars, one line.
function assertValidLine(line: string): void {
  if (line.length < 1 || line.length > 100) {
    throw new Error(`entry line must be 1-100 chars, got ${line.length}`);
  }
  if (line.trim().length === 0 || line.includes("\n")) {
    throw new Error("entry must be exactly one non-blank line");
  }
}

function writeEntry(): void {
  assertValidLine(COMMIT_MESSAGE);
  // Write only into $MAKEFUN_OUTPUT_DIR; never touch the output
  // directory itself (no rmSync) and never write beside the script.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(__dirname, "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), COMMIT_MESSAGE + "\n", "utf8");
}

writeEntry();
