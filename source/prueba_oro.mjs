// node source/prueba_oro.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import {celdasOro,dibujar,murosInstitucionales,reemplazosOro,sustituye} from '../dist/oro.js'
import {reemplazosUniandes} from '../dist/uniandes.js'

const dist=new URL('../dist/',import.meta.url)
const leer=p=>readFile(new URL(p,dist))
const fetchReal=globalThis.fetch
globalThis.fetch=async p=>new Response(await leer(p))
const materiales=new Set(['solid','cement','glass','clay','paving','pavers','grass','brick'])
const señales=[
 ['8_33',1920,8394,55,10,'solid','Museo del Oro'],
 ['7_33',1848,8404,5,2,'solid','Monumento Santander'],
 ['7_33',1780,8439,40,10,'clay','San Francisco'],
 ['9_33',2213,8313,6,6,'solid','Templete'],
 ['9_32',2383,8075,22,6,'solid','Las Aguas'],
 ['10_32',2425,8112,35,6,'clay','Claustro'],
 ['11_31',2778,7862,30,3,'clay','Quinta'],
 ['12_31',2968,7728,12,2.5,'solid','Pórtico']
]
try{
 const totales=[]
 for(const id of celdasOro){
  const [ix,iz]=id.split('_').map(Number)
  await cargarPagina(ix*256,iz*256-115)
  let d
  try{
   d=JSON.parse(gunzipSync(await leer('ciudad/norte/'+id+'.bin')))
  }catch(e){
   if(e.code!=='ENOENT')throw e
   d=JSON.parse(gunzipSync(await leer('ciudad/urbana/'+id+'.bin')))
  }
  const ids=new Set(d[1].map(p=>p[0]))
  for(const k of reemplazosOro[id]??[]){
   assert.ok(ids.has(k),id+'/'+k)
   assert.ok(!reemplazosUniandes[id]?.includes(k),'Predio compartido '+k)
  }
  for(const p of d[1])p[3]=p[3].map(([x,z])=>[x/10,z/10])
  for(const p of d[1])assert.equal(sustituye(p[0],id),reemplazosOro[id]?.includes(p[0])??false)
  const tot=[]
  for(const nivel of [0,1,2]){
   let caras=0,tubos=0,pasos=0,anterior=0,maxPaso=0
   const vistas=new Set()
   function revisar(m,p){
    assert.ok(materiales.has(m),m)
    assert.ok(p.length===3&&p.every(Number.isFinite),id+' '+p)
    assert.ok(Math.abs(p[0]-ix*256)<260&&Math.abs(p[2]-iz*256+115)<270,id+' '+p)
    assert.ok(p[1]>-45&&p[1]<65,id+' '+p)
    for(const [s,x,z,r,h,mat,nombre] of señales){
     if(s===id&&m===mat&&Math.hypot(x-p[0],z-p[2])<r&&p[1]>h)vistas.add(nombre)
    }
   }
   const b={
    face(m,p,c,uv){
     assert.ok(p.length===3||p.length===4)
     assert.match(c,/^#[\da-f]{6}$/i)
     p.forEach(v=>revisar(m,v))
     if(uv)assert.ok(uv.length===2*p.length&&uv.every(Number.isFinite))
     caras++
    },
    rod(m,c,a,b,r,r2){
     assert.match(c,/^#[\da-f]{6}$/i)
     revisar(m,a)
     revisar(m,b)
     assert.ok(r>0&&r2>0)
     assert.ok(a.some((v,i)=>Math.abs(v-b[i])>.0001),c+' '+a)
     tubos++
    }
   }
   for(const _ of dibujar(b,{id},nivel,d,altura,T)){
    pasos++
    maxPaso=Math.max(maxPaso,caras+tubos-anterior)
    anterior=caras+tubos
   }
   assert.ok(pasos>0&&caras>5,id)
   assert.ok(maxPaso<1600,id+' '+maxPaso)
   for(const [s,,,,,,nombre] of señales)if(s===id)assert.ok(vistas.has(nombre),id+' '+nombre)
   tot.push(caras+tubos)
  }
  assert.ok(tot[0]<=tot[1]&&tot[1]<=tot[2],id+' '+tot)
  totales.push([id,...tot])
 }
 const muros=[]
 murosInstitucionales('8_33',(...r)=>muros.push(r))
 murosInstitucionales('7_33',(...r)=>muros.push(r))
 assert.equal(muros.length,4)
 assert.ok(muros.every(([x,z,w,d,a])=>x>1895&&z>8370&&w>38&&d===.26&&Number.isFinite(a)))
 assert.deepEqual([...dibujar(null,{id:'0_0'},2,null,null,null)],[])
 console.log('Oro y Monserrate',celdasOro.length,'celdas',señales.length,'hitos',JSON.stringify(totales))
}finally{
 globalThis.fetch=fetchReal
}
