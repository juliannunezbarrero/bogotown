// Fachada vecina de Socoda: una sola huella, tres niveles y sin invadir vías.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {dibujar,sustituye} from '../dist/claudia72.js'

const cargar=id=>JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
const d=cargar('-24_4'),predio=d[1].find(p=>p[0]===2208204417)
assert.ok(predio)
predio[3]=predio[3].map(([x,z])=>[x/10,z/10])
assert.ok(sustituye(predio[0],'-24_4'))
assert.ok(!sustituye(predio[0],'-23_4'))
const vias=[...d[0],...cargar('-23_4')[0]].map(v=>[v[0],v[3].map(([x,z])=>[x/10,z/10])])
function distancia(x,z,[ancho,r]){
 let menor=Infinity
 for(let i=1;i<r.length;i++){
  const [a,c]=r[i-1],[A,C]=r[i],u=A-a,v=C-c,t=Math.max(0,Math.min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)))
  menor=Math.min(menor,Math.hypot(x-a-t*u,z-c-t*v)-ancho/100)
 }
 return menor
}
for(const n of [0,1,2]){
 const caras=[],b={face:(m,p,c,uv)=>caras.push([m,p,c,uv])}
 Array.from(dibujar(b,{id:'-24_4'},n,{1:[predio]},()=>0,T))
 assert.ok(caras.length>6&&caras.length<300,'geometría acotada para nivel '+n)
 assert.ok(caras.some(([m,,c])=>m==='solid'&&c===0xe0eef2),'muro blanco azulado')
 for(const [m,p] of caras){
  assert.ok((m==='solid'||m==='glass')&&p.length>=3)
  for(const [x,y,z] of p){
   assert.ok(Number.isFinite(x)&&Number.isFinite(y)&&Number.isFinite(z))
   assert.ok(vias.every(v=>distancia(x,z,v)>.1),'fachada fuera de la calzada')
  }
 }
 if(n===2){
  assert.ok(caras.some(([m,,,uv])=>m==='glass'&&uv?.length===8),'vitrinas con reflejo')
  assert.ok(caras.some(([m,p,c])=>m==='solid'&&p.length===3&&c===0x252b2b),'ventanas en arco')
 }
}
