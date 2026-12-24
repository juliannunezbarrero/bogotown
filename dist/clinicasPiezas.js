// Piezas de las clínicas privadas (clinicasPrivadas.js): bloques con sus fachadas, cubiertas de teja, letras y
// emblemas en trazo, y ambulancias. Sólo usan materiales que el juego ya tiene.
import {instanciarAutos} from './autosQuietos.js'
import {autoReal} from './autosReales.js'
const {hypot,cos,sin,min,max,round,PI}=Math
export const lad='ladrilloFoto',con='concretoFoto',sol='solid',vid='glass',met='steel'
export const negro=0x25292b
const esc=m=>m===lad||m===con?1/3:.5
const area=r=>r.reduce((s,[x,z],i)=>{const [u,v]=r[(i+1)%r.length];return s+x*v-z*u},0)
export const centro=r=>[0,1].map(k=>r.reduce((s,p)=>s+p[k],0)/r.length)
export function dentroDe(x,z,r){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}
 return d
}
// Marco propio de cada clínica: s a lo largo de su frente, d hacia un costado.
export function planta([ox,oz],[bx,bz]){
 const l=hypot(bx-ox,bz-oz),u=(bx-ox)/l,v=(bz-oz)/l,q=(s,d)=>[ox+u*s-v*d,oz+v*s+u*d]
 q.inv=(x,z)=>{x-=ox;z-=oz;return [x*u+z*v,-x*v+z*u]}
 q.giro=Math.atan2(v,u)
 return q
}
// Cara de un muro: s hacia la derecha de quien mira desde afuera, d hacia afuera. Bajo 3 m sigue el terreno; de ahí
// para arriba los pisos quedan horizontales (ciudad.js suma el relieve después).
export function cara(C,a,c){
 const {b,base,altura}=C,L=hypot(c[0]-a[0],c[1]-a[1]),u=(c[0]-a[0])/L,v=(c[1]-a[1])/L
 const xz=(s,d=0)=>[a[0]+u*s-v*d,a[1]+v*s+u*d]
 const P=(s,y,d=0)=>{const [x,z]=xz(s,d);return [x,y+(base-altura(x,z))*min(1,max(0,y/3)),z]}
 const k={L,xz,P,giro:Math.atan2(v,u),n:C.n,
  pa(m,c,x,y,w,h,d=0){
   if(w<.01||h<.01)return
   const e=esc(m),p=x*e,q=y*e,r=p+w*e,t=q+h*e
   b.face(m,[P(x,y,d),P(x+w,y,d),P(x+w,y+h,d),P(x,y+h,d)],c,[p,q,r,q,r,t,p,t])
  },
  // Cuerpo que sale de la pared: frente, costados, tapa y, si se ve, el fondo.
  cu(m,c,x,y,w,h,d0,d1,tapa=c){
   k.pa(m,c,x,y,w,h,d1)
   const e=esc(m),t=(d1-d0)*e,q=h*e
   b.face(m,[P(x,y,d0),P(x,y,d1),P(x,y+h,d1),P(x,y+h,d0)],c,[0,0,t,0,t,q,0,q])
   b.face(m,[P(x+w,y,d1),P(x+w,y,d0),P(x+w,y+h,d0),P(x+w,y+h,d1)],c,[0,0,t,0,t,q,0,q])
   b.face(m,[P(x,y+h,d1),P(x+w,y+h,d1),P(x+w,y+h,d0),P(x,y+h,d0)],tapa,[0,0,w*e,0,w*e,t,0,t])
   if(y>1.7)b.face(m,[P(x,y,d0),P(x+w,y,d0),P(x+w,y,d1),P(x,y,d1)],tapa,[0,0,w*e,0,w*e,t,0,t])
  },
  bo(m,c,x,y,w,h,d0,d1,tapa=c){
   k.cu(m,c,x,y,w,h,d0,d1,tapa)
   const e=esc(m);b.face(m,[P(x+w,y,d0),P(x,y,d0),P(x,y+h,d0),P(x+w,y+h,d0)],c,[0,0,w*e,0,w*e,h*e,0,h*e])
  },
  // Cara libre con puntos [s,y,d].
  li(m,c,q){b.face(m,q.map(r=>P(...r)),c,q.flatMap(([s,y,d])=>[(s+d)*esc(m),(y+d)*esc(m)]))},
  cara3(c,p){b.face(sol,p,c)},
  va(c,q,w,r,n=5){b.rod(sol,c,P(...q),P(...w),r,r,n)}
 }
 return k
}
export function tapa(C,r,y,m,c){
 const {b,T,base,altura}=C
 for(const t of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
  const p=t.map(i=>r[i]);if(area(p)>0)p.reverse()
  b.face(m,p.map(([x,z])=>[x,y+(base-altura(x,z))*min(1,y/3),z]),c,p.flatMap(([x,z])=>[x/3,z/3]))
 }
}
// Levanta un anillo de muros con su cubierta. fach(k,lado) pinta cada cara; lado es el número del tramo en el anillo.
export function bloque(C,r,y,H,[m,c],techo,fach,ocultas=[]){
 const giro=area(r)<0,n=r.length
 for(let i=0;i<n;i++){
  if(ocultas.includes(i))continue
  const a=r[i],e=r[(i+1)%n],k=giro?cara(C,a,e):cara(C,e,a)
  k.pa(m,c,0,y,k.L,H-y)
  fach?.(k,i)
 }
 if(techo)tapa(C,r,H-.02,con,techo)
}
// Rectángulo en el marco de la clínica. Lados: 0 el de d0, 1 el de s1, 2 el de d1, 3 el de s0.
export const rect=(q,s0,d0,s1,d1)=>[q(s0,d0),q(s1,d0),q(s1,d1),q(s0,d1)]
export const semilla=(a,b,c)=>{const h=sin(a*12.9898+b*78.233+c*37.719)*43758.5453;return h-Math.floor(h)}
const tonos=[0x4b575d,0x5c6a70,0x434f55,0xa9b0ae,0x68767b,0x8d9795]
export const tono=h=>tonos[Math.floor(h*tonos.length)]
// Rejilla de ventanas. De cerca, cada una con su marco; a media distancia, una faja por piso cortada por machones; de
// lejos, sólo la faja.
export function ventanas(k,{y,pisos,h,x0=.8,x1=k.L-.8,paso=3.2,w=1.8,alto=1.5,marco=0xc9ccca,muro,hojas=2,d=.04,claro}){
 const n=k.n,W=x1-x0
 if(W<w*.7)return
 const N=max(1,round(W/paso)),e=W/N,ini=x0+(e-w)/2
 for(let j=0;j<pisos;j++){
  const Y=y+j*h
  if(n<2){k.pa(vid,claro??0x6a777c,ini,Y,W-e+w,alto,d);continue}
  for(let i=0;i<N;i++){
   const x=ini+i*e
   k.pa(sol,marco,x-.07,Y-.07,w+.14,alto+.14,d)
   for(let q=0;q<hojas;q++)k.pa(vid,claro??tono(semilla(x+k.giro*9,j,q)),x+q*w/hojas+.02,Y,w/hojas-.04,alto,d+.03)
  }
 }
 if(n===1)for(let i=0;i<N-1;i++)k.pa(...muro,ini+i*e+w,y-.2,e-w,(pisos-1)*h+alto+.4,d+.03)
}
// Ventanal con montantes: el vidrio es uno solo y los perfiles van encima.
export function ventanal(k,x,y,w,h,d=.05,c=0x5a7078,px=1.5,py=1.7,perfil=0x9fa8aa){
 k.pa(vid,c,x,y,w,h,d)
 if(k.n<2)return
 const N=max(1,round(w/px)),M=max(1,round(h/py))
 for(let i=0;i<=N;i++)k.pa(sol,perfil,x+w*i/N-.03,y,.06,h,d+.03)
 for(let j=0;j<=M;j++)k.pa(sol,perfil,x,y+h*j/M-.03,w,.06,d+.035)
}
// Cuatro aguas de teja sobre un rectángulo del marco q, con alero, cielo raso blanco y filo oscuro.
export function teja(C,q,s0,d0,s1,d1,H,R,c,vuelo=.9){
 const {b,base,altura}=C
 s0-=vuelo;d0-=vuelo;s1+=vuelo;d1+=vuelo
 const P=(s,d,y)=>{const [x,z]=q(s,d);return [x,y+base-altura(x,z),z]}
 const F=(m,c,p)=>{ // siempre mirando hacia arriba salvo el cielo raso
  const v=p.map(t=>P(...t)),[A,B,D]=v,ny=(B[2]-A[2])*(D[0]-A[0])-(B[0]-A[0])*(D[2]-A[2])
  b.face(m,ny>0?v:v.reverse(),c,p.flatMap(([s,d])=>[s/2,d/2]))
 }
 const w=(d1-d0)/2,l=(s1-s0)/2,a=min(w,l),y=H,z=H+R,A=l>=w?[s0+a,(d0+d1)/2,z]:[(s0+s1)/2,d0+a,z],E=l>=w?[s1-a,(d0+d1)/2,z]:[(s0+s1)/2,d1-a,z]
 const v=[[s0,d0,y],[s1,d0,y],[s1,d1,y],[s0,d1,y]],oscuro=c-0x141008
 if(l>=w){F(con,c,[v[0],v[1],E,A]);F(con,oscuro,[v[2],v[3],A,E]);F(con,oscuro,[v[1],v[2],E]);F(con,c,[v[3],v[0],A])}
 else{F(con,c,[v[0],v[1],A]);F(con,oscuro,[v[1],v[2],E,A]);F(con,c,[v[2],v[3],E]);F(con,oscuro,[v[3],v[0],A,E])}
 if(!C.n)return
 const r=[[s0,d0],[s1,d0],[s1,d1],[s0,d1]].map(p=>q(...p)),sentido=area(r)<0
 for(let i=0;i<4;i++){
  const f=r[i],g=r[(i+1)%4],k=sentido?cara(C,f,g):cara(C,g,f)
  k.pa(sol,0x2c2a29,0,H-.16,k.L,.17,.01)
  if(C.n>1)k.li(con,0xd9d6cc,[[0,H-.15,-vuelo],[k.L,H-.15,-vuelo],[k.L,H-.15,0],[0,H-.15,0]])
 }
}
// ---------- Trazos: cada línea va con uniones a inglete, en metros sobre el plano del muro ----------
export function trazo(k,pts,g,c,d){
 const m=g/2,q=pts,n=q.length-1,cerr=hypot(q[0][0]-q[n][0],q[0][1]-q[n][1])<1e-6
 const dir=i=>{const [a,b]=q[i],[e,f]=q[i+1],L=hypot(e-a,f-b)||1;return [-(f-b)/L,(e-a)/L]}
 const w=Array.isArray(g)?i=>(g[0]+(g[1]-g[0])*sin(PI*i/n))/2:()=>m
 const lado=q.map(([x,y],i)=>{
  const A=dir(i?i-1:cerr?n-1:0),B=dir(i<n?i:cerr?0:n-1),f=w(i)/max(.5,1+A[0]*B[0]+A[1]*B[1]),u=(A[0]+B[0])*f,v=(A[1]+B[1])*f
  return [k.P(x+u,y+v,d),k.P(x-u,y-v,d)]
 })
 for(let i=0;i<n;i++)k.cara3(c,[lado[i][1],lado[i+1][1],lado[i+1][0],lado[i][0]])
}
// Curva suave que pasa por los puntos (Catmull-Rom), para los emblemas calcados de foto.
export function suave(p,m=4){
 const r=[]
 for(let i=0;i<p.length-1;i++){
  const [a,b,c,e]=[p[max(0,i-1)],p[i],p[i+1],p[min(p.length-1,i+2)]]
  for(let j=0;j<m;j++){const t=j/m;r.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-e[q])*t*t+(3*b[q]-a[q]-3*c[q]+e[q])*t*t*t)))}
 }
 return [...r,p.at(-1)]
}
export const arco=(x,y,r,R,a,e,n=8)=>Array.from({length:n+1},(_,i)=>{const t=(a+(e-a)*i/n)*PI/180;return [x+r*cos(t),y+R*sin(t)]})
// Letras de trazo grueso (paloseco) vistas en las fachadas: [ancho, trazo...] en una caja de alto 1; minúsculas a .7.
const A=arco,X=.7
export const seco={
 B:[.66,[[.08,0],[.08,1],[.34,1],...A(.34,.76,.22,.24,80,-80,6),[.08,.52]],[[.34,.52],...A(.35,.26,.25,.26,80,-80,6),[.08,0]]],A:[.76,[[0,0],[.32,1],[.44,1],[.76,0]],[[.15,.3],[.61,.3]]],C:[.74,A(.4,.5,.34,.5,42,318,12)],D:[.74,[[.08,0],[.08,1],[.3,1],...A(.32,.5,.36,.5,80,-80,8),[.08,0]]],
 E:[.58,[[.56,0],[.08,0],[.08,1],[.56,1]],[[.08,.52],[.5,.52]]],G:[.8,[...A(.4,.5,.34,.5,42,350,12),[.74,.44],[.44,.44]]],H:[.74,[[.08,0],[.08,1]],[[.66,0],[.66,1]],[[.08,.52],[.66,.52]]],
 I:[.22,[[.11,0],[.11,1]]],L:[.52,[[.08,1],[.08,0],[.5,0]]],M:[.9,[[.08,0],[.08,1],[.2,1],[.45,.2],[.7,1],[.82,1],[.82,0]]],N:[.74,[[.08,0],[.08,1],[.18,1],[.56,0],[.66,0],[.66,1]]],
 O:[.8,A(.4,.5,.34,.5,0,360,16)],P:[.64,[[.08,0],[.08,1],[.34,1],...A(.34,.74,.24,.26,80,-80,6),[.08,.48]]],Q:[.8,A(.4,.5,.34,.5,0,360,16),[[.5,.25],[.78,-.04]]],
 R:[.68,[[.08,0],[.08,1],[.36,1],...A(.36,.75,.24,.25,80,-80,6),[.08,.5]],[[.36,.5],[.64,0]]],S:[.64,[...A(.32,.74,.24,.26,40,260,8),...A(.32,.26,.25,.26,80,-140,8)]],
 T:[.62,[[0,1],[.62,1]],[[.31,1],[.31,0]]],U:[.72,[[.08,1],[.08,.34],...A(.36,.32,.28,.32,190,350,8),[.64,.34],[.64,1]]],Y:[.72,[[0,1],[.36,.48],[.72,1]],[[.36,.48],[.36,0]]],V:[.74,[[0,1],[.33,0],[.41,0],[.74,1]]],' ':[.32],
 a:[.6,[[.09,X-.12],...A(.3,X-.2,.2,.2,140,20,5),[.51,0]],[[.51,.42],[.28,.4],...A(.27,.2,.2,.2,90,280,6),[.51,.16]]],c:[.56,A(.32,.35,.24,.35,48,312,10)],
 d:[.62,A(.29,.35,.22,.35,0,360,12),[[.53,1],[.53,0]]],e:[.6,[[.08,.36],[.53,.36],...A(.31,.35,.22,.35,8,315,10)]],f:[.4,[[.16,0],[.16,.8],...A(.3,.8,.14,.2,180,85,4)],[[0,X],[.36,X]]],
 i:[.2,[[.1,0],[.1,X]],[[.1,.84],[.1,1]]],'í':[.24,[[.1,0],[.1,X]],[[.07,.82],[.24,1.06]]],l:[.2,[[.1,0],[.1,1]]],
 m:[.92,[[.1,0],[.1,X]],[[.1,.44],...A(.28,.46,.18,.24,170,0,6),[.46,0]],[[.46,.44],...A(.64,.46,.18,.24,170,0,6),[.82,0]]],
 n:[.6,[[.1,0],[.1,X]],[[.1,.44],...A(.3,.46,.2,.24,170,0,6),[.5,0]]],o:[.6,A(.3,.35,.22,.35,0,360,12)],p:[.62,[[.1,X],[.1,-.28]],A(.33,.35,.22,.35,0,360,12)],
 r:[.4,[[.1,0],[.1,X]],[[.1,.4],...A(.32,.44,.2,.26,170,75,4)]],s:[.5,[...A(.25,.52,.17,.18,40,260,6),...A(.25,.17,.18,.17,80,-140,6)]],t:[.38,[[.16,.92],[.16,.14],...A(.28,.13,.12,.13,190,285,4)],[[0,X],[.36,X]]],
 u:[.6,[[.1,X],[.1,.24],...A(.3,.22,.2,.22,190,350,6),[.5,.24]],[[.5,X],[.5,0]]],v:[.54,[[0,X],[.25,0],[.29,0],[.54,X]]],y:[.56,[[0,X],[.29,.02]],[[.56,X],[.24,-.18],...A(.12,-.18,.1,.12,-20,-110,3)]]
}
seco['é']=[.6,...seco.e.slice(1),[[.26,.82],[.44,1.06]]]
// Capitales romanas de la Shaio: astas gruesas, uniones finas y remates. Los trazos llevan su grosor relativo.
const g=1,f=.42,pie=(x,y,w=.13)=>[f,[x-w,y],[x+w,y]]
const romana={
 A:[.82,[g,[.38,1],[.72,0]],[f,[.4,1],[.1,0]],[f,[.2,.34],[.6,.34]],pie(.1,.02,.1),pie(.72,.02)],
 C:[.8,[[f,g*1.1],...A(.44,.5,.36,.49,310,50,14)],[f,[.7,.98],[.7,.74]]],D:[.9,[g,[.16,0],[.16,1]],[[f,g*1.1],...A(.34,.5,.47,.49,-92,92,12)],[f,[.03,.98],[.36,.98]],[f,[.03,.02],[.36,.02]]],
 F:[.62,[g,[.16,0],[.16,1]],[f,[.03,.98],[.56,.98],[.56,.8]],[f,[.16,.52],[.46,.52]],[f,[.46,.62],[.46,.42]],pie(.16,.02)],
 H:[.94,[g,[.18,0],[.18,1]],[g,[.76,0],[.76,1]],[f,[.18,.52],[.76,.52]],pie(.18,.02),pie(.18,.98),pie(.76,.02),pie(.76,.98)],
 I:[.36,[g,[.18,0],[.18,1]],pie(.18,.02),pie(.18,.98)],L:[.64,[g,[.17,0],[.17,1]],[f,[.04,.02],[.58,.02],[.62,.24]],pie(.17,.98)],
 N:[.94,[f,[.16,0],[.16,1]],[g,[.14,1],[.76,0]],[f,[.77,0],[.77,1]],pie(.16,.02),pie(.77,.98),pie(.08,.98,.08)],
 O:[.94,[[f,g*1.1],...A(.47,.5,.37,.49,90,270,10)],[[f,g*1.1],...A(.47,.5,.37,.49,-90,90,10)]],
 S:[.62,[[f,g*1.2],...A(.31,.73,.21,.25,30,250,8),...A(.31,.26,.23,.25,75,-150,8)],[f,[.52,.98],[.52,.74]],[f,[.08,.28],[.08,.02]]],
 U:[.88,[g,[.17,1],[.17,.34]],[[g,f],...A(.45,.34,.28,.33,180,350,8)],[f,[.73,.3],[.73,1]],pie(.17,.98),pie(.73,.98)],' ':[.3]
}
romana['Ó']=[...romana.O,[f*1.3,[.44,1.1],[.64,1.3]]]
// Escribe con las letras de arriba dentro de una caja: x es el borde izquierdo, y la línea de base.
export function escribe(k,texto,x,y,ancho,alto,grueso,c,d,abc=seco,aire=.13){
 const total=[...texto].reduce((t,l)=>t+abc[l][0]+aire,-aire),e=ancho/total
 for(const l of texto){
  const [w,...t]=abc[l]
  for(const r of t){
   // Las romanas traen su grosor (fijo, o de punta a centro) antes de los puntos.
   const propio=abc===romana,g=!propio?grueso:Array.isArray(r[0])?r[0].map(v=>v*grueso):r[0]*grueso
   let p=propio?r.slice(1):r
   if(k.n<2&&p.length>7)p=p.filter((_,i)=>i%2===0||i===p.length-1)
   trazo(k,p.map(([u,v])=>[x+u*e,y+v*alto]),g,c,d)
  }
  x+=(w+aire)*e
 }
}
export {romana}
// Ambulancias: la Ducato del juego en instancias (autosQuietos.js), con franja, estrella de la vida, avisos traseros y
// barra de luces pegados a su lata. lista: [x, z, rumbo como en ?calle=, color de la franja].
export function* ambulancias(C,lista,mats){
 const {b,T,n,altura}=C
 // Sin la malla del catálogo quedarían las franjas en el aire.
 if(!b.g||!autoReal('ducato',false))return
 yield* instanciarAutos(b,T,mats,altura,lista.map(([x,z,a])=>[x,z,a,.17,'ducato',0xf1f2f0,0]),n,null,'Ambulancias')
 for(const [x,z,a,franja] of lista){
  // s hacia atrás del furgón y e hacia su derecha.
  const K={...C,base:altura(x,z)},P=(s,e)=>[x-sin(a)*s+cos(a)*e,z+cos(a)*s+sin(a)*e],W=1.045,Y=.17
  const lados=[cara(K,P(2.42,W),P(-2.27,W)),cara(K,P(-2.27,-W),P(2.42,-W))]
  lados.forEach((k,i)=>{
   const f=s=>i?s+2.27:2.42-s,tira=(c,s0,s1,y,h,d=0)=>k.pa(sol,c,min(f(s0),f(s1)),y+Y,Math.abs(s1-s0),h,d)
   tira(franja,-1.15,2.36,.93,.2);tira(0xc7322c,-1.15,2.36,.8,.07)
   if(n===2)for(const r of [0,60,120]){const e=f(1.35),u=.27*cos(r*PI/180),v=.27*sin(r*PI/180);trazo(k,[[e-u,1.45+Y-v],[e+u,1.45+Y+v]],.13,0x1f4e9e,.012)}
  })
  if(n<2)continue
  const at=cara(K,P(2.47,-.95),P(2.47,.95)),te=cara(K,P(-.45,-.62),P(-.45,.62))
  at.pa(sol,franja,.05,.93+Y,1.8,.2);at.pa(sol,0xc7322c,.05,.8+Y,1.8,.07)
  te.bo(sol,0xc22a24,0,2.2+Y,.6,.15,-.05,.24);te.bo(sol,0x2a57b8,.64,2.2+Y,.6,.15,-.05,.24)
  yield
 }
}
