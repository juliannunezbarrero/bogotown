import {cuadro} from './turnos.js'
import {revisionRelieve} from './relieve.js'
import {fabricaBus,puertasBus} from './articulado.js'
import {fabricaEstacionTM,puertasEstacion} from './estacionTM.js'
import {flotaTM,rango} from './flotaTM.js'
import {sombrasBus} from './sombraBus.js'
import {bloqueoTM,estacionesTM,olvidarRasante,huecosTechoVigentes,revisionHuecosTM} from './pisoTM.js'

const {cos,hypot,max,min,sin}=Math

export function transmilenio(T,scene,altura,offsetPuente=()=>0,mats={}){
 const capa=new T.Group();capa.name='TransMilenio';scene.add(capa)
 const crear=fabricaBus(T,mats),flota=flotaTM(capa,crear,altura,offsetPuente)
 const sombra=sombrasBus(T,scene,capa,flota.vehiculos,mats.sonda?.sombras)
 // Cada escena lleva sus propias mallas; la planta y el piso son compartidos.
 const estaciones=estacionesTM.map(e=>({e,nombre:e.nombre,x:e.x,z:e.z,caja:e.caja}))
 const porId=new Map(estaciones.map(o=>[o.e.id,o]))
 // Distancia del jugador a la huella, no al centro: hay estaciones de 280 m.
 const lejosDe=(o,x,z)=>hypot(max(o.caja[0]-x,x-o.caja[2],0),max(o.caja[1]-z,z-o.caja[3],0))
 const fabrica=fabricaEstacionTM(T,mats),estacionesActivas=[],DETALLE=130
 let revisionHuecos=-1
 // Levantar por tandas: una estación nueva reparte su geometría en varios cuadros.
 function avanzarEstacion(o,hasta=Infinity){
  o.pasos??=fabrica.pasos(o.e)
  do{
   const r=o.pasos.next()
   // Al rehacer una estación (cambió un hueco de su cubierta), la vieja sigue a la vista hasta que la nueva está lista.
   if(r.done){if(o.viejo){o.viejo();o.viejo=null;o.revision=undefined}Object.assign(o,r.value);o.pasos=null;o.grupo.visible=false;return true}
  }while(performance.now()<hasta)
  return false
 }
 function estacion(o,distancia){
  if(!o.grupo)return
  if(!o.grupo.parent)capa.add(o.grupo)
  // El relieve provisional cambia al llegar la página de detalle.
  if(o.revision!==revisionRelieve){
   o.revision=revisionRelieve
   olvidarRasante(o.e)
   o.asentar(altura)
   for(const m of [o.grupo,...o.grupo.children,...o.detalle.children])m.updateMatrix()
  }
  o.detalle.visible=distancia<DETALLE
  o.grupo.visible=true
  estacionesActivas.push(o)
 }

 // Hojas de la estación frente a las del bus. Se casan una vez por parada.
 let abiertos=new Map()
 function vanosDe(d,e){
  const r=[]
  puertasEstacion(e).forEach((w,i)=>{
   if(w.pieza!==d.pieza||hypot(w.x-d.x,w.z-d.z)>13)return
   for(const z of puertasBus){
    const a=z>0?d.b:d.a,x=d.x+d.lado*1.29*cos(a)-z*sin(a),y=d.z+d.lado*1.29*sin(a)+z*cos(a)
    if(hypot(x-w.x,y-w.z)<.95){r.push(i);break}
   }
  })
  return r
 }
 function puertas(){
  const ahora=new Map()
  for(const d of flota.detenidos){
   const o=porId.get(d.estacion)
   if(!o?.grupo||!o.abrir)continue
   const clave=d.id+'/'+d.estacion,v=abiertos.get(clave)??{o,vanos:vanosDe(d,o.e)}
   for(const i of v.vanos)o.abrir(i,d.apertura)
   ahora.set(clave,v)
  }
  // Un bus que se fue sin completar el cierre no deja el vano abierto.
  for(const [k,{o,vanos}] of abiertos)if(!ahora.has(k)&&o.grupo)for(const i of vanos)o.abrir(i,0)
  abiertos=ahora
 }
 // `propio`: bus en el que viaja el jugador a pie, o null.
 function actualizar(p,dt,autos=[],propio=null){
  flota.actualizar(p,dt,autos,propio)
  for(const o of estacionesActivas)o.grupo.visible=false
  estacionesActivas.length=0
  // Huecos de la cubierta por donde bajan las escaleras del metro (pisoTM.js): sólo se rehacen las estaciones cuyos huecos cambiaron.
  if(revisionHuecos!==revisionHuecosTM()){
   revisionHuecos=revisionHuecosTM()
   const todos=huecosTechoVigentes()
   for(const o of estaciones){
    const [x0,z0,x1,z1]=o.caja,firma=JSON.stringify(todos.filter(h=>max(h[0],h[2])>x0-5&&min(h[0],h[2])<x1+5&&max(h[1],h[3])>z0-5&&min(h[1],h[3])<z1+5))
    if(firma===(o.firmaHuecos??'[]'))continue
    o.firmaHuecos=firma
    if(o.grupo&&!o.pasos){const liberar=o.liberar;o.viejo=()=>liberar();o.pasos=fabrica.pasos(o.e)}
   }
  }
  // Construir la más cercana que falte, dentro de un turno corto.
  let falta=null,cerca=rango+40
  for(const o of estaciones){
   const d=lejosDe(o,p.x,p.z)
   if(d>rango+40){
    if(o.grupo&&d>rango*2.2){o.viejo?.();o.viejo=null;o.pasos=null;o.liberar();o.abrir=null;o.grupo=o.detalle=null;o.revision=undefined}
    continue
   }
   if(!o.grupo||o.pasos){if(d<cerca){cerca=d;falta=o}if(!o.grupo)continue}
   if(d<rango)estacion(o,d)
  }
  if(falta)avanzarEstacion(falta,performance.now()+(cerca<60?4:1.4))
  puertas();sombra.actualizar(p.x,p.z)
 }
 async function preparar(x,z){
  // La geometría del salón se comparte: pagarla en la carga, no al llegar un bus.
  crear.prepararInterior?.()
  await flota.preparar(x,z)
  const trabajos=[]
  for(const o of estaciones)if(!o.grupo&&lejosDe(o,x,z)<rango)trabajos.push([o,o=>avanzarEstacion(o)])
  let hasta=performance.now()+2
  for(let i=0;i<trabajos.length;i++){
   const [o,construir]=trabajos[i]
   construir(o)
   if(i+1<trabajos.length&&performance.now()>=hasta){await cuadro();hasta=performance.now()+2}
  }
 }
 function bloqueo(x,z,r,desnivel=0,excepto=null){
  // Desde el andén (nivel de embarque) los muros los resuelve pisoTM.js.
  if(bloqueoTM(x,z,r,altura,desnivel))return true
  return flota.bloqueo(x,z,r,desnivel,excepto)
 }
 // La mezcla de sonido lee la misma flota sin copiar posiciones por cuadro.
 return {actualizar,preparar,bloqueo,proximos:flota.proximos,vehiculos:flota.vehiculos,detenidos:flota.detenidos,materiales:[...(crear.materiales??[]),...Object.values(fabrica.materiales)],atlas:fabrica.atlas}
}
