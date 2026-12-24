// node source/transmilenio/prueba_red.mjs
// La red completa sobre la planta real: calzada bajo cada recorrido, estaciones
// en su sitio, buses en marcha en todas y un costo por cuadro acotado.
// La geometría fina de paradas y carrocería está en prueba_recorridosTM.mjs.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../../dist/three.module.min.js'
import {pasoDeRuta} from '../../dist/desniveles.js'
import {enMapa} from '../../dist/cobertura.js'
import {calzadasDistritales} from '../../dist/operacionTM.js'
import {calzadasFaltantes,recorridosTM,tramosTM} from '../../dist/recorridosTM.js'
import {cercaTM,contiene,estacionesTM} from '../../dist/pisoTM.js'
import {transmilenio} from '../../dist/transmilenio.js'
import {carrilTM,enCarrilTM,invasionTM} from '../../dist/carrilTM.js'

const {hypot,max}=Math
globalThis.requestAnimationFrame??=f=>setTimeout(f,0)
// 1. Inventario oficial contra la planta del juego.
const filas=readFileSync(new URL('estaciones.tsv',import.meta.url),'utf8').trim().split('\n').slice(1).map(r=>r.split('\t'))
const corredores=readFileSync(new URL('corredores.tsv',import.meta.url),'utf8').trim().split('\n').slice(1)
assert.equal(filas.length,new Set(filas.map(f=>f[0])).size)
assert.equal(corredores.length,22)
assert.equal(estacionesTM.length,new Set(estacionesTM.map(e=>e.id)).size)
assert.ok(estacionesTM.length>=150&&estacionesTM.filter(e=>e.portal).length>=8)
for(const e of estacionesTM){
 assert.ok(e.nombre&&enMapa(e.x,e.z)&&Number.isFinite(e.a)&&e.piezas.length,e.nombre)
}
// 2. Las calzadas nuevas son válidas y no repiten puntos.
let km=0,nuevos=0
for(const [lista,suma] of [[calzadasDistritales,d=>km+=d],[calzadasFaltantes,d=>nuevos+=d]])for(const [ps,carriles] of lista){
 assert.ok(carriles===1||carriles===2)
 for(let i=1;i<ps.length;i++){const d=hypot(ps[i][0]-ps[i-1][0],ps[i][1]-ps[i-1][1]);assert.ok(d>0);suma(d/1000)}
}
assert.ok(km>160)
// 3. Todo tramo a nivel tiene losa debajo del bus. En las rampas de los pasos
// inferiores la losa la pone la malla del paso (desniveles.js).
let conLosa=0,sinLosa=0;const huecos=[]
for(const {clase,puntos} of tramosTM){
 if(clase!==0)continue
 for(let i=1;i<puntos.length;i++){
  const [x,z]=puntos[i-1],[X,Z]=puntos[i],l=hypot(X-x,Z-z)
  for(let s=2;s<l;s+=4){
   const u=x+(X-x)*s/l,v=z+(Z-z)*s/l
   if(!enMapa(u,v))continue
   if(invasionTM(u,v)||pasoDeRuta(u,v,Math.atan2(X-x,z-Z),true)<-.06)conLosa+=4;else{sinLosa+=4;huecos.push([Math.round(u),Math.round(v)])}
  }
 }
}
assert.ok(sinLosa<40,'losa faltante: '+sinLosa+' m '+huecos.slice(0,8).join(' '))
// 4. Ningún eje de losa con pintura cruza un vagón o plataforma por dentro.
for(const [ps,,lisa] of calzadasFaltantes)if(!lisa)for(const [x,z] of ps)
 for(const e of cercaTM(x,z))for(const p of e.piezas)
  assert.ok(!([0,5].includes(p.tipo)&&contiene(p.puntos,x,z)),'losa dentro de '+e.nombre)
// 5. Cada estación aparece, tiene buses cerca y el cuadro no se dispara.
const escena=new T.Scene(),red=transmilenio(T,escena,()=>0),piso=carrilTM(T,escena,()=>0)
const tiempos=[],sinBuses=[];let maxVisible=0,maxActivos=0,marcha=0
for(const e of estacionesTM){
 piso.actualizar(e.x,e.z)
 assert.ok(escena.children[1].children.length<140)
 let vistos=0
 for(let i=0;i<24;i++){
  const t=performance.now();red.actualizar({x:e.x,z:e.z},1/30)
  if(i>4)tiempos.push(performance.now()-t)
 }
 await red.preparar(e.x,e.z);red.actualizar({x:e.x,z:e.z},1/30)
 const capa=escena.children[0]
 assert.ok(capa.children.some(g=>g.visible&&g.name==='Estación '+e.nombre),e.nombre)
 for(const g of capa.children)if(g.visible&&g.name.startsWith('TransMilenio '))vistos++
 if(!vistos&&e.abierta)sinBuses.push(e.nombre)
 maxVisible=max(maxVisible,vistos);maxActivos=max(maxActivos,red.vehiculos.length)
 marcha+=red.vehiculos.filter(q=>q.disponible&&q.v>1).length
}
assert.ok(maxVisible<45&&maxActivos<90,'flota '+maxVisible+'/'+maxActivos)
assert.ok(marcha>200)
// Con un bus cada 280 m por carril, alguna estación puede verse un momento sola.
assert.ok(sinBuses.length<estacionesTM.length*.12,'sin buses a la vista: '+sinBuses.join(', '))
const boyaca=recorridosTM.flatMap(r=>r.paradas).find(p=>p.id===4102)
assert.ok(boyaca&&invasionTM(boyaca.x,boyaca.z)&&!enCarrilTM(boyaca.x+60,boyaca.z+60))
tiempos.sort((a,b)=>a-b)
const pct=f=>+tiempos[Math.floor((tiempos.length-1)*f)].toFixed(3)
console.log({estaciones:estacionesTM.length,kmDistritales:+km.toFixed(1),kmNuevos:+nuevos.toFixed(1),recorridos:recorridosTM.length,
 losaFaltanteM:sinLosa,maxVisible,maxActivos,sinBuses:sinBuses.length,actualizarMs:{p50:pct(.5),p95:pct(.95),p99:pct(.99)}})
