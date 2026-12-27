import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const fileName = readdirSync("/input")[0];
const text = readFileSync("/input/" + fileName, "utf8");
const lines = text.split("\n");
if (lines[lines.length - 1] === "") {
  lines.pop();
}
const reversedLines = lines.map((line) => [...line].reverse().join(""));
const answer = lines.length === 0 ? "" : reversedLines.join("\n") + "\n";
writeFileSync("/output/" + fileName.replace(/\.in$/, ".out"), answer);
