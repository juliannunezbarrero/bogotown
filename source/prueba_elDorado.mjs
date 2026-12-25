import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {autoReal,prepararAutos,prepararModeloAuto} from '../dist/autosReales.js'
import {offsetPuente,permitePuente} from '../dist/viaductos.js'
import {paradasUrbanas} from '../dist/urbana.js'
import {dibujar,sustituye} from '../dist/elDorado.js'
import * as aire from '../dist/elDoradoAire.js'
import {aLocal} from '../dist/elDoradoPlano.js'
import {bahiasSalidas} from '../dist/elDoradoAccesoVias.js'

const celdas=['-39_10','-38_10','-38_11','-37_10','-35_10','-34_10','-39_11','-44_9']
const cota=(x,z)=>7+.002*(x+9800)+.001*(z-2480)
const fetchOriginal=globalThis.fetch
try{
 globalThis.fetch=async ruta=>new Response(await readFile(new URL('../dist/'+ruta,import.meta.url)))
 await prepararAutos()
 await Promise.all(['cx5','grandi10'].map(prepararModeloAuto))
}finally{globalThis.fetch=fetchOriginal}
assert.ok(autoReal('cx5',false)?.partes.chapa)
const arena=new Map()
const instancias=[]
const predios=new Map()

function inspección(){
 const muestras=[]
 return {
  muestras,
  face(m,p,c){
   assert.ok(p.length>=3&&p.length<=4,m)
   p.forEach(v=>assert.ok(v.length===3&&v.every(Number.isFinite),m))
   muestras.push({m,p,c})
  },
  box(m,c,x,y,z,w,h,d,a=0){
   assert.ok(w>0&&h>0&&d>0,m)
   assert.ok([x,y,z,w,h,d,a].every(Number.isFinite),m)
   muestras.push({m,p:[[x,y,z]],c,w,h,d,a})
  },
  rod(m,c,a,b,r,s=r,n=7){
   assert.ok(a.length===3&&b.length===3&&[...a,...b,r,s,n].every(Number.isFinite),m)
   assert.ok(r>0&&s>0&&n>2,m)
   muestras.push({m,p:[a,b],c})
  }
 }
}

for(const id of celdas){
 const datos=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
 for(const puntos of [...datos[0].map(v=>v[3]),...datos[1].map(r=>r[3]),...datos[2].map(r=>r[1]),datos[3]]){
  for(const punto of puntos){punto[0]/=10;punto[1]/=10}
 }
 const cambios=datos[1].filter(([lote])=>sustituye(lote,id,2))
 // La celda -37_10 sólo conserva su parqueadero: el muelle pasó a elDoradoT1.js.
 assert.ok(cambios.length||id==='-37_10',id)
 predios.set(id,cambios.map(([lote])=>lote))
 const detalle=[]
 for(let n=0;n<=2;n++){
  const b=inspección()
  b.g=new T.Group()
  const pausas=Array.from(dibujar(b,{id},n,datos,cota,T,{})).length
  assert.ok(pausas>0&&b.muestras.length>0||id==='-37_10'&&!n,id)
  for(const [lote] of cambios)assert.ok(sustituye(lote,id,n),id)
  detalle.push({pausas,muestras:b.muestras})
  // ciudad.js lee el material de cada hijo: un grupo aquí impide cargar el juego.
  assert.ok(b.g.children.every(o=>o.isMesh&&o.material),'hijo sin material en '+id)
  if(n===2)instancias.push(...b.g.children)
 }
 arena.set(id,detalle)
}
assert.deepEqual(predios.get('-39_10'),[2202560000])
assert.ok(predios.get('-35_10').includes(2203878914))
assert.deepEqual(predios.get('-44_9'),[2201122305])
assert.equal(sustituye(2202560000,'-38_10',2),false)
assert.equal(sustituye(2202564096,'-39_11',2),false)
const terminal=arena.get('-39_10')
assert.ok(terminal[2].pausas>terminal[0].pausas)
assert.ok(terminal[2].muestras.some(o=>o.m==='cristalFachada'&&o.p.some(([x,y,z])=>x>-9862&&y>6&&z>2443&&z<2532)))
assert.ok(terminal[2].muestras.some(o=>o.w>87&&o.h===.26&&near(o.p[0][1],6.244)))
// Muelles y cubierta de la T1: un solo volumen repartido entre celdas.
const cubierta=['-39_10','-38_10'].flatMap(id=>{const b=inspección();b.g=new T.Group();Array.from(aire.dibujar(b,{id},2,[[],[],[],[]],cota,T,{}));return b.muestras})
assert.ok(aire.sustituye(2203207171,'-37_10',2)&&!sustituye(2203207171,'-37_10',2))
const solares=cubierta.filter(o=>[0x435d71,0x536b7e].includes(o.c)).length
assert.ok(solares>=100,String(solares))
assert.ok(arena.get('-35_10')[2].muestras.some(o=>o.m==='cristalDorado'&&o.p.some(([x,y,z])=>x>-8920&&x<-8770&&y<5&&z>2555)))
assert.ok(arena.get('-38_10')[2].muestras.filter(o=>o.m==='paint'&&o.c===0xcccec8).length>=150)
assert.ok(arena.get('-38_10')[2].muestras.some(o=>o.m==='road'&&o.p.length===4))
assert.ok(arena.get('-38_10')[2].muestras.some(o=>o.m==='paint'&&o.c===0x2f6197))
assert.ok(arena.get('-44_9')[2].muestras.some(o=>o.p.some(([x,y,z])=>near(x,-11316.2)&&near(y,88.9)&&near(z,2206.3))))
assert.ok(arena.get('-44_9')[2].muestras.some(o=>o.m==='glass'&&o.p.some(([,y])=>near(y,83.8))))
const chapa=instancias.filter(m=>/ · (chapa|compacto)$/.test(m.name))
const porModelo=new Map()
assert.ok(chapa.every(m=>m.isInstancedMesh&&m.instanceColor&&m.count>0))
assert.ok(new Set(chapa.map(m=>m.name)).size>=7)
for(const m of instancias){
 // La mancha de contacto es un plano propio, común a todos los modelos.
 if(m.name.endsWith(' · sombra'))continue
 const [,clave,parte]=m.name.split(' · ')
 assert.equal(m.userData.geometriaCompartida,true)
 if(parte==='compacto'){
  const original=autoReal(clave,false).partes
  const g=m.geometry
  if(porModelo.has(clave))assert.equal(g,porModelo.get(clave))
  porModelo.set(clave,g)
  const {position,normal,acabadoDorado}=g.attributes
  let base=0,k=0
  for(const [tipo,pieza] of [original.chapa,original.moldura,original.luna].entries()){
   for(const a of [position,normal]){
    const fuente=pieza.attributes[a===position?'position':'normal']
    for(let i=0;i<fuente.count;i++){
     assert.equal(acabadoDorado.getX(base+i),tipo)
     for(let j=0;j<3;j++)assert.ok(Math.abs(a.getComponent(base+i,j)-fuente.getComponent(i,j))<1e-5)
    }
   }
   for(const indice of pieza.index.array)assert.equal(g.index.getX(k++),base+indice)
   base+=pieza.attributes.position.count
  }
  // Detrás va el nivel medio (autos/medio.bin), con los mismos vértices y unos pocos puntos más.
  const medios=(g.index.count-k)/3
  assert.ok(medios===0||medios>150&&medios<=300,clave+': '+medios+' triángulos de nivel medio')
  continue
 }
 assert.ok(m.geometry===autoReal(clave,false).partes[parte]||
  m.geometry===autoReal(clave,true)?.partes[parte],'No duplicar los búferes de '+m.name)
}
assert.ok(porModelo.size>=7)
const cantidad=chapa.reduce((n,m)=>n+m.count,0)
assert.ok(cantidad>=175&&chapa.length<42,JSON.stringify({cantidad,lotes:chapa.length}))
assert.ok(instancias.some(m=>m.name==='El Dorado · cx5 · rin'&&m.count===4))
const matriz=new T.Matrix4()
for(const m of chapa)for(let i=0;i<m.count;i++){
 m.getMatrixAt(i,matriz)
 assert.ok(matriz.elements.every(Number.isFinite),m.name)
}
const [,nombre,zona,x,z,rumbo,,piso]=paradasUrbanas.find(([id])=>id==='aeropuerto')
assert.equal(nombre,'Aeropuerto El Dorado · Fontibón')
assert.equal(zona,'Terminal 1 · Salidas · Piso 2')
assert.ok(piso>6&&x< -9848&&z>2470&&z<2512)
assert.ok(offsetPuente(x,z,rumbo,piso,true)>5.8)
// Llega al andén, fuera de las bahías donde paran los carros.
for(const b of bahiasSalidas){const [u,v]=aLocal(x,z);assert.ok(Math.hypot(b.u-u,b.v-v)>b.largo/2+1.2,'el viaje deja al jugador en una bahía')}
assert.equal(offsetPuente(x,z,rumbo,0),0)
assert.ok(permitePuente(-9856,2509,rumbo,piso,true))
assert.ok(!permitePuente(-9856,2509,rumbo,piso,false))
assert.ok(!permitePuente(-9859,2509,rumbo,piso,true))
assert.ok(!permitePuente(-9826,2509,rumbo,piso,true))

console.log({carrosEstacionados:cantidad,lotesDeChapa:chapa.length,pisoSalidas:offsetPuente(x,z,rumbo,piso,true)})
const informes=Object.fromEntries([...arena].map(([id,detalle])=>[id,detalle.map(o=>o.muestras.length)]))
console.log({predios:[...predios.values()].flat().length,primitivasPorNivel:informes})
function near(a,b){return Math.abs(a-b)<.001}
