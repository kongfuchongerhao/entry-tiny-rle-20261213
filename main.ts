h=require('fs')
q=h.readdirSync('/input')[0];h.writeFileSync('/output/'+q.slice(0,-2)+'out',(h.readFileSync('/input/'+q)+'').replace(/.*\n/,'').replace(/(.)\1*/g,(x,y)=>x.length+y))