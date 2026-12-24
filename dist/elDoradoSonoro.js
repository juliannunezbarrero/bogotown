// Qué suena en la Terminal 1 y dónde. Las fuentes fijas salen de la planta y las
// móviles, de la gente que se dibuja. Cómo suena lo decide sonidoTerminal.js.
import {aMundo,F1,F2,F3,NORTE,puertas,rampas,torniquetes,mostradores,locales,mesas} from './elDoradoPlano.js'
import {bandasEquipaje} from './elDoradoPiezas.js'
const {abs,hypot,min,max}=Math
const COTAS=[F1,F1,F2,F3]
export function sonoroT1(){
 const fijas=[],poner=(tipo,u,v,y,mas)=>{const [x,z]=aMundo(u,v),o={tipo,id:tipo+fijas.length,u,v,y,x,z,...mas};fijas.push(o);return o}
 // De cada par de bandas basta una: el punto que suena se desliza con el jugador.
 for(const r of rampas)if(r.sube===1)poner('escalera',r.a[0],r.a[1],r.y0,{r})
 for(const [u0,u1,w] of bandasEquipaje)poner('cinta',(u0+u1)/2,w,F1,{u0,u1})
 for(const q of puertas)for(const n of q.niveles)poner('puerta',q.eje==='u'?q.c:0,q.eje==='u'?NORTE:q.c,COTAS[n],{abre:false})
 for(const [u,v] of torniquetes)poner('torniquete',u,v,F2)
 for(const [i,m] of mostradores.entries())if(i%4!==2)poner('counter',m.u,m.v,F2)
 for(const [u0,v0,u1,v1,n,cara,,,tipo] of locales)if(tipo==='cafe'||tipo==='comida'){
  const u=cara==='e'?u1:(u0+u1)/2,v=cara==='n'?v0:cara==='s'?v1:(v0+v1)/2
  if(tipo==='cafe')poner('cafe',u,v,COTAS[n]);poner('mesa',u,v,COTAS[n])
 }
 for(const [u,v,y] of mesas)poner('mesa',u,v,y)
 const api={y:F2,nivel:2,cercanos:20,total:90,fijas,quietos:[],andan:[],maletas:[],panico:0}
 const sitio=(q,k)=>{const [x,z]=aMundo(q.u,q.v);return Object.assign(k,{x,z,y:q.y,fase:q.fase})}
 let reloj=0,visto=0
 // (u,v,y) del jugador; gente es genteDorado(). Barato: la lista se revisa cuatro veces por segundo.
 api.actualizar=(dt,u,v,y,gente)=>{
  api.y=y;api.nivel=y<(F1+F2)/2?1:y<(F2+F3)/2?2:3
  for(const o of fijas){
   if(o.tipo==='puerta')o.abre=abs(o.y-y)<1.2&&(o.u-u)**2+(o.v-v)**2<27
   else if(o.r){const r=o.r,s=max(0,min(r.l,(u-r.a[0])*r.u+(v-r.a[1])*r.v));[o.x,o.z]=aMundo(r.a[0]+r.u*s,r.a[1]+r.v*s);o.y=r.y0+(r.y1-r.y0)*s/r.l}
   else if(o.u1!==undefined)[o.x,o.z]=aMundo(max(o.u0,min(o.u1,u)),o.v)
  }
  for(const k of api.andan)sitio(k.q,k)
  for(const k of api.maletas)sitio(k.q,k)
  if((reloj-=dt)>0)return
  reloj=.25
  if(!gente?.gente)return
  const quietos=[],andan=[];let cercanos=0,susto=visto
  gente.gente.forEach((q,i)=>{
   if(abs(q.y-y)>2.5||q.caido!==undefined)return
   const d=hypot(q.u-u,q.v-v);if(d>26)return
   if(q.susto>susto)susto=q.susto
   if(d<16)cercanos++
   if(q.anda>.5){if(d<14)andan.push({q,d,id:'g'+i,ritmo:.92+(i*7%10)*.018})}
   else if(d>3)quietos.push(sitio(q,{}))
  })
  // Una misma alarma asusta a cada quien por 7 a 12 s: sólo un salto mayor es otra.
  if(susto>visto+5.5){visto=susto;api.panico++}
  andan.sort((a,b)=>a.d-b.d);for(const k of andan)sitio(k.q,k)
  api.cercanos=cercanos;api.total=gente.dibujadas||0;api.quietos=quietos
  api.andan=andan.slice(0,3);api.maletas=andan.filter(k=>k.q.maleta).slice(0,3)
 }
 return api
}
