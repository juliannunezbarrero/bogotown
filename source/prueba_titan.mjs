import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {arboladoOnce,celdasTitan,dibujar,murosInstitucionales,predioTitan,sustituye} from '../dist/titan.js'

import {nivelVialTitan,pasarelaTitan,tablerosTitan} from '../dist/titanVial.js'
import {apoyosViaducto,claveTablero,offsetPuente,permitePuente,tableros,viaductos} from '../dist/viaductos.js'
import {pasarelas} from '../dist/pasarelas.js'

globalThis.requestAnimationFrame=setImmediate
const {T,limpiar,cargar}=await preparar()
const leer=p=>readFile(new URL('../dist/'+p,import.meta.url))
try{
 const {abrir}=await cargar('ciudad')
 const {Batch,mats}=await cargar('render')
 const {altura,cargarPagina}=await cargar('relieve')
 await Promise.all([cargarPagina(-4300,0),cargarPagina(-4590,45)])
 let predios=0
 const resultados={}
 for(const id of celdasTitan){
  const datos=abrir(JSON.parse(gunzipSync(await leer('ciudad/urbana/'+id+'.bin'))),id)
  predios+=datos[1].filter(([p])=>sustituye(p,id)).length
  const originales=structuredClone(datos[1])
  const vias=structuredClone(datos[0])
  arboladoOnce(id,datos)
  const inventario=structuredClone(datos[3])
  arboladoOnce(id,datos)
  assert.deepEqual(datos[3],inventario)
  const figuras=[]
  murosInstitucionales(id,(...r)=>figuras.push(r))
  assert.equal(figuras.length,id==='-16_0'?0:6,id)
  for(const [x,z,w,d,a] of figuras){
   assert.ok([x,z,w,d,a].every(Number.isFinite)&&w>0&&d>0)
   for(const [cm,,,eje] of vias){
    for(let i=1;i<eje.length;i++){
     const [a,b]=eje[i-1],[c,e]=eje[i],dx=c-a,dz=e-b
     const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
     assert.ok(Math.hypot(x-a-t*dx,z-b-t*dz)>cm/100+Math.max(w,d)/2,'objeto sobre calzada '+[id,x,z])
    }
   }
  }
  let anterior=0
  resultados[id]=[]
  for(const n of [0,1,2]){
   const grupo=new T.Group(),batch=new Batch(grupo),registros=[]
   const verificar={
    face(m,p,c,uv){
     assert.ok(mats[m]&&p.flat().every(Number.isFinite)&&p.length>=3&&p.length<=4)
     assert.ok(uv.length===p.length*2&&uv.every(Number.isFinite))
     const [a,b,c0]=p.map(x=>new T.Vector3(...x))
     assert.ok(b.sub(a).cross(c0.sub(a)).lengthSq()>1e-12,'cara degenerada '+JSON.stringify(p))
     registros.push([m,c])
     batch.face(m,p,c,uv)
    },
    box(m,c,x,y,z,w,h,d,a){
     assert.ok(mats[m]&&[x,y,z,w,h,d,a].every(Number.isFinite)&&w>0&&h>0&&d>0)
     registros.push([m,c])
     batch.box(m,c,x,y,z,w,h,d,a)
    },
    rod(m,c,p,q,r,s,k){
     assert.ok(mats[m]&&[...p,...q,r,s,k].every(Number.isFinite)&&r>0&&s>0&&k>=3)
     assert.ok(Math.hypot(...p.map((x,i)=>x-q[i]))>.001)
     registros.push([m,c])
     batch.rod(m,c,p,q,r,s,k)
    }
   }
   let pasos=0
   for(const _ of dibujar(verificar,{id},n,datos,altura,T))pasos++
   batch.finish()
   assert.ok(registros.length>anterior&&registros.length<3950,id+' LOD '+n+' '+registros.length)
   anterior=registros.length
   const caja=new T.Box3().setFromObject(grupo)
   assert.ok(grupo.children.length>0&&!caja.isEmpty()&&caja.max.x<-4050&&caja.min.x>-4410)
   const materiales=new Set(registros.map(([m])=>m))
   if(id==='-16_0'){
    assert.ok(materiales.has('glass')&&materiales.has('paving'))
    assert.ok(caja.max.y>58&&caja.max.y<65,'altura torre '+caja.max.y)
    assert.ok(registros.filter(([m])=>m==='marcaTitan').length===(n?4:3),'rótulo de la portada')
   }else{
    assert.ok(materiales.has('paving'))
    assert.ok(caja.max.y<6,'plaza sin volumen duplicado')
   }
   resultados[id].push({figuras:registros.length,pasos,mallas:grupo.children.length})
  }
  assert.deepEqual(datos[1],originales)
  assert.deepEqual(datos[0],vias)
 }
 assert.equal(predios,1)
 assert.equal(sustituye(predioTitan,'-17_0'),false)

 const red=[]
 for(const id of ['-18_0','-18_1','-17_0','-17_1']){
  const vias=JSON.parse(gunzipSync(await leer('ciudad/urbana/'+id+'.bin')))[0]
  nivelVialTitan(vias,id)
  const aplicada=structuredClone(vias)
  nivelVialTitan(vias,id)
  assert.deepEqual(vias,aplicada)
  red.push(...vias)
 }
 const fijos=apoyosViaducto.filter(p=>p.x>-4705&&p.x<-4400&&p.z>22&&p.z<80)
 // Ocho pilas a mano de titanVial.js más las intermedias de rasante_tableros.mjs
 // (una cada 24 m donde el vano pasaba de 32 m). Ninguna puede caer en calzada.
 assert.ok(fijos.length>=8)
 let cruces=0,minimo=Infinity
 const viales=new T.Scene(),peatonal=new T.Scene()
 await viaductos(T,viales,altura).preparar(-4540,54)
 const puente=pasarelas(T,peatonal,altura)
 puente.actualizar(-4300,92)
 const mallas=viales.children[0].children
 // Dos calzadas mixtas, dos de TransMilenio y las dos orejas occidentales.
 assert.equal(mallas.length,6)
 assert.ok(peatonal.children.some(m=>m.name.includes(pasarelaTitan[0])))
 const arriba=new T.Vector3(0,1,0),rayos=new T.Raycaster()
 for(const [w,,nombre,p,,,nivel] of red){
  if(nivel===2)continue
  for(let i=1;i<p.length;i++){
   const [a,b]=p[i-1].map(v=>v/10),[c,d]=p[i].map(v=>v/10),dx=c-a,dz=d-b
   const pasos=Math.ceil(Math.hypot(dx,dz)*2)
   for(let j=0;j<=pasos;j++){
    const x=a+dx*j/pasos,z=b+dz*j/pasos
    for(const apoyo of fijos)
     assert.ok(Math.hypot(x-apoyo.x,z-apoyo.z)>w/100+.81,'pila sobre '+nombre+': '+[apoyo.x,apoyo.z])
    if(nombre!=='Avenida Carrera 72'||x< -4660||x> -4390||z<23||z>92)continue
    assert.ok(offsetPuente(x,z,Math.atan2(dx,-dz),0)<.09,'Boyacá pierde la cota base')
    rayos.set(new T.Vector3(x,altura(x,z)+.18,z),arriba)
    const [impacto]=rayos.intersectObjects(mallas,false)
    if(impacto){
     cruces++
     minimo=Math.min(minimo,impacto.distance)
    }
   }
  }
 }
 assert.ok(cruces>130&&minimo>4.35,JSON.stringify({cruces,minimo}))
 let muestras=0
 // La rasante que se dibuja es la de viaductos.js (rasante_tableros.mjs
 // suaviza la de titanVial.js y le acota la pendiente de los accesos).
 const clavesTitan=new Set(tablerosTitan.map(claveTablero))
 for(const [,,,,,,,eje] of tableros.filter(t=>clavesTitan.has(claveTablero(t)))){
  assert.equal(eje[0][2],0)
  assert.equal(eje.at(-1)[2],0)
  let anterior=0
  for(let i=1;i<eje.length;i++){
   const [a,b,h]=eje[i-1],[c,d,H]=eje[i],dx=c-a,dz=d-b
   const pasos=Math.ceil(Math.hypot(dx,dz)*4),rumbo=Math.atan2(dx,-dz)
   for(let j=1;j<=pasos;j++){
    const t=j/pasos,x=a+dx*t,z=b+dz*t,esperada=h+(H-h)*t
    assert.ok(permitePuente(x,z,rumbo,anterior),'salto en tablero')
    const medida=offsetPuente(x,z,rumbo,anterior)
    assert.ok(Math.abs(medida-esperada)<.14,'discontinuidad del tablero '+[x,z,medida,esperada])
    anterior=medida
    muestras++
   }
  }
 }
 const [principal,escaleraSur,rampa,escaleraNorte]=pasarelaTitan[3]
 let recorrido=0
 for(const camino of [
  [[...escaleraSur[2]].reverse(),principal[2]],
  [[...rampa[2]].reverse()],
  [[...escaleraNorte[2]].reverse()]
 ]){
  let previo=0
  for(const puntos of camino){
   for(let i=1;i<puntos.length;i++){
    const [a,b]=puntos[i-1],[c,d]=puntos[i]
    const N=Math.ceil(Math.hypot(a-c,b-d)*4)
    for(let j=1;j<=N;j++){
     const t=j/N,x=a+(c-a)*t,z=b+(d-b)*t
     const piso=puente.piso(x,z,previo)
     assert.ok(piso>.11&&Math.abs(piso-previo)<.49,'pérdida de apoyo en pasarela '+[x,z,piso,previo])
     previo=piso
     recorrido++
    }
   }
  }
  if(camino.length===2)assert.ok(Math.abs(previo-6.25)<.035,'junta con Titán')
 }
 console.log(JSON.stringify({mallas:resultados,cruces,minimo,muestras,recorrido}))
}finally{await limpiar()}
