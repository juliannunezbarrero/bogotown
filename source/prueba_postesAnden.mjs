// La gente rodea los postes: rutas reales alrededor del cruce de la 192, con postes en la línea por la que irían.
//   node source/prueba_postesAnden.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {rutaPeatonal} from '../dist/carriles.js'
import {cambios,ponerPostes,tocaPoste} from '../dist/calzadaCerrada.js'
const libre=()=>false
let total=0,chocaban=0,cortas=0
for(const id of ['-10_-39','-10_-38','-9_-38']){
 const d=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
 for(const borde of d[4])for(let i=1;i<borde.length;i++){
  const [x,z]=borde[i-1].map(n=>n/10),[X,Z]=borde[i].map(n=>n/10),L=Math.hypot(X-x,Z-z);if(L<14)continue
  const u=(X-x)/L,v=(Z-z)/L,b=Math.min(L-1.64,31)
  for(const ancho of [.89,1.26,1.63]){
   total++
   // Poste de luz a .79 del sardinel, y una banca más adelante.
   const quitar=ponerPostes([[x+u*8-v*.79,z+v*8+u*.79],[x+u*b*.8-v*.79,z+v*b*.8+u*.79,.6]])
   const choca=r=>{for(let t=r.start;t<=r.fin;t+=.05)if(tocaPoste(r.A+t*u,r.B+t*v,.16))return true;return false}
   if(choca(rutaPeatonal(x,z,u,v,1.64,b,ancho,libre,libre)))chocaban++
   const r=rutaPeatonal(x,z,u,v,1.64,b,ancho,tocaPoste,libre)
   assert.ok(!choca(r),'la ruta atraviesa un poste');if(r.fin-r.start<5.5)cortas++
   quitar();assert.ok(!tocaPoste(x+u*8-v*.79,z+v*8+u*.79,.3),'poste sin retirar')
  }
 }
}
assert.ok(chocaban>total*.3&&cortas<total*.05);assert.equal(cambios.length,total)
console.log(`Postes del andén: ${total} rutas, ${chocaban} los atravesaban, ahora ninguna; ${cortas} se acortan demasiado`)
