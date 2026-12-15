import { mkdirSync, writeFileSync } from "node:fs";

const line = "Deploying on Friday is just scheduling a Monday standup with the incident channel.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
