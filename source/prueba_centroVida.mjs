// node source/prueba_centroVida.mjs
// Faroles, postes, bolardos y grafitis del núcleo de La Candelaria salen de
// los datos de cada celda, fuera de los predios y lejos de hitos; los muebles
// de los oficios se dibujan con el constructor sin valores inválidos.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {analizarCelda,dibujar,oficios,mobiliarioCeldas} from '../dist/centroVida.js'
import {reemplazosCandelaria} from '../dist/candelaria.js'

const dist=new URL('../dist/',import.meta.url)
const celdas='6_35 6_36 7_33 7_34 7_35 7_36 7_37 8_34 8_35 8_36 8_37 9_33 9_34 9_35 9_36 9_37 10_34 10_35 10_36 10_37'.split(' ')
const metros=r=>{for(const p of r){p[0]/=10;p[1]/=10}}
function dentro(px,pz,r){
 let c=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [xi,zi]=r[i],[xj,zj]=r[j]
  if((zi>pz)!==(zj>pz)&&px<(xj-xi)*(pz-zi)/(zj-zi)+xi)c=!c
 }
 return c
}
const hitos=new Set(Object.values(reemplazosCandelaria).flat())
const total={faroles:0,postes:0,bolardos:0,grafitis:0}
let caras=0
for(const id of celdas){
 let d
 for(const carpeta of ['urbana','norte']){
  try{d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+carpeta+'/'+id+'.bin',dist))));break}
  catch(e){if(e.code!=='ENOENT')throw e}
 }
 assert.ok(d,'Falta el sector '+id)
 for(const v of d[0])metros(v[3])
 for(const p of d[1])metros(p[3])
 const r=analizarCelda(id,d)
 // El primer armado con tiempo limitado debe coincidir con el inventario
 // y ceder el hilo antes de publicar el mobiliario definitivo.
 mobiliarioCeldas.delete(id)
 const loteVacio={face(){},box(){},rod(){}}
 let pasos=0
 for(const _ of dibujar(loteVacio,{id},1,d))pasos++
 assert.deepEqual(mobiliarioCeldas.get(id),r)
 if(d[1].length>64)assert.ok(pasos>8)
 const primera=mobiliarioCeldas.get(id)
 for(const _ of dibujar(loteVacio,{id},2,d)){}
 assert.equal(mobiliarioCeldas.get(id),primera)

 const [ci,cj]=id.split('_').map(Number)
 for(const tipo of ['faroles','postes','bolardos']){
  const L=r[tipo]
  for(let k=0;k<L.length;k+=4){
   assert.ok(L.slice(k,k+4).every(Number.isFinite),tipo)
   total[tipo]++
   // Dentro de la celda (con margen) y, salvo faroles de pared, fuera de predios.
   assert.ok(Math.abs(L[k]-ci*256)<152&&Math.abs(L[k+1]-(cj*256-115))<152,tipo+' fuera de '+id+' '+L[k]+','+L[k+1])
   if(tipo==='bolardos')for(const p of d[1])assert.ok(!dentro(L[k],L[k+1],p[3]),'bolardo dentro de un predio '+id)
  }
 }
 for(let k=0;k<r.grafitis.length;k+=6){
  total.grafitis++
  const [x,z,,ancho,y,tile]=r.grafitis.slice(k,k+6)
  assert.ok(ancho>=.45&&ancho<=1.05&&y>.6&&y<1.75&&tile>=0&&tile<16)
  assert.ok(x>1880,'grafiti en la plaza o en edificios de gobierno')
  for(const p of d[1])if(hitos.has(p[0]))assert.ok(!dentro(x-.1,z,p[3])&&!dentro(x+.1,z,p[3]))
 }
 for(const n of [0,1,2]){
  const lote={face(m,p,c){assert.equal(m,'solid');assert.match(c,/^#[0-9a-f]{6}$/);for(const v of p)assert.ok(v.every(Number.isFinite));caras++},
   box(m,c,...v){assert.ok(v.every(Number.isFinite));caras+=6},rod(m,c,a,b,r){assert.ok([...a,...b,r].every(Number.isFinite));caras+=5}}
  for(const _ of dibujar(lote,{id},n));
 }
}
console.log(total,'caras de muebles',caras,'oficios',oficios.length)
assert.ok(total.faroles>400&&total.faroles<2000,'faroles '+total.faroles)
assert.ok(total.bolardos>300&&total.bolardos<3000,'bolardos '+total.bolardos)
assert.ok(total.grafitis>200&&total.grafitis<1500,'grafitis '+total.grafitis)
assert.ok(total.postes>5,'postes '+total.postes)
