// Méderi, Hospital Universitario Barrios Unidos, Calle 66A # 52-25. En el marco propio, s corre por el costado de la
// Carrera 52 hacia el sur y d hacia la Carrera 54: edificio viejo de ladrillo con su retícula negra, muro del letrero,
// edificio curvo hacia la Calle 66A y, al fondo, urgencias bajo su viga de concreto.
import {planta,rect,bloque,cara,tapa,ventanas,ventanal,teja,escribe,trazo,suave,arco,seco,lad,con,sol,vid,met} from './clinicasPiezas.js'
import {logo} from './clinicaMederi.js'
const q=planta([-1965.4,2697],[-1947.6,2723.1])
const LAD=0xa9694f,LAD2=0x965a44,CONC=0xa19d91,CONC2=0x8f8b80,NEGRO=0x25262a,TEJA=0xa06550,GRIS=0x9a9a96,VERDE=0x6f9384,PLATA=0xb9bab8,NARANJA=0xd9633a,ROJO=0xc0302a
const {round,max,cos,sin,PI,hypot}=Math
// La N va en tres astas: con trazo grueso, la del abecedario común se dobla en las puntas.
const letras={...seco,N:[.74,[[.09,0],[.09,1]],[[.09,.98],[.65,.02]],[[.65,0],[.65,1]]],1:[.36,[[.06,.76],[.24,1],[.24,0]]],2:[.6,[...arco(.3,.72,.24,.27,165,-35,7),[.06,0],[.56,0]]]}
const viejo=[[0,0],[31.6,0],[36.4,4.8],[36.3,45.9],[2.4,45.9],[0,43.6]]
// Fachada curva, de la entrada al extremo occidental; el resto cierra contra los demás cuerpos.
const curva=[[-6.9,12.2],[-12.2,12.5],[-17.5,13.4],[-22.7,15.1],[-27.5,17.4],[-32.1,20.4],[-36.2,23.9],[-39.8,27.9],[-42.8,32.4],[-45.3,37.3],[-47,42.4],[-48.1,47.7],[-48.5,53.8]]
const bajo=[[-31.6,61.4],[-23.6,61.4],[-23.5,63.2],[-6.3,63.2],[-6.3,86.8],[-19.8,100.2],[-29.9,90.3],[-31.4,86]]
const ala=[[-31.4,86],[-29.9,90.3],[-19.8,100.2],[-29.1,109.7],[-40.9,98]]
const columnas=[[-40,98],[-29.2,108.7],[-21,100.6],[-34.6,103.2]]
const aro=(o,r,M)=>Array.from({length:M},(_,i)=>q(o[0]+r*cos(i*2*PI/M),o[1]+r*sin(i*2*PI/M)))
const P=l=>l.map(p=>q(...p))
// Costado de la plaza: retícula de perfiles negros sobre el ladrillo, dos filas de ventanas y rejas abajo.
function reticula(k,H){
 const {n,L}=k,N=round(L/2.9),e=L/N
 if(!n)return
 if(n<2){for(const y of [3.9,7.2])k.pa(vid,0x3f474b,.8,y,L-1.6,1.55,.04);k.pa(sol,NEGRO,.3,0,L-.6,2.5,.04);for(const y of [3.1,6.4])k.pa(sol,NEGRO,0,y,L,.14,.07);return}
 for(let i=0;i<N;i++){
  const x=i*e
  for(const y of [3.9,7.2])if((i*7+y*10|0)%5)k.pa(vid,(i+y|0)%3?0x3a4246:0x59666b,x+.6,y,e-1.2,1.55,.04)
   else for(const u of [.55,1.7])k.pa(vid,0x3a4246,x+u,y+.7,.55,.6,.04)
  if(i%3!==1)k.pa(sol,0x2f3032,x+.25,.05,e-.5,2.5,.05)
 }
 for(let i=0;i<=N;i++)k.pa(sol,NEGRO,i*e-.05,0,.1,H+.45,.16)
 for(const y of [3.1,6.4,9.5])k.pa(sol,NEGRO,0,y,L,.1,.15)
}
const lisa=(pisos=2)=>k=>{
 if(k.n>1&&k.L>6)ventanas(k,{y:1.2,pisos,h:3.3,paso:3.4,w:1.6,alto:1.5,hojas:1,marco:NEGRO,muro:[lad,LAD]})
 else if(k.L>30)for(let j=0;j<pisos;j++)k.pa(vid,0x566166,1.2,1.2+j*3.3,k.L-2.4,1.5,.04)
}
// Vidriera de abajo, ladrillo, cinta angosta, ladrillo, cinta alta corrida y antepecho de concreto.
function fajas(k,i){
 const {n,L}=k,H=13.4
 k.pa(vid,0x7f8d93,0,9.7,L,1.65,.03);if(n>1)k.cu(con,CONC,0,11.35,L,2.1,0,.3);else k.pa(con,CONC,0,11.35,L,2.05,.05)
 if(!n)return
 if(n<2){k.pa(vid,0x5a666b,0,7.15,L,.62,.03);if(i>1)k.pa(vid,0x55636a,0,.2,L,3.2,.03);return}
 k.pa(vid,0x5a666b,0,7.15,L,.62,.03)
 if(i<3){if(n>1){ventanal(k,i?0:1,2.7,L-(i?0:1),1.05,.05,0x4a555a,1.4,1.05,NEGRO)}}
 else{
  k.pa(vid,0x55636a,0,.2,L,3.2,.03)
  if(n>1){for(let j=0;j<=4;j++)k.pa(sol,0x2d3133,max(0,L*j/4-.07),.2,.08,3.2,.05);k.pa(sol,0x2d3133,0,2.4,L,.08,.05);k.cu(con,CONC,L/2-.25,0,.5,3.4,0,.22)}
 }
 if(n>1)for(let j=0;j<3;j++)k.pa(sol,0x3b4144,L*j/3,9.7,.06,1.65,.05)
}
function caseta(C,p,numero){
 const {n}=C
 bloque(C,p,-.1,2.9,[con,CONC],0xd4d3cd,(k,i)=>{
  if(n<2)return
  k.pa(vid,0x6d8088,.12,1.05,k.L-.24,1.05,.03)
  if(i!==numero[1])return
  k.cu(sol,0xdcdbd6,-.1,2.15,k.L+.2,.8,0,.12)
  if(n>1){const x=k.L*.08,h=.42;trazo(k,arco(x+.3,2.52,.24,.24,30,205,8),.07,NARANJA,.135);trazo(k,arco(x+.3,2.52,.24,.24,210,385,8),.07,NARANJA,.135);escribe(k,'Entrada '+numero[0],x+.72,2.38,k.L*.62,h*.8,.06,0x3a3a3c,.135,letras)}
 })
}
function* urgencias(C){
 const {b,n,base,altura}=C
 // Cuerpo cerrado de un piso y cobertizo de las ambulancias, con la misma viga alta de concreto.
 bloque(C,P(bajo),-.4,5.1,[lad,LAD],VERDE,(k,i)=>{if(n&&k.L>8){k.pa(con,CONC,0,3.6,k.L,1.5,.05);if(k.L>8&&n>1)ventanas(k,{y:1.1,pisos:1,h:3,paso:3.4,w:2,alto:1.4,hojas:1,marco:NEGRO,muro:[lad,LAD]})}},[1]);yield
 bloque(C,P(ala),3.6,5.1,[con,CONC],VERDE,null,[0,1]);yield
 if(!n)return
 {const r=P(ala),v=r.map(([x,z])=>[x,3.6+base-altura(x,z),z]) // cielo raso
  for(const t of [[0,1,4],[1,2,4],[2,3,4]]){const [A,B,D]=t.map(i=>v[i]),abajo=(B[2]-A[2])*(D[0]-A[0])-(B[0]-A[0])*(D[2]-A[2])<0;b.face(con,abajo?[A,B,D]:[D,B,A],CONC2,[0,0,1,0,1,1])}}
 for(const c of n>1?columnas:columnas.slice(0,2))bloque(C,aro(c,.45,n>1?10:4),-.4,3.6,[con,CONC],0)
 yield
 const f=cara(C,q(...ala[4]),q(...ala[3])),L=f.L
 f.bo(lad,LAD,5.1,-.2,5.4,2.9,-.75,-.45);if(n>1)for(const [x,w] of [[1,4.1],[10.5,5]]){f.bo(lad,LAD2,x,-.2,w,.95,-.75,-.45);if(n>1)for(let u=x+.12;u<x+w;u+=.17)f.pa(sol,NEGRO,u,.75,.05,1.45,-.6);f.pa(sol,NEGRO,x,2.15,w,.06,-.58)}
 yield
 if(n>1){logo(f,.55,4.05,.78,.02,0x3b3a3a,NARANJA);yield;escribe(f,'URGENCIAS',9.4,3.98,6.4,.95,.18,ROJO,.03,letras);yield}
 else f.pa(sol,ROJO,9.4,4.05,6.4,.8,.03)
}
function* dibujar(C){
 const {n}=C,B=(s0,d0,s1,d1,H,m,t,f,o)=>bloque(C,rect(q,s0,d0,s1,d1),-.4,H,m,t,(k,i)=>n&&f&&f(k,i),o)
 bloque(C,P(viejo),-.4,10.2,[lad,LAD],TEJA,(k,i)=>{if(i===0||i===1)reticula(k,10.2);else if(i<4&&n)lisa(3)(k);if(n>1)k.pa(con,0x7a6a60,0,10,k.L,.2,.06)});yield
 // Cubierta de teja en cuatro aguas con sus dos lucernarios corridos.
 teja({...C,n:0},q,2,2,31.4,43.4,10.2,1.9,TEJA,0);if(n)for(const [a,b,c,d] of [[7,8.6,25,14.4],[6,28.6,28.6,33.4]])B(a,b,c,d,12,[sol,0x8b8e8e],n>1?0x9ea3a4:0x8b8e8e)
 yield
 // Muro del letrero, delante del vestíbulo que une los dos edificios.
 B(-7.2,.9,-6.2,12.2,11,[lad,LAD],LAD2,(k,i)=>{
  if(i!==3)return
  k.pa(sol,0x2a2826,2.2,0,1.7,2.5,.04);k.pa(sol,0x2a2826,5.2,0,2.2,2.5,.04);if(n>1)for(let x=.4;x<8;x+=.2)k.pa(sol,NEGRO,x,2.7,.05,1.4,.05)
  if(n<2)return k.pa(sol,PLATA,1.6,7,7,1.3,.05)
  logo(k,1.2,7.2,1.75,.05,PLATA);k.pa(sol,0xa9aba9,9.6,6.2,1,1.2,.05)
 });yield
 if(n>1){const k=cara(C,q(-7.2,.9),q(-7.2,12.2));escribe(k,'Hospital Universitario Barrios Unidos',1.8,6.2,7.3,.5,.075,PLATA,.05);yield}
 // Entre los dos edificios queda un patio, cerrado con reja hacia la plazoleta, y al fondo el cuerpo que los une.
 B(-7,26.6,2.4,45.9,8,[lad,LAD],0xc4c6c4,(k,i)=>{if(i===0&&n>1)ventanal(k,.8,.1,k.L-1.6,2.8,.05,0x59676d,1.6,2.8,NEGRO)},[1,2]);B(36.3,31.5,40.9,38.7,3.4,[con,CONC],GRIS,null,[3])
 if(n){const k=cara(C,q(0,1.6),q(-6.2,1.6));k.pa(lad,LAD2,0,-.1,k.L,.5);if(n>1)for(let x=.1;x<k.L;x+=.17)k.pa(sol,NEGRO,x,.4,.05,2.6);else k.pa(sol,0x3a3230,0,.4,k.L,2.6);k.pa(sol,NEGRO,0,3,k.L,.08,.01)}
 yield
 // Edificio curvo.
 const curso=n>1?curva:curva.filter((_,i)=>i%2===0)
 bloque(C,P([...curso,[-6.8,53.8]]),-.4,13.4,[lad,LAD],0xa7a8a6,(k,i)=>{if(i<curso.length-1)fajas(k,i);else if(i===curso.length-1&&n)lisa(3)(k)});yield
 if(n){ // vacío en forma de ojo que ilumina el centro
  const o=[[-19.4,25.3],[-21.6,29.4],[-24.3,33.1],[-27.6,36.3],[-31.3,39.1],[-35.4,41.2],[-33.2,37.1],[-30.5,33.4],[-27.2,30.1],[-23.5,27.4]]
  tapa(C,P(o),13.45,sol,0x2f3130);if(n>1)bloque(C,P(o),13.4,13.95,[con,CONC],0)
 }
 yield
 B(-24,33.7,-16,44.8,17.2,[lad,LAD],0xd5d9dc,(k,i)=>{if(n>1&&i===3)k.pa(vid,0x3c4448,2,15,4,.9,.04)});B(-16,29,-7,45.5,18.4,[lad,LAD],GRIS,(k,i)=>{if(n<2)return;for(const x of [2,k.L-3.2])k.pa(vid,0x33393c,x,16.4,1.2,1,.04)},[0]);bloque(C,aro([-5.9,34.2],2.8,n>1?14:5),8,14.6,[lad,LAD2],0x55565a);yield
 // Remate occidental: cuerpo de concreto y ladrillo, escalera metálica y tambor de la sala redonda.
 B(-48.4,53.8,-43.5,61.4,13.4,[con,CONC],GRIS,(k,i)=>{if(n>1&&i!==0)for(const y of [3.4,6.7,10])k.cu(con,CONC2,0,y,k.L,.35,0,.25)},[0]);B(-43.5,53.8,-32,56.8,8,[lad,LAD],GRIS,null,[0]);yield
 if(n>1){const T=(s,d,y)=>{const [x,z]=q(s,d);return [x,y+C.base-C.altura(x,z),z]},c=[[-51,55],[-48.8,55],[-48.8,57.4],[-51,57.4]]
  for(const [i,p] of c.entries()){C.b.rod(sol,0x4d6157,T(...p,-.3),T(...p,13.6),.09,.09,5);const g=c[(i+1)%4];for(let y=0;y<13;y+=3.3){C.b.rod(sol,0x4d6157,T(...p,y),T(...g,y+3.3),.05,.05,4);C.b.rod(sol,0x4d6157,T(...p,y+3.3),T(...g,y+3.3),.06,.06,4)}}
  yield}
 bloque(C,aro([-37.4,64.4],4.9,n>1?20:n?8:6),-.4,7.6,[lad,LAD],0x8f8e88,k=>{if(n>1)k.pa(con,CONC,0,6.6,k.L,1,.05);if(n>1)k.pa(vid,0x59666c,0,4.6,k.L,.8,.04)});yield
 B(-23.6,53.8,-6.3,63.2,8.2,[lad,LAD],GRIS,lisa(2),[0]);yield
 yield* urgencias(C)
 // Casetas de las dos entradas y la teja curva que lleva al vestíbulo.
 if(n>1)caseta(C,rect(q,-19.1,1.1,-16,7.1),['1',3]);if(n>1)caseta(C,P([[-19.3,114.9],[-21.4,112.9],[-24,115.5],[-22,117.6]]),['2',1]);yield
 if(!n)return
 {const T=(s,d,y)=>{const [x,z]=q(s,d);return [x,y+C.base-C.altura(x,z),z]},M=n>1?5:2
  for(let i=0;i<M;i++){const d=t=>7.1+5.1*t/M,h=t=>2.7+.45*sin(PI*t/M),p=[T(-17.6,d(i),h(i)),T(-7.4,d(i),h(i)),T(-7.4,d(i+1),h(i+1)),T(-17.6,d(i+1),h(i+1))];C.b.face(met,p,0xe2e3e0,[0,0,1,0,1,1,0,1]);C.b.face(met,[...p].reverse(),0xb5b6b3,[0,0,1,0,1,1,0,1])}
  if(n>1)for(const [s,d] of postes)C.b.rod(sol,0x8f9290,T(s,d,-.3),T(s,d,2.75),.06,.06,6)}
 if(n>1){ // talanquera de la entrada de la Carrera 54, arriba
  const k=cara(C,q(-28.4,110.6),q(-24.2,115.2));k.bo(sol,0x8f9391,.1,-.2,.45,1.4,-.4,0);for(let j=0;j<8;j++)k.va(j%2?0xf2f1ec:0xd9a520,[.35+.13*j,1+.5*j,-.2],[.48+.13*j,1.5+.5*j,-.2],.05,5)
 }
 // Calle interna que rodea la curva, entre el jardín y las vidrieras.
 for(let i=1;i<calle.length;i++){
  const lado=(i,w)=>{const a=calle[max(0,i-1)],b=calle[Math.min(calle.length-1,i+1)],L=hypot(b[0]-a[0],b[1]-a[1]);return [calle[i][0]-(b[1]-a[1])/L*w,.2,calle[i][1]+(b[0]-a[0])/L*w]}
  C.b.face('road',[lado(i-1,3.4),lado(i,3.4),lado(i,-3.4),lado(i-1,-3.4)],0xb3b3b7,[0,0,1.6,0,1.6,1.1,0,1.1])
 }
 // Plazoleta de ladrillo de la entrada.
 tapa(C,P([[-24,-1.5],[-22.8,-13.6],[-9,-17],[2.5,-11.6],[1,-1.2],[-6.9,.2],[-7.2,1],[-16,1],[-19.3,1]]),.2,'pavers',0xb0705c)
 yield
}
// Eje de la calle interna (vía 1021849266 de OpenStreetMap).
const calle=[[-1969.4,2668.8],[-1973.5,2675.3],[-1978.3,2678.8],[-1988.7,2680.2],[-2003,2675],[-2017.4,2672.7],[-2036.9,2679.1],[-2047.7,2686.3],[-2058.3,2698.7],[-2063,2714.5]]
const postes=[[-17.4,11.9],[-12.4,7.3]]
export const barriosUnidos={nombre:'Méderi Barrios Unidos',predios:[1223771041,458804885],celda:'-8_11',centro:q(-14,2),alto:[17,24],vuelo:28,dibujar,
 ambulancias:[[...q(-28.6,100.6),q.giro+PI*.75,0xd9741f]],
 // Árboles del censo bajo el cobertizo o en medio de la plazoleta.
 libre(x,z){const [s,d]=q.inv(x,z);return s>-41&&s<-19&&d>86&&d<110||s>-23&&s<0&&d>-10&&d<1},
 muros:[[...q(-6.7,6.55),1,11.3,q.giro],[...q(-3.1,1.6),6.2,.3,q.giro],...columnas.map(p=>[...q(...p),.9,.9,q.giro]),...postes.map(p=>[...q(...p),.2,.2,0]),[...q(-17.55,4.1),3.1,6,q.giro],[...q(-21.7,115.2),3.7,2.9,q.giro-PI/4],
  // Muro y antepechos con reja del frente de urgencias.
  ...[[5.1,5.4],[1,4.1],[10.5,5]].map(([x,w])=>{const t=(x+w/2)/hypot(11.8,11.7);return [...q(-40.9+11.8*t+.42,98+11.7*t-.42),w,.4,q.giro+Math.atan2(11.7,11.8)]})]}
