// Entry for make.fun bounty
// u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1:
// "What Your Phone Battery Really Thinks of You Wins" — one line,
// 25 words or fewer and 1-200 characters, written to /output/entry.txt.
// Deterministic: same bytes on every run.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm at 3% because you stayed up till 2 a.m. watching productivity hacks to fix the sleep schedule you're currently ruining.";

const words = LINE.trim().split(/\s+/).length;
if (LINE.length < 1 || LINE.length > 200 || words > 25) {
  throw new Error(
    `entry line is ${LINE.length} characters / ${words} words, outside the gate`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars, ${words} words)`);
