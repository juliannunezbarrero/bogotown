// Pendiente lateral del terreno hacia cada zanja de deprimido (MDT actual).
//   node source/ladera_zanjas.mjs
// Para cada paso de desnivelesDatos.js (no peatonal) mide, en franjas de 2 a
// 20 m por fuera del muro, la pendiente del MDT en la dirección del eje hacia
// afuera: si el terreno cae hacia la zanja es una ladera (el "hundimiento").
// Informa el máximo y el percentil 95 en % por paso.
import {readFile} from 'node:fs/promises'
import {pasosInferiores} from '../dist/crucesZonas.js'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
const dist=new URL('../dist/',import.meta.url)
globalThis.fetch=async p=>new Response(await readFile(new URL(String(p).split('?')[0],dist)))
await cargarRelieve()
for(const [nombre,rutas] of pasosInferiores){
 if(rutas.every(r=>r[7]))continue
 const v=[]
 for(const r of rutas){
  if(r[7])continue
  const eje=r[5],w=r[0]
  for(let i=1;i<eje.length;i++){
   const [a,b]=eje[i-1],[x,z]=eje[i],L=Math.hypot(x-a,z-b)
   if(L<.1)continue
   await cargarPagina(x,z)
   const u=-(z-b)/L,n=(x-a)/L
   for(const signo of [-1,1])for(let d=w+2;d<=w+20;d+=3){
    const X=x+u*signo*d,Z=z+n*signo*d
    // Pendiente que baja hacia la zanja: altura afuera menos adentro.
    const g=(altura(X+u*signo*1.5,Z+n*signo*1.5)-altura(X-u*signo*1.5,Z-n*signo*1.5))/3
    v.push(g*100);if(process.env.DONDE&&g>.12)console.log(nombre,X.toFixed(0),Z.toFixed(0),(g*100).toFixed(1),"d",(d-w).toFixed(0),"h",eje[i][2])
   }
  }
 }
 v.sort((p,q)=>p-q)
 console.log(nombre.padEnd(36),'máx',v.at(-1).toFixed(1),'% · p95',v[Math.floor(v.length*.95)].toFixed(1),'%')
}
