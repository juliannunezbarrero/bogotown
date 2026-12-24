// Piezas para levantar un edificio cara por cara desde su contorno: paredes, repisas, vidrio, plantas y setos.
// Las usan multicentro.js y santaBarbara.js. El contorno va en una lista plana, con la calle a la izquierda.
const {hypot,max,min,round}=Math
export function dentro(r,x,z){let s=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const a=r[i],c=r[i+1],e=r[j],g=r[j+1];if((c>z)!==(g>z)&&x<(e-a)*(z-c)/(g-c)+a)s=!s}return s}
export function lados(r){const o=[];for(let i=0;i<r.length;i+=2){const j=(i+2)%r.length,x=r[i],z=r[i+1],L=hypot(r[j]-x,r[j+1]-z);o.push({i:i/2,x,z,L,u:(r[j]-x)/(L||1),v:(r[j+1]-z)/(L||1)})}return o}
// Caras de un volumen: `s` avanza por el lado y `o` sale hacia la calle. Alturas sobre `piso`.
export function pinceles(b,altura,T,piso,cuenta){
 const rgb=c=>new T.Color(c),pon=(m,p,c,uv)=>b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv)
 function lado({x,z,u,v}){
  const P=(s,y,o=0)=>[x+u*s+v*o,piso+y,z+v*s-u*o]
  const pared=(m,c,s0,o0,s1,o1,l,h)=>{const w=hypot(s1-s0,o1-o0)/3,t=s0/3;pon(m,[P(s0,l,o0),P(s0,h,o0),P(s1,h,o1),P(s1,l,o1)],c,[-t,l/3,-t,h/3,-t-w,h/3,-t-w,l/3])}
  const cara=(m,c,a,e,l,h,o=0)=>pared(m,c,a,o,e,o,l,h)
  const tapa=(m,c,a,e,y,o0,o1)=>pon(m,[P(a,y,o1),P(a,y,o0),P(e,y,o0),P(e,y,o1)],c,[a/3,o1/3,a/3,o0/3,e/3,o0/3,e/3,o1/3])
  const cielo=(m,c,a,e,y,o0,o1)=>pon(m,[P(a,y,o0),P(a,y,o1),P(e,y,o1),P(e,y,o0)],c,[a/3,o0/3,a/3,o1/3,e/3,o1/3,e/3,o0/3])
  const cristal=(a,e,l,h,o,tono='#5e737a')=>{const i=cuenta.n++,k=max(1,round((e-a)/3.2));pon('glass',[P(a,l,o),P(a,h,o),P(e,h,o),P(e,l,o)],rgb(tono).multiplyScalar(.8+((i*37)%11)/25),[i+k,-1024,i+k,-1023,i,-1023,i,-1024])}
  // Repisa de tres caras: antepecho que sobresale, alero, losa.
  const repisa=(m,c,a,e,l,h,o,techo=c)=>{cara(m,c,a,e,l,h,o);tapa(m,techo,a,e,h,0,o);cielo(m,c.clone().multiplyScalar(.45),a,e,l,0,o);pared(m,c,a,0,a,o,l,h);pared(m,c,e,o,e,0,l,h)}
  return {P,pared,cara,tapa,cielo,cristal,repisa}
 }
 function planta(ring,y,m,c){
  const p=[];for(let i=0;i<ring.length;i+=2)p.push([ring[i],ring[i+1]])
  for(const t of T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])){
   const g=t.map(i=>p[i]);if((g[1][0]-g[0][0])*(g[2][1]-g[0][1])-(g[1][1]-g[0][1])*(g[2][0]-g[0][0])>0)g.reverse()
   pon(m,g.map(([x,z])=>[x,piso+y,z]),c,m==='urbano'?[0,-2,0,-2,0,-2]:g.flatMap(([x,z])=>[x/3,z/3]))
  }
 }
 const caja=(m,c,x,z,y,w,h,d,g)=>b.box(m,c,x,piso+y+h/2-altura(x,z),z,w,h,d,g)
 return {rgb,pon,lado,planta,caja}
}
export const cotas=(ring,altura)=>{let s=0,h=1e9;const n=ring.length/2;for(let i=0;i<ring.length;i+=2){const y=altura(ring[i],ring[i+1]);s+=y/n;h=min(h,y)}return [s,h-s-.5]}
// Seto recortado entre dos puntos, de ancho w y alto h, sobre el terreno.
export function seto(b,T,mats,x,z,X,Z,w,h,tono){
 const m=mats['pielPopular-media']?'pielPopular-media':'grass',L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,Q=(s,y,o)=>[x+u*s+v*o,y,z+v*s-u*o],c=new T.Color(tono),s=c.clone().multiplyScalar(.55),g=w/2,U=l=>l.map((q,i)=>i%2?q/1.3:7*128+64+q/1.3)
 for(const k of [1,-1]){const [a,e]=k>0?[0,L]:[L,0];b.face(m,[Q(a,.1,g*k),Q(a,h,(g-.06)*k),Q(e,h,(g-.06)*k),Q(e,.1,g*k)],[s,c,c,s],U([a,0,a,h,e,h,e,0]))}
 b.face(m,[Q(0,h,g-.06),Q(0,h,.06-g),Q(L,h,.06-g),Q(L,h,g-.06)],c,U([0,0,0,w,L,w,L,0]))
}
