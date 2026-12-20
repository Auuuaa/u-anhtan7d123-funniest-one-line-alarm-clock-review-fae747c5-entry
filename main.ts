// Funniest One-Line Alarm Clock Review — make.fun entry.
// A two-star review of one very specific bedside alarm clock: the red
// glow that watches all night, and the 6:30 shriek that ends the watch.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★☆☆☆: all night its red glow watched me like a tiny lighthouse; at 6:30 it screamed like the ship had finally hit my bedroom.";

function outputDir(): string {
  return (
    process.env.MAKEFUN_OUTPUT_DIR ||
    process.env.OUTPUT_DIR ||
    "/output"
  );
}

if (review.length < 1 || review.length > 140 || review.includes("\n")) {
  throw new Error(`review must be one line of 1-140 characters, got ${review.length}`);
}

const dir = outputDir();
try {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), review + "\n", "utf8");
} catch {
  // Fall back beside this script (never process.cwd(), which the grader
  // runs read-only) so a local run still leaves the entry somewhere.
  try {
    const here = new URL(".", import.meta.url).pathname;
    writeFileSync(join(here, "entry.txt"), review + "\n", "utf8");
  } catch {
    // Nothing writable; the printed line below is still the entry.
  }
}

console.log(review);
