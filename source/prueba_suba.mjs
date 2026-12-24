import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {sectorUrbano} from '../dist/urbana.js'
import {arboladoOnce,celdasSuba,dibujar,murosInstitucionales,sustituye} from '../dist/suba.js'

const {T,cargar,construirSector,limpiar}=await preparar()
const reconocibles={
 '-25_-18':{predios:1,material:'paving',forma:'#e4ce94'},
 '-24_-18':{predios:1,forma:'#e5dbc2'},
 '-25_-17':{predios:1,forma:'#72a163'},
 // Los cuatro andenes del portal los dibuja ahora estacionTM.js.
 '-30_-18':{predios:0,forma:'#66716c'},
 '-16_-18':{predios:1,forma:'#b3b7b0'},
 '-24_-19':{predios:0,material:'pavers',forma:'#b68b76'},
 '-23_-19':{predios:0,material:'pavers',forma:'#b0836b'},
 '-22_-16':{predios:0,forma:'#777b70'},
 '-23_-16':{predios:0,forma:'#b5ad9f'},
 '-15_-16':{predios:0,material:'paving',forma:'#789176'},
 '-15_-15':{predios:1,forma:'#b18469'},
 '-14_-9':{predios:6,forma:'#637c79'}
}
try{
 const {abrir}=await cargar('ciudad')
 const {altura,cargarPagina}=await cargar('relieve')
 let totalHuellas=0,pasos=0,maximo=0
 assert.deepEqual(Object.keys(reconocibles).sort(),[...celdasSuba].sort())
 assert.equal(sustituye(1239784888,'-14_-10'),false)
 for(const id of celdasSuba){
  const {predios,material,forma}=reconocibles[id]
  const [i,j]=id.split('_').map(Number)
  const ruta='ciudad/'+(sectorUrbano(i,j)?'urbana/':'norte/')+id+'.bin'
  const [bytes]=await Promise.all([readFile(new URL('../dist/'+ruta,import.meta.url)),cargarPagina(i*256,j*256-115)])
  const datos=abrir(JSON.parse(gunzipSync(bytes)),id)
  const originales=structuredClone(datos[1])
  const seleccionados=datos[1].filter(([pid])=>sustituye(pid,id)).map(([pid])=>pid)
  assert.equal(seleccionados.length,predios,id)
  totalHuellas+=seleccionados.length
  assert.ok(seleccionados.every(pid=>celdasSuba.every(s=>s===id||!sustituye(pid,s))),id)
  arboladoOnce(id,datos)
  const arboles=structuredClone(datos[3])
  arboladoOnce(id,datos)
  assert.deepEqual(datos[3],arboles,id+' arbolado idempotente después de abrir')
  const colisiones=[]
  murosInstitucionales(id,(...rect)=>colisiones.push(rect))
  assert.ok(colisiones.every(q=>q.every(Number.isFinite)&&q[2]>0&&q[3]>0),id)
  const niveles=[]
  for(const n of [0,1,2]){
   const registros=[]
   const b={
    face(m,q,c,uv){
     assert.ok((q.length===3||q.length===4)&&q.flat().every(Number.isFinite),id+' cara')
     assert.ok(!uv||uv.length===q.length*2&&uv.every(Number.isFinite),id+' UV')
     registros.push([m,c,q])
    },
    box(m,c,x,y,z,w,h,d,a){
     assert.ok([x,y,z,w,h,d,a].every(Number.isFinite)&&w>0&&h>0&&d>0,id+' caja')
     registros.push([m,c,[[x,y,z]]])
    },
    rod(m,c,a,b,r,s,N){
     assert.ok([...a,...b,r,s,N].every(Number.isFinite)&&r>0&&s>0&&N>=3,id+' barra')
     assert.ok(Math.hypot(...a.map((x,i)=>x-b[i]))>1e-5,id+' barra de longitud cero')
     registros.push([m,c,[a,b]])
    }
   }
   let cantidadPasos=0
   for(const _ of dibujar(b,{id,i,j},n,datos,altura,T))cantidadPasos++
   assert.ok(cantidadPasos>=1,id+' generador incremental')
   assert.ok(registros.some(([,c])=>c===forma),id+' rasgo definido en cada LOD')
   if(material)assert.ok(registros.some(([m])=>m===material),id+' material')
   assert.ok(registros.every(([, ,q])=>q.every(([x,,z])=>Math.abs(i*256-x)<310&&Math.abs(j*256-115-z)<310)),id+' límite de carga')
   assert.deepEqual(datos[1],originales,id+' huellas de colisión intactas')
   niveles.push(registros.length)
  }
  assert.ok(niveles[0]<=niveles[1]&&niveles[1]<=niveles[2],id+' LOD '+niveles.join('/'))
  const g=await construirSector(id,2,ms=>{
   pasos++
   maximo=Math.max(ms,maximo)
  })
  assert.ok(g.children.length,id+' sector construido')
  for(const {geometry,material} of g.children){
   assert.ok(material.isMaterial&&geometry.index.count%3===0,id+' material e índices')
   for(const a of Object.values(geometry.attributes))assert.ok(a.array.every(Number.isFinite),id+' malla')
   assert.ok(Number.isFinite(geometry.boundingSphere.radius),id+' cota')
   geometry.dispose()
  }
 }
 assert.equal(totalHuellas,11)
 console.log({celdas:celdasSuba.length,huellas:totalHuellas,niveles:celdasSuba.length*3,pasos,maxMs:Number(maximo.toFixed(2))})
}finally{await limpiar()}
