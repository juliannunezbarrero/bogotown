// Juegos, gimnasios al aire libre, mesas y bancas de los parques alrededor de Colina Campestre: Alcalá, Iberia, Prado Veraniego Sur,
// Victoria Norte, Mazurén, Las Villas, Covadonga, Picasso y los de barrio. Los senderos, las canchas y el pasto ya vienen en la celda.
// Muebles de parques.js; sitios en colinaParquesDatos.js (source/colinaConjuntos/parques.mjs).
import {dibujarParques} from './parques.js'
import {pisos,muebles} from './colinaParquesDatos.js'
const {min,max,hypot,floor}=Math
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256),centro=p=>[0,1].map(k=>(min(...p.map(q=>q[k]))+max(...p.map(q=>q[k])))/2)
const suelos=new Map(),cosas=new Map(),mete=(m,k,v)=>(m.get(k)??m.set(k,[]).get(k)).push(v)
for(const q of pisos)mete(suelos,celdaDe(...centro(q[0])),q)
for(const m of muebles)mete(cosas,celdaDe(m[1],m[2]),m)
// Aros de baloncesto puestos a mano: [x, z, a]. El poste va en (x,z) y el aro queda hacia a, el rumbo del jugador
// (0 mira a −z y crece en el sentido del reloj).
export const aros=[[-4235.3,-5413.6,-.91],[-4258,-5429.2,2.23]]
const losAros=new Map();for(const q of aros)mete(losAros,celdaDe(q[0],q[1]),q)
export const celdasParques=[...new Set([...suelos.keys(),...cosas.keys(),...losAros.keys()])].sort()
export const sustituye=()=>false
const lejosDe=(p,x,z)=>{let s=false,d=99;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,e]=p[j],u=c-a,v=e-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));d=min(d,hypot(x-a-u*t,z-b-v*t));if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)s=!s}return s?0:d}
export function arboladoOnce(id,d){d[3]=d[3].filter(([x,z])=>!muebles.some(m=>hypot(m[1]-x,m[2]-z)<2)&&!aros.some(q=>hypot(q[0]-x,q[1]-z)<3)&&!pisos.some(([p])=>hypot(p[0][0]-x,p[0][1]-z)<60&&lejosDe(p,x,z)<.6))}
const medida={juego:[1.5,1.6],mesa:[1.5,1.5],gym:[1.1,.6],banca:[1.7,.6]}
export function murosInstitucionales(id,rect){for(const [t,x,z,a] of cosas.get(id)??[])rect(x,z,...medida[t],a);for(const [x,z] of losAros.get(id)??[])rect(x,z,.3,.3,0)}
// Poste gris con brazo, tablero blanco con el cuadro naranja, aro a 3,05 m y malla blanca. De lejos, sólo poste y tablero.
function aro(b,n,x,z,r,T){
 const g=r+Math.PI,u=Math.cos(g),v=Math.sin(g),P=(s,y,o)=>[x+u*s-v*o,y,z+v*s+u*o],c=q=>new T.Color(q)
 const caja=(q,s,y,o,w,h,d)=>b.box('solid',c(q),...P(s,y,o),w,h,d,g),palo=(q,p,e,a)=>b.rod('solid',c(q),P(...p),P(...e),a,a,n===2?8:4)
 palo('#5d6366',[0,0,0],[0,3.35,0],.07);palo('#5d6366',[0,3.3,0],[0,3.3,1.05],.05);palo('#5d6366',[0,2.6,0],[0,3.3,.9],.035)
 caja('#f2f2ee',0,3.35,1.1,1.8,1.05,.05)
 if(n<2)return
 caja('#e2622f',0,3.25,1.135,.59,.05,.02);caja('#e2622f',0,3.47,1.135,.59,.05,.02);for(const s of [-.27,.27])caja('#e2622f',s,3.36,1.135,.05,.45,.02)
 const R=.23,o0=1.28+R,N=12,borde=i=>[R*Math.cos(i*2*Math.PI/N),R*Math.sin(i*2*Math.PI/N)]
 palo('#d9531e',[0,3.05,1.13],[0,3.05,o0-R],.02)
 for(let i=0;i<N;i++){const [s,o]=borde(i),[S,O]=borde(i+1);palo('#d9531e',[s,3.05,o0+o],[S,3.05,o0+O],.012);if(i%2===0)palo('#f4f4f0',[s,3.05,o0+o],[s*.6,2.62,o0+o*.6],.006)}
}
export function* dibujar(b,t,n,d,altura,T){
 for(const [p,c] of suelos.get(t.id)??[]){
  const v=p.map(q=>new T.Vector2(...q)),col=new T.Color(c)
  // Pegado al terreno por paños: cada triángulo toma la cota de sus puntas.
  const cola=T.ShapeUtils.triangulateShape(v,[]).map(k=>k.map(i=>p[i]));let hechos=0
  while(cola.length){
   const q=cola.pop(),l=q.map((a,i)=>hypot(a[0]-q[(i+1)%3][0],a[1]-q[(i+1)%3][1])),i=l.indexOf(max(...l))
   if(l[i]>(n===2?4:9)){const a=q[i],c=q[(i+1)%3],o=q[(i+2)%3],m=[(a[0]+c[0])/2,(a[1]+c[1])/2];cola.push([a,m,o],[m,c,o]);continue}
   if((q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[1][1]-q[0][1])*(q[2][0]-q[0][0])>0)q.reverse();b.face('solid',q.map(([x,z])=>[x,n===2?.2:.26,z]),col,[0,0,1,0,1,1])
   if(++hechos%60===0)yield
  }
  // Borde de concreto a ras.
  if(n===2)for(let i=0;i<p.length;i++){const [x,z]=p[i],[X,Z]=p[(i+1)%p.length],l=hypot(X-x,Z-z);if(l>.5)b.box('solid',new T.Color('#b9b5aa'),(x+X)/2,.17,(z+Z)/2,l+.1,.12,.12,Math.atan2(Z-z,X-x))}
  yield
 }
 const m=cosas.get(t.id);if(m){yield* dibujarParques(b,t.id,n,altura,m)}
 if(n)for(const [x,z,r] of losAros.get(t.id)??[]){aro(b,n,x,z,r,T);yield}
}
