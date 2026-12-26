// Mallas reducidas para la gente de las estaciones: como source/personas/lejos.mjs
// (mismos vértices, índice nuevo), pero se miran desde 3 m y no desde 40. La cara
// pesa más que el cuerpo, los párpados y labios no se mueven, el interior de la
// boca se quita y los demás bordes abiertos también se simplifican.
//   node source/transmilenio/figuras.mjs [clave ...] → dist/calle/<clave>.{medio,grupo}.bin
import {abrir} from '../personas/apretar.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'

const NORMAL=.03**2
const calle=new URL('../../dist/calle/',import.meta.url)
const claves=process.argv.length>2?process.argv.slice(2):['hombre20','mujer14','hombre17','mujer07','hombre05','mujer68']

function leer(clave){
 let d=readFileSync(new URL(clave+'.bin',calle))
 d=abrir(d)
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
 const J=acc(p.attributes.JOINTS_0),W=acc(p.attributes.WEIGHTS_0),P=acc(p.attributes.POSITION),N=acc(p.attributes.NORMAL)
 const nombres=j.skins[0].joints.map(i=>j.nodes[i].name)
 // Importancia: la cara manda; las manos y lo que va dentro de la boca, poco.
 const V=new Float32Array(P.length/3)
 for(let v=0;v<V.length;v++){
  let cabeza=0,mano=0,canilla=0
  for(let c=0;c<4;c++){const n=nombres[J[4*v+c]],w=W[4*v+c];if(n==='Head')cabeza+=w;if(n.startsWith('Hand'))mano+=w;if(/^(LowerLeg|Foot)/.test(n))canilla+=w}
  V[v]=1+cabeza*(N[3*v+2]>.1&&P[3*v+2]>.03?9:1.5)-.6*mano+1.6*canilla
 }
 // Islas de UV: la boca por dentro son piezas pequeñas y centradas de la cabeza.
 const I=acc(p.indices),raiz=Array.from({length:P.length/3},(_,i)=>i),f=x=>{while(raiz[x]!==x)x=raiz[x]=raiz[raiz[x]];return x}
 for(let t=0;t<I.length;t+=3){raiz[f(I[t+1])]=f(I[t]);raiz[f(I[t+2])]=f(I[t])}
 const islas=new Map()
 for(let v=0;v<P.length/3;v++){const k=f(v);if(!islas.has(k))islas.set(k,[]);islas.get(k).push(v)}
 const quitar=new Set(),cara=[...islas.values()].filter(l=>V[l[0]]>1.5).sort((a,b)=>b.length-a.length)[0]
 for(const [k,l] of islas){
  if(l===cara||!l.every(v=>V[v]>2.4))continue
  const y=l.map(v=>P[3*v+1]),x=l.map(v=>P[3*v]),z=l.map(v=>P[3*v+2])
  if(Math.max(...y)-Math.min(...y)<.06&&Math.abs(Math.max(...x)+Math.min(...x))<.02&&Math.max(...x)<.05&&Math.max(...z)<.13&&(l.length===84||l.length===56||l.length===45))quitar.add(k)
 }
 const deCara=new Uint8Array(P.length/3);for(const v of cara)if(P[3*v+2]>.045)deCara[v]=1
 return {P,N,V,deCara,I:I.filter((v,i)=>!quitar.has(f(I[i-i%3])))}
}

function simplificar({P,N,V,deCara,I},meta,fino){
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
  const x=n[0]/l,y=n[1]/l,z=n[2]/l,d=-(x*a[0]+y*a[1]+z*a[2]),w=l/2*(V[tri[t][0]]+V[tri[t][1]]+V[tri[t][2]])/3
  const q=[x*x,x*y,x*z,x*d,y*y,y*z,y*d,z*z,z*d,d*d]
  for(const v of tri[t]){const g=grupo[v];for(let i=0;i<10;i++)Q[g*10+i]+=w*q[i]}
 }
 // Área acumulada por punto, para cobrar los cambios bruscos de normal: sin eso
 // un dobladillo termina apoyado en el forro y la cara se mancha de sombra.
 const area=new Float64Array(ng)
 for(let t=0;t<nt;t++){const l=Math.hypot(...normal(...tri[t].map(v=>pos(grupo[v]))))/6;for(const v of tri[t])area[grupo[v]]+=l*V[v]}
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
 const borde=new Uint8Array(ng),clave=(a,b)=>a<b?a*ng+b:b*ng+a
 for(const [k,n] of aristas){
  const a=Math.floor(k/ng),b=k%ng
  if(n>2)fijo[a]=fijo[b]=1
  if(n===1){
   borde[a]=borde[b]=1
   if(fino)for(const g of [a,b])if(copias[g].some(v=>deCara[v]))fijo[g]=1
  }
 }
 // Los bordes abiertos (mechones, cuellos, pestañas) se pueden acortar, pero
 // solo a lo largo del propio borde y pagando un plano perpendicular.
 for(let t=0;t<nt;t++)for(let i=0;i<3;i++){
  const a=grupo[tri[t][i]],b=grupo[tri[t][(i+1)%3]]
  if(aristas.get(clave(a,b))!==1)continue
  const c=grupo[tri[t][(i+2)%3]],A=pos(a),B=pos(b),n=normal(A,B,pos(c)),e=[B[0]-A[0],B[1]-A[1],B[2]-A[2]]
  const m=[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],l=Math.hypot(...m)
  if(!l)continue
  const x=m[0]/l,y=m[1]/l,z=m[2]/l,d=-(x*A[0]+y*A[1]+z*A[2]),w=(e[0]**2+e[1]**2+e[2]**2)*.6*V[tri[t][i]]
  const q=[x*x,x*y,x*z,x*d,y*y,y*z,y*d,z*z,z*d,d*d]
  for(const g of [a,b])for(let i=0;i<10;i++)Q[g*10+i]+=w*q[i]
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
 function costo(U,V_){
  const V=V_
  if(fijo[U]||muerto[U]||muerto[V])return Infinity
  if(borde[U]){
   if(!borde[V])return Infinity
   let n=0
   for(const t of deGrupo[U])if(deGrupo[V].has(t))n++
   if(n!==1)return Infinity
  }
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
  let desvio=0
  for(const [w,x] of m)desvio=Math.max(desvio,1-(N[3*w]*N[3*x]+N[3*w+1]*N[3*x+1]+N[3*w+2]*N[3*x+2]))
  return error(U,p)+error(V,p)*1e-3+desvio*area[U]*NORMAL+1e-9*Math.hypot(...pos(U).map((c,i)=>c-p[i]))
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
  area[V]+=area[U]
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

for(const clave of claves){
 const m=leer(clave)
 if(!m){console.log(clave,'no es realista, se omite');continue}
 const salida=[clave]
 for(const [nombre,meta,fino] of [['medio',2300,true],['grupo',1050,true]]){
  const indice=simplificar(m,meta,fino)
  writeFileSync(new URL(clave+'.'+nombre+'.bin',calle),Buffer.from(indice.buffer))
  salida.push(nombre,indice.length/3)
 }
 console.log(...salida,'de',m.I.length/3)
}
