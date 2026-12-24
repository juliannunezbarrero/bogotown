// Terreno bajo el eje de cada tablero contra el terreno a 30 y 45 m a los lados.
//   node source/anomalia_mdt_tableros.mjs [--detalle i]
// Si el MDT ya trae el terraplén de acceso (anomalía positiva bajo la rampa)
// la losa queda doblemente alta; si trae un hueco o loma bajo el vano, las
// calles de abajo quedan deformadas. Mide la anomalía por estación.
import {readFile} from 'node:fs/promises'
import {tablerosOriginales as tableros} from '../dist/viaductos.js'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p).split('?')[0],dist)))
await cargarRelieve()
const det=process.argv.indexOf('--detalle'),detalle=det<0?-1:Number(process.argv[det+1])
const filas=[]
for(const [i,[g,n,,,,bus,,eje]] of tableros.entries()){
 for(let k=0;k<eje.length;k+=8)for(const d of [-45,0,45])await cargarPagina(eje[k][0]+d,eje[k][1]+d)
 let s=0,maxP=0,maxN=0,sP=0,sN=0,hP=0
 for(let k=1;k<eje.length-1;k++){
  const [x,z,h]=eje[k],a=eje[k-1],b=eje[k+1],L=Math.hypot(b[0]-a[0],b[1]-a[1])
  s+=Math.hypot(x-a[0],z-a[1])
  const u=-(b[1]-a[1])/L,v=(b[0]-a[0])/L
  const lados=[30,45,-30,-45].map(d=>altura(x+u*d,z+v*d)).sort((p,q)=>p-q)
  const ref=(lados[1]+lados[2])/2,an=altura(x,z)-ref
  if(i===detalle&&k%3===0)console.log(k,s.toFixed(0),'h',h,'eje',altura(x,z).toFixed(2),'lados',lados.map(v=>v.toFixed(1)).join(','),'anomalía',an.toFixed(2))
  if(an>maxP){maxP=an;sP=s;hP=h}
  if(an<maxN){maxN=an;sN=s}
 }
 filas.push({i,g,n,bus,maxP:+maxP.toFixed(2),sP:+sP.toFixed(0),hP,maxN:+maxN.toFixed(2),sN:+sN.toFixed(0)})
}
filas.sort((a,b)=>Math.max(b.maxP,-b.maxN)-Math.max(a.maxP,-a.maxN))
for(const f of filas.slice(0,30))console.log(f.i,f.g,'·',f.n,f.bus?'(TM)':'','loma',f.maxP,'en s',f.sP,'(h',f.hP+')','hueco',f.maxN,'en s',f.sN)
