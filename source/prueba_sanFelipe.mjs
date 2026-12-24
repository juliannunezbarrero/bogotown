import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {sectorUrbano} from '../dist/urbana.js'
import {celdasSanFelipe,dibujar,sustituye} from '../dist/sanFelipe.js'

const inventario={'-3_7':1,'-2_7':71,'-2_8':16,'-1_8':10,'-4_11':23,'-3_11':11,'-4_12':35,'-3_12':18}
const referencias=[['-2_7',1406071742,'#e5e3dd'],['-2_8',515028481,'#a68463'],
 ['-2_7',183620503,'#e0bc8b'],['-3_12',2217449198,'#285e91']]
const {T,cargar,construirSector,limpiar}=await preparar()
try{
 const [{abrir},{altura,cargarPagina},{prepararSede,conjuntoDe}]=await Promise.all([
  cargar('ciudad'),cargar('relieve'),cargar('sedes')
 ])
 assert.deepEqual([...celdasSanFelipe].sort(),Object.keys(inventario).sort())
 const ids=new Set(),etapas=[]
 let caras=0
 for(const id of celdasSanFelipe){
  const [i,j]=id.split('_').map(Number)
  const carpeta=sectorUrbano(i,j)?'urbana/':''
  const [bytes]=await Promise.all([
   readFile(new URL('../dist/ciudad/'+carpeta+id+'.bin',import.meta.url)),
   cargarPagina(i*256,j*256-115),prepararSede(id)
  ])
  assert.ok(conjuntoDe(id).some(g=>g.mod.celdasSanFelipe?.includes(id)),id+' carga de sede')
  const datos=abrir(JSON.parse(gunzipSync(bytes)),id),originales=structuredClone(datos[1])
  const predios=datos[1].filter(([pid])=>sustituye(pid,id))
  assert.equal(predios.length,inventario[id],id)
  for(const [pid] of predios){
   assert.ok(!ids.has(pid),pid+' predio dibujado dos veces')
   ids.add(pid)
  }
  const totales=[]
  for(const n of [0,1,2]){
   const registro=[]
   const b={
    face(m,q,c,uv){
     assert.ok((q.length===3||q.length===4)&&q.flat().every(Number.isFinite),id+' cara finita')
     assert.ok(!uv||uv.length===q.length*2&&uv.every(Number.isFinite),id+' UV')
     registro.push(c)
    },
    box(m,c,x,y,z,w,h,d,a){
     assert.ok([x,y,z,w,h,d,a].every(Number.isFinite)&&w>0&&h>0&&d>0,id+' caja finita')
     registro.push(c)
    }
   }
   let pasos=0
   for(const lote of predios){
    const desde=registro.length
    for(const _ of dibujar(b,{id,i,j},n,[[],[lote]],altura,T))pasos++
    assert.ok(registro.length>desde,lote[0]+' sustitución dibujada')
    const marca=referencias.find(([,pid])=>pid===lote[0])
    if(marca)assert.ok(registro.slice(desde).includes(marca[2]),marca[0]+' rasgo visible '+n)
   }
   assert.ok(pasos>=predios.length,id+' construcción incremental')
   totales.push(registro.length)
  }
  assert.ok(totales[0]<totales[1]&&totales[1]<totales[2],id+' LOD '+totales.join('/'))
  for(const _ of dibujar({face(){},box(){}},{id,i,j},2,datos,altura,T)){}
  assert.deepEqual(datos[1],originales,id+' mantiene las huellas que registra espacio')
  caras+=totales[2]
  const g=await construirSector(id,2,ms=>etapas.push(ms))
  assert.ok(g.children.length,id+' sector construido')
  for(const {geometry,material} of g.children){
   assert.ok(material.isMaterial&&geometry.index.count%3===0,id+' material y tríadas')
   for(const a of Object.values(geometry.attributes))assert.ok(a.array.every(Number.isFinite),id+' malla finita')
   assert.ok(Number.isFinite(geometry.boundingSphere.radius),id+' cota')
   geometry.dispose()
  }
 }
 etapas.sort((a,b)=>a-b)
 console.log({celdas:celdasSanFelipe.length,predios:ids.size,niveles:3,carasYCajas:caras,
  pasos:etapas.length,p99Ms:+etapas[Math.floor(etapas.length*.99)].toFixed(2),maxMs:+etapas.at(-1).toFixed(2)})
}finally{await limpiar()}
