// Santa Cecilia: huella, materiales compartidos y niveles de detalle acotados.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {dibujar,sustituye} from '../dist/santaCecilia72.js'

const d=JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/urbana/-23_4.bin',import.meta.url))))
const predio=d[1].find(p=>p[0]===2208691957)
assert.ok(predio)
predio[3]=predio[3].map(([x,z])=>[x/10,z/10])
assert.ok(sustituye(predio[0],'-23_4'))
assert.ok(!sustituye(predio[0],'-24_4'))
const vias=d[0].filter(v=>v[2]==='Avenida Calle 72')
for(const via of vias)via[3]=via[3].map(([x,z])=>[x/10,z/10])
function distancia(x,z,via){
 let menor=Infinity
 for(let i=1;i<via[3].length;i++){
  const [a,c]=via[3][i-1],[A,C]=via[3][i],u=A-a,v=C-c
  const t=Math.max(0,Math.min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)))
  menor=Math.min(menor,Math.hypot(x-a-t*u,z-c-t*v)-via[0]/100)
 }
 return menor
}
let anterior=0
for(const n of [0,1,2]){
 const caras=[],b={face:(m,p,c,uv)=>caras.push([m,p,c,uv])}
 Array.from(dibujar(b,{id:'-23_4'},n,{1:[predio]},()=>0,T))
 assert.ok(caras.length>8&&caras.length<500,'dibujo acotado')
 assert.ok(caras.length>anterior,'más detalle de cerca')
 anterior=caras.length
 assert.ok(caras.some(([, ,c])=>c===0x1580bc),'fachada azul')
 for(const [m,p] of caras){
  assert.ok((m==='solid'||m==='glass')&&p.length>=3)
  for(const [x,y,z] of p){
   assert.ok(Number.isFinite(x)&&Number.isFinite(y)&&Number.isFinite(z))
   assert.ok(vias.every(v=>distancia(x,z,v)>.15),'edificio fuera de la vía')
  }
 }
 if(n===2)assert.ok(caras.some(([m,,,uv])=>m==='glass'&&uv?.length===8),'cristales con reflejo')
 else assert.ok(caras.every(([m])=>m!=='glass'),'sin cristal reflectivo a distancia')
}
