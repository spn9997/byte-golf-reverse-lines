const t=require('fs').readFileSync(0,'utf8')
process.stdout.write(t.replace(/.*/g,s=>[...s].reverse().join('')))
