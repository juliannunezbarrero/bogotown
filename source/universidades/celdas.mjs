// Pone en dist/sedes.js las celdas que tocan los linderos. Idempotente: node source/universidades/celdas.mjs
import {readFileSync,writeFileSync} from 'node:fs'
import {celdasUniversidades} from '../../dist/universidadesNorte.js'
const f=new URL('../../dist/sedes.js',import.meta.url),s=readFileSync(f,'utf8'),linea=" [enCeldas('"+[...celdasUniversidades].sort().join(' ')+"'),()=>import('./universidadesNorte.js'),'dibujar'],\n"
const vieja=/ \[enCeldas\('[^']*'\),\(\)=>import\('\.\/universidadesNorte\.js'\),'dibujar'\],\n/
const ancla=" [t=>t==='-3_17'||t==='-4_16',()=>import('./campin.js'),'dibujar'],\n"
if(!vieja.test(s)&&!s.includes(ancla))throw Error('No encuentro dónde poner la línea en sedes.js')
writeFileSync(f,vieja.test(s)?s.replace(vieja,linea):s.replace(ancla," // Universidades del norte (source/universidades/trazo.py).\n"+linea+ancla))
console.log(celdasUniversidades.size,'celdas')
