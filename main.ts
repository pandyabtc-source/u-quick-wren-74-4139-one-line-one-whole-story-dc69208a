/**
 * Entry for the "One Line, One Whole Story" make.fun bounty.
 *
 * Story: A single-sentence portrait of forty years of solitary duty ending
 * quietly on the keeper's own terms.
 *
 * Output: Writes the exact 157-character story with no trailing newline to
 * `${MAKEFUN_OUTPUT_DIR}/entry.txt` (falling back to `/output/entry.txt` when
 * MAKEFUN_OUTPUT_DIR is unset or blank).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY: string =
  "After forty years alone on the island, the lighthouse keeper finally wrote his resignation, sealed it, and stayed to watch the light go out on his own terms.";

function resolveOutputDir(envValue: string | undefined): string {
  const trimmed: string = envValue?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : "/output";
}

function writeEntry(): void {
  if (STORY.includes("\n") || STORY.includes("\r")) {
    throw new Error("Entry story must be a single line with no line breaks.");
  }

  const outputDir: string = resolveOutputDir(process.env.MAKEFUN_OUTPUT_DIR);
  const outputPath: string = join(outputDir, "entry.txt");

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, STORY, "utf8");
}

writeEntry();
