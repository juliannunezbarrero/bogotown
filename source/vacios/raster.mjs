// Raster global de 2 m del suelo del juego y sus manchas de vacío. Lo usan manchas.mjs y pintar.mjs.
// Vacío = suelo que el juego pinta como concreto por defecto (ni vía, ni andén de 3 m,
// ni edificio, ni zona de OSM, ni celda que la regla pinta de pasto) y que además queda
// a más de 8 m de cualquiera de esas cosas. Las manchas cruzan celdas.
// Con pintado=true también cuenta como pasto el suelo de dist/sueloPintado.js; las ids de
// las manchas sólo son estables con pintado=false (las de clasificacion.json salen así).
// sin='etiqueta' ignora las zonas con esa etiqueta (tercer campo), o las que cumplan sin(zona), para que un guion mida el suelo sin lo suyo.
import {readdirSync,readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'
import {sectorRural} from '../../dist/urbana.js'
export const N=128,P=2
export async function rasterVacios(raiz,{pintado=false,sin,laderas=false}={}){
 const carpetas=[['urbana','ciudad/urbana'],['nucleo','ciudad'],['norte','ciudad/norte']]
 const celdas=[]
 for(const [grupo,dir] of carpetas)for(const f of readdirSync(raiz+'/dist/'+dir)){
  const m=/^(-?\d+)_(-?\d+)\.bin$/.exec(f);if(!m)continue
  let d;try{d=JSON.parse(gunzipSync(readFileSync(raiz+'/dist/'+dir+'/'+f)))}catch{continue}
  if(Array.isArray(d)&&Array.isArray(d[0]))celdas.push({grupo,i:+m[1],j:+m[2],d})
 }
 let i0=Infinity,i1=-Infinity,j0=Infinity,j1=-Infinity
 for(const c of celdas){i0=Math.min(i0,c.i);i1=Math.max(i1,c.i);j0=Math.min(j0,c.j);j1=Math.max(j1,c.j)}
 const W=(i1-i0+1)*N,H=(j1-j0+1)*N,X0=i0*256-128,Z0=j0*256-243
 // 0 fuera del mapa, 1 vía, 2 andén, 3 edificio, 4 verde OSM, 5 agua, 6 plaza/cancha, 7 pasto por regla, 8 concreto por defecto
 const G=new Uint8Array(W*H)
 function rellenar(ring,v){
  let a=Infinity,b=-Infinity
  for(const [,z] of ring){a=Math.min(a,z);b=Math.max(b,z)}
  const r0=Math.max(0,Math.floor((a/10-Z0)/P)),r1=Math.min(H-1,Math.floor((b/10-Z0)/P))
  for(let r=r0;r<=r1;r++){
   const zc=(Z0+(r+.5)*P)*10,xs=[]
   for(let k=0,m=ring.length-1;k<ring.length;m=k++){
    const [x1,z1]=ring[k],[x2,z2]=ring[m]
    if((z1>zc)!==(z2>zc))xs.push(x1+(zc-z1)*(x2-x1)/(z2-z1))
   }
   xs.sort((p,q)=>p-q)
   for(let k=0;k+1<xs.length;k+=2){
    const c0=Math.max(0,Math.ceil((xs[k]/10-X0)/P-.5)),c1=Math.min(W-1,Math.floor((xs[k+1]/10-X0)/P-.5))
    for(let c=c0;c<=c1;c++)if(G[r*W+c])G[r*W+c]=v
   }
  }
 }
 function banda(pts,rad,v,solo){
  for(let k=1;k<pts.length;k++){
   const x1=pts[k-1][0]/10,z1=pts[k-1][1]/10,x2=pts[k][0]/10,z2=pts[k][1]/10,dx=x2-x1,dz=z2-z1,l2=dx*dx+dz*dz||1e-9
   const c0=Math.max(0,Math.floor((Math.min(x1,x2)-rad-X0)/P)),c1=Math.min(W-1,Math.floor((Math.max(x1,x2)+rad-X0)/P))
   const r0=Math.max(0,Math.floor((Math.min(z1,z2)-rad-Z0)/P)),r1=Math.min(H-1,Math.floor((Math.max(z1,z2)+rad-Z0)/P))
   for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){
    const x=X0+(c+.5)*P,z=Z0+(r+.5)*P,t=Math.max(0,Math.min(1,((x-x1)*dx+(z-z1)*dz)/l2)),q=r*W+c
    if(G[q]&&Math.hypot(x-x1-t*dx,z-z1-t*dz)<=rad&&(!solo||G[q]>=7))G[q]=v
   }
  }
 }
 // 1) Base de cada celda: concreto por defecto o pasto por la regla `verde` de fasesSuelo (dist/ciudad.js).
 for(const {i,j,d} of celdas){
  const edif=(d[1]||[]).length,vias=(d[0]||[]).filter(v=>Math.abs(v[6]||0)<2).length
  const verde=i>=6&&(!edif||vias<4)||(j>46||i< -11)&&!edif&&vias<4||sectorRural(i,j)
  const c0=(i-i0)*N,r0=(j-j0)*N
  for(let r=0;r<N;r++)G.fill(verde?7:8,(r0+r)*W+c0,(r0+r)*W+c0+N)
 }
 // 2) Zonas, andenes, vías y edificios (en ese orden, como los tapa el juego).
 for(const {d} of celdas){
  try{
   for(const z of d[2]||[]){const t=z[0],r=z[1];if(z[2]==='ladera'&&!laderas)continue // fondo de source/vacios/arbolar.mjs: va encima del pasto pintado
    if(!Array.isArray(r)||r.length<2||sin&&(typeof sin==='function'?sin(z):z[2]===sin))continue
    if(t>=1&&t<=5)rellenar(r,t<=2?4:t===3?5:6)
    else if(t>=6)banda(r,[.9,1.2,2.5,1.3,3.3][t-6]||1,t>=9?5:2)}
  }catch{}
 }
 for(const {d} of celdas)for(const v of d[0]||[])if(Array.isArray(v[3]))banda(v[3],v[0]/100+3,2,true)
 for(const {d} of celdas)for(const v of d[0]||[])if(Array.isArray(v[3]))banda(v[3],v[0]/100,1)
 for(const {d} of celdas)for(const e of d[1]||[]){const r=e[3];if(Array.isArray(r)&&r.length>2&&Array.isArray(r[0]))rellenar(r,3)}
 // 2b) Suelo pintado: el concreto visible de cada bloque marcado pasa a pasto (7).
 let pintados=0
 const modulo=raiz+'/dist/sueloPintado.js'
 if(pintado&&existsSync(modulo)){
  const {coberturaSuelo}=await import(pathToFileURL(modulo).href)
  for(const {i,j} of celdas){
   const b=coberturaSuelo(i,j);if(!b)continue
   const c0=(i-i0)*N,r0=(j-j0)*N
   for(let k=0;k<256;k++)if(b[k]===1){
    const bx=k>>4,bz=k&15
    for(let r=0;r<8;r++)for(let c=0;c<8;c++){const q=(r0+bz*8+r)*W+c0+bx*8+c;if(G[q]===8){G[q]=7;pintados++}}
   }
  }
 }
 // 3) Vacío profundo: erosión de 4 píxeles (8 m) del concreto por defecto. El borde del mapa no cuenta como "algo".
 let E=new Uint8Array(W*H)
 for(let q=0;q<W*H;q++)E[q]=G[q]===8||G[q]===0?1:0
 for(let p=0;p<4;p++){
  const n=new Uint8Array(W*H)
  for(let r=1;r<H-1;r++)for(let c=1;c<W-1;c++){const q=r*W+c;n[q]=E[q]&E[q-1]&E[q+1]&E[q-W]&E[q+W]}
  E=n
 }
 for(let q=0;q<W*H;q++)if(G[q]!==8)E[q]=0
 // 4) Manchas: componentes conexas del vacío profundo, numeradas en orden de recorrido del raster.
 const pila=new Int32Array(W*H>>2),manchas=[],M=new Int32Array(W*H)
 for(let s=0;s<W*H;s++){
  if(!E[s]||M[s])continue
  const id=manchas.length+1;let n=0,sx=0,sz=0,a=W,b=H,c=0,d=0,tope=0
  pila[tope++]=s;M[s]=id
  while(tope){
   const q=pila[--tope],r=(q/W)|0,k=q-r*W
   n++;sx+=k;sz+=r;a=Math.min(a,k);b=Math.min(b,r);c=Math.max(c,k);d=Math.max(d,r)
   for(const v of [q-1,q+1,q-W,q+W])if(v>=0&&v<W*H&&E[v]&&!M[v]&&tope<pila.length){M[v]=id;pila[tope++]=v}
  }
  manchas.push({id,area:n*P*P,x:X0+(sx/n+.5)*P,z:Z0+(sz/n+.5)*P,ancho:(c-a+1)*P,alto:(d-b+1)*P,caja:[a,b,c,d]})
 }
 return {celdas,G,E,M,manchas,W,H,X0,Z0,i0,j0,pintados}
}
