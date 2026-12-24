// Fachadas, cubiertas y piezas propias de los colegios de Chapinero y el centro. Las llama colegiosNorte.js, que trae el
// resto de cada campus: canchas, pisos, árboles y porterías. El trazado sale de source/colegios/chapinero.py.
import {borde,centro,desde,horario} from './nacional.js'
const {hypot,cos,sin,PI,ceil,round,max,min,abs}=Math
const vidrio='#4a5c62',claro='#e9e8e2',piedra='#c9bfa6',LAD='ladrilloFoto'
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],len=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
// Borde a-b con el frente hacia afuera del campus.
const afuera=(e,c)=>{const f=borde(...e.p),o=centro(c.lindero),m=f.largo/2;return len(desde(f,m,1),o)<len(desde(f,m,-1),o)?borde(f.q,f.a):f}
const caja=(f,a,b,v,w)=>horario([desde(f,a,v),desde(f,b,v),desde(f,b,w),desde(f,a,w)])
// Ventana de marco claro: marco, vidrio, parteluces y peinazos.
function ventana(k,e,u,v,y,h,{marco=claro,vert=1,hor=0,vid=vidrio,d=.03}={}){
 k.paño(e,u,v,y,h,marco,'solid',d)
 const n=vert+1,m=hor+1,g=.07,w=(v-u-g)/n,t=(h-g)/m
 if(n*m>3){k.paño(e,u+g,v-g,y+g,h-2*g,vid,'glass',d+.02);for(let i=1;i<n;i++)k.paño(e,u+i*w,u+i*w+g,y,h,marco,'solid',d+.03);for(let i=1;i<m;i++)k.paño(e,u,v,y+i*t,g,marco,'solid',d+.03)}
 else for(let i=0;i<n;i++)for(let j=0;j<m;j++)k.paño(e,u+g+i*w,u+(i+1)*w,y+g+j*t,t-g,vid,'glass',d+.02)
}

// Letra en vector: los trazos de colegiosNorte.js y las mayúsculas que allá no están. x crece hacia la derecha de quien mira.
const mas={G:[1,[[[.78,.8],[.5,.96],[.2,.85],[.04,.5],[.2,.15],[.5,.04],[.86,.18],[.86,.48],[.54,.48]]]],M:[1.06,[[[.06,0],[.1,1],[.48,.3],[.86,1],[.9,0]]]],H:[.9,[[[.06,1],[.06,0]],[[.74,1],[.74,0]],[[.06,.52],[.74,.52]]]]}
const anchoDe=(k,t)=>[...t].reduce((s,l)=>s+(mas[l]??k.util.letra[l])[0],0)
function* texto(k,pl,t,x,y,alto,W,color,g=.16){
 const s=W/anchoDe(k,t);let u=x,i=0
 for(const l of t){const [w,z]=mas[l]??k.util.letra[l];for(const q of z)pl.trazo((q.length>9?q.filter((_,j)=>j%2===0||j===q.length-1):q).map(([p,h])=>[u+p*s,y+h*alto]),alto*g,color,.004);u+=w*s;if(++i%8===0)yield}
 yield
}
// Plano de letrero sobre un borde, con el cero en u.
const letrero=(k,f,u,salida,y)=>k.util.plano(k,desde(f,u),[f.uz,-f.ux],salida,h=>y+h-k.altura(...desde(f,u)))

// ---------- Fachadas: sólo caras que dan a la calle, de cerca y a media distancia ----------
export const fachadas={
 // Bloque de 1950 del Liceo Francés: ventanas verticales de marco blanco, cornisa clara y ático de ventanas menores.
 *frances(k,ed,e,y){
  const L=e.largo,h=ed.h,n=max(1,round((L-.8)/3.3)),w=(L-.8)/n
  if(k.n<2){for(const [g,H] of [[.9,1.7],[4.4,2],[8.4,1.6]])k.paño(e,.6,L-.6,y+g,H,'#77736b','solid',.03);return}
  k.paño(e,0,L,y+7.75,.32,'#b9b4a8','solid',.16);k.paño(e,0,L,y+h-.35,.35,'#b9b4a8','solid',.2)
  for(let j=0;j<n;j++){const m=.4+(j+.5)*w;ventana(k,e,m-.85,m+.85,y+.9,1.7);ventana(k,e,m-.85,m+.85,y+4.4,2.1,{hor:1});ventana(k,e,m-.65,m+.65,y+8.5,1.55);if(j%6===5)yield}
  yield
 },
 // Preescolar de la Séptima: ladrillo liso con ventanales anchos y, abajo, una franja baja.
 *maternal(k,ed,e,y){
  const L=e.largo,n=max(1,round(L/8.5)),w=L/n
  k.paño(e,0,L,y+ed.h-.3,.34,'#a9a59b','solid',.07)
  for(let j=0;j<n;j++){
   const m=(j+.5)*w,r=min(w*.36,2.6)
   if(r<.8)continue
   if(k.n<2){k.paño(e,m-r,m+r,y+6.2,1.6,vidrio,'solid',.03);continue}
   ventana(k,e,m-r,m+r,y+6.2,1.7,{vert:4});ventana(k,e,m-r,m+r*.4,y+2.9,1,{vert:2});ventana(k,e,m-r*.8,m+r*.8,y+.6,.9,{vert:2})
  }
  yield
 },
 // Gimnasio de la Calle 86: bloque abujardado, ventana corrida, losa y lucernario inclinado.
 *gimnasio86(k,ed,e,y){
  const L=e.largo,a=.8,b=L*.72
  if(L<12)return
  k.paño(e,a,b,y+.8,1.7,vidrio,k.n?'glass':'solid',.04)
  const p=(u,v,h)=>k.punto(desde(e,u,v),h),z=(u0,u1,v0,h0,v1,h1,c,m)=>k.b.face(m,[p(u1,v0,h0),p(u0,v0,h0),p(u0,v1,h1),p(u1,v1,h1)],c,m==='glass'?[0,0,4,0,4,1,0,1]:undefined)
  k.paño(e,.2,L-.2,y+2.75,.75,'#a5a196','solid',.6);z(.2,L-.2,.6,y+3.5,.45,y+3.5,'#a5a196','solid');z(.2,L-.2,0,y+2.75,.6,y+2.75,'#77746b','solid')
  z(.2,L-.2,.45,y+3.5,.05,y+4.5,'#8ea3a8','glass')
  if(k.n<2)return
  const n=round((b-a)/2.2);for(let j=0;j<=n;j++){const u=a+(b-a)*j/n;k.paño(e,max(0,u-.06),u+.06,y+.8,1.7,claro,'solid',.07)}
  for(const h of [.72,2.45])k.paño(e,a-.06,b+.06,y+h,.1,claro,'solid',.08)
  const m=round(L/1.9);for(let j=1;j<m;j++){const u=L*j/m;k.b.face('solid',[p(u+.05,.47,y+3.52),p(u-.05,.47,y+3.52),p(u-.05,.07,y+4.52),p(u+.05,.07,y+4.52)],claro)}
  for(let g=.45;g<ed.h-.2;g+=.9)if(g<.7||g>4.6)k.paño(e,0,L,y+g,.03,'#6f6c64','solid',.015)
  yield
 },
 // San Bartolomé La Merced: planta baja alta de ventanas angostas y cuatro pisos de franjas marfil y ladrillo.
 *merced(k,ed,e,y){
  const L=e.largo,n=max(1,round((L-.6)/3.1)),w=(L-.6)/n
  for(let f=0;f<4;f++){
   const g=y+6.1+f*3.4
   k.paño(e,0,L,g,1.75,'#b4573a','solid',.03);if(k.n<2)continue
   for(let j=0;j<n;j++){const m=.3+(j+.5)*w,r=min(1.15,w*.4);ventana(k,e,m-r,m+r,g+.05,1.65,{vert:2,d:.045})}
   yield
  }
  if(k.n<2)return
  const p=round(L/2.3);for(let j=0;j<p;j++){const m=L*(j+.5)/p;k.paño(e,m-.32,m+.32,y+1.5,3,'#39454a','glass',.03)}
  k.paño(e,0,L,y+5.2,.22,'#cbbd97','solid',.1);k.paño(e,0,L,y+ed.h-.3,.32,'#efe8d0','solid',.12);yield
 },
 // Rosario: losas crema y ventanal corrido con cortinas moradas a tramos.
 *rosario(k,ed,e,y){
  const L=e.largo,P=ed.h/ed.q,n=max(1,round(L/2.6))
  for(let f=0;f<ed.q;f++){
   const g=y+f*P+1.05
   k.paño(e,.3,L-.3,g,1.8,'#465058',k.n<2?'solid':'glass',.03);if(k.n<2)continue
   for(let j=0;j<n;j++){const a=.3+(L-.6)*j/n,b=.3+(L-.6)*(j+1)/n;if((j*5+f*3)%7<3)k.paño(e,a+.1,b-.1,g+.08,1.64,(j+f)%2?'#5d4f86':'#74669a','solid',.045);k.paño(e,max(0,a-.05),a+.05,g,1.8,claro,'solid',.06)}
   k.paño(e,0,L,y+(f+1)*P-.28,.28,'#c3bd98','solid',.14);yield
  }
 },
 // Escalera de estructura azul en la punta del bloque.
 *marcoAzul(k,ed,e,y){
  if(k.n<2)return
  const L=e.largo,P=ed.h/ed.q
  for(let f=0;f<ed.q;f++){k.paño(e,.5,L-.5,y+f*P+.6,P-1,'#2a3038','solid',.03);k.paño(e,.4,L-.4,y+f*P+1.5,.12,'#d9962f','solid',.06)}
  yield
 },
 // Claustro del Jordán: ladrillo, ventanas pequeñas por pares y último piso crema.
 *jordan(k,ed,e,y){
  const L=e.largo,P=ed.h/ed.q,n=max(1,round(L/3)),w=L/n
  k.paño(e,0,L,y+ed.h-P,P-.05,'#cdb98f','solid',.03)
  for(let f=0;f<ed.q;f++){
   const g=y+f*P+1
   if(k.n<2){k.paño(e,.6,L-.6,g+.1,1.1,vidrio,'solid',.05);continue}
   for(let j=0;j<n;j++){const m=(j+.5)*w;k.paño(e,m-.75,m+.75,g-.08,1.5,'#d8cdb2','solid',.05);k.paño(e,m-.65,m-.04,g,1.34,vidrio,'glass',.07);k.paño(e,m+.04,m+.65,g,1.34,vidrio,'glass',.07)}
   yield
  }
 },
 // Bloque de la Calle 70: franjas rojas y ventana corrida.
 *jordanRojo(k,ed,e,y){
  const L=e.largo,P=ed.h/ed.q
  for(let f=0;f<ed.q;f++){
   k.paño(e,0,L,y+f*P+.2,1,'#b04a44','solid',.04);k.paño(e,.3,L-.3,y+f*P+1.25,1.45,'#566268',k.n<2?'solid':'glass',.03);if(k.n<2)continue
   const n=round(L/2.4);for(let j=0;j<=n;j++){const u=.3+(L-.6)*j/n;k.paño(e,max(0,u-.05),min(L,u+.05),y+f*P+1.25,1.45,claro,'solid',.06)}
  }
  yield
 },
 // Champagnat: zócalo de piedra con arcos, dos pisos entre fajas de piedra y ático de ventanas arqueadas.
 *champagnat(k,ed,e,y){
  const L=e.largo,n=max(1,round(L/4.05)),w=L/n,C='#d3c7a8',N='#343c40',vid=k.n<2?'solid':'glass'
  k.paño(e,0,L,y,4.75,C,'solid',.06);k.paño(e,0,L,y+11.9,.35,C,'solid',.22);k.paño(e,0,L,y+ed.h-.5,.5,C,'solid',.28)
  if(k.n<2){k.paño(e,.8,L-.8,y+.9,2.6,N,'solid',.08);k.paño(e,.8,L-.8,y+5.9,2,vidrio,'solid',.05);k.paño(e,.8,L-.8,y+9.2,2,vidrio,'solid',.05);return}
  k.paño(e,0,L,y+4.75,.3,C,'solid',.3)
  for(let j=0;j<n;j++){
   const m=(j+.5)*w,R=min(1.25,w*.36)
   if(R<.7)continue
   const P=(u,h,v)=>k.punto(desde(e,m+u,v),y+h)
   // Vano en arco: antepecho, luz y medio punto en tres caras.
   k.paño(e,m-R,m+R,y+.95,1.75,N,'glass',.09)
   for(let i=0;i<4;i+=2){const t=q=>[R*cos(PI*q/4),2.7+R*sin(PI*q/4)],[a,b,c]=[t(i),t(i+1),t(i+2)];k.b.face('glass',[P(-0,2.7,.09),P(a[0],a[1],.09),P(b[0],b[1],.09),P(c[0],c[1],.09)].reverse(),N,[0,0,1,0,1,1,0,1])}
   for(const u of [-R*.36,R*.36])k.paño(e,m+u-.03,m+u+.03,y+.95,2.6,'#1d2224','solid',.12)
   k.paño(e,m-1.12,m+1.12,y+5.05,6.85,C,'solid',.07)
   for(const [g,h] of [[5.75,2.2],[9.05,2.15]]){k.paño(e,m-.9,m+.9,y+g,h,N,'glass',.1);for(const u of [-.3,.3])k.paño(e,m+u-.03,m+u+.03,y+g,h,'#23292c','solid',.13);k.paño(e,m-.9,m+.9,y+g+h*.6,.06,'#23292c','solid',.13)}
   k.paño(e,m-.82,m+.82,y+12.4,2,C,'solid',.07);k.paño(e,m-.62,m+.62,y+12.55,1.6,N,'glass',.1);k.paño(e,m-.03,m+.03,y+12.55,1.6,'#23292c','solid',.13)
   if(j%3===2)yield
  }
  yield
 },
 // Torre de la escalera, con ventanas sueltas y remate de tres arquillos.
 *torreChampagnat(k,ed,e,y){
  const L=e.largo,C='#d3c7a8',N='#343c40',m=L/2
  k.paño(e,0,L,y,4.75,C,'solid',.06);k.paño(e,0,L,y+ed.h-.6,.6,C,'solid',.3);if(k.n<2)return
  k.paño(e,0,L,y+4.75,.3,C,'solid',.3)
  for(const g of [6.4,9.6,12.8]){k.paño(e,m-.85,m+.85,y+g,1.9,C,'solid',.07);k.paño(e,m-.65,m+.65,y+g+.2,1.5,N,'glass',.1)}
  for(const u of [-.8,0,.8]){k.paño(e,m+u-.34,m+u+.34,y+16.2,1.5,C,'solid',.07);k.paño(e,m+u-.22,m+u+.22,y+16.35,1.2,N,'glass',.1)}
  yield
 },
 // Bloque de la Carrera 18: enchape de piedra clara, franja verde abajo y ventanas apaisadas.
 *champagnatNorte(k,ed,e,y){
  const L=e.largo;k.paño(e,0,L,y,2.7,'#2f7a55','solid',.04);k.paño(e,0,L,y,.5,'#3a3f3d','solid',.06)
  for(const [g,h] of [[2.95,.6],[6.6,1.4],[10,1.4]]){
   if(k.n<2){k.paño(e,1,L-1,y+g,h,'#4a5154','solid',.04);continue}
   const n=max(1,round(L/4.6));for(let j=0;j<n;j++){const m=L*(j+.5)/n;k.paño(e,m-1.6,m+1.6,y+g,h,'#4a5154','glass',.05);k.paño(e,m-.04,m+.04,y+g,h,'#8d8a80','solid',.08)}
  }
  yield
 },
 // Pabellón blanco de la Carrera 18: ventanas en arco rebajado con marco ocre.
 *champagnatPatio(k,ed,e,y){
  const L=e.largo,n=max(1,round(L/4.6))
  k.paño(e,0,L,y,1.3,'#a4503c','solid',.04);if(k.n<2)return
  for(let j=0;j<n;j++)for(const g of [1.7,4.6]){const m=L*(j+.5)/n;k.paño(e,m-1.35,m+1.35,y+g-.1,1.75,'#c99a3f','solid',.05);k.paño(e,m-1.2,m+1.2,y+g,1.5,'#3a4246','glass',.08);for(const u of [-.4,.4])k.paño(e,m+u-.03,m+u+.03,y+g,1.5,'#22282a','solid',.1)}
  yield
 },
 // San Bernardo de La Salle: planta baja naranja con zócalo azul, alero corrido y dos pisos de ventanales entre columnas.
 *salle(k,ed,e,y){
  const L=e.largo,n=max(1,round(L/4)),A='#2850a8',vid=k.n<2?'solid':'glass'
  k.paño(e,0,L,y,.85,A,'solid',.05);k.paño(e,.2,L-.2,y+2.3,1.15,'#6f7470',vid,.04)
  const p=(u,v,h)=>k.punto(desde(e,u,v),h);k.b.face('solid',[p(L,.95,y+3.6),p(0,.95,y+3.6),p(0,.05,y+4.1),p(L,.05,y+4.1)],'#6b7486');k.paño(e,0,L,y+3.3,.32,A,'solid',.95);if(k.n===2)k.b.face('solid',[p(0,.95,y+3.32),p(L,.95,y+3.32),p(L,.05,y+3.32),p(0,.05,y+3.32)],'#23406f')
  for(const g of [5,7.9]){k.paño(e,.2,L-.2,y+g,1.7,'#8b8064',vid,.04);k.paño(e,0,L,y+g+1.7,.22,'#6f94c9','solid',.06)}
  k.paño(e,0,L,y+ed.h-.42,.42,A,'solid',.3);if(k.n<2)return
  for(let j=0;j<=n;j++){const u=min(L-.13,max(.13,L*j/n));k.paño(e,u-.13,u+.13,y+4.1,ed.h-4.5,'#8b9a86','solid',.1);k.paño(e,u-.09,u+.09,y+.85,2.5,A,'solid',.08)}
  for(let j=0;j<n;j++)for(const [g,h] of [[2.3,1.15],[5,1.7],[7.9,1.7]]){const m=L*(j+.5)/n;k.paño(e,m-.03,m+.03,y+g,h,'#c9c6b4','solid',.07)}
  yield
 },
 // Portería acristalada de la Carrera 8 con su losa blanca.
 *porteriaFrances(k,ed,e,y){
  const L=e.largo
  k.paño(e,.25,L-.25,y+.12,2.35,'#2f393d',k.n?'glass':'solid',.03)
  if(k.n<2)return
  const n=max(2,round(L/1.7));for(let j=0;j<=n;j++){const u=.25+(L-.5)*j/n;k.paño(e,max(0,u-.06),min(L,u+.06),y+.1,2.4,claro,'solid',.07)}
  k.paño(e,.2,L-.2,y+1.9,.08,claro,'solid',.07);yield
 }
}
export const cubiertas={
 // Bóveda apuntada de la capilla del Jordán: lámina gris con costillas, frente de ladrillo y vitral oscuro.
 *ogiva(k,ed,p,y){
  const L=len(p[0],p[1])>=len(p[1],p[2])?p:[p[1],p[2],p[3],p[0]],cerca=len(mix(L[0],L[3],.5),ed.frente)<len(mix(L[1],L[2],.5),ed.frente),[a,b,c,d]=cerca?L:[L[2],L[3],L[0],L[1]]
  // a-d es el frente y b-c el testero. Media luz de 1 a 0 y altura de 0 a 1 por cada lado.
  const N=k.n===2?7:4,A=70*PI/180,H=ed.alto,t=i=>[1-(1-cos(A*i/N))/(1-cos(A)),sin(A*i/N)/sin(A)],F=mix(a,d,.5),G=mix(b,c,.5),q=(r,s,i,f=1,h=1)=>{const [u,v]=t(i);return k.punto(mix(r,s,u*f),y-.1+H*v*h)}
  for(const [f,g,s] of [[a,b,1],[d,c,-1]])for(let i=0;i<N;i++){
   const v=[q(G,g,i),q(F,f,i),q(F,f,i+1),q(G,g,i+1)];k.b.face('solid',s>0?v:v.reverse(),i%2?ed.tc:'#8b9396')
   const h=[q(G,g,i),q(G,g,i+1),k.punto(G,y-.1)];k.b.face('solid',s>0?h:h.reverse(),'#b9b2a2')
   if(!k.n){const w=[q(F,f,i),k.punto(F,y-.1),q(F,f,i+1)];k.b.face('solid',s>0?w:w.reverse(),'#6a4a40');continue}
   // Aro de ladrillo y vitral.
   const o=[q(F,f,i),q(F,f,i,.78,.86),q(F,f,i+1,.78,.86),q(F,f,i+1)];k.b.face(LAD,s>0?o:o.reverse(),ed.c,[0,0,1,0,1,1,0,1]);const w=[q(F,f,i,.78,.86),k.punto(F,y-.1),q(F,f,i+1,.78,.86)];k.b.face('glass',s>0?w:w.reverse(),'#2c2b33',[0,0,1,0,1,1])
  }
  yield
  if(k.n<2)return
  for(let j=0;j<=7;j++)for(const [f,g,s] of [[a,b,1],[d,c,-1]])for(let i=0;i<N;i++){
   const [u0,u1]=[max(0,j/7-.006),min(1,j/7+.006)],P=(z,m)=>{const [u,v]=t(m),r=mix(F,G,z),x=mix(f,g,z);return k.punto(mix(r,x,u*1.015),y+H*v*1.012)},v=[P(u1,i),P(u0,i),P(u0,i+1),P(u1,i+1)];k.b.face('solid',s>0?v:v.reverse(),'#54595c')
  }
  yield
  const e=borde(a,d),f=desde(e,e.largo/2,3),out=len(f,G)>len(F,G)?e:borde(d,a);for(const u of [.32,.41,.5,.59,.68]){const x=abs(u-.5)*2/.78,h=H*.86*(1-x*x)*.96;k.paño(out,out.largo*u-.06,out.largo*u+.06,y,h,'#16171a','solid',.05)}
  for(let h=2;h<H*.7;h+=2.4){const r=.39*(1-h/(H*.9));k.paño(out,out.largo*(.5-r),out.largo*(.5+r),y+h,.1,'#16171a','solid',.05)}
  yield
 }
}

// ---------- Piezas sueltas ----------
export const piezas={
 // Paneles del muro de la Circunvalar con paisajes: cada uno reducido a cielo, monte y suelo.
 *muralFotos(k,e,c){
  if(k.n<2)return
  const f=afuera(e,c),L=f.largo,n=round(L/6),t=[['#8fb7d6','#5f7f52','#c3a878'],['#5d79c9','#7b8fd8','#4a63b4'],['#a9c4cf','#4f7a4a','#3f7f86'],['#d99a5a','#b55f38','#7c5a3c'],['#8fc0dd','#3f86a8','#8f7f6a'],['#b7c9d6','#6d8a5f','#5f8f4f']]
  for(let i=0;i<n;i++){
   const a=L*i/n+.75,b=L*(i+1)/n-.75,q=u=>k.altura(...desde(f,u))
   if(b-a<1)continue
   const [s,m,p]=t[i%t.length],P=(u,h,v)=>k.punto(desde(f,u,v),q(u)+h),z=(h0,h1,r0,r1,co,v)=>k.b.face('solid',[P(b,h0,v),P(a,h0,v),P(a,r0,v),P(b,r1,v)],co)
   z(.45,0,1.05,.95,p,.2);z(.9,0,1.55+(i%3)*.12,1.4,m,.196);z(1.3,0,2.25,2.25,s,.192)
   if(i%8===7)yield
  }
  yield
 },
 // Pórtico de cuatro columnas blancas de la Calle 87.
 *porticoFrances(k,e,c){
  const f=afuera(e,c),L=f.largo,y=k.altura(...desde(f,L/2))+.15
  k.prisma(caja(f,-.2,L+.2,-.3,1.7),y+e.h-1,1,claro);k.prisma(caja(f,-.2,L+.2,-.3,1.7),y-1.2,1.35,'#a8a194');yield
  if(k.n)for(let i=0;i<4;i++){const u=.3+(L-.6)*i/3;k.prisma(caja(f,u-.27,u+.27,.95,1.5),y+.1,e.h-1.1,claro);yield}
 },
 // Pista pintada en la terraza del gimnasio.
 *pistaTecho(k,e){
  if(!k.n)return
  const f=borde(...e.p),L=f.largo,y=k.altura(...e.cota)+.18+e.h,r=5,q=[]
  for(let i=0;i<=8;i++)q.push(desde(f,L-r+r*sin(PI*i/8),-r*cos(PI*i/8)))
  for(let i=0;i<=8;i++)q.push(desde(f,r-r*sin(PI*i/8),r*cos(PI*i/8)))
  k.piso(horario(q),'#5b4a4d',()=>y+.03);yield
 },
 // Acceso de la Carrera 5: machones y dintel de piedra con el nombre, garita acristalada y muro con el escudo.
 *porticoMerced(k,e,c){
  const f=afuera(e,c),L=f.largo,o=L/2,y=k.altura(...desde(f,o,1))+.15,Q=(a,b,v,w)=>caja(f,max(0,o-b),min(L,o-a),v,w)
  for(const a of [-4.5,3.7,10.2])k.prisma(Q(a,a+.8,-.35,.45),y-.8,e.h+.8,piedra)
  k.prisma(Q(-4.8,11.3,-.45,.6),y+e.h,.95,piedra,'#b7ab8c');k.prisma(Q(4.5,10.2,-.05,.25),y-.8,3.1,'#cdb98d');yield
  k.prisma(Q(-12,-4.5,-2.2,.3),y-.8,1.95,'#cdb98d');k.prisma(Q(-12.3,-4.5,-2.5,.8),y+2.75,.6,'#cfc8b2');yield
  if(k.n<2)return
  k.paño(f,o+4.5,o+12,y+1.15,1.6,'#2b3236','glass',.2)
  yield* texto(k,letrero(k,f,o,.62,y),'COLEGIO SAN BARTOLOME LA MERCED',-3.9,e.h+.28,.42,7.9,'#2a2723')
  // Escudo: sólo su óvalo azul y oro.
  const pl=letrero(k,f,o-5.4,.26,y),q=(r,s)=>k.util.arco(0,1.55,r,s,0,360,10);for(const [r,s,co,d] of [[.36,.46,'#b8923f',0],[.26,.36,'#2f4f86',.006]]){const p=q(r,s);for(let i=0;i<10;i+=2)pl.cara([[0,1.55],p[i],p[i+1],p[i+2]],co,d)}
  yield
 },
 // Cuerpo central: torre con franja de ventanas entre costillas, remate escalonado y pórtico de columnas pareadas.
 *torreMerced(k,e,c){
  const f=afuera(e,c),L=f.largo,o=L*.5,y=k.altura(...e.cota)+.18,M='#e3d8b6',B=(a,b,v,w,h0,h,co=M)=>k.prisma(caja(f,o+a,o+b,v,w),y+h0,h,co,'#d5caa8')
  B(-4.2,4.2,-4,1.1,-1.5,25.5);B(-2.9,2.9,-3.6,.9,24,2.4);B(-11,11,-6,-.4,20,2.6);yield
  const F=(a,b,h0,h,co,d,m='solid')=>k.paño(f,o+a,o+b,y+h0,h,co,m,1.1+d)
  F(-1.8,1.8,6.2,18.4,'#b4573a',.02);if(k.n<2)return
  for(let g=0;g<5;g++)for(const u of [-1.15,0,1.15])F(u-.42,u+.42,6.7+g*3.5,2.1,'#3c484d',.04,'glass')
  for(const u of [-1.8,-.58,.58,1.8])F(u-.12,u+.12,6.2,19.6,'#e9dfc0',.12);yield
  // Calado vertical y ojos de buey del costado de la escalera.
  k.paño(f,o-7.2,o-5.6,y+6,13.4,'#5a5d58','solid',.05);for(let g=0;g<4;g++)for(const u of [-4.9,-8])if(u<-7.5||g<4){const pl=letrero(k,f,o+u,.05,y),a=k.util.arco(0,7+g*3.4,.42,.42,0,360,8);for(let i=0;i<8;i+=2)pl.cara([[0,7+g*3.4],a[i],a[i+1],a[i+2]],'#3b4549')}
  yield
  B(-6.4,6.4,0,4.4,4.3,.9,'#d3c6a0');B(-6.4,6.4,0,4.4,-1.2,1.35,'#b3a88c');for(const u of [-5.8,-4.9,-2.3,2.3,4.9,5.8]){const p=desde(f,o+u,3.9);k.rod(p,p,y+.1,y+4.3,.24,'#e0d5b2')}
  F(-2,2,.15,3.2,'#2d3539',.02,'glass');yield
 },
 // Reja negra sobre el muro de contención de la Carrera 5.
 *rejaAlta(k,e){
  if(k.n<2)return
  const co=e.c??'#20262a'
  for(let i=1;i<e.p.length;i++){
   const f=borde(e.p[i-1],e.p[i]),n=max(1,ceil(f.largo/3))
   for(let j=0;j<n;j++){
    const a=desde(f,f.largo*j/n),b=desde(f,f.largo*(j+1)/n),ya=k.altura(...a)+e.h,yb=k.altura(...b)+e.h
    k.rod(a,a,ya-.1,ya+1.6,.045,co);for(const h of [.2,1.35])k.rod(a,b,ya+h,yb+h,.022,co)
    for(let t=1;t<8;t++){const p=mix(a,b,t/8),q=mix(a,b,t/8+.035),g=ya+(yb-ya)*t/8;for(const [r,s] of [[p,q],[q,p]])k.b.face('solid',[k.punto(s,g+.1),k.punto(r,g+.1),k.punto(r,g+1.5),k.punto(s,g+1.5)],co)}
    if(j%6===5)yield
   }
   yield
  }
 },
 // Portal de la Calle 68: machones grises y viga negra con el nombre en bronce.
 *portalRosario(k,e,c){
  const f=afuera(e,c),L=f.largo,y=max(k.altura(...desde(f,0)),k.altura(...desde(f,L)))+.1
  for(const u of [.3,L-1.7,L-.3])k.prisma(caja(f,u-.32,u+.32,-.35,.35),y-1.2,e.h+1.2,'#77756e');yield
  k.prisma(caja(f,-.4,L+.4,-.25,.42),y+3.6,1.3,'#26282a');k.prisma(caja(f,-.6,L+.6,-.6,.8),y+4.9,.14,'#8d9190');yield
  if(k.n<2)return
  const pl=letrero(k,f,L/2,.44,y),b='#9a7d4c'
  yield* texto(k,pl,'COLEGIO DEL ROSARIO',-2,4.42,.26,4,b);yield* texto(k,pl,'DE',-.25,4.1,.22,.5,b);yield* texto(k,pl,'SANTO DOMINGO',-1.45,3.74,.26,2.9,b)
 },
 // Muro gris al lado del portal, con el mismo nombre en letra oscura.
 *muroRosario(k,e,c){
  const f=afuera(e,c),L=f.largo,y=k.altura(...desde(f,L/2))
  k.prisma(caja(f,0,L,.1,.34),y-1,e.h+1,'#8b897f');yield
  if(k.n<2)return
  const pl=letrero(k,f,L/2,.36,y),b='#3f4148'
  yield* texto(k,pl,'COLEGIO DEL ROSARIO',-2.3,1.85,.32,4.6,b);yield* texto(k,pl,'DE',-.3,1.42,.26,.6,b);yield* texto(k,pl,'SANTO DOMINGO',-1.65,.92,.32,3.3,b)
 },
 // Puerta de la Carrera 17, con su frontón y el nombre en letra negra sobre la cornisa.
 *puertaChampagnat(k,e,c){
  if(k.n<2)return
  const f=afuera(e,c),L=f.largo,y=k.altura(...e.cota)+.18,g=f.a[1]<f.q[1]?1:-1,n=round(L/4.05),w=L/n,j=3.5*w,o=g>0?j:L-j
  k.prisma(caja(f,o-1.7,o+1.7,-.05,.42),y-.8,4.7,'#d3c7a8');k.paño(f,o-.85,o+.85,y+.05,2.7,'#3a2a22','solid',.45);k.paño(f,o-1.1,o+1.1,y+2.95,.55,'#bfb290','solid',.5);yield
  yield* texto(k,letrero(k,f,o,.62,y),'COLEGIO CHAMPAGNAT',-2.6,4.12,.4,5.2,'#1d1c1a')
 }
}
