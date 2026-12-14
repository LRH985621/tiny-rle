f=require('fs'),p=f.globSync('/input/*')+''
f.writeFileSync(p.replace(/in/g,'out'),(f.readFileSync(p)+'').replace(/.*\n/,'').replace(/(\w)\1*/g,(a,b)=>a.length+b))
