// node source/prueba_nqs9226.mjs
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFileSync,existsSync} from 'node:fs'
import * as T from '../dist/three.module.min.js'
import {nqs} from '../dist/nqsDatos.js'
import * as anden from '../dist/nqsAnden.js'
import * as centro from '../dist/nqsCentro.js'
const leer=id=>{
 const f=['','norte/','urbana/'].map(s=>new URL(`../dist/ciudad/${s}${id}.bin`,import.meta.url)).find(existsSync)
 const d=JSON.parse(gunzipSync(readFileSync(f)))
 for(const v of d[0])for(const r of v[3]){r[0]/=10;r[1]/=10}
 for(const p of d[1])for(const r of p[3]){r[0]/=10;r[1]/=10}
 for(const a of d[3]){a[0]/=10;a[1]/=10}
 return d
}
const dseg=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return Math.hypot(x-a[0]-t*u,z-a[1]-t*v)}
let caras,arriba
const cuenta={}
const b=limite=>({
 face(m,p,c,uv){
  caras++;cuenta[m]=(cuenta[m]??0)+1
  assert.ok(p.every(v=>v.every(Number.isFinite)),'vértice no finito')
  assert.ok(typeof c==='number'||typeof c==='string')
  assert.ok(!uv||uv.length===2*p.length&&uv.every(Number.isFinite),'UV')
  if(limite)assert.ok(limite(p[0][0],p[0][2]),'geometría lejos del predio '+p[0])
  for(const v of p)arriba=Math.max(arriba,v[1])
 },
 box(m,c,...v){caras+=6;assert.ok(v.every(Number.isFinite))},
 rod(m,c,p,q){caras+=5;assert.ok([...p,...q].every(Number.isFinite))}
})
const total=[0,0,0]
let invadidos=0
for(const id of anden.celdasNqs){
 const d=leer(id),vias=[]
 for(const v of d[0])if(!v[6])for(let k=1;k<v[3].length;k++)vias.push([v[3][k-1],v[3][k],v[0]/100])
 const enVia=(x,z,m)=>vias.some(([a,c,w])=>dseg(x,z,a,c)<w-m)
 for(const f of nqs[id].f)for(const p of anden.panos(f)){
  const c=[0,1].map(k=>p.reduce((s,q)=>s+q[k],0)/4)
  if(enVia(...c,.1))invadidos++
 }
 for(const [x,z] of [...nqs[id].a,...nqs[id].m.map(m=>m.slice(1))])assert.ok(!enVia(x,z,-.8),`${id}: árbol o mueble en calzada ${x},${z}`)
 const antes=d[3].length;anden.arboladoOnce(id,d);assert.ok(d[3].length>=antes)
 anden.murosInstitucionales(id,(...r)=>assert.ok(r.length===5&&r.every(Number.isFinite)))
 for(const n of [0,1,2]){caras=0;arriba=0;for(const _ of anden.dibujar(b(),{id},n));total[n]+=caras;assert.ok(caras>0&&arriba<4)}
}
assert.equal(invadidos,0,'franjas sobre calzada')
console.log('andenes: caras por nivel',total)
for(const id of centro.celdasNqsCentro){
 const d=leer(id),ids=Object.keys(centro.edificiosNqs[id]).map(Number)
 const propios=d[1].filter(p=>centro.sustituye(p[0],id))
 assert.equal(propios.length,ids.length,'predios de '+id)
 const puntos=propios.flatMap(p=>p[3])
 centro.arboladoOnce(id,d)
 centro.murosInstitucionales(id,(...r)=>assert.ok(r.every(Number.isFinite)))
 const linea=[]
 for(const n of [0,1,2]){
  caras=0;arriba=0
  for(const _ of centro.dibujar(b((x,z)=>puntos.some(q=>Math.hypot(q[0]-x,q[1]-z)<55)),{id},n,d,()=>2550,T));
  linea.push(caras)
 }
 console.log(id,Object.values(centro.edificiosNqs[id]).join(),'caras',linea.join('/'),'alto',arriba.toFixed(1))
 assert.ok(linea[0]>=6&&linea[0]<=linea[2]&&linea[2]<9000,'presupuesto de '+id)
}
for(const m of Object.keys(cuenta))assert.ok(['solid','glass','steel','brick','grass','pavers','paving','cement','road','rotulosNqs'].includes(m),'material nuevo '+m)
console.log('NQS 92–26: predios, franjas, geometría y materiales correctos')
