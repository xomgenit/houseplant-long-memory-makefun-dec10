import { mkdirSync, writeFileSync } from "node:fs";

const note =
  "Please water slowly; after three dry weeks my roots flinch at kindness, " +
  "and the brown leaf has already told the windowsill you moved out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", note + "\n", "utf8");
