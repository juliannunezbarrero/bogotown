// Lectura y escritura del relieve (dist/ciudad/mdt y urbana/mdt) para los guiones de source/.
// Muestra mundial (gx,gz): x=8*gx, z=8*gz-115. Cotas enteras en 1/40 m sobre 2550.
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {fileURLToPath} from 'node:url'
import {dirname,join} from 'node:path'
export const RAIZ=join(dirname(fileURLToPath(import.meta.url)),'..'),CIUDAD=join(RAIZ,'dist/ciudad')
export const N=103,ESCALA=40
export function leerMatriz(ruta,w,h){
 let b=readFileSync(ruta)
 if(b[0]===31&&b[1]===139)b=gunzipSync(b)
 const d=new Int16Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)),q=new Int32Array(w*h)
 if(d.length!==q.length)throw Error('Dimensiones de '+ruta)
 for(let j=0;j<h;j++){let a=0;for(let i=0,k=j*w;i<w;i++,k++){a+=d[k];q[k]=a+(j?q[k-w]:0)}}
 return q
}
export function guardarMatriz(ruta,q,w,h){
 const d=new Int16Array(w*h)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const k=j*w+i,v=q[k]-(i?q[k-1]:0)-(j?q[k-w]:0)+(i&&j?q[k-w-1]:0)
  if(v< -32768||v>32767)throw Error('Desborde en '+ruta)
  d[k]=v
 }
 writeFileSync(ruta,gzipSync(Buffer.from(d.buffer),{level:9}))
}
export function leerPaginas(){
 const r=[]
 for(const [carpeta,urbana] of [['mdt',false],['urbana/mdt',true]])for(const f of readdirSync(join(CIUDAD,carpeta))){
  const m=/^(-?\d+)_(-?\d+)\.bin$/.exec(f)
  if(m)r.push({u:+m[1],v:+m[2],urbana,ruta:join(CIUDAD,carpeta,f),q:leerMatriz(join(CIUDAD,carpeta,f),N,N)})
 }
 return r
}
// Membrana de Laplace sobre 'dentro' (Map clave→[a,b]) apoyada en las cotas de fuera.
// Parte del promedio del borde y no de lo que había: repetirla da lo mismo.
export function membrana(dentro,leer){
 const valor=new Map(),borde=[]
 for(const [a,b] of dentro.values())for(const [i,j] of [[a-1,b],[a+1,b],[a,b-1],[a,b+1]])if(!dentro.has(i+','+j))borde.push(leer(i,j))
 const medio=borde.reduce((s,v)=>s+v,0)/borde.length
 for(const k of dentro.keys())valor.set(k,medio)
 const g=(i,j)=>valor.get(i+','+j)??leer(i,j)
 for(let it=0;it<20000;it++){
  let maximo=0
  for(const [k,[a,b]] of dentro){
   const n=(g(a-1,b)+g(a+1,b)+g(a,b-1)+g(a,b+1))/4
   maximo=Math.max(maximo,Math.abs(n-valor.get(k)));valor.set(k,n)
  }
  if(maximo<1e-4)break
 }
 return valor
}
// Consultas al MDT 2025 de IDECA (el mismo servicio de terreno.py).
const IDECA='https://serviciosgis.catastrobogota.gov.co/image/rest/services/Imagenes/modelodigitalterreno2025funcion/ImageServer/'
const D=.889**2+.4579**2
export const lonlat=(x,z)=>[-74.0526848+(.889*x-.4579*z)/(110954*D),4.6771797+(-.4579*x-.889*z)/(110585*D)]
// Cota sobre 2550 del dato original en cada punto [x,z]; NaN donde IDECA no tiene dato.
export async function consultarIdeca(puntos){
 const r=new Float64Array(puntos.length).fill(NaN),lotes=[]
 for(let k=0;k<puntos.length;k+=80)lotes.push(k)
 await Promise.all([0,1,2,3].map(async()=>{
  for(let k;(k=lotes.shift())!==undefined;){
   const points=puntos.slice(k,k+80).map(p=>lonlat(...p).map(v=>+v.toFixed(8)))
   const body=new URLSearchParams({geometry:JSON.stringify({points,spatialReference:{wkid:4326}}),geometryType:'esriGeometryMultipoint',returnFirstValueOnly:'true',interpolation:'RSP_NearestNeighbor',f:'json'})
   const j=await (await fetch(IDECA+'getSamples',{method:'POST',body,signal:AbortSignal.timeout(60000)})).json()
   if(!j.samples)throw Error('IDECA: '+JSON.stringify(j).slice(0,200))
   for(const s of j.samples){const v=parseFloat(s.value);if(v>2300)r[k+s.locationId]=v-2550}
  }
 }))
 return r
}
