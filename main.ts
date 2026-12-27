const fs = require("node:fs");

const fileName = fs.readdirSync("/input")[0];
let text = fs.readFileSync("/input/" + fileName, "utf8");
text = text.replace(/[^\n]+/g, (line) => [...line].reverse().join(""));
if (text && !text.endsWith("\n")) text += "\n";
fs.writeFileSync("/output/" + fileName.replace(/\.in$/, ".out"), text);
