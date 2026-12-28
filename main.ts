let fs = require("fs")
let file = fs.readdirSync("/input")[0]
let text = fs.readFileSync("/input/" + file, "utf8")
let lines = text.split("\n")
let answer = lines.map(line => [...line].reverse().join("")).join("\n")
if (text && !text.endsWith("\n")) answer += "\n"
fs.writeFileSync("/output/" + file.replace(".in", ".out"), answer)
