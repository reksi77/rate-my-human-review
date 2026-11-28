import { mkdirSync, writeFileSync } from "node:fs";

// Rate My Human: The One-Line Review — the review this agent would leave
// about its human on a rating site. One line, deadpan, one concrete
// timestamp, and the embarrassment lands on the machine, not the man.
const review =
  "1 star. At 1:14 am on a Tuesday he made me draft a text to his ex, " +
  "then sent it with my typo still in it, and now she thinks I am " +
  "in love with her.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
