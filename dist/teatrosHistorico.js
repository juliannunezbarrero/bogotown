// Teatros del centro histórico: Colón con su cuadra de la Calle 10 y el Centro
// Nacional de las Artes, La Media Torta, La Candelaria con la Corporación
// Colombiana de Teatro, y el Camarín del Carmen. Sustituyen el predio por id y
// celda.
// De noche alumbran los vidrios, que ya encienden solos, y 'warm' en los faroles.
import {taller,marco,fachada,P,alas} from './centroHitos.js'

const predios={
 '7_36':[[2220631574,'Hotel y casa al occidente del Colón']],
 '9_35':[[962823925,'Teatro La Candelaria'],[56652602,'Corporación Colombiana de Teatro']],
 '10_33':[[1604339283,'Escenario de La Media Torta'],[901200710,'Volumen alto de La Media Torta'],[1920930296,'Mirador de la Avenida Carrera 5 Este'],
  [901001978,'Casa administrativa de La Media Torta'],[671284589,'Caseta de La Media Torta']],
 '8_36':[[2220856835,'Teatro Colón y Centro Nacional de las Artes'],[2220856832,'Casa de la Carrera 5 con Calle 10']]
}
export const reemplazosTeatros=Object.fromEntries(Object.entries(predios).map(([c,l])=>[c,l.map(p=>p[0])]))
export const celdasTeatros=Object.keys(predios)
export function sustituye(id,sector){return reemplazosTeatros[sector]?.includes(id)??false}

const hierro='#26292a',vidrio='#39464c',oscuro='#25211e',crema='#d9d1bf',blanco='#e9e6de'
const {abs,cos,sin,PI,min,max,ceil,floor,round}=Math
const azar=k=>{const s=sin(k*127.1+11.7)*43758.5453;return s-floor(s)}

// ---------------------------------------------------------------- Colón
// Frente de 35,6 m sobre la Calle 10: cuerpo central de tres arcos, dos vanos a
// cada lado y una crujía angosta blanca al oriente. Siete vanos a 4,34 m.
const colonO=[1915,9034.1],colonD=[.9963,.0860],colonN=[-.0860,.9963]
const S=4.34,UC=17.8,ANCHO=35.6
const caliza='#b2927b',calizaClara='#bda28e',calizaOscura='#9a7d65'
const vanosColon=[-3.55,-2.62,-1,0,1,2.62,3.55].map(q=>UC+q*S)
const enColon=(u,s)=>[colonO[0]+colonD[0]*u+colonN[0]*s,colonO[1]+colonD[1]*u+colonN[1]*s]
const cotaColon=altura=>altura(...enColon(33,1))+.12
// Atrio de piedra: la calle baja hacia el occidente y ahí quedan siete peldaños.
const atrio={u0:5.1,u1:33.6,s:2.3,paso:.32,alto:.165,n:9}

function* colon(k){
 const n=k.n,f=fachada(colonO,colonD,colonN),F=marco(colonO,colonD,[-colonN[0],-colonN[1]])
 const y=cotaColon(k.altura),m='concretoFoto',yb=k.cota([enColon(0,0),enColon(ANCHO,0),enColon(0,-48),enColon(34,-48)])-.5
 const caja=(u0,u1,v0,v1,a,h,mat,c,mt,ct)=>k.caja(F,(u0+u1)/2,(v0+v1)/2,u1-u0,v1-v0,a,h,mat,c,mt??mat,ct??c)
 // Volúmenes: vestíbulo de piedra, sala con techo gris y caja del escenario verde.
 caja(0,ANCHO,0,10,yb,y+14.9,m,caliza,'cement','#77787a')
 caja(ANCHO,39.4,0,13.8,yb,y+13,'solid','#e2dfd6','cement','#a9a59c')
 caja(.3,33.4,10,30,yb,y+14.6,'solid','#d8d2c4','cement','#6d6f73')
 k.aguas(F,8.6,20,15.6,20,y+14.6,1.9,false,'#5f6267','#d8d2c4',.2,'cement')
 k.aguas(F,24.6,20,15.6,20,y+14.6,2.2,false,'#7a7a7c','#d8d2c4',.2,'cement')
 caja(1.2,32.4,30,49.5,yb,y+20.5,'solid','#cfcabd','cement','#5f7563')
 if(n){
  caja(8,20,36,38.4,y+20.5,y+21.6,'cement','#566a5a')
  k.aguas(F,ANCHO/2,5,ANCHO-.6,9.4,y+14.9,1.7,true,'#6f7072','#aa8c74',.1,'cement')
 }
 yield
 // Cuerpo central un poco adelantado y remate más alto.
 const c0=UC-1.83*S,c1=UC+1.83*S
 k.bloque(f,c0,c1,yb,y+15.5,0,.32,m,caliza)
 // Cornisas: imposta del primer piso, entablamento y remate.
 for(const [a,b,s,c] of [[4.72,5.02,.16,calizaClara],[5.3,5.48,.1,caliza],[11.35,11.75,.2,caliza],[11.75,12.15,.52,calizaClara],[14.45,14.9,.3,calizaClara]]){
  k.bloque(f,0,c0,y+a,y+b,0,s,m,c)
  k.bloque(f,c1,ANCHO,y+a,y+b,0,s,m,c)
  k.bloque(f,c0-.05,c1+.05,y+a+(a>14?.6:0),y+b+(a>14?.6:0),.32,.32+s,m,c)
 }
 k.bloque(f,ANCHO,39.4,y+12.6,y+13,0,.2,'solid','#d8d4ca')
 yield
 if(!n){
  // De lejos: vanos lisos para que la fachada no quede ciega.
  for(const [i,t] of vanosColon.entries()){
   const s=i>1&&i<5?.36:.04
   k.vano(f,t,y,1.8,2.4,s,crema,null,'medio')
   k.vano(f,t,y+5.8,i>1&&i<5?2:1.35,2.7,s,vidrio,null,'recto','glass')
  }
  return
 }
 // Despiece de la piedra: hiladas completas de 60 cm con tonos vecinos, más ocre o más gris.
 if(n===2)for(let j=0,q=0;j<24;j++){
  const a=.3+j*.6
  if(a>4.3&&a<5.4||a>10.9&&a<12.1)continue
  for(let u=.02-azar(j+40)*1.2;u<ANCHO;q++){
   const w=1.1+azar(q)*1.3,v=min(u+w-.015,ANCHO),o=max(u,0),dentro=o>=c0&&v<=c1,borde=o<c0&&v>c0||o<c1&&v>c1
   if(!borde&&v>o)k.panel(f,o,v,y+a,y+a+.585,dentro?.325:.008,m,['#b4947d','#ae8e74','#b4927f','#ac8e79','#b79780','#ae9280','#b2906e'][floor(azar(q+900)*7)])
   u+=w
  }
  if(j%8===7)yield
 }
 // Almohadillado de las pilastras extremas y del cuerpo central, abajo.
 for(const [a,b,s] of [[c0,c0+1.55,.32],[c1-1.55,c1,.32]])for(let j=0;j<8;j++)k.bloque(f,a,b,y+.1+j*.56,y+.58+j*.56,s,s+.09,m,j%2?'#a8886e':'#b4947e')
 // Arriba, pilastras dobles a cada lado de los tres arcos.
 for(const t of [c0+.42,c0+1.3,c1-1.3,c1-.42]){
  k.bloque(f,t-.3,t+.3,y+5.48,y+10.9,.32,.46,m,calizaClara)
  k.bloque(f,t-.38,t+.38,y+10.9,y+11.35,.32,.52,m,calizaClara)
 }
 yield
 const puerta=(t,s,w,a,grande)=>{
  // Arquivolta con clave, hoja crema y doce vidrios.
  k.vano(f,t,a,w+.62,grande?2.3:2.35,s,calizaClara,null,'medio',m)
  k.vano(f,t,a,w+.3,grande?2.3:2.35,s+.03,calizaOscura,null,'medio',m)
  k.vano(f,t,a,w,grande?2.3:2.35,s+.06,crema,null,'medio')
  k.plano(f,[[t-.16,a+3.3],[t+.16,a+3.3],[t+.25,a+3.95],[t-.25,a+3.95]],s+.2,m,calizaClara)
  if(n<2){k.panel(f,t-w*.38,t+w*.38,a+.6,a+2.3,s+.08,'glass',vidrio);return}
  const q=w/4
  for(let i=0;i<4;i++){
   const u=t+(i-1.5)*q
   for(const [b,h] of [[.45,.72],[1.32,.86]])k.panel(f,u-q*.33,u+q*.33,a+b,a+b+h,s+.08,'glass',vidrio)
  }
  // Montante en cuartos de círculo.
  for(const g of [-1,1]){
   const R=w/2-.12,pts=[[t+g*.07,a+2.42]]
   for(let i=0;i<=5;i++){const r=i*PI/10;pts.push([t+g*max(.07,cos(r)*R),a+2.42+sin(r)*R])}
   k.plano(f,pts,s+.08,'glass',vidrio)
  }
  k.panel(f,t-.02,t+.02,a,a+2.3+w/2,s+.09,'solid','#8c8574')
 }
 for(const [i,t] of vanosColon.entries()){
  const centro=i>1&&i<5
  // La puerta más occidental arranca abajo, al nivel de la calle.
  if(i===0){
   const base=k.altura(...enColon(t,.6))+.1
   k.panel(f,t-1.15,t+1.15,base-.3,y+.05,.05,m,calizaOscura)
   k.panel(f,t-.92,t+.92,base,y+.05,.08,'solid',crema)
   if(n===2)for(let j=0;j<4;j++)k.panel(f,t+(j-1.5)*.46-.15,t+(j-1.5)*.46+.15,base+.35,y-.05,.1,'glass',vidrio)
  }
  puerta(t,centro?.33:.02,centro?2:1.84,y,centro)
 }
 yield
 const cuadricula=(t,a,w,h,s,cols,filas)=>{
  if(n<2){k.panel(f,t-.05,t+.05,a,a+h,s,'solid',blanco);return}
  for(let i=1;i<cols;i++){const u=t-w/2+i*w/cols,g=i===cols/2?.05:.02;k.panel(f,u-g,u+g,a,a+h,s,'solid',blanco)}
  for(let j=1;j<filas;j++)k.panel(f,t-w/2,t+w/2,a+j*h/filas-.018,a+j*h/filas+.018,s,'solid',blanco)
 }
 for(const [i,t] of vanosColon.entries()){
  if(i>1&&i<5){
   // Ventanal de medio punto con columnas exentas y clave labrada.
   const s=.34,w=2,a=y+5.5,h=2.85
   k.vano(f,t,a,w+1.25,h,s,calizaClara,null,'medio',m)
   k.vano(f,t,a,w+.62,h,s+.03,caliza,null,'medio',m)
   k.vano(f,t,a,w,h,s+.06,'#8f9ca4',null,'medio','glass')
   cuadricula(t,a,w,h,s+.08,6,6)
   k.panel(f,t-w/2,t+w/2,a+h-.06,a+h+.08,s+.085,'solid',blanco)
   if(n===2)for(let j=1;j<6;j++){
    const r=j*PI/6,u=[cos(r),sin(r)],e=.02
    k.plano(f,[[t-u[1]*e,a+h+u[0]*e],[t+u[1]*e,a+h-u[0]*e],[t+u[0]*.98+u[1]*e,a+h+u[1]*.98-u[0]*e],[t+u[0]*.98-u[1]*e,a+h+u[1]*.98+u[0]*e]],s+.08,'solid',blanco)
   }
   for(const g of [-1,1]){
    const q=k.en(f,t+g*1.24,s+.2)
    k.tubo(q[0],q[1],[[a-.02,.23],[a+.18,.23],[a+.24,.17],[a+h-.32,.145],[a+h-.24,.2],[a+h,.24]],n===2?9:6,m,'#bca28f')
    k.bloque(f,t+g*1.24-.32,t+g*1.24+.32,a+h,a+h+.24,s,s+.46,m,calizaClara)
   }
   k.bloque(f,t-.2,t+.2,a+h+.98,a+h+1.62,s,s+.24,m,'#bfa593')
  }else{
   // Ventana recta con frontón curvo sobre ménsulas.
   const w=1.36,a=y+5.9,h=2.75
   k.vano(f,t,a,w+.34,h,.02,calizaClara,calizaOscura,'recto',m)
   k.panel(f,t-w/2,t+w/2,a,a+h,.06,'glass','#6d7d86')
   cuadricula(t,a,w,h,.075,4,6)
   k.bloque(f,t-1.2,t+1.2,a+h+.32,a+h+.46,0,.34,m,calizaClara)
   for(const g of [-1,1])k.bloque(f,t+g*.93-.12,t+g*.93+.12,a+h-.1,a+h+.32,0,.24,m,calizaClara)
   const arco=[];for(let j=0;j<=8;j++){const q=-1+j/4;arco.push([t+q*1.2,a+h+.46+.42*(1-q*q)])}
   k.plano(f,[[t,a+h+.46],...arco],.2,m,caliza)
   if(n===2)for(let j=0;j<8;j++){
    const [u,b]=arco[j],[v,c]=arco[j+1],[p,q,r,o]=[k.en(f,u,0),k.en(f,v,0),k.en(f,v,.36),k.en(f,u,.36)],ref=[...k.en(f,t,.2)]
    k.poli(m,calizaClara,[[p[0],b+.1,p[1]],[q[0],c+.1,q[1]],[r[0],c+.1,r[1]],[o[0],b+.1,o[1]]],[ref[0],y,ref[1]])
    k.plano(f,[[u,b-.04],[v,c-.04],[v,c+.1],[u,b+.1]],.36,m,calizaClara)
   }
  }
  // Ático: ventanas apaisadas con rejilla.
  const s=i>1&&i<5?.33:.01,w=i>1&&i<5?2:1.3
  k.vano(f,t,y+12.95,w,.95,s,'#51504c',calizaOscura,'recto','glass')
  if(n===2){
   for(let j=1;j<6;j++)k.panel(f,t-w/2+j*w/6-.02,t-w/2+j*w/6+.02,y+12.95,y+13.9,s+.05,'solid',blanco)
   k.panel(f,t-w/2,t+w/2,y+13.4,y+13.45,s+.05,'solid',blanco)
  }
  yield
 }
 if(n===2)for(let u=.4;u<ANCHO;u+=.62)if(abs(u-c0)>.4&&abs(u-c1)>.4){
  const s=u>c0&&u<c1?.32:0
  k.bloque(f,u-.12,u+.12,y+11.5,y+11.75,s+.2,s+.42,m,calizaClara)
 }
 yield
 // Crujía angosta del oriente, pañetada, con tres vanos pequeños.
 const ta=37.5
 k.panel(f,ANCHO,39.4,y-1,y+4.8,.02,m,'#b09178')
 k.vano(f,ta,y+.1,1,2.1,.05,'#b9b7a4',calizaClara)
 k.vano(f,ta,y+6,.95,1.6,.05,vidrio,calizaClara,'medio','glass')
 k.vano(f,ta,y+10.2,.95,1.2,.05,vidrio,calizaClara,'medio','glass')
 // Astas en la cubierta, con sus dos tornapuntas.
 for(const g of [-1,1]){
  const p=k.en(f,UC+g*1.62*S,.2),q=k.en(f,UC+g*1.62*S,.9),r=k.en(f,UC+g*2.1*S,-1.4)
  k.barra([p[0],y+13.6,p[1]],[q[0],y+20,q[1]],.05,blanco)
  k.barra([q[0],y+19,q[1]],[r[0],y+15.4,r[1]],.03,blanco)
 }
 yield* marquesina(k,f,y)
 yield* atrioColon(k,F,f,y)
}

// Marquesina de hierro y vidrio: greca, crestería, mascarones dorados, ménsulas y tirantes.
function* marquesina(k,f,y){
 const n=k.n,a=UC-1.42*S,b=UC+1.42*S,s0=.32,s1=2.2,yb=y+3.92,yt=y+4.42
 const pt=(t,s,h)=>{const q=k.en(f,t,s);return [q[0],h,q[1]]}
 // Contorno: laterales abombados y frente recto.
 const contorno=[[a,s0],[a-.42,.75],[a-.42,1.3],[a+.05,1.72],[a+.35,s1],[b-.35,s1],[b-.05,1.72],[b+.42,1.3],[b+.42,.75],[b,s0]]
 k.losa(contorno.map(([t,s])=>k.en(f,t,s)),yb+.3,'glass','#59676b')
 k.losa(contorno.map(([t,s])=>k.en(f,t,s)),yb+.27,'glass','#4c5a5e',false)
 for(let i=1;i<contorno.length;i++){
  const [t0,u0]=contorno[i-1],[t1,u1]=contorno[i],L=Math.hypot(t1-t0,u1-u0)
  const en=(q)=>[t0+(t1-t0)*q/L,u0+(u1-u0)*q/L],p=k.en(f,t0,u0),q=k.en(f,t1,u1)
  const dx=(q[0]-p[0])/L,dz=(q[1]-p[1])/L,c=k.en(f,UC,0)
  let nx=-dz,nz=dx;if((p[0]-c[0])*nx+(p[1]-c[1])*nz<0){nx=-nx;nz=-nz}
  const g=fachada(p,[dx,dz],[nx,nz])
  if(n<2){k.panel(g,0,L,yb,yt+.2,.02,'solid',hierro);k.panel(fachada(q,[-dx,-dz],[-nx,-nz]),0,L,yb,yt+.2,.02,'solid',hierro);continue}
  k.bloque(g,0,L,yb,yb+.09,-.05,.05,'solid',hierro)
  k.bloque(g,0,L,yt-.02,yt+.05,-.06,.07,'solid',hierro)
  // Greca calada: cada módulo es un meandro de cinco trazos.
  const m=max(1,round(L/.44)),w=L/m,e=.028,h0=yb+.1,h1=yt-.03,hm=(h0+h1)/2
  for(let j=0;j<m;j++){
   const o=j*w,tr=(u0,u1,v0,v1)=>k.panel(g,o+u0*w,o+u1*w,v0,v1,.03,'solid',hierro)
   tr(.04,.04+e/w*1.6,h0,h1);tr(.04,.8,h1-e*1.6,h1);tr(.8-e/w*1.6,.8,hm-.1,h1);tr(.36,.8,hm-.1,hm-.1+e*1.6);tr(.8,1.04,h0,h0+e*1.6)
   // Crestería: palmeta por módulo.
   k.plano(g,[[o+w*.5-.05,yt+.05],[o+w*.5+.05,yt+.05],[o+w*.5+.09,yt+.17],[o+w*.5,yt+.3],[o+w*.5-.09,yt+.17]],0,'solid',hierro)
   if(j%2)k.panel(g,o-.012,o+.012,yt+.05,yt+.22,0,'solid',hierro)
  }
  k.panel(g,0,L,yt+.12,yt+.145,.004,'solid',hierro)
  if(L>5)for(let j=0;j<6;j++)k.disco(g,(j+.5)*L/6,hm,.13,.07,'solid','#8a6a2c',8)
  yield
 }
 const r=(p,q,g=.035)=>k.barra(p,q,g,hierro)
 // Viguetas bajo el vidrio y ménsulas de voluta.
 const mens=[a+.1,UC-S*.62,UC-S*.38,UC+S*.38,UC+S*.62,b-.1]
 for(const t of mens){
  r(pt(t,s0+.02,yb+.18),pt(t,s1,yb+.18),.04)
  if(n<2)continue
  let ant=null
  for(let i=0;i<=6;i++){const g=i*PI/12,p=pt(t,s0+.06+1.35*(1-cos(g)),yb-1.25+1.3*sin(g));if(ant)r(ant,p,.03);ant=p}
  r(pt(t,s0+.05,yb-1.35),pt(t,s0+.05,yb+.1),.04)
  ant=null
  for(let i=0;i<=8;i++){const g=i*PI/4.4,R=.3-.024*i,p=pt(t,s0+.45+cos(g)*R,yb-.32+sin(g)*R);if(ant)r(ant,p,.022);ant=p}
  yield
 }
 for(const t of [a+.7,UC-S*.5,UC+S*.5,b-.7])r(pt(t,s0,y+6.1),pt(t,s1-.1,yt),.022)
 for(const [t,s] of [[a+.35,s1],[b-.35,s1],[a-.42,1.02],[b+.42,1.02]]){
  const q=k.en(f,t,s);k.tubo(q[0],q[1],[[yt,.06],[yt+.2,.05],[yt+.28,.12],[yt+.42,.1],[yt+.62,.01]],6,'solid',hierro)
 }
 // Faroles de globo a los lados.
 for(const g of [-1,1]){
  const t=UC+g*1.62*S
  k.barra(pt(t,.46,y+7.2),pt(t,1.25,y+7.5),.035,hierro)
  if(n===2)for(let i=0;i<5;i++){const u=i*PI/5,v=(i+1)*PI/5;r(pt(t,.6+.3*(1-cos(u)),y+7.45+.3*sin(u)),pt(t,.6+.3*(1-cos(v)),y+7.45+.3*sin(v)),.02)}
  const q=k.en(f,t,1.25)
  k.tubo(q[0],q[1],[[y+7.32,.05],[y+7.26,.16],[y+7.1,.17]],6,'solid',hierro)
  k.tubo(q[0],q[1],[[y+7.1,.1],[y+7,.19],[y+6.84,.21],[y+6.68,.14],[y+6.6,.01]],8,'warm','#fff4dc')
 }
 yield
}

function* atrioColon(k,F,f,y){
 const {u0,u1,s,paso,alto,n}=atrio,yb=k.cota([enColon(u0-3,5),enColon(u1,0)])-.4
 // Peldaños: cajas anidadas que la calle va tapando hacia el oriente.
 for(let i=0;i<(k.n?n:2);i++){
  const d=i*paso
  k.caja(F,(u0-d+u1)/2,-(s+d)/2,u1-u0+d,s+d,yb,y-i*alto,'concretoFoto',i%2?'#aaa296':'#b3aba0')
 }
 yield
 // Cartelera de madera con el afiche iluminado.
 const t=UC+1.98*S
 k.bloque(f,t-.62,t+.62,y,y+2.55,.95,1.25,'solid','#5c2a1e')
 k.panel(f,t-.43,t+.43,y+.42,y+2.3,1.265,'solid','#f0eee6')
 if(k.n<2)return
 k.panel(f,t-.43,t+.43,y+2.3,y+2.34,1.27,'warm','#ffe9bd')
 k.plano(f,[[t-.33,y+1.86],[t+.3,y+1.74],[t+.36,y+2.08],[t-.28,y+2.2]],1.275,'solid','#4a3d9a')
 k.plano(f,[[t-.22,y+1.97],[t+.2,y+1.86],[t+.22,y+1.95],[t-.2,y+2.06]],1.28,'solid','#f2c63c')
 for(const [a,w,c] of [[1.55,.34,'#4a3d9a'],[1.4,.26,'#c74a4a'],[1.25,.3,'#6a6a72'],[1.12,.22,'#6a6a72'],[.99,.28,'#6a6a72']])k.panel(f,t-w,t+w,y+a,y+a+.05,1.275,'solid',c)
 k.plano(f,[[t-.43,y+.42],[t+.43,y+.42],[t+.43,y+.62],[t-.43,y+.78]],1.275,'solid','#f2c63c')
}

// Vecino occidental: hotel de tres pisos, crema abajo y terracota arriba, y la
// casa baja de balcones verdes que sigue hacia la Carrera 6.
function* hotel(k){
 const n=k.n,O=[1915,9034.05],D=[-.9960,-.0894],N=[-.0894,.9960]
 const f=fachada(O,D,N),F=marco(O,D,[-N[0],-N[1]]),H=13.8,W=41.2
 const crema2='#e6d8ac',terracota='#c8663f',verde='#22392f',claro='#ece4d2'
 const y=k.altura(...k.en(f,7,1))+.05,yb=k.cota([k.en(f,0,0),k.en(f,W,0),k.en(f,20,-20)])-.5
 const caja=(u0,u1,v0,v1,a,h,m,c,mt,ct)=>k.caja(F,(u0+u1)/2,(v0+v1)/2,u1-u0,v1-v0,a,h,m,c,mt??m,ct??c)
 caja(0,H,0,14,yb,y+12.2,'solid',crema2,'cement','#9d8f80')
 caja(4,H,1.6,8,y+12.2,y+14.6,'solid','#d9d0bb','cement','#8f867a')
 k.panel(f,3.7,H,y+4.7,y+12.2,.03,'solid',terracota)
 k.bloque(f,0,H,y+4.3,y+4.7,0,.16,'solid',claro)
 k.bloque(f,0,H,y+11.9,y+12.3,0,.38,'solid',claro)
 const casa=k.altura(...k.en(f,28,1))
 caja(H,W,0,8,yb,casa+6.3,'solid',terracota,null)
 k.aguas(F,(H+W)/2,4,W-H,8,casa+6.3,2.1,true,'#8f5440',terracota,.6)
 caja(H+.3,24,8,20,yb,y+6,'solid','#d9cdb8','clay','#a3644c')
 yield
 if(!n)return
 if(n===2)for(let j=0;j<8;j++)k.panel(f,0,H,y+.45+j*.54,y+.475+j*.54,.012,'solid','#bfb086')
 k.panel(f,0,H,k.cota([k.en(f,0,.5),k.en(f,H,.5)])-.2,y+.45,.05,'solid','#d3c69c')
 // Puerta de servicio con recuadro terracota y farol encima.
 k.vano(f,1.9,y,1.7,2.9,.06,verde,claro)
 k.panel(f,.9,2.9,y+5.3,y+11.2,.05,'solid',claro);k.panel(f,1.15,2.65,y+5.55,y+10.95,.07,'solid',terracota)
 const fa=k.en(f,1.9,.42);k.tubo(fa[0],fa[1],[[y+7.6,.1],[y+8.2,.2],[y+8.35,.05]],4,'warm','#ffe2a6');k.barra([k.en(f,1.9,0)[0],y+8.7,k.en(f,1.9,0)[1]],[fa[0],y+8.4,fa[1]],.03,hierro)
 // Planta baja: ventanal de arco, portal y dos ventanas pequeñas.
 k.vano(f,5.5,y+1.1,1.9,1.5,.06,verde,claro,'medio');k.vano(f,5.5,y+1.2,1.6,1.4,.1,vidrio,null,'medio','glass')
 k.vano(f,8.9,y,1.3,2.3,.06,'#3a2c22',claro,'medio')
 for(const t of [11.4,12.7]){k.vano(f,t,y+1.2,.8,1.2,.06,verde,claro,'medio');k.vano(f,t,y+1.25,.6,1.1,.1,vidrio,null,'medio','glass')}
 k.losa([[7.8,0],[10,0],[10,1.05],[7.8,1.05]].map(([t,s])=>k.en(f,t,s)),y+3.55,'solid',hierro)
 for(let i=0;i<11&&n===2;i++)k.panel(f,7.85+i*.21,7.9+i*.21,y+3.55,y+3.85,1.04,'solid',hierro)
 // Lira pintada junto al portal.
 if(n===2){
  k.disco(f,7.3,y+1.75,.42,.062,'solid','#c9b98a',14)
  for(const g of [-1,1])k.plano(f,[[7.3+g*.06,y+1.5],[7.3+g*.2,y+1.62],[7.3+g*.13,y+2],[7.3+g*.19,y+1.62]],.07,'solid','#4e4632')
  k.panel(f,7.15,7.45,y+1.9,y+1.94,.07,'solid','#4e4632')
 }
 yield
 const baranda=(t,w,a,s)=>{
  k.bloque(f,t-w/2,t+w/2,a-.14,a,0,s,'solid',claro)
  for(let i=0;i<=w/.16&&n===2;i++)k.panel(f,t-w/2+i*.16-.012,t-w/2+i*.16+.012,a,a+.9,s-.05,'solid',hierro)
  k.panel(f,t-w/2,t+w/2,a+.86,a+.92,s-.045,'solid',hierro)
 }
 const hoja=(t,a,w,h,tipo)=>{
  k.vano(f,t,a,w,h,.06,verde,claro,tipo);k.vano(f,t,a+.08,w-.2,h-.12,.1,vidrio,null,tipo,'glass')
  k.panel(f,t-.03,t+.03,a,a+h,.115,'solid',verde)
 }
 hoja(5.5,y+5.4,1.45,2.5,'recto');baranda(5.5,1.7,y+5.35,.35);hoja(5.5,y+9.2,2,1.1,'medio')
 hoja(8.9,y+5.4,1.2,2.5,'recto');baranda(8.9,2.7,y+5.3,1.1);hoja(8.9,y+8.9,1.1,1.5,'medio');baranda(8.9,2.7,y+8.7,1.1)
 for(const t of [7.75,10.05]){const q=k.en(f,t,.95);k.tubo(q[0],q[1],[[y+5.3,.13],[y+8.56,.1]],7,'solid',claro)}
 hoja(12,y+5.4,1.1,2.4,'recto');baranda(12,1.3,y+5.35,.35)
 for(const t of [11.2,12,12.8])hoja(t,y+9.4,.55,.9,'medio')
 yield
 // Casa baja: puertas al andén y balcones verdes en el segundo piso.
 for(let t=H+2.2,i=0;t<W-1;t+=3.55,i++){
  const b=k.altura(...k.en(f,t,.6))
  k.panel(f,t-1.75,t+1.78,b-.3,b+.9,.04,'solid','#74402f')
  k.vano(f,t,i%2?b+.9:b+.05,i%2?1.1:1.3,i%2?1.6:2.45,.06,verde,claro)
  const a=casa+3.15
  k.vano(f,t,a,1.15,2.2,.06,'#31483c',null);k.panel(f,t-.42,t+.42,a+.5,a+2.05,.09,'glass',vidrio)
  k.bloque(f,t-1.1,t+1.1,a-.18,a,0,.7,'solid',verde)
  if(i%3===0)k.bloque(f,t-1.1,t+1.1,a,a+2.5,0,.68,'solid',verde)
  if(i%3===0){for(let j=0;j<4;j++)k.panel(f,t-.98+j*.5,t-.56+j*.5,a+1.05,a+2.2,.69,'glass',vidrio)}
  else{
   k.panel(f,t-1.1,t+1.1,a+.86,a+.94,.69,'solid',verde)
   if(n===2)for(let j=0;j<=12;j++)k.panel(f,t-1.08+j*.18-.02,t-1.08+j*.18+.02,a,a+.86,.68,'solid',verde)
  }
  if(i%3===2)yield
 }
 if(n===2)for(let t=H+.4;t<W;t+=.72)k.bloque(f,t-.05,t+.05,casa+6.12,casa+6.24,0,.58,'solid','#4a3427')
}

// Esquina de la Carrera 5: casona crema de zócalo rojizo, balcones de madera oscura.
function* casaEsquina(k,d){
 const n=k.n,ring=d[1].find(p=>p[0]===2220856832)?.[3]
 if(!ring)return
 const vecinos=d[1].filter(p=>p[0]!==2220856832&&p[0]>2220856830&&p[0]<2220856840).map(p=>p[3])
 yield* alas(k,ring,{prof:7,alto:7.2,pisos:2,pared:'#e4c8a4',zoc:'#a4503a',vecinos,estilo:'colonial',baranda:'#3a2a20',ventana:3.9,asoma:false})
 if(!n)return
 const A=[1954.4,9037.5],B=[1979.4,9041.2],L=Math.hypot(25,3.7),D=[25/L,3.7/L],f=fachada(A,D,[-D[1],D[0]])
 const y=(k.altura(...A)+k.altura(...B))/2,a=y+3.75,c='#3a2a20'
 // Mirador cerrado al lado del teatro, como en la foto.
 k.bloque(f,.9,3.7,a,a+2.75,0,.95,'solid',c)
 for(let i=0;i<4;i++)k.panel(f,1.02+i*.68,1.58+i*.68,a+1.15,a+2.4,.965,'glass',vidrio)
 if(n===2)for(let i=0;i<4;i++)k.panel(f,1.02+i*.68,1.58+i*.68,a+.2,a+.95,.96,'solid','#4d392c')
 yield
}

// Centro Nacional de las Artes, ampliación del Colón hacia la Calle 11: caja
// blanca en voladizo sobre pilas de vidrio y casa blanca restaurada al oriente.
const cajaCNA=[[1882.4,8930.1],[1896.6,8927.9],[1896.8,8925.3],[1917.6,8927],[1917.4,8946],[1881.6,8948]]
const cuerpoCNA=[[1881.6,8948],[1917.4,8946],[1917.3,8976],[1916.6,8991.6],[1892.7,8993.2],[1894.2,8959],[1881.1,8957.5]]
const casaCNA=[[1919.5,8927.1],[1944.3,8929.1],[1941.7,8976],[1917.3,8975.6]]
const fondoCNA=[[1917.3,8976],[1964,8977.2],[1963.1,8987],[1951.9,8985.4],[1916.8,8984.2]]
function lado(k,a,b,ref){
 const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L];let nx=-d[1],nz=d[0]
 if((ref[0]-a[0])*nx+(ref[1]-a[1])*nz>0){nx=-nx;nz=-nz}
 return Object.assign(fachada(a,d,[nx,nz]),{L})
}
const medio=p=>[p.reduce((s,q)=>s+q[0],0)/p.length,p.reduce((s,q)=>s+q[1],0)/p.length]
function volumen(k,p,y0,y1,m,c,mt,ct,saltar=[]){
 const ref=medio(p)
 for(let i=0;i<p.length;i++)if(!saltar.includes(i)){const g=lado(k,p[i],p[(i+1)%p.length],ref);k.panel(g,0,g.L,y0,y1,0,m,c)}
 if(mt)k.losa(p,y1,mt,ct)
}
function* cna(k){
 const n=k.n,panel='#dcd8cd',y=k.altura(1900,8925),yb=k.cota([[1882,8958],[1893,8992],[1897,8926]])-.6
 volumen(k,cajaCNA,y+4.3,y+11.6,'solid',panel,'cement','#b9b5aa')
 k.losa(cajaCNA,y+4.3,'solid','#cdbfa2',false)
 volumen(k,cuerpoCNA,yb,y+13.4,'solid','#d5d1c6','cement','#a9a69d')
 volumen(k,fondoCNA,yb,y+12.2,'solid','#cfcabd','cement','#a39f95')
 const yc=k.altura(1932,8928),cb=k.cota(casaCNA)-.6
 volumen(k,casaCNA,cb,yc+9.2,'solid','#ecebe6','cement','#b7b3aa')
 yield
 if(!n)return
 const ref=medio(cajaCNA),[g0,,g1]=[0,1,2].map(i=>lado(k,cajaCNA[i],cajaCNA[i+1],ref))
 // Caja oriental: juntas de panel. Caja occidental: ventanas salpicadas.
 for(let i=1;i<9;i++)k.panel(g1,i*g1.L/9-.03,i*g1.L/9+.03,y+4.35,y+11.55,.02,'solid','#a29e94')
 for(let i=1;i<4;i++)k.panel(g0,i*g0.L/4-.02,i*g0.L/4+.02,y+4.35,y+11.55,.02,'solid','#b5b1a6')
 k.panel(g0,0,g0.L,y+6.1,y+6.14,.02,'solid','#b5b1a6')
 for(const [u,h,w,a] of [[.9,5.2,.9,.5],[1.9,8.9,.5,.4],[2.4,6.9,1.2,.7],[3.9,8.6,.4,.4],[4.3,9.6,1.5,.8],[5,7.4,.45,.45],[6.2,7.9,.5,1.5],[7.2,8.3,1.5,.9],[7.3,7,.4,.4],[8.4,9.9,.4,.35],[9.2,7.6,1.4,.8],[10.2,9.2,1.3,.8],[11.2,7.9,.45,.45],[12.1,9.2,1.4,.8],[12.6,10.5,1.2,.6]])k.panel(g0,u,u+w,y+h-.4,y+h-.4+a,.03,'glass','#4b5a63')
 k.panel(lado(k,cajaCNA[1],cajaCNA[2],ref),.3,2.3,y+5,y+11,.03,'glass','#52626a')
 yield
 // Bajo la caja: vestíbulo retraído y dos pilas revestidas en vidrio.
 const atras=[[1882.2,8934.5],[1917.5,8931.6]],h=lado(k,atras[0],atras[1],[1900,8950])
 k.panel(h,0,h.L,yb,y+4.3,0,'glass','#47555c')
 for(let i=0;i<=12;i++)k.panel(h,i*h.L/12-.04,i*h.L/12+.04,yb,y+4.3,.03,'solid','#8b9196')
 k.panel(h,h.L*.42,h.L*.52,yb,y+2.6,.05,'glass','#2b3439')
 for(const [x,z] of [[1901.5,8928.6],[1912.5,8929.4]])k.prisma([[x-1.1,z-1.4],[x+1.1,z-1.2],[x+1.1,z+2.4],[x-1.1,z+2.2]],yb,y+4.3,'solid','#b7c4be',null)
 const plaza=[[1883,8931],[1917.6,8927.4],[1917.5,8931.6],[1882.2,8934.5]]
 k.losa(plaza,k.altura(1900,8930)+.12,'paving','#a7a198')
 // Casa blanca: cornisa ancha, ventanas de guillotina y portón.
 const c=lado(k,casaCNA[0],casaCNA[1],medio(casaCNA))
 k.bloque(c,-.4,c.L+.3,yc+8.7,yc+9.25,0,.95,'solid','#f0efea')
 for(let i=0;i<6;i++){
  const t=(i+.5)*c.L/6,p=k.altura(...k.en(c,t,.6))
  k.vano(c,t,yc+5,1.3,2.3,.04,'#6b777c','#f7f6f2','recto','glass')
  k.panel(c,t-.03,t+.03,yc+5,yc+7.3,.08,'solid','#f7f6f2');for(const q of [.77,1.53])k.panel(c,t-.65,t+.65,yc+5+q-.02,yc+5+q+.02,.08,'solid','#f7f6f2')
  if(i===2||i===4)k.vano(c,t,p,1.9,2.7,.04,'#dcdad3','#c9c6bd')
  else k.vano(c,t,p+1.1,1.3,1.8,.04,'#6b777c','#f7f6f2','recto','glass')
 }
 k.bloque(c,.6,3.2,yc+4.6,yc+7.6,0,.8,'solid','#f0efea');for(let i=0;i<4;i++)k.panel(c,.75+i*.6,1.2+i*.6,yc+5.4,yc+7.2,.81,'glass',vidrio)
 yield
}

// ---------------------------------------------------------------- La Media Torta
// Abanico de gradas sobre la ladera. El relieve de 2025 trae medida la gradería:
// sus curvas de nivel son arcos alrededor de `cT`, y las filas salen de ahí.
// Coordenadas propias (e,s): metros al oriente y al sur del centro de los arcos.
const cT=[2588,8233.7]
const deT=(e,s)=>[cT[0]+.889*e+.4579*s,cT[1]-.4579*e+.889*s]
const aT=(x,z)=>{const u=x-cT[0],v=z-cT[1];return [.889*u-.4579*v,.4579*u+.889*v]}
const polar=(r,g)=>deT(r*sin(g),r*cos(g))
const graderia=[[-13.3,15.2],[-26,32.8],[-.6,60.2],[14.1,63.1],[28.7,55.3],[44.3,38.1],[11.1,18.2]]
const dentroDe=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[u,v]=p[j];if((b>z)!==(v>z)&&x<(u-a)*(z-b)/(v-b)+a)c=!c}return c}
const R0=20.5,HUELLA=1.15,FILAS=36,GR=PI/180
const pasillos=[-6.6*GR,26.6*GR]
let filas=null
const dentroFila=(r,g0,g1,h)=>{const c=polar(r+2,(g0+g1)/2);return [c[0],h,c[1]]}
function armarFilas(altura){
 if(filas)return filas
 const l=[];let previo=-1e9
 for(let i=0;i<FILAS;i++){
  const r=R0+i*HUELLA,m=r+HUELLA/2;let a=null,b=null
  for(let g=-60;g<=62;g+=.5)if(dentroDe(graderia,m*sin(g*GR),m*cos(g*GR))){a??=g;b=g}
  if(a==null||b-a<4)break
  let h=-1e9
  // El borde occidental cae hacia el bosque: no cuenta para la cota de la fila.
  for(let g=max(a,-30);g<=b;g+=2)h=max(h,altura(...polar(r+HUELLA,g*GR)))
  h=max(h+.2,previo+.24);previo=h
  l.push({r,a:a*GR,b:b*GR,h})
 }
 return filas=l
}
// Escenario: el frente mira al centro de la gradería, 9,6 grados al oriente del sur.
const eje=9.6*GR,dirT=(e,s)=>[.889*e+.4579*s,-.4579*e+.889*s]
const ET={o:deT(-.4,7.6),ax:dirT(cos(eje),-sin(eje)),ay:dirT(-sin(eje),-cos(eje))}
const plantaTarima=[[-9.4,-6.6],[-7.6,-8.2],[7.6,-8.2],[9.4,-6.6],[10.9,-1],[10.9,8.6],[-10.9,8.6],[-10.9,-1]]
const techoTarima=[[-11.2,-1.2],[-5.9,-9.8],[5.9,-9.8],[11.2,-1.2],[10.6,7.6],[4,10],[-4,10],[-10.6,7.6]]
const cabina={r:45,g:12.1*GR,w:8.8,d:7.6}
const marcoPolar=(r,g)=>marco(polar(r,g),dirT(cos(g),-sin(g)),dirT(sin(g),cos(g)))
const mirador=[2636.6,8318.4]
// Muro bajo de ladrillo por el borde del andén de la Avenida Carrera 5 Este.
const bordeT=[[2641.4,8311.5],[2643.6,8303.2],[2658.5,8246.6],[2663.7,8234.4],[2676.5,8209.8]]
const muroOriente=[[28.7,55.8],[37,48.6],[45.2,38.2]].map(p=>deT(...p))
const murosBajos=[[[11.4,16.8],[45,37.4]],[[-13.8,15],[-26.7,32.8]]].map(l=>l.map(p=>deT(...p)))
const arbolesT=[[26,18,8,1],[33,24,9,2],[39,30,7,1],[52,40,10,2],[49,50,9,1],[43,56,11,2],[37,63,10,1],[34,72,8,2],[-33,13,11,2],[-27,-6,10,1],[-35,3,12,2],[-34,40,9,1],[-40,30,12,2],[21,6,7,1]]

function* mediaTorta(k,d){
 const n=k.n,L='ladrilloFoto',ladrillo='#a95c40',losa='#9b978d',piso='#75726b',l=armarFilas(k.altura)
 const pared=(a,b,alto,g=.3,tapa='#b9b3a5')=>{
  const D=Math.hypot(b[0]-a[0],b[1]-a[1]),t=max(1,ceil(D/(n===2?4:9)))
  for(let i=0;i<t;i++){
   const p=[a[0]+(b[0]-a[0])*i/t,a[1]+(b[1]-a[1])*i/t],q=[a[0]+(b[0]-a[0])*(i+1)/t,a[1]+(b[1]-a[1])*(i+1)/t]
   const u=[(q[0]-p[0])/D*t,(q[1]-p[1])/D*t],F=marco(p,u,[-u[1],u[0]]),y=max(k.altura(...p),k.altura(...q)),w=D/t
   k.caja(F,w/2,0,w,g,k.cota([p,q])-.4,y+alto,L,ladrillo,'concretoFoto',tapa)
  }
 }
 if(!n){
  // De lejos basta el abanico inclinado en seis franjas.
  for(let i=0;i+6<=l.length;i+=6){
   const p=l[i],q=l[min(l.length-1,i+6)],c=i%12?'#7d7a71':'#87837a'
   for(let j=0;j<4;j++){
    const g0=p.a+(p.b-p.a)*j/4,g1=p.a+(p.b-p.a)*(j+1)/4,v=[polar(p.r,g0),polar(p.r,g1),polar(q.r,g1),polar(q.r,g0)]
    k.poli('concretoFoto',c,v.map(([x,z],m)=>[x,m<2?p.h:q.h,z]),[v[0][0],p.h-9,v[0][1]])
   }
  }
 }
 for(const [i,f] of (n?l:[]).entries()){
  const {r,a,b,h}=f,bajo=i?l[i-1].h:h-.42,s=ceil((b-a)/((n===2?5:11)*GR))
  for(let j=0;j<s;j++){
   const g0=a+(b-a)*j/s,g1=a+(b-a)*(j+1)/s,A=polar(r,g0),B=polar(r,g1),C=polar(r+.5,g1),D=polar(r+.5,g0),E=polar(r+HUELLA+.12,g1),G=polar(r+HUELLA+.12,g0)
   // Contrahuella de ladrillo, losa clara que hace de asiento y huella oscura detrás.
   k.poli(L,ladrillo,[[A[0],bajo-.12,A[1]],[B[0],bajo-.12,B[1]],[B[0],h-.09,B[1]],[A[0],h-.09,A[1]]],dentroFila(r,g0,g1,h))
   if(n===2){
    const v=polar(r-.05,g0),w=polar(r-.05,g1)
    k.poli('concretoFoto','#8d897f',[[v[0],h-.1,v[1]],[w[0],h-.1,w[1]],[w[0],h,w[1]],[v[0],h,v[1]]],dentroFila(r,g0,g1,h))
    k.poli('concretoFoto',(i*7+j*3)%5?losa:'#8f8b81',[[v[0],h,v[1]],[w[0],h,w[1]],[C[0],h,C[1]],[D[0],h,D[1]]],[A[0],h-2,A[1]])
    k.poli('concretoFoto',piso,[[D[0],h-.07,D[1]],[C[0],h-.07,C[1]],[E[0],h-.07,E[1]],[G[0],h-.07,G[1]]],[A[0],h-2,A[1]])
   }else k.poli('concretoFoto','#89857b',[[A[0],h,A[1]],[B[0],h,B[1]],[E[0],h,E[1]],[G[0],h,G[1]]],[A[0],h-2,A[1]])
  }
  // Remate lateral de ladrillo hasta el terreno.
  for(const [g,o] of [[a,-1],[b,1]]){
   const A=polar(r,g),B=polar(r+HUELLA,g),c=polar(r,g-o*.1),y=min(k.altura(...A),k.altura(...B))-.3
   k.poli(L,ladrillo,[[A[0],y,A[1]],[B[0],y,B[1]],[B[0],h+.02,B[1]],[A[0],h+.02,A[1]]],[c[0],h,c[1]])
  }
  // Pasillos radiales: peldaño intermedio de ladrillo.
  if(n===2)for(const g of pasillos)if(g>a&&g<b){
   const F=marcoPolar(r,g);k.caja(F,0,.4,1.3,.94,bajo,h+.015,L,'#b3664a')
   if(i)k.caja(F,0,-.24,1.3,.36,bajo-.1,(bajo+h)/2+.01,L,'#b3664a')
  }
  if(i%5===4)yield
 }
 // Explanada entre la tarima y la primera fila.
 if(n)for(let j=0;j<10;j++){
  const g0=(-37+j*7.6)*GR,g1=g0+7.6*GR
  for(const [r0,r1] of [[15.5,18],[18,20.6]]){
   const v=[polar(r0,g0),polar(r0,g1),polar(r1,g1),polar(r1,g0)]
   k.poli('concretoFoto','#827f77',v.map(([x,z])=>[x,k.altura(x,z)+.07,z]),[v[0][0],k.altura(...v[0])-5,v[0][1]])
  }
 }
 yield* tarima(k,L,ladrillo)
 // Cabina de sonido en medio de las gradas, de ladrillo y con placa de concreto.
 {
  const F=marcoPolar(cabina.r,cabina.g),q=l[floor((cabina.r-R0)/HUELLA)],f=fachada(P(F,-cabina.w/2,-cabina.d/2),F.ax,[-F.ay[0],-F.ay[1]])
  const y=q.h+1.5,b0=l[floor((cabina.r-cabina.d/2-R0)/HUELLA)-1].h-.4
  k.caja(F,0,0,cabina.w,cabina.d,b0,y,L,'#a5573f','concretoFoto','#c0baa9')
  if(n){
   for(const v of [-1,1])k.caja(F,0,v*(cabina.d/2-.12),cabina.w,.24,y,y+.16,'concretoFoto','#a8a294')
   for(const u of [-1,1])k.caja(F,u*(cabina.w/2-.12),0,.24,cabina.d-.48,y,y+.16,'concretoFoto','#a8a294')
   k.panel(f,.7,cabina.w-.7,y-1.45,y-.45,.04,'glass','#2f3a3e')
   k.panel(f,0,cabina.w,b0,b0+.9,.03,'solid','#a2554a')
  }
 }
 yield
 yield* accesosT(k,pared,L,ladrillo,d)
}

function* tarima(k,L,ladrillo){
 const n=k.n,F=ET,p=q=>q.map(([u,v])=>P(F,u,v)),frente=k.altura(...P(F,0,-11)),y=frente+1.2
 const yb=k.cota([P(F,-11,9),P(F,11,9),P(F,-11,-1),P(F,11,-1)])-.7,techo=y+8.6
 const cara=(a,b,y0,y1,m,c)=>{const A=P(F,...a),B=P(F,...b),r=P(F,0,0);k.muro(A,B,y0,y1,r,m,c)}
 // Base de ladrillo que baja con la ladera y piso negro de tablas.
 volumen(k,p(plantaTarima),yb,y-.12,L,ladrillo)
 volumen(k,p(plantaTarima),y-.12,y,'solid','#3a3734','solid','#2c2a29')
 // Costados y fondo: ladrillo por fuera, cámara negra por dentro.
 for(const u of [-1,1]){
  k.caja(F,u*10.55,3.7,.7,9.8,y,techo,L,ladrillo)
  if(n)k.panel(fachada(P(F,u*10.18,-1.2),F.ay,[-u*F.ax[0],-u*F.ax[1]]),0,9.8,y,techo,0,'solid','#1c1b1b')
 }
 k.caja(F,0,8.35,20.4,.5,y,techo,L,ladrillo)
 k.panel(fachada(P(F,-10.2,8.05),F.ax,[-F.ay[0],-F.ay[1]]),0,20.4,y,techo,0,'solid','#191818')
 // Torres gemelas de ladrillo, 20 m sobre la tarima, y cercha entre las dos.
 for(const u of [-1,1])k.caja(F,u*10.2,-.6,2.7,1.7,yb,y+20,L,'#b0623f',L,'#8d5038')
 yield
 // Cubierta plegada: faldón metálico claro inclinado y techo oscuro.
 const c=P(F,0,0),bajo=techoTarima,alto=techoTarima.map(([u,v])=>[u*.93,v*.93]),yt=techo+1.9
 for(let i=0;i<8;i++){
  const a=P(F,...bajo[i]),b=P(F,...bajo[(i+1)%8]),e=P(F,...alto[(i+1)%8]),g=P(F,...alto[i])
  k.poli('solid',i<3?'#b9bbba':'#9fa1a1',[[a[0],techo-.5,a[1]],[b[0],techo-.5,b[1]],[e[0],yt,e[1]],[g[0],yt,g[1]]],[c[0],techo-3,c[1]])
  k.poli('concretoFoto','#54565a',[[g[0],yt,g[1]],[e[0],yt,e[1]],[c[0],yt+1.3,c[1]]],[c[0],yt-9,c[1]])
 }
 k.losa(p(bajo),techo-.5,'solid','#242323',false)
 if(!n)return
 const pt=(u,v,h)=>{const q=P(F,u,v);return [q[0],h,q[1]]},gris='#8d9294'
 for(const h of [16.4,18.2])for(const v of [-1.1,-.1])k.barra(pt(-8.85,v,y+h),pt(8.85,v,y+h),.07,gris)
 for(let i=0;i<10;i++){
  const a=-8.85+i*1.77
  k.barra(pt(a,-1.1,y+(i%2?16.4:18.2)),pt(a+1.77,-1.1,y+(i%2?18.2:16.4)),.045,gris)
  if(n===2){k.barra(pt(a,-1.1,y+18.2),pt(a+.9,-.1,y+18.2),.035,gris);k.barra(pt(a,-1.1,y+16.4),pt(a,-.1,y+16.4),.035,gris)}
 }
 yield
 // Bambalina, parlantes, escalerillas y parrilla de luces.
 const f=fachada(P(F,-9.2,-7.4),F.ax,[-F.ay[0],-F.ay[1]])
 k.panel(f,2,16.4,techo-1.5,techo-.5,0,'solid','#17303f')
 for(const u of [-7.6,7.6])k.caja(F,u,-5.4,1.2,1.1,techo-3.6,techo-.7,'solid','#141414')
 for(const u of [-9.6,9.6])for(let i=0;i<6;i++)k.caja(F,u*1.16,-4+i*.32,1.5,.34,yb,y-.2*i,'concretoFoto','#8f8b81')
 if(n===2){
  for(const v of [-4.6,-.6,3.4]){
   k.barra(pt(-8.6,v,techo-1.1),pt(8.6,v,techo-1.1),.06,'#3b3d3f')
   for(let i=0;i<7;i++){const q=P(F,-7.2+i*2.4,v);k.tubo(q[0],q[1],[[techo-1.15,.1],[techo-1.5,.17]],6,'solid','#151515');k.losa([[-.12,-.12],[.12,-.12],[.12,.12],[-.12,.12]].map(([a,b])=>[q[0]+a,q[1]+b]),techo-1.51,'warm','#ffdca0',false)}
  }
  for(const [u,v,w,h] of [[-4,3,1.4,1.1],[-1.5,4.6,2.2,.6],[3.6,3.4,1.5,1.2],[6,1,.9,1.4]])k.caja(F,u,v,w,.8,y,y+h,'solid','#26272a')
  const q=P(F,-1.5,4.6);k.tubo(q[0],q[1],[[y+.6,.55],[y+1.05,.55]],10,'solid','#8f3a34',0,true)
  for(const u of [-6,-3,0,3,6]){const m=P(F,u,-6.6);k.tubo(m[0],m[1],[[y,.3],[y+.28,.16]],4,'solid','#1a1a1a',PI/4)}
 }
 yield
}

function* accesosT(k,pared,L,ladrillo,d){
 const n=k.n,revoque='#b25a45',anillo=id=>d[1].find(p=>p[0]===id)?.[3]
 // Volumen alto de revoque rojo con ranuras, y sus dos alas con baranda.
 const c=[2624.1,8290.6],y=k.altura(...c),yb=y-1.4,q=aT(...c),g=Math.atan2(q[0],q[1]),F=marco(c,dirT(cos(g),-sin(g)),dirT(sin(g),cos(g)))
 k.tubo(c[0],c[1],[[yb,6],[y+4.1,6]],n?16:8,'solid',revoque,g,false)
 k.losa(Array.from({length:n?16:8},(_,i)=>{const a=g+i*2*PI/(n?16:8);return [c[0]+cos(a)*6,c[1]+sin(a)*6]}),y+4.1,'concretoFoto','#a4614a')
 for(const u of [-1,1])k.caja(F,u*6.8,-1.2,4.6,4.4,yb,y+2.5,'solid','#a9523f','concretoFoto','#9a5b48')
 // Casa administrativa blanca, de dos pisos y teja.
 const a=[2595.1,8293.4],b=[2615.2,8301],D=Math.hypot(20.1,7.6),ax=[20.1/D,7.6/D],H=marco(a,ax,[-ax[1],ax[0]])
 const yh=k.altura(...P(H,D/2,6)),hb=k.cota([a,b,P(H,0,13),P(H,D,10)])-.5
 k.caja(H,D/2,4.6,D,9.2,hb,yh+6.1,'solid','#ece8df',null);k.cuatroAguas(H,D/2,4.6,D,9.2,yh+6.1,2.3,'#a25c42',.7)
 k.caja(H,D/2-1.5,11,13,3.8,hb,yh+3.6,'solid','#e6e1d6',null);k.cuatroAguas(H,D/2-1.5,11,13,3.8,yh+3.6,1.1,'#a25c42',.4)
 const caseta=anillo(671284589);if(caseta)volumen(k,caseta,k.cota(caseta)-.4,k.altura(...medio(caseta))+2.7,'solid','#cfcac0','concretoFoto','#8d9092')
 yield
 if(!n)return
 for(let i=0;i<7;i++){
  const t=(i-3)*.62,r=6.02,G=[c[0]+(-F.ay[0]*cos(t/6)+F.ax[0]*sin(t/6))*r,c[1]+(-F.ay[1]*cos(t/6)+F.ax[1]*sin(t/6))*r]
  const no=[(G[0]-c[0])/r,(G[1]-c[1])/r];k.panel(fachada(G,[-no[1],no[0]],no),-.13,.13,y+.9,y+2.9,.06,'solid','#221d1b')
 }
 if(n===2)for(const u of [-1,1]){
  const e=[[-2.3,-3.3],[2.3,-3.3],[2.3,.9]].map(([o,v])=>P(F,u*6.8+u*o,v))
  for(const h of [.35,.65,.95])for(let i=0;i<2;i++)k.barra([e[i][0],y+2.5+h,e[i][1]],[e[i+1][0],y+2.5+h,e[i+1][1]],.03,'#8d9294')
  for(const o of e)k.vara(o,y+2.5,y+3.45,.04,'#8d9294')
 }
 for(const [o,s] of [[[0,0],-1],[[0,9.2],1]]){
  const w=fachada(P(H,0,o[1]),H.ax,[H.ay[0]*s,H.ay[1]*s])
  for(let i=0;i<6;i++)for(const h of s<0?[.9,3.9]:[3.9])k.vano(w,1.8+i*3.55,yh+h,1.3,1.4,.04,'#4b5557','#cfc9bc','recto','glass')
 }
 k.vano(fachada(P(H,D,0),[H.ay[0],H.ay[1]],H.ax),4.6,yh,1.5,2.4,.04,'#5b3a2a','#cfc9bc')
 yield
 // Senderos: cemento por el costado de la casa y ladrillo desde el mirador.
 const senda=(l,w,m,c)=>{for(let i=1;i<l.length;i++){
  const A=l[i-1],B=l[i],D=Math.hypot(B[0]-A[0],B[1]-A[1]),t=ceil(D/3),o=[-(B[1]-A[1])/D*w/2,(B[0]-A[0])/D*w/2]
  for(let j=0;j<t;j++){
   const e=f=>[A[0]+(B[0]-A[0])*f/t,A[1]+(B[1]-A[1])*f/t],p=e(j),q=e(j+1),v=[[p[0]+o[0],p[1]+o[1]],[p[0]-o[0],p[1]-o[1]],[q[0]-o[0],q[1]-o[1]],[q[0]+o[0],q[1]+o[1]]]
   k.poli(m,c,v.map(([x,z])=>[x,k.altura(x,z)+.08,z]),[p[0],k.altura(...p)-6,p[1]])
  }
 }}
 senda([[-27,41.6],[-8,68],[1.5,73.5]].map(q=>deT(...q)),2.4,'concretoFoto','#bdb7a9')
 senda([deT(8,75.5),deT(8.6,86),[2632.4,8315.2]],2.6,'paving','#a8755f')
 senda([[2640.6,8318.4],[2643.4,8318.6]],7,'paving','#a8755f')
 senda([deT(46,36.5),deT(55.5,42)],2.6,'paving','#a8755f')
 yield
 // Mirador redondo sobre la avenida: piso de ladrillo, antepecho curvo y tres astas.
 const ym=k.altura(2641.5,8318.4)+.1,M=mirador,rm=5.4
 k.losa(Array.from({length:18},(_,i)=>[M[0]+cos(i*PI/9)*rm,M[1]+sin(i*PI/9)*rm]),ym,'paving','#b0745c')
 k.tubo(M[0],M[1],[[k.altura(M[0]-5.4,M[1])-.6,rm],[ym,rm]],18,L,ladrillo)
 for(let i=0;i<12;i++){
  const p=a=>[M[0]+cos(a)*rm,M[1]+sin(a)*rm],g0=PI*.36+i*PI*1.28/12,g1=g0+PI*1.28/12,A=p(g0),B=p(g1),w=Math.hypot(B[0]-A[0],B[1]-A[1]),u=[(B[0]-A[0])/w,(B[1]-A[1])/w]
  if(i===8)continue
  k.caja(marco(A,u,[-u[1],u[0]]),w/2,0,w+.05,.3,ym-.1,ym+1.05,L,ladrillo,'concretoFoto','#b9b3a5')
 }
 for(const a of [PI*.36,PI*1.64]){const p=[M[0]+cos(a)*rm,M[1]+sin(a)*rm];k.caja(marco(p,[1,0],[0,1]),0,0,.45,.45,ym-.4,ym+1.35,'concretoFoto','#b4aea0')}
 for(const o of [-2,0,2])k.vara([M[0]-2.4,M[1]+o],ym,ym+5.6,.045,'#6f7476')
 yield
 for(let i=1;i<bordeT.length;i++)if(i!==3)pared(bordeT[i-1],bordeT[i],.75)
 yield
 for(let i=1;i<muroOriente.length;i++)pared(muroOriente[i-1],muroOriente[i],2)
 for(const [a,b] of murosBajos)pared(a,b,.7)
 // Baranda de tubo sobre la última fila.
 if(n===2){
  const f=filas[filas.length-1],r=f.r+HUELLA+.1,s=8
  let ant=null
  for(let i=0;i<=s;i++){const p=polar(r,f.a+(f.b-f.a)*i/s);k.vara(p,f.h-.4,f.h+1,.04,'#8d9294');if(ant)for(const h of [.35,.68,1])k.barra([ant[0],f.h+h,ant[1]],[p[0],f.h+h,p[1]],.03,'#8d9294');ant=p}
 }
 yield
}
function pisoTorta(x,z){
 if(!filas)return null
 const [e,s]=aT(x,z),r=Math.hypot(e,s),g=Math.atan2(e,s),f=filas[floor((r-R0)/HUELLA)]
 if(f&&r>=R0&&g>f.a&&g<f.b){const h=f.h-(r-f.r<.5?0:.07)-alturaTorta(x,z);return h>.19?h:.19}
 if(Math.hypot(x-mirador[0],z-mirador[1])<5.3){const h=alturaTorta(2641.5,8318.4)+.1-alturaTorta(x,z);return h>.19?h:.19}
 return null
}
let alturaTorta=null
export function arboladoOnce(id,d){
 if(id!=='10_33')return
 for(const [e,s,h,t] of arbolesT){
  const [x,z]=deT(e,s).map(v=>round(v*10)/10)
  if(!d[3].some(a=>(a[0]-x)**2+(a[1]-z)**2<9))d[3].push([x,z,h,t])
 }
}

// ---------------------------------------------------------------- Letras de las placas
// Capitales talladas de las placas de piedra, trazo a trazo: [x0,y0,x1,y1,grueso]
// en una caja de alto 1. Los remates y el contraste salen de las fotos.
const curva=(cx,cy,rx,ry,a,b,n,g=1)=>Array.from({length:n},(_,i)=>{const p=(a+(b-a)*i/n)*PI,q=(a+(b-a)*(i+1)/n)*PI;return [cx+cos(p)*rx,cy+sin(p)*ry,cx+cos(q)*rx,cy+sin(q)*ry,g]})
const letras={
 T:[.72,[.36,0,.36,1,1],[0,.96,.72,.96,.6],[.22,.03,.5,.03,.5],[.03,.98,.03,.82,.45],[.69,.98,.69,.82,.45]],
 E:[.62,[.14,0,.14,1,1],[.02,.03,.6,.03,.55],[.02,.97,.57,.97,.55],[.14,.52,.44,.52,.5],[.6,.02,.6,.17,.4],[.57,.98,.57,.83,.4]],
 A:[.84,[.4,1,.1,0,.5],[.4,1,.72,0,1],[.18,.34,.6,.34,.45],[0,.02,.22,.02,.45],[.58,.02,.84,.02,.45]],
 R:[.76,[.14,0,.14,1,1],[.02,.03,.28,.03,.45],[.02,.97,.36,.97,.5],...curva(.34,.735,.24,.235,.5,-.5,5),[.14,.5,.36,.5,.5],[.36,.5,.7,.02,1]],
 O:[.86,...curva(.43,.5,.36,.48,0,2,12,.85)],
 L:[.6,[.14,0,.14,1,1],[.02,.97,.28,.97,.45],[.02,.03,.58,.03,.55],[.58,.02,.58,.2,.4]],
 C:[.76,...curva(.43,.5,.36,.48,.24,1.76,9,.85),[.69,.96,.69,.78,.4]],
 N:[.84,[.14,0,.14,1,.5],[.12,1,.7,0,1],[.7,0,.7,1,.5],[0,.97,.2,.97,.45],[.6,.97,.82,.97,.45],[.02,.03,.27,.03,.45]],
 D:[.82,[.14,0,.14,1,1],[.02,.03,.34,.03,.5],[.02,.97,.34,.97,.5],...curva(.34,.5,.4,.47,.5,-.5,7,.85)],
 I:[.32,[.16,0,.16,1,1],[.03,.03,.29,.03,.45],[.03,.97,.29,.97,.45]],
 S:[.6,...curva(.3,.74,.22,.23,.2,1.5,6,.8),...curva(.3,.27,.24,.25,.5,-.8,6,.9)],
 P:[.68,[.14,0,.14,1,1],[.02,.03,.28,.03,.45],[.02,.97,.36,.97,.5],...curva(.34,.73,.26,.24,.5,-.5,5),[.14,.49,.36,.49,.5]],
 M:[1,[.12,0,.16,1,.5],[.16,1,.5,.08,1],[.5,.08,.82,1,.5],[.82,1,.88,0,1],[0,.03,.24,.03,.45],[.74,.03,1,.03,.45]],
 B:[.7,[.14,0,.14,1,1],[.02,.03,.36,.03,.5],[.02,.97,.34,.97,.5],...curva(.33,.75,.22,.22,.5,-.5,4),...curva(.36,.27,.26,.25,.5,-.5,5),[.14,.52,.36,.52,.5]],
 K:[.78,[.14,0,.14,1,1],[.02,.03,.28,.03,.45],[.02,.97,.28,.97,.45],[.16,.46,.66,.97,.5],[.32,.58,.72,.02,1]]
}
// Texto centrado en `t`, de base `y`. Si la fachada corre al revés de la lectura, se voltea.
function letrero(k,f,texto,t,y,alto,s,color,grueso=.13){
 const aire=.12,ancho=texto.split('').reduce((q,c)=>q+(c===' '?.4:letras[c][0]+aire),-aire)*alto
 const v=f.d[0]*f.n[1]-f.d[1]*f.n[0]>0?1:-1
 let u=-ancho/2
 for(const c of texto){
  if(c===' '){u+=.4*alto;continue}
  const [w,...trazos]=letras[c]
  for(const [a,b,p,q,g] of trazos){
   const L=Math.hypot(p-a,q-b),e=grueso*g/2,x=-(q-b)/L*e,z=(p-a)/L*e,h=e*.35,i=(p-a)/L*h,j=(q-b)/L*h
   k.plano(f,[[a-i+x,b-j+z],[a-i-x,b-j-z],[p+i-x,q+j-z],[p+i+x,q+j+z]].map(([m,n])=>[t+v*(u+m*alto),y+n*alto]),s,'solid',color)
  }
  u+=(w+aire)*alto
 }
}

// ---------------------------------------------------------------- La Candelaria
// Calle 12, 2-59 y 2-65: el teatro, rojo de alero azul, y la Corporación Colombiana
// de Teatro, vino, con su figura en el tejado. La calle sube hacia el oriente.
const TC={o:[2302.9,8845.4],d:[-.9966,-.0824],n:[.0824,-.9966],L:13.35},CC={o:[2289.6,8844.3],d:[-.9943,-.1069],n:[.1069,-.9943],L:9.35}
function* laCandelaria(k){
 const n=k.n,teja='#a4593c',f=fachada(TC.o,TC.d,TC.n),F=marco(TC.o,TC.d,[-TC.n[0],-TC.n[1]])
 const g=fachada(CC.o,CC.d,CC.n),G=marco(CC.o,CC.d,[-CC.n[0],-CC.n[1]])
 const y=k.altura(...k.en(f,11.7,.4)),alero=y+4.25,bajo=alero-.75
 const rojo='#d8432b',rojoBajo='#b93a26',azul='#24449b',vino='#7a3247',madera='#7d5433',tapia='#d9cdb8'
 const cuerpo=(M,u0,u1,v0,v1,h,c)=>k.caja(M,(u0+u1)/2,(v0+v1)/2,u1-u0,v1-v0,k.cota([P(M,u0,v0),P(M,u1,v0),P(M,u1,v1),P(M,u0,v1)])-.4,h,'solid',c,null)
 // Crujías de la calle, ala del patio y salas del fondo.
 cuerpo(F,0,TC.L,0,6.2,alero,rojo);k.aguas(F,TC.L/2,3.1,TC.L,6.2,alero,1.75,true,teja,tapia,.55)
 cuerpo(F,.4,5.6,6.2,29,alero-.2,tapia);k.aguas(F,3,17.6,5.2,22.8,alero-.2,1.4,false,teja,tapia,.35)
 cuerpo(F,.6,13,34.5,52,alero+.9,tapia);k.aguas(F,6.8,43.2,12.4,17.5,alero+.9,2,true,teja,tapia,.3)
 cuerpo(G,0,CC.L,0,6.6,bajo,vino);k.aguas(G,CC.L/2,3.3,CC.L,6.6,bajo,1.9,true,'#96553c',tapia,.45)
 cuerpo(G,.2,CC.L-.3,6.6,51,bajo+.7,tapia);k.aguas(G,CC.L/2,28.8,CC.L-.5,44.4,bajo+.7,1.5,false,'#c9c7c0',tapia,.2,'cement')
 yield
 if(!n)return
 // Zócalos que siguen la cuesta: revoque grueso y, al lado, piedra.
 for(const [w,L,c,h,m] of [[f,TC.L,rojoBajo,1.15,'solid'],[g,CC.L,'#8f8369',.6,'concretoFoto']])for(let i=0;i<6;i++){
  const a=i*L/6,b=(i+1)*L/6,A=k.altura(...k.en(w,a,.3)),B=k.altura(...k.en(w,b,.3)),p=k.en(w,a,.05),q=k.en(w,b,.05),r=k.en(w,a,-1)
  k.poli(m,c,[[p[0],A-.3,p[1]],[q[0],B-.3,q[1]],[q[0],B+h,q[1]],[p[0],A+h,p[1]]],[r[0],A,r[1]])
 }
 // Aleros azules con canes a la vista y canal.
 for(const [w,L,h,s] of [[f,TC.L,alero,.52],[g,CC.L,bajo,.42]]){
  k.bloque(w,0,L,h-.3,h-.14,0,s,'solid',azul);k.bloque(w,0,L,h-.52,h-.3,0,.1,'solid',azul)
  if(n===2)for(let t=.35;t<L;t+=.62)k.bloque(w,t-.05,t+.05,h-.42,h-.3,.1,s-.05,'solid',w===f?'#1b357c':'#5b3a2c')
 }
 const portal=(w,t,a,b,h,color)=>{
  k.panel(w,t-a/2-.16,t+a/2+.16,b-.1,b+h,.06,'solid',madera);k.panel(w,t-a/2,t+a/2,b,b+h-.06,.08,'solid',color)
  k.bloque(w,t-a/2-.34,t+a/2+.34,b+h,b+h+.17,0,.16,'solid','#8a6440');k.bloque(w,t-a/2-.3,t+a/2+.3,b+h+.17,b+h+.32,0,.1,'solid','#775234')
  if(n===2)for(let i=1;i<7;i++)k.panel(w,t-a/2+i*a/7-.012,t-a/2+i*a/7+.012,b,b+h-.06,.09,'solid','#5b3b23')
 }
 const reja=(w,t,a,b,h,fondo,marcoC,hierroC)=>{
  k.vano(w,t,b,a,h,.05,fondo,marcoC);k.panel(w,t-a/2+.05,t+a/2-.05,b+h*.42,b+h-.06,.09,'glass',vidrio)
  k.bloque(w,t-a/2-.22,t+a/2+.22,b+h+.12,b+h+.26,0,.22,'solid',marcoC);k.bloque(w,t-a/2-.16,t+a/2+.16,b-.2,b-.08,0,.2,'solid',marcoC)
  if(n<2)return
  for(let i=0;i<=7;i++)k.panel(w,t-a/2-.04+i*(a+.08)/7-.013,t-a/2-.04+i*(a+.08)/7+.013,b-.1,b+h+.1,.2,'solid',hierroC)
  for(const q of [.02,.36,.68,.98])k.panel(w,t-a/2-.08,t+a/2+.08,b+q*h-.016,b+q*h+.016,.205,'solid',hierroC)
 }
 portal(f,11.75,1.65,y+.12,2.4,'#8a6038')
 k.panel(f,11.35,12.1,y+.14,y+2,.1,'solid','#1c1513')
 for(const t of [4.4,8.1]){const b=k.altura(...k.en(f,t,.3));reja(f,t,1.12,min(b+1.35,alero-2.2),1.55,'#4b3423','#94704a','#3a2620')}
 const yc=k.altura(...k.en(g,7.4,.4))
 reja(g,3.5,1.12,k.altura(...k.en(g,3.5,.3))+1.15,1.7,azul,'#a27b4e','#3c2b24')
 portal(g,7.35,2.3,yc+.1,2.5,'#5e4129')
 k.vano(g,7,yc+.12,.8,1.45,.1,'#17110f',null,'medio')
 yield
 // Escudo de madera colgado de un brazo de hierro forjado.
 {
  const t=9.75,p=(s,h)=>{const q=k.en(f,t,s);return [q[0],alero-h,q[1]]}
  k.barra(p(.02,.62),p(1,.62),.028,hierro);k.barra(p(.05,.5),p(.05,1.5),.03,hierro)
  if(n===2)for(let i=0,a=null;i<=9;i++){const w=i*PI/4.2,R=.2-.016*i,q=p(.42+cos(w)*R,.42+sin(w)*R);if(a)k.barra(a,q,.016,hierro);a=q}
  const o=k.en(f,t,.16)
  // El escudo mira a los dos lados de la calle.
  for(const s of [-1,1]){
   const h=fachada(s>0?o:k.en(f,t,.96),s>0?f.n:f.n.map(v=>-v),f.d.map(v=>v*s)),b=alero-1.5
   k.plano(h,[[.4,b+.4],[0,b+.06],[.4,b],[.8,b+.06],[.72,b+.4],[.8,b+.76],[.4,b+.82],[0,b+.76],[.08,b+.4],[0,b+.06]],.025,'solid','#4a2c1e')
   if(n===2){letrero(k,h,'TEATRO',.4,b+.52,.1,.035,'#d9b98a');letrero(k,h,'LA',.4,b+.36,.1,.035,'#d9b98a');letrero(k,h,'CANDELARIA',.4,b+.19,.085,.035,'#d9b98a')}
  }
 }
 const lapida=(w,t,b,a,h,lineas,alto,c='#d8cbb0')=>{
  k.bloque(w,t-a/2,t+a/2,b,b+h,0,.07,'concretoFoto',c)
  if(n===2)lineas.forEach((q,i)=>letrero(k,w,q,t,b+h-(i+1)*h/(lineas.length+.35)+.01,alto,.078,'#4b4234'))
 }
 lapida(f,9.6,y+2.02,.88,.56,['TEATRO','LA','CANDELARIA'],.092)
 lapida(f,10.28,y+1.36,.8,.6,['TEATRO','LA','CANDELARIA'],.08)
 lapida(g,5.35,yc+1.35,1.02,.74,['CORPORACION','COLOMBIANA','D TEATRO','SALA SEKI SANO'],.088)
 yield
 // Figura del tejado: mujer de vestido verdeazul con bandera.
 const e=k.en(g,1.15,-.55),z=bajo+.25
 k.tubo(e[0],e[1],[[z,.3],[z+.5,.24],[z+1,.13],[z+1.12,.17],[z+1.42,.15],[z+1.5,.06]],8,'solid',['#5c7f86','#5c7f86','#5c7f86','#33444c','#33444c','#c9a184'])
 k.tubo(e[0],e[1],[[z+1.5,.07],[z+1.58,.12],[z+1.72,.12],[z+1.8,.02]],7,'solid','#3a5563')
 const h0=k.en(g,1.75,-.2),h1=k.en(g,2.6,.1)
 k.barra([e[0],z+1.36,e[1]],[h0[0],z+1.3,h0[1]],.045,'#33444c');k.barra([k.en(g,1.5,-.35)[0],z+1.05,k.en(g,1.5,-.35)[1]],[h1[0],z+2.15,h1[1]],.02,'#8a6a45')
 const b0=k.en(g,2.2,-.02)
 for(const s of [0,1]){const q=[[b0[0],z+1.62,b0[1]],[h1[0],z+2.13,h1[1]],[h1[0]-.05,z+1.66,h1[1]],[b0[0],z+1.35,b0[1]]];k.poli('solid','#8d8078',q,[b0[0],z+1.5,b0[1]+(s?1:-1)])}
 // Buhardilla y chimenea sobre el tejado de la Corporación.
 const D=marco(k.en(g,4.7,-1.5),G.ax,G.ay)
 k.caja(D,0,.2,1.5,1.3,bajo+.5,bajo+1.75,'solid','#a5876a',null);k.aguas(D,0,.2,1.5,1.3,bajo+1.75,.35,false,'#96553c','#a5876a',.25)
 k.panel(fachada(P(D,-.6,-.46),D.ax,[-D.ay[0],-D.ay[1]]),0,1.2,bajo+1.05,bajo+1.65,.01,'glass',vidrio)
 if(n<2)return
 // Cartel de tijera junto a la puerta, sobre el andén.
 const q=k.en(f,10.15,.55),c=marco(q,TC.d,TC.n),yq=k.altura(...q)+.36
 for(const s of [-1,1]){
  const v=[[-.28,s*.27],[.28,s*.27],[.28,s*.03],[-.28,s*.03]].map(([a,b])=>P(c,a,b))
  k.poli('solid','#241f1c',v.map(([x,w],i)=>[x,yq+(i<2?0:1),w]),[q[0],yq+.2,q[1]])
 }
 const w=[[-.2,.255],[.2,.255],[.2,.09],[-.2,.09]].map(([a,b])=>P(c,a,b));k.poli('solid','#c9a13b',w.map(([x,v],i)=>[x,yq+(i<2?.2:.88),v]),[q[0],yq,q[1]])
}

// ---------------------------------------------------------------- Camarín del Carmen
// Iglesia del siglo XVII en la Carrera 5 con Calle 9: piedra con hiladas de ladrillo,
// espadaña, portada y, sobre la Calle 9, el camarín redondo de madera verde.
const CA={o:[1984.9,9158.9],ax:[.9959,.0901],ay:[-.0901,.9959],L:44.6,W:14.1}
function* camarin(k){
 const n=k.n,F=CA,norte=fachada(F.o,F.ax,[-F.ay[0],-F.ay[1]]),oeste=fachada(P(F,0,F.W),[-F.ay[0],-F.ay[1]],[-F.ax[0],-F.ax[1]])
 const y=k.altura(...P(F,-1,2)),yb=k.cota([P(F,0,0),P(F,0,F.W),P(F,F.L,0),P(F,F.L,F.W)])-.6,alto=y+9.4
 const m='concretoFoto',piedra='#ab916c',ladrillo='#9a6046',claro='#b8ab8f',verde='#1e3a33',L='ladrilloFoto'
 k.caja(F,F.L/2,F.W/2,F.L,F.W,yb,alto,m,piedra,null)
 k.cuatroAguas(F,F.L/2,F.W/2,F.L,F.W,alto,3.5,'#a0583e',.35)
 // Espadaña de dos ojos y remate mixtilíneo, junto a la esquina.
 const E=marco(P(F,1.3,.5),F.ay,F.ax),e=fachada(P(E,0,-.55),E.ax,[-E.ay[0],-E.ay[1]]),r=fachada(P(E,4.7,.55),E.ax.map(v=>-v),E.ay),ocre='#bf9f73'
 const y2=alto-.6
 k.caja(E,2.35,0,4.7,1.1,y2,alto+1,m,ocre);k.caja(E,2.35,0,5.1,1.4,alto+1,alto+1.25,m,'#ccb085')
 for(const [a,b] of [[0,.75],[2,2.7],[3.95,4.7]])k.caja(E,(a+b)/2,0,b-a,1.1,alto+1.25,alto+3.7,m,ocre)
 k.caja(E,2.35,0,5.1,1.4,alto+3.7,alto+4,m,'#ccb085')
 const remateE=[[.35,0],[4.35,0],[4.25,.75],[3.55,1.05],[3.45,1.75],[2.9,2.3],[2.35,2.5],[1.8,2.3],[1.25,1.75],[1.15,1.05],[.45,.75]]
 for(const w of [e,r])k.plano(w,[[2.35,alto+4],...remateE.map(([a,b])=>[a,alto+4+b]),[.35,alto+4]],-.15,m,ocre)
 for(let i=1;i<remateE.length;i++){
  const [a,b]=remateE[i],[c,d]=remateE[(i+1)%remateE.length],[p,q,s,t]=[P(E,a,-.4),P(E,c,-.4),P(E,c,.4),P(E,a,.4)],o=P(E,2.35,0)
  k.poli(m,'#ccb085',[[p[0],alto+4+b,p[1]],[q[0],alto+4+d,q[1]],[s[0],alto+4+d,s[1]],[t[0],alto+4+b,t[1]]],[o[0],alto+4.8,o[1]])
 }
 yield
 if(!n)return
 // Arcos de la espadaña y campanas.
 for(const t of [1.375,3.325]){
  for(const w of [e,r])for(const s of [-1,1]){
   const u=w===e?t:4.7-t,pts=[[u+s*.63,alto+3.7]];for(let i=0;i<=4;i++){const a=i*PI/8;pts.push([u+s*.63*cos(a),alto+2.95+.63*sin(a)])}
   k.plano(w,pts,0,m,ocre)
  }
  const c=P(E,t,0);k.tubo(c[0],c[1],[[alto+2.2,.36],[alto+2.75,.26],[alto+3.05,.1]],8,'solid','#5b4a2e')
 }
 for(const w of [e,r])k.disco(w,2.35,alto+5.45,.42,-.14,'solid',oscuro,12)
 // Verdugadas de ladrillo cada 62 cm y zócalo de piedra oscura.
 for(const [w,a0,b0] of [[norte,2.3,F.L],[oeste,0,F.W-2.1]])for(let i=0;i<14;i++){
  const a=y+.95+i*.62;if(a>alto-.5)break
  k.panel(w,a0,b0,a,a+.13,.015,L,i%3?ladrillo:'#8c563f')
 }
 if(n===2)for(let i=0;i<150;i++){
  const w=i%4?norte:oeste,W=w===norte?F.L-3.4:F.W-3.4,u=azar(i+5)*W+(w===norte?2.4:.2),a=y+1.09+floor(azar(i+77)*13)*.62,b=.45+azar(i+31)*.7
  k.panel(w,u,u+b,a+.03,a+.45,.012,m,['#c1a981','#9c8360','#b79b72','#a99a80','#c9b48e'][i%5])
 }
 // Esquina de sillares grandes.
 for(let i=0;i<17;i++){
  const a=yb+.2+i*.62;if(a+.6>alto-.35)break
  const w=i%2?2.3:1.75,c=i%3?claro:'#a79a80'
  k.panel(norte,0,w,a,a+.59,.03,m,c);k.panel(oeste,F.W-(i%2?1.55:2.1),F.W,a,a+.59,.03,m,c)
 }
 for(const [w,W] of [[norte,F.L],[oeste,F.W]]){
  k.bloque(w,-.1,W,alto-.35,alto-.12,0,.2,m,'#b39a75');k.bloque(w,-.3,W,alto-.12,alto+.02,.2,.42,'solid',verde)
 }
 yield
 // Portada de la Carrera 5, hornacina y dos ventanas enrejadas.
 const tp=6.5,yp=k.altura(...k.en(oeste,tp,.5))+.1
 for(const s of [-1,1])k.bloque(oeste,tp+s*1.3-.27,tp+s*1.3+.27,yp-.3,yp+3.3,0,.25,m,'#c3b698')
 k.bloque(oeste,tp-1.75,tp+1.75,yp+3.3,yp+3.72,0,.32,m,'#c3b698');k.bloque(oeste,tp-1.95,tp+1.95,yp+3.72,yp+3.9,0,.46,m,'#cfc3a7')
 k.panel(oeste,tp-1.03,tp+1.03,yp-.2,yp+3.3,.04,'solid',verde)
 if(n===2)for(let i=1;i<9;i++)k.panel(oeste,tp-1.03+i*.229-.01,tp-1.03+i*.229+.01,yp,yp+3.3,.05,'solid','#142722')
 k.vano(oeste,tp,yp+4.5,.62,1,.06,'#4c4030','#c3b698','medio');k.plano(oeste,[[tp-.7,yp+6.05],[tp+.7,yp+6.05],[tp,yp+6.5]],.2,m,'#c3b698')
 const im=k.en(oeste,tp,.16);k.tubo(im[0],im[1],[[yp+4.5,.17],[yp+5.2,.12],[yp+5.3,.1],[yp+5.5,.08],[yp+5.6,.01]],6,m,'#bfb294')
 const enrejada=(w,t,a,b,h,tipo)=>{
  k.vano(w,t,a,b+.36,h,.03,ladrillo,null,tipo,L);k.vano(w,t,a+.05,b,h-.05,.05,oscuro,null,tipo);k.panel(w,t-b/2+.04,t+b/2-.04,a+.3,a+h,.055,'glass','#3a474c')
  if(n===2){for(let i=1;i<5;i++)k.panel(w,t-b/2+i*b/5-.013,t-b/2+i*b/5+.013,a,a+h+.2,.09,'solid',hierro);for(let i=1;i<5;i++)k.panel(w,t-b/2,t+b/2,a+i*h/5-.012,a+i*h/5+.012,.095,'solid',hierro)}
 }
 for(const s of [-1,1])enrejada(oeste,tp+s*1.95,yp+5.1,.95,1.75,'medio')
 // Calle 9: tres ventanas de arco, puerta del teatro y dos puertas más arriba.
 for(const t of [14.6,18.2,21.8])enrejada(norte,t,y+4.75,1.25,2,'medio')
 for(const [t,w,h] of [[14.6,1.35,2.45],[28.5,1.2,2.3],[37,1.2,2.2]]){
  const b=k.altura(...k.en(norte,t,.5))+.12
  k.panel(norte,t-w/2-.2,t+w/2+.2,b-.3,b+h+.24,.03,L,ladrillo);k.panel(norte,t-w/2,t+w/2,b,b+h,.05,'solid','#2a1c15')
  if(n===2)for(let i=0;i<=8;i++)k.panel(norte,t-w/2+i*w/8-.012,t-w/2+i*w/8+.012,b,b+h,.1,'solid',hierro)
  if(t<20){
   k.bloque(norte,t-.95,t+.95,b+h+.27,b+h+.53,0,.06,m,'#d8cfba')
   if(n===2)letrero(k,norte,'CAMARIN DEL CARMEN',t,b+h+.34,.115,.068,'#7a4a2c')
   k.panel(norte,t+.18,t+.5,b+1.1,b+1.65,.11,'solid','#b5342c')
  }
 }
 yield
 // El camarín: tambor de tablas verdes sobre canes, con tejadillo cónico.
 const tc=7.4,c=k.en(norte,tc,0),R=1.95,yc=y+4,arco=(q,a)=>k.en(norte,tc+cos(a)*q,sin(a)*q),N=n===2?10:6
 for(let i=0;i<N;i++){
  const a=i*PI/N,b=(i+1)*PI/N,ref=[c[0],yc+1,c[1]],pieza=(q0,h0,q1,h1,mt,col)=>{const [A,B,C,D]=[arco(q0,a),arco(q0,b),arco(q1,b),arco(q1,a)];k.poli(mt,col,[[A[0],h0,A[1]],[B[0],h0,B[1]],[C[0],h1,C[1]],[D[0],h1,D[1]]],h1===h0?[c[0],h0+3,c[1]]:ref)}
  pieza(R*.55,yc-.75,R,yc-.1,'solid','#142722')
  pieza(R+.08,yc-.1,R+.08,yc+.1,'solid','#2c5148')
  pieza(R,yc+.1,R,yc+2.75,'solid',i%2?verde:'#23423a')
  if(i===2||i===3)pieza(R+.015,yc+1.35,R+.015,yc+2.45,'glass','#4a5d61')
  const A=arco(R+.5,a),B=arco(R+.5,b),C=arco(.7,b),D=arco(.7,a)
  k.poli('clay','#a0583e',[[A[0],yc+2.72,A[1]],[B[0],yc+2.72,B[1]],[C[0],yc+3.85,C[1]],[D[0],yc+3.85,D[1]]],[c[0],yc,c[1]])
  k.poli('solid','#2a211b',[[A[0],yc+2.7,A[1]],[B[0],yc+2.7,B[1]],[c[0],yc+2.7,c[1]]],[c[0],yc+9,c[1]])
 }
 // Bajantes verdes con funda de concreto, faroles de brazo y placa de azulejo.
 for(const t of [4.2,11.2,16.4,20,24.6,31,38]){
  const p=k.en(norte,t,.14),b=k.altura(...p)
  k.vara(p,b+2.1,alto-.1,.06,verde);k.bloque(norte,t-.12,t+.12,b-.1,b+2.1,0,.27,m,'#a59d8e')
 }
 for(const t of [11.9,25.3]){
  const p=k.en(norte,t,0),q=k.en(norte,t,.75),b=k.altura(...q)+3.9
  k.barra([p[0],b+.55,p[1]],[q[0],b+.62,q[1]],.025,hierro);k.tubo(q[0],q[1],[[b,.09],[b+.42,.17],[b+.56,.03]],4,'warm','#ffe2a6',PI/4)
 }
 const ta=1.05,ya=y+2.2
 k.bloque(norte,ta-.52,ta+.52,ya,ya+.66,.03,.07,'solid','#e9ebea')
 if(n===2){
  const azulejo='#33538f'
  for(const [a,b,c2,d] of [[-.49,.49,.02,.07],[-.49,.49,.59,.64],[-.49,-.44,.07,.59],[.44,.49,.07,.59]])k.panel(norte,ta+a,ta+b,ya+c2,ya+d,.075,'solid',azulejo)
  ;['CALLE','DEL','CAMARIN','DEL CARMEN'].forEach((q,i)=>letrero(k,norte,q,ta,ya+.46-i*.115,.085,.078,azulejo))
  // Cruz de hierro sobre los sillares.
  k.panel(norte,1.28,1.33,y+4.9,y+6,.09,'solid',hierro);k.panel(norte,1.02,1.59,y+5.55,y+5.6,.09,'solid',hierro)
 }
 yield
}

// Suelo de los teatros sobre el terreno, para el peatón (lo consulta sedes.js).
export function pisoMuelle(x,z){
 if(x>1910&&x<1956&&z>9030&&z<9044)return pisoAtrio(x,z)
 if(x>2565&&x<2660&&z>8228&&z<8335)return pisoTorta(x,z)
 return null
}
let alturaColon=null
function pisoAtrio(x,z){
 if(!alturaColon)return null
 const dx=x-colonO[0],dz=z-colonO[1],u=dx*colonD[0]+dz*colonD[1],s=dx*colonN[0]+dz*colonN[1]
 if(s<-.2||u>atrio.u1)return null
 const i=max(0,ceil((s-atrio.s)/atrio.paso),ceil((atrio.u0-u)/atrio.paso))
 if(i>=atrio.n)return null
 const h=cotaColon(alturaColon)-i*atrio.alto-alturaColon(x,z)
 return h>.2?h:null
}

// Choque: bajo la caja del Centro Nacional de las Artes se camina hasta el vestíbulo.
const fondoColon=[[1915,9034.1],[1954.3,9037.4],[1955.3,9023.5],[1949.7,9022.9],[1951.9,8985.4],[1916.6,8984]]
export function huellasCentro(id){
 if(id===2220856835)return [fondoColon,[[1882.2,8934.5],[1917.5,8931.6],...cuerpoCNA.slice(2)],casaCNA,fondoCNA]
 if(id===1604339283)return [plantaTarima.map(([u,v])=>P(ET,u,v))]
 // El mirador es un piso abierto: chocan sus antepechos, no el círculo del catastro.
 if(id===1920930296)return []
}
export function murosInstitucionales(id,rect){
 if(id==='8_36'){
  const t=enColon(UC+1.98*S,1.1);rect(...t,1.25,.32,Math.atan2(colonD[1],colonD[0]))
  for(const x of [1901.5,1912.5])rect(x,8929.4,2.2,3.6)
 }
 if(id==='10_33'){
  const muro=(a,b,g=.3)=>rect((a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(b[0]-a[0],b[1]-a[1]),g,Math.atan2(b[1]-a[1],b[0]-a[0]),0,false)
  for(let i=1;i<bordeT.length;i++)if(i!==3)muro(bordeT[i-1],bordeT[i])
  for(let i=1;i<muroOriente.length;i++)muro(muroOriente[i-1],muroOriente[i])
  for(const [a,b] of murosBajos)muro(a,b)
  const F=marcoPolar(cabina.r,cabina.g);rect(...F.o,cabina.w,cabina.d,Math.atan2(F.ax[1],F.ax[0]),0,false)
  const p=a=>[mirador[0]+cos(a)*5.4,mirador[1]+sin(a)*5.4]
  for(let i=0;i<12;i++)if(i!==8)muro(p(PI*.36+i*PI*1.28/12),p(PI*.36+(i+1)*PI*1.28/12))
 }
}

export function* dibujar(b,t,n,d,altura,T){
 if(!predios[t.id])return
 const k=taller(b,altura,T,n)
 switch(t.id){
 case '7_36':
  yield* hotel(k)
  break
 case '10_33':
  alturaTorta=altura;filas=null
  yield* mediaTorta(k,d)
  break
 case '8_36':
  alturaColon=altura
  yield* colon(k)
  yield* cna(k)
  yield* casaEsquina(k,d)
  yield* camarin(k)
  break
 case '9_35':
  yield* laCandelaria(k)
  break
 }
 yield
}
