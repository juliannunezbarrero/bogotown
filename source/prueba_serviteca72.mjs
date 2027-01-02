// Fachadas de la Serviteca y sus vecinas: huellas, detalle y calzada.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {dibujar,sustituye} from '../dist/serviteca72.js'
import {redondearAndenServiteca} from '../dist/calle72OccidenteDatos.js'
import {bordillosEnSuperficie} from '../dist/desniveles.js'
const d=JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/urbana/-23_4.bin',import.meta.url))))
const ids=[2208691956,2208691955,2208691954]
const predios=ids.map(id=>d[1].find(p=>p[0]===id))
for(const p of predios){assert.ok(p);p[3]=p[3].map(([x,z])=>[x/10,z/10]);assert.ok(sustituye(p[0],'-23_4'))}
assert.ok(!sustituye(ids[0],'-24_4'))
assert.ok(!sustituye(2208691957,'-23_4'))
const vias=d[0].filter(v=>v[2]==='Avenida Calle 72').map(v=>[v[0],v[3].map(([x,z])=>[x/10,z/10])])
function distancia(x,z,[ancho,r]){
 let menor=Infinity
 for(let i=1;i<r.length;i++){
  const [a,c]=r[i-1],[A,C]=r[i],u=A-a,v=C-c,t=Math.max(0,Math.min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)))
  menor=Math.min(menor,Math.hypot(x-a-t*u,z-c-t*v)-ancho/100)
 }
 return menor
}
let anterior=0
for(const n of [0,1,2]){
 const caras=[],b={face:(m,p,c)=>caras.push([m,p,c])}
 Array.from(dibujar(b,{id:'-23_4'},n,{1:predios},()=>0,T))
 assert.ok(caras.length>anterior&&caras.length<400);anterior=caras.length
 for(const color of [0x713c30,0xd48a35,0x295b35])assert.ok(caras.some(([, ,c])=>c===color))
 for(const [m,p] of caras){
  assert.ok(m==='solid'||m==='glass')
  for(const [x,y,z] of p){assert.ok(Number.isFinite(x)&&Number.isFinite(y)&&Number.isFinite(z));assert.ok(vias.every(v=>distancia(x,z,v)>.1),'fuera de la calzada')}
 }
 assert.equal(caras.filter(([m])=>m==='glass').length,n===2?7:0,'cristales sólo de cerca')
 assert.equal(caras.filter(([m,,c])=>m==='glass'&&c===0x819596).length,n===2?3:0,'ventanales superiores de la serviteca')
 assert.ok(caras.every(([, ,c])=>c!==0xb88b58&&c!==0x774d35),'sin mesas ni sillas')
 assert.equal(caras.filter(([, ,c])=>c===0x495f65).length,n===2?1:0,'carro dentro de la serviteca')
 if(n){
  const piso=caras.find(([, ,c])=>c===0x77766d)[1],r=predios[0][3]
  const dentro=([x,,z])=>{
   let si=false
   for(let i=0,j=r.length-1;i<r.length;j=i++){
    const [a,b]=r[i],[c,d]=r[j]
    if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)si=!si
   }
   return si
  }
  assert.ok(piso.every(dentro),'el piso del taller no atraviesa las medianeras')
 }
}
const bordes=bordillosEnSuperficie(d[4],'-23_4',d[8])
const suelo={4:bordes.map(r=>r.map(([x,z])=>[x/10,z/10]))}
const original=suelo[4].map(r=>r.length)
redondearAndenServiteca(suelo)
assert.equal(suelo[4].filter((r,i)=>r.length===original[i]+6).length,1,'redondea sólo una esquina')
const esquina=suelo[4].flat().filter(([x,z])=>Math.hypot(x+5942.7,z-904.1)<3.01)
assert.equal(esquina.length,7)
assert.ok(esquina.every(([x,z])=>Number.isFinite(x)&&Number.isFinite(z)))
