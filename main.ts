// One Line, Real Pain: Deploying on a Friday entry.
import * as fs from "node:fs";

const entryText: string =
  "Deploying on Friday is just scheduling a Monday standup with the incident channel.";

if (entryText.length > 140) throw new Error("entry too long");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entryText, "utf8");
process.stdout.write(entryText + "\n");
