import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day 47 behind the dryer. I started a new life with a lint ball. Tell my partner I'm not coming back. I'm happy here.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf-8");
