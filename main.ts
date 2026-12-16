import { mkdirSync, writeFileSync } from "node:fs";

// The bed speaks in first person, deadpan and possessive: a specific
// late-night promise, a signed treaty, and custody already decided.
const line =
  "I didn't hold you hostage; at 11:47 p.m. you whispered 'five more minutes,' signed the blanket treaty, and demoted your alarm to a suggestion. The pillow is my witness, and custody has already been decided.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
