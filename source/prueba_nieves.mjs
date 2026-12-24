// node source/prueba_nieves.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {celdasNieves,dibujar,sustituye} from '../dist/nieves.js'
import {sustituye as oro} from '../dist/oro.js'
import {sustituye as internacional} from '../dist/internacional.js'
import {sustituye as uniandes} from '../dist/uniandes.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import {sectorUrbano} from '../dist/urbana.js'

const url=new URL('../dist/',import.meta.url)
const fetchOriginal=globalThis.fetch
globalThis.fetch=async ruta=>new Response(await readFile(new URL(ruta,url)))
const tipico={
 '7_26':[336897063,587356606],
 '7_27':[517936911],
 '7_28':[2056797619],
 '7_30':[2220606980],
 '7_31':[2220611160],
 '7_32':[2220615170],
 '8_30':[1401916803],
 '9_30':[727821128],
 '9_31':[1981496714],
 '9_32':[1594672655]
}
const estaciones={
 '7_26':{color:'#dbaa76',rango:[1728,1795,6610,6670]},
 '7_31':{color:'#d6ba87',rango:[1761,1775,7895,7931]},
 '9_30':{color:'#c1bdaf',rango:[2150,2206,7633,7659]},
 '9_32':{color:'#a8a49a',rango:[2222,2250,8046,8074]}
}
try{
 assert.deepEqual([...celdasNieves].sort(),Object.keys(tipico).sort())
 let predios=0, muestras=0, pasos=0
 for(const id of celdasNieves){
  const [i,j]=id.split('_').map(Number)
  const carpeta=sectorUrbano(i,j)?'urbana/':'norte/'
  const data=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+carpeta+id+'.bin',url))))
  await cargarPagina(i*256,j*256-115)
  for(const p of data[1])p[3]=p[3].map(([x,z])=>[x/10,z/10])
  for(const p of data[2])p[1]=p[1].map(([x,z])=>[x/10,z/10])
  const originales=structuredClone(data)
  const usados=data[1].filter(([pid])=>sustituye(pid,id)).map(([pid])=>pid)
  for(const pid of tipico[id])assert.ok(usados.includes(pid),id+' contiene '+pid)
  for(const pid of usados){
   assert.equal(Number(oro(pid,id))+Number(internacional(pid,id))+Number(uniandes(pid,id)),0,'Solape de hitos '+pid)
   for(const otro of celdasNieves)assert.equal(sustituye(pid,otro),otro===id)
  }
  predios+=usados.length
  const densidades=[]
  for(const nivel of [0,1,2]){
   let piezas=0, tramos=0, mayorTramo=0, hito=0
   const estacion=estaciones[id]
   const finitos=q=>assert.ok(q.every(Number.isFinite),id+' LOD '+nivel)
   function contar(c,x,z){
    piezas++
    tramos++
    muestras++
    if(estacion?.color!==c)return
    const [a,b,p,q]=estacion.rango
    if(x>=a&&x<=b&&z>=p&&z<=q)hito++
   }
   const batch={
    face(m,p,c,uv){
     assert.ok(p.length===3||p.length===4,id+' longitud '+p.length)
     finitos(p.flat())
     if(uv)finitos(uv)
     let x=0,z=0
     for(const [u,y,v] of p){
      x+=u/p.length
      z+=v/p.length
      if(m==='paving'||m==='pavers')assert.ok(y>=.20&&y<=.30,id+' superficie '+y)
     }
     contar(c,x,z)
    },
    box(m,c,x,y,z,w,h,d,a){
     finitos([x,y,z,w,h,d,a])
     assert.ok(w>0&&h>0&&d>0)
     contar(c,x,z)
    },
    rod(m,c,a,b,r,s,k){
     finitos([...a,...b,r,s,k])
     assert.ok(Math.hypot(...b.map((q,i)=>q-a[i]))>1e-6)
     contar(c,a[0],a[2])
    }
   }
   for(const _ of dibujar(batch,{id},nivel,data,altura,T)){
    mayorTramo=Math.max(mayorTramo,tramos)
    pasos++
    tramos=0
   }
   assert.ok(piezas>13,id+' geometría ausente')
   assert.ok(mayorTramo<350,id+' presupuesto por paso')
   if(estacion&&id!=='9_30'||estacion&&nivel===2)assert.ok(hito>0,id+' rasgo '+estacion?.color)
   assert.deepEqual(data,originales,id+' el dibujo debe conservar las huellas y el suelo que usa la colisión')
   densidades.push(piezas)
  }
  assert.ok(densidades[0]<=densidades[1]&&densidades[1]<=densidades[2],id+' detalle por distancia')
 }
 assert.equal(predios,32) // el Teatro Jorge Eliécer Gaitán ya tiene módulo propio (teatrosCentro.js)
 console.log({celdas:celdasNieves.length,predios,muestras,pasos})
}finally{globalThis.fetch=fetchOriginal}
