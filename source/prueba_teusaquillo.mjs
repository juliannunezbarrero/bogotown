// node source/prueba_teusaquillo.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {sectorUrbano} from '../dist/urbana.js'
import {arboladoOnce,celdasTeusaquillo,dibujar,murosInstitucionales,sustituye} from '../dist/teusaquillo.js'
import {sustituye as nacional} from '../dist/nacional.js'
import {sustituye as javeriana} from '../dist/javeriana.js'
import {sustituye as campin} from '../dist/campin.js'

const {T,cargar,limpiar}=await preparar()
const ids=new Set(),medidas={}
try{
 const {abrir}=await cargar('ciudad')
 const {altura,cargarPagina}=await cargar('relieve')
 for(const id of celdasTeusaquillo){
  const [i,j]=id.split('_').map(Number)
  const carpeta=sectorUrbano(i,j)?'urbana/':'norte/'
  await cargarPagina(i*256,j*256-115)
  const archivo=new URL('../dist/ciudad/'+carpeta+id+'.bin',import.meta.url)
  const d=abrir(JSON.parse(gunzipSync(await readFile(archivo))),id)
  const originales=structuredClone(d[1])
  const predios=d[1].filter(([pid])=>sustituye(pid,id))
  for(const [pid] of predios){
   assert.ok(!ids.has(pid),pid+' sustituido en dos celdas')
   assert.ok(!nacional(pid,id)&&!javeriana(pid,id)&&!campin(pid,id),pid+' sede existente')
   ids.add(pid)
  }
  arboladoOnce(id,d)
  const arboles=d[3].length
  arboladoOnce(id,d)
  assert.equal(d[3].length,arboles,id+' arbolado idempotente')
  const colision=[]
  murosInstitucionales(id,(...r)=>colision.push(r))
  assert.ok(colision.every(r=>r.every(Number.isFinite)&&r[2]>0&&r[3]>0),id+' colisión válida')
  const niveles=[]
  for(const n of [0,1,2]){
   const caras=[],cajas=[],varillas=[]
   const b={
    face(m,p,c,uv){
     assert.ok(p.length===3||p.length===4,id+' polígono')
     assert.ok(p.every(q=>q.length===3&&q.every(Number.isFinite)),id+' posiciones')
     assert.ok(!uv||(uv.length===p.length*2&&uv.every(Number.isFinite)),id+' UV')
     caras.push({m,p,c})
    },
    box(m,c,x,y,z,w,h,d,a){
     assert.ok([x,y,z,w,h,d,a].every(Number.isFinite)&&w>0&&h>0&&d>0,id+' caja')
     cajas.push({m,c,x,y,z,w,h,d,a})
    },
    rod(m,c,a,b,r,s){
     assert.ok([...a,...b,r,s].every(Number.isFinite)&&r>0&&s>0,id+' varilla')
     assert.ok(Math.hypot(...a.map((v,j)=>v-b[j]))>.001,id+' varilla degenerada')
     varillas.push({c,a,b,r})
    }
   }
   let turnos=0
   for(const _ of dibujar(b,{id},n,d,altura,T))turnos++
   const total=caras.length+cajas.length+varillas.length
   niveles.push(total)
   assert.ok(turnos>0&&total/turnos<65,id+' trabajo distribuido')
   assert.deepEqual(d[1],originales,id+' huellas intactas')
   if(id==='1_23'){
    assert.ok(caras.some(({m,p})=>m==='grass'&&p.some(([x,y,z])=>x>180&&x<210&&z>5790&&z<5840&&Math.abs(y-.114)<1e-9)))
    assert.ok(caras.some(({m,p})=>m==='pavers'&&p.some(([x,y,z])=>x>180&&x<210&&z>5790&&z<5840&&Math.abs(y-.187)<1e-9)))
   }
   if(id==='3_25'){
    assert.ok(caras.filter(({c})=>['#8a5546','#a2654f','#935d4a','#754c42'].includes(c)).length>20)
    if(n===2)assert.ok(varillas.filter(({c})=>c==='#4b3831').length>=20)
   }
   if(id==='6_23'){
    assert.ok(cajas.some(({x,z,h})=>Math.hypot(x-1494.9,z-5833)<.1&&h>4))
    assert.ok(cajas.some(({x,z})=>Math.hypot(x-1631.1,z-5823)<1.3))
    assert.ok(colision.some(([x,z])=>Math.hypot(x-1494.9,z-5833)<.1))
    if(n===2)assert.equal(varillas.filter(({c})=>c==='#4b4e48').length,48)
   }
   if(id==='6_24')assert.equal(cajas.filter(({h})=>h===4.24).length,4)
  }
  assert.ok(niveles[0]<=niveles[1]&&niveles[1]<=niveles[2],id+' tres niveles')
  medidas[id]=niveles
 }
 assert.ok(ids.size>100)
 assert.ok(!ids.has(2218534442),'Casa E la dibuja teatrosChapinero')
 console.log({celdas:celdasTeusaquillo.length,predios:ids.size,medidas})
}finally{await limpiar()}
