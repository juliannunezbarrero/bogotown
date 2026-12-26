// Nivel medio de los carros quietos (dist/autosQuietos.js): escribe dist/autos/medio.bin.
// Uso: node source/autos/medio.mjs [clave ...]   (después de juntar.py; sin claves, todos: unos seis minutos)
// Escoge unos 280 triángulos entre los vértices de la malla lejana ya empacada, así la chapa, el
// color y las normales son los mismos. Primero quita lo que no se ve desde afuera y luego recoge aristas, de la que
// menos cambia la forma vista a la que más. Archivo: por cada modelo de indice.json, en su orden, tres uint16
// (vértices de la malla empacada, puntos del núcleo e índices; ceros si no tiene), los puntos en int16 de milímetro y los índices.
import {readFile,writeFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
const {abs,cos,hypot,max,min,PI,sin}=Math
// Metros: soldadura de puntos y corrimiento al que equivale perder una lámina o cambiarle el color, y firmeza de los bordes. Ningún juego sirve
// para todos los modelos: se prueban y queda el que menos cambia la imagen.
const TINTA=.12,AJUSTES=[];for(const SOLDAR of [.004,.015,.03])for(const HUECO of [.15,.4])for(const BORDE of [1,8])AJUSTES.push({SOLDAR,HUECO,BORDE})
const resta=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],punto=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]

// Dibuja los triángulos en vistas alrededor y desde arriba: por cada una, qué triángulo se ve en cada punto.
function* vistas(P,tri,escala,alzas=[.02,.18,.5,1.1],giros=16){
 const n=tri.length/3,lado=Math.ceil(escala*(2*Math.max(...P.map(p=>hypot(p[0],p[1]-.75,p[2])))+.1))
 for(const alza of alzas)for(let g=0;g<giros;g++){
  const a=g*2*PI/giros+.07,u=[cos(a),0,sin(a)],f=[-sin(a)*cos(alza),-sin(alza),cos(a)*cos(alza)],v=cruz(u,f)
  const Q=P.map(p=>{const q=[p[0],p[1]-.75,p[2]];return [punto(q,u)*escala+lado/2,punto(q,v)*escala+lado/2,punto(q,f)]})
  const fondo=new Float32Array(lado*lado).fill(Infinity),quien=new Int32Array(lado*lado).fill(-1)
  for(let t=0;t<n;t++){
   const A=Q[tri[t*3]],B=Q[tri[t*3+1]],C=Q[tri[t*3+2]],d=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])
   if(abs(d)<1e-9)continue
   for(let y=max(0,Math.ceil(min(A[1],B[1],C[1])));y<=min(lado-1,max(A[1],B[1],C[1]));y++)
   for(let x=max(0,Math.ceil(min(A[0],B[0],C[0])));x<=min(lado-1,max(A[0],B[0],C[0]));x++){
    const s=((x-A[0])*(C[1]-A[1])-(y-A[1])*(C[0]-A[0]))/d,r=((B[0]-A[0])*(y-A[1])-(B[1]-A[1])*(x-A[0]))/d
    if(s<0||r<0||s+r>1)continue
    const z=A[2]+s*(B[2]-A[2])+r*(C[2]-A[2]),i=y*lado+x
    if(z<fondo[i]){fondo[i]=z;quien[i]=t}
   }
  }
  yield quien
 }
}
// Cuántos puntos aporta cada triángulo entre todas las vistas.
function vistos(P,tri){
 const suma=new Float64Array(tri.length/3)
 for(const quien of vistas(P,tri,40))for(const t of quien)if(t>=0)suma[t]++
 return suma
}
// Núcleo oscuro por dentro de la carrocería: tapa las rendijas que quedan entre láminas simplificadas, por las que se
// vería el fondo. Seis cortes a lo largo; cada punto se recoge hasta que la malla completa lo esconda del todo.
const CORTES=6
export function nucleo(P,tri,[[,,z0],[,alto,z1]]){
 const T=[];for(let i=0;i<tri.length;i+=3)T.push([P[tri[i]],P[tri[i+1]],P[tri[i+2]]])
 const cielo=(x,z)=>{let y=0;for(const [A,B,C] of T){
  const d=(B[0]-A[0])*(C[2]-A[2])-(B[2]-A[2])*(C[0]-A[0]);if(abs(d)<1e-9)continue
  const s=((x-A[0])*(C[2]-A[2])-(z-A[2])*(C[0]-A[0]))/d,r=((B[0]-A[0])*(z-A[2])-(B[2]-A[2])*(x-A[0]))/d
  if(s>=0&&r>=0&&s+r<=1)y=max(y,A[1]+s*(B[1]-A[1])+r*(C[1]-A[1]))}
  return y}
 const medio=max(...P.map(p=>abs(p[0])))*.86,N=[],caras=[]
 for(let i=0;i<CORTES;i++){
  const z=z0+.35+(z1-z0-.6)*i/(CORTES-1),y=max(.5,min(cielo(0,z),cielo(.4,z),cielo(-.4,z))-.09),w=medio*(y>alto*.75?.74:.95)
  N.push([-medio,alto*.42,z],[-w,y,z],[w,y,z],[medio,alto*.42,z])
 }
 for(let i=0;i<CORTES-1;i++)for(let k=0;k<3;k++){const a=i*4+k;caras.push(a,a+1,a+5,a,a+5,a+4)}
 const f=(CORTES-1)*4;caras.push(0,2,1,0,3,2,f,f+1,f+2,f,f+2,f+3)
 for(let vuelta=0;;vuelta++){
  const asoma=new Set(),n=tri.length/3,puntos=new Map()
  for(const quien of vistas([...P,...N],[...tri,...caras.map(v=>v+P.length)],40))for(const t of quien)if(t>=n)puntos.set(t,(puntos.get(t)??0)+1)
  // Se tolera una vigésima de cada cara, y algo más en cada vuelta: son rendijas que la malla completa ya tenía.
  const sola=vistos(N,caras)
  for(const [t,c] of puntos)if(c>sola[t-n]*(.05+vuelta*.01))for(let k=0;k<3;k++)asoma.add(caras[(t-n)*3+k])
  if(!asoma.size)return {puntos:N,caras}
  for(const v of asoma){const p=N[v];p[0]*=.95;p[1]+=(alto*.42-p[1])*.06;p[2]+=((z0+z1)/2-p[2])*.02}
 }
}

// Diferencia de imagen entre las dos mallas a la distancia del cambio, por punto de carro (0 a 1).
export function diferencia(col,tipo,P,A,B){
 const pinta=I=>{const c=[];for(let i=0;i<I.length;i+=3){
  const n=cruz(resta(P[I[i+1]],P[I[i]]),resta(P[I[i+2]],P[I[i]])),l=hypot(...n)||1,luz=.55+.45*abs(n[1]/l)
  c.push([0,1,2].map(k=>(((col[I[i]*3+k]+col[I[i+1]*3+k]+col[I[i+2]*3+k])/3*(tipo[I[i]]?1:.7)*luz)**(1/2.2))))}
  return c}
 const ca=pinta(A),cb=pinta(B),va=vistas(P,A,17,[.03,.2,.6],12),vb=vistas(P,B,17,[.03,.2,.6],12)
 let suma=0,n=0
 for(const a of va){const b=vb.next().value
  for(let i=0;i<a.length;i++)if(a[i]>=0||b[i]>=0){n++;suma+=a[i]<0||b[i]<0?1:hypot(...resta(ca[a[i]],cb[b[i]]))/1.732}}
 return suma/n
}

// Una lámina recogida puede quedar por delante de un vidrio. Quitar las que tapan más vidrio que lámina: detrás están él y el núcleo.
function destapar(tipo,P,A,B){
 const mal=new Float64Array(B.length/3),bien=new Float64Array(B.length/3),va=vistas(P,A,40)
 for(const b of vistas(P,B,40)){const a=va.next().value
  for(let i=0;i<b.length;i++)if(b[i]>=0&&a[i]>=0&&tipo[B[b[i]*3]]===0)(tipo[A[a[i]*3]]===2?mal:bien)[b[i]]++}
 return B.filter((_,i)=>mal[i/3|0]<=bien[i/3|0]*1.2)
}
export function simplificar({pos,nor,col,tipo,indices},meta,{SOLDAR,HUECO,BORDE}){
 // Puntos soldados por posición; cada esquina recuerda su vértice, que trae color, normal y acabado.
 // La soldadura de 15 mm une láminas vecinas separadas por la junta de una puerta.
 const de=[],P=[],grupo=[]
 for(let i=0;i<pos.length/3;i++){
  const p=[pos[i*3],pos[i*3+1],pos[i*3+2]]
  let k=P.findIndex(q=>(q[0]-p[0])**2+(q[1]-p[1])**2+(q[2]-p[2])**2<SOLDAR**2)
  if(k<0){k=P.length;P.push(p);grupo.push([])}
  de.push(k);grupo[k].push(i)
 }
 let T=[]
 for(let i=0;i<indices.length;i+=3){const t=[indices[i],indices[i+1],indices[i+2]],q=t.map(v=>de[v]);if(q[0]!==q[1]&&q[1]!==q[2]&&q[0]!==q[2])T.push(t)}
 const peso=vistos(P,T.flat().map(v=>de[v]))
 T=T.map((v,i)=>({v,peso:peso[i]})).filter(t=>t.peso>0)
 const Q=P.map(()=>new Float64Array(10)),cara=t=>{const [a,b,c]=t.v.map(v=>P[de[v]]),n=cruz(resta(b,a),resta(c,a)),l=hypot(...n);return [n.map(v=>v/(l||1)),l/2]}
 const plano=(q,n,d,w)=>{const [a,b,c]=n;[a*a,a*b,a*c,a*d,b*b,b*c,b*d,c*c,c*d,d*d].forEach((v,i)=>q[i]+=v*w)}
 const bordes=new Map()
 for(const t of T){
  const [n]=cara(t),w=t.peso
  t.n=n
  for(let k=0;k<3;k++){
   const a=de[t.v[k]],b=de[t.v[(k+1)%3]],clave=a<b?a+'_'+b:b+'_'+a
   plano(Q[a],n,-punto(n,P[a]),w)
   if(!bordes.has(clave))bordes.set(clave,[]);bordes.get(clave).push([t,k])
  }
 }
 // Bordes de la lámina, de los vidrios y de los cambios de color: que no se corran.
 const tono=v=>[col[v*3],col[v*3+1],col[v*3+2]]
 const distinto=(a,b)=>tipo[a]!==tipo[b]||hypot(...resta(tono(a),tono(b)))>.12
 for(const lista of bordes.values()){
  const [t,k]=lista[0],a=t.v[k],b=t.v[(k+1)%3]
  if(lista.length===2&&!distinto(t.v[k],lista[1][0].v[(lista[1][1]+1)%3])&&!distinto(b,lista[1][0].v[lista[1][1]]))continue
  const e=resta(P[de[b]],P[de[a]])
  for(const [q] of lista){
   let n=cruz(e,q.n);const l=hypot(...n)||1;n=n.map(v=>v/l)
   for(const p of [de[a],de[b]])plano(Q[p],n,-punto(n,P[p]),q.peso*BORDE)
  }
 }
 const error=(q,[x,y,z])=>q[0]*x*x+2*q[1]*x*y+2*q[2]*x*z+2*q[3]*x+q[4]*y*y+2*q[5]*y*z+2*q[6]*y+q[7]*z*z+2*q[8]*z+q[9]
 const deP=P.map(()=>new Set());for(const t of T)for(const v of t.v)deP[de[v]].add(t)
 let vivos=T.length
 // Costo de llevar el punto a hasta b, o Infinity si voltea una cara o cambia de acabado.
 function costo(a,b){
  let c=max(0,error(Q[a],P[b]))+1e-4*hypot(...resta(P[a],P[b]))
  for(const t of deP[a]){
   if(t.v.some(v=>de[v]===b))continue
   const v=t.v.find(v=>de[v]===a),w=parecido(v,b)
   if(w<0)return Infinity
   const [n,s]=cara({v:t.v.map(q=>q===v?w:q)}),giro=punto(n,t.n)
   if(s<1e-6||giro<.25)return Infinity
   c+=t.peso*((1-giro)*.002+(distinto(v,w)?TINTA**2/3:0))
  }
  return c
 }
 function parecido(v,b){
  let mejor=-1,d=Infinity
  for(const w of grupo[b]){
   if(tipo[w]!==tipo[v])continue
   const e=hypot(...resta(tono(v),tono(w)))*3+1-(nor[v*3]*nor[w*3]+nor[v*3+1]*nor[w*3+1]+nor[v*3+2]*nor[w*3+2])
   if(e<d){d=e;mejor=w}
  }
  return mejor
 }
 const vecinos=a=>{const s=new Set();for(const t of deP[a])for(const v of t.v)if(de[v]!==a)s.add(de[v]);return s}
 // La mejor arista de cada punto, hasta que cambie algo a su lado.
 const opcion=[]
 const quitar=t=>{for(const v of t.v){deP[de[v]].delete(t);opcion[de[v]]=null}t.fuera=true;vivos--}
 while(vivos>meta){
  let mejor=Infinity,A=-1,B=-1
  for(let a=0;a<P.length;a++)if(deP[a].size){
   if(!opcion[a]){
    opcion[a]=[Infinity,-1]
    for(const b of vecinos(a)){const c=costo(a,b);if(c<opcion[a][0])opcion[a]=[c,b]}
   }
   if(opcion[a][0]<mejor)[mejor,B]=opcion[a],A=a
  }
  // Una pieza suelta que ya se ve menos que lo que costaría la siguiente arista sale entera.
  let suelta=null
  const visto=new Set()
  for(const t of T)if(!t.fuera&&!visto.has(t)){
   const pieza=[t];visto.add(t);for(const q of pieza)for(const v of q.v)for(const o of deP[de[v]])if(!visto.has(o)){visto.add(o);pieza.push(o)}
   const c=pieza.reduce((s,q)=>s+q.peso,0)*HUECO**2
   if(c<mejor&&(!suelta||c<suelta.c))suelta={c,pieza}
  }
  if(suelta){suelta.pieza.forEach(quitar);continue}
  if(A<0)break
  for(const t of [...deP[A]]){
   if(t.v.some(v=>de[v]===B)){quitar(t);continue}
   t.v=t.v.map(v=>de[v]===A?parecido(v,B):v);t.n=cara(t)[0];deP[B].add(t)
  }
  opcion[B]=null;for(const b of vecinos(B))opcion[b]=null
  deP[A].clear();Q[A].forEach((v,i)=>Q[B][i]+=v)
 }
 return T.filter(t=>!t.fuera).flatMap(t=>t.v)
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const dist=new URL('../../dist/',import.meta.url),meta=280,claves=process.argv.slice(2)
 globalThis.fetch=async r=>new Response(await readFile(new URL(String(r).split('?')[0],dist)))
 const T=await import('../../dist/three.module.min.js'),{prepararAutos,autoReal,medioAuto}=await import('../../dist/autosReales.js'),{compacto}=await import('../../dist/autosQuietos.js')
 await prepararAutos()
 const salida=[],indice=JSON.parse(await readFile(new URL('autos/indice.json',dist)))
 for(const [clave,ficha] of Object.entries(indice)){
  const auto=autoReal(clave,false),g=auto&&compacto(T,auto.partes),a=g?.attributes,n=g?.drawRange.count
  if(!g||n<1800){salida.push(0,0,0);console.log(clave,g?n/3+' ya es liviano':'sin malla empacada');continue}
  if(claves.length&&!claves.includes(clave)){
   const previo=medioAuto(clave)
   if(!previo){salida.push(0,0,0);continue}
   salida.push(previo.vertices,previo.puntos.length/3,previo.indices.length,...[...previo.puntos].map(v=>v&65535),...previo.indices);continue
  }
  const pos=a.position.array,col=Array.from(a.color.array),tipo=Array.from(a.acabadoDorado.array),indices=Array.from(g.index.array.subarray(0,n)),V=a.position.count
  const P=[];for(let i=0;i<V;i++)P.push([pos[i*3],pos[i*3+1],pos[i*3+2]])
  const centro=nucleo(P,indices,ficha.caja),puntos=[...P,...centro.puntos],caras=centro.caras.map(v=>v+V)
  for(const _ of centro.puntos){col.push(.012,.012,.012);tipo.push(2)}
  let mejor=null
  for(const ajuste of AJUSTES){
   const r=[...simplificar({pos,nor:a.normal.array,col,tipo,indices},meta-caras.length/3,ajuste),...caras]
   for(const q of [r,destapar(tipo,puntos,indices,r)]){const d=diferencia(col,tipo,puntos,indices,q);if(!mejor||d<mejor.d)mejor={d,r:q,ajuste}}
  }
  salida.push(V,centro.puntos.length,mejor.r.length,...centro.puntos.flat().map(v=>Math.round(v*1000)&65535),...mejor.r)
  console.log(clave,n/3,'→',mejor.r.length/3,'| diferencia',mejor.d.toFixed(3),JSON.stringify(mejor.ajuste))
 }
 await writeFile(new URL('autos/medio.bin',dist),Buffer.from(Uint16Array.from(salida).buffer))
 console.log(salida.length*2,'bytes')
}
