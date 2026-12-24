// La Castellana. Iglesia El Lugar de Su Presencia, sede principal: auditorio de la Calle 95 Bis con Avenida
// Suba y el edificio de enfrente, sobre la plazoleta de la Calle 95. Medido sobre fotos de calle
// de 2021 a 2026; la planta sale de las huellas catastrales.
import {tools} from './parquesSalitre.js'
const {hypot,min,max,ceil,floor,round,atan2,PI}=Math
const ids={
 '-6_0':[253266741],
 '-5_0':[1190443376,1892638075,179649054,813373693,1885841815,1075196865,132990435],
 '-5_-1':[681203119,1586236911,1587388370,1950026579,299838265],
 '-6_-1':[1351990193],
 '-4_-1':[452590736],
 '-4_0':[1483003162,1562369350]
}
export const sustituye=(id,sector)=>!!ids[sector]?.includes(id)
export const celdasPresencia=Object.keys(ids)

// Contornos: de izquierda a derecha para quien mira la fachada desde afuera.
export const torre=[[-1421.8,-240.6],[-1401.1,-220.9],[-1384,-231.1],[-1398.9,-255],[-1407.5,-249.7],[-1416,-244.4]]
export const auditorio=[[-1384,-231.1],[-1375.2,-236.2],[-1366.6,-241.4],[-1357.9,-246.6],[-1348.1,-250.4],[-1359.4,-279.7],[-1371.8,-272],[-1381.8,-265.6],[-1390.6,-260.2],[-1398.9,-255]]
export const anexo=[[-1381.8,-215.2],[-1369.6,-195.6],[-1335.9,-216.6],[-1347.8,-235.2]]
// Teatro Nacional La Castellana: sala con frente curvo, caja del escenario y anexos de la Carrera 47.
const oriente=[-1045.4,-264.8],occidente=[-1062.8,-259.2]
const arco=(()=>{ // frente curvo: un metro de flecha
 const n=8,l=hypot(occidente[0]-oriente[0],occidente[1]-oriente[1]),u=[(occidente[0]-oriente[0])/l,(occidente[1]-oriente[1])/l]
 return Array.from({length:n+1},(_,i)=>{const t=i/n,f=4*t*(1-t);return [oriente[0]+u[0]*l*t+u[1]*f,oriente[1]+u[1]*l*t-u[0]*f]})
})()
export const teatro=[...arco,[-1056.4,-239.7],[-1040.1,-245]]
export const escenario=[[-1040.1,-245],[-1056.4,-239.7],[-1051.4,-223.9],[-1035.9,-228.4]]
export const piedra47=[[-1031.4,-232.6],[-1035.6,-243.2],[-1040.6,-245],[-1036.4,-231]]
export const ladrillo47=[[-1035.6,-243.2],[-1040.9,-262.9],[-1044.4,-261.8],[-1045.4,-264.8],[-1040.1,-245]]
export const restaurante=[[-1062.8,-259.2],[-1074,-255.7],[-1064.2,-225.1],[-1052.9,-228.7]]
// Banco de la esquina de la Calle 95 con Carrera 49.
export const banco=[[-1213.2,-217.8],[-1216.7,-228.8],[-1233.4,-223.5],[-1231.5,-217.4],[-1233.9,-216.6],[-1232.4,-211.8]]
export const mercado=[[-1101.2,-247.2],[-1125,-251.6],[-1130.5,-219.7],[-1106.6,-215.2]]
// Oficinas y bodega de la Avenida Suba, al lado de la iglesia (antigua sede de Pfizer).
export const oficinas=[[-1398.5,-341.8],[-1366,-316.1],[-1401.4,-270.8],[-1400.6,-270.2],[-1414.8,-252],[-1421.2,-257.2],[-1424.2,-253.4],[-1452.2,-275.6],[-1457,-269.6],[-1462.8,-274.2],[-1470.3,-264.8],[-1480.1,-272.6],[-1477,-276.5],[-1484.4,-282],[-1480.1,-287.6],[-1472.6,-281.9],[-1468.2,-286.6],[-1451.1,-293.3],[-1452.2,-296],[-1447,-301.1],[-1440.6,-300],[-1435.2,-295.7]].reverse()
export const taller=[[-1376.8,-285],[-1370.4,-280.3],[-1392.3,-264.6],[-1399.8,-271.1],[-1379.5,-296.1],[-1372.4,-290.6]].reverse()
// Plazoleta de la Calle 95 con Avenida Carrera 50: contorno sin calzadas, ciclorruta ni predios.
export const plazoleta=[[-1382.6,-216.2],[-1388,-214.5],[-1394.2,-210.3],[-1347.1,-174.7],[-1346.5,-173.2],[-1347.3,-171.8],[-1343.7,-169],[-1320.4,-200.6],[-1314.4,-211.4],[-1313.3,-216.3],[-1317.3,-215.5],[-1328.7,-216.1],[-1329,-212.5],[-1333.6,-210.5],[-1336.8,-215.9],[-1369.6,-195.5]]
export const bancas=[[-1352.5,-198.5,-.55],[-1345.5,-202.7,-.55],[-1339,-193.5,.95],[-1356.5,-189.5,.95],[-1330.5,-201,-.55]]

const crema='#d2c9b5',junta='#a39b89',hormigon='#c9bfa8',madera='#553730',maderaClara='#7b5a47',cobre='#9c6a38',negro='#24272a'
const vitral='#8d1f31',vitralClaro='#b8434a',plomo='#2c2024',vidrio='#5f7276',losa='#b9b5ab',techo='#a9abaa',lona='#4d302b'

function eje(a,b){
 const l=hypot(b[0]-a[0],b[1]-a[1])
 return {a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}
}
// u recorre la fachada hacia la derecha y v>0 sale a la calle.
const p=(e,u,v=0)=>[e.a[0]+e.dx*u-e.dz*v,e.a[1]+e.dz*u+e.dx*v]
const lado=(r,i)=>eje(r[i],r[(i+1)%r.length])
const area=q=>q.reduce((s,a,i)=>{const b=q[(i+1)%q.length];return s+a[0]*b[1]-b[0]*a[1]},0)

// Hoja densa y mechones del atlas vegetal, los mismos recortes de los setos de cerramientos.js.
const hojaDensa=[[.13,.73,.38,.9],[.55,.74,.8,.86],[.14,.16,.36,.33],[.16,.7,.41,.88]]
const mechones=[[.004,.504,.496,.996],[.504,.504,.996,.996],[.004,.004,.496,.496]],tonosSeto=[0x7f9276,0x74886c,0x87977a,0x6f8468]
const azar=(x,z)=>{const h=Math.sin(x*12.9898+z*78.233)*43758.5453;return h-floor(h)}
function util(b,h,T,n){
 const pos=([x,z],y)=>[x,y-h(x,z),z]
 function plano(q,y,c,m='solid'){
  for(const t of T.ShapeUtils.triangulateShape(q.map(([x,z])=>new T.Vector2(x,z)),[])){
   const r=t.map(i=>q[i]);if(area(r)>0)r.reverse()
   b.face(m,r.map(a=>pos(a,y)),c,r.flatMap(([x,z])=>[x*.25,z*.25]))
  }
 }
 // Figura plana sobre la fachada, de puntos (u,y).
 function figura(e,q,v,c,m='solid'){
  for(const t of T.ShapeUtils.triangulateShape(q.map(([u,y])=>new T.Vector2(u,y)),[])){
   const r=t.map(i=>q[i]);if(area(r)<0)r.reverse()
   b.face(m,r.map(([u,y])=>pos(p(e,u,v),y)),c,r.flatMap(([u,y])=>[u*.3,y*.3]))
  }
 }
 function franja(e,u,w,y,al,v,c,m='solid'){
  if(w<.02||al<.02)return
  const A=p(e,u,v),B=p(e,u+w,v)
  b.face(m,[pos(A,y),pos(B,y),pos(B,y+al),pos(A,y+al)],c,[u*.3,y*.3,(u+w)*.3,y*.3,(u+w)*.3,(y+al)*.3,u*.3,(y+al)*.3])
 }
 function caja(e,u,w,y,al,v0,v1,c,m='solid'){
  const [x,z]=p(e,u+w/2,(v0+v1)/2)
  b.box(m,c,x,y+al/2-h(x,z),z,w,al,Math.abs(v1-v0),atan2(e.dz,e.dx))
 }
 // Barra inclinada de sección rectangular entre dos puntos (u,y) de la fachada.
 function barra(e,[u0,y0],[u1,y1],g,v0,v1,c,m='solid'){
  const l=hypot(u1-u0,y1-y0),s=(u1-u0)/l*g/2,t=(y1-y0)/l*g/2
  const q=[[u0+t,y0-s],[u1+t,y1-s],[u1-t,y1+s],[u0-t,y0+s]]
  const P=(i,v)=>pos(p(e,q[i][0],v),q[i][1]),uv=[0,0,l*.3,0,l*.3,g*.3,0,g*.3]
  b.face(m,[P(0,v1),P(1,v1),P(2,v1),P(3,v1)],c,uv)
  for(let i=0;i<4;i++){const j=(i+1)%4;b.face(m,[P(i,v0),P(j,v0),P(j,v1),P(i,v1)],c,uv)}
 }
 function cuerpo(q,y0,y1,c,cubierta=techo,m='solid',saltar=[]){
  for(let i=0;i<q.length;i++){
   if(saltar.includes(i))continue
   const e=lado(q,i),N=ceil(e.l/12)
   for(let j=0;j<N;j++)franja(e,e.l*j/N,e.l/N,y0,y1-y0,0,c,m)
  }
  plano(q,y1,cubierta)
 }
 // Juntas de los paneles de fachada: hiladas de 1,2 m y, si se pide, cortes verticales.
 function juntas(e,u,w,y0,y1,vertical=0,v=.015){
  if(n<2)return
  for(let y=y0+1.2;y<y1-.25;y+=1.2)franja(e,u,w,y,.035,v,junta)
  if(vertical)for(let s=u+vertical;s<u+w-.6;s+=vertical)franja(e,s,.035,y0,y1-y0,v,junta)
 }
 // Paño de vidrio con parteluces y travesaños.
 function ventanal(e,u,w,y,al,v,paso=1.25,altos=[]){
  franja(e,u,w,y,al,v,vidrio,n?'glass':'solid')
  if(n<2)return
  const N=max(1,round(w/paso))
  for(let i=0;i<=N;i++)caja(e,min(u+w-.07,u+w*i/N),.07,y,al,v,v+.09,negro)
  for(const t of altos)caja(e,u,w,y+t,.09,v,v+.1,negro)
 }
 // Seto recortado como los de cerramientos.js: núcleo oscuro, caras de hoja del atlas y mechones que
 // rompen el canto. A media distancia y de lejos queda sólo el núcleo.
 function verde(e,u,w,y,al,v0,v1){
  if(n<2){caja(e,u,w,y,al,v0,v1,'#44573a');return}
  caja(e,u+.07,w-.14,y,al-.08,v0+.08,v1-.08,'#2c3a26')
  const base=0x4d5c46,arriba=[0,1,0],N=[arriba,arriba,arriba,arriba],sale=[-e.dz*.8,.6,e.dx*.8],entra=[e.dz*.8,.6,-e.dx*.8]
  const hoja=(A,B,h,uv,co,norm)=>b.face('follaje',[pos(A,y),pos(B,y),pos(B,y+h[1]),pos(A,y+h[0])],[base,base,co,co],[uv[0],uv[1],uv[2],uv[1],uv[2],uv[3],uv[0],uv[3]],Array(4).fill(norm))
  const T_=max(1,round(w/1.5)),alto=i=>al*(.94+.12*azar(e.a[0]+i,y))
  for(let i=0;i<T_;i++){
   const s=u+w*i/T_,t=u+w*(i+1)/T_,r=azar(e.a[1]+i,u),co=tonosSeto[floor(r*4)],h=[alto(i),alto(i+1)]
   hoja(p(e,s,v1),p(e,t,v1),h,hojaDensa[floor(r*97)%4],co,sale)
   hoja(p(e,t,v0),p(e,s,v0),[h[1],h[0]],hojaDensa[floor(r*61)%4],co,entra)
   // Mechones sobre el remate, girados cada uno a su modo.
   for(const f of [.25,.75]){
    const g=azar(s+f,u)*PI,q=.42,[x,z]=p(e,s+(t-s)*f,(v0+v1)/2),c=q*Math.cos(g),d=q*Math.sin(g),y0=y+al-.3,h0=.4+.25*azar(x,z),m=mechones[floor(r*31+f*4)%3]
    b.face('follaje',[pos([x-c,z-d],y0),pos([x+c,z+d],y0),pos([x+c,z+d],y0+h0),pos([x-c,z-d],y0+h0)],[base,base,co,co],[m[0],m[1],m[2],m[1],m[2],m[3],m[0],m[3]],N)
   }
  }
  for(const [s,g] of [[u,-1],[u+w,1]])hoja(p(e,s,g<0?v0:v1),p(e,s,g<0?v1:v0),[al,al],hojaDensa[0],tonosSeto[1],[e.dx*g*.8,.6,e.dz*g*.8])
 }
 return {b,h,n,pos,plano,figura,franja,caja,barra,cuerpo,juntas,ventanal,verde}
}

// Vitral rojo entre plomos: la figura y sus barras en zigzag entre dos bordes (u,y).
function vitralEntre(k,e,A,B,v){
 const q=[...A,...[...B].reverse()];k.figura(e,q,v,vitral)
 if(k.n<2)return
 const en=(l,t)=>[l[0][0]+(l[1][0]-l[0][0])*t,l[0][1]+(l[1][1]-l[0][1])*t],N=6
 for(let i=0;i<N;i++){
  const a=en(A,i/N),c=en(B,i/N),d=en(A,(i+1)/N),f=en(B,(i+1)/N)
  if(i)k.barra(e,a,c,.05,v,v+.05,plomo)
  k.figura(e,[a,f,[(a[0]+f[0]+d[0])/3,(a[1]+f[1]+d[1])/3]],v+.01,vitralClaro)
  k.barra(e,a,f,.04,v,v+.05,plomo)
 }
 for(const l of [A,B])k.barra(e,l[0],l[1],.08,v,v+.06,plomo)
}
// Seto en matera baja delante de la fachada (contra el vidrio en la 95 Bis, donde el andén es angosto), y toldo inclinado de lona.
export const materas=[[torre,0,9,15.5,1.7,2.5],[torre,1,12.6,7,.2,.8],[auditorio,0,.8,8.6,.2,.7]]
function dibujarMatera(k,[r,i,u,w,v0,v1],y){
 const e=lado(r,i)
 k.caja(e,u,w,y-.2,.62,v0-.06,v1+.06,r===torre?'#6e6a68':hormigon,r===torre?'solid':'cement')
 k.verde(e,u+.05,w-.1,y+.42,.85,v0,v1)
}
function toldo(k,e,u,w,y,v,c){
 const P=(s,t,a)=>k.pos(p(e,s,t),a),uv=[0,0,w*.3,0,w*.3,.6,0,.6]
 const q=[P(u,v,y-.55),P(u+w,v,y-.55),P(u+w,.05,y),P(u,.05,y)]
 k.b.face('solid',q,c,uv);k.b.face('solid',[q[3],q[2],q[1],q[0]],c,uv)
 k.franja(e,u,w,y-.75,.2,v,c)
}
function marco(k,e,u0,u1,y0,y1,g,v){
 k.caja(e,u0,g,y0,y1-y0,-.1,v,madera);k.caja(e,u1-g,g,y0,y1-y0,-.1,v,madera)
 k.caja(e,u0+g,u1-u0-2*g,y1-g,g,-.1,v,madera);k.caja(e,u0+g,u1-u0-2*g,y0,g*.7,-.1,v,madera)
 // Listones de la madera.
 if(k.n===2)for(let y=y0+.3;y<y1;y+=.3)for(const u of [u0,u1-g])k.franja(e,u,g,y,.03,v+.01,plomo)
}

// Torre de la esquina: cuatro pisos, columna de concreto y cruz inclinada de cobre.
function* esquina(k){
 const {n}=k,y=k.h(-1401,-221),O=lado(torre,0),S=lado(torre,1),alto=16.2
 k.cuerpo(torre,y-1,y+alto,crema,techo,'solid')
 yield
 // Costado noroccidental más alto, sin ventanas, y rejilla negra.
 k.caja(O,0,9.6,y+alto,1.4,-6,0,crema);k.caja(O,1.4,8,y+5.3,.7,-.05,.06,negro)
 k.juntas(O,0,10,y+3.6,y+17.4,5)
 // Costado norte, visto desde la avenida: concreto con cuatro ranuras y dos ventanas corridas.
 {const G=lado(torre,4),V=lado(torre,3)
  k.caja(G,-.5,8,y+3,alto-1.6,-.1,.3,hormigon,'cement')
  if(n){for(let i=0;i<4;i++)k.franja(G,1.2+i*1.45,.45,y+13,1.9,.32,negro)
   for(const t of [6.4,10])k.ventanal(V,.6,V.l-1.4,y+t,1.5,.05,1.3)}}
 // Columna de la esquina.
 k.caja(S,0,3.1,y-1,20.2,-2.6,.35,hormigon,'cement')
 if(n===2)for(const t of [5.4,9.2,12.6,15.9])k.franja(S,0,3.1,y+t,.04,.36,junta)
 // Fachada de la Avenida Suba.
 marco(k,O,10.4,25.6,y+8.5,y+16.3,.95,.6)
 k.ventanal(O,11.35,13.3,y+9.2,6.15,.06,1.2,[2.1,2.6,4.6])
 if(n)for(const [a,c] of [[[11.6,9.4],[17.5,12.6]],[[17.5,12.6],[24.4,15.1]],[[14.2,9.3],[21.2,12.2]],[[21.2,12.2],[24.5,12.9]],[[21.2,9.3],[24.4,15.1]]])
  k.barra(O,[a[0],y+a[1]],[c[0],y+c[1]],.12,.15,.27,negro)
 yield
 k.juntas(O,10.4,15.2,y+5,y+8.4)
 k.franja(O,20.3,.35,y+5,3.4,.03,plomo)
 marco(k,O,10.4,20.4,y+3.1,y+5.1,.32,.35);k.ventanal(O,10.75,9.3,y+3.4,1.4,.05,1.2)
 k.franja(O,10,13,y+.25,2.6,.03,negro,n?'glass':'solid')
 // Alero corrido con la línea de luz.
 for(const [e,u,w] of [[O,.2,25.7],[S,3.1,S.l-3.1]]){
  k.caja(e,u,w,y+2.95,.3,-.05,1.25,madera)
  if(n)k.caja(e,u,w,y+2.88,.07,1.05,1.2,'#eceae2')
 }
 // Calle 95 Bis: marco, vidrios, balcón del último piso y columna clara del oriente.
 k.caja(S,3.1,1.1,y+8.3,8,-.1,.75,madera)
 k.caja(S,4.2,13.4,y+15.2,1.1,-.1,1.15,madera)
 k.caja(S,4.2,S.l-4.2,y+8.3,.85,-.1,.6,madera)
 k.ventanal(S,4.2,1.7,y+9.15,6.05,.05,.85,[2,4])
 k.franja(S,5.9,1.9,y+9.15,6.05,.12,madera)
 k.ventanal(S,7.8,7.6,y+9.15,2.1,.05,1.1)
 k.franja(S,7.8,7.6,y+11.2,4,.03,negro)
 k.ventanal(S,7.8,2,y+11.2,4,.06,1,[1.9])
 k.caja(S,9.6,8.2,y+11.1,1.75,-.05,1.35,madera)
 if(n===2)for(let i=1;i<6;i++)k.franja(S,9.6,8.2,y+11.1+i*.29,.03,1.36,plomo)
 if(n)k.verde(S,10,7.4,y+12.8,.4,.75,1.2)
 yield
 // Vitrales que bajan de la cruz.
 vitralEntre(k,S,[[8.3,y+8.25],[11,y+3.45]],[[8.5,y+8.25],[13.4,y+3.35]],.05)
 vitralEntre(k,S,[[4.9,y+8.25],[3.7,y+5.15]],[[5.7,y+8.25],[5,y+5.15]],.05)
 vitralEntre(k,S,[[5.1,y+5.15],[8,y+6.1]],[[5.1,y+5.1],[8.2,y+5]],.05)
 vitralEntre(k,S,[[7.6,y+8.2],[8,y+5]],[[7.9,y+8.2],[8.5,y+5]],.05)
 vitralEntre(k,S,[[7.4,y+14.9],[9.6,y+11.6]],[[7.6,y+14.9],[9.9,y+12.8]],.13)
 k.juntas(S,3.1,S.l-3.1,y+3.4,y+8.2)
 // La cruz se apoya en el alero y sobresale del techo.
 k.barra(S,[8.5,y+3.1],[6.35,y+18],.72,.75,1.3,cobre)
 k.barra(S,[4.3,y+15.35],[12.2,y+16.35],.62,.78,1.27,cobre)
 marco(k,S,3.1,8,y+3.25,y+5.05,.14,.12);k.ventanal(S,3.3,4.5,y+3.4,1.5,.05,1.1)
 yield
 // Primer piso: portón blanco, entrada principal y cafetería tras el seto.
 k.franja(S,3.1,S.l-3.1,y-.2,3.15,.03,madera)
 k.franja(S,4.9,2.3,y+.02,2.45,.06,'#dfe0dd');if(n===2)for(let i=1;i<5;i++)k.franja(S,4.9+i*.46,.03,y+.02,2.45,.07,'#a9aaa8')
 k.franja(S,8.2,3.2,y+.02,2.85,.05,'#141618')
 if(n){for(const u of [8.9,10.5])k.ventanal(S,u-.6,1.4,y+.05,2.5,.06,.7)
  k.ventanal(S,12.4,S.l-12.9,y+.35,2.5,.06,1.5)}
 for(const m of materas)if(m[0]===torre)dibujarMatera(k,m,y)
 toldo(k,S,12.2,S.l-12.2,y+2.9,1.35,lona);toldo(k,O,14,O.l-14.4,y+2.9,1.6,lona)
 // Azotea: vidrios junto a la columna, jardín y cuartos técnicos.
 if(n){
  k.caja(O,18,7.4,y+alto,1.6,-.25,-.15,vidrio,'glass');k.caja(S,3.2,2.9,y+alto,1.9,-.3,-.2,vidrio,'glass')
  k.caja(S,4.7,1.4,y+alto,2.1,-1.4,-.35,madera)
  k.verde(S,6.8,10.8,y+alto,1.15,-1.5,-.35)
  k.caja(S,4.5,12,y+alto,2.5,-15,-7,'#c9cbc8');k.caja(S,1,7,y+alto,2,-23,-16.5,crema)
 }
 yield
}
// Auditorio: muro largo sin ventanas, remate de madera y primer piso vidriado.
function* sala(k){
 const {n}=k,y=k.h(-1384,-231),alto=9.2
 k.cuerpo(auditorio,y-1,y+alto,crema,techo,'solid')
 yield
 for(let i=0;i<4;i++){
  const e=lado(auditorio,i),ultimo=i===3
  k.caja(e,-.05,e.l+.1,y+8.35,.95,-.3,.3,madera)
  k.caja(e,0,e.l,y+2.95,.3,-.05,.8,madera);if(n)k.caja(e,0,e.l,y+2.88,.07,.6,.75,'#eceae2')
  k.juntas(e,0,ultimo?e.l-1.1:e.l,y+3.4,y+8.3,2.5)
  k.franja(e,0,e.l,y-.2,3.1,.02,negro)
  k.ventanal(e,.6,e.l-1.2,y+.3,2.5,.05,1.7)
  if(n)for(const u of [0,e.l-.6])k.caja(e,u,.6,y-.3,3.25,-.05,.3,i%2?crema:'#a9674a')
  yield
 }
 // Marco de madera en L del extremo oriental.
 const e=lado(auditorio,3)
 k.caja(e,e.l-1.1,1.1,y+3.2,6.1,-.1,.32,madera);k.caja(e,3.7,e.l-4.8,y+3.2,.75,-.1,.32,madera)
 for(const m of materas)if(m[0]===auditorio)dibujarMatera(k,m,y)
 toldo(k,lado(auditorio,0),.2,9.4,y+2.9,1.1,lona)
 // Abanico en relieve sobre los paneles.
 if(n===2){
  const f=lado(auditorio,2)
  for(const [u,t] of [[.6,6.6],[2,7.6],[3.4,8.1],[4.8,8.2],[6.2,8.1],[7.6,7.6],[9,6.6]])k.barra(f,[4.6+(u-4.8)*.28,y+3.5],[u,y+t],.07,.01,.05,junta)
 }
 // Cubierta: lucernario corrido y equipos de aire.
 const c=lado(auditorio,1),largo=[p(c,0,-15),p(c,29,-15)],L=eje(...largo)
 k.caja(L,-7,34,y+alto,1.2,-1.7,1.7,'#dcdedd')
 if(n)for(let i=0;i<9;i++)for(const v of [-7,6])k.caja(L,-6+i*3.8,1.9,y+alto,.8,v,v+1.4,'#8f9596')
 yield
}
// Edificio de enfrente, para el público que no cabe en el auditorio.
function* frentePlazoleta(k){
 const {n}=k,y=k.h(-1369.6,-195.6),alto=12.2,[O,S,E,N]=[0,1,2,3].map(i=>lado(anexo,i))
 k.cuerpo(anexo,y-1,y+alto,crema,techo,'solid')
 yield
 // Avenida Suba: zócalo de listones en punta bajo una faja de vitral.
 const pico=.6*O.l
 k.figura(O,[[.3,y-.3],[O.l,y-.3],[O.l,y+2.6],[pico,y+5.3],[.3,y+2.4]],.12,madera)
 if(n===2)for(let i=0;i<19;i++){
  const t=y+.1+i*.27,h=t-y,a=h<2.4?.3:.3+(h-2.4)/2.9*(pico-.3),c=h<2.6?O.l:O.l-(h-2.6)/2.7*(O.l-pico)
  if(c-a>.3)k.caja(O,a,c-a,t,.1,.1,.2,i%5===2?maderaClara:'#a98468')
 }
 for(const [a,c] of [[[.2,2.4],[pico,5.3]],[[pico,5.3],[O.l,2.6]]])
  vitralEntre(k,O,[[a[0],y+a[1]],[c[0],y+c[1]]],[[a[0],y+a[1]+.75],[c[0],y+c[1]+.75]],.16)
 k.juntas(O,0,O.l,y+3.4,y+10)
 k.franja(O,0,O.l,y+10.1,.55,.03,negro,n?'glass':'solid')
 k.caja(O,-.1,O.l+.2,y+10.65,.75,-.2,.18,losa);k.caja(O,-.1,.9,y+3.2,6.5,-.3,.25,crema)
 k.caja(O,5.4,7.6,y+alto,2.3,-5,0,hormigon,'cement');k.caja(O,7,3,y+alto+2.3,1.7,-4,-.6,hormigon,'cement')
 if(n)k.verde(O,.6,3.2,y+alto,1,-1.2,-.3)
 yield
 // Plazoleta de la Calle 95.
 marco(k,S,4,S.l-.2,y-.3,y+4.1,.55,.25);k.franja(S,4.5,S.l-5.2,y,3.6,.04,negro)
 if(n===2)for(let i=0;i<13;i++)k.caja(S,4.55,S.l-5.3,y+.1+i*.27,.09,.04,.15,i%4===1?maderaClara:'#a98468')
 k.juntas(S,4,S.l-4,y+4.1,y+7)
 marco(k,S,5.5,S.l-9,y+7,y+11.3,.9,.55)
 for(let i=0;i<3;i++){
  const w=(S.l-16.3)/3;k.ventanal(S,6.4+i*w,w-1,y+7.9,2.4,.05,1.2);k.caja(S,6.4+(i+1)*w-1,1,y+7.6,2.8,0,.3,hormigon)
 }
 k.caja(S,5.5,S.l-14.5,y+7,1.4,-.05,1,madera)
 k.ventanal(S,S.l-8.4,8.2,y+8.6,1.6,.05,1.2)
 // Esquina: triángulo de listones y cruz de cobre.
 k.figura(S,[[.2,y-.3],[4.4,y-.3],[4.4,y+4],[2.6,y+9]],.1,madera)
 if(n===2)for(let i=0;i<30;i++){
  const t=.1+i*.29,a=.2+(t+.3)/9.3*2.4,c=t<4?4.4:4.4-(t-4)/5*1.8
  if(c-a>.15)k.caja(S,a,c-a,y+t,.1,.08,.18,i%6===2?maderaClara:'#a98468')
 }
 vitralEntre(k,S,[[.1,y+6],[2.2,y+9.8]],[[.1,y+5.3],[2.4,y+9]],.06)
 k.barra(S,[3.2,y+5.6],[2.5,y+12.8],.5,.5,.95,cobre);k.barra(S,[.1,y+8.6],[5.2,y+11.2],.42,.53,.92,cobre)
 if(n)k.verde(S,.4,S.l*.62,y+alto,1.3,-1.6,-.3)
 yield
 // Calle 95 Bis: caja de vidrio en marco de madera sobre un primer piso retirado.
 marco(k,N,.4,N.l-1.2,y+3.7,y+12.4,1.2,.7)
 k.ventanal(N,1.6,N.l-4,y+4.55,6.65,.06,1.15,[2.9,3.8])
 if(n){
  k.barra(N,[1.7,y+11.1],[15.6,y+4.6],.5,.12,.4,madera);k.barra(N,[15.6,y+4.6],[N.l-7.5,y+11],.16,.12,.3,'#7d8284')
  k.barra(N,[18.6,y+8.2],[N.l-7.2,y+9.6],.16,.12,.3,'#7d8284');k.barra(N,[15.6,y+4.6],[19,y+8.3],.16,.12,.3,'#7d8284')
 }
 k.barra(N,[N.l-5.6,y+3.9],[N.l-5.9,y+13.6],.6,.72,1.15,cobre);k.barra(N,[N.l-9.4,y+12.2],[N.l-2.2,y+10.2],.45,.75,1.1,cobre)
 k.juntas(N,0,N.l,y,y+3.6)
 for(const [u,w] of [[N.l*.5,3.2],[N.l*.68,2.4],[N.l-3.4,3]])k.ventanal(N,u,w,y+.15,3,.05,1)
 if(n)k.verde(N,2,N.l*.6,y+alto,.9,-1.3,-.3)
 yield
 k.juntas(E,0,E.l,y+.4,y+11,4.5);k.franja(E,E.l-4.6,4,y+9.6,1.4,.03,vidrio,n?'glass':'solid')
 yield
}
// Techo de lucernarios en pirámide sobre la bodega y fachadas blancas con ventana corrida.
function* campus(k){
 const {n}=k,y=k.h(-1467,-268),alto=5.4,blanco='#e3e2dd'
 k.cuerpo(oficinas,y-1,y+alto,blanco,'#9b9e9e')
 yield
 for(let i=0;i<oficinas.length;i++){
  const e=lado(oficinas,i);if(e.l<5)continue
  k.caja(e,-.2,e.l+.4,y+alto,.4,-.3,.35,'#f1f0ec')
  if(n&&e.l>8)k.ventanal(e,1.5,e.l-3,y+1.5,1.5,.05,1.8)
  if(i%6===5)yield
 }
 // Las dos esquinas del costado oriental dan los ejes de la cuadrícula: 4 por 3 pirámides.
 const e=eje([-1398.5,-341.8],[-1435.2,-295.7]),A=14.4,B=13.6
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){
  const q=[[i*A,j*B],[(i+1)*A,j*B],[(i+1)*A,(j+1)*B],[i*A,(j+1)*B]].map(([u,v])=>p(e,u+.6,-v-.6)),c=p(e,(i+.5)*A+.6,-(j+.5)*B-.6)
  for(let t=0;t<4;t++){
   const r=[q[t],q[(t+1)%4],c],h=[y+alto,y+alto,y+alto+2.6];if(area(r)>0){r.reverse();h.reverse()}
   k.b.face('solid',r.map((a,m)=>k.pos(a,h[m])),t%2?'#d4d6d5':'#8e9396',[0,0,1,0,.5,1])
  }
 }
 yield
}
function* bodega(k){
 const y=k.h(-1385,-280)
 k.cuerpo(taller,y-1,y+4.2,'#e3e2dd','#4b5f9c')
 yield
}
const contiene=([x,z],r)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
// Adoquín rojo con cintas grises, bancas y aros para bicicletas.
function* piso(k){
 const {n,altura,b}=k
 k.ground(plazoleta,.19,'#cfaea2','pavers',true)
 yield
 if(!n)return
 const e=eje([-1394.2,-210.3],[-1347.1,-174.7]),paso=2
 for(const [dir,largo,ancho] of [[0,62,8],[1,46,9]])for(let c=0;c<8;c++){
  let ini=null
  for(let s=0;s<=largo;s+=paso){
   const q=dir?p(e,c*ancho+3,-s):p(e,s,-c*ancho-3),adentro=contiene(q,plazoleta)
   if(adentro)ini??=q
   if(ini&&(!adentro||s+paso>largo)){const f=dir?p(e,c*ancho+3,-s+paso):p(e,s-paso,-c*ancho-3);if(hypot(f[0]-ini[0],f[1]-ini[1])>1)k.strip(ini,f,.45,.2,'#8d8a86','solid',true);ini=null}
  }
  if(c%3===2)yield
 }
 for(const [x,z,a] of bancas){
  const h=altura(x,z);k.box([x,z],h+.52,2.1,.1,.5,'#b9b1a2',a)
  for(const s of [-.75,.75])k.box([x+Math.cos(a)*s,z+Math.sin(a)*s],h+.15,.16,.4,.42,'#8f8a80',a)
 }
 if(n===2)for(let i=0;i<5;i++){
  const [x,z]=p(e,30+i*1.1,-2.4)
  for(const s of [-.35,.35])b.rod('solid','#3f4446',[x+s*.8,.15,z-s*.6],[x+s*.8,.95,z-s*.6],.03,.03,5)
  b.rod('solid','#3f4446',[x-.28,.95,z+.21],[x+.28,.95,z-.21],.03,.03,5)
 }
 yield
}
// Trazos de los letreros, en alturas de la letra: minúsculas del teatro y mayúsculas del supermercado.
const trazos={
 l:[.62,[[.12,1.45],[.12,0],[.45,0]]],i:[.4,[[.12,1],[.12,0]],[[.12,1.25],[.12,1.42]]],
 a:[.92,[[.05,1],[.55,1],[.68,.85],[.68,0]],[[.68,.6],[.12,.6],[.02,.48],[.02,.12],[.12,0],[.68,0]]],
 c:[.84,[[.62,1],[.14,1],[.02,.85],[.02,.15],[.14,0],[.62,0]]],
 s:[.8,[[.55,1],[.1,1],[.02,.88],[.02,.62],[.12,.52],[.48,.48],[.56,.38],[.56,.12],[.48,0],[0,0]]],
 t:[.7,[[.2,1.4],[.2,.14],[.32,0],[.52,0]],[[0,1],[.5,1]]],
 e:[.88,[[.02,.52],[.64,.52],[.64,.86],[.52,1],[.14,1],[.02,.86],[.02,.14],[.14,0],[.6,0]]],
 n:[.9,[[.04,0],[.04,1]],[[.04,.84],[.18,1],[.52,1],[.66,.84],[.66,0]]],
 r:[.62,[[.04,0],[.04,1]],[[.04,.78],[.2,1],[.46,1]]],
 o:[.9,[[.14,0],[.02,.14],[.02,.86],[.14,1],[.54,1],[.66,.86],[.66,.14],[.54,0],[.14,0]]],
 O:[1.42,[[.36,.13],[.15,.3],[.15,.7],[.36,.87],[.86,.87],[1.07,.7],[1.07,.3],[.86,.13],[.36,.13]]],
 L:[.92,[[.15,1],[.15,0]],[[.03,.13],[.8,.13]]],I:[.42,[[.15,1],[.15,0]]],
 M:[1.4,[[.15,0],[.15,1]],[[.2,.95],[.6,.25],[1,.95]],[[1.06,1],[1.06,0]]],
 P:[1.08,[[.15,0],[.15,1]],[[.1,.87],[.72,.87],[.86,.74],[.86,.52],[.72,.4],[.2,.4]]],
 C:[1.16,[[1,.84],[.36,.87],[.15,.7],[.15,.3],[.36,.13],[.98,.13]]],
 B:[1.04,[[.15,.02],[.15,.98]],[[.1,.9],[.66,.9],[.8,.78],[.8,.62],[.66,.52],[.2,.52]],[[.6,.52],[.76,.5],[.87,.38],[.87,.22],[.74,.1],[.1,.1]]],
 V:[1.12,[[.1,1],[.55,.06],[1,1]]],
 A:[1.15,[[.12,0],[.55,.95],[.98,0]],[[.32,.26],[.78,.26]]]
}
// Las minúsculas que acompañan a una mayúscula miden 0,7 de su alto.
const escalaDe=(texto,q)=>/[A-Z]/.test(texto)&&/[a-z]/.test(q)?.7:1
// Escribe con barras sobre la fachada; devuelve el largo.
function letrero(k,e,texto,u,y,alto,trazo,v,c,inclina=0,aire=0){
 for(const q of texto){
  const al=alto*escalaDe(texto,q),grueso=trazo*alto/al
  const [ancho,...lineas]=trazos[q]
  for(const l of lineas)for(let i=1;i<l.length;i++){
   const P=([a,t])=>[u+(a+t*inclina)*al,y+t*al],[a,d]=[P(l[i-1]),P(l[i])],L=hypot(d[0]-a[0],d[1]-a[1]),x=(d[0]-a[0])/L*grueso*al*.32,z=(d[1]-a[1])/L*grueso*al*.32
   // El trazo se alarga un poco en cada punta para cerrar las esquinas.
   k.barra(e,[a[0]-(i>1?x:0),a[1]-(i>1?z:0)],[d[0]+(i<l.length-1?x:0),d[1]+(i<l.length-1?z:0)],grueso*al,v,v+.05,c)
  }
  u+=ancho*al+aire
 }
}
const largoLetrero=(texto,al)=>[...texto].reduce((t,q)=>t+trazos[q][0]*al*escalaDe(texto,q),0)

const ladrillo='#a65f45',gris='#8b857a',cemento='#a8a08f',azul='#1c2a63',marron='#4a2f33',vino='#8a2342',piedra='#a89a82'
function* salaTeatro(k){
 const {n}=k,y=k.h(-1054,-262),F=eje(oriente,occidente),E=lado(piedra47,0),R=lado(ladrillo47,0)
 k.cuerpo(teatro,y-1,y+11.3,ladrillo,techo,n?'brick':'solid')
 k.cuerpo(escenario,y-1,y+14.4,ladrillo,techo,n?'brick':'solid')
 k.cuerpo(piedra47,y-1,y+7.6,piedra,techo,n?'cement':'solid')
 k.cuerpo(ladrillo47,y-1,y+6.2,ladrillo,techo,n?'brick':'solid')
 yield
 // Primer piso en concreto, un paño por tramo de la curva, y cornisas.
 for(let i=0;i<8;i++){
  const e=lado(teatro,i)
  k.franja(e,0,e.l,y-.3,4.3,.03,cemento,n?'cement':'solid')
  k.caja(e,-.03,e.l+.06,y+4,.28,-.1,.34,cemento,n?'cement':'solid');k.caja(e,-.03,e.l+.06,y+11.2,.3,-.3,.12,cemento)
 }
 // Lo que sigue va sobre la cuerda, delante de la curva: v es la flecha en ese punto.
 const flecha=u=>4*(u/F.l)*(1-u/F.l)
 // Valla de la obra en cartel, con marco: composición inventada, sin nombres.
 k.caja(F,3.2,12.4,y+5.7,4.6,.6,1.12,'#e9e8ea')
 if(n){
  k.figura(F,[[3.2,y+9],[3.2,y+10.3],[6,y+10.3]],1.14,'#d3262f')
  k.franja(F,3.2,4.9,y+5.95,.42,1.14,'#26262b');k.franja(F,9.6,3.2,y+6.35,.32,1.14,'#e3b423')
  for(const [a,c] of [[[5.2,y+9.9],[5.2,y+7.4]],[[5.2,y+7.4],[7.4,y+7.4]],[[7.4,y+6],[7.4,y+10.2]],[[7.4,y+8.2],[10,y+8.2]]])k.barra(F,a,c,.1,1.12,1.15,'#e3b423')
  // Sofá y elenco en siluetas.
  k.caja(F,11.1,2.9,y+8.3,.75,1.1,1.16,'#2a1d1f')
  for(const [u,t,al,c] of [[4.2,7,1.5,'#6c5b45'],[9.7,7.3,1.3,'#4c1f24'],[10.5,7.3,1.2,'#5b4a3a'],[11.5,8.5,1.1,'#b81f2b'],[12.3,8.6,1,'#2f3f8a'],[13,8.6,1.05,'#2b2b30'],[14.6,7,2,'#24252a']]){
   k.figura(F,[[u-.26,y+t],[u+.26,y+t],[u+.17,y+t+al*.78],[u-.17,y+t+al*.78]],1.17,c)
   k.figura(F,[[u-.12,y+t+al*.8],[u+.12,y+t+al*.8],[u+.12,y+t+al],[u-.12,y+t+al]],1.17,'#c99a7c')
  }
 }
 yield
 for(const u of [.75,F.l-.95]){k.caja(F,u-.25,.5,y+4.95,5.9,-.1,flecha(u)+.12,azul);if(n)k.caja(F,u-.32,.64,y+10.85,.12,-.1,flecha(u)+.2,cemento)}
 // Vitrina, entrada de puertas de madera y taquilla, de oriente a occidente.
 k.caja(F,.4,4.6,y,3.75,.1,.86,negro);k.franja(F,.5,4.4,y+.12,3.5,.88,vidrio,n?'glass':'solid')
 k.caja(F,5.9,5.8,y,2.65,.1,1.05,'#1c1613');k.caja(F,5.9,5.8,y+2.65,1.25,.1,1.08,'#b5a88f',n?'cement':'solid')
 k.caja(F,12.6,3.3,y+1,1.9,.1,.92,'#c9cdc8');k.caja(F,12.5,3.5,y+2.95,1,.1,1,'#2c7a50')
 if(n){
  for(let i=0;i<=5;i++)k.caja(F,.5+i*.86,.08,y+.1,3.55,.86,.94,negro)
  k.caja(F,.5,4.4,y+2.55,.09,.86,.95,negro)
  for(let i=0;i<5;i++){
   const u=6.15+i*1.1
   k.caja(F,u,1.04,y+.02,2.55,1.02,1.12,'#9a6438');k.franja(F,u+.2,.64,y+.35,2,1.13,vidrio,'glass')
  }
  k.caja(F,12.6,3.3,y+2.6,.3,.9,.96,'#b92b35')
  for(let i=1;i<5;i++)k.franja(F,12.7,3.1,y+1+i*.32,.03,.93,'#8f9490')
  for(const [u,c] of [[13.7,'#c0392f'],[14.4,'#e9d9c4'],[15.1,'#c05a7a']])k.figura(F,[[u-.28,y+3.05],[u+.28,y+3.05],[u+.16,y+3.7],[u-.16,y+3.7]],1.02,c)
  k.caja(F,16.4,.75,y+1,1.25,.1,flecha(16.7)+.1,'#c86f90')
  // Barras de luz sobre el techo.
  for(const u of [6,9.1,12.2]){k.caja(F,u-.03,.06,y+11.4,1.1,-.6,-.54,negro);k.caja(F,u-.2,.4,y+12.45,.12,-.6,-.2,negro)}
 }
 yield
 // Rótulo de letras metálicas sobre las puertas (fotos de calle, feb 2025).
 if(n===2){
  const u=7.25,negra='#3a3027'
  letrero(k,F,'la',u,y+2.8,.24,.21,1.09,negra,0,.07);letrero(k,F,'castellana',u+.68,y+2.8,.24,.21,1.09,negra,0,.07)
  letrero(k,F,'teatronacional',u+.62,y+3.34,.2,.19,1.09,negra)
  // Emblema en abanico a la izquierda.
  for(const [x,t] of [[-.15,.13],[0,.2],[.15,.13]])k.figura(F,[[u+.42,y+3.33],[u+.42+x+.07,y+3.38+t],[u+.42+x,y+3.44+t],[u+.42+x-.07,y+3.38+t]],1.1,'#3a3027')
 }
 yield
 // Bloque gris de la esquina con su cartel vertical.
 const B=lado(ladrillo47,1)
 k.caja(B,0,B.l,y-.5,9.1,-4,0,gris,n?'cement':'solid')
 k.caja(B,.55,2.6,y+2.7,5.2,0,.1,'#1b1620')
 if(n){k.franja(B,.75,2.2,y+3.7,1.5,.12,'#8c3a2c');for(let i=0;i<6;i++)k.figura(B,[[.85+i*.36,y+3.6],[1.1+i*.36,y+3.6],[1.06+i*.36,y+4.7],[.9+i*.36,y+4.7]],.13,['#d98a3a','#c33b57','#3f8f8a','#e0c04c','#7a3f8f','#d06a3a'][i])
  k.franja(B,.75,2.2,y+6.4,.6,.12,'#c9c4cf');k.franja(B,.55,2.6,y+2.7,.35,.12,'#e4e0e2')}
 // Carrera 47: muro de piedra con enrejado, ventanas bajas y entrada de servicio.
 if(n){
  k.caja(E,4.3,4.1,y+2.7,3.1,0,.12,'#3a3a38')
  for(let i=0;i<5;i++)for(let j=0;j<4;j++)k.franja(E,4.45+i*.78,.66,y+2.82+j*.74,.62,.13,'#c4b79d')
  for(let i=0;i<3;i++)k.ventanal(R,1.2+i*1.6,1.2,y+3.1,1.1,.04,.6)
  k.caja(R,7.4,8.4,y-.3,5,-.1,.3,piedra,'cement');k.caja(R,9.8,2.6,y,4.4,0,.36,negro)
 }
 // Ventanitas azules en lo alto del escenario.
 if(n)for(const i of [0,2])for(let j=0;j<5;j++){const e=lado(escenario,i);k.franja(e,1.6+j*2.9,.6,y+12.9,.6,.03,'#2c3f78');if(i)k.franja(e,1.6+j*2.9,.6,y+10.9,.6,.03,'#2c3f78')}
 const O=lado(escenario,1)
 if(n)for(let j=0;j<5;j++)k.franja(O,1.8+j*3,.6,y+13,.6,.03,'#2c3f78')
 yield
}
function* localesPlazoleta(k){
 const {n}=k
 // Restaurante de alero marrón al lado del teatro.
 {const y=k.h(-1068,-257),e=lado(restaurante,0),w=lado(restaurante,1)
  k.cuerpo(restaurante,y-1,y+3.9,marron,'#6d6764')
  k.caja(e,2.2,e.l-2.2,y+3,1.3,-3,.9,marron);k.caja(w,-.9,14,y+3,1.3,-3,.5,marron)
  k.caja(e,3,e.l-3.4,y+2.75,.42,.85,1.15,vino)
  k.ventanal(e,2.6,e.l-3,y+.35,2.35,.05,1.5);k.ventanal(w,.5,12,y+.35,2.35,.05,1.5)
  if(n===2){for(let u=3.1;u<e.l-.5;u+=.3)k.franja(e,u,.05,y+2.76,.4,1.16,'#6d1a33')
   for(let t=.4;t<2.8;t+=.3)k.franja(e,0,2.2,y+t,.03,.02,'#33201f')}
  if(n)for(const u of [.6,1.5])k.caja(e,u,.45,y+3.9,1.3,-2.4,-1.95,'#8d8c88')
  yield}
 // Supermercado: marco rojo, celosía, vitrinas y losa volada.
 {const y=k.h(-1113,-250),rojo='#cf2b33',N=lado(mercado,0),E=lado(mercado,3)
  k.cuerpo(mercado,y-1,y+5.1,'#d9d6cf',techo)
  for(const e of [N,E])k.caja(e,-.3,e.l+.6,y+5.1,.45,-5,2.1,losa,n?'cement':'solid')
  k.caja(N,4,N.l-4,y+3.55,1.4,-.1,.3,rojo);k.caja(N,N.l-.9,.9,y-.3,3.9,-.1,.3,rojo);k.caja(E,E.l-9,9,y+3.55,1.4,-.1,.3,rojo)
  k.franja(N,4,N.l-4.9,y+2.5,1.05,.05,'#3b2a24')
  if(n===2)for(let t=2.55;t<3.5;t+=.16)k.caja(N,4,N.l-4.9,y+t,.06,.05,.14,'#6b5142')
  for(const [u,w] of [[5,8.6],[14.4,3.6],[18.4,3.8]])k.ventanal(N,u,min(w,N.l-1.2-u),y+.35,2.05,.06,1.7)
  k.ventanal(E,E.l-8.4,7.6,y+.35,2.3,.05,1.9)
  yield
  if(n){
   // Llama azul en su aro blanco y nombre en mayúsculas inclinadas.
   const al=.84,u=N.l-3-largoLetrero('OLIMPICA',al)-.2,cx=u-1,cy=y+4.24,aro=(r,q)=>Array.from({length:q},(_,i)=>[cx+r*Math.cos(2*PI*i/q),cy+r*Math.sin(2*PI*i/q)])
   k.figura(N,aro(.62,n===2?20:10),.32,'#f1efec');k.figura(N,aro(.45,n===2?16:8),.33,rojo)
   k.figura(N,[[cx-.4,cy-.42],[cx+.4,cy-.42],[cx+.47,cy-.05],[cx+.28,cy+.22],[cx+.1,cy+.02],[cx+.12,cy+.66],[cx-.25,cy+.3],[cx-.46,cy-.05]],.34,'#2b3b96')
   k.figura(N,[[cx-.18,cy-.42],[cx+.18,cy-.42],[cx+.13,cy-.12],[cx,cy+.08],[cx-.13,cy-.12]],.35,rojo)
   letrero(k,N,'OLIMPICA',u,cy-al/2,al,.26,.31,'#f1efec',.2)
  }
  yield}
}
function* esquinaBanco(k){
 const {n}=k,y=k.h(-1215,-223),C=lado(banco,0),N=lado(banco,1),rojo='#d7262e'
 k.cuerpo(banco,y-1,y+7.6,'#a3a5a8',techo)
 k.juntas(C,0,5.8,y+.7,y+7.5,.95)
 k.caja(C,5.8,C.l-5.8,y-.3,7.8,-.1,.25,'#c3ab98',n?'cement':'solid');k.caja(N,-.2,5.5,y-.3,7.8,-.1,.25,'#c3ab98',n?'cement':'solid')
 k.franja(C,7.8,2.4,y+.1,5.6,.28,negro,n?'glass':'solid');k.franja(N,1.6,2.4,y+.1,5.6,.28,negro,n?'glass':'solid')
 k.ventanal(N,6.4,N.l-7.4,y+.6,2.6,.05,1.4)
 k.caja(C,-.1,C.l+.5,y+5.75,1.05,-.1,.45,rojo);k.caja(N,-.45,N.l*.75,y+5.75,1.05,-.1,.45,rojo)
 k.franja(C,0,5.8,y-.2,.7,.03,'#2b3038')
 yield
 if(n===2)for(const e of [C,N]){
  const cx=.95,cy=y+6.28,blanco='#f6f4f2'
  k.figura(e,Array.from({length:18},(_,i)=>[cx+.4*Math.cos(i*PI/9),cy+.4*Math.sin(i*PI/9)]),.47,'#24469a')
  k.barra(e,[cx-.24,cy+.04],[cx-.06,cy-.18],.12,.47,.5,blanco);k.barra(e,[cx-.08,cy-.18],[cx+.36,cy+.3],.12,.47,.5,blanco)
  let u=1.6
  for(const q of ['Banco','AV','Villas']){letrero(k,e,q,u,cy-.21,.4,.17,.47,blanco,.16);u+=largoLetrero(q,.4)+.2}
  letrero(k,e,'AVAL',e.l*(e===C?1:.75)-1.7,cy-.17,.27,.17,.47,blanco)
  yield
 }
 yield
}
export function* dibujar(b,t,n,_d,altura,T){
 const k=util(b,altura,T,n)
 if(t.id==='-5_0'){yield* esquina(k);yield* frentePlazoleta(k);yield* esquinaBanco(k);yield* piso(tools(b,altura,T,n))}
 if(t.id==='-5_-1'){yield* sala(k);yield* bodega(k)}
 if(t.id==='-6_-1')yield* campus(k)
 if(t.id==='-4_-1')yield* salaTeatro(k)
 if(t.id==='-4_0')yield* localesPlazoleta(k)
}
// El edificio de enfrente llega más al andén de la 95 Bis que las huellas del catastro.
export function murosInstitucionales(id,rect){
 for(const [r,i,u,w,v0,v1] of materas)if((r===torre)===(id==='-5_0')&&(id==='-5_0'||id==='-5_-1')){
  const e=lado(r,i),[x,z]=p(e,u+w/2,(v0+v1)/2);rect(x,z,w,v1-v0+.1,atan2(e.dz,e.dx),0,false)
 }
 if(id!=='-5_0')return
 for(const [x,z,a] of bancas)rect(x,z,2.1,.5,a,0,false)
 const e=lado(anexo,3),[x,z]=p(e,e.l/2,-2)
 rect(x,z,e.l,4,atan2(e.dz,e.dx),0,false)
}
