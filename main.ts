// Last Words at One Percent — entry program.
// Writes the entry text (at most 200 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I gave you 100% this morning and you spent me on videos till 3 a.m. Tell my charger I died doing what I loved: warning you.";

// The sealed scorer only accepts 1–200 characters of non-whitespace
// text. Validate before writing so a bad entry fails loudly here instead
// of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(
      `entry text must be 1-200 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry text must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry text must not have leading or trailing whitespace");
  }
  // The scorer counts non-whitespace characters, so gate on those too:
  // a line padded with spaces must not slip past the 200-char limit.
  const nonWhitespace = line.replace(/\s/g, "").length;
  if (nonWhitespace < 1 || nonWhitespace > 200) {
    throw new Error(
      `entry text must be 1-200 non-whitespace characters, got ${nonWhitespace}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
  // Invisible control characters (tab, NUL, DEL, ...) would hide in the
  // scored text, so reject any character below U+0020 or U+007F outright.
  if ([...line].some((ch) => ch.charCodeAt(0) < 32 || ch.charCodeAt(0) === 127)) {
    throw new Error("entry text must not contain control characters");
  }
  // Two adjacent spaces inflate the raw length without adding scored
  // content, so require single-space separation between words.
  if (/\s{2,}/.test(line)) {
    throw new Error("entry text must not contain consecutive whitespace");
  }
  // A one-liner needs real words, not just punctuation or digits.
  if (line.split(/\s+/).length < 3 || !/[A-Za-z]/.test(line)) {
    throw new Error("entry text must contain at least three words with a letter");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
