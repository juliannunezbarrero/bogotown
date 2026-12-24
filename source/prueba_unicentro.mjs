import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {sectorUrbano} from '../dist/urbana.js'
import {preparar} from './prueba_carga.mjs'
import {accesosUnicentro,celdasUnicentro,dibujar,murosInstitucionales,sustituye} from '../dist/unicentro.js'

const {T,cargar,limpiar}=await preparar()
const ids=new Map()
const pintadas=new Map()
const puestos=new Map()
const vallas=[]
let sectores=0,maxPaso=0,totalHuellas=0
try{
 const {abrir}=await cargar('ciudad')
 const {altura,cargarPagina}=await cargar('relieve')
 for(const id of celdasUnicentro){
  const [i,j]=id.split('_').map(Number)
  await cargarPagina(i*256,j*256-115)
  const sub=sectorUrbano(i,j)?'urbana/':Math.max(Math.abs(i),Math.abs(j))>11?'norte/':''
  const p=new URL('../dist/ciudad/'+sub+id+'.bin',import.meta.url)
  const d=abrir(JSON.parse(gunzipSync(await readFile(p))),id)
  murosInstitucionales(id,(...v)=>vallas.push(v))
  const huellas=structuredClone(d[1])
  const lotes=d[1].filter(([pid])=>sustituye(pid,id))
  for(const [pid] of lotes){
   assert.ok(!ids.has(pid),String(pid))
   ids.set(pid,id)
  }
  totalHuellas+=lotes.length
  for(const n of [0,1,2]){
   const conteo={cara:0,rod:0,box:0}
   let ramas=0,antes=performance.now(),mayor=-Infinity,pintura=0
   const revisar=(x,y,z)=>{
    assert.ok([x,y,z].every(Number.isFinite))
    assert.ok(y>-.6&&y<36,id+' rasante '+[x,y,z])
    mayor=Math.max(y,mayor)
    // La 116 tiene su propio módulo y empieza al sur de los puntos añadidos.
    assert.ok(z<-2410,id+' límite sur '+[x,y,z])
   }
   const b={
    face(m,p,c,uv){
     p.forEach(q=>revisar(...q))
     assert.ok(!uv||uv.every(Number.isFinite)&&uv.length===p.length*2)
     assert.ok(p.length===3||p.length===4)
     if(m==='paint')pintura++
     conteo.cara++
    },
    box(m,c,x,y,z,w,h,d,a){
     revisar(x,y,z)
     assert.ok([w,h,d,a].every(Number.isFinite)&&w>0&&h>0&&d>0)
     conteo.box++
    },
    rod(m,c,a,b,r,s,k){
     revisar(...a)
     revisar(...b)
     assert.ok(r>0&&s>0&&k>=3&&Math.hypot(...a.map((q,i)=>q-b[i]))>1e-5)
     conteo.rod++
    },
   }
   for(const _ of dibujar(b,{id},n,d,altura,T)){
    const ahora=performance.now()
    maxPaso=Math.max(maxPaso,ahora-antes)
    antes=ahora
    ramas++
   }
   const total=conteo.cara+conteo.rod+conteo.box
   assert.ok(ramas>0&&total>0,id)
   puestos.set(id+' '+n,total)
   pintadas.set(id+' '+n,pintura)
   if(id==='-1_-11'||id==='0_-11')assert.ok(mayor>12&&conteo.cara>300&&pintura>40,id+' nivel '+n)
   assert.deepEqual(d[1],huellas,id+' huellas de colisión')
  }
  assert.ok(puestos.get(id+' 0')<=puestos.get(id+' 2'))
  sectores++
 }
 assert.equal(ids.get(1547792883),'-1_-11')
 assert.equal(ids.get(1516933458),'0_-11')
 assert.ok(totalHuellas>=20)
 assert.ok(vallas.length>35&&vallas.every(v=>v.every(Number.isFinite)&&v[2]>0&&v[3]>0))
 for(const {n,boca,interior} of accesosUnicentro){
  for(let i=0;i<=12;i++){
   const p=boca.map((a,j)=>a+(interior[j]-a)*i/12)
   for(const [x,z,ancho,prof,a] of vallas){
    const u=(p[0]-x)*Math.cos(a)+(p[1]-z)*Math.sin(a)
    const v=(p[1]-z)*Math.cos(a)-(p[0]-x)*Math.sin(a)
    assert.ok(Math.abs(u)>ancho/2+1||Math.abs(v)>prof/2+1,'Acceso vehicular '+n+' '+p)
   }
  }
 }
 console.log({sectores,niveles:puestos.size,huellas:totalHuellas,vallas:vallas.length,porterias:accesosUnicentro.length,
  piezasLOD2:[...puestos].filter(([k])=>k.endsWith(' 2')).reduce((s,[,n])=>s+n,0),
  marcasLOD2:[...pintadas].filter(([k])=>k.endsWith(' 2')).reduce((s,[,n])=>s+n,0),
  maxPasoMs:+maxPaso.toFixed(2)})
}finally{
 await limpiar()
}
