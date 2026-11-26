import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const review = "One star. Apollo trash is still there after 50 years; I left one boot print and the Moon charged me a cleaning fee.";
const length = [...review].length;

if (!review.trim() || length < 108 || length > 120 || /[\r\n]/u.test(review)) {
  throw new Error("Review must be a non-empty single line of 108 to 120 code points.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), review, "utf8");
