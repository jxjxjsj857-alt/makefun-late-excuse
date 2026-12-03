// Funniest Late Excuse: One Sentence, Judged
// Writes a single-sentence excuse for arriving late to a meeting to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late — my GPS routed me through a medieval reenactment and I had to joust a knight for right of way at the roundabout, and I won, but he demanded a rematch at the next junction.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
