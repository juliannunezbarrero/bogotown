// Jardín infantil: huella, torres y separación de la calzada.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {dibujar,sustituye} from '../dist/travesuras72.js'
const cargar=id=>JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
const d=cargar('-24_4'),predio=d[1].find(p=>p[0]===2208204434)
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
let anterior=0
for(const n of [0,1,2]){
 const caras=[],b={face:(...a)=>caras.push(a)}
 Array.from(dibujar(b,{id:'-24_4'},n,{1:[predio]},()=>0,T))
 assert.ok(caras.length>anterior&&caras.length<300);anterior=caras.length
 assert.equal(caras.filter(([,p,c])=>p.length===3&&c===0x425ca4).length,3,'tres remates azules')
 assert.equal(caras.filter(([m])=>m==='glass').length,n===2?2:0)
 for(const [m,p] of caras){
  assert.ok(m==='solid'||m==='glass')
  for(const [x,y,z] of p){assert.ok(Number.isFinite(x)&&Number.isFinite(y)&&Number.isFinite(z));assert.ok(vias.every(v=>distancia(x,z,v)>.1),'fuera de la calzada')}
 }
}
