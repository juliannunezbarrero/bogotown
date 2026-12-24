// Multicentro, al oriente de Unicentro, entre la Avenida 127 y la Calle 122: bloques de seis pisos con cintas de vidrio y culatas
// ciegas, torres junto al parque, casas de teja, patios de ladrillo, porterías, senderos, plazoletas, rejas, árboles y parque.
// Las fichas y los trazos salen de source/multicentro/datos.py.
// Sin materiales nuevos. El detalle va sólo en las caras que se ven desde una calle o un sendero; el resto, la media distancia
// y lo lejano van en una pieza con las ventanas del sombreador ('urbano').
import {edificios,casas,senderos,plazoletas,arboles,setos,muebles,bahias,rotonda,garita} from './multicentroDatos.js'
import {pieles} from './casasPieles.js'
import {dibujarParques} from './parques.js'
import {cupo} from './cupos.js'
import {dentro,lados,pinceles,cotas,seto} from './pinceles.js'
const {hypot,max,min,round,floor,abs,atan2,cos,sin,PI}=Math
const LAD='ladrilloFoto',PISO=2.65,BASE=.85,BAJOS=4
const celda=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
export const celdasMulticentro=[...new Set([edificios,casas,senderos,arboles,muebles].flatMap(o=>Object.keys(o)))]
export const sustituye=(id,c)=>!!(edificios[c]?.[id]||casas[c]?.[id]||deCasas.has(id))
// Las hileras de casas cruzan de celda: su predio se quita donde esté.
const deCasas=new Set(Object.values(casas).flatMap(c=>Object.keys(c).map(Number)))
export const altoDe=([tipo,,pisos])=>tipo==='porteria'?3:BASE+pisos*PISO
export function arboladoOnce(id,d){
 for(const l of senderos[id]??[])d[2].push([6,l.map(p=>[...p])])
 for(const p of plazoletas[id]??[])d[2].push([5,p.map(q=>[...q])])
 for(const a of arboles[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<9))d[3].push([...a])
}
// Carros en batería junto a la calle y en los patios de ladrillo. Sin modelo propio: los pone el juego sólo de cerca.
const azar=(x,z)=>{const h=sin(x*12.9898+z*78.233)*43758.5453;return h-floor(h)}
export const parqueaderos=Object.values(bahias).flat().map((f,i)=>({id:'multicentro.'+i,suelo:.31,cupos:f.map(([x,z,a])=>cupo(x,z,a,{ocupado:azar(x,z)<.7}))}))
export function murosInstitucionales(id,rect){
 for(const [tipo,x,z,a] of muebles[id]??[]){const [w,f]={banca:[1.7,.6],luz:[.2,.2],gym:[1.1,.6],mesa:[1.6,1.9],juego:[1.5,3]}[tipo];rect(x,z,w,f,a)}
 if(id===celda(...rotonda))rect(...rotonda,6.4,6.4,0)
 if(id===celda(...garita))rect(garita[0],garita[1],5,3,garita[2])
}


function edificio(b,n,id,[tipo,op,pisos,ring,cod,atico],altura,T){
 const [piso,suelo]=cotas(ring,altura),cuenta={n:abs(+id)%50},{rgb,pon,lado,planta,caja}=pinceles(b,altura,T,piso,cuenta)
 const MURO=op.h?n===2?'concretoFoto':LAD:LAD,muro=rgb(op.c),faja=rgb(op.b??op.c),sombra=muro.clone().multiplyScalar(.42),alfajia=muro.clone().multiplyScalar(1.15),oscuro=rgb('#25282a'),losa=rgb('#c8c3b7')
 const torre=tipo==='torre',cuerpo=atico?pisos-1:pisos,y1=BASE+cuerpo*PISO,y2=BASE+pisos*PISO,techo=rgb(op.t??'#b5b3ad'),serie=abs(+id)%3
 const Y=k=>BASE+k*PISO
 // Una pieza con las ventanas del sombreador de fachadas (edificios.js).
 const lisa=(h,L,l,t,p,tinte,abierta)=>{if(!abierta){pon('urbano',[h.P(0,l),h.P(0,t),h.P(L,t),h.P(L,l)],tinte,[0,-2,0,-2,0,-2,0,-2]);return}
  const B=max(1,round(L/3.4)),a=(2+serie)*1024+256+128,k=min(15,p),v=k*512+(4+(op.h?2:0))*16+.25;pon('urbano',[h.P(0,l),h.P(0,t),h.P(L,t),h.P(L,l)],tinte,[a,v,a,v+k,a+B,v+k,a+B,v])}
 if(tipo==='porteria'){porteria();return}
 if(n<2){
  for(const l of lados(ring))if(l.L>.05)lisa(lado(l),l.L,suelo,y1+.55,cuerpo,op.r&&l.i%2?rgb(op.r):muro,l.L>2.6&&cod[l.i]%10>0)
  planta(ring,y1+.5,'urbano',techo)
  if(atico){if(n)for(const l of lados(atico))lisa(lado(l),l.L,y1,y2+.3,1,muro,l.L>6);planta(atico,y2+.3,'urbano',techo)}
  return
 }
 const S=lados(ring);let mayor=S[0];for(const l of S)if(l.L>mayor.L)mayor=l
 const giro=atan2(mayor.v,mayor.u)
 for(const l of S){
  const {L,i}=l,k=cod[i]%10,cerca=cod[i]>9,h=lado(l),{P,pared,cara,tapa,cielo,cristal,repisa}=h;if(L<.05)continue
  const tope=y1+.55,vecinas=[cod[(i+S.length-1)%S.length]%10,cod[(i+1)%S.length]%10]
  if(!k||!cerca){
   if(!k||L<2.6)cara(MURO,muro,0,L,suelo,tope);else lisa(h,L,suelo,tope,cuerpo,muro,true)
   cara(MURO,sombra,L,0,y1,tope,-.18);continue
  }
  cara(MURO,op.r&&k===1?rgb(op.r):muro,0,L,suelo,tope);tapa(MURO,alfajia,0,L,tope,-.2,.05);if(tope>y1)cara(MURO,sombra,L,0,y1,tope,-.2)
  if(torre){tramosTorre(h,L);continue}
  if(k===2){
   // Cinta de vidrio de lado a lado entre antepechos que sobresalen; en los pisos bajos, con su perfilería.
   const a=.35,e=L-.35,vidrio=op.h&&op.b!==op.c?'#3d454a':'#5e737a',f0=op.s?1:0
   if(tipo==='patio'){patio(h,L);continue}
   for(let p=0;p<cuerpo;p++){
    const y=Y(p),bajo=p<BAJOS;if(p<f0){acceso(h,L);continue}
    if(bajo)repisa(MURO,faja,a-.1,e+.1,y-.28,y+.92,.2,faja.clone().multiplyScalar(1.12));else{cara(MURO,faja,a-.1,e+.1,y-.28,y+.92,.2);tapa(MURO,alfajia,a-.1,e+.1,y+.92,0,.2)}
    cristal(a,e,y+.92,y+2.37,.05,vidrio)
    if(p<3){const m=max(2,round((e-a)/1.7));for(let j=0;j<=m;j++){const s=a+(e-a)*j/m;cara('solid',oscuro,s-(j%2?.025:.05),s+(j%2?.025:.05),y+.92,y+2.37,.08)}}
   }
   repisa(MURO,faja,a-.1,e+.1,Y(cuerpo)-.28,tope+.02,.2,alfajia)
   continue
  }
  if(k===3){entrada(h,L);continue}
  // Culata: la cinta dobla la esquina medio metro y al centro quedan una o dos columnas de ventanas pequeñas.
  const c=L>7.6?2:L>2.4?1:0
  for(let p=0;p<cuerpo;p++){
   const y=Y(p)
   if(L>5&&tipo==='bloque'&&!op.s){if(vecinas[0]===2)cristal(0,.7,y+.92,y+2.37,.03,'#3d454a');if(vecinas[1]===2)cristal(L-.7,L,y+.92,y+2.37,.03,'#3d454a')}
   for(let j=0;j<c;j++){const s=c>1?L*(j?.68:.36):L/2,w=tipo==='patio'||op.s?.72:.42;if(p<BAJOS)cara('solid',oscuro,s-w-.05,s+w+.05,y+.98,y+2.2,.02);cristal(s-w,s+w,y+1.03,y+2.15,.035);if(p<BAJOS)tapa(MURO,alfajia,s-w-.1,s+w+.1,y+.98,0,.09)}
  }
 }
 planta(ring,y1+.02,'concretoFoto',techo)
 if(atico)ultimo()
 else for(let i=0;i<2;i++){const l=S[(i*3+1)%S.length],x=l.x+l.u*l.L/2-l.v*2.6,z=l.z+l.v*l.L/2+l.u*2.6;if(dentro(ring,x,z))caja(MURO,muro,x,z,y1,4,2.4,3,giro)}
 // Ático retirado: ventanal a la terraza, pérgola metálica, chimenea y el cuarto de la escalera.
 function ultimo(){
  const A=lados(atico);let N=0
  for(const l of A){
   const h=lado(l);if(l.L<.05)continue
   h.cara(MURO,muro,0,l.L,y1,y2+.3);h.cara(MURO,sombra,l.L,0,y2,y2+.3,-.18);if(l.L<6)continue
   h.cristal(.6,l.L-.6,y1+.15,y1+2.3,.04,op.h?'#3d454a':'#5e737a')
   if(N++<2&&(abs(+id)+N)%3){
    const a=.8,e=l.L*.55;for(const s of [a,e])h.cara('solid',oscuro,s-.05,s+.05,y1,y1+2.35,2)
    h.cara('solid',oscuro,a-.1,e+.1,y1+2.35,y1+2.47,2);for(let s=a;s<=e+.01;s+=(e-a)/4)h.tapa('solid',oscuro,s-.05,s+.05,y1+2.47,0,2.05),h.cielo('solid',oscuro,s-.05,s+.05,y1+2.36,0,2.05)
   }
  }
  planta(atico,y2+.02,'concretoFoto',techo)
  let X=0,Z=0;const m=atico.length/2;for(let i=0;i<atico.length;i+=2){X+=atico[i]/m;Z+=atico[i+1]/m}
  if(dentro(atico,X,Z))caja(MURO,muro,X,Z,y2,3.4,1.7,2.8,giro)
  const l=A.reduce((a,c)=>c.L>a.L?c:a),x=l.x+l.u*l.L*.3-l.v*1.1,z=l.z+l.v*l.L*.3+l.u*1.1
  if(dentro(atico,x,z)){caja(MURO,muro,x,z,y2,1.3,1.5,.7,giro);caja('solid',oscuro,x,z,y2+1.62,1.6,.1,1,giro)}
 }
 // Punto fijo: puerta de vidrio bajo una losa y, encima, la tira de ventanas de la escalera.
 function entrada({P,cara,cristal,repisa},L){
  const m=L/2,w=min(1.1,L/2-.35),[x,,z]=P(m,0,.6),y=min(.3,max(-1.4,altura(x,z)-piso+.17))
  cara('solid',oscuro,m-w-.08,m+w+.08,y,y+2.4,.03);cristal(m-w,m+w,y+.05,y+2.32,.05);cara('solid',oscuro,m-.03,m+.03,y,y+2.32,.07)
  repisa('solid',losa,max(.05,m-w-.3),min(L-.05,m+w+.3),y+2.5,y+2.68,1.2)
  for(let p=1;p<cuerpo;p++)cristal(m-w*.6,m+w*.6,Y(p)-.55,Y(p)+.75,.04)
 }
 // Calle 122: primer piso con vestíbulo de vidrio, peldaños y garaje.
 function acceso({P,cara,cristal,tapa,repisa},L){
  const m=L/2,[x,,z]=P(m,0,1),y0=min(.35,max(-1.2,altura(x,z)-piso+.17)),y=y0+(op.h?.6:0)
  repisa('solid',losa,m-3,m+3,y+2.75,y+2.95,1.1);cara('solid',oscuro,m-2.6,m+2.6,y,y+2.7,.03);cristal(m-2.5,m+2.5,y+.06,y+2.6,.05)
  for(const s of [-1.2,0,1.2])cara('solid',oscuro,m+s-.04,m+s+.04,y,y+2.6,.08)
  // Escalinata con muretes de piedra (11B-66, feb 2025).
  if(op.h)for(let j=0;j<4;j++)repisa('solid',losa,m-2.6,m+2.6,y-.7,y-.02-j*.15,.4+(j+1)*.36)
  if(L>13){cara('solid',oscuro,1,5.4,y0,y0+2.3,.03);for(let j=0;j<4;j++)cara('solid',rgb('#4b4e50'),1.05,5.35,y0+.1+j*.54,y0+.56+j*.54,.05);cristal(L-5,L-1,1.1,2.4,.04)}
 }
 // Patios de ladrillo: ventanas sueltas y, cada tres vanos, un mirador de vidrio sobre antepecho.
 function patio({cara,cristal,repisa,tapa},L){
  const c=max(2,round(L/3.3)),g=L/c
  for(let j=0;j<c;j++)for(let p=0;p<cuerpo;p++){
   const s=(j+.5)*g,y=Y(p);if(j%3===1&&g>2.6){repisa(MURO,muro,s-1.3,s+1.3,y-.2,y+.8,p<BAJOS?.45:.3,alfajia);cristal(s-1.25,s+1.25,y+.8,y+2.35,p<BAJOS?.4:.25);if(p<BAJOS)for(const q of [-1.25,-.42,.42,1.25])cara('solid',oscuro,s+q-.03,s+q+.03,y+.8,y+2.35,.43)}
   else{cara('solid',oscuro,s-.7,s+.7,y+.92,y+2.27,.02);cristal(s-.64,s+.64,y+.97,y+2.22,.035)}
  }
 }
 // Torres: ventanas por vano; con `r`, franjas de ladrillo oscuro con mirador entre franjas blancas.
 function tramosTorre({cara,cristal,repisa},L){
  if(L<2.4)return
  const c=max(1,round(L/3.1)),g=L/c
  for(let j=0;j<c;j++){
   const s=(j+.5)*g,franja=op.r&&j%3===1;if(franja)cara(LAD,rgb(op.r),j*g,(j+1)*g,suelo,y1+.55,.06)
   for(let p=0;p<cuerpo;p++){
    const y=Y(p),w=min(1.05,g/2-.3)
    if(!p){if(j%2){cara('solid',oscuro,s-w,s+w,.2,2.5,.07)}continue}
    if(franja&&p<BAJOS+1&&g>2.4)repisa(LAD,rgb(op.r),s-w-.15,s+w+.15,y-.2,y+.75,.5)
    cristal(s-w,s+w,y+.78,y+2.25,franja?.09:.03)
   }
  }
  if(op.r)return
  for(const p of [3,8])if(p<cuerpo)cara(LAD,alfajia,0,L,Y(p)-.16,Y(p)+.02,.05)
 }
 // Portería: un piso, fascia ancha que vuela, vidrio a la calle y puerta.
 function porteria(){
  const t=2.75,S=lados(ring);let m=S[0];for(const l of S)if(cod[l.i]>9&&(cod[m.i]<10||l.L>m.L))m=l
  for(const l of S){
   if(l.L<.05)continue
   const {cara,cristal,repisa}=lado(l);cara(MURO,muro,0,l.L,suelo,t)
   if(n<2){repisa(MURO,muro,0,l.L,t-.35,t+.25,0);continue}
   repisa(MURO,op.h?muro:losa,-.5,l.L+.5,t-.12,t+.42,.55)
   if(l.L>2.6&&cod[l.i]>9){const p=l===m&&l.L>3.6?1.3:0;cara('solid',oscuro,.4+p,l.L-.4,.95,2.45,.02);cristal(.46+p,l.L-.46,1,2.4,.04);if(p)cara('solid',rgb('#3a2c22'),.45,1.4,.02,2.35,.03)}
  }
  planta(ring,t+.42,n===2?'concretoFoto':'urbano',techo)
 }
}
// --- Casas: ladrillo quemado, un techo de teja a dos aguas por volumen, hastiales de madera y chimeneas ---
function casa(b,n,[x,z,w,d,t,pisos,fuera],k,altura,T,mats){
 const PIEL=mats.pielPopular?'pielPopular':LAD,piso=altura(x,z),co=cos(t),si=sin(t),largo=w>=d,h=(pisos>1?5:2.7)+(k%4)*.22,pend=.62,vuelo=n===2?.42:.3,W=w/2,D=d/2
 const P=(a,y,c)=>{const X=x+a*co-c*si,Z=z+a*si+c*co;return [X,piso+y-altura(X,Z),Z]},rgb=c=>new T.Color(c)
 const uv=(piel,l)=>{const [c,E]=pieles[piel];return PIEL===LAD?l.map(v=>v/3):l.map((v,i)=>i%2?v/E:c*128+64+v/E)}
 const muro=rgb(['#ffffff','#f1e2d8','#e4d4ca'][k%3]),barro=rgb(['#ffe9dc','#f0d6c6','#ffdfca'][k%3]),madera=rgb('#7a4a2a'),oscuro=rgb('#2b2622')
 // Contorno en planta con la calle a la izquierda, como las huellas.
 const E=[[-W,-D,W,-D],[W,-D,W,D],[W,D,-W,D],[-W,D,-W,-D]],cumbre=h+pend*(largo?D:W)
 E.forEach(([a,c,e,f],i)=>{
  const L=hypot(e-a,f-c),u=(e-a)/L,v=(f-c)/L,Q=(s,y,o=0)=>P(a+u*s+v*o,y,c+v*s-u*o),aire=fuera>>i&1,hastial=largo===(i%2===1)
  if(aire||hastial||n===2)b.face(PIEL,[Q(0,-1),Q(0,h),Q(L,h),Q(L,-1)],muro,uv('quemado',[0,-1,0,h,L,h,L,-1]))
  if(hastial){b.face(PIEL,[Q(0,h),Q(L/2,cumbre),Q(L,h)],muro,uv('quemado',[0,h,L/2,cumbre,L,h]))
   if(n===2&&aire&&L>4){b.face('solid',[Q(L*.2,h+.1,.03),Q(L/2,cumbre-.25,.03),Q(L*.8,h+.1,.03)],madera,[0,0,.5,1,1,0]);const g=min(1.1,L*.16);b.face('glass',[Q(L/2-g,h+.15,.06),Q(L/2-g,h+.95,.06),Q(L/2+g,h+.95,.06),Q(L/2+g,h+.15,.06)],rgb('#6b7f84'),[k+1,-1024,k+1,-1023,k,-1023,k,-1024])}}
  if(n<2||!aire||L<3)return
  const hueco=(s,m,l,t,c,o)=>b.face('solid',[Q(s-m,l,o),Q(s-m,t,o),Q(s+m,t,o),Q(s+m,l,o)],c,[0,0,0,1,1,1,1,0]),vano=(s,m,l,t)=>{hueco(s,m+.09,l-.09,t+.09,madera,.02);b.face('glass',[Q(s-m,l,.045),Q(s-m,t,.045),Q(s+m,t,.045),Q(s+m,l,.045)],rgb('#5d6f74'),[k+2,-1024,k+2,-1023,k,-1023,k,-1024])}
  if((k+i)%3===0&&L>5){hueco(L*.3,1.2,-.2,2.15,rgb('#8a5a30'),.03);for(let j=0;j<4;j++)hueco(L*.3,1.15,.02+j*.52,.06+j*.52,oscuro,.04);hueco(L*.72,.5,-.1,2.1,rgb('#8f5a2c'),.03)}
  else vano(L/2,min(1.1,L*.24),.85,2.1)
  if(pisos>1)vano(L/2,min(.95,L*.2),3.4,4.55)
 })
 // Faldones con alero, su canto y la cara de abajo.
 const A=(largo?W:D)+vuelo,B=(largo?D:W)+vuelo,y0=h-pend*vuelo+.08,yc=cumbre+.08,G=(a,y,c)=>largo?P(a,y,c):P(c,y,-a),l=hypot(B,yc-y0)
 for(const s of [1,-1]){
  b.face(PIEL,[G(-A*s,y0,B*s),G(A*s,y0,B*s),G(A*s,yc,0),G(-A*s,yc,0)],barro,uv('teja',[0,0,2*A,0,2*A,l,0,l]))
  if(n===2){b.face('solid',[G(-A*s,y0-.14,B*s),G(A*s,y0-.14,B*s),G(A*s,y0,B*s),G(-A*s,y0,B*s)],oscuro,[0,0,1,0,1,1,0,1]);b.face('solid',[G(-A*s,yc-.14,0),G(A*s,yc-.14,0),G(A*s,y0-.14,B*s),G(-A*s,y0-.14,B*s)],madera,[0,0,1,0,1,1,0,1])
   for(const q of [1,-1])b.face('solid',[G(A*q,y0-.14,B*q*s*1),G(A*q,yc-.14,0),G(A*q,yc,0),G(A*q,y0,B*q*s*1)],madera,[0,0,1,0,1,1,0,1])}
 }
 if(n===2&&k%3===0&&w*d>30){const [X,,Z]=P(largo?W*.5:0,0,largo?0:D*.5);b.box(LAD,rgb('#93604a'),X,piso+cumbre+.35-altura(X,Z),Z,.9,1.5,.6,t);b.box('solid',rgb('#c8c3b7'),X,piso+cumbre+1.15-altura(X,Z),Z,1.1,.1,.8,t)}
}
// --- Jardín: setos del separador, glorieta, garita del parque y bahías de parqueo ---
const AMARILLO='#e8e07a',VERDE='#c4d6a4'
function glorieta(b,n,T,mats){
 const [x,z]=rotonda,N=n===2?14:8,p=(r,i)=>[x+r*cos(i*2*PI/N),z+r*sin(i*2*PI/N)]
 for(let i=0;i<N;i++){const [a,c]=p(2.9,i),[e,f]=p(2.9,i+1);seto(b,T,mats,a,c,e,f,.6,.75,AMARILLO)}
 if(n<2)return
 for(let i=0;i<28;i++){const a=i*2*PI/28,e=(i+1)*2*PI/28,q=(r,t,y)=>[x+r*cos(t),y,z+r*sin(t)],c=new T.Color(i%2?'#d9a92c':'#26282a');b.face('solid',[q(3.42,e,.02),q(3.42,e,.33),q(3.42,a,.33),q(3.42,a,.02)],c,[0,0,0,1,1,1,1,0]);b.face('solid',[q(3.42,e,.33),q(3.22,e,.33),q(3.22,a,.33),q(3.42,a,.33)],c,[0,0,0,1,1,1,1,0])}
 for(const [r,i,h] of [[0,0,1.7],[1.5,2,1.1],[1.6,7,1.2],[1.5,11,1]]){const [X,Z]=p(r,i);b.rod('solid',0x5b4633,[X,.1,Z],[X,h*.6,Z],.06,.06,5);const c=new T.Color('#8ea06a'),w=h*.45;for(const [y,e,a,o] of [[-.3,.1,.6,1],[.1,.42,1,.55]])b.rod('grass',c,[X,h+y*h,Z],[X,h+e*h,Z],w*a,w*o,8)}
}
function bahia(b,n,T,fila){
 // Losa de concreto con juntas de ladrillo, franja que cruza el andén y topes amarillos.
 for(const [x,z,a] of fila){
  const u=cos(a),v=sin(a),f=[sin(a),-cos(a)],Q=(s,y,o)=>[x+u*s+f[0]*o,y,z+v*s+f[1]*o],p=(m,c,s0,s1,o0,o1,y)=>b.face(m,[Q(s0,y,o0),Q(s1,y,o0),Q(s1,y,o1),Q(s0,y,o1)],new T.Color(c),[s0/3,o0/3,s1/3,o0/3,s1/3,o1/3,s0/3,o1/3])
  p('concretoFoto','#a9a69c',-1.25,1.25,-2.6,2.6,.3)
  if(n===2){p('solid','#9a5a42',-1.25,-1.15,-2.6,2.6,.312);b.box('solid',new T.Color('#e0b52e'),...(q=>[q[0],.37,q[2]])(Q(0,0,2.2)),1.7,.13,.18,a)}
 }
}
function casetaParque(b,n,altura,T){
 // Garita de ladrillo con techo inclinado y ventanas de madera, junto a la glorieta (jun 2023).
 const [x,z,a]=garita,y=.2,L=new T.Color('#b5694a');b.box(LAD,L,x,y+1.2,z,5,2.4,3,a);b.box('solid',new T.Color('#8d4b34'),x,y+2.55,z,6,.3,4,a)
 if(n<2)return
 for(const s of [-1.3,1.1])for(const k of [1,-1])b.box('glass',new T.Color('#5d6f74'),x+cos(a)*s-sin(a)*1.5*k,y+1.55,z+sin(a)*s+cos(a)*1.5*k,1.5,1,.06,a)
}
export function* dibujar(b,t,n,d,altura,T,mats){
 for(const [id,f] of Object.entries(edificios[t.id]??{})){edificio(b,n,id,f,altura,T);yield}
 for(const [id,l] of Object.entries(casas[t.id]??{}))for(let i=0;i<l.length;i++){casa(b,n,l[i],i+(+id%7),altura,T,mats);if(i%8===7)yield}
 if(!n)return
 for(const s of setos[t.id]??[])seto(b,T,mats,...s,1.1,.75,AMARILLO)
 for(const f of bahias[t.id]??[])bahia(b,n,T,f)
 if(t.id===celda(...rotonda))glorieta(b,n,T,mats)
 if(t.id===celda(...garita))casetaParque(b,n,altura,T)
 yield* dibujarParques(b,t.id,n,altura,muebles[t.id]??[])
}
