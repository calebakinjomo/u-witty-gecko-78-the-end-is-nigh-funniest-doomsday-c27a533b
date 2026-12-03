// The End Is Nigh: Funniest Doomsday Prediction
// Writes one line — the predicted end-of-the-world day plus a short funny
// reason — to /output/entry.txt. Fully deterministic: same input, same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "February 29, 2028 — the world ends on Leap Day, when the extra day we've borrowed for centuries finally comes to collect.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
