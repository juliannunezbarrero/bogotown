// Los vacíos junto a la Línea 1 tienen piso y obra, y nada pisa calzadas, troncal ni pilas.
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {sectoresMetro,datosSectorMetro} from '../dist/metro.js'
import {invasionTM} from '../dist/carrilTM.js'
const RAIZ=new URL('../',import.meta.url),{hypot,min,max,floor}=Math
const celdas=new Map(),leer=id=>{
 if(!celdas.has(id)){let d=null;for(const s of ['','norte/','urbana/']){const f=new URL(`dist/ciudad/${s}${id}.bin`,RAIZ);if(existsSync(f)){d=JSON.parse(gunzipSync(readFileSync(f)));break}}celdas.set(id,d)}
 return celdas.get(id)
}
const de=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const dentro=(x,z,r)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)s=!s}return s}
// 1. Cada vacío del recorrido quedó con piso propio.
const {lotes}=JSON.parse(readFileSync(new URL('source/metro/lotes.json',RAIZ)))
const sinPiso=lotes.filter(({punto:[x,z]})=>{
 for(const [a,b] of [[0,0],[-150,0],[150,0],[0,-150],[0,150]])for(const zona of leer(de(x+a,z+b))?.[2]??[]){
  if(zona[3]!=='metro')continue
  const r=zona[1].map(q=>q.map(v=>v/10));if(dentro(x,z,r)||r.some(([X,Z])=>hypot(X-x,Z-z)<14))return false
 }
 return true
})
// Estos cuatro quedan dentro de otro lote de la lista, o entre las cebras de una estación.
const juntos=new Set([27,395,425,414,419,434])
assert.deepEqual(sinPiso.filter(l=>!juntos.has(l.id)).map(l=>[l.id,l.tipo,...l.punto]),[],'Vacíos sin llenar junto al metro')
// 2. Piezas: libres de calzadas, carriles de TransMilenio y pilas; y repartidas, no amontonadas en un sector.
const {piezasEnSector,obstaculosObrasMetro}=await import('../dist/metroObras.js'),{obrasEnSector}=await import('../dist/obras.js')
let piezas=0,mayor=0;const tipos=new Set(),malas=[]
for(const id of new Set([...sectoresMetro,...lotes.map(l=>de(...l.punto))])){
 const lista=piezasEnSector(id),d=leer(id);piezas+=lista.length;mayor=max(mayor,lista.length);for(const p of lista)tipos.add(p.tipo)
 const ejes=(d?.[0]??[]).flatMap(([w,,,p])=>p.slice(1).map((q,i)=>[p[i][0]/10,p[i][1]/10,q[0]/10,q[1]/10,w/100]))
 obstaculosObrasMetro(id,r=>{
  const cx=r.reduce((s,p)=>s+p[0],0)/4,cz=r.reduce((s,p)=>s+p[1],0)/4
  for(const [x,z] of [...r,[cx,cz]]){
   if(invasionTM(x,z,.1))malas.push(['troncal',id,x,z])
   for(const [a,b,c,e,w] of ejes){const l=(c-a)**2+(e-b)**2||1,t=max(0,min(1,((x-a)*(c-a)+(z-b)*(e-b))/l));if(hypot(x-a-t*(c-a),z-b-t*(e-b))<w)malas.push(['calzada',id,x,z])}
  }
  for(const p of datosSectorMetro(id)?.pilas??[])if(dentro(p.x,p.z,r))malas.push(['pila',id,p.x,p.z])
 })
 assert.ok(obrasEnSector(id))
}
assert.deepEqual(malas.slice(0,8),[],malas.length+' piezas mal puestas')
assert.ok(piezas>1500&&tipos.size>=16&&mayor<160,`${piezas} piezas, ${tipos.size} tipos, ${mayor} en el sector más cargado`)
// 3. Lo que cuesta dibujarlas: triángulos por sector en cada nivel, y nada de lejos.
const {dibujarObrasMetro}=await import('../dist/metroObras.js'),{sectoresObrasMetro}=await import('../dist/metroObras.js')
const caras=[0,0,0]
for(const id of sectoresObrasMetro)for(const n of [0,1,2]){
 let t=0;for(const _ of dibujarObrasMetro({face(m,p){assert.ok(p.flat().every(Number.isFinite));assert.equal(m,'solid');t+=p.length-2}},id,n,()=>0)){}
 caras[n]=max(caras[n],t)
}
assert.equal(caras[0],0);assert.ok(caras[1]<9000&&caras[2]<26000,'Triángulos por sector '+caras)
console.log(`Vacíos del metro: ${lotes.length} revisados, ${piezas} piezas de ${tipos.size} tipos; máximo ${mayor} piezas y ${caras.join('/')} triángulos por sector (lejos/medio/cerca)`)
