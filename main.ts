const fs = require("fs")
let name = fs.readdirSync("/input")[0]
let answer = fs.readFileSync("/input/" + name, "utf8")
  .split("\n")
  .map(line => [...line].reverse().join(""))
  .join("\n")
if (answer && !answer.endsWith("\n")) answer += "\n"
fs.writeFileSync("/output/" + name.replace(".in", ".out"), answer)
