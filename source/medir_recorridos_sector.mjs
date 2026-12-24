// node source/medir_recorridos_sector.mjs 5715ca0 [repeticiones] [--ocio] [--giros] [--escritorio]
// --giros mide además el recorte con la cámara rotando.
// --escritorio usa el perfil de escritorio y una cámara horizontal.
// --ocio ofrece 4 ms entre cuadros. Mide ese coste por separado y en la suma.
// Recorre el planificador real de sectores con los datos locales en Node.
// No simula el controlador, la física, la presentación ni la GPU.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {PerformanceObserver} from 'node:perf_hooks'
import {setTimeout as esperar} from 'node:timers/promises'
import {preparar} from './prueba_carga.mjs'

const [ref,vueltas='5']=process.argv.slice(2)
const repeticiones=Number(vueltas)
assert.ok(ref&&Number.isInteger(repeticiones)&&repeticiones>=1)
const raiz=new URL('../',import.meta.url),antes=n=>execFileSync('git',['show',`${ref}:dist/${n}.js`],{cwd:raiz,encoding:'utf8'})
const leer=n=>readFile(new URL(`dist/${n}.js`,raiz),'utf8')
const rutas=[
 {nombre:'Parque 93 a Carrera 7',inicio:[420,-140],fin:[1020,-105],pasos:540,presupuesto:3.5},
 {nombre:'NQS hacia Virrey',inicio:[-780,940],fin:[-650,270],pasos:440,presupuesto:4.8},
 {nombre:'Andino hacia el Liceo',inicio:[440,1102],fin:[1190,1010],pasos:520,presupuesto:4.8}
]
function instrumentar(s){
 const a=s.indexOf('function* construir('),b=s.indexOf('function liberar(',a)
 const armado=s.slice(a,b).replace(/yield\* (dibujarMetro|dibujarFerrocarril|dibujarObras|dibujarParques|fasesSuelo|patioLiceo|entornoNorte|jardines|eje93|asentarSector|b\.terminar)\(([^\n]*)\)/g,
  (_,fase,args)=>`yield* marcarCarga(${fase}(${args}),'${fase}')`)
  .replace('yield* ramas','yield* marcarCarga(ramas,"arbolado")')
  .replace('yield* negocios','yield* marcarCarga(negocios,"locales")')
  .replace('yield* pasos','yield* marcarCarga(pasos,"edificios/parque")')
 s=s.slice(0,a)+`function* marcarCarga(pasos,n){
  let p
  while(true){
   globalThis.cargaMedida?.fase(n)
   p=pasos.next()
   if(p.done)break
   yield p.value
  }
  globalThis.cargaMedida?.fase(null)
 }\n`+armado+s.slice(b)
 return s.replace('const d=abrir(raw,t.id)','const medir=performance.now(),d=abrir(raw,t.id)')
  .replace('cortar?.despejar?.(d)','cortar?.despejar?.(d);globalThis.cargaMedida?.apertura(t.id,performance.now()-medir)')
  .replace('if(pasos.next().done){',`globalThis.cargaMedida?.fase(null)
   const inicio=performance.now(),nuevo=pasos.next()
   globalThis.cargaMedida?.paso(t.id,performance.now()-inicio)
   if(nuevo.done){`)
  .replace('return {actualizar,centrar,pintar,listo,vecinas,activos',`return {limpiarMedicion(){
   objetivos=[];for(const ctrl of peticiones.values())ctrl.abort();peticiones.clear()
   tarea?.pasos.return();tarea=null
  },actualizar,centrar,pintar,listo,vecinas,activos`)
  +'\nglobalThis.obtenerSectoresMedir=sectores'
}
function p(a,f){return a.slice().sort((x,y)=>x-y)[Math.max(0,Math.ceil(a.length*f)-1)]??0}
function resumen(a){
 return {p95:p(a,.95),p99:p(a,.99),max:p(a,1),mayor5:a.filter(n=>n>5).length,mayor8:a.filter(n=>n>8).length,mayor16:a.filter(n=>n>16).length}
}
function firma(g){
 const h=createHash('sha256')
 let caras=0
 g.traverse(m=>{
  if(!m.isMesh)return
  const geo=m.geometry
  h.update(JSON.stringify([m.name,m.material.name,m.castShadow,m.receiveShadow,geo.boundingBox,geo.boundingSphere,geo.drawRange]))
  for(const a of [geo.index,...Object.values(geo.attributes)])if(a)h.update(a.array)
  caras+=(geo.index?.count??geo.attributes.position.count)/3
 })
 return {h:h.digest('hex'),caras}
}
const restaurar=globalThis.requestAnimationFrame
globalThis.requestAnimationFrame=setImmediate
const movil=!process.argv.includes('--escritorio')
const giros=process.argv.includes('--giros'),ocio=process.argv.includes('--ocio'),espera=[],idle=globalThis.requestIdleCallback
if(ocio)globalThis.requestIdleCallback=cb=>espera.push(cb)
const modulos=['ciudad','arborizacion','patioLiceo']
const fuentes=Object.fromEntries(await Promise.all(modulos.map(async n=>[n,await leer(n)])))
const versiones=[Object.fromEntries(modulos.map(n=>[n,antes(n)])),fuentes]
const lotes=[antes('render'),await leer('render')].map(s=>s.slice(s.indexOf('export class Batch'),s.indexOf('export function lighting')))
const mundos=[]
const gc=[],observador=new PerformanceObserver(lista=>gc.push(...lista.getEntries()))
observador.observe({entryTypes:['gc']})
try{
 for(const [i,s] of versiones.entries()){
  const w=await preparar(movil,lotes[i],{...s,ciudad:instrumentar(s.ciudad)})
  const cam=new w.T.PerspectiveCamera(movil?83:71,movil?9/16:16/9,.085,17000)
  let vista
  if(giros){
   const codigo=i?await leer('encuadre'):antes('encuadre')
   const {encuadre}=await import('data:text/javascript;base64,'+Buffer.from(codigo).toString('base64'))
   vista=encuadre(w.T,w.scene,cam,movil)
  }
  mundos.push({...w,cam,vista,sectores:globalThis.obtenerSectoresMedir})
 }
 let caras=0
 const ids=['2_0','4_0','4_5','-3_4','-2_3','-3_1']
 for(const id of ids)for(let n=0;n<=2;n++){
  const firmas=[]
  for(const w of mundos){
   const g=await w.construirSector(id,n)
   firmas.push(firma(g));g.traverse(o=>o.geometry?.dispose())
  }
  assert.deepEqual(firmas[0],firmas[1],`Sector ${id} en nivel ${n}`)
  caras+=firmas[0].caras
 }
 console.log(JSON.stringify({sectoresIguales:ids.length,niveles:3,caras}))
 for(const ruta of rutas){
  const resultados=[[],[]]
  for(let r=0;r<=repeticiones;r++)for(const i of r%2?[1,0]:[0,1]){
   const {scene,sectores,cam,vista}=mundos[i],recortes=[],combinados=[],incluidoOcio=[]
   const sector=sectores(),tiempos=[],intervalos=[],pasos=[],aperturas=[],lentos=[],altas=new Set()
   let fase=null,faltas=0,activa=false
   const alta=({child})=>{if(activa&&child?.name.startsWith('Sector '))altas.add(child.name)}
   scene.addEventListener('childadded',alta)
   globalThis.cargaMedida={fase(n){fase=n},paso(id,ms){if(activa)pasos.push([fase??'resto',id,ms])},apertura(id,ms){if(activa)aperturas.push(ms)}}
   const arranque=performance.now()
   await sector.centrar(...ruta.inicio)
   const arranqueMs=performance.now()-arranque
   activa=true
   for(let k=0;k<ruta.pasos;k++){
    const f=k/(ruta.pasos-1),x=ruta.inicio[0]+(ruta.fin[0]-ruta.inicio[0])*f,z=ruta.inicio[1]+(ruta.fin[1]-ruta.inicio[1])*f
    const t=performance.now();sector.actualizar(x,z,false,ruta.presupuesto)
    const ms=performance.now()-t;tiempos.push(ms)
    if(ms>5)lentos.push([t,ms])
    if(vista){
     cam.position.set(x,4,z)
     cam.rotation.set(.13,-Math.PI/2+2.4*Math.sin(k*.04),0,'YXZ')
     cam.updateMatrixWorld();scene.updateMatrixWorld()
     const inicio=performance.now()
     vista.excluir(false);vista.restaurar()
     const giro=performance.now()-inicio
     recortes.push(giro);combinados.push(ms+giro)
    }
    const id=`${Math.floor((x+128)/256)}_${Math.floor((z+243)/256)}`
    if(!scene.children.some(o=>o.name===`Sector ${id} · 2`))faltas++
    let entreCuadros=0
    if(ocio&&espera.length){
     const inicio=performance.now()
     const plazo={timeRemaining:()=>Math.max(0,4-(performance.now()-inicio))}
     for(const cb of espera.splice(0))cb(plazo)
     entreCuadros=performance.now()-inicio
     intervalos.push(entreCuadros)
    }
    incluidoOcio.push((vista?combinados[k]:ms)+entreCuadros)
    await esperar(1)
   }
   activa=false
   const antesFin=altas.size
   await sector.centrar(...ruta.fin)
   sector.limpiarMedicion()
   // Un callback tardío de una tarea cancelada no debe reanudar sus pasos.
   for(const cb of espera.splice(0))cb({timeRemaining:()=>4})
   const cerrados=[...scene.children].filter(o=>o.name.startsWith('Sector '))
   for(const g of cerrados){scene.remove(g);g.traverse(o=>o.geometry?.dispose())}
   scene.removeEventListener('childadded',alta)
   if(r)resultados[i].push({tiempos,recortes,combinados,incluidoOcio,intervalos,pasos,aperturas,faltas,altas:antesFin,arranqueMs,
    conGC:lentos.filter(([t,ms])=>gc.some(g=>g.startTime<t+ms&&g.startTime+g.duration>t)).length})
  }
  const estadisticas=resultados.map(rondas=>{
   const tiempos=rondas.flatMap(r=>r.tiempos),pasos=rondas.flatMap(r=>r.pasos),lentos={}
   for(const [fase,id,ms] of pasos)if(ms>5){
    const dato=lentos[fase]??={n:0,max:0,sector:id}
    dato.n++
    if(ms>dato.max){dato.max=ms;dato.sector=id}
   }
   const intervalos=rondas.flatMap(r=>r.intervalos)
   const recortes=rondas.flatMap(r=>r.recortes)
   const totalMs=tiempos.concat(intervalos,recortes).reduce((a,b)=>a+b,0)
   return {cuadros:tiempos.length,totalMs,incluidoOcioMs:resumen(rondas.flatMap(r=>r.incluidoOcio)),recorteMs:resumen(recortes),combinadoMs:resumen(rondas.flatMap(r=>r.combinados)),intervalos:intervalos.length,ocioMs:resumen(intervalos),medianaArranqueMs:p(rondas.map(r=>r.arranqueMs),.5),actualizarMs:resumen(tiempos),aperturaMs:resumen(rondas.flatMap(r=>r.aperturas)),
    cuadrosSinSector:rondas.map(r=>r.faltas),altas:rondas.map(r=>r.altas),picos5ConGC:rondas.reduce((n,r)=>n+r.conGC,0),lentos}
  })
  console.log(JSON.stringify({ruta:ruta.nombre,movil,giros,ocio,repeticiones,antes:estadisticas[0],despues:estadisticas[1]}))
  const faltantes=estadisticas.map(e=>e.cuadrosSinSector.reduce((s,n)=>s+n,0))
  assert.ok(faltantes[1]<=faltantes[0],`Atraso nuevo en ${ruta.nombre}`)
 }
}finally{
 delete globalThis.cargaMedida;delete globalThis.obtenerSectoresMedir
 globalThis.requestAnimationFrame=restaurar
 if(idle)globalThis.requestIdleCallback=idle
 else delete globalThis.requestIdleCallback
 observador.disconnect()
 for(const w of mundos.reverse())await w.limpiar()
}
