// Conjuntos del sur (dist/conjuntosSur.js): se dibujan en los tres niveles, cambian sólo sus predios,
// tienen letrero hacia la calle y no se meten a ninguna vía.
//   node source/prueba_conjuntosSur.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p),dist)))
const M=await import('../dist/conjuntosSur.js')
const materiales=new Set(['ladrilloFoto','solid','glass','rotulosConjuntos'])
const bloques=[...M.PUNTA,...M.PLAZUELA,M.PARQUEADERO],mats={rotulosConjuntos:{}}
for(const id of new Set(bloques.map(q=>q[0]))){
 const d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/urbana/'+id+'.bin',dist))))
 for(const [,predio] of bloques.filter(q=>q[0]===id)){assert.ok(d[1].some(p=>p[0]===predio),id+' '+predio);assert.ok(M.sustituye(predio,id))}
 const [i,j]=id.split('_').map(Number);await cargarPagina(i*256,j*256-115)
 const vias=d[0].filter(v=>v[1]>0&&!/servicio/.test(v[2])).flatMap(v=>v[3].slice(1).map((q,k)=>[v[3][k],q,v[0]/100]))
 const tris=[];let letreros=0
 for(const n of[0,1,2]){
  const caras=[],b={face(m,p,c,uv){
   assert.ok(materiales.has(m),m);assert.ok(p.length===3||p.length===4);assert.ok(p.flat().every(Number.isFinite));assert.ok(!uv||uv.length===p.length*2)
   if(m==='rotulosConjuntos')letreros++
   caras.push(p)
  }}
  for(const _ of M.dibujar(b,{id},n,d,altura,T,mats));
  tris.push(caras.reduce((s,p)=>s+p.length-2,0))
  for(const p of caras)for(const [x,,z] of p)for(const [a,c,w] of vias){
   const u=(c[0]-a[0])/10,v=(c[1]-a[1])/10,k=Math.max(0,Math.min(1,((x-a[0]/10)*u+(z-a[1]/10)*v)/(u*u+v*v||1)))
   assert.ok(Math.hypot(x-a[0]/10-u*k,z-a[1]/10-v*k)>w/2,'sobre la vía '+[x,z].map(Math.round))
  }
 }
 assert.ok(tris[0]<tris[1]&&tris[1]<tris[2]&&tris[2]<45000,id+' triángulos '+tris)
 console.log(id,'triángulos',tris.join(' / '),'letreros',letreros)
}
