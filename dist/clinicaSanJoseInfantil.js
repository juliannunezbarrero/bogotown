// Hospital Infantil Universitario de San José y sede de la FUCS, Carrera 52 # 67A-71, entre las carreras 52 y 54.
// En el marco propio, s corre por la Carrera 54 hacia el norte y d hacia la Carrera 52: ala de ladrillo de un piso alto
// sobre la 54, pabellones crema de teja roja, bloque de cinco pisos hacia el jardín y portería en la esquina de la 68.
import {planta,rect,bloque,cara,ventanas,ventanal,teja,escribe,trazo,arco,seco,semilla,lad,con,sol,vid,met} from './clinicasPiezas.js'
const q=planta([-2043.6,2544.9],[-2024.4,2439])
const LAD=0xa8674e,LAD2=0x965842,OLIVA=0x7d7f45,CREMA=0xece6d6,BLANCO=0xeeede8,ZOCALO=0x8d8c86,TEJA=0x8f4640,TEJA2=0xb8695f
const GRIS=0x9d9d9a,OSC=0x33302e,NEGRO=0x25262a,OCRE=0xc9a24b,VERDE=0x23483a,CONC=0xa8a69f,BLOQUE=0xc4714d,AZUL=0x3a68a8
const {round,max,min,PI,cos,sin}=Math
// Ventanal que a media distancia queda en un solo paño.
const vidriera=(k,x,y,w,a,d,c,...o)=>k.n>1?ventanal(k,x,y,w,a,d,c,...o):k.pa(vid,c,x,y,w,a,d)
// Letras que le faltan al abecedario de las clínicas para el letrero de la portería.
const letras={...seco,F:[.56,[[.08,0],[.08,1],[.56,1]],[[.08,.52],[.48,.52]]],J:[.5,[[.42,1],[.42,.26],...arco(.24,.25,.18,.25,0,-160,6)]]}
letras['ó']=[.6,...seco.o.slice(1),[[.26,.82],[.44,1.06]]]
// Ala de la Carrera 54: pilastras de ladrillo, marcos verde oliva y ventana oscura con persiana.
function calle54(k,H){
 const {n,L}=k,N=round(L/4.9),e=L/N
 if(!n)return
 k.pa(lad,LAD2,0,-.1,L,.55,.06);k.pa(sol,OLIVA,0,4.15,L,.16,.09)
 if(n<2){ // la fila de ventanas en una faja, cortada por el ladrillo de cada vano
  k.pa(sol,OSC,e/2-.95,1.45,L-e+1.9,1.75,.04)
  for(let i=1;i<N;i++)k.pa(lad,LAD,i*e-e/2+.95,1.35,e-1.9,1.95,.06)
  return
 }
 for(let i=0;i<=N;i++)k.cu(lad,LAD2,max(0,min(L-.55,i*e-.27)),0,.55,4.15,0,.16)
 for(let i=0;i<N;i++){
  const x=(i+.5)*e
  k.pa(sol,OLIVA,x-1.2,1.2,2.4,2.25,.03);k.pa(sol,0x2f2a28,x-.95,1.45,1.9,1.75,.06);k.pa(vid,semilla(i,3,1)>.4?0x57606a:0x7c8288,x-.86,1.52,1.72,1.02,.08)
  for(let j=0;j<3;j++)k.pa(sol,0x4d4643,x-.86,2.62+j*.18,1.72,.1,.08)
 }
}
// Muro crema con filas de ventanas de marco ocre; a media distancia, sólo una faja por piso en las caras largas.
const crema=(pisos,h,o={})=>k=>{
 if(k.L<3.5||k.n<2&&k.L<8)return
 if(k.n<2){for(let j=o.desde??0;j<pisos;j++)k.pa(vid,0x6a777c,1.2,1.25+j*h,k.L-2.4,1.55,.04);return}
 ventanas(k,{y:1.25,pisos,h,paso:3.3,w:1.55,alto:1.55,marco:OCRE,muro:[con,CREMA],...o})
 if(k.n>1){k.pa(con,ZOCALO,0,-.1,k.L,.8,.03);if(o.cornisa)k.cu(con,0xd8d0bc,0,o.cornisa,k.L,.3,0,.25)}
}
function* conTeja(C,s0,d0,s1,d1,H,R,f,o={}){
 bloque(C,rect(q,s0,d0,s1,d1),-.3,H,[con,CREMA],0,(k,i)=>(C.n>1||o.vistas.includes(i)&&(C.n||o.lejos))&&!o.lisas?.includes(i)&&f(k,i),o.ocultas);teja(C.n>1?C:{...C,n:0},q,s0,d0,s1,d1,H,R,o.teja??TEJA,.6);yield
}
// Piso que sigue el terreno, en paños.
function suelo(C,s0,d0,s1,d1,N,M,y=.2,m='road',c=0xb3b3b7){
 const P=(i,j)=>{const [x,z]=q(s0+(s1-s0)*i/N,d0+(d1-d0)*j/M);return [x,y,z]},w=(s1-s0)/N/6,h=(d1-d0)/M/6
 for(let i=0;i<N;i++)for(let j=0;j<M;j++)C.b.face(m,[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)].reverse(),c,[0,h,w,h,w,0,0,0])
}
const FILAS=[14,32,50]
const OBRA=[-34,101.5,6.5,119]
// Edificio nuevo de la FUCS, en obra (ene-2026): losas y columnas de concreto con paños de bloque.
function* obra(C){
 const {n}=C,[s0,d0,s1,d1]=OBRA,A=3.5,P=5
 bloque(C,rect(q,s0+1.2,d0+1.2,s1-1.2,d1-1.6),-.3,A*P-.3,[sol,0x4c4843],0)
 for(let j=1;j<=P;j++)if(n>1||j===P||j===2)bloque(C,rect(q,s0,d0,s1,d1),A*j-.45,A*j,[con,0xb4b2aa],j===P?0xa9a79f:0)
 yield
 if(!n)return
 const f=cara(C,q(s0,d1),q(s1,d1)),g=cara(C,q(s1,d1),q(s1,d0)),a=cara(C,q(s0,d0),q(s0,d1))
 if(n<2)for(const j of [1,3,4])f.pa(con,0xb4b2aa,0,A*j-.45,f.L,.45,.02)
 for(const k of n>1?[f,g,a]:[f]){
  const N=round(k.L/6.6),e=(k.L-.6)/N
  for(let i=0;i<=N;i++)n>1?k.cu(con,0xaaa89f,i*e,0,.6,A*P-.4,-.5,-.06):k.pa(con,0xaaa89f,i*e,0,.6,A*P-.4,-.06)
  // Muros de bloque a medio subir, distintos en cada vano.
  for(let i=0;i<N;i++)for(let j=0;j<P;j++){
   const v=semilla(i+k.giro,j,7),x=i*e+.6,w=e-.6,y=A*j
   if(v<.34)k.pa(lad,BLOQUE,x,y,w,A-.45,-.35)
   else if(v<.72&&n>1){k.pa(lad,BLOQUE,x,y,w,1,-.35);k.pa(lad,BLOQUE,x,y+1,1.1,2.05,-.35)}
  }
  yield
 }
}
// Escudo de la portería: disco negro, aro dorado y la vara de la medicina.
function escudo(k,x,y,r,d){
 const M=16
 for(let i=0;i<M;i++){const a=i*2*PI/M,b=(i+1)*2*PI/M;k.cara3(0x1c1b1d,[k.P(x,y,d),k.P(x+r*cos(a),y+r*sin(a),d),k.P(x+r*cos(b),y+r*sin(b),d)])}
 trazo(k,arco(x,y,r*.88,r*.88,0,360,16),r*.1,0xc9a64a,d+.01);trazo(k,arco(x,y,r*.58,r*.58,0,360,16),r*.06,0xc9a64a,d+.01)
 trazo(k,[[x,y-r*.44],[x,y+r*.44]],r*.1,0xe4d08c,d+.012)
 trazo(k,[[x-r*.05,y-r*.36],[x+r*.2,y-r*.2],[x-r*.2,y],[x+r*.2,y+r*.2],[x-r*.12,y+r*.34]],r*.08,0xe4d08c,d+.014)
}
function* porteria(C){
 const {n}=C,[s0,d0,s1,d1]=[124.9,124.5,133.3,129.2]
 bloque(C,rect(q,s0,d0,s1,d1),-.2,3.5,[con,BLANCO],0x8a4f4a,(k,i)=>{
  if(!n)return
  if(n<2)return i===2?k.pa(sol,0xb9b8b3,.4,2.6,6.6,1.25,.05):0
  k.pa(con,ZOCALO,0,-.2,k.L,1.05,.03)
  if(i===2){ // hacia la Carrera 52
   const X=k.L
   vidriera(k,1.1,1.15,3.2,1.25,.05,0x5c6d78,1.6,.62,0xd9d9d4);k.pa(sol,0x2b2826,X-1.9,-.05,1,2.35,.05)
   k.cu(sol,0xe9e8e3,X-7.2,2.55,6.8,1.35,.02,.3);k.pa(sol,0xb9b8b3,X-6,2.62,5.5,1.2,.32)
  }
  if(i===1)vidriera(k,k.L*.3,1.15,2.6,1.3,.05,0x5c6d78,1.3,1.3,0x3a3a3a)
 });yield
 if(!n)return
 if(n>1){
  const k=cara(C,q(s0,d1),q(s1,d1)),X=k.L
  escudo(k,X-5.35,3.22,.5,.34);yield
  escribe(k,'Hospital Infantil Universitario de San José',X-4.7,3.3,3.95,.27,.045,0x26221f,.35,letras);yield
  escribe(k,'Fundación Universitaria de Ciencias de la Salud',X-4.7,2.86,3.95,.25,.04,0x26221f,.35,letras);yield
 }
 // Paso cubierto de los peatones: teja ondulada curva sobre postes.
 const T=(s,d,y)=>{const [x,z]=q(s,d);return [x,y+C.base-C.altura(x,z),z]},M=n>1?6:3
 for(let i=0;i<M;i++){
  const s=t=>133.3+6.3*t/M,h=t=>2.75+.55*sin(PI*t/M),p=[T(s(i),124.9,h(i)),T(s(i),128.8,h(i)),T(s(i+1),128.8,h(i+1)),T(s(i+1),124.9,h(i+1))]
  C.b.face(met,p,0x9b9a95,[0,0,1,0,1,1,0,1]);C.b.face(met,[...p].reverse(),0x7c7b77,[0,0,1,0,1,1,0,1])
 }
 if(n>1)for(const [s,d] of postes)C.b.rod(sol,0x5d5f5e,T(s,d,-.1),T(s,d,2.8),.07,.07,6)
 yield
}
const postes=[[139.4,125.1],[139.4,128.6]]
function* dibujar(C){
 const {n}=C,B=(s0,d0,s1,d1,H,m,t,f,o)=>bloque(C,rect(q,s0,d0,s1,d1),-.3,H,m,t,(k,i)=>n&&f&&f(k,i),o)
 // Ala de ladrillo sobre la Carrera 54, con el patio de aire del norte y el bloque alto detrás.
 bloque(C,[[0,0],[107.6,0],[107.6,18],[77.6,18],[77.6,15],[0,15]].map(p=>q(...p)),-.3,5.6,[lad,LAD],GRIS,(k,i)=>{if(i===0)calle54(k);else if(n)k.pa(sol,OLIVA,0,4.15,k.L,.16,.05)});yield
 if(n>1)B(1.5,4,11,14.6,7.8,[lad,LAD],0xa49f98)
 B(59.8,15,77.6,24,11.6,[lad,LAD2],0x8f8c87,(k,i)=>{if(i===0||i===1)for(const x of [2.4,k.L-4])k.pa(sol,OSC,x,8.6,1.7,1.1,.04)});yield
 // Pabellones crema de cuatro pisos y cuerpo atravesado de cinco, todos de teja.
 yield* conTeja(C,28.4,24,60,34.5,13.4,2.4,crema(4,3.25,{cornisa:12.9,desde:2}),{teja:TEJA2,lisas:[1],vistas:[0],lejos:true})
 yield* conTeja(C,74.2,24.2,103,34.4,13.4,2.4,crema(4,3.25,{cornisa:12.9,desde:2}),{teja:TEJA2,lisas:[3],vistas:[0],lejos:true})
 yield* conTeja(C,60,24,74.2,79.6,17,3.2,crema(5,3.3,{cornisa:16.5,desde:2}),{lisas:[2],vistas:[1,3]})
 if(n>1)B(28.4,34.5,39.2,38.3,13,[con,CREMA],GRIS,crema(4,3.25))
 B(57,50.6,64,57,20.6,[con,CREMA],0xa19d94,k=>k.pa(sol,OSC,k.L/2-.7,18,1.4,1,.03));yield
 // Bloque hacia el jardín: cinco pisos, cubierta plana con extractores y pórtico de la entrada antigua.
 bloque(C,[[29.3,76.2],[40,76.2],[40,80.2],[101.5,80],[101.5,90.5],[29.3,90.5]].map(p=>q(...p)),-.3,16.8,[con,CREMA],0xc9cacb,(k,i)=>{
  if(!n){if(i===4)for(let j=0;j<5;j++)k.pa(vid,0x7d8589,1.2,1.3+j*3.3,k.L-2.4,1.5,.04);return}
  if(i===4||n<2&&i<3)return
  crema(5,3.3,{cornisa:16.5,hojas:1})(k)});yield
 if(n){crema(5,3.3,{cornisa:16.5})(cara(C,q(29.3,90.5),q(101.5,90.5)));yield}
 if(n>1)for(let i=0;i<8;i++)for(const [a,r] of [[-2.2,.35],[0,.6],[2.2,.35]]){const s=33+i*9;if(abs(s-67)>4){const [x,z]=q(s+a*.3,85.3+a);C.b.rod(sol,0x8a7f78,[x,16.7+C.base-C.altura(x,z),z],[x,17.5+C.base-C.altura(x,z),z],r,r*.8,6)}}
 yield
 if(n>1)B(65.5,90.5,70.5,96.4,3.8,[con,BLANCO],0xdedcd4,(k,i)=>{if(i===2)k.pa(sol,OSC,.9,-.1,k.L-1.8,2.7,.04);else if(i!==0)k.pa(vid,0x59676d,1,1,k.L-2,1.7,.04)},[0]);yield
 // Cuerpos bajos: norte con la entrada del jardín de la fuente, relleno de equipos entre pabellones.
 B(101.5,79.8,109.3,91.4,7.4,[con,CREMA],0xb9b9b6,crema(2,3.4),[3]);B(109.3,85.3,114.2,91.4,7.4,[con,CREMA],0xb9b9b6,crema(2,3.4),[3]);B(103,24.4,114.8,34.4,7.2,[con,CREMA],0xa8a8a4,crema(2,3.3),[3]);yield
 B(101.5,34.4,115.3,79.8,4.3,[con,CREMA],0x8b5c56,(k,i)=>{if(i!==1)return;if(n<2)return k.pa(vid,0x6a777c,1,1.1,k.L-2,1.6,.05);ventanas(k,{y:1.1,pisos:1,h:3,x1:k.L*.4,paso:3.6,w:2.2,alto:1.6,marco:OCRE,muro:[con,CREMA]});vidriera(k,k.L*.46,.05,7.4,2.9,.05,0x5b696f,1.5,2.9,0xc8c4b8);ventanas(k,{y:1.1,pisos:1,h:3,x0:k.L*.66,paso:3.6,w:2.2,alto:1.6,marco:OCRE,muro:[con,CREMA]});k.cu(con,0xd8d0bc,k.L*.44,3.05,9.2,.3,0,2)},[0,3]);yield
 B(74.2,34.4,101.5,76.2,4.6,[con,0xb5b3ac],0x8d9094,0,[0,1,2,3]);if(n>1)for(const [s,d,w,l,h] of [[78,38,5,6,6.2],[86,37,4,4,6.6],[93,41,5,9,5.9],[80,58,3,12,5.8],[92,62,3,3,6.4]])B(s,d,s+w,d+l,h,[sol,0xc4c5c3],0xb4b5b3)
 yield
 // Alas bajas de teja alrededor del patio.
 yield* conTeja(C,21,50.3,57.4,64.2,7.2,2.6,crema(2,3.3),{lisas:[1],vistas:[]})
 yield* conTeja(C,13.6,24,21.3,47.1,6.9,1.9,crema(2,3.2),{vistas:[]});yield* conTeja(C,13.8,64.2,21.7,86.7,6.9,1.9,crema(2,3.2),{vistas:[]})
 yield
 B(50,64.4,60,80.2,3.6,[con,CREMA],GRIS,k=>k.L>8&&n>1&&ventanas(k,{y:1.1,pisos:1,h:3,paso:3.6,w:2.2,alto:1.4,marco:OCRE,muro:[con,CREMA]}),[1,2])
 if(n>1){B(21.2,43.4,37.4,50.5,6.4,[con,CREMA],0xa0716a,null,[2]);B(21.3,64.2,34,71.4,6.4,[con,CREMA],0xa0716a,null,[0,3]);B(21.2,36.1,25,43.4,3.4,[con,BLANCO],GRIS,null,[3])}
 yield
 // Costado del parqueadero: naves blancas de teja, una con la cubierta ondulada.
 yield* conTeja(C,-13.7,18,5.9,29.9,6.6,2,crema(2,3.1),{vistas:[3]});B(-13.7,29.9,5.8,35,4.6,[con,BLANCO],0xd9d9d6);yield
 yield* conTeja(C,-13.6,35,5.9,52.2,6.8,2.4,crema(2,3.1),{vistas:[3]});yield* conTeja(C,-5.6,52.2,6.1,76,6.6,2.1,crema(2,3.1),{ocultas:[0],vistas:[3]});yield* conTeja(C,-14,76,4.2,83.4,6.2,1.7,crema(2,2.9),{teja:0xa24a41,vistas:[2,3]})
 B(-14,83.3,7,88.1,3.3,[con,BLANCO],0xc9c8c4,null,[0]);yield
 // Patio de servicio con el portón verde sobre la 54.
 B(-17.6,.15,-8.3,11,4.5,[con,BLANCO],0xb7b5ae,(k,i)=>{if(n>1||i===3)k.pa(con,ZOCALO,0,-.2,k.L,1.15,.03)},[1]);B(-8.3,.15,0,8.2,4.5,[con,BLANCO],0xb7b5ae,(k,i)=>{
  if(i!==0)return
  if(n<2)return k.pa(sol,VERDE,.7,0,3.9,3.2,.05)
  k.cu(con,0xdedcd3,.3,-.2,4.6,4.8,0,.14);k.pa(sol,VERDE,.7,0,3.9,3.2,.17);k.pa(lad,LAD,4.95,-.2,1.6,3.6,.06);k.pa(con,ZOCALO,6.6,-.2,k.L-6.6,1.15,.03)
  for(let u=.9;u<4.5;u+=.3)k.pa(sol,0x1b3a2f,u,.05,.06,3.1,.18)
  for(let u=.8;u<4.5;u+=.24)k.pa(sol,VERDE,u,3.2,.05,.9,.17)
 },[1,3]);yield
 // Pabellón blanco y azul del norte, detrás de su reja, y el tanque de oxígeno.
 bloque(C,[[121.4,3.1],[151.6,3.3],[151.9,6.4],[170.8,6.4],[170.8,20.4],[164.4,20.4],[164.4,23.9],[158.5,23.9],[158.5,20.4],[121,20.8]].map(p=>q(...p)),-.3,3.1,[con,BLANCO],0xb3b0a6,(k,i)=>{
  if(!n||i>2)return
  if(n<2)return i?0:k.pa(sol,AZUL,.6,1,k.L-1.2,1.1,.03)
  k.pa(sol,AZUL,0,2.05,k.L,.1,.03);k.pa(sol,AZUL,0,1,k.L,.1,.03)
  ventanas(k,{y:1.1,pisos:1,h:3,x0:.6,x1:k.L-.6,paso:3.1,w:2.3,alto:.95,marco:AZUL,muro:[con,BLANCO]});k.cu(con,0xc9c4b6,0,2.9,k.L,.2,0,.6)
 });yield
 {const M=n>1?14:4;bloque(C,Array.from({length:M},(_,i)=>q(115.6+1.45*cos(i*2*PI/M),5.4+1.45*sin(i*2*PI/M))),-.2,7.6,[sol,0xeff0ee],0xe6e7e5);B(113.4,3,117.8,7.8,2.6,[con,BLANCO],0xcfcdc5)}yield
 // Parqueadero del costado sur: asfalto con sus cajones.
 suelo(C,-94.4,1.2,-17.9,57.6,n>1?7:1,n>1?5:n||1)
 if(n>1){for(const d of FILAS)for(let s=-84;s<=-36;s+=2.6)for(const u of [-5.1,.2])suelo(C,s-.05,d+u,s+.05,d+u+4.9,1,1,.215,'solid',0xdcdbd4);yield}
 // Entrada de carros: rejas abiertas y talanqueras naranja.
 if(n>1){
  const k=cara(C,q(-25.2,.4),q(-33.2,.4))
  for(const [x,s] of [[0,1],[8,-1]]){
   k.bo(sol,0xd9622a,x-.15,-.1,.3,1.15,-.5,-.2);k.bo(sol,NEGRO,x-.04,-.1,.08,2.4,-2.9,-.06)
   const T=(u,y)=>[x+s*u,y,-.35];for(let j=0;j<7;j++)k.va(j%2?0xf2f1ec:0xc3281f,T(.13*j,.95+.5*j),T(.13*j+.13,1.45+.5*j),.045,5)
   const r=cara(C,q(-25.2-x,3.3),q(-25.2-x,.4));for(let u=.15;u<2.8;u+=.17)for(const f of [r])f.pa(sol,NEGRO,u,.1,.05,2.2);r.pa(sol,NEGRO,0,2.2,2.9,.07)
  }
  yield
 }
 // FUCS: aulas blancas de la Carrera 52 y casa administrativa.
 bloque(C,rect(q,22.9,100.4,55.5,126.6),-.3,7.6,[con,0xe4e2da],0xb2b3b2,(k,i)=>{
  if(!n){if(i===2)for(const y of [1.6,5.1])k.pa(vid,0x6d767b,.8,y,k.L-1.6,1.7,.03);return}
  if(n<2&&i<2)return
  const N=round(k.L/5.4),e=k.L/N
  for(const y of [1.5,5.1])if(n>1)vidriera(k,.4,y,k.L-.8,1.75,.04,0x6b767c,1.35,.87,0x4b4f50);else k.pa(vid,0x6d767b,.4,y,k.L-.8,1.75,.04)
  for(let j=0;j<=N;j+=n>1?1:2){const x=max(0,min(k.L-.5,j*e-.25));n>1?k.cu(con,0xe9e7df,x,-.1,.5,7.7,0,.28):k.pa(con,0xe9e7df,x,-.1,.5,7.7,.1)}});yield
 for(const [a,b,c,e] of [[74.7,103,94.8,121],[94.8,103,103,123.6]])B(a,b,c,e,7,[con,CREMA],0xc8c5bb,k=>{if(n>1)k.pa(con,ZOCALO,0,-.2,k.L,1.3,.03);for(const y of [1.9,4.9])vidriera(k,1,y,k.L-2,1.05,.05,0x8d979c,2.6,1.05,0x3f4a44)})
 yield
 yield* obra(C);yield* porteria(C)
}
const {abs}=Math
export const sanJoseInfantil={nombre:'San José Infantil',predios:[1317396426,1401222656,1624564952,2002581204,1176228434,1823952262,1979863336,290046299,1016884533],celda:'-8_10',celdas:['-8_11','-7_10'],centro:q(50,60),alto:[19.5,23],vuelo:18,dibujar,
 autos:[[-82.7,11.4,0,0xe9e9e6],[-74.9,34.7,1,0x5b6064],[-59.3,11.4,0,0x8e1f1f],[-48.9,29.4,0,0xa5a9ac],[-67.1,47.4,0,0x27405f],[-43.7,34.7,1,0xd9dadb]].map(([s,d,v,k])=>[...q(s,d),q.giro+(v?0:PI),k]),
 ambulancias:[[...q(119.6,62),q.giro,0xd9741f]],
 // Árboles del censo que quedaron dentro de la obra nueva o de la portería.
 libre(x,z){const [s,d]=q.inv(x,z);return s>-36&&s<8&&d>100&&d<121||s>122&&s<139&&d>123&&d<130.5},
 muros:[...postes.map(p=>[...q(...p),.3,.3,0]),[...q(115.6,5.4),3.4,3.6,0],...[-25.2,-33.2].map(s=>[...q(s,1.8),3,.35,q.giro+PI/2])],
 // La obra ocupa la cancha y no el cobertizo que tenía Catastro; las dos casetas del muro ya no están.
 huellas:{2002581204:[rect(q,...OBRA)],1979863336:[],290046299:[]}}
export {q as marcoInfantil}
