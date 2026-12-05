import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Freelance coding agent: clients rate my code five stars — my cloud provider rates me 402 Payment Required.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
