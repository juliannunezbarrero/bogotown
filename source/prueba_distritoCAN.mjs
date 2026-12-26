// node source/prueba_distritoCAN.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {celdasDistritoCAN,dibujar,murosInstitucionales,sustituye} from '../dist/distritoCAN.js'
import {sustituye as salitre} from '../dist/salitre.js'
import {sustituye as simón} from '../dist/simonBolivar.js'
import {sustituye as nacional} from '../dist/nacional.js'

const esperado={
 '-10_20':2,'-10_21':3,'-11_20':1,'-11_21':1,'-9_21':1,'-18_20':4,
 '-17_20':1,'-17_21':0,'-11_22':0
}
const {T,cargar,mats,limpiar}=await preparar(),{Batch}=await cargar('render')
let total=0
const coste=[]
try{
 const {abrir}=await cargar('ciudad')
 const {Batch}=await cargar('render')
 const {altura,cargarPagina}=await cargar('relieve')
 assert.deepEqual([...celdasDistritoCAN].sort(),Object.keys(esperado).sort())
 for(const id of celdasDistritoCAN){
  const [i,j]=id.split('_').map(Number)
  await cargarPagina(i*256,j*256-115)
  const ruta=new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url)
  const d=abrir(JSON.parse(gunzipSync(await readFile(ruta))),id)
  const huellas=structuredClone(d[1])
  const reemplazos=huellas.filter(([pid])=>sustituye(pid,id))
  assert.equal(reemplazos.length,esperado[id],id)
  for(const [pid] of reemplazos){
   assert.ok([0,1,2].every(n=>![salitre,simón,nacional].some(f=>f(pid,id,n))),`${id} ${pid} hito previo`)
   assert.ok(celdasDistritoCAN.every(c=>c===id||!sustituye(pid,c)),`${id} ${pid} id duplicado`)
  }
  total+=reemplazos.length
  const cercas=[]
  murosInstitucionales(id,(...r)=>cercas.push(r))
  assert.equal(cercas.length,id==='-11_20'?3:0)
  for(const r of cercas)assert.ok(r.every(Number.isFinite)&&r[2]>=9&&r[3]===.27)
  const tamaños=[]
  for(const n of [0,1,2]){
   const g=new T.Group(),b=new Batch(g,mats),caras=[],cajas=[],barras=[]
   const registrar={
    face(m,p,c,uv){
     assert.ok(mats[m],`${id} material ${m}`)
     assert.ok(p.flat().every(Number.isFinite)&&(!uv||uv.every(Number.isFinite)),`${id} cara inválida`)
     caras.push({m,p,c})
     b.face(m,p,c,uv)
    },
    box(m,c,x,y,z,w,h,d,a){
     assert.ok([x,y,z,w,h,d,a].every(Number.isFinite)&&w>0&&h>0&&d>0,`${id} caja inválida`)
     cajas.push({m,c,x,y,z,w,h,d,a})
     b.box(m,c,x,y,z,w,h,d,a)
    },
    rod(m,c,a,q,r,s,N){
     assert.ok([...a,...q,r,s,N].every(Number.isFinite)&&r>0&&s>0)
     assert.ok(Math.hypot(...q.map((p,i)=>p-a[i]))>.001,`${id} barra sin longitud`)
     barras.push({m,c,a,q,r,s,N})
     b.rod(m,c,a,q,r,s,N)
    }
   }
   const pasos=dibujar(registrar,{id},n,d,altura,T)
   let yields=0
   for(;;){
    const inicio=process.threadCpuUsage(),paso=pasos.next()
    const {user,system}=process.threadCpuUsage(inicio)
    coste.push((user+system)/1000)
    if(paso.done)break
    yields++
   }
   const piezas=caras.length+cajas.length+barras.length
   assert.ok(piezas>=10&&piezas<12_000,id+' geometría')
   assert.ok(yields>=Math.max(1,Math.floor(piezas/120)),id+' turnos')
   tamaños.push(piezas)
   assert.deepEqual(d[1],huellas,id+' huellas alteradas')
   if(id==='-18_20'){
    const vidrio=caras.filter(({p,c})=>['#476167','#507174','#3c5358','#5a7473','#405e61'].includes(c)&&p.every(([x,,z])=>x>-4515&&x< -4479&&z>4974&&z<5012))
    assert.ok(vidrio.some(({p})=>p.some(([,y])=>y>10)),'prisma')
    assert.ok(caras.some(({p,c})=>c==='#a5afac'&&p.every(([x,,z])=>x> -4523&&x< -4490&&z>5042&&z<5074)&&p.some(([,y])=>y>9)),'domo')
   }
   if(b.terminar)for(const _ of b.terminar()){}
   else b.finish()
   assert.ok(g.children.length)
   for(const o of g.children){
    assert.ok(o.material?.isMaterial)
    // Los materiales lisos (Batch.sinUV) no leen uv y la cuadra no lo guarda.
    const liso=!o.geometry.attributes.uv
    if(liso)assert.ok(!o.material.map&&!o.material.normalMap&&[...Batch.sinUV].some(m=>mats[m]===o.material),id+' sólo lo liso va sin uv')
    for(const nombre of liso?['position','normal']:['position','uv','normal'])assert.ok(o.geometry.attributes[nombre].array.every(Number.isFinite),`${id} ${nombre}`)
    o.geometry.dispose()
   }
  }
  assert.ok(tamaños[2]>=tamaños[1]&&tamaños[1]>=tamaños[0],`${id} ${tamaños}`)
  if(reemplazos.length)assert.ok(tamaños[2]>tamaños[0],`${id} LOD`)
 }
 assert.equal(total,13)
 assert.equal(sustituye(2211759616,'-17_21'),false)
 coste.sort((a,b)=>a-b)
 console.log({celdas:celdasDistritoCAN.length,predios:total,niveles:celdasDistritoCAN.length*3,
  turnos:coste.length,p99:+coste[Math.floor(coste.length*.99)].toFixed(3),max:+coste.at(-1).toFixed(3)})
}finally{
 await limpiar()
}
