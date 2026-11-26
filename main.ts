import { mkdirSync, writeFileSync } from "node:fs";

// Fortune Cookie Funnies for Engineers — one fortune, exactly one line.
// The joke lands because every engineer has been that junior, and that author.
const fortune: string =
  "Today a junior will ask what this function does. You wrote it. You do not know.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fortune + "\n", "utf8");
