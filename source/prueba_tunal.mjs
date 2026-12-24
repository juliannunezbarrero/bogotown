// node source/prueba_tunal.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {dibujar,linea,sectoresTunal,sustituye} from '../dist/tunal.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import * as T from '../dist/three.module.min.js'

const carpeta=new URL('../dist/',import.meta.url)
const leer=path=>readFile(new URL(path,carpeta))
const fetchAnterior=globalThis.fetch
const totales=[0,0,0]
const perfiles=[[],[],[]]
const cabinas=[0,0,0]
const pilas=[new Set(),new Set(),new Set()]
let minima=Infinity,largo=0,sectoresConDatos=0,predios=0,mayor=0,pico
function destino([x,,z]){return Math.round(x/256)+'_'+Math.round((z+115)/256)}
function validarPunto(p,id){
 assert(p.every(Number.isFinite),`Coordenada inválida en ${id}`)
 const [x,y,z]=p
 assert(x>-4300&&x<-2200&&z>14000&&z<18100&&y>-22&&y<85,`Vértice fuera del corredor en ${id}: ${p}`)
}
try {
 globalThis.fetch=async path=>new Response(await leer(path))
 for(const id of sectoresTunal){
  const [x,z]=id.split('_').map(Number)
  await cargarPagina(x*256,z*256-115)
 }
 for(const id of sectoresTunal){
  let d=[[],[]]
  try{
   d=JSON.parse(gunzipSync(await leer(`ciudad/urbana/${id}.bin`)))
   sectoresConDatos++
  }catch(e){
   if(e.code!=='ENOENT')throw e
  }
  d[1]=d[1].map(([oid,p,c,r])=>[oid,p,c,r.map(q=>q.map(v=>v*.1))])
  predios+=d[1].filter(([oid])=>sustituye(oid,id)).length
  for(const n of [0,1,2]){
   let contador=0,lote=0,pausas=0
   const b={
    face(m,p,c,uv){
     assert(['solid','paving','pavers','grass','estanque'].includes(m),m)
     assert(/^#[0-9a-f]{6}$/.test(c),c)
     assert([3,4].includes(p.length)&&uv.length===p.length*2&&uv.every(Number.isFinite))
     for(const q of p)validarPunto(q,id)
     assert.equal(new Set(p.map(q=>q.join(','))).size,p.length,`Cara degenerada en ${id}`)
     lote++;contador++
    },
    rod(m,c,p,q,r,s,lados){
     assert(m==='solid')
     validarPunto(p,id);validarPunto(q,id)
     assert(p.some((v,i)=>Math.abs(v-q[i])>.001)&&r>0&&s>0&&lados>=4)
     if(c==='#353b40'&&(r===.036||r===.055)){
      const mitad=p.map((v,i)=>(v+q[i])*.5)
      // El desplazamiento entre los carriles puede estar a un lado de la frontera.
      const [a,z]=destino(mitad).split('_').map(Number),[b,w]=id.split('_').map(Number)
      assert(Math.abs(a-b)<=1&&Math.abs(z-w)<=1)
      const P=[p[0],p[1]+altura(p[0],p[2]),p[2]],Q=[q[0],q[1]+altura(q[0],q[2]),q[2]]
      perfiles[n].push([P,Q])
      for(const t of [0,.25,.5,.75,1]){
       const [x,y,z]=P.map((v,i)=>v+(Q[i]-v)*t)
       minima=Math.min(minima,y-altura(x,z))
      }
     }
     if(c==='#585e62'&&r===.065)cabinas[n]++
     if(c==='#a4a6a3'&&r===.8)pilas[n].add(p[0]+','+p[2])
     lote++;contador++
    }
   }
   for(const _ of dibujar(b,{id},n,d,altura,T,{estanque:true})){
    if(lote>mayor){mayor=lote;pico=[id,n,pausas]}
    lote=0
    pausas++
   }
   if(lote>mayor){mayor=lote;pico=[id,n,pausas]}
   assert(contador>0&&pausas>0,`Sector vacío en ${id}, LOD ${n}`)
   totales[n]+=contador
  }
 }
 assert(sectoresConDatos===sectoresTunal.size,'Celdas del conjunto sin archivo urbano')
 assert(predios>=32,`Sustituciones catastrales incompletas (${predios})`)
 assert(totales[2]>totales[1]&&totales[1]>totales[0],'Los LOD deben reducir la geometría')
 assert(mayor<230,`Una pausa del generador excede el presupuesto (${mayor} en ${pico})`)
 assert(minima>6,`Cable a menos de seis metros del terreno (${minima.toFixed(2)})`)
 for(let i=1;i<linea.length;i++)largo+=Math.hypot(linea[i][0]-linea[i-1][0],linea[i][1]-linea[i-1][1])
 assert(largo>3250&&largo<3450)
 for(const [n,tramos] of perfiles.entries()){
  const extremos=new Map(),clave=p=>p.map(v=>v.toFixed(3)).join(',')
  for(const segmento of tramos)for(const p of segmento){
   const a=clave(p)
   extremos.set(a,(extremos.get(a)??0)+1)
  }
  const abiertos=[...extremos].filter(([,v])=>v===1).map(([p])=>p.split(',').map(Number))
  assert.equal(abiertos.length,4,`Discontinuidad del cable en LOD ${n}`)
  const terminales=[linea[0],linea.at(-1)]
  assert(abiertos.every(([x,,z])=>terminales.some(p=>Math.hypot(x-p[0],z-p[1])<4)))
  assert(pilas[n].size===linea.filter(p=>p[4]).length)
 }
 assert(cabinas[2]>=125&&cabinas[0]<cabinas[2])
 console.log(`Tunal · ${sectoresTunal.size} sectores · ${predios} predios · ${pilas[2].size} pilonas · ${cabinas[2]} cabinas`)
 console.log(`${largo.toFixed(1)} m en planta · gálibo mínimo ${minima.toFixed(2)} m · ${mayor} primitivas entre pausas`)
 console.log('Primitivas por LOD:',totales)
}finally{
 globalThis.fetch=fetchAnterior
}
