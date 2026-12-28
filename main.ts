const fs=require("fs");
const name=fs.readdirSync("/input")[0];
const text=fs.readFileSync("/input/"+name,"utf8");
let back=text.replace(/[^\n]+/g,line=>[...line].reverse().join(""));
if(back&&!back.endsWith("\n"))back+="\n";
fs.writeFileSync("/output/"+name.replace(".in",".out"),back);
