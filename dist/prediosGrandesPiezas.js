// Piezas comunes de los predios grandes: geometría en planta, cubiertas, banderas y graderías.
import {borde,desde,entre,horario} from './nacional.js'
const {hypot,cos,sin,PI,round,max,min}=Math
export function dentro(r,x,z){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}
 return d
}
export const aLinea=(p,l)=>{let m=Infinity;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],u=l[i][0]-a,v=l[i][1]-b,t=max(0,min(1,((p[0]-a)*u+(p[1]-b)*v)/(u*u+v*v||1)));m=min(m,hypot(p[0]-a-u*t,p[1]-b-v*t))}return m}
const tono=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))
export const mezcla=(a,b,t)=>{const p=tono(a),q=tono(b);return '#'+p.map((v,i)=>round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')}

export const cota=(k,r)=>{let a=Infinity,b=-Infinity;for(const p of r){const h=k.altura(...p);a=min(a,h);b=max(b,h)}return (a+b)/2+.12}
// Cara que mira hacia dir: el juego no dibuja la espalda.
export function cara(k,p,c,[u,v,w],m='solid'){
 const [a,b,d]=p,A=b.map((x,i)=>x-a[i]),B=d.map((x,i)=>x-a[i])
 if((A[1]*B[2]-A[2]*B[1])*u+(A[2]*B[0]-A[0]*B[2])*v+(A[0]*B[1]-A[1]*B[0])*w<0)p.reverse()
 k.b.face(m,p,c)
}
export function recortar(p,[a,b,c,d]){
 for(const [k,v,s] of [[0,a,1],[0,b,-1],[1,c,1],[1,d,-1]]){
  const q=[]
  for(let i=0;i<p.length;i++){const m=p[i],n=p[(i+1)%p.length],f=(m[k]-v)*s,g=(n[k]-v)*s;if(f>=0)q.push(m);if(f>=0!==g>=0)q.push(entre(m,n,f/(f-g)))}
  p=q
 }
 return p
}
const ARRIBA=[0,1,0],ABAJO=[0,-1,0]
// Cubiertas: un faldón por rectángulo; donde dos se cruzan, el más alto tapa al otro.
export function* cubierta(k,e,r,cubiertas,y,placas){
 const n=k.n,al=e.al??.3,o=e.vuelo??.7
 if(e.techo==='plano'){k.piso(r,e.tc,()=>y);yield;return}
 if(e.techo==='punta'){
  const c=r.reduce(([a,b],p)=>[a+p[0]/r.length,b+p[1]/r.length],[0,0]),q=r.map(p=>entre(c,p,1.05)),C=k.punto(c,y+e.alto)
  for(let i=0;i<q.length;i++)cara(k,[k.punto(q[i],y-.1),k.punto(q[(i+1)%q.length],y-.1),C],i%2?e.tc:mezcla(e.tc,'#000000',.08),ARRIBA)
  if(n)k.piso(q,e.alero,()=>y-.1,'solid',true)
  yield;return
 }
 for(const [j,R] of cubiertas.entries()){
  if(placas?.includes(j)){
   // Placa blanca con antepecho, algo más alta que los aleros.
   k.prisma(R,y-.25,1.15,'#e4e2da','#c9c8c1');yield;continue
  }
  const p=horario(R),i=hypot(p[1][0]-p[0][0],p[1][1]-p[0][1])>=hypot(p[2][0]-p[1][0],p[2][1]-p[1][1])?0:1,g=borde(p[i],p[i+1]),W=hypot(p[(i+2)%4][0]-p[i+1][0],p[(i+2)%4][1]-p[i+1][1]),L=g.largo
  // u a lo largo; v hacia adentro. eje: direcciones de las puntas.
  const P=(u,v,h)=>k.punto(desde(g,u,-v),h),punta=s=>[g.ux*s,.01,g.uz*s],cima=y+al*W/2
  if(e.techo==='boveda'){
   const N=n===2?10:n?5:3,A=t=>[W/2-(W/2+.4)*cos(PI*t/N),y+W*.2*sin(PI*t/N)]
   for(let t=0;t<N;t++){
    const [a,c]=A(t),[d,f]=A(t+1)
    cara(k,[P(-.4,a,c),P(L+.4,a,c),P(L+.4,d,f),P(-.4,d,f)],t%2?e.tc:mezcla(e.tc,'#ffffff',.12),ARRIBA)
   }
   for(const [u,s] of [[0,-1],[L,1]])for(let t=1;t<N-1;t++)cara(k,[P(u,...A(0)),P(u,...A(t)),P(u,...A(t+1))],e.c,punta(s),e.m)
   yield;continue
  }
  const b=y-o*al,dos=e.techo==='dos',ini=dos?-o:min(W/2,L/2),A=P(ini,W/2,cima),B=P(L-ini,W/2,cima)
  cara(k,[P(L+o,-o,b),P(-o,-o,b),A,B],e.tc,ARRIBA);cara(k,[P(-o,W+o,b),P(L+o,W+o,b),B,A],mezcla(e.tc,'#000000',.07),ARRIBA)
  if(dos)for(const [u,s] of [[0,-1],[L,1]])cara(k,[P(u,0,y-.05),P(u,W/2,cima-.05),P(u,W,y-.05)],e.c,punta(s),e.m)
  else for(const [u,Q,t] of [[-o,A,'#ffffff'],[L+o,B,'#000000']])cara(k,[P(u,-o,b),P(u,W+o,b),Q],mezcla(e.tc,t,.05),ARRIBA)
  if(n){
   if(dos)for(const [v,V] of [[-o,b],[W+o,b]])cara(k,[P(-o,v,V-.02),P(L+o,v,V-.02),P(L+o,W/2,cima-.06),P(-o,W/2,cima-.06)],e.alero,ABAJO)
   else cara(k,[P(-o,-o,b),P(L+o,-o,b),P(L+o,W+o,b),P(-o,W+o,b)],e.alero,ABAJO)
   if(n===2&&!dos)for(const [m,q,d] of [[[-o,-o],[L+o,-o],[g.uz,0,-g.ux]],[[-o,W+o],[L+o,W+o],[-g.uz,0,g.ux]],[[-o,-o],[-o,W+o],punta(-1)],[[L+o,-o],[L+o,W+o],punta(1)]])cara(k,[P(...m,b-.2),P(...q,b-.2),P(...q,b+.03),P(...m,b+.03)],e.alero,d)
  }
  yield
 }
}
// Asta con bandera: franjas horizontales [color, peso] y un doblez que la despega del asta.
export function bandera(k,p,alto,franjas,{ancho=2.4,h=1.6,f=.6,r=.05}={}){
 const y=k.altura(...p),t=franjas.reduce((s,[,w])=>s+w,0);k.rod(p,p,y-.3,y+alto,r,'#d5d8d6')
 let a=y+alto-.2;const q=[0,.55,1].map((s,i)=>[p[0]+cos(f)*ancho*s-sin(f)*(i===1?.25:0),p[1]+sin(f)*ancho*s+cos(f)*(i===1?.25:0)]),caida=[0,.18,.42]
 for(const [c,w] of franjas){
  const g=h*w/t
  for(let i=0;i<2;i++){const v=[k.punto(q[i],a-caida[i]*h),k.punto(q[i+1],a-caida[i+1]*h),k.punto(q[i+1],a-g-caida[i+1]*h),k.punto(q[i],a-g-caida[i]*h)];k.b.face('solid',v,c);if(k.n===2)k.b.face('solid',v.slice().reverse(),c)}
  a-=g
 }
}
