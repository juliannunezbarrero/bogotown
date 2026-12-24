// Sopa de triángulos con normal, uv y color lineal por esquina, y las
// operaciones para armar las piezas: rejillas, recortes, tubos y soldadura.
import {abs,hypot,sqrt,sin,cos,PI,min,max,mezcla} from './forma.mjs'
export const N=11 // x y z · nx ny nz · u v · r g b
const lineal=c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4
export const tono=h=>[h>>16&255,h>>8&255,h&255].map(v=>lineal(v/255))
export const resta=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],suma=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k]
export const cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],punto=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
export const unir=a=>{const l=hypot(...a)||1;return [a[0]/l,a[1]/l,a[2]/l]},entre=(a,b,t)=>a.map((v,i)=>mezcla(v,b[i],t))
export class Malla{
 constructor(color=[1,1,1],uv=[0,0]){this.d=[];this.color=color;this.uv=uv}
 get tris(){return this.d.length/N/3}
 tri(a,b,c,ua=this.uv,ub=ua,uc=ua,color=this.color){
  for(const [p,u] of [[a,ua],[b,ub],[c,uc]])this.d.push(p[0],p[1],p[2],0,0,0,u[0],u[1],color[0],color[1],color[2])
  return this
 }
 // Filas de puntos. Con `cierra`, la última columna se une a la primera.
 rejilla(filas,{uv=null,cierra=false,voltear=false,color=null}={}){
  const m=filas[0].length
  for(let i=0;i<filas.length-1;i++)for(let j=0;j<(cierra?m:m-1);j++){
   const k=(j+1)%m,a=filas[i][j],b=filas[i+1][j],c=filas[i+1][k],d=filas[i][k]
   const U=uv?[uv(i,j),uv(i+1,j),uv(i+1,j+1),uv(i,j+1)]:[this.uv,this.uv,this.uv,this.uv],q=color?color(i,j):this.color
   const pon=(x,y,z,p,r,s)=>{
    if(hypot(...cruz(resta(y,x),resta(z,x)))<1e-10)return
    voltear?this.tri(x,z,y,p,s,r,q):this.tri(x,y,z,p,r,s,q)
   }
   // La diagonal corta sigue mejor la curva.
   if(hypot(...resta(a,c))<=hypot(...resta(b,d))){pon(a,b,c,U[0],U[1],U[2]);pon(a,c,d,U[0],U[2],U[3])}
   else{pon(a,b,d,U[0],U[1],U[3]);pon(b,c,d,U[1],U[2],U[3])}
  }
  return this
 }
 tapa(anillo,centro=null,voltear=false,uvs=null){
  const c=centro??anillo.reduce((a,b)=>suma(a,b)).map(v=>v/anillo.length),n=anillo.length
  for(let i=0;i<n;i++){
   const a=anillo[i],b=anillo[(i+1)%n],u=uvs?[uvs(c),uvs(a),uvs(b)]:[this.uv,this.uv,this.uv]
   if(hypot(...cruz(resta(a,c),resta(b,c)))<1e-10)continue
   voltear?this.tri(c,b,a,u[0],u[2],u[1]):this.tri(c,a,b,...u)
  }
  return this
 }
 // Volumen con signo: positivo si las caras miran hacia afuera.
 volumen(){
  let v=0;const d=this.d
  for(let i=0;i<d.length;i+=3*N)v+=punto([d[i],d[i+1],d[i+2]],cruz([d[i+N],d[i+N+1],d[i+N+2]],[d[i+2*N],d[i+2*N+1],d[i+2*N+2]]))
  return v/6
 }
 voltear(){
  const d=this.d
  for(let i=0;i<d.length;i+=3*N)for(let k=0;k<N;k++){const t=d[i+N+k];d[i+N+k]=d[i+2*N+k];d[i+2*N+k]=t}
  for(let i=0;i<d.length;i+=N){d[i+3]*=-1;d[i+4]*=-1;d[i+5]*=-1}
  return this
 }
 afuera(){return this.volumen()<0?this.voltear():this}
 // Normales promediadas por área hasta el ángulo de quiebre.
 suavizar(grados=38){
  const d=this.d,n=d.length/N/3,limite=cos(grados*PI/180),mapa=new Map(),caras=[]
  const clave=i=>Math.round(d[i]*2e4)+','+Math.round(d[i+1]*2e4)+','+Math.round(d[i+2]*2e4)
  for(let t=0;t<n;t++){
   const i=t*3*N,p=[0,1,2].map(k=>[d[i+k*N],d[i+k*N+1],d[i+k*N+2]]),c=cruz(resta(p[1],p[0]),resta(p[2],p[0]))
   caras.push({c,u:unir(c)})
   for(let k=0;k<3;k++){const q=clave(i+k*N);(mapa.get(q)??mapa.set(q,[]).get(q)).push(t)}
  }
  for(let t=0;t<n;t++)for(let k=0;k<3;k++){
   const i=(t*3+k)*N,s=[0,0,0]
   for(const o of mapa.get(clave(i)))if(punto(caras[o].u,caras[t].u)>=limite)for(let a=0;a<3;a++)s[a]+=caras[o].c[a]
   const u=unir(s);d[i+3]=u[0];d[i+4]=u[1];d[i+5]=u[2]
  }
  return this
 }
 // Aplicar una función al punto (y su parte lineal a la normal).
 mover([x=0,y=0,z=0]){const d=this.d;for(let i=0;i<d.length;i+=N){d[i]+=x;d[i+1]+=y;d[i+2]+=z}return this}
 girar(eje,a){
  const c=cos(a),s=sin(a),d=this.d,[p,q]=eje==='x'?[1,2]:eje==='y'?[2,0]:[0,1]
  for(let i=0;i<d.length;i+=N)for(const o of [0,3]){const u=d[i+o+p],v=d[i+o+q];d[i+o+p]=c*u-s*v;d[i+o+q]=s*u+c*v}
  return this
 }
 base(x,y,z){const d=this.d;for(let i=0;i<d.length;i+=N)for(const o of [0,3]){const [a,b,c]=[d[i+o],d[i+o+1],d[i+o+2]];for(let k=0;k<3;k++)d[i+o+k]=x[k]*a+y[k]*b+z[k]*c}return this}
 escalar(x,y=x,z=x){
  const d=this.d
  for(let i=0;i<d.length;i+=N){d[i]*=x;d[i+1]*=y;d[i+2]*=z;const u=unir([d[i+3]/x,d[i+4]/y,d[i+5]/z]);d[i+3]=u[0];d[i+4]=u[1];d[i+5]=u[2]}
  return x*y*z<0?this.voltearCaras():this
 }
 voltearCaras(){const d=this.d;for(let i=0;i<d.length;i+=3*N)for(let k=0;k<N;k++){const t=d[i+N+k];d[i+N+k]=d[i+2*N+k];d[i+2*N+k]=t}return this}
 espejo(){return this.copia().escalar(-1,1,1)}
 copia(){const m=new Malla(this.color,this.uv);m.d=this.d.slice();return m}
 mas(...otras){for(const o of otras.flat())for(let i=0;i<o.d.length;i++)this.d.push(o.d[i]);return this}
 pintar(f){const d=this.d;for(let i=0;i<d.length;i+=N){const c=typeof f==='function'?f([d[i],d[i+1],d[i+2]],[d[i+3],d[i+4],d[i+5]]):f;if(c){d[i+8]=c[0];d[i+9]=c[1];d[i+10]=c[2]}}return this}
 mapear(f){const d=this.d;for(let i=0;i<d.length;i+=N){const u=f([d[i],d[i+1],d[i+2]],[d[i+3],d[i+4],d[i+5]],[d[i+6],d[i+7]]);d[i+6]=u[0];d[i+7]=u[1]}return this}
 deformar(f){const d=this.d;for(let i=0;i<d.length;i+=N){const p=f([d[i],d[i+1],d[i+2]],[d[i+3],d[i+4],d[i+5]]);d[i]=p[0];d[i+1]=p[1];d[i+2]=p[2]}return this}
 // Partir por el signo de f: [dentro, fuera].
 cortar(f){
  const A=new Malla(this.color,this.uv),B=new Malla(this.color,this.uv),d=this.d
  for(let i=0;i<d.length;i+=3*N){
   const v=[0,1,2].map(k=>d.slice(i+k*N,i+k*N+N)),s=v.map(q=>f(q))
   if(s.every(q=>q<0)){A.d.push(...v[0],...v[1],...v[2]);continue}
   if(s.every(q=>q>=0)){B.d.push(...v[0],...v[1],...v[2]);continue}
   const den=[],fue=[]
   for(let k=0;k<3;k++){
    const a=v[k],b=v[(k+1)%3],sa=s[k],sb=s[(k+1)%3]
    ;(sa<0?den:fue).push(a)
    if(sa<0!==sb<0){
     let lo=0,hi=1
     for(let q=0;q<14;q++){const t=(lo+hi)/2;f(entre(a,b,t))<0===sa<0?lo=t:hi=t}
     const c=entre(a,b,(lo+hi)/2),u=unir([c[3],c[4],c[5]]);c[3]=u[0];c[4]=u[1];c[5]=u[2]
     den.push(c);fue.push(c)
    }
   }
   for(const [l,M] of [[den,A],[fue,B]])for(let k=1;k<l.length-1;k++)M.d.push(...l[0],...l[k],...l[k+1])
  }
  return [A,B]
 }
}
// Tubo de sección propia a lo largo de una línea quebrada. `perfil(f)` da los
// puntos [a,b] de la sección; `ref` fija hacia dónde apunta b.
export function tubo(linea,perfil,{color,uv,ref=[0,0,1],tapas=true,quiebre=40}={}){
 const m=new Malla(color,uv),filas=[],n=linea.length
 linea.forEach((p,i)=>{
  const t=unir(resta(linea[min(n-1,i+1)],linea[max(0,i-1)]))
  let b=unir(suma(ref,t,-punto(ref,t)));const a=cruz(b,t)
  filas.push(perfil(i/(n-1),i).map(([u,v])=>suma(suma(p,a,u),b,v)))
 })
 m.rejilla(filas,{cierra:true})
 if(tapas){m.tapa(filas[0],null,false);m.tapa(filas.at(-1),null,true)}
 return m.afuera().suavizar(quiebre)
}
export const circulo=(r,n=10,rb=r)=>Array.from({length:n},(_,i)=>[r*cos(2*PI*i/n),rb*sin(2*PI*i/n)])
export const barra=(a,b,r,color,uv,n=8,r2=r)=>tubo([a,b],f=>circulo(mezcla(r,r2,f),n),{color,uv,ref:abs(b[2]-a[2])>.8*hypot(...resta(b,a))?[0,1,0]:[0,0,1]})
// Perfil aerodinámico simétrico: cuerda a lo largo de b.
export const lagrima=(c,g,n=7)=>{const r=[];for(let i=0;i<=n;i++){const x=(1-cos(PI*i/n))/2;r.push([g*2.6*(sqrt(x)*.6-.6*x+.2*x*(1-x)),(x-.35)*c])}
 return [...r,...r.slice(1,-1).reverse().map(([a,b])=>[-a,b])]}
// Revolución alrededor del eje x, y o z de un perfil [radio, avance].
export function torno(perfil,n=24,{eje='z',color,uv,quiebre=35,colores=null}={}){
 const m=new Malla(color,uv),filas=perfil.map(([r,z])=>Array.from({length:n},(_,j)=>{const a=2*PI*j/n;return [r*cos(a),r*sin(a),z]}))
 m.rejilla(filas,{cierra:true,color:colores?i=>colores[min(i,colores.length-1)]:null})
 m.suavizar(quiebre)
 if(eje==='x')m.girar('y',PI/2);else if(eje==='y')m.girar('x',-PI/2)
 return m
}
// Caja con bordes biselados, centrada.
export function caja(w,h,d,b=.004,color,uv){
 b=min(b,w*.49,h*.49,d*.49)
 const m=new Malla(color,uv),[X,Y,Z]=[w/2,h/2,d/2],filas=[]
 const an=(e,z)=>[[X-e,Y-e-b],[X-e-b,Y-e],[-X+e+b,Y-e],[-X+e,Y-e-b],[-X+e,-Y+e+b],[-X+e+b,-Y+e],[X-e-b,-Y+e],[X-e,-Y+e+b]].map(([x,y])=>[x,y,z])
 filas.push(an(b,-Z),an(0,-Z+b),an(0,Z-b),an(b,Z))
 m.rejilla(filas,{cierra:true,voltear:true});m.tapa(filas[0],null,true);m.tapa(filas[3])
 return m.afuera().suavizar(30)
}
// Prisma de un contorno 2D [x,y] entre z0 y z1.
export function prisma(pol,z0,z1,color,uv,quiebre=30){
 const m=new Malla(color,uv),a=pol.map(([x,y])=>[x,y,z0]),b=pol.map(([x,y])=>[x,y,z1])
 m.rejilla([a,b],{cierra:true});m.tapa(a,null,true);m.tapa(b)
 return m.afuera().suavizar(quiebre)
}
// Loft de anillos cerrados con tapas.
export function loft(anillos,{color,uv,tapas=true,quiebre=50,mapa=null}={}){
 const m=new Malla(color,uv);m.rejilla(anillos,{cierra:true,uv:mapa})
 if(tapas){m.tapa(anillos[0],null,true);m.tapa(anillos.at(-1))}
 return m.afuera().suavizar(quiebre)
}
export function esfera(rx,ry=rx,rz=rx,n=14,k=9,color,uv){
 const p=[];for(let i=0;i<=k;i++){const a=PI*i/k;p.push([max(1e-5,sin(a)),-cos(a)])}
 return torno(p,n,{color,uv,quiebre:80}).afuera().escalar(rx,ry,rz)
}
