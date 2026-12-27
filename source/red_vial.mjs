// Arma la red de calles de la ruta del mapa (dist/ciudad/red_vial.bin) a partir de las celdas, que sí
// traen el sentido de cada vía. Se hace aquí y no en el juego: en un celular no cabe armarla.
import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {viasTransito94} from '../dist/sentidos94.js'

const CRUCE=120,TOQUE=3,COSTURA=8,LARGO=60
const raiz=new URL('../dist/ciudad/',import.meta.url)
const vias=[]
for(const dir of ['','norte/','urbana/'])for(const f of readdirSync(new URL(dir||'.',raiz)).filter(n=>/^-?\d+_-?\d+\.bin$/.test(n)).sort()){
 let b=readFileSync(new URL(dir+f,raiz))
 if(b[0]===31&&b[1]===139)b=gunzipSync(b)
 const celda=JSON.parse(b)[0].map(([cm,clase,nombre,eje,unico])=>[cm,clase,nombre,eje.map(([x,z])=>[x/10,z/10]),unico])
 for(const v of viasTransito94([[celda]]))vias.push(v)
}

const tramos=[],casillas=new Map()
for(const [,clase,nombre,eje,unico] of vias){
 for(let i=1;i<eje.length;i++){
  const a=eje[i-1],b=eje[i],k=tramos.push({a,b,unico,clase:nombre==='Vía de servicio'?4:Math.min(3,clase),cortes:[]})-1
  for(let x=Math.floor((Math.min(a[0],b[0])-TOQUE)/CRUCE);x<=Math.floor((Math.max(a[0],b[0])+TOQUE)/CRUCE);x++)
   for(let z=Math.floor((Math.min(a[1],b[1])-TOQUE)/CRUCE);z<=Math.floor((Math.max(a[1],b[1])+TOQUE)/CRUCE);z++){
    const c=x*4096+z
    if(!casillas.has(c))casillas.set(c,[])
    casillas.get(c).push(k)
   }
 }
}
const ids=new Map(),xs=[],zs=[]
const nodo=(x,z)=>{
 const k=Math.round(x)+','+Math.round(z)
 let i=ids.get(k)
 if(i===undefined){i=xs.length;xs.push(x);zs.push(z);ids.set(k,i)}
 return i
}
// Las vías no declaran sus cruces: se unen donde se cortan o una punta casi toca a la otra (esquinas en T).
for(const lista of casillas.values())for(let i=0;i<lista.length;i++)for(let j=i+1;j<lista.length;j++){
 const p=tramos[lista[i]],q=tramos[lista[j]]
 const rx=p.b[0]-p.a[0],rz=p.b[1]-p.a[1],sx=q.b[0]-q.a[0],sz=q.b[1]-q.a[1],den=rx*sz-rz*sx
 if(den){
  const dx=q.a[0]-p.a[0],dz=q.a[1]-p.a[1],u=(dx*sz-dz*sx)/den,v=(dx*rz-dz*rx)/den
  if(u>=0&&u<=1&&v>=0&&v<=1){const n=nodo(p.a[0]+rx*u,p.a[1]+rz*u);p.cortes.push([u,n]);q.cortes.push([v,n]);continue}
 }
 for(const [e,o] of [[p.a,q],[p.b,q],[q.a,p],[q.b,p]]){
  const dx=o.b[0]-o.a[0],dz=o.b[1]-o.a[1],l=dx*dx+dz*dz
  if(!l)continue
  const u=Math.max(0,Math.min(1,((e[0]-o.a[0])*dx+(e[1]-o.a[1])*dz)/l))
  if((o.a[0]+dx*u-e[0])**2+(o.a[1]+dz*u-e[1])**2<=TOQUE*TOQUE)o.cortes.push([u,nodo(e[0],e[1])])
 }
}
const salen=[]
const arco=(a,b,clase)=>{
 if(a===b)return
 const m=(salen[a]??=new Map())
 if(!(m.get(b)<=clase))m.set(b,clase)
}
for(const t of tramos){
 t.cortes.push([0,nodo(...t.a)],[1,nodo(...t.b)])
 t.cortes.sort((a,b)=>a[0]-b[0])
 for(let i=1;i<t.cortes.length;i++){
  let a=t.cortes[i-1][1]
  const b=t.cortes[i][1]
  // Los tramos largos se parten para que siempre haya un nodo cerca del jugador.
  const partes=Math.ceil(Math.hypot(xs[a]-xs[b],zs[a]-zs[b])/LARGO),x=xs[a],z=zs[a]
  for(let k=1;k<=partes;k++){
   const c=k===partes?b:nodo(x+(xs[b]-x)*k/partes,z+(zs[b]-z)*k/partes)
   arco(a,c,t.clase)
   if(!t.unico)arco(c,a,t.clase)
   a=c
  }
 }
}
// Puntas sueltas a pocos metros de otra: cortes de celda que no empalman al milímetro.
const toca=xs.map(()=>new Set()),rejilla=new Map(),celdaDe=n=>Math.floor(xs[n]/COSTURA)*65536+Math.floor(zs[n]/COSTURA)
salen.forEach((m,a)=>{for(const b of m?.keys()??[]){toca[a].add(b);toca[b].add(a)}})
for(let i=0;i<xs.length;i++){const c=celdaDe(i);if(!rejilla.has(c))rejilla.set(c,[]);rejilla.get(c).push(i)}
for(let punta=0;punta<xs.length;punta++){
 if(toca[punta].size!==1)continue
 const c=celdaDe(punta)
 let mejor=-1,d=COSTURA
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(const n of rejilla.get(c+i*65536+j)??[]){
  if(n===punta||toca[punta].has(n))continue
  const m=Math.hypot(xs[n]-xs[punta],zs[n]-zs[punta])
  if(m<d){d=m;mejor=n}
 }
 if(mejor>=0){arco(punta,mejor,1);arco(mejor,punta,1)}
}

// Sólo queda la parte donde de cualquier punto se llega a cualquier otro respetando los sentidos
// (componente fuertemente conexa más grande, Tarjan sin recursión).
const N=xs.length,orden=new Int32Array(N),bajo=new Int32Array(N),enPila=new Uint8Array(N),pila=[]
const vecinos=n=>[...salen[n]?.keys()??[]]
let van=0,mayor=[]
for(let raizN=0;raizN<N;raizN++){
 if(orden[raizN])continue
 const marco=[[raizN,vecinos(raizN),0]]
 orden[raizN]=bajo[raizN]=++van;pila.push(raizN);enPila[raizN]=1
 while(marco.length){
  const m=marco[marco.length-1],[n,lista]=m
  if(m[2]<lista.length){
   const v=lista[m[2]++]
   if(!orden[v]){orden[v]=bajo[v]=++van;pila.push(v);enPila[v]=1;marco.push([v,vecinos(v),0])}
   else if(enPila[v])bajo[n]=Math.min(bajo[n],orden[v])
   continue
  }
  marco.pop()
  if(marco.length){const padre=marco[marco.length-1][0];bajo[padre]=Math.min(bajo[padre],bajo[n])}
  if(bajo[n]===orden[n]){
   const grupo=[]
   let q
   do{q=pila.pop();enPila[q]=0;grupo.push(q)}while(q!==n)
   if(grupo.length>mayor.length)mayor=grupo
  }
 }
}
mayor.sort((a,b)=>a-b)
const nuevo=new Int32Array(N).fill(-1)
mayor.forEach((n,i)=>nuevo[n]=i)
const inicio=[0],vecino=[],clase=[]
for(const n of mayor){
 for(const [b,c] of salen[n]??[])if(nuevo[b]>=0){vecino.push(nuevo[b]);clase.push(c)}
 inicio.push(vecino.length)
}
const partes=[Int32Array.of(mayor.length,vecino.length),Float32Array.from(mayor,n=>xs[n]),Float32Array.from(mayor,n=>zs[n]),
 Int32Array.from(inicio),Int32Array.from(vecino),Uint8Array.from(clase)]
const bin=gzipSync(Buffer.concat(partes.map(a=>Buffer.from(a.buffer))),{level:9})
writeFileSync(new URL('red_vial.bin',raiz),bin)
console.log(`Red de calles: ${mayor.length} de ${N} nodos, ${vecino.length} arcos, ${(bin.length/1048576).toFixed(1)} MB.`)
