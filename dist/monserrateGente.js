// Gente del Camino de Peregrinos: quienes suben y bajan, y quien atiende cada grupo de puestos.
// Son las personas realistas del juego, con las animaciones de protagonista.js. Sólo existen cerca del jugador.
import {mobile} from './render.js'
import {protagonista} from './protagonista.js'
import * as senda from './monserrateSendero.js'
const {abs,atan2,floor,hypot}=Math
export function genteSendero(T,scene){
 let tiempo=0
 const VESTIR=mobile?['hombre17','mujer07','mujer14']:['hombre17','mujer04','hombre04','mujer08','hombre12','mujer14','hombre07','mujer07'],TOPE=mobile?2:5
 const avatares=[],atienden=[[980.75,-2.7],[1770,3],[1794.4,3]]
 const avatar=i=>avatares[i]??={av:protagonista(T,scene,{persona:VESTIR[i%VESTIR.length],sinEquipo:true}),e:{x:0,y:0,z:0,a:0,velocidad:0,visible:false},s:null}
 return function gente(p,dt){
  tiempo+=dt
  const s0=p.seat?null:senda.cercano(p.x,p.z)?.[0]??null
  if(s0===null&&!avatares.length)return
  for(let i=0;i<TOPE;i++){
   if(s0===null){const q=avatares[i];if(q){q.e.visible=false;q.av.actualizar(dt,q.e);q.s=null}continue}
   const q=avatar(i)
   if(q.s===null||abs(q.s-s0)>75){
    // Entra lejos de la vista, de frente o por detrás, con su propio paso y su carril.
    const lado=q.s===null?(i%2?1:-1):q.s<s0?1:-1
    q.s=s0+lado*(q.s===null?18+i*11:62+(i*7)%9);q.sube=(i*5+floor(tiempo))%3>0?1:-1;q.paso=.95+.13*i;q.d=q.sube*.55+(i%2?.12:-.1)
   }
   q.s+=q.sube*q.paso*dt
   if(q.s<3||q.s>senda.LARGO-3){q.e.visible=false;q.av.actualizar(dt,q.e);continue}
   const [x,z,u,v]=senda.punto(q.s),e=q.e
   e.x=x-v*q.d;e.z=z+u*q.d;e.y=senda.cotaSendero(q.s);e.a=atan2(u*q.sube,-v*q.sube);e.velocidad=q.paso
   // No se le encima al jugador: espera a que pase.
   if(hypot(e.x-p.x,e.z-p.z)<.75){q.s-=q.sube*q.paso*dt;e.velocidad=0}
   e.visible=true;q.av.actualizar(dt,e)
  }
  // En el hueco entre dos puestos, de cara al camino.
  atienden.forEach(([s,d],k)=>{
   const cerca=s0!==null&&abs(s0-s)<45,i=TOPE+k;if(!cerca&&!avatares[i])return
   const q=avatar(i),[x,z,u,v]=senda.punto(s),g=Math.sign(d)
   Object.assign(q.e,{x:x-v*d,z:z+u*d,y:senda.losa(s),a:atan2(v*g,u*g),velocidad:0,visible:cerca});q.av.actualizar(dt,q.e)
  })
 }
}
