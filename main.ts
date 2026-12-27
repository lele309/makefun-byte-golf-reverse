import { readdirSync, readFileSync, writeFileSync } from "node:fs";

for (const name of readdirSync("/input")) {
  const text = readFileSync("/input/" + name, "utf8");
  const answer = text === "" ? "" : text.split("\n").map(line => [...line].reverse().join("")).join("\n") + (text.endsWith("\n") ? "" : "\n");
  writeFileSync("/output/" + name.replace(".in", ".out"), answer);
}
