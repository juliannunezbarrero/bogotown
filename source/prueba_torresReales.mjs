// node source/prueba_torresReales.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {torresIndice} from '../dist/torresIndice.js'
import {torresReales} from '../dist/torresReales.js'
import {torresLejanas} from '../dist/torresLejanas.js'
globalThis.fetch=async u=>{const b=readFileSync(new URL('../dist/'+u.split('?')[0],import.meta.url));return new Response(b)}
const mats=new Proxy({},{get:(o,k)=>o[k]??=new T.MeshBasicMaterial()}),scene=new T.Scene(),puestos=[],quitados=[]
const reales=torresReales({T,scene,mats,registrar:l=>puestos.push(l),olvidar:l=>quitados.push(l)})
// Cada bloque: índices dentro de rango, ocultar vacía sólo su torre y volver la restaura.
const ids=new Set();let tris=0
for(const b of torresIndice){
 const n=puestos.length,x=(b[0]+.5)*2048,z=(b[1]+.5)*2048
 for(let k=0;k<400&&![...reales.montados].some(([q,l])=>q===b&&l);k++){reales.actualizar(x+(k&1)*200,z,true);await new Promise(r=>setTimeout(r,2))}
 const l=reales.montados.get(b);assert.ok(l,'No montó '+b)
 assert.ok(puestos.length>n||puestos.includes(l))
 for(const id of l.ids){assert.ok(!ids.has(id),'repetida '+id);ids.add(id)}
 const suma=()=>l.mallas.reduce((s,m)=>s+m.geometry.index.array.reduce((a,v)=>a+v,0),0),todo=suma()
 for(const m of l.mallas){const p=m.geometry.attributes.position;tris+=m.geometry.index.count/3
  assert.ok(m.geometry.index.array.every(i=>i<p.count));assert.ok(p.array.every(Number.isFinite))
  assert.ok(m.geometry.boundingBox.max.y<700&&Math.abs(m.geometry.boundingBox.min.x)<2500)}
 l.cambio[0]=-.001;l.marcar(0);assert.ok(suma()<todo);l.cambio[0]=.001;l.marcar(0);assert.equal(suma(),todo)
}
assert.ok(ids.size>280,'torres '+ids.size)
// Las del horizonte sin foto llevan su modelo.
const {santuarios}=await import('../dist/santuariosLejanos.js') // traen su propia forma en la malla lejana
const foto=new Set(santuarios.map(s=>s.id)),{fachadasIndice}=await import('../dist/fachadasIndice.js')
for(const [i,j] of fachadasIndice){let b=readFileSync(new URL(`../dist/edificios/lejos/${i}_${j}.bin`,import.meta.url));if(b[0]===31)b=gunzipSync(b);for(let k=0;k<b.length;k+=80)foto.add(b.readUInt32LE(k))}
for(const id of torresLejanas(T,()=>0,()=>({color:new T.Color(),azotea:0})).registro.keys())assert.ok(foto.has(id)||ids.has(id),'Sin modelo lejano '+id)
reales.actualizar(0,0,false);assert.equal(scene.children.length,0);assert.equal(quitados.length,puestos.length)
console.log({bloques:torresIndice.length,torres:ids.size,tris})
