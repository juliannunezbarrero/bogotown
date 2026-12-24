// Camino de Peregrinos a Monserrate: del portón de la Circunvalar a la basílica, 2,2 km de losa de piedra con
// 3.000 escalones. La primera parte es pura (piso y choque a pie); la segunda dibuja tramos de 40 m junto al jugador.
// Eje y peldaños: source/monserrate/sendero.mjs.
import {eje,cotaInicial,HUELLA,MEDIO,pasos} from './monserrateSenderoDatos.js'
const {abs,atan2,ceil,cos,floor,hypot,max,min,sin,PI}=Math
const n=eje.length/2,X=new Float64Array(n),Z=new Float64Array(n),S=new Float64Array(n)
for(let i=0;i<n;i++){X[i]=eje[2*i]/100;Z[i]=eje[2*i+1]/100;if(i)S[i]=S[i-1]+hypot(X[i]-X[i-1],Z[i]-Z[i-1])}
export const LARGO=S[n-1]
export {MEDIO}
// Contrahuellas: dónde está cada una, si sube o baja, y la cota de la losa que empieza ahí.
const C=new Float64Array(pasos.length),G=new Int8Array(pasos.length),Y=new Float64Array(pasos.length)
{let s=0,y=cotaInicial;pasos.forEach((p,i)=>{s+=abs(p)/100;G[i]=p<0?-1:1;y+=G[i]*HUELLA;C[i]=s;Y[i]=y})}
export const peldaños=C.length
function buscar(a,s){let i=0,j=a.length;while(i<j){const k=(i+j)>>1;if(a[k]<=s)i=k+1;else j=k}return i-1}
export function punto(s){
 const i=max(0,min(n-2,buscar(S,s))),l=S[i+1]-S[i],t=(s-S[i])/l,u=(X[i+1]-X[i])/l,v=(Z[i+1]-Z[i])/l
 return [X[i]+u*l*t,Z[i]+v*l*t,u,v]
}
// Rumbo suavizado: los bordes de la losa giran con la curva y no quiebran en cada vértice.
function seccionEn(s){
 const a=punto(max(0,s-.7)),b=punto(min(LARGO,s+.7)),[x,z]=punto(s),l=hypot(b[0]-a[0],b[1]-a[1])
 return [x,z,(b[0]-a[0])/l,(b[1]-a[1])/l]
}
export const losa=s=>{const i=buscar(C,s);return i<0?cotaInicial:Y[i]}
// Cota del pie: la losa, con cada contrahuella tendida en los 26 cm vecinos para que ni la vista ni el paso salten.
export function cotaSendero(s){
 const i=buscar(C,s);let y=i<0?cotaInicial:Y[i]
 if(i+1<C.length&&G[i+1]>0){const w=min(.26,C[i+1]-(i<0?0:C[i])),d=C[i+1]-s;if(d<w)y+=HUELLA*(1-d/w)}
 if(i>=0&&G[i]<0){const w=min(.26,(C[i+1]??LARGO)-C[i]),d=s-C[i];if(d<w)y+=HUELLA*(1-d/w)}
 return y
}
const mediaEn=s=>{let y=0;for(let k=-2;k<=2;k++)y+=losa(max(0,min(LARGO,s+k*.5)));return y/5}

// Descansos y miradores: la losa se ensancha hacia el lado que mira a la ciudad. [desde, hasta, lado (1 derecha), ancho]
export const ensanches=[[744,761,1,1.7],[974,1000,-1,2],[1121,1137,-1,2.1],[1649,1665,1,2.1],[1762,1802,1,2.3]]
const medio=(s,lado)=>{
 let m=MEDIO
 for(const [a,b,l,w] of ensanches)if(l===lado&&s>a-2&&s<b+2)m+=w*max(0,min(1,(s-a+2)/2,(b+2-s)/2))
 return m
}
export const TUNEL=[1484,1524],PORTAL=2032,REGISTRADORAS=375
// Puestos de vendedores: [metro, lado, largo, fondo, clase]. 0 artesanías bajo toldo, 1 bebidas con sombrilla, 2 caseta blanca.
export const puestos=[[978,-1,2.6,1.2,1],[983.5,-1,2.6,1.2,1],[1129,-1,4.2,1.7,2],
 [1767,1,4.2,1.25,0],[1773,1,4.2,1.25,0],[1779,1,2.4,1.2,1],[1785,1,4.2,1.25,0],[1791,1,4.2,1.25,0],[1797,1,2.4,1.2,1]]
// Lo que estorba sobre la losa: [s0,s1,d0,d1], con d hacia la derecha.
const estorbos=[
 [REGISTRADORAS-.55,REGISTRADORAS+.55,-.72,-.52],[REGISTRADORAS-.55,REGISTRADORAS+.55,.52,.72],
 ...puestos.map(([s,lado,l,fondo])=>{const m=medio(s,lado);return [s-l/2,s+l/2,...(lado>0?[m-fondo,m]:[-m,fondo-m])]})
]
const LADO=16,rejilla=new Map(),clave=(i,j)=>i*4096+j
for(let i=0;i<n-1;i++){
 const m=5
 for(let a=floor((min(X[i],X[i+1])-m)/LADO);a<=floor((max(X[i],X[i+1])+m)/LADO);a++)for(let b=floor((min(Z[i],Z[i+1])-m)/LADO);b<=floor((max(Z[i],Z[i+1])+m)/LADO);b++){
  const k=clave(a,b);if(!rejilla.has(k))rejilla.set(k,[]);rejilla.get(k).push(i)
 }
}
export const caja={x0:Infinity,x1:-Infinity,z0:Infinity,z1:-Infinity}
for(let i=0;i<n;i++){caja.x0=min(caja.x0,X[i]-5);caja.x1=max(caja.x1,X[i]+5);caja.z0=min(caja.z0,Z[i]-5);caja.z1=max(caja.z1,Z[i]+5)}
// Punto del eje más cercano: [metro, distancia con signo (derecha +), pasó del extremo], o null a más de 5 m.
export function cercano(x,z,y){
 const lista=rejilla.get(clave(floor(x/LADO),floor(z/LADO)));if(!lista)return null
 let m=5,r=null
 for(const i of lista){
  const l=S[i+1]-S[i],u=(X[i+1]-X[i])/l,v=(Z[i+1]-Z[i])/l,a=x-X[i],b=z-Z[i],t=a*u+b*v,k=max(0,min(l,t)),d=hypot(a-u*k,b-v*k)
  if(d>=m||y!==undefined&&abs(cotaSendero(S[i]+k)-y)>4)continue
  m=d;r=[S[i]+k,(b*u-a*v<0?-1:1)*d,i===0&&t<0||i===n-2&&t>l]
 }
 return r
}
export function pisoSendero(x,z,y){
 const q=cercano(x,z,y);if(!q||q[2]||abs(q[1])>medio(q[0],q[1]<0?-1:1))return null
 const h=cotaSendero(q[0]);return abs(h-y)>.45?null:h
}
export function chocaSendero(x,z,r,y){
 const q=cercano(x,z,y);if(!q||q[2])return false
 const [s,d]=q,m=medio(s,d<0?-1:1)
 if(abs(d)>m+.4+r)return false
 // Por los dos extremos se entra y se sale; a los lados hay muro o baranda.
 if(abs(d)+r>m+.02&&s>.35&&s<LARGO-.35)return true
 return estorbos.some(([a,b,c,e])=>s>a-r&&s<b+r&&d>c-r&&d<e+r)
}
export const enTunel=(x,z,y)=>{const q=cercano(x,z,y);return !!q&&q[0]>TUNEL[0]-.5&&q[0]<TUNEL[1]+.5&&abs(q[1])<MEDIO+.3}
// Metros que marcan los avisos del camino, contados desde el portón.
export const metro=(x,z,y)=>{const q=cercano(x,z,y);return q?q[0]:null}
// Sin árboles sobre la losa ni contra los muros.
export const sobreSendero=(x,z,r)=>{const q=cercano(x,z);return !!q&&abs(q[1])<medio(q[0],q[1]<0?-1:1)+r}

// ---------- Dibujo ----------
export const TRAMO=40
const PIEDRA=[0xb5a88f,0xa69b86,0xbfb097,0x9b9281,0xc4b69c,0xb09d80,0xbb9e7a,0xa3947d,0xa98a68],LOSA=[0x9c9588,0xa8a094,0x8f897d,0xaaa08d,0x98907f,0xb1a999]
const TIERRA=[0x8d6a48,0x7b5d42,0x9a7650,0x6f563f],JUNTA=0x6f695e,MADERA=0x8a7355,OSCURA=0x2f2822,GRIS=0x73777a
const azar=k=>{const s=sin(k*127.1+311.7)*43758.5453;return s-floor(s)}
export function dibujarTramo(b,k,altura){
 const s0=k*TRAMO,s1=min(LARGO,s0+TRAMO);if(s0>=s1)return
 // Cada sección se pide decenas de veces por tramo.
 const recordar=f=>{const m=new Map();return s=>{let v=m.get(s);if(v===undefined)m.set(s,v=f(s));return v}}
 const seccion=recordar(seccionEn),media=recordar(mediaEn)
 const P=(s,d,y)=>{const [x,z,u,v]=seccion(s);return [x-v*d,y,z+u*d]}
 const cara=(m,c,a,e,f,g,w=1,h=1)=>b.face(m,[a,e,f,g],c,[0,0,w,0,w,h,0,h])
 const dentro=s=>s>=s0&&s<s1,doble=(m,q,c)=>{b.face(m,q,c);b.face(m,q.slice().reverse(),c)}
 // Caja apoyada en el sistema del camino: l a lo largo, w a lo ancho.
 const bloque=(m,c,s,d,y,l,h,w,giro=0)=>{const [x,z,u,v]=seccion(s);b.box(m,c,x-v*d,y+h/2,z+u*d,l,h,w,atan2(v,u)+giro)}
 // Losas: varias por peldaño, cada una con su tono.
 const cortes=[s0];for(let i=max(0,buscar(C,s0));i<C.length&&C[i]<s1;i++)if(C[i]>s0+.01)cortes.push(C[i])
 cortes.push(s1)
 for(let i=1;i<cortes.length;i++){
  const a=cortes[i-1],e=cortes[i],y=losa(a+1e-4),t=ceil((e-a)/1.7)
  for(let j=0;j<t;j++){
   const p=a+(e-a)*j/t,q=a+(e-a)*(j+1)/t,izq=[-medio(p,-1),-medio(q,-1)],der=[medio(p,1),medio(q,1)],f=max(3,ceil((der[0]-izq[0])/1.1))
   for(let w=0;w<f;w++){
    const m=(o,h)=>izq[o]+(der[o]-izq[o])*h/f,c=LOSA[floor(azar(i*7+j*3+w+k*51)*LOSA.length)]
    cara('paving',c,P(p,m(0,w),y),P(p,m(0,w+1),y),P(q,m(1,w+1),y),P(q,m(1,w),y),.4,(q-p)*.35)
   }
  }
  const z=losa(e+1e-4),h=z-y
  if(e<s1-.001&&abs(h)>.01){
   const l=-medio(e,-1),r=medio(e,1),lo=min(y,z)-.03,hi=max(y,z),A=P(e,l,lo),B=P(e,r,lo),D=P(e,r,hi),E=P(e,l,hi)
   if(h>0)cara('paving',JUNTA,A,B,D,E,.8,.06);else cara('paving',JUNTA,B,A,E,D,.8,.06)
  }
 }
 for(const lado of [-1,1])borde(lado)
 // Muro de piedra en hiladas trabadas, cada piedra con su tono: cara al camino, tapa y cara al monte.
 function borde(lado){
  const N=ceil((s1-s0)/.62),d=(s1-s0)/N
  // Medidas del muro en un punto: sube si el monte queda más alto que la losa de ese lado.
  const perfil=s=>{
   const entrada=s<REGISTRADORAS+45,[x,z,u,v]=seccion(s),w=medio(s,lado),y=media(s),sube=altura(x-v*lado*(w+.9),z+u*lado*(w+.9))>y+.25
   return {y,entrada,sube,alto:entrada?.24:sube?.5:.82,g:entrada?.26:.36}
  }
  const M=Array.from({length:N+1},(_,i)=>perfil(s0+i*d))
  // El muro es recto entre dos puntos: las hiladas comparten sus bordes y no se abren en curva ni en pendiente.
  const punta=recordar(s=>{const w=medio(s,lado);return [P(s,lado*w,media(s)),P(s,lado*(w+1),0)]})
  const q=(s,o,h)=>{
   const i=min(N-1,max(0,floor((s-s0)/d+1e-6))),f=(s-s0)/d-i,[A,B]=punta(s0+i*d),[C,E]=punta(s0+(i+1)*d)
   const m=k=>A[k]+(C[k]-A[k])*f,e=k=>B[k]+(E[k]-B[k])*f
   return [m(0)+(e(0)-m(0))*o,m(1)+h,m(2)+(e(2)-m(2))*o]
  }
  const cuad=(c,A,B,D,E,uw=.12,uh=.08)=>lado>0?cara('paving',c,B,A,E,D,uw,uh):cara('paving',c,A,B,D,E,uw,uh)
  const tono=(i,j)=>PIEDRA[floor(azar(i*13+j*29+k*97+lado*5)*PIEDRA.length)]
  // Una hilada entre dos alturas, con juntas corridas media piedra respecto a la de abajo.
  function hilada(i,j,o,h0,h1,afuera){
   const a=s0+i*d,m=a+d*(.5+.26*(azar(i*7+j*3+lado)-.5)+(j%2?.12:-.12))
   for(const [e,f,t] of [[a,m,0],[m,a+d-1e-4,1]]){const c=tono(i*2+t,j);afuera?cuad(c,q(f,o,h0),q(e,o,h0),q(e,o,h1),q(f,o,h1)):cuad(c,q(e,o,h0),q(f,o,h0),q(f,o,h1),q(e,o,h1))}
  }
  for(let i=0;i<N;i++){
   const a=s0+i*d,e=a+d,m=(a+e)/2
   if(m<.8||m>LARGO-.8)continue
   const {entrada,sube,alto,g}=M[i],f=entrada?1:sube?2:3
   for(let j=0;j<f;j++)hilada(i,j,-.05,-.5+(alto+.5)*j/f,-.5+(alto+.5)*(j+1)/f)
   cuad(tono(i,9),q(a,-.05,alto),q(e-1e-4,-.05,alto),q(e-1e-4,g,alto),q(a,g,alto))
   if(!sube){
    const suelo=s=>{const p=q(s,g,0);return altura(p[0],p[2])},fondo=min(6,max(.3,M[i].y+alto-min(suelo(a),suelo(e))+.35)),r=ceil(fondo/.42)
    for(let j=0;j<r;j++)hilada(i,20+j,g,alto-fondo*(j+1)/r,alto-fondo*j/r,true)
   }
   // Talud de tierra a la vista donde el corte del cerro es empinado, por trechos.
   if(sube&&!entrada){
    const b0=P(a,lado*(medio(a,lado)+g),0),b1=P(e,lado*(medio(e,lado)+g),0),largo=s=>2.1*max(0,sin(s*.11)+.55*sin(s*.31+lado))
    const la=largo(a),le=largo(e);if(la+le>.5){
     const t=(p,s,w,f)=>{const [x,z,u,v]=seccion(s),X=p[0]-v*lado*w*f,Z=p[2]+u*lado*w*f;return [X,altura(X,Z)+.21+.05*(1-f),Z]}
     for(let j=0;j<3;j++)cuad(TIERRA[floor(azar(i*5+j*11+k*31)*TIERRA.length)],t(b0,a,la,j/3),t(b1,e,le,j/3),t(b1,e,le,(j+1)/3),t(b0,a,la,(j+1)/3),.2,.2)
    }
   }
   // Baranda de madera: oscura en la entrada; más arriba, sólo contra el monte y por tramos.
   const colores=m>984&&m<1004&&lado>0,rustica=!entrada&&sube&&floor(m/55)%2===0||colores
   if((entrada||rustica)&&i%3===0){
    const h=entrada?1:alto+.75,c=colores?[0x2456a8,0xe0b32c,0xb8322c][floor(i/3)%3]:entrada?OSCURA:MADERA,t=min(s1,a+3*d),r=entrada?.045:.05,o=entrada?.13:.18
    b.rod('solid',c,q(a,o,-.05),q(a,o,h),r*1.35,r*1.35,6)
    for(const y of entrada?[h-.04,h-.45]:[h-.1,h-.42])b.rod('solid',c,q(a,o,y),q(t,o,y),r*.8,r*.8,5)
   }
  }
 }
 if(dentro(14))porton()
 if(dentro(REGISTRADORAS))registradoras()
 for(let s=TUNEL[0];s<TUNEL[1];s+=4)if(dentro(s))tunel(s)
 if(dentro(PORTAL))portal()
 if(dentro(1772))ermita()
 for(const [s,lado,c] of [[33,1,0],[290,1,1],[365,1,1],[562,1,1],[773,1,0],[962,1,0],[1257,1,1],[1470,-1,1],[1655,-1,1],[2003,-1,1]])if(dentro(s))aviso(s,lado,c)
 for(const q of puestos)if(dentro(q[0]))puesto(...q)
 function porton(){
  const y=losa(14)
  for(const l of [-1,1]){
   bloque('cement',0xa89a80,14,l*(MEDIO+.32),y-.6,.6,3,.6);bloque('cement',0x8b8272,14,l*(MEDIO+.32),y+2.4,.74,.14,.74)
   // Hojas de reja abiertas contra el muro.
   for(let i=0;i<6;i++){const p=P(14.4+i*.22,l*(MEDIO+.04),y+.1);b.rod('solid',0x26382f,p,[p[0],p[1]+1.9,p[2]],.016,.016,5)}
   for(const h of [.2,1.9])b.rod('solid',0x26382f,P(14.35,l*(MEDIO+.04),y+h),P(15.6,l*(MEDIO+.04),y+h),.022,.022,5)
  }
 }
 function registradoras(){
  // Caseta de listones oscuros a la izquierda y cubierta a dos aguas que cruza el camino.
  const s=REGISTRADORAS,y=losa(s)
  bloque('solid',0x2b2521,s,-(MEDIO+1.75),y-1.4,4.4,4.1,2.6)
  for(let i=0;i<9;i++)bloque('solid',i%2?0x3a322b:0x231e1a,s,-(MEDIO+.44),y+.15+i*.29,4.4,.2,.05)
  bloque('solid',0xb9c1c2,s+.3,-(MEDIO+.40),y+1.15,1.5,.85,.05)
  for(const a of [-2.1,2.1])for(const l of [-1,1])bloque('solid',0x2b2521,s+a,l*(MEDIO+.3),y-.8,.2,3.9,.2)
  for(const l of [-1,1]){
   const A=P(s-2.9,-.6,y+3.75),B=P(s+2.9,-.6,y+3.75),D=P(s+2.9,-.6+l*3.1,y+2.75),E=P(s-2.9,-.6+l*3.1,y+2.75)
   b.face('solid',l>0?[A,B,D,E]:[E,D,B,A],0x3b3632)
  }
  b.rod('solid',0x1f1a17,P(s-2.9,-.6,y+3.72),P(s+2.9,-.6,y+3.72),.09,.09,6)
  for(const d of [-1.22,-.62,.62]){bloque('steel',0xa9aeb0,s,d,y,1.1,.98,.2);bloque('solid',0x1d1f21,s,d,y+.98,1.12,.03,.21)}
 }
 // Falso túnel contra derrumbes: placa y muro de concreto gris del lado del cerro, columnas del lado de la ciudad.
 function tunel(s){
  const e=min(TUNEL[1],s+4),a=media(s)+2.75,z=media(e)+2.75,w=MEDIO+.36
  doble('cement',[P(s,-w-.1,a),P(e,-w-.1,z),P(e,w+.3,z),P(s,w+.3,a)],GRIS)
  doble('cement',[P(s,-w-.1,a+.4),P(s,w+.3,a+.4),P(e,w+.3,z+.4),P(e,-w-.1,z+.4)],0x8b8d88)
  doble('cement',[P(e,-w-.1,z),P(s,-w-.1,a),P(s,-w-.1,a+.4),P(e,-w-.1,z+.4)],GRIS)
  doble('cement',[P(s,w-.3,media(s)-.4),P(e,w-.3,media(e)-.4),P(e,w-.3,z),P(s,w-.3,a)],0x686c70)
  doble('cement',[P(e,w+.3,media(e)-1),P(s,w+.3,media(s)-1),P(s,w+.3,a+.4),P(e,w+.3,z+.4)],0x7b7e7c)
  bloque('cement',GRIS,s+.2,-w+.12,media(s)+.6,.32,2.2,.32)
  bloque('cement',0x5f6367,s+.2,0,a-.3,.3,.32,2*w)
  if(s===TUNEL[0]||e===TUNEL[1]){
   const f=s===TUNEL[0]?s-.2:e-.3,y=losa(f)
   for(const l of [-1,1])bloque('cement',0xb3a182,f,l*(w+.12),y-1.2,.5,5.4,.75)
   bloque('cement',0xbfae8e,f,0,y+2.75,.5,1.45,2*w+1);bloque('cement',0xa09078,f,0,y+4.2,.62,.16,2*w+1.2)
  }
 }
 // Portal del santuario: arco de sillar claro con dos hojas de madera roja.
 function portal(){
  const s=PORTAL,y=losa(s),r=MEDIO+.12,R=r+.6
  for(const l of [-1,1]){
   bloque('cement',0xc9b691,s,l*(r+.3),y-1.2,.7,3.2,.6)
   for(let i=0;i<8;i++)bloque('solid',i%2?0x6e2f28:0x7c382f,s+.5+i*.17,l*(MEDIO-.04),y+.1,.13,1.75,.05)
   for(const h of [.5,1.4])bloque('solid',0x5c2721,s+1.1,l*(MEDIO-.08),y+h,1.4,.1,.05)
  }
  for(let i=0;i<9;i++){
   const a=i*PI/9,e=(i+1)*PI/9,q=(t,o,f)=>P(s+f,-o*cos(t),y+2+o*.55*sin(t)),c=i%2?0xcdbb97:0xbfa983
   doble('cement',[q(a,r,-.35),q(e,r,-.35),q(e,R,-.35),q(a,R,-.35)],c);doble('cement',[q(e,r,.35),q(a,r,.35),q(a,R,.35),q(e,R,.35)],c)
   doble('cement',[q(e,r,-.35),q(a,r,-.35),q(a,r,.35),q(e,r,.35)],0xa8956f);doble('cement',[q(a,R,-.35),q(e,R,-.35),q(e,R,.35),q(a,R,.35)],0xd5c6a5)
  }
 }
 function ermita(){
  const s=1772,d=-(MEDIO+1.75),y=losa(s)
  bloque('cement',0x9d917d,s,d,y-1,3,1.15,2.6);bloque('solid',0xf0ece0,s,d,y+.15,2.6,2.3,2.2)
  bloque('solid',0xd8d0ba,s,d+1.11,y+.15,1.2,1.9,.03);bloque('solid',0x3b2a20,s,d+1.13,y+.15,.95,1.75,.04)
  for(const l of [-1,1])doble('clay',([P(s-1.5,d,y+3.25),P(s+1.5,d,y+3.25),P(s+1.5,d+l*1.35,y+2.4),P(s-1.5,d+l*1.35,y+2.4)]),0xa05f49)
  for(const e of [-1.3,1.3])b.face('solid',[P(s+e,d-1.1,y+2.45),P(s+e,d+1.1,y+2.45),P(s+e,d,y+3.18)],0xf0ece0,[0,0,1,0,.5,1])
  bloque('solid',0x4a3a2c,s,d+.6,y+3.1,.08,.95,.08);bloque('solid',0x4a3a2c,s,d+.6,y+3.65,.5,.08,.08)
 }
 // Tablero de madera con tejadillo verde. Sin texto: en las fotos no se alcanza a leer.
 function aviso(s,lado,mapa){
  const d=lado*(medio(s,lado)+.62),y=media(s)+.2
  for(const e of [-.85,.85])bloque('solid',0x6d3b2c,s+e,d,y-.9,.12,3,.12)
  bloque('solid',0x3a2a22,s,d,y+.85,1.6,.95,.06);bloque('solid',mapa?0x6f7f52:0xa89a7a,s,d-lado*.035,y+.95,1.4,.75,.02)
  for(let i=0;i<4;i++)bloque('solid',mapa?0xd8cfa8:0x53483a,s-.35+i*.23,d-lado*.05,y+1.05+(i*37%5)*.09,.16,.05,.01)
  for(const l of [-1,1])b.face('solid',(q=>l>0?q:q.reverse())([P(s-1.1,d,y+2.35),P(s+1.1,d,y+2.35),P(s+1.1,d+l*.5,y+2.08),P(s-1.1,d+l*.5,y+2.08)]),0x3f6b46)
 }
 function puesto(s,lado,l,fondo,clase){
  const m=medio(s,lado),d=lado*(m-fondo/2),y=max(losa(s-l/2),losa(s+l/2))
  if(clase===2){
   bloque('solid',0xe9e6dd,s,d,y-.5,l,2.7,fondo);for(let i=0;i<6;i++)bloque('solid',0xcfccc2,s,d-lado*(fondo/2+.01),y+.2+i*.36,l,.03,.02)
   bloque('solid',0x5e4636,s+.7,d-lado*(fondo/2+.02),y+.95,1.1,.8,.03);bloque('solid',0x9aa0a1,s,d-lado*.2,y+2.2,l+.6,.06,fondo+.9);return
  }
  bloque('solid',0x7a5c40,s,d,y-.3,l-.2,1.08,fondo-.35)
  if(clase===1){
   bloque('solid',0xe4e2da,s,d,y+.78,l,.03,fondo-.2)
   for(let i=0;i<14;i++)bloque('solid',[0xd9722a,0x2c7fc0,0xe8d44a,0x9c2f2b,0xd9e4e6][floor(azar(i+s)*5)],s-l/2+.25+i*(l-.5)/13,d+(azar(i*3+s)-.5)*.4,y+.81,.08,.24,.08)
   const c=P(s,d,y);b.rod('solid',0x3a3d3f,c,[c[0],c[1]+2.5,c[2]],.022,.022,6)
   for(let i=0;i<8;i++){const q=(j,r,h)=>[c[0]+r*cos(j*PI/4),c[1]+h,c[2]+r*sin(j*PI/4)];b.face('solid',[q(i,1.35,2.05),q(i,.02,2.55),q(i+1,.02,2.55),q(i+1,1.35,2.05)],i%2?0xf0eee6:s>1700?0x3f9a4a:0x2a62ad)}
   return
  }
  // Artesanías: mantel rojo, tableros verdes con manillas y toldo blanco templado.
  bloque('solid',0xb3322c,s,d,y+.3,l,.52,fondo-.25)
  for(let i=0;i<4;i++){
   const e=s-l/2+.55+i*(l-1.1)/3;bloque('solid',0x2f7d3c,e,d+lado*.35,y+.82,.86,1.05,.04)
   for(let j=0;j<12;j++)bloque('solid',[0xc9a13a,0x8e2f36,0xd8d4c8,0x34539a,0x3a2c24][floor(azar(i*17+j+s)*5)],e-.3+(j%4)*.2,d+lado*.32,y+.95+floor(j/4)*.29,.13,.17,.015)
  }
  for(let j=0;j<10;j++)bloque('solid',[0xc9a13a,0x6b4a2c,0xd8d4c8,0x34539a][floor(azar(j*5+s)*4)],s-l/2+.3+j*(l-.6)/9,d-lado*.2,y+.82,.14,.05,.1)
  const q=(e,o,h)=>P(s+e,lado*(m+o),y+h)
  b.face('solid',[q(-l/2-.3,.3,2.35),q(l/2+.3,.3,2.35),q(l/2+.3,-1.9,2.75),q(-l/2-.3,-1.9,2.75)],0xe9e8e2)
  for(const [e,o] of [[-l/2-.25,.25],[l/2+.25,.25]])b.rod('solid',MADERA,q(e,o,-.4),q(e,o,2.4),.045,.045,5)
 }
}
