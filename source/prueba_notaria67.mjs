// Notaría: tres niveles de detalle, cuatro pisos de vidrio y toldo fuera de la vía.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {dibujar,sustituye} from '../dist/notaria67.js'
const d=JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/urbana/-23_4.bin',import.meta.url))))
const predio=d[1].find(p=>p[0]===2208691887)
assert.ok(predio)
predio[3]=predio[3].map(([x,z])=>[x/10,z/10])
assert.ok(sustituye(predio[0],'-23_4'))
assert.ok(!sustituye(predio[0],'-24_4'))
assert.ok(!sustituye(2208691886,'-23_4'),'devuelve el predio anterior a su edificio original')
const vias=d[0].map(v=>[v[0],v[3].map(([x,z])=>[x/10,z/10])])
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
 const caras=[],b={face:(...a)=>caras.push(a)}
 Array.from(dibujar(b,{id:'-23_4'},n,{1:[predio]},()=>0,T))
 assert.ok(caras.length>anterior&&caras.length<250);anterior=caras.length
 assert.equal(caras.filter(([m])=>m==='glass').length,n===2?5:0,'cuatro pisos y vitrina de vidrio')
 assert.equal(caras.filter(([, ,c])=>c===0x96353d).length,n?1:0,'toldo principal')
 for(const [m,p] of caras){
  assert.ok(m==='solid'||m==='glass')
  for(const [x,y,z] of p){assert.ok(Number.isFinite(x)&&Number.isFinite(y)&&Number.isFinite(z));assert.ok(vias.every(v=>distancia(x,z,v)>.1),'fuera de la calzada')}
 }
}
