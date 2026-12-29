// Red vial que sigue la guía del minimapa (dist/ciudad/rutas.bin): node source/red_rutas.mjs
// Sale de las mismas calles de las celdas por donde anda el tráfico, con su sentido. Cada tramo va de un cruce a otro.
//   [cruces, tramos]: cruces es [dx,dz,…] en decímetros, cada uno relativo al anterior.
//   tramos es una lista corrida: a (relativo al del tramo anterior), b-a, tipo, cuántos puntos intermedios y sus [dx,dz].
//   tipo: clase de la vía (0 local … 3 autopista) + 4 si es de un sentido, de a hacia b + 8 si es de servicio.
import {existsSync,readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {viasTroncal} from '../dist/viasTroncal.js'
const CIUDAD=new URL('../dist/ciudad/',import.meta.url)
const UNICO=4,SERVICIO=8
// Hasta dónde se busca con qué unir una calle que quedó suelta, en decímetros.
const CERCA=25,LEJOS=150
const {hypot,floor,round,max,min}=Math

// La misma prioridad de ciudad.js: primero la capa urbana, luego el norte y al final el centro.
const celdas=new Map()
for(const capa of ['urbana/','norte/',''])for(const f of readdirSync(new URL(capa,CIUDAD)))
 if(/^-?\d+_-?\d+\.bin$/.test(f)&&!celdas.has(f))celdas.set(f,capa)
const vias=[]
for(const [f,capa] of [...celdas].sort((a,b)=>a[0]<b[0]?-1:1)){
 for(const [,tipo,nombre,puntos,unico,,nivel] of JSON.parse(gunzipSync(readFileSync(new URL(capa+f,CIUDAD))))[0])
  if(nivel!==3)vias.push([puntos,tipo+(unico?UNICO:0)+(nombre==='Vía de servicio'?SERVICIO:0)])
}
for(const [,tipo,,puntos] of viasTroncal)vias.push([puntos.map(([x,z])=>[round(x*10),round(z*10)]),tipo+UNICO])

const id=new Map(),X=[],Z=[]
const nodo=(x,z)=>{const k=x+','+z;let i=id.get(k);if(i===undefined){id.set(k,i=X.length);X.push(x);Z.push(z)}return i}
let aristas=[]
const vistas=new Set()
function unir(a,b,tipo){
 if(a===b||vistas.has(a+'>'+b)||vistas.has(b+'>'+a))return
 vistas.add(a+'>'+b);aristas.push([a,b,tipo])
}
for(const [p,tipo] of vias)for(let i=1;i<p.length;i++)unir(nodo(...p[i-1]),nodo(...p[i]),tipo)

let padre
const raiz=i=>{while(padre[i]!==i)i=padre[i]=padre[padre[i]];return i}
function agrupar(){
 padre=X.map((_,i)=>i)
 for(const [a,b] of aristas)padre[raiz(a)]=raiz(b)
}
// Las calles se cortan en el borde de las celdas y algunas no llegan a tocarse. Cada punta suelta se une a la vía más
// próxima: a cualquiera si casi la toca, y más lejos sólo si está en otra parte de la red.
const PASO=200
function coser(){
 agrupar()
 const grado=new Uint16Array(X.length),rejilla=new Map()
 aristas.forEach(([a,b],i)=>{
  grado[a]++;grado[b]++
  for(let u=floor(min(X[a],X[b])/PASO);u<=floor(max(X[a],X[b])/PASO);u++)
  for(let v=floor(min(Z[a],Z[b])/PASO);v<=floor(max(Z[a],Z[b])/PASO);v++){
   const k=u+','+v
   if(!rejilla.has(k))rejilla.set(k,[])
   rejilla.get(k).push(i)
  }
 })
 const cortes=new Map(),nuevas=[],n=X.length
 let total=0
 for(let p=0;p<n;p++){
  if(grado[p]!==1)continue
  let mejor=null,cerca=LEJOS
  const u0=floor(X[p]/PASO),v0=floor(Z[p]/PASO)
  for(let u=u0-1;u<=u0+1;u++)for(let v=v0-1;v<=v0+1;v++)for(const i of rejilla.get(u+','+v)??[]){
   const [a,b]=aristas[i]
   if(a===p||b===p)continue
   const dx=X[b]-X[a],dz=Z[b]-Z[a],t=max(0,min(1,((X[p]-X[a])*dx+(Z[p]-Z[a])*dz)/(dx*dx+dz*dz)))
   const d=hypot(X[a]+t*dx-X[p],Z[a]+t*dz-Z[p])
   if(d<cerca&&(d<CERCA||raiz(a)!==raiz(p))){cerca=d;mejor=[i,t]}
  }
  if(!mejor)continue
  const [i,t]=mejor,[a,b,tipo]=aristas[i]
  let q=t<.02?a:t>.98?b:-1
  if(q<0){
   q=nodo(round(X[a]+t*(X[b]-X[a])),round(Z[a]+t*(Z[b]-Z[a])))
   if(q!==a&&q!==b){if(!cortes.has(i))cortes.set(i,[]);cortes.get(i).push([t,q])}
  }
  nuevas.push([p,q,tipo&3]);total++
 }
 const antes=aristas
 aristas=[];vistas.clear()
 antes.forEach(([a,b,tipo],i)=>{
  let u=a
  for(const [,q] of (cortes.get(i)??[]).sort((x,y)=>x[0]-y[0])){unir(u,q,tipo);u=q}
  unir(u,b,tipo)
 })
 for(const [p,q,tipo] of nuevas)unir(p,q,tipo&3)
 return total
}
let cosidas=0
for(let i=0,n;i<4&&(n=coser());i++)cosidas+=n

// Sólo sirve la red a la que se llega desde el resto: lo demás son vías internas sueltas.
agrupar()
const tam=new Map();let mayor=0
for(let i=0;i<X.length;i++){const r=raiz(i),n=(tam.get(r)||0)+1;tam.set(r,n);if(n>(tam.get(mayor)||0))mayor=r}
const totalAristas=aristas.length
aristas=aristas.filter(([a])=>raiz(a)===mayor)

// De cruce a cruce: los puntos por donde sólo se sigue derecho pasan a ser el dibujo del tramo.
const toca=X.map(()=>[])
aristas.forEach((e,i)=>{toca[e[0]].push(i);toca[e[1]].push(i)})
const pasa=i=>{
 if(toca[i].length!==2)return false
 const [e,f]=toca[i].map(k=>aristas[k])
 // En un sentido único el punto tiene que ser la llegada de uno y la salida del otro.
 return e[2]===f[2]&&(!(e[2]&UNICO)||(e[1]===i)!==(f[1]===i))
}
const cruce=X.map((_,i)=>toca[i].length>0&&!pasa(i))
function aligerar(p,tol=6){
 const queda=new Uint8Array(p.length);queda[0]=queda[p.length-1]=1
 const pila=[[0,p.length-1]]
 while(pila.length){
  const [i,j]=pila.pop(),[a,b]=[p[i],p[j]],dx=X[b]-X[a],dz=Z[b]-Z[a],l=dx*dx+dz*dz||1
  let peor=tol,k=-1
  for(let m=i+1;m<j;m++){
   const t=max(0,min(1,((X[p[m]]-X[a])*dx+(Z[p[m]]-Z[a])*dz)/l)),d=hypot(X[a]+t*dx-X[p[m]],Z[a]+t*dz-Z[p[m]])
   if(d>peor){peor=d;k=m}
  }
  if(k>0){queda[k]=1;pila.push([i,k],[k,j])}
 }
 return p.filter((_,i)=>queda[i])
}
const usada=new Uint8Array(aristas.length),tramos=[]
function recorrer(desde,i){
 const camino=[desde],tipo=aristas[i][2]
 let u=desde,derecho=true
 for(;;){
  const [a,b]=aristas[i];usada[i]=1
  if(a!==u)derecho=false
  u=a===u?b:a;camino.push(u)
  if(cruce[u])break
  i=toca[u][0]===i?toca[u][1]:toca[u][0]
  if(usada[i])break
 }
 if(tipo&UNICO&&!derecho)camino.reverse()
 tramos.push([aligerar(camino),tipo])
}
for(let i=0;i<X.length;i++)if(cruce[i])for(const e of toca[i])if(!usada[e])recorrer(i,e)

// Numerar los cruces por zonas para que las diferencias sean pequeñas y el archivo, liviano.
const usados=[...new Set(tramos.flatMap(([c])=>[c[0],c.at(-1)]))]
const zona=i=>[floor(X[i]/2560),floor(Z[i]/2560)]
usados.sort((a,b)=>{const [i,j]=zona(a),[k,l]=zona(b);return i-k||j-l||X[a]-X[b]||Z[a]-Z[b]})
const numero=new Map(usados.map((n,i)=>[n,i]))
const cruces=[],lista=[]
let x=0,z=0
for(const i of usados){cruces.push(X[i]-x,Z[i]-z);x=X[i];z=Z[i]}
tramos.sort((p,q)=>numero.get(p[0][0])-numero.get(q[0][0])||numero.get(p[0].at(-1))-numero.get(q[0].at(-1)))
let previo=0
for(const [c,tipo] of tramos){
 const a=numero.get(c[0]),b=numero.get(c.at(-1))
 lista.push(a-previo,b-a,tipo,c.length-2);previo=a
 let u=c[0]
 for(const k of c.slice(1,-1)){lista.push(X[k]-X[u],Z[k]-Z[u]);u=k}
}
const salida=new URL('rutas.bin',CIUDAD),datos=JSON.stringify([cruces,lista])
const igual=existsSync(salida)&&gunzipSync(readFileSync(salida)).toString()===datos
if(!igual)writeFileSync(salida,gzipSync(datos,{level:9}))
console.log('Rutas',usados.length,'cruces',tramos.length,'tramos',cosidas,'uniones',totalAristas-aristas.length,'aristas sueltas de',totalAristas,igual?'igual':'actualizado',readFileSync(salida).length+' bytes')
