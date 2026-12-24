// El Virrey con la 15. X crece hacia los cerros y Z hacia el sur.
// Las plazas peatonales continúan sobre la quebrada entre las dos bocas.
import {T,mats} from './render.js'
import {caiVirrey,obstaculosCaiVirrey} from './caiVirrey.js'
import {esquinasVirrey,reemplazosEsquinas} from './esquinasVirrey.js'
import {surVirrey,reemplazosSur,murosSurVirrey} from './surVirrey.js'
import {farol} from './farolesVirrey.js'
import {letrero} from './caiVirrey.js'
import {plazas,antepechos,pasoGris,rampaGris,rutasPlaza,farolesPlaza,postes,contenedores,cestas,bebedero,bancas,bicicletero,
 quioscoPlaza,letreroRio,tablero,via,altosVia,dentro} from './plazasVirrey.js'
export {farolesPlaza}
export {obstaculosCaiVirrey}
const {PI,cos,sin,hypot,ceil,floor,max,min,abs}=Math
export const reemplazosParque=new Set([3311831,...reemplazosEsquinas,...reemplazosSur])
const escultura=[111.7,450.8]
const semaforos=[[88.18,444.35,1],[100.96,444.2,-1]]
function suelo(b,x,z,X,Z,y,m,c,escala=1){
 const n=ceil((X-x)/3),l=ceil((Z-z)/3)
 for(let i=0;i<n;i++)for(let j=0;j<l;j++){
  const a=x+(X-x)*i/n,e=x+(X-x)*(i+1)/n,d=z+(Z-z)*j/l,h=z+(Z-z)*(j+1)/l
  b.face(m,[[a,y,d],[a,y,h],[e,y,h],[e,y,d]],c,[a,d,a,h,e,h,e,d].map(t=>t/escala))
 }
}
// Recortar la plaza por una cuadrícula de 3 m para que siga el relieve de la celda.
function recorta(r,k,v,s){
 const q=[]
 for(let i=0;i<r.length;i++){
  const A=r[i],B=r[(i+1)%r.length],a=(A[k]-v)*s,e=(B[k]-v)*s
  if(a>=0)q.push(A)
  if(a>0&&e<0||a<0&&e>0){const t=a/(a-e);q.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t])}
 }
 return q
}
const area=r=>r.reduce((s,[x,z],i)=>{const [X,Z]=r[(i+1)%r.length];return s+x*Z-X*z},0)/2
function* losa(b,plaza,y,m,c,escala,paso=3){
 const xs=plaza.map(p=>p[0]),zs=plaza.map(p=>p[1]),x0=min(...xs),z0=min(...zs)
 const nx=ceil((max(...xs)-x0)/paso),nz=ceil((max(...zs)-z0)/paso)
 for(let i=0;i<nx;i++){
  const franja=recorta(recorta(plaza,0,x0+i*paso,1),0,x0+(i+1)*paso,-1)
  for(let j=0;j<nz&&franja.length>2;j++){
   const r=recorta(recorta(franja,1,z0+j*paso,1),1,z0+(j+1)*paso,-1)
   if(r.length<3||abs(area(r))<.004)continue
   const caras=r.length===4&&abs(abs(area(r))-paso*paso)<.01?[[0,1,2,3]]:T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])
   for(const f of caras){
    const q=f.map(k=>r[k])
    if(abs(area(q))<.002)continue
    if(area(q)>0)q.reverse()
    b.face(m,q.map(([x,z])=>[x,y,z]),c,q.flatMap(([x,z])=>[x/escala,z/escala]))
   }
  }
  if(i%4===3)yield
 }
}
function* superficies(b,n,arboles){
 for(const p of plazas)yield* losa(b,p,.245,'ladrilloVirrey',0xe6edf0,4.8)
 const [x0,z0,x1,z1]=pasoGris
 suelo(b,x0,z0,x1,z1,.256,'paving',0xc3c0b0,1.6)
 yield
 // Baldosa gris de transición. El ancho del andén cambia con la curvatura de la 15.
 for(const lado of [-1,1]){
  // Al occidente la losa sigue hasta la Calle 87, frente a las floristerías.
  const fin=lado===-1?528:494,orilla=t=>lado===1?104.8:t>=494?84.3:82.3,borde=t=>94.8+(t-455.9)/30+lado*5.51
  for(let j=0;j<(fin-434)/2;j++){
   const z=434+j*2,x=orilla(z)
   const punto=(t,f)=>{
    return [x+(borde(t)-x)*f,.248+.058*f,t]
   }
   const r=[punto(z,0),punto(z+2,0),punto(z+2,1),punto(z,1)]
   if(lado===1)r.reverse()
   b.face('paving',r,0xbacbde,r.flatMap(([a,,h])=>[a/3.5,h/3.5]))
  }
  yield
  if(n<2)continue
  // Losas de un metro con pasto en las juntas, como se ven desde la calle.
  const punto=(t,f,y=.004,x=orilla(t))=>[x+(borde(t)-x)*f,.248+.058*f+y,t]
  const raya=(a,e,f,g)=>{
   const x=orilla(a),q=[punto(a,f,.004,x),punto(e,f,.004,x),punto(e,g,.004,x),punto(a,g,.004,x)]
   b.face('solid',lado===1?q.reverse():q,0x565b4a)
  }
  for(let t=434.5;t<fin;t++)raya(t,t+.024,0,1)
  for(let k=1;k<7;k++)for(let t=434;t<fin;t+=4)raya(t,min(t+4,fin),k/7,k/7+.0035)
  if(lado===-1)for(let t=rampaGris[0];t<rampaGris[1]-.01;t+=1.25){
   const q=[punto(t,.27,.009),punto(t+1.25,.27,.009),punto(t+1.25,1,.009),punto(t,1,.009)]
   b.face('paving',q,0xa9adad,q.flatMap(([a,,h])=>[a/1.6,h/1.6]))
  }
  yield
 }
 if(!n)return
 // Alcorques de los árboles del censo que crecen dentro del ladrillo.
 for(const [x,z,h] of arboles){
  if(h<3||!plazas.some(p=>dentro(p,x,z)))continue
  for(let j=0;j<16;j++){
   const p=(t,r,y)=>[x+r*cos(t*PI/8),y,z+r*sin(t*PI/8)]
   b.face('solid',[[x,.26,z],p(j+1,.96,.26),p(j,.96,.26)],0x505942)
   b.face('solid',[p(j,.96,.32),p(j+1,.96,.32),p(j+1,1.12,.32),p(j,1.12,.32)],j%3?0x989889:0xa7a697)
   b.face('solid',[p(j,1.12,.23),p(j,1.12,.32),p(j+1,1.12,.32),p(j+1,1.12,.23)],0x6b7065)
  }
  yield
 }
}
// Señalización plana. Para las curvas se interpolan las normales de la línea
// central, de modo que las dos orillas no se separan en cada junta.
function* ruta(b,r,n,asfalto){
 const ejes=r.slice(1).map(([x,z],i)=>{
  const a=x-r[i][0],h=z-r[i][1],l=hypot(a,h)
  return [a/l,h/l,l]
 })
 for(let i=0;i<ejes.length;i++){
  const [u,v,l]=ejes[i],[x,z]=r[i]
  function p(s,d,y){
   const [U,V]=ejes[s<l*.5?i-1:i+1]||ejes[i]
   const f=(1-2*Math.min(s,l-s)/l)/(1+u*U+v*V)
   return [x+u*s-d*(v+(V-v)*f),y,z+v*s+d*(u+(U-u)*f)]
  }
  const banda=(a,e,d,h,y,c,m='paint')=>b.face(m,[p(a,h,y),p(e,h,y),p(e,d,y),p(a,d,y)],c,
   [a/3,h/3,e/3,h/3,e/3,d/3,a/3,d/3])
  const gris=i<asfalto
  for(let j=0;j<ceil(l/2);j++){
   const a=j*2,e=Math.min(l,a+2)
   if(gris)banda(a,e,-1.24,1.24,.264,0x828c90,'old')
   if(n)banda(a,Math.min(e,a+1.08),-.037,.037,.283,0xd2a744)
  }
  for(const k of [-1,1]){
   if(gris)banda(0,l,k*1.21-.046,k*1.21+.046,.281,0xe7e5d7)
   else for(let j=0;j<Math.ceil(l/.55);j++){
    const a=j*l/Math.ceil(l/.55),e=(j+1)*l/Math.ceil(l/.55)
    banda(a,e,k*1.21-.123,k*1.21+.123,.282,j%2?0xf4f3e6:0x353b40)
   }
  }
  yield
 }
}
function* demarcar(b,n){
 yield* ruta(b,rutasPlaza[0],n,4)
 yield* ruta(b,rutasPlaza[1],n,1)
 const blanco=0xe9e7dc
 // Cebra y franja verde al lado de la intersección de las dos ciclorrutas.
 suelo(b,89.35,446.15,99.54,448.82,.217,'paint',0x75906c)
 for(let k=0;k<12;k++){
  const x=89.47+k*.846
  suelo(b,x,442.07,x+.43,445.23,.222,'paint',blanco)
  for(const z of [446.14,448.62])suelo(b,x,z,x+.43,z+.18,.224,'paint',blanco)
 }
 suelo(b,89.62,450.02,99.6,450.33,.226,'paint',blanco)
 yield
}
function bicicleta(b,x,z,a,y){
 const p=(s,d)=>[x+s*cos(a)-d*sin(a),y,z+s*sin(a)+d*cos(a)]
 const trazo=(u,v,U,V)=>{
  const w=.025/hypot(u-U,v-V),h=(V-v)*w,k=(u-U)*w
  b.face('paint',[p(u+h,v+k),p(u-h,v-k),p(U-h,V-k),p(U+h,V+k)],0xf2f1e7)
 }
 for(const s of [-.43,.43])for(let i=0;i<12;i++){
  const t=i*PI/6,q=t+PI/6
  trazo(s+.205*cos(t),.205*sin(t),s+.205*cos(q),.205*sin(q))
 }
 for(const l of [[-.43,0,-.17,.26],[-.17,.26,.025,0],[.025,0,-.43,0],[-.17,.26,.27,.26],[.27,.26,.025,0],[.43,0,.23,.36],[.23,.36,.35,.4],[-.3,.32,-.12,.32],[.92,0,1.91,0],[1.63,.17,1.91,0],[1.63,-.17,1.91,0]])trazo(...l)
}
// Dos soportes rojizos y láminas plegadas. La sección de cada pliegue
// se curva en profundidad, con su reverso y el canto de acero expuestos.
function* piezaRoja(b,n){
 const [x,z]=escultura
 const p=(a,y,d)=>[x+.89*a+.456*d,y,z-.456*a+.89*d]
 const cara=(q,c)=>b.face('solid',q,c)
 b.box('solid',0xb83f30,x,5.33,z,1.08,5.95,1.08,-.474)
 for(const k of [-1,1])for(const h of [-1,1]){
  const u=k*.7,v=h*.7
  b.box('solid',0xb54330,...p(u,1.34,v),.82,2.22,.79,-.474)
  b.box('steel',0x744037,...p(u,.29,v),.93,.1,.9,-.474)
  const pasos=n===2?8:n?4:2
  for(let j=0;j<4;j++){
   const y=2.39+j*1.48,t=j%2?1:-1
   function borde(i,l,d=0){
    const a=i/pasos,f=.62*sin(PI*a),r=a*1.48
    return p(u+k*(l*.41+(t>0?f:-f*.74)-d),y+r,v+h*(l*.4+(t<0?f:-f*.74)+d))
   }
   // Cerrar el canto y dar espesor a la lámina para evitar dos caras coincidentes.
   const anillo=i=>[borde(i,-1),borde(i,1),borde(i,1,.17),borde(i,-1,.17)]
   const exterior=(q,c)=>cara(k*h>0?q.reverse():q,c)
   for(let i=0;i<pasos;i++){
    const A=anillo(i),B=anillo(i+1)
    for(let l=0;l<4;l++){
     const m=(l+1)%4
     exterior([A[l],B[l],B[m],A[m]],l%2?0x933126:l===2?0xb83d28:0xd34d36)
    }
   }
   if(!j)exterior(anillo(0).reverse(),0x8e362d)
   if(j===3)exterior(anillo(pasos),0xd3563c)
  }
  yield
 }
}

function* portales(b,n){
 // Antepechos de ladrillo con remate de sardinel y dos tubos verdes sobre parales.
 for(const muro of antepechos)for(let i=1;i<muro.length;i++){
  const [x,z]=muro[i-1],[X,Z]=muro[i],l=hypot(X-x,Z-z),a=Math.atan2(Z-z,X-x),u=(X-x)/l,v=(Z-z)/l,c=[(x+X)/2,(z+Z)/2]
  b.box('solid',0x8f5847,c[0],.29,c[1],l+.4,.62,.4,a)
  if(!n)continue
  if(n===2)for(let k=0,m=ceil(l/.27);k<m;k++)b.box('solid',[0xa96c58,0xb37764,0x9e614f][k*7%3],x+u*(k+.5)*l/m,.655,z+v*(k+.5)*l/m,l/m-.018,.12,.52,a)
  else b.box('solid',0xaa6d59,c[0],.655,c[1],l+.4,.12,.52,a)
  for(const h of [1.02,1.36])b.rod('steel',0x2b5247,[x,h,z],[X,h,Z],.034,.034,6)
  for(let k=0,m=ceil(l/1.5);k<=m;k++)b.rod('steel',0x2b5247,[x+(X-x)*k/m,.7,z+(Z-z)*k/m],[x+(X-x)*k/m,1.38,z+(Z-z)*k/m],.038,.038,6)
  yield
 }
}
function* muebles(b,n){
 for(const [x,z] of postes){
  // Tubo verde oscuro con base y remate.
  b.rod('solid',0x27443c,[x,.2,z],[x,1.02,z],.075,.062,8)
  b.rod('solid',0x1f3630,[x,.2,z],[x,.3,z],.1,.09,8)
  b.rod('solid',0x31564b,[x,1.02,z],[x,1.06,z],.066,.03,8)
 }
 yield
 for(const [x,z,a,concreto] of bancas){
  const P=(s,d)=>[x+s*cos(a)-d*sin(a),z+s*sin(a)+d*cos(a)]
  const pieza=(c,s,y,d,w,h,l)=>{const [X,Z]=P(s,d);b.box('solid',c,X,y,Z,w,h,l,a)}
  if(concreto){
   pieza(0xb9b6ab,0,.66,0,1.85,.14,.62);pieza(0xa5a297,0,.42,0,.7,.4,.42)
   continue
  }
  for(const t of [-.68,.68])pieza(0x8f8e84,t,.42,0,.17,.46,.51)
  for(let j=-2;j<=2;j++)pieza(j%2?0x39574b:0x426354,0,.682,j*.104,1.9,.07,.09)
 }
 // Punto de reciclaje junto al antepecho: tres canecas en su marco.
 {
  const [x,z]=contenedores
  for(const [i,c] of [0xe3e5e0,0x2f7a4a,0x2c3031].entries()){
   b.box('solid',c,x,.78,z+(i-1)*.5,.5,.92,.44)
   b.box('solid',0x3a4442,x,1.29,z+(i-1)*.5,.54,.1,.47)
   b.box('solid',0x1b2120,x+.262,1.13,z+(i-1)*.5,.012,.1,.27)
  }
  b.box('steel',0x59615f,x,.29,z,.56,.06,1.6)
 }
 {
  const [x,z]=bebedero
  b.rod('solid',0x9ba19f,[x,.22,z],[x,1.02,z],.12,.1,8)
  b.rod('steel',0xb9bfbd,[x,1.02,z],[x,1.12,z],.17,.2,10)
 }
 {
  // Arcos para bicicletas y nombre de la quebrada en el andén oriental.
  const [x,z]=bicicletero
  for(let k=-2;k<=2;k++){
   const Z=z+k*.72
   for(const s of [-.36,.36])b.rod('steel',0x8b9391,[x+s,.22,Z],[x+s,.98,Z],.027,.027,6)
   b.rod('steel',0x8b9391,[x-.36,.98,Z],[x+.36,.98,Z],.027,.027,6)
  }
 }
 {
  const [x,z]=letreroRio
  b.rod('steel',0x9da3a2,[x,.2,z],[x,2.72,z],.032,.03,6)
  for(const lado of [-1,1]){
   b.box('solid',0xe9ece9,x+lado*.018,2.5,z,.03,.42,.78)
   letrero(b,'RIO NEGRO',(u,v)=>[x+lado*.036,2.45+v,z-lado*u],.62,.125,.017,0x2b4c86,[lado,0,0])
  }
 }
 {
  // Tablero verde del parque entre las dos floristerías, sin transcribir su texto.
  const [x,z]=tablero
  for(const s of [-.42,.42])b.rod('solid',0x1e4336,[x,.2,z+s],[x,2.35,z+s],.035,.035,6)
  b.box('solid',0x1f4c3c,x,1.87,z,.05,.92,.86)
  b.box('solid',0x979b92,x,.24,z,.34,.1,1.16)
  for(const lado of [-1,1])for(let k=0;k<4;k++)b.box('solid',k?0x6f9282:0xd7ddd2,x+lado*.028,2.2-k*.2,z+.06,.006,k?.1:.07,.6)
 }
 yield
 for(const [x,z] of cestas){
  for(const t of [-.25,.25])b.rod('steel',0x38463e,[x+t,.21,z],[x+t,1.21,z],.025)
  b.rod('steel',0x777e79,[x,.43,z],[x,1.09,z],.19,.225,10)
  b.rod('solid',0x282f2e,[x,1.09,z],[x,1.12,z],.205,.205,10)
  b.rod('solid',0x96a199,[x,.91,z],[x,.98,z],.224,.225,10)
  yield
 }
}
function* pasoVirrey(b){
 // La cabecera de la cebra está en z=448.82 y la barra de parada en 450.33.
 const linea={x:94.8,z:450.33,u:0,v:-1,ancho:5.18}
 const caras=b.g?(b.g.userData.semaforos??=[]):[]
 const lineas=caras.lineas??=new Map()
 for(const [x,z,lado] of semaforos){
  b.box('solid',0xd9a644,x,.62,z,.74,.7,.75)
  for(let k=0;k<9;k++)b.rod('steel',k%2?0x252626:0xe3ae39,[x,.9+k*.39,z],[x,1.29+k*.39,z],.066)
  const cabeza=(a,h,s)=>{
   b.box('solid',0x232826,a,h,z,.34*s,.93*s,.27*s)
   for(let j=-1;j<=1;j++){
    b.box('steel',0x303531,a,h+(.126+j*.28)*s,z+.22*s,.25*s,.024,.22*s)
   }
   lineas.set(caras.length,linea)
   caras.push(a,z+.151*s,h+.28*s,0,s===1?3:4,0,-1)
  }
  cabeza(x,3.57,.77)
  b.box('solid',0x232826,x+lado*.18,2.53,z,.2,.94,.36)
  lineas.set(caras.length,linea)
  caras.push(x+lado*.285,z,2.83,lado*PI/2,2,0,-1)
  if(lado===1){
   const pts=[[0,4.4],[0,5.26],[.13,5.55],[.45,5.75],[4.26,6.17]]
   for(let j=1;j<pts.length;j++){
    const punto=([d,h])=>[x+d,h,z]
    b.rod('steel',0xd5a043,punto(pts[j-1]),punto(pts[j]),.068,.06,7)
   }
   cabeza(x+4.27,6,1)
  }
  yield
 }
 // Postes delgados del andén, con luminaria plana inclinada.
 for(const [x,z,lado] of via){
  b.box('solid',0x9b9d97,x,.3,z,.62,.05,.62)
  b.rod('solid',0x9aa09e,[x,.27,z],[x,5.5,z],.085,.062,8)
  b.rod('steel',0x5e6664,[x,5.42,z],[x+lado*.1,6.2,z],.04)
  b.rod('steel',0x5e6664,[x+lado*.1,6.2,z],[x+lado*.62,6.5,z],.035)
  b.box('solid',0x4b5250,x+lado*.98,6.62,z,.74,.09,.32)
  b.box('solid',0xe2e2d3,x+lado*.98,6.568,z,.62,.02,.26)
 }
 // Postes altos con el brazo sobre la calzada.
 for(const [x,z] of altosVia){
  b.rod('solid',0xa9aaa3,[x,.24,z],[x,10.4,z],.15,.09,9)
  b.rod('steel',0x7d8583,[x,9.6,z],[x+2.6,10.3,z],.045,.035,6)
  b.box('solid',0x565d5b,x+2.95,10.34,z,.74,.1,.3)
  b.box('solid',0xe2e2d3,x+2.95,10.283,z,.62,.02,.24)
 }
 yield
}
// Puesto metálico de revistas en el andén oriental. Persiana, expositor y marquesina.
function* quiosco(b,n){
 const [x,z]=quioscoPlaza
 b.box('solid',0x38454a,x,1.32,z,1.46,2.13,2.76)
 // Cubierta plegada en dos aguas hacia el centro, con el reverso a la vista.
 for(const k of [-1,1]){
  const A=[x-1.25,2.42,z],B=[x+1.05,2.42,z],C=[x+1.05,2.78,z+k*1.7],D=[x-1.25,2.78,z+k*1.7]
  const cara=k>0?[A,D,C,B]:[A,B,C,D]
  b.face('solid',cara,0xbfc3bd);b.face('solid',cara.map(([a,h,c])=>[a,h-.07,c]).reverse(),0x8f958f)
  b.box('solid',0xa9afa9,x-.1,2.745,z+k*1.7,2.34,.09,.06)
 }
 if(!n)return
 for(let j=-1;j<=1;j++)b.box('steel',0x808d89,x-.8,1.37,z+j*1.29,.12,2.12,.08)
 b.box('solid',0xaeaa93,x-.785,.62,z,.1,.62,2.56)
 const colores=[0xb75235,0xb2ab75,0x45908b,0x8796af,0xe5ded1,0x38526b]
 for(let i=0;i<4;i++){
  b.box('steel',0x919997,x-.91,.93+i*.316,z,.38,.033,2.53)
  for(let j=0;j<10;j++){
   const h=1.08+i*.316,Z=z-1.1+j*.24
   b.box('solid',colores[(i*7+j*5)%6],x-.93,h,Z,.08,.272,.21)
   if(n===2)b.box('solid',0xece7d6,x-.975,h+.064,Z,.01,.046,.17)
  }
  yield
 }
}
export function murosPlazoleta(rect){
 for(const muro of antepechos)for(let i=1;i<muro.length;i++){
  const [x,z]=muro[i-1],[X,Z]=muro[i]
  rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z)+.4,.5,Math.atan2(Z-z,X-x))
 }
 for(const [x,z] of farolesPlaza)rect(x,z,.25,.25)
 for(const [x,z,a,concreto] of bancas)rect(x,z,concreto?1.85:1.9,concreto?.62:.52,a)
 for(const [x,z] of cestas)rect(x,z,.51,.43)
 for(const [x,z] of semaforos)rect(x,z,.74,.75)
 for(const [x,z] of postes)rect(x,z,.15,.15)
 for(const [x,z] of [...via,...altosVia])rect(x,z,.3,.3)
 rect(...contenedores,.56,1.6)
 rect(...bebedero,.36,.36)
 rect(...bicicletero,.78,3)
 rect(...letreroRio,.1,.1)
 rect(...tablero,.3,1)
 rect(quioscoPlaza[0],quioscoPlaza[1],1.5,2.76)
 rect(74.6,453.54,.64,1.91)
 rect(75.35,454.75,.32,.32)
 murosSurVirrey(rect)
 for(const s of [-.7,.7])for(const d of [-.7,.7])
  rect(escultura[0]+.89*s+.456*d,escultura[1]-.456*s+.89*d,.86,.83,-.474)
}
export function* parqueVirrey(b,t,n,d){
 if(t.id!=='0_2')return
 yield* superficies(b,n,d[3])
 yield* portales(b,n)
 yield* piezaRoja(b,n)
 yield* caiVirrey(T,mats,b,n)
 yield* esquinasVirrey(b,t,n,d)
 yield* surVirrey(b,t,n,d)
 yield* quiosco(b,n)
 if(!n)return
 yield* demarcar(b,n)
 yield* pasoVirrey(b)
 for(const [x,z] of farolesPlaza){farol(b,x,z,0,n);yield}
 if(n===2){
  yield* muebles(b,n)
  for(const z of [454.5,467.4,479.8]){
   bicicleta(b,80.5,z,PI/2,.291);bicicleta(b,81.61,z,-PI/2,.291)
   yield
  }
  bicicleta(b,95.6,447.36,PI,.236)
 }
}
