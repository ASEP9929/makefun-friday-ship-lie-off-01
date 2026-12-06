import { mkdirSync, writeFileSync } from "node:fs";

// The most convincing lie a developer tells themselves right before
// shipping on a Friday: the weekend will absorb the blast.
const entry =
  "I'll ship it Friday and check on it over the weekend — the same lie I tell myself every single Friday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
