// Busca calles cuyo asfalto se cruza con otro piso, o que quedan tapadas por uno ajeno.
//   node source/pisos_encimados.mjs [parte de]  [celda ...]
// Cada 3 m de calle, en el eje y a los lados, mira las capas casi horizontales. «cruza»: las dos de más arriba quedan a
// menos de 3 mm, así que se ven triángulos de ambas o parpadea (las losas del barrio van a 6 o 13, casasPopulares.js). «tapa»: un piso
// que no es calzada queda encima del asfalto, de 3 cm a 1 m. «asoma»: en un parque, el concreto de base sale por encima del pasto
// (metros cuadrados, con una muestra cada 4 m); se arregla poniendo la cuadra en `quebradas` (crucesZonas.js).
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {preparar}=await import('./prueba_carga.mjs'),{construirSector,cargar,mats}=await preparar(false),{altura}=await cargar('relieve'),{asignarNiveles}=await cargar('desniveles')
const {abs,floor,hypot,max,min,round}=Math,nombre=new Map();for(const k in mats)nombre.set(mats[k],k)
const arg=process.argv.slice(2),parte=/^\d+$/.test(arg[0])?+arg.shift():0,de=/^\d+$/.test(arg[0])?+arg.shift():1
const D=new URL('../dist/',import.meta.url),ruta={};for(const c of ['ciudad/','ciudad/norte/','ciudad/urbana/'])for(const f of readdirSync(new URL(c,D)))if(/^-?\d+_-?\d+\.bin$/.test(f))ruta[f.slice(0,-4)]=c+f
let lista=arg.length?arg:[...new Set(String(readFileSync(new URL('sedes.js',D))).match(/-?\d+_-?\d+/g))].filter(c=>ruta[c]);lista=lista.filter((_,k)=>k%de===parte)
const VIA=new Set(['paint','ejes'])
for(const c of lista){
 const datos=JSON.parse(gunzipSync(readFileSync(new URL(ruta[c],D)))),vias=datos[0];asignarNiveles(vias,c)
 const [i,j]=c.split('_').map(Number),X0=i*256-128,Z0=j*256-243,G=8,R=33,casilla=Array.from({length:R*R},()=>[]),P=[]
 vias.forEach((v,n)=>{if(v[6])return
  for(let k=1;k<v[3].length;k++){const [a,b]=v[3][k-1].map(q=>q/10),[e,f]=v[3][k].map(q=>q/10),l=hypot(e-a,f-b);if(l<1)continue
   for(let s=1.5;s<l;s+=3)for(const o of [-.6,0,.6]){const w=o*v[0]/100,x=a+(e-a)*s/l-(f-b)/l*w,z=b+(f-b)*s/l+(e-a)/l*w,u=floor((x-X0)/G),q=floor((z-Z0)/G);if(u<0||q<0||u>=R||q>=R)continue
    const p={x,z,n,via:-9,otros:[]};P.push(p);casilla[u*R+q].push(p)}}})
 const verdes=datos[2].filter(q=>q[0]<=2&&q[1].length>2).map(q=>q[1].map(([a,b])=>[a/10,b/10])),en=(q,x,z)=>{let d=false;for(let a=0,b=q.length-1;a<q.length;b=a++)if((q[a][1]>z)!==(q[b][1]>z)&&x<(q[b][0]-q[a][0])*(z-q[a][1])/(q[b][1]-q[a][1])+q[a][0])d=!d;return d}
 if(verdes.length)for(let x=X0+2;x<X0+256;x+=4)for(let z=Z0+2;z<Z0+256;z+=4)if(verdes.some(q=>en(q,x,z))){const p={x,z,n:-1,via:-9,otros:[]};P.push(p);casilla[floor((x-X0)/G)*R+floor((z-Z0)/G)].push(p)}
 if(!P.length)continue
 let g;try{g=await construirSector(c,2)}catch(e){console.log('sin armar',c,String(e.message).split('\n')[0].slice(0,120));continue}
 g.updateMatrixWorld(true)
 g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.material?.transparent)return
  const m=nombre.get(o.material)??o.material?.name??'',p=o.geometry.attributes.position,ix=o.geometry.index,col=o.geometry.attributes.color,M=ix?ix.count:p.count,E=o.matrixWorld.elements
  for(let k=0;k<M;k+=3){const I=ix?[ix.getX(k),ix.getX(k+1),ix.getX(k+2)]:[k,k+1,k+2],[A,B,C]=I.map(q=>[p.getX(q)+E[12],p.getY(q)+E[13],p.getZ(q)+E[14]]),d=(B[2]-C[2])*(A[0]-C[0])+(C[0]-B[0])*(A[2]-C[2]);if(abs(d)<1e-5)continue
   const x0=min(A[0],B[0],C[0]),x1=max(A[0],B[0],C[0]),z0=min(A[2],B[2],C[2]),z1=max(A[2],B[2],C[2]);if(max(A[1],B[1],C[1])-min(A[1],B[1],C[1])>.6*hypot(x1-x0,z1-z0)+.02)continue
   for(let u=max(0,floor((x0-X0)/G));u<=min(R-1,floor((x1-X0)/G));u++)for(let q=max(0,floor((z0-Z0)/G));q<=min(R-1,floor((z1-Z0)/G));q++)for(const s of casilla[u*R+q]){
    const w=((B[2]-C[2])*(s.x-C[0])+(C[0]-B[0])*(s.z-C[2]))/d,v=((C[2]-A[2])*(s.x-C[0])+(A[0]-C[0])*(s.z-C[2]))/d;if(w<0||v<0||w+v>1)continue
    const y=w*A[1]+v*B[1]+(1-w-v)*C[1];s.suelo??=altura(s.x,s.z);if(y-s.suelo<-.8||y-s.suelo>1.2)continue
    if(m==='road')s.via=max(s.via,y-s.suelo);if(!VIA.has(m))s.otros.push([m,y-s.suelo,col?col.getX(I[0]).toFixed(2)+'/'+col.getY(I[0]).toFixed(2):''])}}})
 const T=new Map(),anota=(tipo,s,k)=>{const id=tipo+s.n+'|'+k;if(!T.has(id))T.set(id,{tipo,n:s.n,k,cuantos:0,donde:[round(s.x),round(s.z)]});T.get(id).cuantos++}
 let asoma=0,lugar;for(const s of P)if(s.n<0){const alto=[...s.otros].sort((a,b)=>b[1]-a[1])[0];if(alto?.[0]==='paving'&&alto[2]==='0.56/0.72'&&s.otros.some(q=>q[0]==='grass')){asoma+=16;lugar??=[round(s.x),round(s.z)]}}
 if(asoma>=48)console.log('asoma',c,asoma,lugar.join(','))
 for(const s of P){if(s.via<-8||s.n<0)continue;const mejor=new Map();for(const [m,y,t] of s.otros){const k=(m||'losas')+' '+t;mejor.set(k,max(mejor.get(k)??-9,y))}
  const L=[...mejor].filter(([,y])=>y<s.via+.06).sort((a,b)=>b[1]-a[1])
  if(L.length>1&&L[0][1]-L[1][1]<.003)anota('cruza',s,L[0][0].split(' ')[0]<L[1][0].split(' ')[0]?L[0][0]+' + '+L[1][0]:L[1][0]+' + '+L[0][0])
  for(const [k,y] of mejor)if(!k.startsWith('road')&&y-s.via>.03&&y-s.via<1)anota('tapa',s,k)}
 for(const r of T.values())if(r.cuantos>=(r.tipo==='cruza'?3:4))console.log(r.tipo,c,vias[r.n][2],'·',r.k,'·',r.cuantos,r.donde.join(','))
}
process.exit(0)
