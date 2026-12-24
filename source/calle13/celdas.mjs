// Quita de las celdas la laguna de la curva del Fucha (OSM 403931523), hoy rellena de escombro y pasto: la ortoimagen de 2025 no
// muestra agua. Quedaba plana sobre un suelo que sube 5 m y desde el aire parecía flotar.   node source/calle13/celdas.mjs   (repetible)
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
let quitadas=0
for(const id of ['-31_24','-32_24']){
 const f=new URL(`../../dist/ciudad/urbana/${id}.bin`,import.meta.url),d=JSON.parse(gunzipSync(readFileSync(f))),n=d[2].length
 d[2]=d[2].filter(([t,r])=>!(t===3&&r.every(([x,z])=>x>=-81020&&x<=-79630&&z>=59420&&z<=60550)))
 if(d[2].length<n){quitadas+=n-d[2].length;writeFileSync(f,gzipSync(JSON.stringify(d),{level:9}))}
}
console.log('zonas de agua quitadas:',quitadas)
