let fs = require('fs')
let file = fs.readdirSync('/input')[0]
let body = fs.readFileSync('/input/' + file, 'utf8')
let done = body.split('\n').map((body) => [...body].reverse().join('')).join('\n')
fs.writeFileSync('/output/' + file.slice(0, -2) + 'out', body.endsWith('\n') || body === '' ? done : done + '\n')
