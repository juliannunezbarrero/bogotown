import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {puntoMetro} from '../dist/metro.js'
import {ramales,celdasPatio,navesPatio,vasosPatio,arboladoOnce,dibujar,mundoPatio,murosInstitucionales,composicionesPatio} from '../dist/patioTaller.js'

globalThis.requestAnimationFrame=setImmediate
assert.equal(celdasPatio.length,14)
assert.equal(navesPatio.length,10)
assert.equal(new Set(ramales.map(([id])=>id)).size,33)
for(const [i,lado] of [[1146037831,-1],[1146037839,1]]){
 const [x,z]=mundoPatio(...ramales.find(([id])=>id===i)[1][0])
 const p=puntoMetro(0,2.0975*lado)
 assert.ok(Math.hypot(x-p.x,z-p.z)<.001)
}
for(const [x,z,w,l] of vasosPatio){
 for(let m=-l/2;m<=l/2;m++){
  const u=x-Math.sin(.22)*m,v=z+Math.cos(.22)*m
  for(const [,r] of ramales)for(let i=1;i<r.length;i++){
   const [a,b]=r[i-1],dx=r[i][0]-a,dz=r[i][1]-b
   const t=Math.min(1,Math.max(0,((u-a)*dx+(v-b)*dz)/(dx*dx+dz*dz)))
   assert.ok(Math.hypot(u-a-t*dx,v-b-t*dz)>w/2+3)
  }
 }
}
const {T,cargar,limpiar}=await preparar()
try{
 const {abrir}=await cargar('ciudad')
 const {altura,cargarPagina}=await cargar('relieve')
 const {Batch,mats}=await cargar('render')
 const totales=[0,0,0]
 let coches=0,tramos=0
 for(const id of celdasPatio){
  const [cx,cz]=id.split('_').map(Number)
  await cargarPagina(cx*256,cz*256-115)
  const datos=abrir(JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url)))),id)
  arboladoOnce(id,datos)
  const a=datos[3].slice()
  arboladoOnce(id,datos)
  assert.deepEqual(datos[3],a)
  murosInstitucionales(id,(x,z,w,l,g)=>{
   assert.ok([x,z,w,l,g].every(Number.isFinite)&&Math.min(w,l)>0)
   if(w===2.96)coches++
   else if(l!==.18)tramos++
  })
  for(const n of [0,1,2]){
   const grupo=new T.Group(),batch=new Batch(grupo)
   let pasos=0,cuenta=0
   const medir={
    box(m,t,x,y,z,w,h,l,a){
     assert.ok(mats[m]&&[x,y,z,w,h,l,a].every(Number.isFinite)&&Math.min(w,h,l)>0)
     cuenta++
     batch.box(m,t,x,y,z,w,h,l,a)
    },
    face(m,p,t,uv){
     assert.ok(mats[m]&&p.flat().every(Number.isFinite))
     const [a,b,c]=p.map(v=>new T.Vector3(...v))
     assert.ok(b.sub(a).cross(c.sub(a)).lengthSq()>1e-12)
     cuenta++
     batch.face(m,p,t,uv)
    }
   }
   for(const _ of dibujar(medir,{id},n,datos,altura))pasos++
   batch.finish()
   const caja=new T.Box3().setFromObject(grupo)
   assert.ok(cuenta>0&&pasos>0&&grupo.children.length>0&&!caja.isEmpty())
   assert.ok(caja.max.x<-12200&&caja.min.x>-13400&&caja.min.z>9750&&caja.max.z<11020)
   totales[n]+=cuenta
  }
 }
 assert.equal(coches,42)
 // Las composiciones estacionadas las dibuja metroMarcha.js con el modelo de los trenes: aquí quedan su lugar y su choque.
 assert.equal(composicionesPatio.length,42)
 assert.equal(tramos,navesPatio.reduce((n,[,,,,l])=>n+Math.ceil(l/30),0))
 assert.ok(totales[2]>totales[1]&&totales[1]>totales[0])
 console.log({sectores:celdasPatio.length,ramales:ramales.length,coches,tramos,totales})
}finally{await limpiar()}
