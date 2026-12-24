// Accesos de la T1: quién llega y quién se va, con sus carros y taxis.
//  Vias   carriles, bahías, filas y rutas a pie (puro)
//  Fichas modelos, colores y tabla de poses
//  Guion  la simulación: un generador por carro y por persona (puro)
//  Autos  el dibujo de los carros, con puertas y baúl que abren
//  Anden  pintura, bolardos, cintas, letreros y carritos
// reparto() entrega las personas a elDoradoGente.js y recibir() toma a las que salen.
import * as Gente from './elDoradoGente.js'
import {altura} from './relieve.js'
import {offsetPuente} from './viaductos.js'
import {aLocal,aMundo,GIRO,F1,F2} from './elDoradoPlano.js'
import {POSE} from './elDoradoAccesoFichas.js'
import {PISO1,PISO2} from './elDoradoAccesoVias.js'
import {crearGuion} from './elDoradoAccesoGuion.js'
import {flotaAutos} from './elDoradoAccesoAutos.js'
import {anden} from './elDoradoAccesoAnden.js'
const {PI,sin,cos,min,max,abs,hypot,atan2,floor}=Math
let actual=null
// La pose que se pide o la que haya: ver POSE en elDoradoAccesoFichas.js.
const pose=n=>{const l=POSE[n]??[n],A=Gente.ANIM;return A?l.find(k=>A[k])??'quieto':l.at(-1)}
// Sin acceso() que lo dibuje (pruebas de la gente) el guion avanza con el reloj de
// quien pide el control, una vez por cuadro. Ahí no se sabe a dónde mira el jugador,
// así que nadie sale del equipaje por su cuenta: sólo se atiende a los que entregan.
function andarSolo(sim,dt,t){if(sim.dibujado||t===sim.reloj)return;sim.reloj=t;sim.solo=true;sim.atendidos=sim.controles>0;sim.controles=0;sim.marco++;sim.paso(dt)}
// q.modelo: viajeros de 0 a n-1 y después el personal; el último es vigilante. El
// último viajero de escritorio es una niña, así que ningún conductor la usa.
export function reparto(n,movil){
 const sim=actual=crearGuion(movil),lista=[],vigilante=n+(movil?1:3)
 for(const p of sim.personas){
  const adulto=p.grupo==='C'||p.grupo==='personal'
  const q={u:-20,v:-60,y:-50,a:0,anim:'quieto',alfa:0,maleta:0,modelo:p.grupo==='personal'?vigilante:floor(sim.azar()*(adulto?max(1,n-1):n)),control:(q,dt,t)=>{andarSolo(sim,dt,t);return sim.control(p,q,pose)}}
  p.q=q;lista.push(q)
 }
 return lista
}
// Alguien que sale por una puerta de Llegadas a tomar transporte. Devuelve su nuevo
// control, o null si no cabe; el control devuelve null cuando ya se fue.
export function recibir(q,donde){
 const sim=actual,p=sim?.recibir(q,donde);if(!p)return null
 return (q,dt,t)=>{andarSolo(sim,dt,t);return p.fin?null:sim.control(p,q,pose)}
}
const CIRCULOS=[-1.35,0,1.35]
// Carros de los andenes. Devuelve actualizar(dt,u,v,y,camara).
export function acceso(T,grupo,lista,mats){
 const sim=actual??crearGuion(false),movil=sim.movil,flota=flotaAutos(T,grupo,mats,sim,movil),muebles=anden(T,grupo,movil)
 sim.dibujado=true;sim.solo=false
 const estado=mats.accesoT1??={activo:false,lejanos:null}
 // Chalecos del personal del andén.
 const conChaleco=sim.personas.filter(p=>p.chaleco),geo=new T.CylinderGeometry(.215,.2,.52,10,1,true);geo.scale(1,1,.72)
 const chalecos=new T.InstancedMesh(geo,new T.MeshLambertMaterial({color:0xffffff,emissive:0x1c2204,side:T.DoubleSide}),conChaleco.length);chalecos.name='El Dorado acceso · chalecos';chalecos.frustumCulled=false;grupo.add(chalecos)
 const m=new T.Matrix4(),q4=new T.Quaternion(),pos=new T.Vector3(),uno=new T.Vector3(1,1,1),Y=new T.Vector3(0,1,0)
 conChaleco.forEach((p,i)=>chalecos.setColorAt(i,new T.Color(p.chaleco==='policia'?0xb7e02a:0xff7a1a)))
 // --- Lo que ocupa el espacio del juego ---------------------------------------
 let ajenos=null,trafico=[],tocaAuto
 // Estos dos módulos necesitan el lienzo del juego: las pruebas de Node no lo tienen.
 if(typeof document!=='undefined'&&globalThis.location)Promise.all([import('./espacio.js'),import('./cars.js')]).then(([e,c])=>{ajenos=e.ajenos;tocaAuto=e.tocaAuto;trafico=[c.traffic,c.cars]}).catch(e=>console.warn('Accesos de la T1 sin colisiones',e))
 const rumbo=r=>atan2(cos(r+GIRO),-sin(r+GIRO)),proxies=new Map(),fijos=muebles.estorbos.map(([u,v,w,l,a,deck])=>{
  const [x,z]=aMundo(u,v);return {x,z,a:rumbo(a),nivel:deck?6.2:0,u,v,contorno:{ancho:w,largo:l,centro:0}}
 })
 let vigia=null
 // Si dejan de actualizarnos (viaje, terminal oculta) no quedan carros invisibles.
 // Al llegar en un viaje los carros se arman después que el jugador: el que le caiga
 // encima no choca hasta que se separen. Si no, ningún paso saldría de su contorno.
 const vaciar=()=>{
  if(ajenos)ajenos.length=0
  for(const q of proxies.values())q.suelto=false
  for(const q of fijos)q.suelto=false
 }
 function publicar(u,v,y){
  if(!ajenos)return
  ajenos.length=0;if(u<-260||u>470||v<-260||v>360)return
  const [x,z]=aMundo(u,v)
  // La misma caja orientada que consulta el peatón, incluidas sus esquinas.
  // En cuanto se libera, vuelve a bloquear incluso si el jugador regresa.
  function agregar(q){
   if(!q.suelto){
    if(abs(y-F1-q.nivel)<=2.4&&tocaAuto(q,x,z,.33))return
    q.suelto=true
   }
   ajenos.push(q)
  }
  for(const V of sim.carros){
   let q=proxies.get(V)
   if(!V.activo||(V.u-u)**2+(V.v-v)**2>220**2){if(q)q.suelto=false;continue}
   if(!q)proxies.set(V,q={contorno:{},carro:V,suelto:false})
   if(q.nacio!==V.nacio){q.nacio=V.nacio;q.suelto=false}
   ;[q.x,q.z]=aMundo(V.u,V.v);q.a=rumbo(V.r);q.nivel=V.nivel??(V.carril.deck?6.2:0)
   q.contorno.ancho=V.w+.03;q.contorno.largo=V.largo/2+.03;q.contorno.centro=V.centro
   agregar(q)
  }
  for(const q of fijos)if((q.u-u)**2+(q.v-v)**2<150**2)agregar(q)
  clearTimeout(vigia);vigia=setTimeout(vaciar,1500);vigia?.unref?.()
 }
 // Los carros del juego que andan cerca, en los ejes de la terminal.
 function mirarTrafico(){
  let n=0
  for(const l of trafico)for(const q of l){
   if(q.x<-9900||q.x>-9330||q.z<2380||q.z>2720||q.obj?.visible===false)continue
   const [u,v]=aLocal(q.x,q.z),e=sim.externos[n]??={},d=q.contorno
   e.u=u;e.v=v;e.r=q.a-PI/2-GIRO;e.w=d?.ancho??.98;e.vel=abs(q.marcha??q.v??0);e.nivel=q.nivel??0
   const l=(d?.largo??2.24)-e.w*.9,c=d?.centro??0;e.circulos=l>3?[-1,-.5,0,.5,1].map(k=>c+k*l):CIRCULOS.map(k=>c+k*l/1.35);n++
  }
  sim.externos.length=n
 }
 // Frente a la terminal el piso es plano; en las rampas manda el relieve.
 const enAnden=(u,v,s,carril)=>u<232&&v<(carril.deck?112:100)&&s<900
 sim.nivelEn=(u,v,r,s,carril)=>{
  if(!carril.deck)return 0
  if(enAnden(u,v,s,carril))return 6.2
  const [x,z]=aMundo(u,v)
  return offsetPuente(x,z,rumbo(r),NaN)
 }
 let nivelMuestra=0
 const cotaEn=(u,v,V)=>{
  const [x,z]=aMundo(u,v);nivelMuestra=V.carril.deck?offsetPuente(x,z,rumbo(V.r),NaN):0
  return altura(x,z)+nivelMuestra+.187
 }
 sim.cota=V=>{
  if(enAnden(V.u,V.v,V.s,V.carril)){V.cabeceo=0;V.nivel=V.carril.deck?6.2:0;return V.carril.deck?PISO2:PISO1}
  const f=cos(V.r)*1.35,g=sin(V.r)*1.35,a=cotaEn(V.u+f,V.v+g,V),nivelFrente=nivelMuestra,b=cotaEn(V.u-f,V.v-g,V)
  V.nivel=(nivelFrente+nivelMuestra)/2;V.cabeceo=atan2(a-b,2.7);return (a+b)/2
 }
 // --- Cuadro de la cámara ------------------------------------------------------
 const vista=new T.Frustum(),vp=new T.Matrix4(),bola=new T.Sphere(new T.Vector3(),2.5);let hayVista=false
 sim.enCuadro=(u,v,y=1,r=5)=>{if(!hayVista)return true;const [x,z]=aMundo(u,v);bola.center.set(x,y+1,z);bola.radius=r;return vista.intersectsSphere(bola)}
 // La primera vez la escena ya lleva un rato andando: nadie la ve arrancar.
 let previo=1000
 const calentar=ms=>{const fin=performance.now()+ms;while(previo>0&&performance.now()<fin){sim.paso(.14);previo--}}
 // Adelanta mientras se arma el resto, para que al llegar en un viaje ya esté.
 const adelantar=()=>{calentar(movil?3:5);flota.avanzar(2);if(previo>0||flota.pendientes())setTimeout(adelantar,6)?.unref?.()}
 setTimeout(adelantar,0)?.unref?.()
 const api=(dt,u,v,y,camara)=>{
  if(camara?.matrixWorldInverse){camara.updateMatrixWorld?.();vista.setFromProjectionMatrix(vp.multiplyMatrices(camara.projectionMatrix,camara.matrixWorldInverse));hayVista=true}
  flota.avanzar(1.6)
  if(previo>0){chalecos.visible=false;return}
  sim.atendidos=sim.controles>0;sim.controles=0;sim.marco++
  sim.jugador.u=u;sim.jugador.v=v;sim.jugador.y=y;mirarTrafico()
  // El propio carro del jugador ya viene en la lista del tráfico.
  sim.jugador.auto=sim.externos.some(e=>hypot(e.u-u,e.v-v)<1)
  // Pasos de a lo sumo 50 ms para que nadie se salte un obstáculo.
  const n=dt>.05?2:1;for(let i=0;i<n;i++)sim.paso(dt/n)
  publicar(u,v,y)
  const noche=mats.noche?.value??0;flota.actualizar(u,v,noche)
  chalecos.visible=true
  conChaleco.forEach((p,i)=>chalecos.setMatrixAt(i,m.compose(pos.set(p.u,p.y+1.17,p.v),q4.setFromAxisAngle(Y,PI/2-p.a),uno)));chalecos.instanceMatrix.needsUpdate=true
  // Los carros quietos que se veían de lejos salen cuando entran estos.
  if(!estado.activo&&!flota.pendientes())estado.activo=true
  if(estado.lejanos)estado.lejanos.visible=!estado.activo
 }
 Object.assign(api,{sim,flota,muebles,vaciar})
 return api
}
