// node source/prueba_boyaca.mjs
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {altura,cargarRelieve,cargarPagina} from '../dist/relieve.js'
import {grupoRincon,tablerosBoyaca,arboladoOnce} from '../dist/boyaca.js'
import {apoyosViaducto,offsetPuente,viaductos} from '../dist/viaductos.js'
import {asignarNiveles} from '../dist/desniveles.js'

const archivo=s=>readFile(new URL('../dist/'+s,import.meta.url))
globalThis.requestAnimationFrame=setImmediate
globalThis.fetch=async s=>new Response(await archivo(s))
await cargarRelieve()
await cargarPagina(-4350,-1900)
const largos=[],extremos=new Map()
for(const [,,,,,,,eje] of tablerosBoyaca){
 let l=0
 for(let i=1;i<eje.length;i++){
  const [x,z]=eje[i-1],[X,Z]=eje[i]
  l+=Math.hypot(X-x,Z-z)
 }
 largos.push(l)
 for(const p of [eje[0],eje.at(-1)])if(p[2]>0)extremos.set(String(p),1+(extremos.get(String(p))||0))
}
assert.deepEqual([...extremos.values()],[3,3])
const puentes=[largos[0]+largos[2],largos[1]+largos[3],largos[6]]
for(const [i,l] of puentes.entries())assert.ok(Math.abs(l-[260,260,281][i])<1)
const escena=new T.Scene()
await viaductos(T,escena,altura).preparar(-4350,-1900)
escena.updateMatrixWorld()
const mallas=escena.children[0].children.filter(m=>m.name.startsWith(grupoRincon))
assert.equal(mallas.length,7)
const rayos=new T.Raycaster(),arriba=new T.Vector3(0,1,0)
let elevados=0,genericos=0,minimo=Infinity,cortes=0
const apoyos=apoyosViaducto.filter(a=>a.seccion)
assert.equal(apoyos.length,tablerosBoyaca.reduce((n,t)=>n+t[8].length,0))
for(const id of ['-17_-7','-17_-6','-16_-7']){
 const d=JSON.parse(gunzipSync(await archivo('ciudad/norte/'+id+'.bin')))
 asignarNiveles(d[0],id)
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 genericos+=d[3].length
 arboladoOnce(id,d)
 genericos-=d[3].length
 for(const [cm,,nombre,eje,,,nivel] of d[0]){
  if(nivel>0)elevados++
  if(nombre!=='Avenida Carrera 72')continue
  assert.ok(!nivel)
  for(let j=1;j<eje.length;j++){
   const [x,z]=eje[j-1].map(v=>v/10),[X,Z]=eje[j].map(v=>v/10)
   const pasos=Math.ceil(Math.hypot(X-x,Z-z)*2)
   for(let k=0;k<pasos;k++){
    const a=x+(X-x)*k/pasos,b=z+(Z-z)*k/pasos
    for(const p of apoyos)assert(Math.hypot(a-p.x,b-p.z)>cm/100+.78,'Pila sobre calzada '+a+', '+b)
    assert.equal(offsetPuente(a,b,Math.atan2(X-x,z-Z),0),0)
    rayos.set(new T.Vector3(a,altura(a,b)+.188,b),arriba)
    const [hit]=rayos.intersectObjects(mallas,false)
    if(hit){minimo=Math.min(minimo,hit.distance);cortes++}
   }
  }
 }
}
assert.equal(elevados,15)
assert.ok(genericos>0&&cortes>70&&minimo>4.5,JSON.stringify({genericos,cortes,minimo}))
console.log({puentes,apoyos:apoyos.length,elevados,genericos,cortes,minimo})
