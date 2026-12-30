// Nivel lejano de las personas realistas: un índice nuevo sobre los mismos
// vértices de dist/calle/<clave>.bin (posición, piel, pesos y UV intactos).
// Colapsa aristas hacia un vértice existente con error cuadrático (QEM) y
// respeta las costuras de UV: un vértice de costura solo se mueve si todas
// sus copias tienen a dónde ir en su misma isla. Los bordes abiertos no se mueven.
// Uso: node source/personas/lejos.mjs [triángulos=1300] [clave ...]
// Escribe dist/calle/<clave>.lejos.bin (Uint16, little-endian).
import {readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {pathToFileURL} from 'node:url'

const calle=new URL('../../dist/calle/',import.meta.url)

export function leer(clave){
 let d=readFileSync(new URL(clave+'.bin',calle))
 if(d[0]===0x1f)d=gunzipSync(d)
 const n=d.readUInt32LE(12),j=JSON.parse(d.subarray(20,20+n)),bin=d.subarray(28+n)
 if(!j.asset?.extras?.realista)return null
 const acc=i=>{
  const a=j.accessors[i],v=j.bufferViews[a.bufferView],o=bin.byteOffset+(v.byteOffset||0)+(a.byteOffset||0)
  const C={5126:Float32Array,5123:Uint16Array,5125:Uint32Array,5121:Uint8Array}[a.componentType],k={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}[a.type]
  return new C(bin.buffer.slice(o,o+a.count*k*C.BYTES_PER_ELEMENT))
 }
 const mallas=j.meshes.filter(m=>m.primitives[0].attributes.JOINTS_0)
 if(mallas.length!==1||mallas[0].primitives.length!==1)throw Error(clave+': se espera una sola malla con piel')
 const p=mallas[0].primitives[0]
 return {P:acc(p.attributes.POSITION),I:acc(p.indices),meta:j.asset.extras.lejos}
}

// importa(v): cuánto más pesa el error alrededor del vértice v (la cara, por ejemplo). sueltos: los bordes abiertos también se
// reducen, para mallas que se ven de lejos.
export function simplificar(P,I,meta,importa=()=>1,sueltos=false){
 const nv=P.length/3,nt=I.length/3
 // Copias de un mismo punto (costuras de UV) forman un grupo.
 const grupo=new Int32Array(nv),copias=[],porPunto=new Map()
 for(let v=0;v<nv;v++){
  const k=P[3*v]+','+P[3*v+1]+','+P[3*v+2]
  let g=porPunto.get(k)
  if(g===undefined){g=copias.length;porPunto.set(k,g);copias.push([])}
  grupo[v]=g;copias[g].push(v)
 }
 const ng=copias.length,pos=g=>{const v=copias[g][0];return [P[3*v],P[3*v+1],P[3*v+2]]}
 const tri=[],vivo=new Uint8Array(nt).fill(1),deGrupo=Array.from({length:ng},()=>new Set())
 for(let t=0;t<nt;t++){tri.push([I[3*t],I[3*t+1],I[3*t+2]]);for(const v of tri[t])deGrupo[grupo[v]].add(t)}
 // Cuádricas por grupo, ponderadas por área.
 const Q=new Float64Array(ng*10)
 const normal=(a,b,c)=>{
  const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]]
  return [u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]
 }
 for(let t=0;t<nt;t++){
  const [a,b,c]=tri[t].map(v=>pos(grupo[v])),n=normal(a,b,c),l=Math.hypot(...n)
  if(!l)continue
  const x=n[0]/l,y=n[1]/l,z=n[2]/l,d=-(x*a[0]+y*a[1]+z*a[2]),w=l/2*Math.max(...tri[t].map(importa))
  const q=[x*x,x*y,x*z,x*d,y*y,y*z,y*d,z*z,z*d,d*d]
  for(const v of tri[t]){const g=grupo[v];for(let i=0;i<10;i++)Q[g*10+i]+=w*q[i]}
 }
 const error=(g,p)=>{
  const q=Q.subarray(g*10,g*10+10),[x,y,z]=p
  return q[0]*x*x+2*q[1]*x*y+2*q[2]*x*z+2*q[3]*x+q[4]*y*y+2*q[5]*y*z+2*q[6]*y+q[7]*z*z+2*q[8]*z+q[9]
 }
 // Bordes abiertos y aristas no manifiestas: sus puntos quedan fijos.
 const fijo=new Uint8Array(ng),aristas=new Map()
 for(let t=0;t<nt;t++)for(let i=0;i<3;i++){
  const a=grupo[tri[t][i]],b=grupo[tri[t][(i+1)%3]],k=a<b?a*ng+b:b*ng+a
  aristas.set(k,(aristas.get(k)||0)+1)
 }
 if(!sueltos)for(const [k,n] of aristas)if(n!==2){fijo[Math.floor(k/ng)]=1;fijo[k%ng]=1}
 // Sueltos, pero con memoria: cada borde pesa como una pared parada sobre él, para que un zapato no se despegue de su media.
 if(sueltos)for(let t=0;t<nt;t++)for(let i=0;i<3;i++){
  const u=grupo[tri[t][i]],v=grupo[tri[t][(i+1)%3]];if(aristas.get(u<v?u*ng+v:v*ng+u)!==1)continue
  const A=pos(u),B=pos(v),n=normal(...tri[t].map(x=>pos(grupo[x]))),e=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],p=[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]],l=Math.hypot(...p);if(!l)continue
  const [x,y,z]=p.map(k=>k/l),d=-(x*A[0]+y*A[1]+z*A[2]),w=(e[0]**2+e[1]**2+e[2]**2)*Math.max(importa(tri[t][i]),importa(tri[t][(i+1)%3])),q=[x*x,x*y,x*z,x*d,y*y,y*z,y*d,z*z,z*d,d*d]
  for(const g of [u,v])for(let k=0;k<10;k++)Q[g*10+k]+=w*q[k]
 }
 const muerto=new Uint8Array(ng),version=new Int32Array(ng)
 const vecinos=g=>{const s=new Set();for(const t of deGrupo[g])for(const v of tri[t]){const h=grupo[v];if(h!==g)s.add(h)}return s}
 // A qué copia de V va cada copia de U: la que comparte un triángulo con ella.
 function destinos(U,V){
  const m=new Map()
  for(const t of deGrupo[U]){
   let w=-1,x=-1
   for(const v of tri[t]){if(grupo[v]===U)w=v;else if(grupo[v]===V)x=v}
   if(w<0||x<0)continue
   if(m.has(w)&&m.get(w)!==x)return null
   m.set(w,x)
  }
  for(const w of copias[U])if(!m.has(w))return null
  return m
 }
 function costo(U,V){
  if(fijo[U]||muerto[U]||muerto[V])return Infinity
  const m=destinos(U,V)
  if(!m)return Infinity
  const p=pos(V)
  // Rechazar si un triángulo que sobrevive se voltea o se aplasta.
  for(const t of deGrupo[U]){
   const g=tri[t].map(v=>grupo[v])
   if(g.includes(V))continue
   const antes=normal(...g.map(pos)),despues=normal(...g.map(h=>h===U?p:pos(h)))
   const la=Math.hypot(...antes),ld=Math.hypot(...despues)
   if(!ld||(antes[0]*despues[0]+antes[1]*despues[1]+antes[2]*despues[2])/(la*ld)<.35)return Infinity
  }
  return error(U,p)+error(V,p)*1e-3
 }
 // Montículo de candidatos (costo, U, V, versión de U y V).
 const heap=[]
 const subir=i=>{while(i){const p=(i-1)>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}}
 const bajar=i=>{for(;;){const l=2*i+1,r=l+1;let m=i;if(l<heap.length&&heap[l][0]<heap[m][0])m=l;if(r<heap.length&&heap[r][0]<heap[m][0])m=r;if(m===i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m}}
 const poner=(U,V)=>{const c=costo(U,V);if(c<Infinity){heap.push([c,U,V,version[U],version[V]]);subir(heap.length-1)}}
 const sacar=()=>{const r=heap[0],u=heap.pop();if(heap.length){heap[0]=u;bajar(0)}return r}
 for(let g=0;g<ng;g++)for(const h of vecinos(g))poner(g,h)
 let vivos=nt
 while(vivos>meta&&heap.length){
  const [,U,V,vu,vv]=sacar()
  if(muerto[U]||muerto[V]||version[U]!==vu||version[V]!==vv)continue
  const m=destinos(U,V)
  if(!m||costo(U,V)===Infinity)continue
  const alrededor=vecinos(U)
  for(const t of [...deGrupo[U]]){
   tri[t]=tri[t].map(v=>m.get(v)??v)
   const g=tri[t].map(v=>grupo[v])
   deGrupo[U].delete(t)
   if(g[0]===g[1]||g[1]===g[2]||g[0]===g[2]){
    vivo[t]=0;vivos--
    for(const h of g)deGrupo[h].delete(t)
   }else deGrupo[V].add(t)
  }
  for(let i=0;i<10;i++)Q[V*10+i]+=Q[U*10+i]
  muerto[U]=1
  version[V]++
  for(const h of alrededor)if(!muerto[h])version[h]++
  for(const h of vecinos(V)){poner(V,h);poner(h,V)}
  for(const h of alrededor)if(!muerto[h]&&h!==V)for(const k of vecinos(h))poner(h,k)
 }
 const salida=[]
 for(let t=0;t<nt;t++)if(vivo[t])salida.push(...tri[t])
 return Uint16Array.from(salida)
}

// Con import (figurasSala.mjs) sólo presta sus funciones.
if(import.meta.url===pathToFileURL(process.argv[1]).href){
 const pedida=Number(process.argv[2])||1300
 let claves=process.argv.slice(3)
 if(!claves.length)claves=readdirSync(calle).filter(f=>/^[a-z]+\d+\.bin$/.test(f)).map(f=>f.slice(0,-4))
 for(const clave of claves){
  const m=leer(clave)
  if(!m){console.log(clave,'no es realista, se omite');continue}
  // Las que traen su propia meta (barrio.py) vienen en muchas piezas sueltas: con los bordes fijos quedaban con
  // piernas de palo y la cara rota. Sueltan los bordes y la cabeza (los 30 cm de arriba) pesa más.
  const tope=m.P.reduce((t,y,i)=>i%3===1?Math.max(t,y):t,0)
  const indice=m.meta?simplificar(m.P,m.I,m.meta,v=>m.P[3*v+1]>tope-.3?30:1,true):simplificar(m.P,m.I,pedida)
  writeFileSync(new URL(clave+'.lejos.bin',calle),Buffer.from(indice.buffer))
  console.log(clave,(m.I.length/3)+' → '+(indice.length/3)+' triángulos')
 }
}
