// Canchas de la ciudad: la forma y las líneas de cada una (source/canchas.py). Las grandes son de pasto en
// franjas; las de barrio, de asfalto.
import {canchas} from './canchasDatos.js'
const FRANJAS=[0x9bd68f,0x8bc682],LINEA={futbol:0xe9ebe2,barrio:0xdcdccf}
const {cos,sin,abs,min,max,ceil,round,PI}=Math
const futbol=c=>c[3]>=45&&c[4]>=30
const dentro=(c,x,z)=>{const u=cos(c[2]),v=sin(c[2]),a=x-c[0],b=z-c[1];return abs(a*u+b*v)<=c[3]/2+.5&&abs(b*u-a*v)<=c[4]/2+.5}
const medio=r=>[r.reduce((s,p)=>s+p[0],0)/r.length,r.reduce((s,p)=>s+p[1],0)/r.length]
// La cancha a la que pertenece un pedazo del mapa, o undefined.
export function canchaDe(celda,anillo){
 const [x,z]=medio(anillo);return canchas[celda]?.find(c=>dentro(c,x,z))
}
export const deFutbol=c=>!!c&&futbol(c)
// Lo que no tiene forma de cancha: pistas, estadios y lotes grandes son de pasto; lo pequeño, asfalto.
export function pisoCancha(c,anillo){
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
  if(!nivel){yield;continue}
  const g=(grande?.12:.05)+(nivel===2?.05:.12),color=LINEA[grande?'futbol':'barrio'],y=.178
  // Una raya en metros de la cancha, por tramos cortos para seguir el terreno.
  const raya=(p,q,P,Q)=>{
   const l=Math.hypot(P-p,Q-q),n=ceil(l/7),s=(P-p)/l,t=(Q-q)/l
   for(let k=0;k<n;k++){
    const d=l*k/n-(k?0:g),e=l*(k+1)/n+(k===n-1?g:0)
    const e1=punto(p+s*d-t*g,q+t*d+s*g),e2=punto(p+s*e-t*g,q+t*e+s*g),e3=punto(p+s*e+t*g,q+t*e-s*g),e4=punto(p+s*d+t*g,q+t*d-s*g)
    const cara=[e1,e2,e3,e4].map(([X,Z])=>[X,y,Z])
    // La cara mira hacia arriba, vaya la raya hacia donde vaya.
    if((e2[1]-e1[1])*(e3[0]-e1[0])<(e2[0]-e1[0])*(e3[1]-e1[1]))cara.reverse()
    b.face('solid',cara,color)
   }
  }
  const caja=(p,q,P,Q)=>{raya(p,q,P,q);raya(P,q,P,Q);raya(P,Q,p,Q);raya(p,Q,p,q)}
  const arco=(p,r,desde,hasta,n)=>{for(let k=0;k<n;k++){const f=desde+(hasta-desde)*k/n,h=desde+(hasta-desde)*(k+1)/n;raya(p+r*cos(f),r*sin(f),p+r*cos(h),r*sin(h))}}
  const m=grande?1.6:.7,A=L/2-m,B=W/2-m
  caja(-A,-B,A,B);raya(0,-B,0,B)
  if(grande){
   const e=min(1,W/64)
   arco(0,9.15*e,0,2*PI,nivel===2?28:18)
   for(const s of [-1,1]){
    for(const [f,h] of [[16.5*e,min(B-.5,20.15*e)],[5.5*e,9.16*e]]){raya(s*A,-h,s*(A-f),-h);raya(s*(A-f),-h,s*(A-f),h);raya(s*(A-f),h,s*A,h)}
   }
  }else if(L>=18&&W>=11){
   arco(0,min(1.8,W*.14),0,2*PI,nivel===2?16:10)
   const f=min(5.8,L*.2),h=min(2.45,W*.2)
   for(const s of [-1,1]){raya(s*A,-h,s*(A-f),-h);raya(s*(A-f),-h,s*(A-f),h);raya(s*(A-f),h,s*A,h)}
  }
  yield
 }
}
