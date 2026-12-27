let fs = require('fs')
let name = fs.readdirSync('/input')[0]
let text = fs.readFileSync('/input/' + name, 'utf8')
let output = text.split('\n').map((text) => [...text].reverse().join('')).join('\n')
fs.writeFileSync('/output/' + name.slice(0, -2) + 'out', text.endsWith('\n') || text === '' ? output : output + '\n')
