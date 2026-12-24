// Cuánto se distingue de día un santuario lejano: dibuja su malla con el procesador, a 1280×720 y 71° de campo, con la
// misma luz, bruma y crecimiento del sombreador de torresLejanas.js, y compara el blanco con lo que lo rodea.
//   node source/contrasteSantuario.mjs carpeta   guarda además un recorte ampliado de cada sitio (PPM)
import * as T from '../dist/three.module.min.js'
import {relojSolar,leerHora} from '../dist/cielo.js'
import {luzDelDia} from '../dist/luzDelDia.js'
const F=720/2/Math.tan(35.5*Math.PI/180),suave=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
export const crece=(d,realce=1)=>Math.min(6.2,1+.0004*Math.max(0,d-800))*(1+(realce-1)*suave(d,1450,2900))
// Curva de tonos de cine: de luz lineal a lo que se ve, también lineal.
const tono=c=>c.map(v=>{v*=.92;return Math.min(1,Math.max(0,v*(2.51*v+.03)/(v*(2.43*v+.59)+.14)))})
const brillo=c=>.2126*c[0]+.7152*c[1]+.0722*c[2]
// Medidos en las fotos del 24-dic-2026: nube al sol y azul despejado, ya en pantalla.
export const CIELOS={nube:[.92,.89,.82],despejado:[.305,.546,.775]}
export function contraste(malla,control,santuario,lejana,[x,z,alto=1.65],hora=null){
 const reloj=relojSolar(T),tarde=reloj.fijar(leerHora(hora)),l=luzDelDia(tarde,reloj.rumbo.y),sol=l.colorSol.map(v=>v*l.sol),cielo=l.colorCielo.map(v=>v*l.cielo),bruma=l.bruma.map(v=>v*.72),R=reloj.rumbo
 const {position:P,normal:N,tono:C,dato:D}=malla.geometry.attributes,I=malla.geometry.index
 const ojo=[x,lejana(x,z)+alto,z],dx=santuario.x-x,dz=santuario.z-z,d=Math.hypot(dx,dz),e=crece(d,santuario.realce),f=new T.Vector3(dx,santuario.y+8-ojo[1],dz).normalize(),der=new T.Vector3().crossVectors(f,new T.Vector3(0,1,0)).normalize(),arr=new T.Vector3().crossVectors(der,f)
 const W=112,H=64,M=3,w=W*M,h=H*M,zb=new Float64Array(w*h).fill(1e9),im=new Float64Array(w*h*3),clase=new Uint8Array(w*h)
 const aire=(c,q)=>c.map((v,i)=>{const p=Math.exp(-q*[.000085,.00011,.00016][i]);return v*p+bruma[i]*(1-p)})
 // Cerro: por cada rayo, el primer cruce con la malla lejana.
 const monte=tono(aire([.03,.055,.014].map((v,i)=>v*(sol[i]*.45+cielo[i])*.3183),d))
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const u=(i+.5-w/2)/M/F,v=(h/2-j-.5)/M/F,r=[0,1,2].map(k=>[f.x,f.y,f.z][k]+[der.x,der.y,der.z][k]*u+[arr.x,arr.y,arr.z][k]*v)
  for(let s=d*.55;s<d*1.35;s+=20)if(lejana(ojo[0]+r[0]*s,ojo[2]+r[2]*s)>ojo[1]+r[1]*s){zb[j*w+i]=s;im.set(monte,3*(j*w+i));clase[j*w+i]=1;break}
 }
 const ux=dx/d,uz=dz/d
 const p=i=>{
  let q=[P.getX(i),P.getY(i),P.getZ(i)]
  // El monte de atrás gira con la cámara y los árboles sembrados se hunden, igual que en el sombreador.
  const sale=suave(d,700,1700),g=D.getX(i),A=45*e
  if(g<-1.5||g>=-1.1){
   if(g<-1.5){const s=(q[0]-santuario.x)*e;q=[santuario.x-uz*s+ux*A,santuario.y+(q[1]-santuario.y-60*(1-sale))*e+Math.max(0,santuario.y-ojo[1])*A/d,santuario.z+ux*s+uz*A]}
   else q=[santuario.x,santuario.y,santuario.z].map((b,k)=>b+(q[k]-b)*e)
  }else q[1]-=60*sale
  const c=[santuario.x,santuario.y,santuario.z].map((b,k)=>q[k]-ojo[k]),Z=c[0]*f.x+c[1]*f.y+c[2]*f.z;return [(c[0]*der.x+c[1]*der.y+c[2]*der.z)/Z*F*M+w/2,h/2-(c[0]*arr.x+c[1]*arr.y+c[2]*arr.z)/Z*F*M,Z]}
 for(let t=0;t<I.count;t+=3){
  const k=[0,1,2].map(j=>I.getX(t+j));if(D.getW(k[0])!==control||D.getZ(k[0])<3.5)continue
  const [a,b,c]=k.map(p),A=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(A>=0)continue
  const n=[N.getX(k[0]),N.getY(k[0]),N.getZ(k[0])],nl=Math.max(0,n[0]*R.x+n[1]*R.y+n[2]*R.z),verde=D.getX(k[0])<0,o=verde?suave(d,600,1700):0
  const base=[C.getX(k[0]),C.getY(k[0]),C.getZ(k[0])].map((v,i)=>v+(Math.min(v,[.017,.031,.012][i])-v)*o),col=tono(aire(base.map((v,i)=>v*(sol[i]*nl+cielo[i]*(n[1]>.5?1:.68))*.3183),d*(verde?.25:.35))),cl=verde?2:brillo(base)>.45?4:3
  for(let j=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1])));j<=Math.min(h-1,Math.max(a[1],b[1],c[1]));j++)for(let i=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0])));i<=Math.min(w-1,Math.max(a[0],b[0],c[0]));i++){
   const X=i+.5,Y=j+.5,v=((X-a[0])*(c[1]-a[1])-(Y-a[1])*(c[0]-a[0]))/A,u=((b[0]-a[0])*(Y-a[1])-(b[1]-a[1])*(X-a[0]))/A;if(v<0||u<0||v+u>1)continue
   const Z=a[2]+(b[2]-a[2])*v+(c[2]-a[2])*u,q=j*w+i;if(Z>=zb[q])continue;zb[q]=Z;im.set(col,3*q);clase[q]=cl
  }
 }
 const r={d:Math.round(d),W,H}
 for(const [nombre,fondo] of Object.entries(CIELOS)){
  // A píxeles de pantalla, promediando las muestras.
  const L=new Float64Array(W*H),B=new Float64Array(W*H),px=new Float64Array(W*H*3)
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const q=j*w+i,Q=(j/M|0)*W+(i/M|0),c=clase[q]?[im[3*q],im[3*q+1],im[3*q+2]]:fondo;for(let k=0;k<3;k++)px[3*Q+k]+=c[k]/M/M;L[Q]+=brillo(c)/M/M;if(clase[q]===4)B[Q]+=1/M/M}
  // Blanco: píxeles donde el templo ocupa más de la mitad. Alrededor: los que quedan a tres píxeles o menos.
  let n=0,s=0,m=0,a=0,o=0;const blanco=q=>B[q]>.5
  for(let j=3;j<H-3;j++)for(let i=3;i<W-3;i++){const q=j*W+i
   if(blanco(q)){n++;s+=L[q];continue}
   let cerca=false;for(let v=-3;v<=3&&!cerca;v++)for(let u=-3;u<=3;u++)if(blanco(q+v*W+u)){cerca=true;break}
   if(cerca&&B[q]<.1){m++;a+=L[q];if(L[q]<.3)o++}}
  r[nombre]={blancos:n,contraste:n?+((s/n+.05)/(a/m+.05)).toFixed(2):0,oscuro:m?+(o/m).toFixed(2):0,px}
 }
 return r
}
