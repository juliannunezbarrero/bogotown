// node source/prueba_nizaVillas.mjs
// Niza / Las Villas: predios sustituidos, colisiones finitas, LOD crecientes,
// límite de carga por celda y construcción real de cada sector.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {sectorUrbano} from '../dist/urbana.js'
import {arboladoOnce,celdasNizaVillas,dibujar,murosInstitucionales,sustituye} from '../dist/nizaVillas.js'

const {T,cargar,construirSector,limpiar}=await preparar()
const esperados={
 '-14_-11':{predios:17,forma:0x7f7064},
 '-14_-12':{predios:14,forma:0xe4652d},
 '-10_-10':{predios:3,forma:0x3c4148},
 '-12_-14':{predios:0,forma:'#7a5a3e'},
 '-12_-13':{predios:0,forma:'#7a5a3e'}
}
try{
 const {abrir}=await cargar('ciudad')
 const {altura,cargarPagina}=await cargar('relieve')
 assert.deepEqual(Object.keys(esperados).sort(),[...celdasNizaVillas].sort())
 let total=0,pasos=0,maximo=0
 for(const id of celdasNizaVillas){
  const {predios,forma}=esperados[id]
  const [i,j]=id.split('_').map(Number)
  const ruta='ciudad/'+(sectorUrbano(i,j)?'urbana/':['norte/',''].find(c=>existsSync(new URL('../dist/ciudad/'+c+id+'.bin',import.meta.url))))+id+'.bin'
  const [bytes]=await Promise.all([readFile(new URL('../dist/'+ruta,import.meta.url)),cargarPagina(i*256,j*256-115)])
  const datos=abrir(JSON.parse(gunzipSync(bytes)),id)
  const originales=structuredClone(datos[1])
  const elegidos=datos[1].filter(([pid])=>sustituye(pid,id))
  assert.equal(elegidos.length,predios,id+' predios sustituidos')
  total+=elegidos.length
  arboladoOnce(id,datos)
  const arboles=structuredClone(datos[3])
  arboladoOnce(id,datos)
  assert.deepEqual(datos[3],arboles,id+' arbolado idempotente')
  const muros=[]
  murosInstitucionales(id,(...r)=>muros.push(r))
  assert.ok(muros.every(r=>r.every(Number.isFinite)&&r[2]>0&&r[3]>0),id+' colisiones')
  const niveles=[]
  for(const n of [0,1,2]){
   const reg=[]
   const b={
    face(m,q,c,uv){
     assert.ok((q.length===3||q.length===4)&&q.flat().every(Number.isFinite),id+' cara')
     assert.ok(!uv||uv.length===q.length*2&&uv.every(Number.isFinite),id+' UV')
     reg.push([m,c,q])
    },
    box(m,c,x,y,z,w,h,d,a){
     assert.ok([x,y,z,w,h,d,a].every(Number.isFinite)&&w>0&&h>0&&d>0,id+' caja')
     reg.push([m,c,[[x,y,z]]])
    },
    rod(m,c,a,b,r,s,N){
     assert.ok([...a,...b,r,s,N].every(Number.isFinite)&&r>0&&s>0&&N>=3,id+' barra')
     reg.push([m,c,[a,b]])
    }
   }
   let k=0
   for(const _ of dibujar(b,{id,i,j},n,datos,altura,T))k++
   assert.ok(k>=1,id+' generador incremental')
   assert.ok(reg.some(([,c])=>c===forma),id+' rasgo en LOD '+n)
   assert.ok(reg.every(([, ,q])=>q.every(([x,,z])=>Math.abs(i*256-x)<310&&Math.abs(j*256-115-z)<310)),id+' límite de carga')
   assert.deepEqual(datos[1],originales,id+' huellas intactas')
   niveles.push(reg.length)
  }
  assert.ok(niveles[0]<=niveles[1]&&niveles[1]<=niveles[2],id+' LOD '+niveles.join('/'))
  const g=await construirSector(id,2,ms=>{pasos++;maximo=Math.max(ms,maximo)})
  assert.ok(g.children.length,id+' sector construido')
  for(const {geometry,material} of g.children){
   assert.ok(material.isMaterial&&geometry.index.count%3===0,id+' material e índices')
   for(const a of Object.values(geometry.attributes))assert.ok(a.array.every(Number.isFinite),id+' malla')
   geometry.dispose()
  }
 }
 assert.equal(total,34)
 console.log({celdas:celdasNizaVillas.length,predios:total,pasos,maxMs:Number(maximo.toFixed(2))})
}finally{await limpiar()}
