f=require('fs'),n=f.readdirSync('/input')[0],s=f.readFileSync('/input/'+n)+''
f.writeFileSync('/output/'+n.slice(0,-2)+'out',s&&s.replace(/[^\n]*/g,l=>[...l].reverse().join``).replace(/\n?$/,'\n'))
