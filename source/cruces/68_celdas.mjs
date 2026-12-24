// Área peatonal de la isla de la Diagonal 22A, que pisaba el carril occidental de la 68. Idempotente.
//   node source/cruces/68_celdas.mjs      (antes de 68.mjs; reescribe dist/ciudad/urbana/-16_23.bin)
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
const {celda,tipo,era,queda}=JSON.parse(readFileSync(new URL('datos/68.json',import.meta.url))).zonas
const ruta=new URL(`../../dist/ciudad/urbana/${celda}.bin`,import.meta.url),d=JSON.parse(gunzipSync(readFileSync(ruta)))
const igual=(a,b)=>JSON.stringify(a)===JSON.stringify(b),zona=d[2].find(z=>z[0]===tipo&&(igual(z[1],era)||igual(z[1],queda)))
if(!zona)throw Error('No está el área peatonal en '+celda)
if(igual(zona[1],queda))console.log('Isla de la 22A: ya estaba')
else{zona[1]=queda;writeFileSync(ruta,gzipSync(JSON.stringify(d),{level:9}));console.log('Isla de la 22A: corregida')}
