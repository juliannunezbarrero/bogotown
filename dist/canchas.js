// Canchas de la ciudad: la forma y las líneas de cada una (source/canchas.py). Las grandes son de pasto en
// franjas; las de barrio, de asfalto.
import {canchas} from './canchasDatos.js'
import {raya} from './rayas.js'
const FRANJAS=[0x9bd68f,0x8bc682],LINEA={futbol:0xe9ebe2,barrio:0xdcdccf}
const {cos,sin,abs,min,max,ceil,round,PI}=Math
const futbol=c=>c[3]>=45&&c[4]>=30
// Canchas pintadas a mano, por su centro: [borde, zona de juego, del centro a cada aro en m]. Dos tonos de pintura
// deportiva sobre el piso liso y las rayas de baloncesto alrededor de los aros.
const PINTADAS={'-4246.6_-5421.4':[0xd8742e,0x2d5f9a,12.2]} // parque de Colina, la de los dos aros (colinaParques.js)
const pintada=c=>c&&PINTADAS[c[0]+'_'+c[1]]
const dentro=(c,x,z)=>{const u=cos(c[2]),v=sin(c[2]),a=x-c[0],b=z-c[1];return abs(a*u+b*v)<=c[3]/2+.5&&abs(b*u-a*v)<=c[4]/2+.5}
const medio=r=>[r.reduce((s,p)=>s+p[0],0)/r.length,r.reduce((s,p)=>s+p[1],0)/r.length]
// La cancha a la que pertenece un pedazo del mapa, o undefined.
export function canchaDe(celda,anillo){
 const [x,z]=medio(anillo);return canchas[celda]?.find(c=>dentro(c,x,z))
}
export const deFutbol=c=>!!c&&futbol(c)
// Lo que no tiene forma de cancha: pistas, estadios y lotes grandes son de pasto; lo pequeño, asfalto.
export function pisoCancha(c,anillo){
 const p=pintada(c);if(p)return ['solid',p[0]]
 let s=0;for(let i=0;i<anillo.length;i++){const [a,b]=anillo[i],[x,z]=anillo[(i+1)%anillo.length];s+=a*z-x*b}
 return !c&&abs(s)>3000?['grass',FRANJAS[1]]:['road',0xbcbcbf]
}
// Sólo la cuadra que tiene el centro pinta la cancha, y la pinta entera.
export function* pintarCanchas(b,i,j,zonas,nivel,poligono){
 for(const c of canchas[i+'_'+j]??[]){
  const [x,z,a,L,W]=c
  if(Math.floor((x+128)/256)!==i||Math.floor((z+243)/256)!==j)continue
  // Donde un conjunto quitó la zona del mapa, ya dibuja la suya.
  if(!zonas.some(([t,r])=>t===4&&dentro(c,...medio(r))))continue
  const u=cos(a),v=sin(a),grande=futbol(c),punto=(p,q)=>[x+p*u-q*v,z+p*v+q*u]
  if(grande){
   const n=2*max(3,round(L/11.5))/2|0
   for(let k=0;k<n;k++){
    const p=-L/2+L*k/n,q=-L/2+L*(k+1)/n
    yield* poligono([punto(p,-W/2),punto(q,-W/2),punto(q,W/2),punto(p,W/2)],'grass',FRANJAS[k&1],.162,6.3)
   }
  }
  const tonos=pintada(c)
  if(tonos){
   // Zona de juego del segundo tono; las bombas y el círculo central, del primero, encima. Las rayas van más arriba.
   const A=L/2-.7,B=W/2-.7,F=A-5.8,N=nivel===2?24:12
   yield* poligono([punto(-A,-B),punto(A,-B),punto(A,B),punto(-A,B)],'solid',tonos[1],.17,6.3)
   for(const s of [-1,1]){const [p,q]=s>0?[F,A]:[-A,-F];yield* poligono([punto(p,-2.45),punto(q,-2.45),punto(q,2.45),punto(p,2.45)],'solid',tonos[0],.174,6.3)}
   yield* poligono(Array.from({length:N},(_,k)=>punto(1.8*cos(k*2*PI/N),1.8*sin(k*2*PI/N))),'solid',tonos[0],.174,6.3)
  }
  if(!nivel){yield;continue}
  const g=(grande?.12:.05)+(nivel===2?.05:.12),color=LINEA[grande?'futbol':'barrio'],y=.178
  // Una raya en metros de la cancha, por tramos cortos para seguir el terreno.
  const linea=(p,q,P,Q)=>{
   const l=Math.hypot(P-p,Q-q),n=ceil(l/(nivel===2?3.6:7)),s=(P-p)/l,t=(Q-q)/l
   for(let k=0;k<n;k++){
    const d=l*k/n-(k?0:g),e=l*(k+1)/n+(k===n-1?g:0)
    raya(b,punto(p+s*d,q+t*d),punto(p+s*e,q+t*e),2*g,color,(X,Z)=>[X,y,Z])
   }
  }
  const caja=(p,q,P,Q)=>{linea(p,q,P,q);linea(P,q,P,Q);linea(P,Q,p,Q);linea(p,Q,p,q)}
  const arco=(p,r,desde,hasta,n)=>{for(let k=0;k<n;k++){const f=desde+(hasta-desde)*k/n,h=desde+(hasta-desde)*(k+1)/n;linea(p+r*cos(f),r*sin(f),p+r*cos(h),r*sin(h))}}
  const m=grande?1.6:.7,A=L/2-m,B=W/2-m
  caja(-A,-B,A,B);linea(0,-B,0,B)
  if(grande){
   const e=min(1,W/64)
   arco(0,9.15*e,0,2*PI,nivel===2?28:18)
   for(const s of [-1,1]){
    for(const [f,h] of [[16.5*e,min(B-.5,20.15*e)],[5.5*e,9.16*e]]){linea(s*A,-h,s*(A-f),-h);linea(s*(A-f),-h,s*(A-f),h);linea(s*(A-f),h,s*A,h)}
   }
  }else if(tonos){
   // Baloncesto (medidas FIBA, recortadas al ancho): triple a 6,75 m del aro con sus rectas a 0,9 m de la banda,
   // bomba de 4,9 m por 5,8 m, línea de tiro libre con su medio círculo y círculo central.
   const R0=tonos[2],r=6.75,c=min(B-.9,r-.5),f=Math.asin(c/r),x0=R0-Math.sqrt(r*r-c*c),n=nivel===2?24:12,F=A-5.8
   arco(0,1.8,0,2*PI,nivel===2?16:10)
   for(const s of [-1,1]){
    for(const q of [-c,c])linea(s*A,q,s*x0,q)
    arco(s*R0,r,s>0?PI-f:-f,s>0?PI+f:f,n)
    linea(s*A,-2.45,s*F,-2.45);linea(s*F,-2.45,s*F,2.45);linea(s*F,2.45,s*A,2.45)
    arco(s*F,1.8,s>0?PI/2:-PI/2,s>0?3*PI/2:PI/2,nivel===2?12:6)
   }
  }else if(L>=18&&W>=11){
   arco(0,min(1.8,W*.14),0,2*PI,nivel===2?16:10)
   const f=min(5.8,L*.2),h=min(2.45,W*.2)
   for(const s of [-1,1]){linea(s*A,-h,s*(A-f),-h);linea(s*(A-f),-h,s*(A-f),h);linea(s*(A-f),h,s*A,h)}
  }
  yield
 }
}
