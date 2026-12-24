import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {dibujar,sustituye} from '../dist/salitre.js'

const directorio=new URL('../dist/ciudad/urbana/',import.meta.url)
const celdas=readdirSync(directorio).filter(n=>{
 const [i,j]=n.replace(/\.bin$/,'').split('_').map(Number)
 return i>=-23&&i<=-10&&j>=15&&j<=27
})
// El conjunto Avenida Parque (-18_18) lo dibuja salitreBConjuntos.js y lo revisa prueba_salitreB.mjs.
const hitos={
 '-18_21':[[-4657,5322],1,3]
}
const ids=new Set(),comparar=new Map()
let celdasDibujadas=0,elementos=0,pasos=0,tiradas=0
for(const archivo of celdas){
 const t={id:archivo.replace(/\.bin$/,'')}
 const d=JSON.parse(gunzipSync(readFileSync(new URL(archivo,directorio))))
 for(const ring of [...d[1].map(([, , ,r])=>r),...d[2].map(([,r])=>r)]){
  for(const p of ring){p[0]/=10;p[1]/=10}
 }
 for(const [id] of d[1].filter(([id])=>sustituye(id,t.id,2))){
  assert(!ids.has(id),'Huella duplicada '+id)
  ids.add(id)
 }
 let suma=0
 for(let n=0;n<3;n++){
  let total=0,anterior=0,cerca=0
  const hito=hitos[t.id]
  const registrar=(x,y,z)=>{
   assert([x,y,z].every(Number.isFinite),'Geometría inválida '+t.id)
   assert(x< -2300&&x> -5800&&z>4200&&z<6900&&y> -2&&y<90,'Vértice fuera de Ciudad Salitre '+t.id)
   if(hito&&n>=hito[1]&&Math.hypot(x-hito[0][0],z-hito[0][1])<110&&y>=hito[2])cerca++
  }
  const b={
   face(m,p,c,uv){
    total++
    assert(p.length===3||p.length===4,t.id+' '+m)
    for(const v of p)registrar(...v)
    if(uv)assert.equal(uv.length,p.length*2)
   },
   box(m,c,x,y,z,w,h,d,a=0){
    total++
    assert([w,h,d,a].every(Number.isFinite)&&w>0&&h>0&&d>0)
    registrar(x,y+h*.5,z)
   },
   rod(m,c,a,b,r,s=r,n=6){
    total++
    assert(r>0&&s>0&&n>=3)
    registrar(...a);registrar(...b)
   }
  }
  for(const _ of dibujar(b,t,n,d,(x,z)=>.012*(x+4000)+.008*(z-5200),T)){
   pasos++
   tiradas=Math.max(tiradas,total-anterior)
   anterior=total
  }
  tiradas=Math.max(tiradas,total-anterior)
  if(hito&&n>=hito[1])assert(cerca>0,'Masa ausente en '+t.id+' LOD '+n)
  if(n===2&&hito)comparar.set(t.id,cerca)
  suma+=total
  elementos+=total
 }
 if(suma)celdasDibujadas++
}
for(const hito of Object.keys(hitos))assert(comparar.has(hito),hito)
assert(ids.size>=4) // los demás conjuntos los dibujan salitreA a salitreE, cada uno con su prueba
assert(celdasDibujadas>=4)
assert(tiradas<1800,'Turno excesivo '+tiradas)
console.log({celdas:celdasDibujadas,predios:ids.size,elementos,pasos,maximoPorTurno:tiradas})
