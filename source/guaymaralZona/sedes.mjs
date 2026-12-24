// Pone en dist/sedes.js las celdas de Guaymaral. Correr después de campo.py y campus.py.
import {readFileSync,writeFileSync} from 'node:fs'
const {celdasZona}=await import('../../dist/guaymaralZona.js'),F=new URL('../../dist/sedes.js',import.meta.url),marca="import('./guaymaralZona.js')"
const linea=" [enCeldas('"+[...celdasZona].sort().join(' ')+"'),()=>"+marca+",'dibujar'],",l=readFileSync(F,'utf8').split('\n').filter(q=>!q.includes(marca)&&!q.includes('// Potreros, vías rurales, colegios y cementerios de Guaymaral'))
const k=l.findIndex(q=>q.includes("import('./guaymaral.js')"));l.splice(k+1,0,' // Potreros, vías rurales, colegios y cementerios de Guaymaral (source/guaymaralZona).',linea)
writeFileSync(F,l.join('\n'));console.log(celdasZona.length,'celdas')
