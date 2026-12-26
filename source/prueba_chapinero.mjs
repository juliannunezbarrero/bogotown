// node source/prueba_chapinero.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {arboladoOnce,dibujar,murosInstitucionales,sectoresChapinero,sustituye} from '../dist/chapinero.js'

const {T,mats,cargar,construirSector,limpiar}=await preparar(),{Batch}=await cargar('render')
const originales=new Map(),conteos=new Map()
const iglesia=2219161142
try{
 const {abrir}=await cargar('ciudad')
 for(const id of sectoresChapinero){
  const sub=['2_10','4_11'].includes(id)?'':'urbana/'
  const archivo=new URL('../dist/ciudad/'+sub+id+'.bin',import.meta.url)
  const d=abrir(JSON.parse(gunzipSync(await readFile(archivo))),id)
  const datos=structuredClone(d[1])
  const obstaculos=[]
  murosInstitucionales(id,(...r)=>obstaculos.push(r))
  assert.ok(obstaculos.every(r=>r.every(Number.isFinite)&&r[2]>0&&r[3]>0))
  if(id==='3_15')assert.equal(obstaculos.length,14)
  if(id==='4_11'||id==='2_10')assert.deepEqual(obstaculos,[])
  const sustituidos=d[1].filter(([pid])=>sustituye(pid,id)).map(([pid])=>pid)
  originales.set(id,sustituidos.length)
  for(const pid of sustituidos){
   assert.ok([0,1,2].every(n=>sustituye(pid,id,n)),id+' '+pid)
   assert.ok(sectoresChapinero.every(otro=>otro===id||!sustituye(pid,otro)),id+' '+pid)
  }
  arboladoOnce(id,d)
  const antes=d[3].length
  arboladoOnce(id,d)
  assert.equal(d[3].length,antes,id+' arbolado idempotente')
  for(const nivel of [0,1,2]){
   const caras=[],barras=[],cajas=[]
   const b={
    face(m,p,c,uv){caras.push({m,p,c});assert.ok(!uv||uv.every(Number.isFinite),id+' UV')},
    box(m,c,x,y,z,w,h,prof,a){cajas.push([x,y,z,w,h,prof,a]);assert.ok(w>0&&h>0&&prof>0)},
    rod(m,c,a,b,r,s,N){barras.push([...a,...b,r,s,N]);assert.ok(Math.hypot(...b.map((p,i)=>p-a[i]))>1e-6)}
   }
   for(const _ of dibujar(b,{id},nivel,d,(x,z)=>(x*.043+z*.031),T)){}
   assert.deepEqual(d[1],datos,'Se alteraron huellas que sirven al motor de colisión '+id)
   const posiciones=caras.flatMap(({p})=>p.flat()).concat(cajas.flat(),barras.flat())
   assert.ok(posiciones.every(Number.isFinite),id+' nivel '+nivel)
   conteos.set(id+' '+nivel,caras.length+cajas.length+barras.length)
   if(id==='2_13'){
    assert.ok(sustituidos.includes(iglesia))
    // Rosetón y puertas oscuras tienen geometría en la portada.
    assert.ok(caras.filter(({p,c})=>['#262d32','#4e5951'].includes(c)&&p.every(([x,,z])=>x>402&&x<408&&z>3218&&z<3228)).length>=16)
    assert.ok(caras.some(({p,c})=>c==='#292628'&&p.every(([x,,z])=>x>402&&x<408&&z>3218&&z<3228)))
    assert.ok(caras.some(({p})=>p.some(([x,y,z])=>y>49&&x>403&&x<417&&z>3212&&z<3232)))
   }
   if(id==='3_15'){
    const senderos=caras.filter(({m})=>m==='paving')
    assert.ok(senderos.length>=75)
    assert.ok(senderos.every(({p})=>p.every(([x,y,z])=>x>638&&x<735&&z>3565&&z<3625&&y>=.15&&y<.18)))
   }
   if(id==='4_11'||id==='2_10'){
    const limites=(id==='4_11'?[975,1100,2565,2650]:[440,505,2440,2570])
    assert.ok(caras.filter(({p})=>p.some(([x,y,z])=>y>7&&x>limites[0]&&x<limites[1]&&z>limites[2]&&z<limites[3])).length>50)
   }
  }
  const g=await construirSector(id,2)
  for(const o of g.children){
   assert.ok(o.material?.isMaterial,id+' material')
   const {position,uv,normal}=o.geometry.attributes
   // Los materiales lisos (Batch.sinUV) no leen uv y la cuadra no lo guarda.
   if(!uv)assert.ok(!o.material.map&&!o.material.normalMap&&[...Batch.sinUV].some(m=>mats[m]===o.material),id+' sólo lo liso va sin uv')
   for(const a of uv?[position,uv,normal]:[position,normal])assert.ok(a.array.every(Number.isFinite),id+' geometría del sector')
   assert.ok(Number.isFinite(o.geometry.boundingSphere.radius),id+' esfera')
   o.geometry.dispose()
  }
 }
 assert.deepEqual(Object.fromEntries(originales),{'1_13':0,'2_13':1,'2_15':0,'3_15':0,'4_11':2,'2_10':8})
 assert.ok(conteos.get('2_13 0')<conteos.get('2_13 2'))
 console.log({sectores:sectoresChapinero.length,predios:[...originales.values()].reduce((a,b)=>a+b),niveles:conteos.size})
}finally{await limpiar()}
