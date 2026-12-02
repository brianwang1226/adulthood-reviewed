import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-160 chars, at most 25 words,
// one line, one sentence — a product review of being an adult.
const MAX_CHARS = 160;
const MAX_WORDS = 25;

// Winner-study rounds 3-4: premise fresh (rehearsing small talk in the
// mirror, then answering your own question — 0 hits in used-premises.md
// for "small talk"/"mirror"/"rehears"/"good, you"). One sentence, single
// line; the quoted greeting carries no sentence-ending punctuation, so the
// entry stays one sentence. Shells copied: (1) the
// "One star:" rating-prefix review voice (Rate My Human / One-Star Reviews
// of Planet Earth); (2) two-beat escalation (rehearsed three times ->
// panicked and answered my own question); (3) quote-ending winners end on
// the quoted line — here the quoted greeting is the concrete object the
// joke turns on. Countable absurdity: three times. Kicker 4 words
// ("answered my own question"), no explanation. 104 chars = 65.0% of gate,
// 18 words <= 25.
const ENTRY =
  "One star: I rehearsed 'good, you' three times in the mirror, then panicked and answered my own question.";

const chars = [...ENTRY].length;
const words = ENTRY.split(/\s+/).filter(Boolean);
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (words.length > MAX_WORDS) {
  throw new Error(`Entry is ${words.length} words, gate is at most ${MAX_WORDS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
