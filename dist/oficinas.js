// Oficinas de empresas grandes. Las huellas salen de Catastro y la aérea; fachadas y letreros, de fotos de calle. Sólo lo que se ve desde la calle.
import {planta,rect,cara,tapa,ventanal,trazo,escribe,seco,arco,semilla,lad,con,sol,vid} from './clinicasPiezas.js'
import {oficinas as datos} from './oficinasDatos.js'
const {cos,sin,PI,max,min,round,hypot}=Math
// Letras que faltan en el paloseco común: [ancho, trazo...].
const letras={...seco,F:[.56,[[.08,0],[.08,1],[.54,1]],[[.08,.52],[.48,.52]]],J:[.5,[[.4,1],[.4,.24],...arco(.22,.24,.18,.24,0,-170,6)]],K:[.68,[[.08,0],[.08,1]],[[.62,1],[.1,.42]],[[.26,.6],[.66,0]]],
 g:[.62,arco(.3,.35,.22,.35,0,360,12),[[.52,.7],[.52,-.08],...arco(.3,-.1,.22,.18,0,-140,5)]],'á':[.6,...seco.a.slice(1),[[.26,.82],[.44,1.06]]]}
const rotulo=(k,t,x,y,w,h,g,c,d)=>escribe(k,t,x,y,w,h,g,c,d,letras)
const area=r=>r.reduce((s,[x,z],i)=>{const [u,v]=r[(i+1)%r.length];return s+x*v-z*u},0)
// Figura llena en abanico desde su centro, en metros sobre el muro.
function llena(k,p,c,d){
 const n=p.length,m=[0,1].map(i=>p.reduce((s,q)=>s+q[i],0)/n)
 for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];k.cara3(c,[k.P(...m,d),k.P(...a,d),k.P(...b,d)])}
}
const disco=(k,x,y,r,c,d,n=12)=>llena(k,arco(x,y,r,r,0,360-360/n,n-1),c,d)
// Cara con las ventanas del sombreador de fachadas (edificios.js): dos triángulos. V lleva pisos, uso y acabado.
function piel(k,y,H,c,acabado,e=3.4){
 const P=max(1,min(15,round((H-max(0,y))/e))),u=2*1024+256+128,v=P*512+(8+acabado)*16+.25,B=max(1,round(k.L/3.2))
 k.b.face('urbano',[k.P(0,y,0),k.P(k.L,y,0),k.P(k.L,H,0),k.P(0,H,0)],c,[u,v,u+B,v,u+B,v+P,u,v+P])
}
// Volumen con el detalle donde se ve. caras, una letra por lado: f fino hacia la calle, F fino sobre muro ciego,
// v ventanas de una pieza, c ciega, - tapada. Fuera del nivel cercano nada es fino.
function masa(C,r,y,H,[m,c],techo,caras,f,{lejos=c,e}={}){
 const giro=area(r)<0
 for(let i=0;i<r.length;i++){
  const t=caras[i%caras.length];if(t==='-')continue
  const a=r[i],z=r[(i+1)%r.length],k=giro?cara(C,a,z):cara(C,z,a);k.b=C.b
  if(t==='v'||t==='f'&&C.n<2){piel(k,y,H,lejos,m===lad?0:2,e);continue}
  k.pa(m,c,0,y,k.L,H-y)
  if(C.n===2&&(t==='f'||t==='F'))f?.(k,i)
 }
 if(techo)tapa(C,r,H-.02,con,techo)
}
// Cara de abajo de un cuerpo que vuela sobre la calle.
function cielo({b,T,base,altura},r,y,c){
 for(const t of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])){
  const p=t.map(i=>r[i]);if(area(p)<0)p.reverse()
  b.face(con,p.map(([x,z])=>[x,y+(base-altura(x,z))*min(1,y/3),z]),c,p.flatMap(([x,z])=>[x/3,z/3]))
 }
}
const persianas=[0x4a575d,0x59686e,0x404c52,0x8f9a9b,0x66757a]
// Ventana corrida de un piso, con algunos paños de otro tono.
function corrida(k,y,h,x0,x1,d,paso,c=0x4d5b61,parte=.3){
 k.pa(vid,c,x0,y,x1-x0,h,d)
 const N=max(1,round((x1-x0)/paso)),e=(x1-x0)/N
 for(let i=0;i<N;i++){const s=semilla(i+k.L,y,k.giro);if(s<parte)k.pa(vid,persianas[Math.floor(s/parte*5)],x0+i*e,y,e,h,d+.015)}
}
function bandera(C0,x,z,H=9,a=0){
 const C={...C0,base:C0.altura(x,z)},p=[x,z],q=[x+2.6*cos(a),z+2.6*sin(a)],k=cara(C,p,q),r=cara(C,q,p)
 k.va(0xd6d9d8,[0,0,0],[0,H,0],.06)
 for(const [c,y,h] of [[0xf0c22e,.85,.85],[0x24489b,.42,.43],[0xc22d2f,0,.42]]){k.pa(sol,c,.05,H-1.8+y,2.5,h,0);r.pa(sol,c,.05,H-1.8+y,2.5,h,0)}
}

// ---------- Ecopetrol y edificio Colgas, Carrera 13 con Calle 36 ----------
const co=planta([1183.6,5888.2],[1255.4,5864.4]),ec=planta([1206.5,5963.1],[1220.73,5958.38])
const VERDE=0x3d5047,BLANCO=0xdfe0dc,CREMA=0xd2c9b5,LADRILLO=0xb9694a
const torreColgas=[[0,0],[75.6,0],[75.6,10.3],[66.5,10.3],[66.5,20.5],[13.5,20.5],[13.5,10.3],[0,10.3]].map(p=>co(...p))
function* colgas(C0){
 const {n,altura}=C0,C={...C0,base:altura(...co(38,10))},H=42.4,Y=4.2,e=(H-Y-.5)/12
 // Doce pisos de granito verde y ventana corrida; en los costados largos, aletas blancas en punta cada metro y medio.
 masa(C,torreColgas,-.4,H,[sol,VERDE],0x8b8f8c,'fffff'+'fff',(k,i)=>{
  const largo=i===0||i===2||i===4||i===6,N=round(k.L/1.51),w=k.L/N
  for(let j=0;j<12;j++)corrida(k,Y+j*e+1.35,1.62,0,k.L,.04,w*2,0x55646b,.35)
  if(largo)for(let q=0;q<=N;q++){
   const x=min(k.L-.2,max(.2,q*w)),A=[x-.2,Y-.1,0],B=[x,Y+.25,.5],D=[x+.2,Y-.1,0]
   k.li(sol,BLANCO,[A,B,[x,H,.5],[x-.2,H,0]]);k.li(sol,0xc9cbc7,[B,D,[x+.2,H,0],[x,H,.5]])
  }else{for(const x of [0,k.L-.55])k.cu(sol,BLANCO,x,Y,.55,H-Y,0,.18);for(let q=1;q<N;q++)k.pa(sol,0x9aa3a0,q*w-.04,Y,.08,H-Y-.5,.06)}
  k.cu(sol,BLANCO,0,3.35,k.L,.85,0,.3)
  // Primer piso: vitrinas entre machones blancos.
  k.pa(vid,0x46545a,0,.25,k.L,3.1,.03);const M=max(1,round(k.L/6)),m=k.L/M
  for(let q=0;q<=M;q++)k.cu(sol,BLANCO,min(k.L-.7,max(0,q*m-.35)),-.3,.7,3.7,0,.28)
  if(i===0){const x=k.L*.42;k.pa(sol,0x2a2e30,x,.1,5.2,2.6,.05);for(const s of [0,1.7,3.4,5.1])k.pa(sol,0x9aa1a1,x+s,.1,.08,2.6,.07);rotulo(k,'COLGAS',x+1.4,3.58,2.5,.42,.09,0x33393b,.32)}
 },{lejos:0x67756f});yield
 if(n)masa(C,rect(co,19,.6,34,9.6),H-.1,H+4.6,[sol,VERDE],0x8b8f8c,'c')
 yield
 // Salón de la plazoleta: dos pisos de rejilla blanca sobre muro verde, y el pórtico blanco de acceso.
 const S={...C0,base:altura(...co(52,44))}
 masa(S,rect(co,50,31,60,58),-.4,8.4,[sol,VERDE],0xa9aba6,'cvcF',k=>{
  // Vista desde la plazoleta, de norte a sur.
  llena(k,[[1.6,4.1],[2.9,3.8],[4.2,3.5],[5.5,3.8],[5.5,6.6],[3.55,7],[1.6,6.6]].map(([x,y])=>[x,y]),BLANCO,.06)
  k.pa(vid,0x9aa39c,2,4.2,3.1,1.9,.09);k.pa(sol,0x77807a,3.5,4.2,.08,1.9,.11);k.cu(sol,VERDE,6.4,2.2,.6,6.6,0,.35,0x5a6b62)
  const N=7,w=(k.L-7.4)/N
  k.pa(sol,BLANCO,7.4,3.9,k.L-7.4,2.8,.05)
  for(let i=0;i<N;i++){const x=7.4+i*w;k.pa(vid,i%3?0x5b6a6d:0x8a9694,x+.3,4.6,w-.5,1.7,.08);k.li(sol,BLANCO,[[x,3.95,.06],[x+w/2,3.55,.06],[x+w/2,3.95,.06],[x,3.95,.06]].slice(0,3));k.li(sol,BLANCO,[[x+w/2,3.55,.06],[x+w,3.95,.06],[x+w/2,3.95,.06]])}
  for(let i=0;i<=N;i++)k.cu(sol,BLANCO,min(k.L-.3,7.4+i*w-.15),3.9,.3,4.5,0,.25)
 },{lejos:0x67756f});yield
 masa(S,rect(co,19,44.5,50,57.4),-.4,3.3,[sol,0x55636a],null,'F-cF',k=>{ventanal(k,.2,.1,k.L-.4,2.9,.04,0x4b5a60,2.4,2.9,0xc9cdcb)})
 masa(S,rect(co,15,41,50,57.6),3.1,3.75,[sol,BLANCO],0xb3b4ae,'c-cc')
 if(n){cielo(S,rect(co,15,41,50,57.6),3.1,0xd9dad5)
 for(let s=16;s<50;s+=n===2?4.1:16.4){const k=cara(S,co(s-.35,41.7),co(s+.35,41.7));k.bo(sol,BLANCO,0,-.2,.7,3.35,-.7,0)}}
 // Fuente circular de la plazoleta.
 if(n){const c=[1215.7,5908],M=n===2?20:8,F={...C0,base:altura(...c)},aro=Array.from({length:M},(_,i)=>[c[0]+4.8*cos(i*2*PI/M),c[1]+4.8*sin(i*2*PI/M)]);masa(F,aro,-.2,.55,[sol,0x4f6157],0x5b6d62,'c')}
 yield
}
// Rejilla blanca de la sede principal: antepechos de ladrillo, ventana y costillas de concreto.
function rejilla(k,Y,P,e,H){
 const N=max(2,round(k.L/2.35)),w=k.L/N
 for(let j=0;j<P;j++){
  const y=Y+j*e;k.pa(sol,BLANCO,0,y-.1,k.L,.2,.05);k.pa(sol,BLANCO,0,y+1.4,k.L,1.62,.045)
  for(let i=0;i<N;i++)k.pa(vid,persianas[Math.floor(semilla(i,j,k.L)*5)],i*w+.24,y+1.5,w-.48,1.36,.07)
 }
 for(let i=0;i<=N;i++)k.cu(sol,BLANCO,min(k.L-.2,max(0,i*w-.1)),Y,.2,H-Y,0,.28)
}
const torreEco=[[0,-8],[16.7,-8],[16.7,-21],[29.6,-21],[29.6,-7.4],[40,-7.4],[40,16],[0,16]].map(p=>ec(...p))
const bajoEco=[[4.2,-6],[16.7,-6],[16.7,-21],[29.6,-21],[29.6,-7.4],[40,-7.4],[40,15],[4.2,13]].map(p=>ec(...p))
function* ecopetrol(C0){
 const {n,altura}=C0,C={...C0,base:altura(...ec(20,2))},H=43.2,Y=4.3,P=12,e=(H-Y-.6)/P
 masa(C,torreEco,Y,H,[lad,LADRILLO],0xa7a59c,'fFFvfvff',(k,i)=>{
  // Punto fijo crema del norte: placas con estrías y juntas en cada piso.
  const crema=(x0,x1)=>{
   k.cu(con,CREMA,x0,Y-4.6,x1-x0,H-Y+6.4,0,.6)
   for(let x=x0+.9;x<x1-.3;x+=.9)k.pa(sol,0xb9b09c,x,Y-4.4,.07,H-Y+6,.62)
   for(let j=0;j<=P;j++)k.pa(sol,0x9f9784,x0,Y+j*e-.05,x1-x0,.09,.63)
   for(let j=1;j<P;j+=2)k.pa(sol,0x4a4d4c,x0+(x1-x0)*.55,Y+j*e+.9,.25,1.5,.64)
  }
  if(i===2)return crema(0,k.L)
  if(i===1){ // visto desde la Carrera 13: torre crema, ventanas sueltas y calados en el ladrillo
   crema(0,7.6)
   for(let j=0;j<P;j++){const y=Y+j*e;k.pa(sol,BLANCO,8,y+1.3,1.2,1.55,.04);k.pa(vid,0x4a575d,8.1,y+1.4,1,1.3,.06);for(const [x,v] of [[9.9,.7],[10.9,1.5],[9.9,2.3],[11.6,.7],[11.6,2.3]])k.pa(sol,0xd6c4b3,x,y+v,.5,.22,.03)}
   return
  }
  rejilla(k,Y,P,e,H-.6);k.cu(sol,BLANCO,0,H-.6,k.L,.6,0,.35)
 },{lejos:0xb98468});yield
 if(n)cielo(C,torreEco,Y,0xb5b3aa)
 masa(C,bajoEco,-.4,Y,[sol,0x59666a],null,n===2?'FccccFFF':'c',(k,i)=>{ventanal(k,.3,.2,k.L-.6,3.4,.04,0x46545a,2.6,3.4,0xaab0ae);k.pa(con,0xbdb9ae,0,3.5,k.L,.8,.03)})
 // Pilares bajo el vuelo de la Carrera 13.
 if(n)for(let d=-7;d<16;d+=n===2?4.4:11){const k=cara(C,ec(.4,d),ec(.4,d+.9));k.bo(con,0xb5b3aa,0,-.3,.9,Y+.3,-1.1,0)}
 yield
 if(n){ // Cubierta: cuarto de máquinas, antena parabólica y mástiles.
  masa(C,rect(ec,17.5,-19,28.8,-9),H-.1,H+3.2,[con,CREMA],0xa7a59c,'c')
  if(n===2){const M=14,c=ec(24,3);masa(C,Array.from({length:M},(_,i)=>[c[0]+3.6*cos(i*2*PI/M),c[1]+3.6*sin(i*2*PI/M)]),H-.1,H+2.4,[sol,0xe6e8e7],0xf0f1ef,'c')
   const k=cara(C,ec(19,-15),ec(22,-15));for(const x of [0,1.4,3])k.va(0xa34b3c,[x,H+3,0],[x,H+8-x,0],.05,4)}
 }
 if(n===2)bandera(C0,1199.4,5948.6,10,.4)
 yield
}
// Antigua sede del Banco de Bogotá, Carrera 7 con Calle 36: hoy desocupada, con polisombra en la base.
const AZUL=0x4f79b4
function* bancoBogota(C0){
 const {n,altura}=C0,C={...C0,base:altura(1338,5946)},H=34.6,Y=6.4,P=9,e=(H-Y-.4)/P
 const R=datos.bancoBogota
 masa(C,R.torre,-.4,H,[sol,0x8a7d70],0x9c9f9d,R.caras,(k,i)=>{
  if(k.L<20){k.pa(lad,0xa88d76,0,0,k.L,H,.02);for(const x of [0,k.L-.35])k.cu(sol,BLANCO,x,0,.35,H,0,.2);return}
  const N=round(k.L/1.75),w=k.L/N
  for(let j=0;j<P;j++){const y=Y+j*e;k.pa(sol,AZUL,0,y,k.L,.75,.03);corrida(k,y+.75,e-.75,0,k.L,.04,w,0x55636b,.4);k.pa(sol,0xb9bfc1,0,y+.72,k.L,.07,.07)}
  for(let i=0;i<=N;i++)k.cu(sol,0xe1e3e1,min(k.L-.12,max(0,i*w-.06)),3.2,.12,H-3.2,0,.2)
  k.cu(sol,BLANCO,0,H-.4,k.L,.4,0,.35);k.pa(sol,0x6e7577,0,3.4,k.L,2.6,.03);k.pa(sol,AZUL,0,2.6,k.L,.8,.05)
  for(const x of [k.L*.2,k.L*.5,k.L*.78])k.pa(sol,0xa9adab,x,4,3.6,1.2,.05)
  k.cu(con,0xc9c7bf,0,5.8,k.L,.5,0,1.6)
 },{lejos:0x6f86a3});yield
 if(n===2)for(const [p,q] of R.malla){const k=cara({...C0,base:altura(...p)},p,q),r=cara({...C0,base:altura(...p)},q,p)
  k.pa(sol,0x2f8f7c,0,0,k.L,2,0);r.pa(sol,0x2f8f7c,0,0,k.L,2,0)
  for(let x=0;x<k.L;x+=2.4)for(const q of [k,r])q.pa(sol,0x277867,x,0,.09,2,.02)}
 yield
}

// ---------- Grupo Energía Bogotá, Carrera 9 # 73-44 ----------
const ge=planta([697.6,2079.2],[749.3,2084.8]),GRIS=0xb3b1a9,VENERGIA=0x1f8a4c
function emblemaGEB(k,x,y,r,d){ // racimo de discos verdes y azules
 const v=0x62b17f,l=0xa9d162,a=0x6a82d2,c=0x64a0e2
 for(const [i,[u,w,t,o]] of [[-.62,.3,.2,a],[.02,.74,.1,a],[-.22,.52,.36,v],[.34,.42,.3,l],[.36,.02,.4,v],[-.4,-.28,.3,l],[-.02,-.12,.1,c],[.84,-.32,.19,c],[-.02,-.62,.23,a],[.24,-.68,.27,l],[.5,-.86,.28,c]].entries())disco(k,x+u*r,y+w*r,t*r,o,d+i*.006)
}
function nombreGEB(k,x,y,w,d){ // el gris de «Grupo» y el verde del resto, en una sola línea
 const u=w/9.95;rotulo(k,'Grupo',x,y,u*2.75,1.05,.17,0xdfe3e1,d);rotulo(k,'Energía',x+u*2.95,y,u*3.35,1.05,.2,VENERGIA,d);rotulo(k,'Bogotá',x+u*6.5,y,u*3.45,1.05,.2,VENERGIA,d)
}
function* energia(C0){
 const {n,altura}=C0,C={...C0,base:altura(...ge(-4,12))},H=38.5,Y=4.4,P=10,e=(H-3.1-Y)/P,L=0xb5633f
 masa(C,rect(ge,5.5,6,27,20.5),-.4,H,[con,GRIS],0xa9a79f,'f-ff',(k,i)=>{
  // Franja de ladrillo que sobresale del marco de concreto y ventana corrida oscura.
  // Machones en las dos esquinas de la carrera; atrás sigue el ladrillo liso.
  const norte=i===0,x0=norte?k.L-10:2.4,x1=norte?k.L-2.4:i===3?k.L-2.4:k.L
  if(norte){k.pa(lad,L,0,0,k.L-10,H-3.1,.02);for(let j=0;j<P;j++)for(const x of [1.5,6]){k.pa(sol,0xc9c4b7,x-.08,Y+j*e+.9,3,1.5,.04);k.pa(vid,0x4b585c,x,Y+j*e+.98,2.84,1.34,.06)}}
  for(let j=0;j<P;j++){
   const y=Y+j*e;k.cu(lad,L,x0,y,x1-x0,e*.56,0,.55);k.cu(sol,0xcdc8ba,x0,y+e*.56,x1-x0,.12,0,.62)
   k.pa(vid,0x3f4d52,x0,y+e*.56+.12,x1-x0,e*.44-.12,.12);const N=round((x1-x0)/1.5)
   for(let q=1;q<N;q++)k.pa(sol,0x2b3133,x0+q*(x1-x0)/N-.03,y+e*.56+.12,.06,e*.44-.12,.15)
  }
  k.cu(con,GRIS,0,H-3.1,k.L,3.1,0,.3);for(const x of norte?[k.L-2.4]:i===3?[0,k.L-2.4]:[0])k.cu(con,GRIS,x,0,2.4,H-3.1,0,.3)
  for(let y=5;y<H;y+=3.1)k.pa(sol,0x94928b,norte?k.L-2.4:0,y,2.4,.04,.315)
  // Vestíbulo de vidrio.
  ventanal(k,x0,.15,x1-x0,3.9,.05,0x5a6f74,1.9,3.9,0xa7afae)
  if(norte)return
  // El emblema va sobre el machón izquierdo y el nombre llena la viga.
  emblemaGEB(k,1.5,H-1.6,1.3,.34);nombreGEB(k,3.2,H-2.1,min(k.L,14.5)-3.7,.33)
 },{lejos:0xb58a70,e});yield
 // Cuerpo de atrás, escalonado, con ventanas menores.
 masa(C,rect(ge,27,0,52,22),-.4,34.5,[lad,L],0xc9c9c3,'vv-v',null);masa(C,rect(ge,19,22,52,44),-.4,15,[lad,L],0xb9b9b2,'-v-v');yield
 // Hotel de la Calle 73 que comparte el predio: marco de concreto claro y dos pisos de vidrio arriba.
 const T=[con,0xc6c4bb],HM=40,h=datos.energia.hotel
 masa(C,h.sur,-.4,HM,T,0xd6d6d0,'v-vf',k=>{
  const w=k.L;for(let j=0;j<10;j++){const y=2+j*3.6,arriba=j>7;for(const [a,b] of [[.09,.34],[.42,.93]]){k.pa(vid,arriba?0x9fb7ba:0x54646a,a*w,y+.9,(b-a)*w,arriba?3.3:1.9,.04);if(!arriba)k.cu(lad,0xb08a68,a*w,y,(b-a)*w,.9,0,.25)}}
  for(const [a,b] of [[0,.09],[.34,.42],[.93,1]])k.cu(con,0xd0cec5,a*w,0,(b-a)*w,HM,0,.8)
  k.cu(con,0xd0cec5,0,HM-1.6,w,1.6,0,.8)
 },{lejos:0xc3beb2});masa(C,h.oriente,-.4,HM,T,0xd6d6d0,'vv-v',null,{lejos:0xc3beb2});yield
 if(n)for(const d of [6.5,14.5]){const J={...C0,base:altura(...ge(0,d))};masa(J,rect(ge,-4.6,d,.6,d+5.4),-.3,.75,[con,0xbab7ac],0x66803f,'c')} // jardineras del atrio
 if(n===2){bandera(C0,684.6,2109,13,.25);bandera(C0,688,2083,7,.25)}
 yield
}

// ---------- Caracol Televisión, Calle 103 # 69B-43 ----------
const NARANJA=0xb9623f,BLANCA=0xe4e4df
function* caracol(C0){
 const {n,altura}=C0,R=datos.caracol,C={...C0,base:altura(-2870,-640)}
 // Estudios: cajas ciegas de lámina clara. Su frente no se ve desde la vía pública.
 for(const [r,H,c] of R.estudios)masa(C,r,-.4,H,[sol,c],0xd8dad8,'c')
 yield
 // Edificio de oficinas: ladrillo y placas de concreto, cinco pisos, con pasarela metálica alta.
 masa(C,R.oficinas,-.4,17.6,[lad,NARANJA],0xc4c6c4,R.carasOficinas,(k,i)=>{
  for(let j=1;j<=5;j++)k.pa(con,0xb1afa8,0,j*3.45-.2,k.L,.3,.04)
  if(k.L>20){for(let j=0;j<5;j++)corrida(k,j*3.45+1.1,1.5,1,k.L-1,.05,3.2);return}
  const x=k.L*.56;for(const u of [x,x+(k.L-x)/2,k.L-.35])k.cu(con,0xb1afa8,u,0,.35,17.3,0,.12)
  for(let j=0;j<5;j++){const y=j*3.45+.15;k.pa(con,0x9c9d99,x+.4,y,(k.L-x)/2-.4,3,.03);if(j===3)for(let q=0;q<3;q++)k.pa(vid,0x6a777b,x+.6+q*.7,y+1.1,.55,1.1,.05);if(j===4)k.pa(vid,0x55636a,x+(k.L-x)/2+.6,y+1.2,(k.L-x)/2-1.2,1.1,.05)}
  for(const [a,j] of [[.5,1],[.5,2],[.5,3],[2.8,2],[2.8,4],[2.8,3]])k.pa(vid,0x5d6c72,a+.6,j*3.45+.9,a>1?1.9:.9,1.7,.05)
  k.bo(sol,0x6f7472,-.8,12.1,x+2.4,.16,0,1.5);for(let u=-.6;u<x+1.4;u+=1.1)k.va(0x6f7472,[u,12.2,1.4],[u,13.2,1.4],.03,3);k.va(0x6f7472,[-.8,13.2,1.4],[x+1.5,13.2,1.4],.04,3)
 },{lejos:0xb0725a});yield
 // Casa blanca de tres pisos junto al portón: fajas de ladrillo y ventanas oscuras.
 const K={...C0,base:altura(-2843,-686)}
 masa(K,R.casa,-.3,10.6,[sol,BLANCA],0x9b7466,R.carasCasa,(k,i)=>{
  const w=k.L;k.cu(lad,NARANJA,0,10,w,.6,0,.25)
  if(w>8){for(const y of [4.3,7.6])for(const [a,b] of [[.08,.3],[.42,.62],[.72,.92]]){k.pa(sol,0x2d2f30,a*w-.06,y-.06,(b-a)*w+.12,1.62,.03);k.pa(vid,0x4a575c,a*w,y,(b-a)*w,1.5,.05)}k.cu(lad,NARANJA,.33*w,3.4,.06*w,6.6,0,.15);k.pa(vid,0x2d3436,.1*w,1,.6*w,1.6,.04);return}
  k.cu(lad,NARANJA,.55*w,3.4,.18*w,6.6,0,.18);k.cu(sol,BLANCA,0,3.3,w,.35,0,.5)
  for(const y of [4.4,7.7])for(const [a,b] of [[.04,.52],[.76,.97]]){k.pa(sol,0x2d2f30,a*w-.05,y-.05,(b-a)*w+.1,1.6,.03);k.pa(vid,0x46535a,a*w,y,(b-a)*w,1.5,.05);k.pa(sol,0x2d2f30,(a+b)/2*w,y,.05,1.5,.07)}
  k.pa(vid,0x2d3436,.06*w,1.5,.5*w,1.5,.04);k.pa(sol,0x24282a,.6*w,0,.36*w,2.2,.04)
 });yield
 // Portón: marquesina curva translúcida, puertas negras y la caseta de cubierta blanca detrás de su reja.
 const [a,b,c]=R.porton,k=cara(K,a,b),r=cara(K,b,a),w=k.L
 k.pa(sol,0x222527,.2,0,w-.4,1.9,-3);r.pa(sol,0x222527,.2,0,w-.4,1.9,3)
 if(n===2)for(let x=.3;x<w-.2;x+=.32)k.va(0x222527,[x,1.9,-3],[x,2.7,-3],.025,3)
 {const N=n===2?6:2,Q=i=>[w*i/N,3.15+.95*sin(PI*i/N)]
 for(let i=0;i<N;i++){const [x,y]=Q(i),[X,Z]=Q(i+1);k.li(sol,0xd5dbdb,[[x,y,-1.2],[X,Z,-1.2],[X,Z,-9],[x,y,-9]]);k.li(sol,0xb3bbbb,[[x,y-.02,-9],[X,Z-.02,-9],[X,Z-.02,-1.2],[x,y-.02,-1.2]])
  if(n===2)k.va(0xe9ecec,[x,y,-1.2],[X,Z,-1.2],.07,4)}}
 const s=cara(K,b,c),S=s.L // caseta al occidente del portón
 s.bo(sol,0x3a3f41,0,0,S,2.5,-6,-2.4);s.bo(sol,0xd7dad8,-.1,2.5,S+.2,.18,-6.3,-1.3,0xe6e8e6)
 if(n===2){s.pa(vid,0x5a686c,.5,1,S-1,1.2,-2.37);s.cu(lad,0x8d4a35,0,0,S,.55,-.25,0);for(let x=.05;x<S;x+=.3)s.va(0x222527,[x,.5,-.12],[x,2.5,-.12],.022,3);s.va(0x222527,[0,2.3,-.12],[S,2.3,-.12],.03,3)}
 yield
}

// ---------- RCN Televisión, Avenida de las Américas con Carrera 65 ----------
const rc=planta([-4199.3,8019.7],[-4143.2,8035.6]),RCN=0xb5634a,MENTA=0xa7b699
function logoRCN(k,x,y,h,d){ // placa clara con las tres letras enlazadas en relieve
 const w=h*1.08,g=h*.105,q=h*.56,o=[x+w*.13,y+h*.31];k.bo(sol,0xdfe2e5,x,y,w,h,.05,d)
 const T=[[[.02,.05],[.24,.05]],[[.12,.03],[.12,.95],[.3,.95],[.42,.86],[.47,.78]],[[.2,.42],[.27,.24],[.38,.1],[.54,.02]],arco(.66,.5,.3,.36,52,308,k.n===2?14:7),[[.6,1.02],[.8,1],[.94,.86],[1.02,.72],[1.06,1.02],[1.26,1.02],[1.26,.04],[1,.04],[.84,.12]]]
 for(const [c,s,z] of [[0x4f545a,.022,.02],[0xf6f7f8,0,.035]])for(const t of T)trazo(k,t.map(([u,v])=>[o[0]+u*q+s*h,o[1]+v*q-s*h]),g*(s?1.1:1),c,d+z)
 for(const [c,s,z] of [[0x4f545a,.012,.02],[0xf6f7f8,0,.035]])rotulo(k,'RCNTELEVISION',x+w*.09+s*h,y+h*.1-s*h,w*.82,h*.13,h*.03,c,d+z)
}
function* rcn(C0){
 const {n,altura}=C0,C={...C0,base:altura(-4150,8066)},R=datos.rcn,w=r=>r.map(p=>rc(...p))
 for(const [r,H,m,caras,t] of R.fondo)masa(C,w(r),-.4,H,[sol,m],t,caras)
 yield
 // Frente de la Carrera 65: ladrillo, franjas de ventana hondas y el paño crema del letrero.
 masa(C,w(R.frente),-.4,16.4,[lad,RCN],0xa79a86,R.carasFrente,(k,i)=>{
  const u=k.L-R.letrero,franja=(x0,x1,y)=>{k.pa(sol,0x3a2c27,x0,y-.1,x1-x0,1.75,.02);corrida(k,y,1.3,x0+.1,x1-.1,.04,1.5);k.cu(lad,0xc27156,x0-.1,y-1.15,x1-x0+.2,1.05,0,.45)}
  if(i!==R.lado){for(const y of [2.4,6,9.4,12.8])corrida(k,y,1.4,1.2,k.L-1.2,.04,3);return}
  k.pa(con,0xd4c5a4,u-1.9,0,3.8,15.6,.05)
  for(const y of [9.4,12.8]){franja(u-9,u-2.1,y);franja(u+2.1,u+6.6,y)}
  for(let x=1.5;x<u-12;x+=9.6)for(const y of [2.4,6,9.4,12.8])franja(x,x+7.6,y)
  logoRCN(k,u-2.55,9,5,.55)
  // Vallas de programación: cambian cada temporada, van sólo con sus colores.
  for(const [x,w,c,f] of [[u-8,5,0x3f3a4d,0x8c7f78],[u+2.6,4,0x6a3f86,0xc88a3c]]){k.pa(sol,0x2a2527,x-.08,3.9,w+.16,3,.05);k.pa(sol,c,x,4,w,2.8,.07);llena(k,arco(x+w*.3,5.3,w*.2,.8,0,340,11),f,.09);llena(k,arco(x+w*.72,5.2,w*.16,1,0,340,11),0x3b5a9a,.09)}
  // Paso de carga oscuro al norte.
  k.pa(sol,0x1c1b1b,k.L-4.2,0,3.6,9.4,.04);k.pa(vid,0x8b9a9c,k.L-4.2,12.4,3.6,2.4,.05);for(let y=9.7;y<12.2;y+=.35)k.pa(sol,0x4a4d4d,k.L-4.2,y,3.6,.1,.05)
 },{lejos:0xb0735d});yield
 masa(C,w(R.nororiente),-.4,17.4,[lad,RCN],0xb4b1a8,R.carasNor,(k,i)=>{
  if(k.L<8)return
  for(const [x,y,w,h] of [[1,12.4,2.6,2.2],[1,9.3,2.6,1.5]]){k.pa(sol,0xb9b6ad,x,y,w,h,.04)}
  for(let j=0;j<4;j++){k.cu(con,0xb7b2a6,k.L*.42,j*4.1+3,k.L*.58,1.1,0,.6);k.pa(vid,0x3d474b,k.L*.42,j*4.1+1,k.L*.58,2,.04)}
  k.pa(sol,0x2c3f6e,.6,4.4,k.L*.34,2.7,.06);llena(k,arco(.6+k.L*.17,5.8,k.L*.1,.9,0,340,11),0xa9743f,.08)
 },{lejos:0xb0735d});yield
 // Muro del lindero: ladrillo con pilastras y zócalo menta, y reja negra encima.
 if(!n)return
 {const [a,b]=R.puerta,K={...C0,base:altura(...a)},k=cara(K,a,b),v=cara(K,b,a);for(const x of [k,v]){x.pa(sol,0x2a2e30,0,0,x.L,3.1,.05);if(n===2)for(let u=.5;u<x.L;u+=1)x.pa(sol,0x4a5052,u,.1,.06,2.9,.07)}}
 for(const [a,b,fina] of R.muro){
  const L=hypot(b[0]-a[0],b[1]-a[1]),M=max(1,round(L/30))
  for(let m=0;m<M;m++){
   const p=[0,1].map(q=>a[q]+(b[q]-a[q])*m/M),z=[0,1].map(q=>a[q]+(b[q]-a[q])*(m+1)/M),K={...C0,base:altura(...p)},k=cara(K,p,z),r=cara(K,z,p),w=k.L
   k.pa(lad,0xbd7355,0,-.2,w,3.4,.12);r.pa(lad,0xbd7355,0,-.2,w,3.4,.12);k.li(con,MENTA,[[0,3.2,.12],[w,3.2,.12],[w,3.2,-.12],[0,3.2,-.12]])
   if(n<2)continue
   k.pa(sol,MENTA,0,-.2,w,.7,.15);k.pa(sol,MENTA,0,3.02,w,.18,.15);k.pa(lad,0xcb947e,0,2.35,w,.67,.13)
   const N=max(1,round(w/4.2));for(let i=0;i<N;i++)k.pa(sol,MENTA,i*w/N,.4,.36,2.7,.16)
   for(const y of [3.45,4.35])k.va(0x1f2224,[0,y,0],[w,y,0],.035,3)
   for(let x=.2;x<w;x+=fina?.45:1.4)k.li(sol,0x1f2224,[[x,3.2,.03],[x+.05,3.2,.03],[x+.05,4.75,.03],[x,4.75,.03]])
   if(fina)for(let i=0;i<=N;i++){const x=min(w-.05,i*w/N);k.va(0x1f2224,[x,3.2,-.1],[x,6.1,-.1],.05,4);if(i<N){k.va(0x1f2224,[x,6,-.1],[x+w/N,6,-.1],.02,3);k.va(0x1f2224,[x,6,-.1],[x+w/N,3.5,-.1],.02,3)}}
   yield
  }
 }
}

// ---------- Telefónica, Avenida Caracas con Calle 60 ----------
const te=datos.telefonica
function* telefonica(C0){
 const {n,altura}=C0,C={...C0,base:altura(312,3541)},H=10.5,Y=3.7
 masa(C,te.alto2,Y,H,[sol,BLANCA],0xa3a39d,'vffv',k=>{
  const N=round(k.L/4.25),w=k.L/N
  for(const y of [Y+.95,Y+4.25]){
   k.pa(sol,0x77736a,0,y,k.L,2.15,.03);corrida(k,y+.05,1.6,0,k.L,.05,w,0x9aa59f,.35)
   for(let i=0;i<N;i++)for(const q of [.3,.78])k.pa(sol,0x5a4c41,(i+q)*w,y,.07,2.15,.08)
  }
  for(let i=0;i<=N;i++)k.cu(sol,0xd3d4d0,min(k.L-.22,max(0,i*w-.11)),Y,.22,H-Y,0,.14);k.cu(sol,0xc4c4be,-.1,H-.25,k.L+.2,.3,0,.4)
 },{lejos:0xb9bab5,e:3.4});if(n)cielo(C,te.alto2,Y,0xc9c9c3)
 masa(C,te.bajo,-.3,Y,[con,0xc6b496],null,n===2?'cFF-':'c',k=>{
  // Vitrinas, ladrillo y portones que se alternan en el primer piso.
  const N=round(k.L/4.25),w=k.L/N
  for(let i=0;i<N;i++){const t=[0,1,1,2,0,1,3,2][i%8],x=i*w
   if(t===0)k.pa(lad,0x9d5a43,x+.3,0,w-.4,3.6,.03);if(t===1)ventanal(k,x+.35,.7,w-.6,2.8,.04,0x6f8a88,1.8,1.9,0x4b413a)
   if(t===2)for(let q=0;q<3;q++)k.pa(sol,0x3f3b37,x+.8+q*1.1,1.6,.18,1.9,.03);if(t===3)k.pa(sol,0x565c5d,x+.4,0,w-.7,3,.04)
   k.pa(sol,BLANCA,x-.02,0,.32,Y,.06)
  }
  k.pa(sol,0x3f4344,0,-.3,k.L,.75,.05)
 });yield
 if(n){ // Torre de comunicaciones roja y blanca
  const c=[314.5,3526],D={...C0,base:altura(...c)},k=cara(D,[c[0]-1.2,c[1]],[c[0]+1.2,c[1]]),V=n===2?7:3,A=i=>1.2-.75*i/V,y=i=>H-.1+i*17.5/V
  for(let i=0;i<V;i++)for(const [a,b,e,f] of [[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]]){
   const col=i%2?0xe9e9e6:0xc8402f,P=(u,v,j)=>[1.2+u*A(j),y(j),v*A(j)]
   k.va(col,P(a,b,i),P(a,b,i+1),.07,3);if(n===2)k.va(col,P(a,b,i),P(e,f,i+1),.04,3)
  }
  if(n===2)for(const [u,v,j] of [[-1,0,4],[1,0,4],[0,1,5],[-1,-1,6],[1,1,6]])k.bo(sol,0xe4e6e5,1.2+u*1.1-.15,y(j),.3,1.6,v*1.1-.1,v*1.1+.1)
 }
 yield
}

// ---------- Seguros Bolívar, Carrera 10 con Calle 16 ----------
const bo=planta([1436.3,8250.8],[1431.4,8313]),TRAVERTINO=0xc9bda6
function* bolivarCentro(C0){
 const {n,altura}=C0,C={...C0,base:altura(1415,8285)},H=57.5,Y=7.6,P=15,e=(H-Y-.6)/P,R=datos.bolivarCentro,B=(a,b,c,d)=>rect(bo,a,b,c,d)
 // Torre: antepechos claros, ventana corrida y parteluces negros hacia la Décima; balcones en el testero de la Calle 16.
 masa(C,B(2,4.5,60,21.5),Y-.1,H,[sol,0xdcdcd7],0xb2b2ac,'fcvc',k=>{
  const N=13,w=k.L/N;for(let j=0;j<P;j++)corrida(k,Y+j*e+1.15,e-1.25,0,k.L,.03,w/2,0x5f7077,.4)
  for(let i=0;i<=N;i++)k.cu(sol,0x33383b,min(k.L-.2,max(0,i*w-.1)),Y,.2,H-Y-.5,0,.25)
  for(let i=0;i<N;i++)for(const q of [.42,.56])k.pa(sol,0x3f4649,(i+q)*w,Y,.07,H-Y-.5,.045)
 },{lejos:0xaab0af,e});yield
 if(n===2){ // testero sur
  const k=cara(C,bo(60,21.5),bo(60,4.5)),w=k.L;k.pa(con,TRAVERTINO,w*.52,Y,w*.48,H-Y,.04);k.cu(con,0xd4cbb8,0,Y,1.1,H-Y,0,1.5)
  for(let j=0;j<P;j++){const y=Y+j*e;k.pa(vid,0x46545a,1.1,y+.9,w*.52-1.1,e-1,.04);k.cu(sol,0xe2e2dc,1.1,y,w*.52-1.1,.9,0,1.5)}yield
 }
 // Zócalo de dos pisos con cornisa de travertino volada y locales.
 masa(C,B(0,0,61.5,27),-.4,Y,[sol,0x4b4f50],0xa6a59d,n===2?'FFcc':'c',k=>{
  k.cu(con,TRAVERTINO,0,5.1,k.L,2.5,0,k.L>30?.95:.35)
  const N=max(2,round(k.L/5.6)),w=k.L/N;ventanal(k,0,3.5,k.L,1.6,.03,0x55626a,w/2,1.6,0x2c3032)
  for(let q=0;q<N;q++){const c=[0x2f7d46,0xe7b521,0xc7c9c6,0xb83232,0x6e6a62][Math.floor(semilla(q,2,k.L)*5)];k.pa(sol,c,q*w+.2,2.6,w-.4,.9,.08);k.pa(vid,0x3a4347,q*w+.3,.1,w-.6,2.4,.04);if(q%3===1)k.pa(sol,0x8f9594,q*w+.3,.1,w-.6,2.4,.06)}
  for(let q=0;q<=N;q++)k.cu(sol,0x2a2c2d,min(k.L-.35,max(0,q*w-.17)),-.3,.35,5.4,0,.18)
 });yield
 // Cuerpo de la Calle 16 con bloque de vidrio, y el ala baja del norte.
 masa(C,R.calle16,-.4,12.6,[sol,0x9aa0a0],0xb0aea6,'cfcc',k=>{
  const w=k.L;k.pa(vid,0x9fb0ae,0,.5,w,3.4,.03);k.pa(con,0x8d8f8c,0,3.9,w,.8,.05);k.pa(sol,0xb7c1b2,0,4.7,w,2.5,.03);k.pa(vid,0x4a565b,0,7.3,w,.9,.03);k.pa(vid,0x74898c,0,8.7,w,1.9,.03);k.pa(vid,0x434d51,0,10.6,w,.9,.03)
  for(let i=0;i<=9;i++)k.cu(sol,0xb6bbba,min(w-.1,i*w/9),0,.1,12.4,0,.12);for(let x=.4;x<w;x+=.42)k.pa(sol,0x93a093,x,4.7,.04,2.5,.045);for(let y=5.1;y<7.1;y+=.42)k.pa(sol,0x93a093,0,y,w,.04,.045)
  k.pa(sol,0x2a2a29,w-3.2,0,2.9,3.2,.06);k.cu(sol,0xc9cbc7,0,8.3,w,.25,0,.2);k.cu(sol,0xd4d3cb,0,11.7,w,.9,0,.1)
 },{lejos:0x9aa5a4});for(const r of R.alas)masa(C,r,-.4,8,[con,0xb9b2a4],0x9d9d97,'c')
 yield
 if(n){masa(C,B(20,9,38,18),H-.1,H+4,[con,TRAVERTINO],0xb2b2ac,'c');if(n===2){const k=cara(C,bo(24,13),bo(34,13));for(const x of [0,4,9])k.va(0xb9bcbb,[x,H+4,0],[x,H+9-x*.3,0],.05,3)}}
 yield
}

// ---------- Taller autorizado Siemens, Calle 77 ----------
function* siemens(C0){
 const {altura}=C0,C={...C0,base:altura(-1270,1510)}
 masa(C,datos.siemens.planta,-.3,6.3,[sol,0xc2b5a3],0x9c9a94,'fccc',k=>{
  const w=k.L // enchape de piedra en hiladas, visto desde la Calle 77
  for(let y=.75;y<6;y+=.36)for(let x=semilla(y,1,2)*.6;x<w-.7;x+=.95){const s=semilla(x,y,7);if(s<.55)k.pa(sol,s<.2?0xa8917f:s<.4?0xd9cfc0:0xb3a08e,x,y,.6,.2,.015)}
  k.pa(sol,0x3b3d3e,0,5.95,w,.35,.05);k.pa(sol,0x3b3d3e,0,2.75,w,.32,.05);k.pa(sol,0x2b2e30,4,-.2,w-4,.85,.04)
  for(let i=0;i<4;i++){const x=.45+i*(w-.7)/4;k.pa(sol,0x25282a,x,3.85,1.75,1.6,.05);k.pa(vid,0x3d6d92,x+.08,3.93,1.59,1.44,.07);for(let q=1;q<5;q++)k.pa(sol,0xd2d6d6,x+q*.33,3.93,.03,1.44,.09)}
  // Portón de garaje de cuatro hojas, ventana con reja y puerta.
  k.pa(sol,0x9ba2a4,.3,0,3.6,2.65,.05);for(let q=0;q<=4;q++)k.pa(sol,0x7d8486,.3+q*.88,0,.06,2.65,.07);for(let q=0;q<4;q++)k.pa(sol,0x4c5356,.55+q*.88,1.95,.45,.4,.07)
  k.pa(sol,0x25282a,5.1,.8,1.95,1.7,.05);k.pa(vid,0x4b4038,5.2,.9,1.75,1.5,.07);for(let q=0;q<7;q++)k.pa(sol,0xc6caca,5.35+q*.24,.9,.04,1.5,.09)
  k.pa(sol,0x25282a,8.3,0,1.3,2.65,.05);k.pa(sol,0x9ba2a4,8.4,.05,1.1,2.05,.07);for(let q=0;q<4;q++)k.pa(sol,0x6c7375,8.55+q*.24,.5,.05,1.4,.09)
  // Aviso de caja clara sobre el portón.
  k.bo(sol,0xd9dedf,.5,2.95,2.6,.82,.05,.25);rotulo(k,'SIEMENS',.72,3.29,1.75,.34,.085,0x0f9c97,.26);for(const [y,x] of [[3.17,1.5],[3.07,.9]])k.pa(sol,0x55606a,.72,y,x,.035,.26)
 });yield
}

// ---------- Telepuerto de Claro, cerros de Suba ----------
function antena(C0,[x,z,r],i){ // plato casi cenital: mira a los satélites sobre el ecuador
 const {n,b}=C0,C={...C0,base:C0.altura(x,z)},k=cara(C,[x-1,z],[x+1,z]),h=r*.95,g=.38,M=n===2?12:n?6:4
 if(n)k.va(0xaeb4b5,[1,0,0],[1,h,0],r*.14,6)
 const P=(t,u)=>{const a=t*2*PI/M,X=u*r*cos(a),Z=u*r*sin(a),Y=u*u*r*.32;return k.P(1+X*cos(g)-Y*sin(g),h+X*sin(g)+Y*cos(g),Z)}
 const blanco=i%3===1?0xc3c7c6:0xeceeec
 for(let t=0;t<M;t++)for(const [u,v] of n===2?[[.02,.55],[.55,1]]:[[.02,1]]){const q=[P(t,u),P(t+1,u),P(t+1,v),P(t,v)];if(n)b.face(sol,q,u>.3?0xb9bfc0:0xaab1b3);b.face(sol,[...q].reverse(),blanco)}
 if(n===2)for(const t of [0,4,8])k.va(0x8f9698,k0(P,t),[1-r*.75*sin(g),h+r*.75*cos(g),0],.05,3)
 function k0(_,t){const a=t*2*PI/M,X=.9*r*cos(a),Y=.26*r;return [1+X*cos(g)-Y*sin(g),h+X*sin(g)+Y*cos(g),.9*r*sin(a)]}
}
function* claro(C0){
 const {altura}=C0
 for(const [r,H,t] of datos.claro.cuerpos){const C={...C0,base:altura(...r[0])};masa(C,r,-.4,H,[con,0xd3d2ca],t,'f',k=>{if(k.L>9)for(const y of [1,4.1])corrida(k,y,1.4,1,k.L-1,.04,2.4);k.cu(sol,t,-.2,H-.5,k.L+.4,.5,0,.5)},{lejos:0xc9c8c0});yield}
 let i=0;for(const a of datos.claro.antenas){antena(C0,a,i++);yield}
}

// ---------- Coca-Cola, Calle 25D con Carrera 96 ----------
const ROJO=0xb3202c,cc=planta([-7492.1,3318.1],[-7438,3336.1])
function* cocaCola(C0){
 const {n,altura}=C0,C={...C0,base:altura(-7440,3345)},R=datos.cocaCola
 // Frente de oficinas: lámina roja con ventana corrida sobre ladrillo.
 const frente=(k,H)=>{k.pa(lad,0xb5633f,0,-.3,k.L,2.6,.02);k.pa(sol,ROJO,0,2.3,k.L,H-2.3,.05);for(let x=.5;x<k.L;x+=1)k.pa(sol,0x8f1822,x,2.3,.06,H-2.3,.06);const N=round(k.L/9);for(let i=0;i<N;i++)corrida(k,3.6,1,i*k.L/N+.8,(i+1)*k.L/N-.5,.08,1.4)}
 masa(C,R.oficinas,-.4,6.9,[lad,0xb5633f],0xbcbcb6,'fccc',k=>frente(k,6.9),{lejos:0x9c3a3a});yield
 masa(C,R.planta,-.4,10.5,[sol,0xc7c8c4],0xcfcfca,R.caras,k=>frente(k,7.4),{lejos:0x9c3a3a})
 for(const [r,H] of R.anexos)masa(C,r,-.4,H,[con,0xcdccc4],0xe1e2df,'c');yield
 if(!n)return
 if(n===2)yield* rejaMurete(C0,R.reja,{negro:0xc9cdcd,murete:0x85898b,alto:1.1,pasto:5})
 // Muro de bloque con pilastras de ladrillo sobre la Carrera 96.
 {const [p,z]=R.muro,K={...C0,base:altura(...p)},k=cara(K,z,p),r=cara(K,p,z),w=k.L;for(const x of [k,r])x.pa(con,0xa39e92,0,-.3,w,3.4,.1);k.li(con,0x8d897f,[[0,3.1,.1],[w,3.1,.1],[w,3.1,-.1],[0,3.1,-.1]]);if(n===2)for(let x=0;x<w;x+=7.4)k.pa(lad,0xa9553c,x,-.3,.5,3.4,.13)}
 // Carpa curva gris del patio y tres chimeneas.
 {const N=n===2?10:5,Q=(i,d)=>{const t=PI*i/N,[x,z]=cc(74-6.6*cos(t),d);return [x,6.4*sin(t)+C.base-altura(x,z),z]}
 for(let i=0;i<N;i++){C.b.face(sol,[Q(i,3),Q(i,17),Q(i+1,17),Q(i+1,3)].reverse(),i%2?0x8f9296:0x9b9ea1);if(i&&i<N-1){const [x,z]=cc(74,3),m=[x,C.base-altura(x,z),z];C.b.face(sol,[m,Q(i+1,3),Q(i,3)].reverse(),0x85898d)}}
 const k=cara(C,cc(76.5,2.95),cc(71.5,2.95));k.pa(sol,0x1e2021,.4,0,4.2,4.1,.03)}
 for(const [x,z] of [[-7504,3352],[-7500,3347],[-7494,3360]]){const k=cara(C,[x-1,z],[x+1,z]);k.va(0x8b8780,[1,8,0],[1,23,0],.5,n===2?8:4);k.va(0x5f5b56,[1,22.6,0],[1,23.4,0],.62,n===2?8:4)}
 yield
}

// ---------- Naves de Postobón, Quala, Alpina y Bavaria ----------
// Reja o malla sobre murete de concreto, con el prado detrás; sólo de cerca.
function* rejaMurete(C0,[a,b],{negro=0x1f2224,murete=0x9b9a94,alto=.7,pasto=0}){
 const {altura}=C0,L=hypot(b[0]-a[0],b[1]-a[1]),M=max(1,round(L/26))
 for(let m=0;m<M;m++){
  const p=[0,1].map(q=>a[q]+(b[q]-a[q])*m/M),z=[0,1].map(q=>a[q]+(b[q]-a[q])*(m+1)/M),K={...C0,base:altura(...p)},k=cara(K,p,z),r=cara(K,z,p),w=k.L,N=max(1,round(w/3.7))
  for(const x of [k,r]){
   x.pa(con,murete,0,-.2,w,alto+.2,.1);for(let i=0;i<N;i++)x.pa(sol,negro,i*w/N,alto,.1,1.75,.04)
   for(const y of [.4,.8,1.2,1.65])x.pa(sol,negro,0,alto+y,w,.03,.02)
  }
  k.li(con,murete,[[0,alto,.1],[w,alto,.1],[w,alto,-.1],[0,alto,-.1]])
  if(pasto){const G=[[w,-.15],[0,-.15],[0,-pasto],[w,-pasto]].map(([s,d])=>{const [x,z]=k.xz(s,d);return [x,.05,z]}).reverse();C0.b.face('grass',G,0x6d8a4e,G.flatMap(([x,,z])=>[x%100*.5,z%100*.5]))}
  yield
 }
}
function* postobon(C0){
 const {n,altura}=C0,C={...C0,base:altura(-5230,12850)},R=datos.postobon
 masa(C,R.nave,-.4,15.5,[sol,0xc4c7c8],0x9f9f9a,n===2?R.caras:'c',(k,i)=>{
  k.pa(lad,0xa4604a,0,-.3,k.L,3.5,.03);k.pa(sol,0x9da1a2,0,3.2,k.L,.12,.06);for(let x=3;x<k.L;x+=3)k.pa(sol,0xa7abac,x,3.3,.07,12.1,.04)
  if(i===7||i===9){k.pa(sol,0x5d6265,k.L*.4,0,5,4.6,.07);k.pa(sol,0x43484b,k.L*.4+5.4,0,1.1,2.3,.07)}
 });yield
}
function* quala(C0){
 const {n,altura}=C0,C={...C0,base:altura(-4830,12030)},R=datos.quala
 for(const [r,H] of R.naves)masa(C,r,-.4,H,[sol,0xc9cac6],0xd4d5d1,'c')
 masa(C,R.oficinas,-.4,13.6,[lad,0xb1613f],0xa9a69c,'f',k=>{for(let j=0;j<4;j++){k.pa(con,0xb9b6ab,0,j*3.3-.1,k.L,.25,.03);corrida(k,j*3.3+1.1,1.35,1.4,k.L-1.4,.05,2.6,0x55646a)}},{lejos:0xa8674c});yield
 if(!n)return
 // Lindero de la Calle 40 Sur: muro de ladrillo con marco de concreto, portería de dos niveles y portón gris.
 for(const [a,b] of R.muro){const L=hypot(b[0]-a[0],b[1]-a[1]),N=max(1,round(L/24));for(let m=0;m<N;m++){
  const p=[0,1].map(q=>a[q]+(b[q]-a[q])*m/N),z=[0,1].map(q=>a[q]+(b[q]-a[q])*(m+1)/N),K={...C0,base:altura(...p)},k=cara(K,p,z),r=cara(K,z,p),w=k.L
  for(const x of [k,r])x.pa(lad,0xa95a40,0,-.3,w,5,.12);k.li(con,0xa9a69c,[[0,4.7,.12],[w,4.7,.12],[w,4.7,-.12],[0,4.7,-.12]])
  if(n===2){k.pa(con,0xa9a69c,0,2.5,w,.3,.16);k.pa(con,0xa9a69c,0,4.45,w,.28,.16);for(let i=0;i<4;i++)k.pa(con,0xa9a69c,i*w/4,-.2,.4,4.9,.17)}}}
 {const [a,b]=R.garita,K={...C0,base:altura(...a)},k=cara(K,a,b),w=k.L;k.bo(lad,0xb1613f,0,-.2,w,5.6,-3.4,.1,0xa9a69c)
 if(n===2){k.cu(con,0xa9a69c,w-.45,-.2,.45,5.7,.1,.25);k.cu(con,0xa9a69c,0,-.2,.35,5.7,.1,.25);k.pa(sol,0xc9ccca,.6,3.4,w-1.3,1.45,.13);k.pa(vid,0x5b6a6d,.7,3.5,w-1.5,1.25,.15);k.cu(con,0xb4b1a6,.2,2.5,w-.9,.45,.1,.3);k.pa(sol,0xc9ccca,.5,.9,1.9,1.5,.13);k.pa(vid,0x23292b,.6,1,1.7,1.3,.15);k.pa(sol,0x1e2122,w-1.7,0,1.2,2.4,.13)}}
 {const [a,b]=R.porton,K={...C0,base:altura(...a)},k=cara(K,a,b),r=cara(K,b,a),w=k.L;for(const x of [k,r]){x.pa(sol,0x868b90,0,.05,w,4.6,.05);if(n===2)for(let i=0;i<13;i++)x.pa(vid,0x9fb0b6,.3+i*(w-.4)/13,3.35,(w-.4)/13-.2,.85,.07)}k.bo(sol,0x7b8085,0,4.8,w,.5,-.15,.15)
 if(n===2){k.pa(sol,0xe0a02a,0,1.85,w,.16,.07);for(let x=.05;x<w-.2;x+=.36)k.li(sol,0x23262a,[[x,1.85,.08],[x+.14,1.85,.08],[x+.24,2.01,.08],[x+.1,2.01,.08]])}}
 yield
}
function* alpina(C0){
 const {n,altura}=C0
 for(const [r,caras] of datos.alpina.naves){const C={...C0,base:altura(...r[3])}
  // Bloque gris abajo, dos franjas de ladrillo con su filo blanco y remate de lámina.
  masa(C,r,-.4,15.2,[con,0xaeaca3],0xe0e1de,n===2?caras:'c',k=>{
   k.pa(lad,0xbf6d49,0,6.3,k.L,6.1,.03);k.pa(sol,0xd5d6d2,0,9.3,k.L,.2,.05);k.pa(sol,0x6c747b,0,12.4,k.L,2.8,.05);k.pa(sol,0x8b939a,0,13.7,k.L,.08,.06)
   for(let x=6;x<k.L-1;x+=11){k.pa(con,0x9b998f,x,0,.5,6.3,.05);k.pa(sol,0x565e65,x,12.4,.06,2.8,.07)}
   for(let x=30;x<k.L-10;x+=62){k.pa(sol,0x24282a,x,0,2.6,2.6,.07);k.pa(sol,0x24282a,x+3,0,2.6,2.6,.07);k.bo(sol,0x33393d,x-.4,2.8,6.6,.25,.05,1.1)}
  });yield
 }
 if(n===2)yield* rejaMurete(C0,datos.alpina.reja,{pasto:6.8})
}
function* bavaria(C0){
 const {n,altura}=C0
 for(const [r,H,m,t] of datos.bavaria.naves){const C={...C0,base:altura(...r[0])};masa(C,r,-.4,H,m?[lad,0xa5604a]:[sol,0xd5d6d2],t,n===2&&m?'F':'c',k=>{k.pa(con,0xb5ab9b,0,H-.7,k.L,.7,.05);const N=max(1,round(k.L/7));for(let i=0;i<N;i++){k.pa(vid,0x4c585b,(i+.18)*k.L/N,H-4.4,k.L/N*.64,2.4,.04);k.pa(con,0xb5ab9b,i*k.L/N,0,.4,H-.7,.05)}})}
 yield
 // Tanque elevado, visible por encima de los árboles.
 const c=datos.bavaria.tanque,C={...C0,base:altura(...c)},M=n===2?14:6,aro=r=>Array.from({length:M},(_,i)=>[c[0]+r*cos(i*2*PI/M),c[1]+r*sin(i*2*PI/M)])
 masa(C,aro(1.7),-.4,22,[con,0xd2d1c9],null,'c');cielo(C,aro(3.6),22,0xb9b8b0);masa(C,aro(3.6),22,28.5,[con,0xe2e2dc],0xeceeea,'c')
 yield
}

// ---------- Casa Editorial El Tiempo, Avenida El Dorado con Carrera 69 ----------
function* elTiempo(C0){
 const {n,altura}=C0,C={...C0,base:altura(-4400,4690)},H=36,Y=4,P=9,e=(H-Y-.8)/P,L=0xa2513f,R=datos.elTiempo
 const franjas=(k,x0,x1)=>{for(let j=0;j<P;j++){const y=Y+j*e;k.pa(con,0xa6a39b,x0,y,x1-x0,e*.42,.05);corrida(k,y+e*.42,e*.58,x0,x1,.03,2.8,0x39464b,.2)}k.pa(sol,0x2c3336,x0,.2,x1-x0,Y-.2,.03)}
 masa(C,R.torre,-.4,H,[con,0xa6a39b],0x9b9c98,'fffffff',(k,i)=>{
  if(i!==2){franjas(k,0,k.L);k.cu(con,0xb5b2a9,0,H-.8,k.L,.8,0,.2);return}
  // Hacia la 26: cuerpo de ladrillo con una hendidura vertical, entre dos paños de franjas.
  const a=k.L*.2,b=k.L*.68;franjas(k,0,a);franjas(k,b,k.L);k.cu(lad,L,a,-.4,b-a,H+1.6,0,1.1);k.pa(sol,0x23292c,a+(b-a)*.36,.8,.7,H-3,1.13)
  k.pa(sol,0x2d4f86,a-2.2,0,1.5,2.7,.08)
 },{lejos:0x8e8a82,e});yield
 {const [x,z]=R.tambor,M=n===2?16:8;masa(C,Array.from({length:M},(_,i)=>[x+5.4*cos(i*2*PI/M),z+5.4*sin(i*2*PI/M)]),-.4,H+2.2,[lad,L],0x9b9c98,'c')}
 yield
}

const trazos={colgas,ecopetrol,bancoBogota,energia,caracol,rcn,telefonica,bolivarCentro,siemens,claro,cocaCola,postobon,quala,alpina,bavaria,elTiempo}
const deCelda=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
const resolver=v=>typeof v==='function'?v({co,ec,ge,rc,bo,cc}):v
export const oficinas=Object.entries(trazos).map(([id,dibujo])=>{const o=datos[id];return {id,...o,dibujo,huellas:Object.fromEntries(Object.entries(o.huellas).map(([p,h])=>[p,resolver(h)]))}})
const deId=new Map(oficinas.flatMap(o=>Object.keys(o.huellas).map(p=>[+p,o])))
export const celdasOficinas=[...new Set(oficinas.flatMap(o=>[o.celda,...o.celdas??[]]))]
export const sustituye=id=>deId.has(id)
export const huellasCentro=id=>deId.get(id)?.huellas[id]
export function* dibujar(b,t,n,d,altura,T,mats){
 for(const o of oficinas)if(o.celda===t.id)yield* o.dibujo({b,T,n,altura,mats,base:0})
}
export function murosInstitucionales(id,poner){
 for(const o of oficinas){
  for(const m of resolver(o.muros)??[])if(deCelda(m[0],m[1])===id)poner(...m)
  // Lindero macizo: tramos de hasta 12 m para que cada uno quede en su celda.
  for(const [a,b] of o.lindero??[]){const L=hypot(b[0]-a[0],b[1]-a[1]),M=max(1,Math.ceil(L/12));for(let i=0;i<M;i++){const t=(i+.5)/M,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;if(deCelda(x,z)===id)poner(x,z,L/M,.3,Math.atan2(b[1]-a[1],b[0]-a[0]))}}
 }
}
const dentro=(x,z,r)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
// Fuera los árboles del censo que atraviesan lo construido; plazoletas con su piso.
export function arboladoOnce(id,d){
 for(const o of oficinas){
  if(o.celda!==id&&!o.celdas?.includes(id))continue
  const H=Object.values(o.huellas).flat();d[3]=d[3].filter(([x,z])=>!H.some(r=>dentro(x,z,r)))
  for(const q of o.copas??[])if(deCelda(q[0],q[1])===id)d[3].push([...q])
  if(o.celda===id)for(const [piso,r] of resolver(o.plazas)??[])d[2].push(piso?[5,r.map(p=>[...p]),piso]:[5,r.map(p=>[...p])])
 }
}
