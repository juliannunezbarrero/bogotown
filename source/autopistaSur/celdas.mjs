// Pone en dist/sedes.js las celdas que usa la Autopista Sur.
import {readFileSync,writeFileSync} from 'node:fs'
const f=new URL('../../dist/sedes.js',import.meta.url),s=readFileSync(f,'utf8'),{celdasAutopista}=await import('../../dist/autopistaSur.js')
const n=s.replace(/enCeldas\('[^']*'\),\(\)=>import\('\.\/autopistaSur\.js'\)/,"enCeldas('"+celdasAutopista.join(' ')+"'),()=>import('./autopistaSur.js')")
if(n!==s)writeFileSync(f,n)
console.log(celdasAutopista.length,'celdas')
