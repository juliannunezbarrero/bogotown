// Rampas vehiculares que bajan del andén a un sótano: abren el suelo con el mecanismo de los pasos inferiores
// (registrarPaso de desniveles.js), sin tocar el relieve, y se bajan a pie y en carro hasta el portón.
//
// Una rampa vive en el marco de su portería: s a la derecha de quien llega, d hacia la calle.
//  {en,eje, s, medio, arriba, abajo, boca, caida}: centro y semiancho libre; d donde empieza a bajar, donde ya es
//  plana y donde está el portón; y metros que baja.
import {registrarBarrera,registrarPaso} from './desniveles.js'
import {con,lad} from './salitreCPiezas.js'
const {min,max,floor,ceil,round}=Math
export const SUELO=.2,MURETE=.4
// Desnivel del eje: pendiente pareja con un metro de curva arriba y otro abajo.
export function desnivel(r,d){
 const L=r.arriba-r.abajo,c=1,p=r.caida/(L-c),t=max(0,min(L,r.arriba-d))
 return -(t<c?p*t*t/2/c:t<=L-c?p*(t-c/2):r.caida-p*(L-t)**2/2/c)
}
const mundo=(r,s,d)=>[r.en[0]+r.eje[0]*s-r.eje[1]*d,r.en[1]+r.eje[1]*s+r.eje[0]*d]
export const punto=(r,d,s=0)=>mundo(r,r.s+s,d)
// Máscara del suelo a 4 puntos por metro: de murete a murete, desde el andén hasta detrás del portón.
function mascara(rampas){
 const cajas=rampas.map(r=>({r,s:r.medio+MURETE/2,d0:r.boca-(r.fondo??2.7),d1:r.arriba-.1})),q=cajas.flatMap(({r,s,d0,d1})=>[[-s,d0],[s,d0],[s,d1],[-s,d1]].map(([a,d])=>punto(r,d,a)))
 const x0=floor(min(...q.map(p=>p[0])))-1,z0=floor(min(...q.map(p=>p[1])))-1,w=4*(ceil(max(...q.map(p=>p[0])))+1-x0),h=4*(ceil(max(...q.map(p=>p[1])))+1-z0),tiras=[]
 for(let j=0;j<h;j++){
  let ini=-1
  for(let i=0;i<=w;i++){
   const x=x0+(i+.5)/4,z=z0+(j+.5)/4,dentro=i<w&&cajas.some(({r,s,d0,d1})=>{const a=x-r.en[0],b=z-r.en[1],d=-a*r.eje[1]+b*r.eje[0];return Math.abs(a*r.eje[0]+b*r.eje[1]-r.s)<=s&&d>=d0&&d<=d1})
   if(dentro&&ini<0)ini=i
   if(!dentro&&ini>=0){tiras.push(j*w+ini,i-ini);ini=-1}
  }
 }
 return [x0,z0,w,h,tiras]
}
// Todas las rampas de una celda van en un solo registro: comparten la máscara.
export function registrarRampas(nombre,celda,rampas){
 const rutas=rampas.flatMap(r=>{
  const eje=[],N=round((r.arriba-r.abajo)/.5)
  for(let i=0;i<=N;i++){const d=r.arriba+(r.abajo-r.arriba)*i/N,[x,z]=punto(r,d);eje.push([x,z,desnivel(r,d)])}
  eje.push([...punto(r,r.boca),-r.caida])
  registrarBarrera(punto(r,r.boca,-r.medio),punto(r,r.boca,r.medio),-r.caida-.4,-.5)
  return [[r.medio,1,false,0,0,eje,false,false]]
 })
 registrarPaso(nombre,rutas,{celda,excavacion:mascara(rampas),recto:true})
}
// Dibujo. Los materiales del suelo se recortan con la máscara; dentro del hueco todo va en ladrillo y concreto.
export function rampaDibujo(k,r,n,{ladrillo,tapa,dintel,alturas,techo=.5}){
 const X=k.m+r.s,a=X-r.medio,b=X+r.medio,y=d=>SUELO+desnivel(r,d),piso=y(r.boca)
 if(!n){k.losa(con,0x5a5955,[[a,.24,r.arriba],[b,.24,r.arriba],[b,.24,r.boca],[a,.24,r.boca]]);return}
 const N=n===2?14:6,cortes=[r.arriba+.2,...Array.from({length:N+1},(_,i)=>r.arriba+(r.abajo-r.arriba)*i/N),r.boca]
 for(let i=1;i<cortes.length;i++){
  const [d,e]=[cortes[i-1],cortes[i]];k.losa(con,i%2?0x85847e:0x7d7c76,[[a,y(d)+(i===1?.015:0),d],[b,y(d)+(i===1?.015:0),d],[b,y(e),e],[a,y(e),e]])
 }
 // Muros de murete a fondo, sin junta con el piso, y remate inclinado.
 const f=r.arriba-.7,c=r.muro??0
 for(const [t,[y0,y1]] of [[-1,alturas[0]],[1,alturas[1]]]){
  const i=X+t*r.medio,o=i+t*MURETE
  k.doble(lad,ladrillo,[[i,piso-.1,r.boca],[i,piso-.1,c],[i,techo,c],[i,techo,r.boca]])
  k.doble(lad,ladrillo,[[i,piso-.1,c],[i,y(f)-.1,f],[i,y1,f],[i,y0,c]])
  k.doble(lad,ladrillo,[[o,0,c],[o,0,f],[o,y1,f],[o,y0,c]])
  const [p,q]=t<0?[o,i]:[i,o]
  k.losa(lad,tapa,[[p,y1,f],[q,y1,f],[q,y0,c],[p,y0,c]]);k.pa(lad,ladrillo,p,-.2,MURETE,y1+.2,f)
  const m=(i+o)/2
  for(const h of [.42,.8])k.va(0x25292b,[m,y0+h,c+.1],[m,y1+h,f-.05],.026,5,con)
  for(let j=0;j<4;j++){const g=j/3,d=c+.1+(f-.15-c)*g,s=y0+(y1-y0)*g;k.va(0x25292b,[m,s,d],[m,s+.8,d],.026,5,con)}
 }
 // Cielo del paso y dintel sobre la boca.
 k.cara(con,0x55544f,[k.P(a,techo,r.boca),k.P(b,techo,r.boca),k.P(b,techo,c),k.P(a,techo,c)],[0,0,2,0,2,.5,0,.5])
 if(dintel)k.pa(lad,dintel,a,techo,r.medio*2,.2,c+.03)
 // Portón negro de barrotes con marco y travesaño.
 const alto=techo-piso
 for(let s=a+.06;s<b;s+=n===2?.16:.5)k.pa(con,0x16181a,s,piso,.035,alto,r.boca+.02)
 for(const [h,g] of [[0,.1],[alto*.52,.08],[alto-.1,.1]])k.pa(con,0x16181a,a,piso+h,r.medio*2,g,r.boca+.035)
 for(const s of [a,X-.05,b-.1])k.pa(con,0x16181a,s,piso,.1,alto,r.boca+.04)
 if(n===2)k.pa(con,0xd8bb3a,X-r.medio*.45,piso+alto*.6,.36,.36,r.boca+.05)
 // Sótano: piso, cielo raso, columnas y muros en penumbra.
 const l=a-3.2,z=b+3.2,p=r.boca,g=p-(r.hondo??7.5),e=p-(r.fondo??2.7),h=.05
 k.losa(con,0x4a4946,[[l,piso,p],[z,piso,p],[z,piso,p-3],[l,piso,p-3]]);k.losa(con,0x2f2f2d,[[l,piso,p-3],[z,piso,p-3],[z,piso,g],[l,piso,g]])
 // Entre los muros del paso el cielo raso va a la altura del dintel; en lo demás, bajo el suelo del patio.
 const cielo=(c,x0,x1,d0,d1,t)=>k.cara(con,c,[k.P(x0,t,d1),k.P(x1,t,d1),k.P(x1,t,d0),k.P(x0,t,d0)],[0,0,(x1-x0)/3,0,(x1-x0)/3,1,0,1])
 cielo(0x3a3a37,a,b,p,e,techo);cielo(0x2c2c2a,l,a,p,e,h);cielo(0x2c2c2a,b,z,p,e,h);cielo(0x282826,l,z,e,g,h)
 k.pa(con,0x3f3e3a,a,h,b-a,techo-h,e)
 for(const s of [a,b])k.doble(con,0x3f3e3a,[[s,h,p],[s,h,e],[s,techo,e],[s,techo,p]])
 k.pa(con,0x232322,l,piso,z-l,h-piso,g)
 for(const [s,t] of [[l,1],[z,-1]]){const q=[k.P(s,piso,p),k.P(s,piso,g),k.P(s,h,g),k.P(s,h,p)];k.cara(con,0x2d2d2b,t>0?q:q.reverse(),[0,0,3,0,3,1,0,1])}
 for(const s of [l,b])k.cara(con,0x2d2d2b,[k.P(s+3.2,piso,p-.02),k.P(s,piso,p-.02),k.P(s,h,p-.02),k.P(s+3.2,h,p-.02)],[0,0,1,0,1,.7,0,.7])
 if(n===2){
  for(const s of [a-.7,X,b+.4])for(const d of [p-3.1,p-5.6])k.bo(con,0x57564f,s-.17,piso,.34,h+.02-piso,d-.17,d+.17)
  for(const s of [a+.5,b-1.7])k.pa(con,0xb9b36a,s,piso+.5,1.2,.12,g+.02)
 }
}
// Los muretes chocan a ras; abajo, el propio paso no deja salir de la rampa.
export const muretes=r=>[-1,1].map(t=>[r.s+t*(r.medio+MURETE/2),((r.muro??0)+r.arriba-.7)/2,MURETE,r.arriba-.7-(r.muro??0)])
