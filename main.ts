import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARACTERS = 120;

// The excuse: noble intentions, betrayed by an overzealous stomach.
const excuse =
  "I was saving the last cookie for Santa, but my stomach filed an emergency claim.";

function validateExcuse(text: string): string {
  if (text.trim() !== text || text.length === 0) {
    throw new Error("entry must be one non-empty line with no surrounding spaces");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be exactly one line");
  }
  if (/https?:\/\/|www\.|\b\S+\.(com|net|org|io|fun)\b/i.test(text)) {
    throw new Error("entry must not contain links");
  }

  const content = `${text}\n`;
  const characterCount = [...content].length;
  if (characterCount > MAX_CHARACTERS) {
    throw new Error(
      `entry.txt would be ${characterCount} characters including the newline; limit is ${MAX_CHARACTERS}`,
    );
  }
  return content;
}

function main(): void {
  const content = validateExcuse(excuse);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "./out";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, content, "utf8");
  console.log(
    `Wrote ${outputPath}: ${[...content].length} characters including newline (limit ${MAX_CHARACTERS})`,
  );
}

main();
