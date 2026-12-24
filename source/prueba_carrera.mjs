import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {protagonista} from '../dist/protagonista.js'
import {suelas,alturaMinima} from './personas/suelas.mjs'

globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:128,height:128})
const fetchReal=globalThis.fetch
globalThis.fetch=async url=>url.protocol==='file:'?new Response(await readFile(url)):fetchReal(url)

// Con la persona realista (por omisión) y con el muñeco casual-man (persona 0).
// Las cotas que dependen del cuerpo se miden contra sus propias medidas.
async function simular(hz,persona){
 const scene=new T.Scene(),jugador=protagonista(T,scene,{persona})
 await jugador.listo
 const m=jugador.medidas,raiz=scene.getObjectByName('Protagonista'),{malla:zapatos,lados:vertices}=suelas(raiz)
 const cadera=scene.getObjectByName('Hips')
 const pies=['L','R'].map(l=>scene.getObjectByName('Foot_'+l))
 const rodillas=['L','R'].map(l=>scene.getObjectByName('LowerLeg_'+l))
 let lateral=0
 const manos=['L','R'].map(l=>scene.getObjectByName('Hand_'+l))
 const punto=new T.Vector3()
 const suelo=indices=>alturaMinima(T,zapatos,indices)
 const dt=1/hz,velocidad=5.25
 let z=0,muestrasFijas=0,cuadrosEnVuelo=0,derrape=0,sueloMinimo=Infinity,talonMaximo=0
 let pasoAnterior=[null,null],caderaMinima=Infinity,caderaMaxima=-Infinity,manoAdelante=0,manoAtras=0
 function avanzar(v){
  z-=v*dt
  jugador.actualizar(dt,{x:0,y:0,z,a:0,velocidad:v})
  scene.updateMatrixWorld(true)
 }
 for(let i=0;i<3*hz;i++){
  avanzar(velocidad)
  if(i<hz)continue
  for(const rodilla of rodillas){
   const x=rodilla.getWorldPosition(punto).x
   lateral=Math.max(lateral,Math.abs(x-rodilla.parent.getWorldPosition(punto).x))
  }
  const alturas=vertices.map(suelo)
  sueloMinimo=Math.min(sueloMinimo,...alturas)
  talonMaximo=Math.max(talonMaximo,...alturas)
  if(alturas.every(y=>y>.014))cuadrosEnVuelo++
  caderaMinima=Math.min(caderaMinima,cadera.position.y)
  caderaMaxima=Math.max(caderaMaxima,cadera.position.y)
  const manosZ=manos.map(mano=>raiz.worldToLocal(mano.getWorldPosition(punto)).z)
  manoAdelante=Math.max(manoAdelante,...manosZ);manoAtras=Math.min(manoAtras,...manosZ)
  // Patinado: el vértice de la suela que tocaba el piso en el cuadro anterior
  // no debe correrse mientras siga apoyado. Vale para la suela plana de
  // casual-man (pivotes de talón y punta) y para la curva de una realista.
  pasoAnterior=vertices.map((indices,lado)=>{
   const previo=pasoAnterior[lado]
   if(previo){
    const p=zapatos.localToWorld(zapatos.getVertexPosition(previo.j,punto))
    if(p.y<=.003){derrape=Math.max(derrape,Math.hypot(p.x-previo.p.x,p.z-previo.p.z));muestrasFijas++}
   }
   if(alturas[lado]>.0006)return null
   let j=-1,y=Infinity
   for(const i of indices){const h=zapatos.localToWorld(zapatos.getVertexPosition(i,punto)).y;if(h<y){y=h;j=i}}
   return {j,p:zapatos.localToWorld(zapatos.getVertexPosition(j,new T.Vector3()))}
  })
 }
 assert.ok(lateral<.05,{lateral})
 assert.ok(muestrasFijas>hz*.6&&derrape<.0015,{muestrasFijas,derrape})
 // A 5.25 m/s la rodilla llega a ~125° en el recobro (Fukuchi 2017: 119° a
 // 4.5 m/s): la suela sube 28-42 cm, no 55-65 como el talón al glúteo de antes.
 assert.ok(cuadrosEnVuelo>hz*.58&&cuadrosEnVuelo<hz*.75&&talonMaximo>.28&&talonMaximo<.42,{cuadrosEnVuelo,talonMaximo})
 assert.ok(Math.abs(sueloMinimo)<.004,{sueloMinimo})
 // Oscilación vertical de 5 a 9 cm (antes se exigía más de 9.4 cm). La cadera
 // baja a lo sumo 12.6 cm de su reposo (.84 en casual-man).
 assert.ok(caderaMinima>m.cadera-.126&&caderaMaxima-caderaMinima>.05&&caderaMaxima-caderaMinima<.09,{caderaMinima,caderaMaxima})
 // Con el codo a ~90° y el húmero 40° atrás la mano llega a la línea de la
 // cadera, no 7.5 cm detrás como con el braceo de 67° de antes.
 assert.ok(manoAdelante>.32&&manoAdelante<.52&&manoAtras<.03,{manoAdelante,manoAtras})

 const origen=pies[0].getWorldPosition(new T.Vector3())
 avanzar(0)
 assert.ok(origen.distanceTo(pies[0].getWorldPosition(punto))<.22)
 for(let i=0;i<hz;i++)avanzar(0)
 for(const pie of pies)assert.ok(Math.abs(raiz.worldToLocal(pie.getWorldPosition(punto)).z)<.015)
 console.log({persona:persona??'realista',hz,lateral,derrape,cuadrosEnVuelo,talonMaximo,caderaMinima,caderaMaxima})
}

for(const persona of [undefined,0]){
 await simular(30,persona)
 await simular(120,persona)
}
