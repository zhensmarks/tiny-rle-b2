const f=require('fs'),I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',d=f.readdirSync(I)[0]
f.writeFileSync(O+'/'+d.replace('.in','.out'),f.readFileSync(I+'/'+d,'utf8').trim().split('\n').slice(1).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n'))
