// Hospitales del norte y el occidente: Fundación Cardioinfantil (LaCardio), Militar Central, Suba y Engativá. Las plantas
// salen de OpenStreetMap, Catastro y la aérea; fachadas y letreros, de fotos de calle.
import {planta,rect,cara,bloque,tapa,dentroDe,ventanas,ventanal,trazo,escribe,seco,arco,suave,semilla,tono,ambulancias,lad,con,sol,vid} from './clinicasPiezas.js'
const {cos,sin,PI,max,min,round,hypot}=Math
// Letras que faltan en el paloseco común: [ancho, trazo...].
const letras={...seco,F:[.56,[[.08,0],[.08,1],[.54,1]],[[.08,.52],[.48,.52]]],Z:[.62,[[.02,1],[.6,1],[.02,0],[.62,0]]],
 g:[.62,arco(.3,.35,.22,.35,0,360,12),[[.52,.7],[.52,-.08],...arco(.3,-.1,.22,.18,0,-140,5)]],
 'á':[.6,...seco.a.slice(1),[[.26,.82],[.44,1.06]]],'ó':[.6,arco(.3,.35,.22,.35,0,360,12),[[.26,.82],[.44,1.06]]]}
const rotulo=(k,t,x,y,w,h,g,c,d)=>escribe(k,t,x,y,w,h,g,c,d,letras)
// Figura llena en abanico desde su centro, en metros sobre el muro.
function llena(k,p,c,d){
 const n=p.length,m=[0,1].map(i=>p.reduce((s,q)=>s+q[i],0)/n)
 for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];k.cara3(c,[k.P(...m,d),k.P(...a,d),k.P(...b,d)])}
}
// El corazón de LaCardio: ladeado y con la punta recogida.
function corazon(k,x,y,r,c,d){
 const N=k.n===2?18:10,g=-.32
 llena(k,Array.from({length:N},(_,i)=>{const t=-i*2*PI/N,u=16*sin(t)**3/17,v=(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t))/17;return [x+r*(u*cos(g)-v*sin(g)),y+r*(u*sin(g)+v*cos(g))]}),c,d)
}
const cinta=(k,y,h,x0=0,x1=k.L,o={})=>ventanal(k,x0,y,x1-x0,h,o.d??.05,o.c??0x59696f,o.px??1.7,h,o.perfil??0xaeb4b4)
const R4=(q,...a)=>rect(q,...a)
// Cara de una pieza con las ventanas del sombreador de fachadas (edificios.js): dos triángulos. V lleva pisos, uso de
// oficina y acabado; U, la serie y el modo sin puertas.
function piel(k,y,H,c,acabado,e=3.65){
 const P=max(1,min(15,round((H-max(0,y))/e))),u=2*1024+256+128,v=P*512+(8+acabado)*16+.25,B=max(1,round(k.L/3.2))
 k.b.face('urbano',[k.P(0,y,0),k.P(k.L,y,0),k.P(k.L,H,0),k.P(0,H,0)],c,[u,v,u+B,v,u+B,v+P,u,v+P])
}
// Volumen con el detalle donde se ve. caras, una letra por lado: f fino hacia la calle, F fino sobre muro ciego,
// v ventanas de una pieza, c ciega, - tapada. Fuera del nivel cercano nada es fino.
function masa(C,r,y,H,[m,c],techo,caras,f){
 const giro=r.reduce((s,[x,z],i)=>{const [u,v]=r[(i+1)%r.length];return s+x*v-z*u},0)<0
 for(let i=0;i<r.length;i++){
  const t=caras[i%caras.length];if(t==='-')continue
  const a=r[i],e=r[(i+1)%r.length],k=giro?cara(C,a,e):cara(C,e,a);k.b=C.b
  if(t==='v'||t==='f'&&C.n<2){piel(k,y,H,c,m===lad?0:2);continue}
  k.pa(m,c,0,y,k.L,H-y)
  if(C.n===2&&(t==='f'||t==='F'))f?.(k,i)
 }
 if(techo)tapa(C,r,H-.02,con,techo)
}

// ---------- Fundación Cardioinfantil ----------
// Hospital: s al oriente y d al sur desde la esquina del ala occidental. Anexo de la acera de enfrente, igual desde su esquina.
const h=planta([-1497.71,-7231.44],[-1401.51,-7258.79]),a=planta([-1456.59,-7210.08],[-1396.55,-7223.42])
const LAD=0xb87355,LADO=0x9c5f47,PIEDRA=0xcfcfca,PLOMO=0x7d8587,TECHO=0xdcdcd6,CREMA=0xd9d3c4,AZUL=0x3a4468,FUCSIA=0xd8316f,ROJO=0xb5222d
const bloquesCardio=[ // s0,d0,s1,d1,alto,caras (norte, oriente, sur, occidente)
 [2,-98,17.5,-8,14.6,'cvfv'],[17.5,-98,70,-82,14.6,'v-v-'],[70,-84,105.1,-69.6,14.6,'v-v-'],[75,-69.6,90.3,-12.6,18,'-vvv'],[105.1,-86,117.7,4.5,14.6,'cvcv'],
 [38,-113,104,-93,11,'fvvv'],[2,-112,38,-100,7,'vc-c'],[90.3,-40.8,105.1,-37.2,11,'v-v-']
]
const cajasCardio=[[2,-60.5,31.5,0],[17.5,-82,23.4,-60.5],[35.1,-69.5,57.8,-22.6],[75,-12.6,83.2,4.2],[105.1,-86,123.9,-64.4],[111,-112.4,153,-89.5],[17,0,34.5,9.4],[31.5,-60.5,35.1,-38.9]]
function* cardio(C0){
 const {n,altura}=C0,C={...C0,base:altura(...h(55,-30))},B=(s0,d0,s1,d1,H,caras,f,m=[lad,LAD],t=TECHO,y=-.4)=>masa(C,R4(h,s0,d0,s1,d1),y,H,m,t,caras,f)
 for(const [s0,d0,s1,d1,H,v] of bloquesCardio)B(s0,d0,s1,d1,H,v,k=>{
  // Ala occidental: ventanas grises hacia urgencias. Bloque norte: cintas hacia la Calle 164A.
  if(s0===2){for(let j=1;j<4;j++){k.pa(sol,0x9aa0a1,.4,j*3.65+.15,12.4,3.1,.04);ventanal(k,.6,j*3.65+1.2,12,1.75,.08,0x6f8085,2.4,1.75,0xc9cdcc)}return}
  for(const y of [1.2,4.8,8.4])cinta(k,y,1.45,1.1,k.L-1.1,{px:4.4})
 },undefined,undefined,s0===90.3?4:-.4)
 yield
 B(17.5,-60.5,31.5,-8,3.9,'-cc-',null,[con,CREMA])
 B(2,-8,31.5,0,3.9,'-cFc',k=>{k.cu(con,0xe7e3d8,-.2,3.35,k.L+.4,.6,0,.5);k.pa(sol,0x4b4640,1,.1,14.5,2.9,.03);ventanal(k,2,.2,12.5,2.7,.06,0x54646a,1.8,2.7,0xb7a98c)},[con,CREMA])
 B(31.5,-60.5,35.1,-38.9,8,'c-c-');B(17.5,-50,24.5,-38,20.8,'ccc-');yield
 // Instituto de Cardiología: pórtico, cuatro pisos y tres columnas de vidrio.
 B(35.1,-69.5,57.8,-22.6,19.6,'vvfv',k=>{
  k.pa(sol,0x2c2b2a,7.5,0,6,4.3,.03);k.pa(sol,0x2c2b2a,15.4,0,6.3,4.3,.03);k.cu(lad,LAD,6.6,4.3,15.9,15.3,0,.55)
  for(const x of [8.3,13.6,18.9]){ventanal(k,x,5,1.9,13.9,.6,0x4e6057,1.9,3.5,0x9da3a0);for(let j=0;j<4;j++)k.pa(sol,0x8d918d,x,5+j*3.5,1.9,.55,.66)}
  for(const x of [11.4,16.7])k.cu(con,0xb9b7b0,x,5,.5,14.4,.55,.8)
 });yield
 if(n===2){ // Lona oscura de la terraza.
  const f=cara(C,h(35.1,-22.6),h(57.8,-22.6)),v=[[9,23.6,-3],[20,20.6,-1],[18,21.2,-10]]
  for(const p of [v,[...v].reverse()])f.li(sol,0x5b6064,p);for(const [x,y,d] of v)f.va(0x8c9091,[x,19.6,d],[x,y,d],.07,4)
 }
 // Torre del letrero, con el vidrio de las escaleras.
 B(75,-12.6,83.2,4.2,24.5,'-cFc',k=>{
  k.pa(sol,0x4a3a33,5.4,0,2.1,24.2,.02)
  for(const [y,H] of [[1,4.6],[10.6,7.4],[19.6,3.7]])ventanal(k,5.4,y,2.1,H,.05,0x5f747a,2.1,3.7,0x6d6f6c)
  k.pa(con,PLOMO,5.4,18,2.1,1.6,.04);k.cu(lad,LAD,7.5,0,.7,25,-.4,.35)
  corazon(k,1.35,23.45,.62,0xc6303c,.12);escribe(k,'laCardio',.62,21.9,4.2,1.15,.17,0xf1f0ec,.12)
 });yield
 // Vestíbulo oriental, cono de vidrio y auditorio en abanico.
 B(117.7,-86,123.9,-64.4,6.4,'vvv-')
 if(n===2){const c=h(117.6,-90),M=10,P=(r,i,y)=>{const x=c[0]+r*cos(i*2*PI/M),z=c[1]+r*sin(i*2*PI/M);return [x,y+C.base-altura(x,z),z]}
 for(let i=0;i<M;i++){C.b.face(vid,[P(5.6,i+1,6.4),P(1.2,i+1,10.4),P(1.2,i,10.4),P(5.6,i,6.4)].reverse(),0x8fa0a3,[0,0,1,0,1,1,0,1]);C.b.face(sol,[P(1.2,i+1,10.4),P(1.2,i,10.4),P(0,i,10.7)],0xaab0b0)}}
 masa(C,[[112,-89.5],[111,-101],[124,-112.4],[153,-112.4],[153,-89.5]].map(([s,d])=>h(s,d)),-.4,8.4,[lad,LAD],TECHO,'cccvc');yield
 // Urgencias: cuerpo bajo de paneles crema con su letrero rojo, puerta de vidrio y zócalo negro.
 B(17,0,34.5,9.4,3.3,'-FFF',(k,i)=>{
  for(let y=.9;y<3;y+=.55)k.pa(sol,0xb9b3a5,0,y,k.L,.03,.015)
  k.cu(con,0xe9e6dd,-.15,3,k.L+.3,.42,0,.35);k.pa(sol,0x2a2a2c,i===2?5:0,0,i===2?k.L-5:k.L,.75,.02)
  if(i!==2)return
  ventanal(k,1.2,.1,2.6,2.6,.05,0x7a929a,1.3,2.6,0x8fa0a6)
  k.bo(con,0xd8d5cc,7.5,3.42,9.8,1.55,-.25,-.05);escribe(k,'URGENCIAS',8,3.72,8.8,.98,.24,ROJO,-.02)
 },[con,CREMA],0xcfcbc0);yield
 // Marquesina azul de la entrada de carros, sobre dos apoyos y sus tornapuntas.
 if(n){const f=cara(C,h(37,10),h(50,10));f.bo(sol,AZUL,0,4.9,13,1.6,-8,0,0x4a5478)
 if(n===2){
  corazon(f,6.4,5.75,.62,FUCSIA,.06);escribe(f,'No pase',1.7,5.45,2.9,.62,.1,0xdfe2e6,.04);escribe(f,'Entrada',8,5.45,2.9,.62,.1,0xdfe2e6,.04)
  trazo(f,arco(.95,5.72,.36,.36,0,360,12),.09,0xdfe2e6,.04);trazo(f,[[.72,5.95],[1.18,5.49]],.09,0xdfe2e6,.045)
  trazo(f,arco(11.7,5.72,.38,.38,0,360,12),.09,0xdfe2e6,.04);trazo(f,[[11.7,5.95],[11.7,5.56]],.09,0xdfe2e6,.045);trazo(f,[[11.52,5.68],[11.7,5.48],[11.88,5.68]],.08,0xdfe2e6,.045)
  f.pa(sol,0xdfe2e6,1.7,5.2,2.9,.07,.03);f.pa(sol,0xdfe2e6,8,5.2,2.9,.07,.03)
  for(const x of [3.2,9.8]){f.va(0x9aa0a4,[x,0,-4],[x,4.9,-4],.2,8);for(const [u,d] of [[-1.7,-1],[1.7,-1],[-1.7,-7],[1.7,-7]])f.va(0x33363a,[x,2.6,-4],[x+u,4.9,d],.07,4)}
 }}yield
 yield* puente(C)
 yield* anexo({...C0,base:altura(...a(40,10))})
}
// Puente peatonal cubierto de vidrio entre la torre del letrero y el anexo.
function* puente(C){
 const {n}=C,q=planta([-1421.44,-7248.72],[-1408.48,-7220.78]),L=30.2,w=1.7,y0=5.7
 for(const l of [-1,1]){
  const k=l>0?cara(C,q(0,w),q(L,w)):cara(C,q(L,-w),q(0,-w))
  if(n<2){k.pa(sol,0x93a6a8,0,y0,L,3.3,0);continue}
  k.pa(sol,0x74797a,0,y0,L,.45,.03);k.pa(vid,0x93a6a8,0,y0+.45,L,1.75,0)
  const cur=[[0,2.2],[-.35,2.9],[-.95,3.35],[-w,3.5]]
  for(let i=0;i<3;i++){const [d,y]=cur[i],[e,Y]=cur[i+1];k.li(i===2?sol:vid,i===2?0x9aa6a8:0x93a6a8,[[0,y0+y,d],[L,y0+y,d],[L,y0+Y,e],[0,y0+Y,e]])}
  k.va(0x6d7273,[0,y0-.75,-.25],[L,y0-.75,-.25],.13,5)
  for(let i=0;i<=8;i++){const x=i*L/8;k.pa(sol,0x7f8687,x-.05,y0+.4,.1,1.85,.03);if(i<8)k.va(0x7f8687,[x,y0-.75,-.25],[x+L/16,y0,-.1],.06,3),k.va(0x7f8687,[x+L/16,y0,-.1],[x+L/8,y0-.75,-.25],.06,3)}
 }
 const k=cara(C,q(0,0),q(L,0));k.li(sol,0x5d6263,[[0,y0,-w],[L,y0,-w],[L,y0,w],[0,y0,w]])
 if(n<2)k.li(sol,0x9aa6a8,[[0,y0+3.3,w],[L,y0+3.3,w],[L,y0+3.3,-w],[0,y0+3.3,-w]])
 if(n)k.bo(con,0x9a9a94,L-1,0,.6,y0-.7,-.3,.3);yield
}
// Piel del punto fijo del anexo: losas grises con piezas arenosas y oscuras al azar.
function mosaico(k,y0,H){
 const e=1.75,N=round(k.L/e),M=round((H-y0)/(e*.92)),w=k.L/N,h=(H-y0)/M
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){const r=semilla(i+k.giro*3,j,5);if(r<.5)k.pa(sol,r<.09?0x3f474a:r<.2?0x8f8a7e:r<.33?0xa7a08f:0xd2d0c9,i*w,y0+j*h,w*(r<.3?1:.7),h*(r%.1<.05?1:.6),.02)}
}
// Fachada de la torre: bandas de persiana oscura entre antepechos de piedra.
function persianas(k,x0,x1,y0,P,e){
 for(let j=0;j<P;j++){
  const y=y0+j*e;k.pa(sol,0x4a5154,x0,y,x1-x0,e*.62,.03)
  for(const t of [.5,1.2])k.pa(sol,0x777f81,x0,y+t,x1-x0,.16,.06)
 }
}
function* anexo(C){
 const {n,altura}=C,B=(s0,d0,s1,d1,y,H,m,caras,f,t=TECHO)=>masa(C,R4(a,s0,d0,s1,d1),y,H,m,t,caras,f),L=[lad,LAD],G=[con,PIEDRA],HT=43.4,YT=15.2,E=3.5
 // Cuerpo de la Calle 163A: franjas de ladrillo y ventana corrida, con terraza de vidrio encima.
 B(0,0,61.5,20.1,-.4,13.4,L,'fFvv',(k,i)=>{
  if(i===1){k.pa(con,0xdedbd2,0,-.4,k.L,4.6,.04);cinta(k,10,1.8,2,k.L-2);return}
  k.pa(sol,0x3b3a38,0,.25,k.L,.35,.03);cinta(k,2,1.6,.4,k.L-.4,{px:2,c:0x6a787c});for(const y of [6.3,10.6])cinta(k,y,1.6,.4,k.L-.4,{px:4,c:0x6a787c})
  k.cu(lad,LADO,0,3.75,k.L,.18,0,.12);k.cu(lad,LADO,0,8.05,k.L,.18,0,.12);k.pa(vid,0xa7b6b8,.4,13.4,k.L-.8,1.1,-.3)
 });B(0,20.1,50.2,69.8,-.4,12.6,L,'-vvv');yield
 // Torre: dos alas de piedra a los lados del punto fijo. Lejos de la calle, cada piso es una banda y su antepecho.
 const ala=k=>persianas(k,1.6,k.L-1.2,YT+1.6,7,E)
 B(4,17.5,24,30.5,13,40.6,G,'f-fc',ala)
 B(24,15,35.5,33,12,47.4,G,'FcFc',(k,i)=>{mosaico(k,13,47.4);corazon(k,i===2?8.8:2.7,44.6,1.15,0xc6303c,.1)});yield
 // Ala oriental sobre la entrada: vuela sobre dos pilares blancos.
 B(35.5,20.1,66,36.8,YT,HT,G,'fff-',(k,i)=>{
  if(i!==1)return persianas(k,i===2?1:3.4,k.L-(i===2?3.4:1),YT+1.6,7,E)
  persianas(k,4,k.L-4,YT+1.6,7,E)
  for(const x of [.5,k.L-2.7])for(let j=0;j<7;j++)k.pa(vid,0x74868b,x,YT+1.6+j*E,2.2,2.2,.04)
  corazon(k,k.L-5.1,HT-1.25,.75,0xc6303c,.1);escribe(k,'laCardio',k.L-7.2,HT-3.4,5.4,1.35,.2,0x5d6467,.1)
 });yield
 {const k=cara(C,a(66,36.8),a(66,20.1));k.li(sol,0x55504b,[[0,YT,-15.8],[k.L,YT,-15.8],[k.L,YT,0],[0,YT,0]])
 if(n)for(const x of [3.3,11.6])k.bo(con,0xe6e3da,x,0,1.8,YT,-2.9,-1.1)}
 {const k=cara(C,a(50.2,36.8),a(50.2,20.1));n===2?ventanal(k,0,.2,k.L,YT-.2,.06,0x52656c,2.1,2.5,0xb9bfc0):k.pa(vid,0x52656c,0,-.4,k.L,YT+.4,.01)}yield
 // Pabellón de vidrio con franjas esmeriladas.
 B(50.2,36.8,55.4,53,-.4,13.2,[sol,0xa9afb0],'fff-',k=>{
  for(let j=0;j<4;j++){const y=1.1+j*3;ventanal(k,.3,y,k.L-.6,1.75,.06,0x74868b,j<2?1.9:3.8,1.75,0xc3c8c8);k.pa(sol,0xa9c0bd,.3,y+1.75,k.L-.6,1.2,.05)}
  k.cu(con,0xcfcec8,-.2,12.85,k.L+.4,.45,0,.4);k.pa(con,0xdedbd2,0,-.4,k.L,1.4,.05)
 });yield
 // Fundación Neumológica: vestíbulo hundido y el gran muro de ladrillo con su árbol.
 if(n===2)ventanal(cara(C,a(50.3,59.8),a(50.3,53)),.2,1.1,6.4,6.6,.05,0x4c5f66,1.6,1.65,0x9da5a5)
 B(50.2,59.8,60.4,69.8,-.4,13.6,L,'cFc-',neumologica);yield
 if(!n)return
 // Escalinatas, rampas y materas de ladrillo sobre la Carrera 13B.
 const P=[con,0xb9b6ac],N=n===2?7:1
 for(let i=0;i<N;i++){B(55.4,53,66.4-i*.4,69.8,-.4,1.15*(i+1)/N,P,'ccc-',null,0xc6c3b9);B(50.2,23,69-i*.38,34,-.4,1.15*(i+1)/N,P,'ccc-',null,0xc6c3b9)}
 B(55.4,37,66.4,52.8,-.4,1.15,L,'ccc-',null,0xb79a86);B(61.5,1,64.6,19.5,-.4,.85,L,'ccc-',null,0x5f7d45);B(-1,-2.5,47,-.9,-.4,.75,L,'cccc',null,0x5f7d45);yield
 if(n===2){for(const [d,x] of [[23.2,68.9],[33.8,68.9],[28.5,68.9],[53.4,66],[61,66],[69.4,66]]){const k=cara(C,a(x,d),a(x-3.4,d));k.va(0x9ea4a5,[0,1,0],[3.2,2.1,0],.035,4);for(const s of [.1,3.1])k.va(0x9ea4a5,[s,0,0],[s,1.03+s*.34,0],.03,4)}yield}
}
// Árbol de la Fundación Neumológica: dos pulmones de hojas sobre un tronco, y el nombre.
function neumologica(k){
 const c=0xb9b2a8,d=.12,X=2.9,Y=3
 k.bo(sol,c,.5,Y-.06,4.9,.07,.03,d)
 llena(k,[[X-.35,Y],[X+.35,Y],[X+.13,Y+1.6],[X-.02,Y+1.6]],c,d)
 for(const l of [-1,1]){
  trazo(k,suave([[X+l*.02,Y+.9],[X+l*.35,Y+1.9],[X+l*.75,Y+2.9],[X+l*.85,Y+3.7]],k.n===2?3:1),[.16,.1],c,d)
  if(k.n<2){llena(k,arco(X+l*.95,Y+2.5,.8,1.2,0,350,8),c,d);continue}
  for(let i=0;i<13;i++){ // hojas alternas a lado y lado de la rama
   const t=i/12,y=Y+1.35+t*2.35,x=X+l*(.2+t*.62),f=i%2?1:-1,g=PI/2-l*(f>0?1:-.55)*(.95-t*.35),r=.6-t*.12,w=.16,u=[cos(g),sin(g)],v=[-u[1],u[0]],o=[x+u[0]*.12,y+u[1]*.12]
   llena(k,[[0,0],[r*.45,-w],[r,0],[r*.45,w]].map(([p,q])=>[o[0]+u[0]*p+v[0]*q,o[1]+u[1]*p+v[1]*q]),c,d)
  }
 }
 if(k.n<2)return
 rotulo(k,'Fundación',5.5,5.35,3,.52,.08,c,d);rotulo(k,'Neumológica',5.5,4.6,3.9,.52,.08,c,d)
 rotulo(k,'COLOMBIANA',5.9,4.05,3.1,.3,.05,c,d);rotulo(k,'LINA DE ESQUENAZI',5.5,3.5,3.9,.3,.05,c,d)
}
const cardioinfantil={nombre:'Fundación Cardioinfantil',celda:'-6_-28',celdas:['-5_-28'],dibujar:cardio,alto:[45,50],tope:[5600,330,240],vuelo:9,
 // El anillo del catastro recorre patios y volados; el choque usa las huellas de los bloques que se ven.
 huellas:{
  2216277733:[...bloquesCardio.slice(0,-1),...cajasCardio].map(c=>R4(h,...c.slice(0,4))),
  2216277740:[[0,0,61.5,20.1],[0,20.1,50.2,69.8],[50.2,36.8,55.4,53],[50.2,59.8,60.4,69.8],[50.2,23,66.6,34],[55.4,37,66.4,52.8],[50.2,53,64,59.8],[60.4,59.8,64,69.8],[61.5,1,64.6,19.5],[-1,-2.5,47,-.9]].map(c=>R4(a,...c)),
  2216277738:[],2216650543:[]},
 muros:[[-1409,-7221.9,.6,.6,.43],...[[40.2,6],[46.8,6]].map(([s,d])=>[...h(s,d),.45,.45,h.giro]),...[4.2,12.5].map(x=>[...a(64,36.8-x),1.8,1.8,a.giro])],
 ambulancias:[[...h(6.5,2.6),h.giro-PI/2,0xd9741f],[...h(56,3),h.giro,0x1f4e9e]],
 // Caminos libres desde la calle: urgencias, entrada de carros, torre del letrero y explanada del anexo.
 pasos:{urgencias:[[8,16],[8,1]].map(([s,d])=>h(s,d)),carros:[[43.5,17],[43.5,-6],[60,-10]].map(([s,d])=>h(s,d)),torre:[[69,17],[69,-8]].map(([s,d])=>h(s,d)),anexo:[[70,20],[70,69]].map(([s,d])=>a(s,d))},
 // El carro entra bajo el pórtico del instituto.
 portico(x,z){const [s,d]=h.inv(x,z);return s>35&&s<58&&d>-24&&d<-21},
 // Andén de losa entre el lindero y la calle, y explanada de la Carrera 13B.
 plazas:[[[-3.6,11.4],[118,16.8],[118,19.2],[-3.6,14.2]].map(([s,d])=>h(s,d)),[[61.5,20],[71,20],[71,70],[61.5,70]].map(([s,d])=>a(s,d)),['asfalto',[[64.6,-21],[74.6,-21],[74.6,10],[51.5,10],[51.5,1],[64.6,1]].map(([s,d])=>h(s,d))]],
 copas:[[4,9,1],[13,8.5,1],[22,9,1],[31,8.5,2],[40,8,1]].map(([s,H,t])=>[...a(s,-1.7),H,t]),
 libre(x,z){const [s,d]=h.inv(x,z),[u,v]=a.inv(x,z);return s>17&&s<51&&d>-8&&d<11||s>-1&&s<118&&d>-98&&d<4.5||u>-1&&u<69&&v>-3&&v<70}}

// ---------- Hospital Militar Central ----------
// Sólo lo que se ve desde la calle, la plaza de visitantes y los mapas públicos. Torre en zigzag de trece pisos: rejilla de
// concreto hacia la ciudad y pilastras de piedra hacia la plaza, con el punto fijo más alto y su reloj.
const TRAV=0xd9c69c,VERDE=0xc3c9b2,VCLARO=0xa9bcb0,ALTO=3.3
const torreMil=[[1205,4650],[1205,4689],[1229,4689],[1229,4718.5],[1257,4718.5],[1257,4745.4],[1287,4745.4],[1287,4735.6],[1281.5,4735.6],[1280.8,4727.5],[1270.6,4727.5],[1269,4706.3],[1244,4678.7],[1226,4677.8],[1226,4668.6],[1214.3,4668.3],[1214.3,4650]]
const basaMil=[[1214.3,4649.2],[1239,4649.6],[1238.6,4662],[1244.6,4661.3],[1246,4674.8],[1253,4683],[1261.5,4691.2],[1265.8,4694.3],[1269,4694.6],[1269,4706.3],[1244,4678.7],[1226,4677.8],[1226,4668.6],[1214.3,4668.3]]
const consultaMil=[[1265.8,4694.3],[1296.4,4696],[1295.6,4724.9],[1287,4727.5],[1270.6,4727.5],[1269,4706.3]]
const surMil=[[1223.4,4747],[1255.8,4747.6],[1255.4,4770.2],[1222.6,4768.6]],imagenes=[[1308.6,4648.5],[1323,4651.9],[1322.8,4696.9],[1307.9,4696.4]]
const aulasA=[[1198.4,4806.4],[1204.4,4789.6],[1236.8,4800.6],[1235.4,4814.5],[1221.3,4814.8]],aulasB=[[1243.3,4783.2],[1259.1,4785.3],[1266.6,4800],[1266.4,4807.1],[1253.8,4814],[1242.2,4813.6]]
// Rejilla occidental, a más de 60 m de la calle: por piso, una faja de vidrio y su losa; por vano, una columna; la
// última crujía es toda de vidrio.
function rejilla(k,filas,H){
 const {L}=k,N=max(1,round(L/4.6)),e=L/N
 k.pa(vid,0x9db1a6,0,.9,L,H-1.4,.04);k.pa(vid,0x5d7274,L-e,.9,e,H-1.4,.05)
 for(const y of filas){k.pa(con,TRAV,0,y+2.75,L,.55,.09);k.pa(con,0xd5d3c4,0,y+.05,L-e,.6,.07)}
 for(let i=0;i<=N;i++)k.pa(con,TRAV,max(0,min(L-.44,i*e-.22)),.9,.44,H-1.4,.11)
 for(let i=0;i<N-1;i++)k.pa(sol,0x75837f,i*e+e*.42,.9,e*.18,H-1.4,.06)
}
// Fachada de la plaza: ventana corrida de una pieza, antepecho verde pálido y pilastras de piedra. Montantes sólo abajo.
function pilastras(k,filas,y0,H,liso){
 const {L}=k,N=max(1,round(L/5.6)),e=L/N
 k.pa(sol,VERDE,0,y0,L,H-y0,.02)
 for(const [j,y] of filas.filter(y=>y>=y0-.1).entries())j<2?ventanal(k,.3,y+1.15,L-.6,1.35,.06,0x5d6d70,1.35,1.35,0xe6e7e0):k.pa(vid,0x5d6d70,.3,y+1.15,L-.6,1.35,.06)
 for(let i=0;i<=N;i++)k.cu(con,TRAV,min(L-.55,max(0,i*e-.27)),y0,.55,H-y0,0,.3)
 if(liso)k.cu(con,TRAV,...liso)
}
const casetaMil=[[1161.4,4584.4],[1167.6,4584],[1168.6,4590.6],[1161.8,4591]],sendero=[[1170.5,4590.5],[1211.8,4607],[1243.5,4617]]
// Calzada interna: faja a lo largo de un eje, como anillo de piso.
const faja=(e,w)=>{const o=l=>e.map((p,i)=>{const a=e[max(0,i-1)],b=e[min(e.length-1,i+1)],L=hypot(b[0]-a[0],b[1]-a[1]);return [p[0]-(b[1]-a[1])/L*w*l,p[1]+(b[0]-a[0])/L*w*l]});return [...o(1),...o(-1).reverse()]}
const entradaMil=faja([[1153.5,4575.5],[1170,4574],[1181,4567],[1183,4552],[1190,4537],[1203,4529],[1221,4529],[1234,4541],[1241,4556],[1242,4569]],3.2)
function* militar(C0){
 const {n,altura,b}=C0,C={...C0,base:altura(1201,4686)},dy=max(0,min(14,altura(1258,4668)-C.base)),P=[con,TRAV],Y=dy+7.6,H=Y+11*ALTO
 const filas=[];for(let j=-6;j<11;j++)if(Y+j*ALTO>.9)filas.push(Y+j*ALTO)
 // Los seis primeros tramos miran a la ciudad y llevan la rejilla; los demás, a la plaza.
 if(n===2)for(let i=0;i<torreMil.length;i++){masa(C,torreMil,-.4,H,P,null,torreMil.map((_,j)=>j===i?'F':'-').join(''),k=>i<6?rejilla(k,filas,H):pilastras(k,filas,Y,H));if(i%2)yield}
 else masa(C,torreMil,-.4,H,P,null,'v')
 tapa(C,torreMil,H-.02,con,0xb9b6ab);yield
 // Punto fijo: sobresale del chaflán y sube dos pisos más, con el paño de piedra y el reloj.
 {const [p,q]=[[1269,4706.3],[1244,4678.7]],L=hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],F=(s,d)=>[p[0]+u[0]*s-u[1]*d,p[1]+u[1]*s+u[0]*d],R=[F(5.4,.9),F(22.4,.9),F(22.4,-11),F(5.4,-11)],T=H+2*ALTO
 masa(C,R,Y,T,P,0xb9b6ab,'FFFF',(k,i)=>{
  if(k.L<13)return pilastras(k,[H,H+ALTO],H,T)
  if(i!==0)return
  pilastras(k,[...filas,H,H+ALTO].filter(y=>y>Y-.1),Y,T)
  const m=k.L*.3;k.cu(con,0xdcc89c,m,Y,k.L*.3,T-Y,0,.55)
  const X=m+k.L*.15,yc=T-2.1;llena(k,arco(X,yc,1.15,1.15,0,337.5,15),0xb9b3a0,.6);trazo(k,arco(X,yc,1.2,1.2,0,360,16),.16,0x8d8570,.62);trazo(k,[[X-.45,yc-.1],[X,yc],[X+.05,yc+.75]],.1,0x6b6455,.63)
 })
 if(n)masa(C,[[1232,4688],[1243,4688],[1243,4703],[1232,4703]],H-.1,H+5.2,[con,0xcbb8ae],0xb9aca4,'c');yield}
 // Basamento curvo: vestíbulo de vidrio, faja de piedra con ventana corrida y marquesina blanca.
 masa(C,basaMil,-.4,Y,P,0x9ba38f,'FFFFFFFFF-----',(k,i)=>{
  if(k.L<1)return
  k.cu(con,TRAV,0,dy+3.75,k.L,.35,0,.35)
  if(i<3)return ventanas(k,{y:dy+4.6,pisos:1,h:3,paso:4.6,w:2,alto:1.5,marco:0xe6e7e0,muro:P})
  ventanal(k,0,dy+.15,k.L,3.5,.05,0x42525a,1.8,3.5,0xaeb6b6);ventanal(k,.1,dy+4.95,k.L-.2,1.35,.05,0x55656a,1.8,1.35,0xe6e7e0)
  if(i>3&&i<7){k.bo(sol,0xeff0ec,0,dy+3.2,k.L,.28,.02,4.6,0xe3e4e0);for(let x=.6;x<k.L;x+=4)k.va(0xe3e5e3,[x,dy-1,4.2],[x,dy+3.2,4.2],.06,4)}
 });yield
 // Consulta externa: cuatro pisos con costillas, unida al basamento.
 masa(C,consultaMil,-.4,dy+14.6,P,0xa4a69d,'fvvv--',k=>{
  for(let j=0;j<4;j++)ventanal(k,.4,dy+j*3.6+1.2,k.L-.8,1.5,.05,0x74868a,j<2?2.2:9,1.5,0xdadcd4)
  for(let x=.2;x<k.L;x+=4.4)k.cu(con,0xcfc6a8,x,dy+3.6,.4,11.3,0,.35);k.cu(con,TRAV,0,dy+7.1,k.L,.4,0,.4)
 })
 if(n===2)for(const [x,z,w,l] of [[1276,4702,5,4],[1284,4704,6,5],[1290.5,4702,4,6],[1277,4712,6,4],[1284,4714,7,5]])masa(C,[[x,z],[x+w,z],[x+w,z+l],[x,z+l]],dy+14.5,dy+16.4,[sol,0xc4c7c5],0xb2b6b4,'c');yield
 // Edificio sur, imágenes diagnósticas y aulas sobre la Calle 47: concreto con ventanales anchos.
 for(const [r,pisos,m,g,caras] of [[surMil,4,P,3.5,'v'],[imagenes,3,[con,0xe4e4db],3.9,'vvvf'],[aulasA,3,[con,0xc3b695],3.4,'vvvfv'],[aulasB,2,[con,0xb1a994],3.4,'vvvffv']]){
  const c=centroDe(r),K={...C0,base:altura(...c)},A=pisos*g+.6
  masa(K,r,-.4,A,m,r===aulasA?0x6f8a5a:0xaeb0a8,caras,k=>{
   if(k.L<3)return
   if(r===imagenes)k.pa(sol,0xb7c5a9,0,A-1.5,k.L,1.5,.03)
   for(let j=0;j<pisos;j++)ventanal(k,.8,j*g+1.2,k.L-1.6,1.75,.05,0x78898d,2.6,1.75,0xc7cac3)
   if(r!==imagenes)for(let x=.4;x<k.L-.2;x+=5.2)k.cu(con,m[1],x,-.2,.45,A,0,.3)
  })
 }yield
 if(n<2)return
 // Astas de la plaza, helipuerto y portería con su viga.
 const suelta=(x,z)=>({...C0,base:altura(x,z)})
 for(const [x,z,cs] of [[1283,4676,[0xc22d2f]],[1286,4676.4,[0xf2c230,0x24489b,0xc22d2f]],[1289,4676.8,[0x2f7d46,0xf2c230]]]){
  const k=cara(suelta(x,z),[x,z],[x+2.4,z+.4]),r=cara(suelta(x,z),[x+2.4,z+.4],[x,z]);k.va(0xd9dbd8,[0,0,0],[0,9,0],.06)
  let y=8.8;cs.forEach((c,i)=>{const a=1.5*(cs.length===3?i?.25:.5:1/cs.length);y-=a;k.pa(sol,c,.05,y,2.1,a,0);r.pa(sol,c,.25,y,2.1,a,0)})
 }
 {const [x,z]=[1195,4774],M=24,Q=(r,t,y)=>[x+r*cos(t),y,z+r*sin(t)],G=(p,c)=>b.face(sol,p,c)
 for(let i=0;i<M;i++){const t=i*2*PI/M,u=(i+1)*2*PI/M;G([Q(0,0,.14),Q(9.6,u,.14),Q(9.6,t,.14)],0x2c49a8);G([Q(9.6,u,.15),Q(10.3,u,.15),Q(10.3,t,.15),Q(9.6,t,.15)],0xe9ecee)}
 for(const [w,l] of [[1.6,5],[5,1.6]])G([[x-w,.2,z-l],[x-w,.2,z+l],[x+w,.2,z+l],[x+w,.2,z-l]],0xeef0f0)}
 yield
 // Portería de la Transversal 3C: viga con el nombre mirando al occidente y caseta con el escudo.
 const K=suelta(1161,4576),v=cara(K,[1160.4,4567.6],[1160.4,4583.6])
 v.bo(con,0xddd2b2,0,4.6,v.L,1.35,-.7,0,0xcfc6a8);v.bo(con,0xcfbf97,v.L-1.5,0,1.5,4.6,-1.1,.05);v.bo(con,0xcfbf97,0,0,.7,4.6,-.9,-.05)
 escribe(v,'HOSPITAL MILITAR CENTRAL',.7,4.95,v.L-1.4,.72,.15,0x3b332a,.02)
 bloque(K,casetaMil,-.3,3.1,[con,0xd6c89f],0xb9b3a0,k=>{k.cu(con,0xddd2b2,-.3,2.85,k.L+.6,.35,0,.7);if(k.L<5)return
  k.pa(vid,0x4c5a60,k.L*.5,.9,k.L*.4,1.5,.04);llena(k,arco(k.L*.25,1.65,.62,.62,0,337.5,16),0x2b2b2a,.03);trazo(k,arco(k.L*.25,1.65,.56,.56,0,360,16),.13,0xd7ab2c,.05)});yield
 // Sendero cubierto de la portería a la plaza.
 for(let i=1;i<sendero.length;i++){
  const [p,q]=[sendero[i-1],sendero[i]],L=hypot(q[0]-p[0],q[1]-p[1]),N=max(1,round(L/7))
  for(let j=0;j<N;j++){const A=[0,1].map(t=>p[t]+(q[t]-p[t])*j/N),B=[0,1].map(t=>p[t]+(q[t]-p[t])*(j+1)/N),k=cara(suelta(...A.map((x,t)=>(x+B[t])/2)),A,B);k.bo(sol,0xe6e8e6,0,3,k.L,.14,-1.2,1.2,0xdfe2e2);if(n===2)for(const d of [-1.05,1.05])k.va(0xb9bebd,[.2,0,d],[.2,3,d],.05)}
  yield
 }
}
const centroDe=r=>[0,1].map(i=>r.reduce((s,p)=>s+p[i],0)/r.length)
const hospitalMilitar={nombre:'Hospital Militar Central',celda:'5_19',celdas:['5_18'],dibujar:militar,alto:[44,75],tope:[5400,200,180],
 huellas:{886471972:[torreMil,basaMil,consultaMil,surMil],1677520926:[imagenes],1068862722:[aulasA],1011845513:[aulasB],337481501:[casetaMil]},
 muros:[[1160.9,4582.8,1.3,1.6,0],[1160.9,4568,1,.8,0],[1283,4676,.2,.2,0],[1286,4676.4,.2,.2,0],[1289,4676.8,.2,.2,0]],
 ambulancias:[[1275,4688.5,1.6,0x1f4e9e],[1291,4736,3.1,0xd9741f]],
 pasos:{portería:[[1153,4575],[1172,4574]],plaza:[[1250,4622],[1256,4655],[1262,4684]],sur:[[1262,4777],[1230,4777]]},
 plazas:[[[1254,4590],[1272,4588],[1290,4640],[1291,4668],[1282,4679],[1270,4679],[1258,4660],[1252,4625]],['asfalto',entradaMil]],
 copas:[[1249,4640,9,2],[1250.5,4650,7,1],[1294,4650,9,4],[1295,4662,7,2],[1251,4600,8,1],[1296,4632,9,1]],
 libre(x,z){return dentroDe(x,z,[[1196,4648],[1240,4648],[1248,4660],[1268,4690],[1300,4692],[1300,4748],[1258,4750],[1258,4773],[1220,4773],[1220,4722],[1196,4692]])||hypot(x-1195,z-4774)<12||x>1156&&x<1172&&z>4564&&z<4598||dentroDe(x,z,entradaMil)}}

// ---------- Hospital de Suba ----------
// s al oriente y d al sur desde la esquina suroccidental. Losas grises, franja de baldosa azul y barrotes de concreto en el lindero.
const su=planta([-7756,-5481.7],[-7677.5,-5488.9]),LOSA=0xdcdbd6,JUNTA=0xb4b4ae,AZULEJO=0x2f459e
const pisaSuba=[[.4,-30.7,67.7,-1.9],[67.7,-30.7,78.2,-3.7],[36.6,-64.8,53.7,-30.7],[53.7,-37,67.7,-30.7],[67.7,-70.6,84.8,-30.7],[78.2,-11.4,89.3,-3.4],[78.2,-30.8,89.3,-19],[78.2,-19,83.4,-11.4],[-1.9,-31.2,9,-17.6]]
const linderoSuba=[[[-7771.6,-5486],[-7769.2,-5517.6],[-7762.6,-5532.9],[-7754.5,-5541.2]],[[-7748.6,-5546.4],[-7743.8,-5550],[-7737.4,-5553.9],[-7684.6,-5569.9]]]
// Juntas del enchape: cuadrícula corta abajo, sólo hiladas arriba.
function losas(k,H,y0=0){
 for(let x=2.4;x<k.L-.5;x+=2.4)k.pa(sol,JUNTA,x,y0,.035,H-y0,.012)
 for(let y=1.9;y<H-.3;y+=1.9)k.pa(sol,JUNTA,0,y,k.L,.035,.013)
}
function* suba(C0){
 const {n,altura}=C0,C={...C0,base:altura(...su(45,-20))},P=[con,LOSA],H=11.8,B=(s0,d0,s1,d1,H,caras,f,y=-.4,m=P,t=0x8e8c86)=>masa(C,rect(su,s0,d0,s1,d1),y,H,m,t,caras,f)
 // Vanos cuadrados sueltos y la cinta azul alta.
 const vano=(k,x,y,w=2.4,alto=1.6)=>{k.pa(sol,0x5c6668,x-.08,y-.08,w+.16,alto+.16,.03);k.pa(vid,tono(semilla(x,y,k.giro)),x,y,w,alto,.05);k.pa(sol,0x5c6668,x+w/2-.04,y,.08,alto,.06)}
 const vanos=(k,filas,paso,x0=2.4)=>{for(const y of filas)for(let x=x0;x<k.L-3;x+=paso)vano(k,x,y)}
 const azul=k=>{ventanal(k,.4,8.2,k.L-.8,1.9,.05,0x6b7f87,3,1.9,0xa9b0b2);k.cu(sol,AZULEJO,0,10.35,k.L,1.45,0,.3,0x8e8c86)}
 B(.4,-30.7,67.7,-1.9,H,'F-FF',(k,i)=>{losas(k,H);if(i===3){ventanal(k,14,8.2,14,1.9,.05,0x6b7f9a,2,1.9,0xa9b0b2);k.pa(sol,AZULEJO,14,1,14,2.1,.04)}else if(i===2){vanos(k,[1.5,4.9],6.4);azul(k)}else{vanos(k,[4.9],6.4,36);k.pa(sol,AZULEJO,31.6,0,9,3.4,.04);ventanal(k,33,.1,6,2.8,.07,0x5b6e76,1.5,2.8,0xb8bfc1)}});yield
 // Prisma ciego de la Avenida Ciudad de Cali.
 B(-1.9,-31.2,9,-17.6,16.5,'FcFF',(k,i)=>{losas(k,16.5);if(i===3)k.pa(sol,0xa9b4bd,4,3.6,3.6,.9,.04);if(i===2)for(const x of [6.5,8.4])k.pa(vid,0x59666c,x,12.6,1,1.3,.04)})
 B(67.7,-30.7,78.2,-3.7,H,'-cc-');yield
 B(36.6,-64.8,53.7,-30.7,H,'Fv-F',(k,i)=>{losas(k,H);if(i===3){vanos(k,[4.9],5.2);azul(k);k.pa(sol,AZULEJO,k.L-7,0,6.6,4.2,.05)}})
 B(53.7,-37,67.7,-30.7,H,'v---');yield
 // Costado de urgencias, Carrera 103B: pórtico hondo de columnas azules bajo la faja.
 B(67.7,-70.6,84.8,-30.7,H,'FF-v',(k,i)=>{
  losas(k,H);if(i===0)return vanos(k,[4.9],5.2)
  azul(k);vanos(k,[5.2],5.4,3);k.pa(sol,0x25282c,9,.05,21,3.7,.04)
  for(const x of [11,16,21,26])k.pa(vid,0x6f8288,x,.2,3,2.6,.06)
  for(const x of [9.2,14.3,19.4,24.5,29.4])k.cu(sol,AZULEJO,x,0,.6,3.75,0,.3)
  k.cu(con,LOSA,8.6,3.75,22,.4,0,.5);k.pa(sol,0xf0f1ef,17.4,4.35,3.8,.75,.06);k.pa(sol,0xa9adab,17.4,4.3,3.8,.06,.07)
 });yield
 // Bloque suroriental con su recuadro en relieve; al lado, las escaleras a la vista.
 B(78.2,-11.4,89.3,-3.4,H-.3,'cFF-',(k,i)=>{losas(k,H);if(i!==1)return;k.cu(con,0xeeeeea,1.6,4.8,4.8,5.4,0,.35);k.pa(vid,0x59666c,1.3,2.6,.8,.6,.04)})
 B(78.2,-19,83.4,-11.4,5.4,'-F--',k=>{losas(k,5.4);for(const x of [1.4,3.2,5.4])k.pa(vid,0x59666c,x,2.7,.8,.65,.04)})
 if(n===2){const k=cara(C,su(83.2,-11.6),su(83.2,-18.8));for(const p of [[[.2,5.5,0],[7,7.6,0],[7,7.9,0],[.2,5.8,0]],[[.2,9.7,0],[7,7.6,0],[7,7.9,0],[.2,10,0]]]){k.li(sol,0x8d9294,p);const [q,r]=p;for(const h of [.7,1.2])k.va(0xb6bbbc,[q[0],q[1]+h,.05],[r[0],r[1]+h,.05],.035,4)}}yield
 // Bloque de la esquina: tambor azul con ladrillo de vidrio y cubierta liviana.
 B(78.2,-30.8,89.3,-19,H-.3,'FFF-',(k,i)=>{
  losas(k,H);if(i===1){for(const x of [1.2,3.4,9.4])k.pa(vid,0x59666c,x,2.7,.85,.65,.04);vano(k,1.8,7,2.1,1.5);vano(k,9.7,6.4,1.6,3)}
  if(i===0){k.cu(con,0x9c988c,2.4,3.1,4,.25,0,2.2);k.pa(sol,0x25282c,2.8,0,3.2,3,.03)}
 })
 if(n){const c=su(88.6,-24.4),N=n===2?10:4,R=2.1,Q=(t,y,r=R)=>{const x=c[0]+r*cos(t),z=c[1]+r*sin(t);return [x,y+C.base-altura(x,z),z]},t0=su.giro-PI/2-.2,dt=(PI+.4)/N
 for(let i=0;i<N;i++){const t=t0+i*dt,u=t+dt;for(const [m,cc,a,e] of n===2?[[sol,AZULEJO,4,5.9],[vid,0xaac3bd,5.9,9.2],[sol,AZULEJO,9.2,10.8]]:[[sol,AZULEJO,4,10.8]])C.b.face(m,[Q(u,a),Q(t,a),Q(t,e),Q(u,e)],cc,[0,0,1,0,1,1,0,1])
  C.b.face(sol,[Q(t,10.8),Q(0,10.8,0),Q(u,10.8)],0x8e8c86);C.b.face(sol,[Q(u,4),Q(0,4,0),Q(t,4)],0x8e8c86)}}yield
 if(n===2){B(79,-30,88.6,-19.8,13.4,'FFFF',k=>ventanal(k,.1,11.6,k.L-.2,1.6,.04,0x74868b,2.4,1.6,0x9ba2a4),H-.4,[sol,0x9ba2a4],0x9c998f);B(78.4,-31.6,90.2,-18.4,13.65,'c',null,13.4,[sol,0x9c998f],0x9c998f)
  for(const [a,c,e,f] of [[24,-12,30,-6],[44,-22,52,-14],[58,-26,64,-18],[72,-56,78,-46]])B(a,c,e,f,H+1.7,'c',null,H-.1,[con,0xa9a8a1])}yield
 // Tanque de oxígeno, con la marca del proveedor.
 if(n){const M=n===2?14:6,c=[84.6,9.35],K={...C0,base:altura(...su(...c))};masa(K,Array.from({length:M},(_,i)=>su(c[0]+1.4*cos(i*2*PI/M),c[1]+1.4*sin(i*2*PI/M))),-.2,5.6,[sol,0xe9ebea],0xdfe2e1,'c')
 if(n===2){const k=cara(K,su(c[0]+1.42,c[1]+.95),su(c[0]+1.42,c[1]-.95));k.pa(sol,0xe9ebea,0,4,1.9,.8,-.02);escribe(k,'MESSER',.12,4.2,1.66,.4,.09,0x2b3a78,.02)}}yield
 // Barrotes de concreto del lindero: marcos altos con reja detrás.
 if(!n)return
 for(const t of linderoSuba)for(let i=1;i<t.length;i++){
  const [p,q]=[t[i-1],t[i]],L=hypot(q[0]-p[0],q[1]-p[1]),N=round(L/2.9),e=L/N,K={...C0,base:altura((p[0]+q[0])/2,(p[1]+q[1])/2)}
  for(const [lado,k] of [cara(K,q,p),cara(K,p,q)].entries()){
   if(n===1){if(!lado)k.pa(sol,0x9a978e,0,2.62,L,.4,.2);continue}
   for(let j=0;j<N;j++){const x=j*e;for(const u of [.1,1.65])k.cu(con,0x9a978e,x+u,0,.42,3,0,.24);k.cu(con,0xa3a097,x+.1,2.62,1.97,.4,0,.26)}
   if(!lado)for(const y of [.25,1.9])k.pa(sol,0x6f7672,0,y,L,.05,.02)
  }
  yield
 }
}
const muroSuba=linderoSuba.flatMap(t=>t.slice(1).map((q,i)=>{const p=t[i],L=hypot(q[0]-p[0],q[1]-p[1]);return [(p[0]+q[0])/2,(p[1]+q[1])/2,L,.55,Math.atan2(q[1]-p[1],q[0]-p[0])]}))
const enFaja=(muros,x,z)=>muros.some(([a,c,w,l,g])=>{const u=x-a,v=z-c;return Math.abs(u*cos(g)+v*sin(g))<w/2+.6&&Math.abs(-u*sin(g)+v*cos(g))<l/2+.6})
const hospitalSuba={nombre:'Hospital de Suba',celda:'-30_-21',dibujar:suba,alto:[15,19],tope:[4200,260,120],pocasLetras:true,
 huellas:{2205509139:[...pisaSuba.map(c=>rect(su,...c)),rect(su,86.4,-26.4,90.7,-22.4)]},
 muros:[[...su(84.6,9.35),2.6,2.6,su.giro],...muroSuba],sinChoque:(x,z)=>enFaja(muroSuba,x,z),
 ambulancias:[[...su(88.1,-46.5),su.giro+PI/2,0xd9741f],[...su(88.1,-53),su.giro+PI/2,0x1f4e9e]],
 pasos:{principal:[[-7756.5,-5549.5],[-7751.4,-5544],[-7738,-5532],[-7727,-5520.5]],urgencias:[su(93,-41),su(86,-41)]},
 plazas:[[[-7752.4,-5541.6],[-7749.6,-5545.2],[-7733,-5533],[-7722.5,-5524],[-7722.4,-5514.6],[-7746,-5512.6],[-7746.5,-5522]],['asfalto',[[85,-70],[90.6,-70],[90.8,-33],[85,-33]].map(([s,d])=>su(s,d))]],
 copas:[[-7741,-5562,6,1],[-7722,-5569,8,1],[-7708,-5573,8,3],[-7693,-5577,7,1],[-7777,-5500,8,4],[-7776,-5514,9,4],[-7748,-5531,7,1]],
 libre(x,z){const [s,d]=su.inv(x,z);return s>-4&&s<92&&d>-73&&d<1||enFaja(muroSuba,x,z)}}

// ---------- Hospital de Engativá ----------
// s hacia el oriente por el frente de la Calle 80A y d hacia adentro, desde la esquina del ala alta.
const en=planta([-7362,-464.3],[-7324.3,-484.1]),RARO=0x8d5140,BASA=0xd6cfb6,BRONCE=0x5b4d3a
const pisaEng=[[0,0,15,61],[15,0,42.6,61],[5.1,61,21.4,105.2],[-42.5,-.4,-26,68],[-26,28,0,46.6],[-15.5,11,0,28],[-40.5,79.9,-23,116.5]]
function* engativa(C0){
 const {n,altura}=C0,C={...C0,base:altura(...en(-6,6))},P=[lad,RARO],B=(s0,d0,s1,d1,H,caras,f,y=-.4,m=P,t=0x8b7f6b)=>masa(C,rect(en,s0,d0,s1,d1),y,H,m,t,caras,f)
 // Zócalo crema de un piso: vitrinas negras y filo arriba.
 const basa=(k,vit)=>{k.pa(con,BASA,0,-.4,k.L,4.5,.06);k.cu(con,0xe2dcc6,0,3.75,k.L,.35,0,.22);for(const [x,w] of vit){k.pa(sol,0x2c2b29,x-.1,.35,w+.2,2.4,.08);ventanal(k,x,.45,w,2.2,.1,0x56605e,1.6,2.2,0x3a3936)}}
 const testero=(k,H,x)=>{ventanal(k,x,4.4,1.5,H-5.4,.05,0x4f5e63,1.5,1.35,0x4a4d4b);k.pa(sol,0x2f2b28,0,H-.22,k.L,.22,.03)}
 B(0,0,15,61,16.2,'Fvvv',k=>{ // visto desde la calle, x = 15 - s
  testero(k,16.2,k.L*.42);basa(k,[[1.2,2.6],[11.2,3]])
  // Urgencias pediátricas: marquesina negra y aviso rojo con la cruz.
  k.bo(sol,0x26272a,5.6,3.25,5.6,.3,.06,2.1);k.pa(sol,0x2c2b29,7.4,0,2.8,2.4,.09);k.cu(sol,0xc02a2e,6.6,2.45,3.7,.8,.06,.2)
  for(const [x,y,w,l] of [[6.95,2.78,.5,.15],[7.125,2.6,.15,.5]])k.pa(sol,0xf4f4f2,x,y,w,l,.215)
  rotulo(k,'Urgencias',7.65,2.88,1.9,.24,.045,0xf4f4f2,.215);rotulo(k,'Pediátricas',7.65,2.54,2.2,.24,.045,0xf4f4f2,.215)
 });yield
 // Cuerpo bajo oriental con su cubierta curva azul.
 B(15,0,42.6,61,4.5,'Fvv-',k=>{basa(k,[[15,4]]);k.bo(sol,0x26272a,2,3,6.4,.28,.06,1.8);k.pa(sol,0x2c2b29,3.4,0,3,2.7,.09);k.cu(sol,0xc02a2e,1.4,2,.9,.9,.06,.14);for(const [w,l] of [[.56,.18],[.18,.56]])k.pa(sol,0xf4f4f2,1.85-w/2,2.45-l/2,w,l,.155)},-.4,[con,BASA],0x8b7f6b)
 {const N=n===2?8:3,X=t=>27-9.3*cos(t),Yb=t=>5.6+3*sin(t),p=(s,d,y)=>{const [x,z]=en(s,d);return [x,y+C.base-altura(x,z),z]}
 if(n)for(let i=0;i<N;i++){const t=i*PI/N,u=(i+1)*PI/N
  C.b.face(sol,[p(X(t),32.4,Yb(t)),p(X(u),32.4,Yb(u)),p(X(u),13.6,Yb(u)),p(X(t),13.6,Yb(t))],i%2?0x2d57b4:0x3f6cc6,[0,0,1,0,1,1,0,1])
  if(i&&i<N-1){C.b.face(sol,[p(27,13.6,5.6),p(X(t),13.6,Yb(t)),p(X(u),13.6,Yb(u))],0xc9cdd0,[0,0,1,0,1,1]);C.b.face(sol,[p(27,32.4,5.6),p(X(u),32.4,Yb(u)),p(X(t),32.4,Yb(t))],0xc9cdd0,[0,0,1,0,1,1])}}
 if(n)B(17.8,13.8,36.2,32.2,5.65,'c',null,4.4)}yield
 // Entrada: marco crema de cuatro ventanas altas con el nombre, y el cuerpo de ladrillo detrás.
 B(-15.5,11,0,28,13.8,'F--v',k=>{
  k.pa(sol,0x2b2a28,.4,.1,k.L-.8,3.3,.04);const e=(k.L-1.2)/4
  for(let j=0;j<4;j++){ventanal(k,.9+j*e,3.9,e-.7,7.7,.05,BRONCE,(e-.7)/2,2.6,0x3e3831);k.cu(con,0xe5dfcb,.35+j*e,3.6,.5,8.3,0,.3)}
  k.cu(con,0xe5dfcb,k.L-.85,3.6,.5,8.3,0,.3);escribe(k,'HOSPITAL ENGATIVA',1.3,12.25,k.L-2.6,.95,.2,0x7d8084,.03)
 },-.4,[con,0xe5dfcb]);B(-14,18,-1,34,16.2,'c',null,13.7);B(-26,28,0,46.6,8.4,'c-v-',null,-.4,P,0xb6b9b6);yield
 if(n===2){const k=cara(C,en(-1,5),en(-26,5));k.bo(sol,0x26272a,0,3.35,k.L,.35,-6,0);for(let x=1;x<k.L;x+=5.75)k.va(0x26272a,[x,0,-.3],[x,3.35,-.3],.09,5);yield}
 // Ala occidental: testero ciego sobre el zócalo y, hacia la plazoleta, los murales.
 B(-42.5,-.4,-26,68,11.9,'FFvv',(k,i)=>{
  if(i===0){testero(k,11.9,k.L*.3);return basa(k,[[1.4,3.4],[8,3.4]])}
  const x1=k.L-1.2;k.pa(sol,0x9da19c,x1-28,4.2,29.2,6.9,.02);ventanal(k,1.5,5.1,k.L-31,1.8,.05,0x5d6b6c,3,1.8,0xc3c5bf);ventanal(k,1.5,8.8,k.L-31,1.8,.05,0x5d6b6c,3,1.8,0xc3c5bf)
  for(const [x,cs] of [[x1-14.5,[0x2d62b5,0xd34a45,0xe9e9e4,0x5a94cf,0x1f3f86]],[x1-6.8,[0xcfe0e2,0xe5e8e4,0x9fc4c8,0xd7564e,0x74aeb4]]]){
   k.pa(sol,cs[2],x,4.7,6.2,4,.05)
   for(let j=0;j<9;j++){const a=semilla(x,j,1)*4.4,c=semilla(x,j,2)*2.4,w=.8+semilla(j,x,3)*1.3,d=.06+j*.004;k.li(sol,cs[j%5],[[x+a,4.75+c,d],[x+min(6.2,a+w),4.8+c*.9,d],[x+min(6.2,a+w*.7),min(8.7,5.2+c+w*.54),d],[x+a+.1,min(8.7,5.3+c+w*.4),d]])}
   ventanal(k,x+.4,9,5.4,1.7,.05,0x5d6b6c,1.35,1.7,0xc3c5bf)
  }
  basa(k,[[x1-6,3.2],[x1-12,3.2]])
 });yield
 // Cola sur y edificio blanco de servicios.
 B(5.1,61,21.4,105.2,11.9,'-vvv');B(-40.5,79.9,-23,116.5,7.8,'cccc',null,-.4,[con,0xdedbd0],0xe6e6e2);yield
 if(n===2){for(const [a,c,e,f,l] of [[3,20,8,26,16.2],[-38,22,-33,30,11.9],[9,70,17,82,11.9]])B(a,c,e,f,l+1.5,'c',null,l-.1,[sol,0xaeb3b2],0x9aa1a1)
  const k=cara(C,en(4,30),en(6,30));for(const [x,d] of [[0,0],[.7,0],[.35,.6]])k.va(0xb9bcba,[x,16.2,d],[.35,23,.2],.04,4);yield}
}
const hospitalEngativa={nombre:'Hospital de Engativá',celda:'-29_-1',dibujar:engativa,alto:[17,24],tope:[3200,200,110],
 huellas:{2205996544:pisaEng.slice(0,3).map(c=>rect(en,...c)),2205996546:pisaEng.slice(3,6).map(c=>rect(en,...c)),2205996547:[rect(en,...pisaEng[6])],2205996545:[]},
 muros:[],ambulancias:[[...en(17.6,-5),en.giro,0xd9741f],[...en(21.4,-5),en.giro,0x1f4e9e],[...en(-7,58),en.giro+PI,0xd9741f],[...en(-11,58),en.giro+PI,0x1f4e9e]],
 pasos:{principal:[en(-10,-11),en(-10,9)],urgencias:[en(6.2,-11),en(6.2,-1.2)]},
 plazas:[[[-42,-11.3],[15,-12.6],[15,-.2],[0,-.2],[0,10.9],[-15.5,10.9],[-25.8,10.9],[-25.8,-.6],[-42,-.6]].map(([s,d])=>en(s,d)),['asfalto',[[15.4,-10],[24,-14],[31,-9],[31,-.4],[15.4,-.4]].map(([s,d])=>en(s,d))],['asfalto',[[-22.6,63],[4.6,63],[4.6,104],[-22.4,112]].map(([s,d])=>en(s,d))]],
 copas:[[45.5,8,6,1],[46,20,8,3],[47,33,7,1],[45.5,46,6,2]].map(([s,d,H,t])=>[...en(s,d),H,t]),
 libre(x,z){const [s,d]=en.inv(x,z);return s>-44&&s<43.5&&d>-7&&d<118}}

const hospitales=[cardioinfantil,hospitalMilitar,hospitalSuba,hospitalEngativa]
export {hospitales}
export {masa,piel,llena,letras,cinta,enFaja}
// Lo que pide sedes.js, para cualquier lista de hospitales (también la usa hospitalesSur.js).
const deCelda=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
export function conjunto(hospitales){
 const deId=new Map(hospitales.flatMap(c=>Object.keys(c.huellas).map(id=>[+id,c])))
 return {
  sustituye:id=>deId.has(id),
  huellasCentro:id=>deId.get(id)?.huellas[id],
  *dibujar(b,t,n,d,altura,T,mats){
   for(const c of hospitales)if(c.celda===t.id){
    yield* c.dibujar({b,T,n,altura,base:0})
    if(n&&c.ambulancias)yield* ambulancias({b,T,n,altura,base:0},c.ambulancias,mats)
   }
  },
  murosInstitucionales(id,poner){
   // Todo lo pone la celda que dibuja: repartido por posición, lo que caía en una vecina sin hospital no chocaba.
   for(const c of hospitales)if(c.celda===id){
    for(const m of c.muros??[])poner(...m)
    for(const [x,z,g] of c.ambulancias??[])poner(x,z,2.05,4.9,g)
   }
  },
  // Árboles: fuera los del censo que atraviesan lo construido y dentro los que se ven en la foto.
  arboladoOnce(id,d){
   for(const c of hospitales)if(c.celda===id||c.celdas?.includes(id)){
    const estorba=(x,z)=>(c.ambulancias??[]).some(q=>hypot(q[0]-x,q[1]-z)<3.6)||c.libre?.(x,z)
    d[3]=d[3].filter(([x,z])=>!estorba(x,z))
    for(const q of c.copas??[])if(deCelda(q[0],q[1])===id)d[3].push([...q])
    if(c.celda===id)for(const r of c.plazas??[]){const [piso,anillo]=typeof r[0]==='string'?r:[,r];d[2].push(piso?[5,anillo.map(p=>[...p]),piso]:[5,anillo.map(p=>[...p])])}
   }
  }
 }
}
export const {sustituye,huellasCentro,dibujar,murosInstitucionales,arboladoOnce}=conjunto(hospitales)
