// Lista (c) de auditar_paredes.mjs: gradas dibujadas contra el piso que de verdad se pisa.
// Busca tramos de tres huellas o más y los sube caminando con el control del juego. Tres fallas: «hunde» (se camina por
// dentro de la grada), «flota» (los pies van por encima) y «frena» (deja subir y se
// tranca a mitad de camino). La que choca desde el primer peldaño está bien: es la entrada de una puerta cerrada.
// Las que están rodeadas de sólido no cuentan: nadie llega a ellas.
import * as M from './auditar_paredes_mundo.mjs'
import * as control from '../dist/control.js'
import {infraestructura} from '../dist/pisos.js'
const {abs,atan2,floor,hypot,max,min}=Math,{altura}=M.relieve
const p=control.actor,piso=infraestructura(M.T,M.scene,p,true,M.mats)
// Los pies: la cámara va a 1,64 m de ellos (control.js).
const pies=()=>p.height-1.64
const quieto=()=>{for(let k=0;k<20;k++)control.step(.1,0,0,false,false,piso)}
// Las cuadras vecinas tienen que estar registradas en espacio.js.
export function revisarGradas(q,sale){
 let tramos=0
 // Huellas: rectángulos planos de 20 a 75 cm de fondo y 80 cm o más de ancho.
 const H=[]
 for(const [r,m] of q.planos){
  if(r.length!==4||/letreros|mata|follaje|glass|paint/.test(m))continue
  const a=hypot(r[1][0]-r[0][0],r[1][2]-r[0][2]),b=hypot(r[2][0]-r[1][0],r[2][2]-r[1][2]),w=max(a,b),d=min(a,b)
  if(d<.2||d>.75||w<.8)continue
  const e=a>b?[r[1][0]-r[0][0],r[1][2]-r[0][2]]:[r[2][0]-r[1][0],r[2][2]-r[1][2]],l=hypot(...e)
  H.push({x:(r[0][0]+r[2][0])/2,z:(r[0][2]+r[2][2])/2,y:(r[0][1]+r[2][1])/2,u:e[0]/l,v:e[1]/l,w,d})
 }
 const caja=new Map(),k=(x,z)=>floor(x)*65536+floor(z)
 for(const h of H){const c=k(h.x,h.z);if(!caja.has(c))caja.set(c,[]);caja.get(c).push(h);h.Y=h.y+altura(h.x,h.z)}
 const sigue=(h,s)=>{let o=null;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const g of caja.get(k(h.x+a,h.z+b))??[]){
  const X=g.x-h.x,Z=g.z-h.z,paso=abs(X*h.v-Z*h.u),lado=abs(X*h.u+Z*h.v),dy=(g.Y-h.Y)*s
  if(dy>.09&&dy<.24&&paso>.15&&paso<.8&&lado<.35&&abs(g.u*h.u+g.v*h.v)>.97&&(!o||paso<o.paso))o={g,paso}
 }return o?.g}
 const usada=new Set()
 for(const h of H){
  if(usada.has(h)||sigue(h,-1))continue
  const t=[h];for(let g;(g=sigue(t.at(-1),1))&&t.length<60&&!t.includes(g);)t.push(g)
  if(t.length<3)continue
  for(const g of t)usada.add(g)
  const [a,b]=[t[0],t.at(-1)],L=hypot(b.x-a.x,b.z-a.z);if(L<.3)continue
  // Un techo escalonado o una moldura no es una grada: la primera huella arranca del piso.
  if(a.y>.75)continue
  tramos++
  const ux=(b.x-a.x)/L,uz=(b.z-a.z)/L,x0=a.x-ux*1,z0=a.z-uz*1
  if(piso.libre(x0,z0,.29))continue
  Object.assign(p,{x:x0,z:z0,a:atan2(ux,-uz),seat:null,v:0});piso.instalar();quieto()
  let peor=0,donde=null,freno=null
  for(let n=0;n<200;n++){
   const s=(p.x-x0)*ux+(p.z-z0)*uz;if(s>L+1)break
   const X=p.x,Z=p.z;control.step(.1,1,0,false,false,piso)
   if(hypot(p.x-X,p.z-Z)<.01){freno=[p.x,p.z,s-1];break}
   for(let k=0;k<3;k++)control.step(.1,0,0,false,false,piso)
   for(const g of t)if(abs((p.x-g.x)*ux+(p.z-g.z)*uz)<g.d/2){const e=pies()+altura(p.x,p.z)-g.Y;if(abs(e)>abs(peor)){peor=e;donde=g}}
  }
  const falla=peor<-.35?'hunde':peor>.35?'flota':freno&&freno[2]>.5&&freno[2]<L-.5?'frena':null
  if(falla)sale({id:q.id,falla,x:+a.x.toFixed(1),z:+a.z.toFixed(1),rumbo:+atan2(ux,-uz).toFixed(2),huellas:t.length,sube:+(b.Y-a.Y+.17).toFixed(2),ancho:+a.w.toFixed(1),error:+peor.toFixed(2),avance:freno?+freno[2].toFixed(1):null,lugar:M.lugar(a.x,a.z)})
 }
 return tramos
}
