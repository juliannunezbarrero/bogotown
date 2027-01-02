// Socoda: los tres niveles sustituyen el mismo predio y quedan fuera de la vía.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {dibujar,sustituye} from '../dist/socoda72.js'

const d=JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/urbana/-23_4.bin',import.meta.url))))
for(const via of d[0])via[3]=via[3].map(([x,z])=>[x/10,z/10])
const predio=d[1].find(p=>p[0]===2208691999)
assert.ok(predio)
predio[3]=predio[3].map(([x,z])=>[x/10,z/10])
assert.ok(sustituye(predio[0],'-23_4'))
assert.ok(!sustituye(predio[0],'-24_4'))
const vias=d[0].filter(v=>['Avenida Calle 72','Transversal 83'].includes(v[2]))
function distancia(x,z,via){
 let menor=Infinity
 for(let i=1;i<via[3].length;i++){
  const [a,c]=via[3][i-1],[A,C]=via[3][i],u=A-a,v=C-c
  const t=Math.max(0,Math.min(1,((x-a)*u+(z-c)*v)/(u*u+v*v||1)))
  menor=Math.min(menor,Math.hypot(x-a-t*u,z-c-t*v)-via[0]/100)
 }
 return menor
}
for(const n of [0,1,2]){
 const caras=[],b={face:(m,p,c,uv)=>caras.push([m,p,c,uv])}
 Array.from(dibujar(b,{id:'-23_4'},n,{1:[predio]},()=>0,T))
 assert.ok(caras.length>8&&caras.length<500,'dibujo acotado en nivel '+n)
 assert.ok(caras.every(([m,p])=>(m==='solid'||m==='glass')&&p.length>=3))
 for(const [,p] of caras)for(const [x,y,z] of p){
  assert.ok(Number.isFinite(x)&&Number.isFinite(y)&&Number.isFinite(z))
  assert.ok(vias.every(v=>distancia(x,z,v)>.15),'edificio fuera de la vía')
 }
 if(n)assert.ok(caras.some(([, ,c])=>c===0xa52b3b),'aviso rojo de Socoda')
 if(n===2){
  assert.ok(caras.some(([m,,,uv])=>m==='glass'&&uv?.length===8),'cristales con reflejo y UV')
  assert.ok(caras.filter(([m,,c])=>m==='solid'&&c===0x1d2426).length>=4,'pilares de la planta baja')
  assert.ok(caras.filter(([m,,c])=>m==='solid'&&c===0x303638).length>=8,'cantos de los pilares')
 }else assert.ok(caras.every(([m])=>m!=='glass'),'sin vidrio reflectivo a distancia')
}
