// Rellena en el MDT la excavación del deprimido de la Calle 94.
// Uso: node source/rellenar_mdt94.mjs
//
// El MDT 2025 de IDECA es un modelo del terreno desnudo: ya trae la zanja real
// del intercambiador, suavizada por la malla de 8 m y el spline cúbico, y
// source/terreno.py además encajó la malla a la rasante de los ejes OSM que van
// por el fondo. El juego vuelve a excavar la obra con su propia rasante
// (dist/hundido.js, PROFUNDIDAD), así que la zanja contaba dos veces y todo lo
// que se apoya en el terreno alrededor (calzadas, andenes, losas, árboles,
// edificios) se hundía en un embudo de 3 a 6 m. Aquí se reconstruye la
// superficie de la calle sobre la huella: los nodos a menos de RADIO metros de
// la máscara de excavación toman la interpolación armónica de los nodos de
// alrededor, y sólo suben (nunca bajan) respecto al dato original.
// Es idempotente: los nodos de borde no cambian, así que repetirlo da lo mismo.
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
import {dirname,join} from 'node:path'

const DIST=join(dirname(fileURLToPath(import.meta.url)),'..','dist')
const {hueco94}=await import(join(DIST,'hundido.js'))
const RADIO=52
// Recuadro de la obra (x, z) con margen para el radio.
const [X0,Z0,X1,Z1]=[-560-RADIO,-642-RADIO,-224+RADIO,-152+RADIO]
const PAGINAS=[[-1,-1],[-1,0],[0,-1],[0,0]]
const N=103

function leer(u,v){
 let b=readFileSync(join(DIST,'ciudad','mdt',`${u}_${v}.bin`))
 if(b[0]===31&&b[1]===139)b=gunzipSync(b)
 const d=new Int16Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))
 if(d.length!==N*N)throw Error('Dimensiones de la página')
 // Enteros en pasos de 1/40 m, como en terreno.py y relieve.js.
 const q=new Int32Array(N*N)
 for(let j=0;j<N;j++){let acum=0;for(let i=0;i<N;i++){acum+=d[j*N+i];q[j*N+i]=acum+(j?q[(j-1)*N+i]:0)}}
 return q
}
function escribir(u,v,q){
 const d=new Int16Array(N*N)
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const k=j*N+i,a=q[k]-(i?q[k-1]:0)-(j?q[k-N]:0)+(i&&j?q[k-N-1]:0)
  if(a<-32768||a>32767)throw Error('Predictor fuera de rango')
  d[k]=a
 }
 writeFileSync(join(DIST,'ciudad','mdt',`${u}_${v}.bin`),gzipSync(Buffer.from(d.buffer),{level:9}))
}

// Malla global de nodos: x=8I, z=8J-115. La página (u,v) guarda I=96u-51..96u+51.
const paginas=new Map(PAGINAS.map(([u,v])=>[u+'_'+v,leer(u,v)]))
const nodo=new Map()
for(const [u,v] of PAGINAS){
 const q=paginas.get(u+'_'+v)
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const I=i-51+96*u,J=j-51+96*v,clave=I+','+J,valor=q[j*N+i]
  if(nodo.has(clave)&&nodo.get(clave)!==valor)throw Error('Páginas solapadas distintas en '+clave)
  nodo.set(clave,valor)
 }
}

// Puntos de la máscara de excavación cada 2 m, agrupados en cubos de 16 m.
const cubos=new Map()
for(let x=-560;x<=-224;x+=2)for(let z=-642;z<=-152;z+=2){
 if(!hueco94(x,z))continue
 const c=Math.floor(x/16)+','+Math.floor(z/16)
 if(!cubos.has(c))cubos.set(c,[]);cubos.get(c).push(x,z)
}
function distancia(x,z){
 let d2=Infinity
 const r=Math.ceil(RADIO/16)+1,ci=Math.floor(x/16),cj=Math.floor(z/16)
 for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){
  const l=cubos.get((ci+a)+','+(cj+b));if(!l)continue
  for(let k=0;k<l.length;k+=2)d2=Math.min(d2,(l[k]-x)**2+(l[k+1]-z)**2)
 }
 return Math.sqrt(d2)
}

const libres=[]
for(let I=Math.ceil(X0/8);I<=Math.floor(X1/8);I++)for(let J=Math.ceil((Z0+115)/8);J<=Math.floor((Z1+115)/8);J++){
 if(distancia(8*I,8*J-115)<=RADIO)libres.push([I,J])
}
const libre=new Set(libres.map(([I,J])=>I+','+J))
for(const [I,J] of libres)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])
 if(!nodo.has((I+a)+','+(J+b)))throw Error('El relleno se sale de las páginas')

// Interpolación armónica (sobrerrelajación) con los nodos de alrededor fijos.
const original=new Map(libres.map(([I,J])=>[I+','+J,nodo.get(I+','+J)]))
const valor=new Map([...nodo].map(([k,q])=>[k,q/40]))
for(let it=0;it<20000;it++){
 let cambio=0
 for(const [I,J] of libres){
  const k=I+','+J
  const m=(valor.get((I+1)+','+J)+valor.get((I-1)+','+J)+valor.get(I+','+(J+1))+valor.get(I+','+(J-1)))/4
  const anterior=valor.get(k),siguiente=anterior+1.9*(m-anterior)
  cambio=Math.max(cambio,Math.abs(siguiente-anterior))
  valor.set(k,siguiente)
 }
 if(cambio<1e-9)break
}
let subidos=0,maximo=0
for(const [k,q] of original){
 const nuevo=Math.max(q,Math.round(valor.get(k)*40))
 if(nuevo!==q){subidos++;maximo=Math.max(maximo,(nuevo-q)/40)}
 nodo.set(k,nuevo)
}
for(const [u,v] of PAGINAS){
 const q=paginas.get(u+'_'+v)
 for(let j=0;j<N;j++)for(let i=0;i<N;i++)q[j*N+i]=nodo.get((i-51+96*u)+','+(j-51+96*v))
 escribir(u,v,q)
}
console.log(`MDT 94: ${libres.length} nodos revisados, ${subidos} subidos, máximo ${maximo.toFixed(2)} m`)
