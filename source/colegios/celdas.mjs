// Pone en dist/sedes.js las celdas que toca cada colegio. Correr después de trazo.py.
import {readFileSync,writeFileSync} from 'node:fs'
const {celdasColegios}=await import('../../dist/colegiosNorte.js'),F=new URL('../../dist/sedes.js',import.meta.url),s=readFileSync(F,'utf8')
const t=s.split('\n').map(l=>l.includes("import('./colegiosNorte.js')")?l.replace(/enCeldas\('[^']*'\)/,"enCeldas('"+[...celdasColegios].sort().join(' ')+"')"):l).join('\n')
writeFileSync(F,t);console.log(celdasColegios.size,'celdas')
