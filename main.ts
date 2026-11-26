// One-line office joke for the make.fun "Make the AI Judge Laugh: Office Jokes" contest.
// Writes the final line to output/entry.txt and prints it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const joke: string =
  "Our office printer has been broken for six months, yet it still works perfectly once a quarter — just long enough to print my performance review: 'needs improvement.'";

const outPath = "output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, joke + "\n", "utf8");

console.log(joke);
