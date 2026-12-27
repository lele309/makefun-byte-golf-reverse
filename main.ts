g=require('fs'),p=g.readdirSync('/input')[0],t=g.readFileSync('/input/'+p)+''
g.writeFileSync('/output/'+p.slice(0,-2)+'out',t&&t.replace(/[^\n]*/g,l=>[...l].reverse().join``).replace(/\n?$/,'\n'))
