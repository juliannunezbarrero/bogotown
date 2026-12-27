// Generar con node source/redGps.mjs. Misma prioridad de celdas que ciudad.js.
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync,gzipSync} from 'node:zlib'
import {viasTransito94} from '../dist/sentidos94.js'
import {enCarrilTM} from '../dist/carrilTM.js'
const raiz=new URL('../dist/ciudad/',import.meta.url),archivos=new Map(),tramos=[]
for(const zona of ['','norte/','urbana/'])for(const f of readdirSync(new URL(zona,raiz)).sort()){
 if(/^-?\d+_-?\d+\.bin$/.test(f))archivos.set(f,zona+f)
}
const conteo=new Map()
for(const ruta of archivos.values()){
 const [vias]=JSON.parse(gunzipSync(readFileSync(new URL(ruta,raiz))))
 for(const v of vias){
  for(const p of v[3]){p[0]/=10;p[1]/=10}
  conteo.set(v[4],(conteo.get(v[4])||0)+1)
 }
 for(const [,,nombre,r,unico,,nivel] of viasTransito94([[vias]])){
  if(/^(Sendero|Ciclorruta|Paso peatonal)/i.test(nombre))continue
  for(let i=1;i<r.length;i++){
   const [x,z]=r[i-1],[u,v]=r[i]
   if(x===u&&z===v)continue
   if(!nivel&&enCarrilTM(x+.18*(u-x),z+.18*(v-z))&&enCarrilTM(x+.82*(u-x),z+.82*(v-z)))continue
   tramos.push(Math.round(x*10),Math.round(z*10),Math.round(u*10),Math.round(v*10),unico?1:0)
  }
 }
}
// Al simplificar el eje se perdieron bocacalles. Recuperar sólo vértices
// que caen sobre el segmento (tolerancia de redondeo de un decímetro).
// No soldar calzadas vecinas ni cruzar puentes con la vía inferior.
const vertices=new Map(),vistos=new Set(),partidos=[]
for(let i=0;i<tramos.length;i+=5)for(const k of [i,i+2]){
 const x=tramos[k],z=tramos[k+1],id=x*1000000+z
 if(vistos.has(id))continue
 vistos.add(id)
 const celda=Math.floor(x/500)*65536+Math.floor(z/500)
 if(!vertices.has(celda))vertices.set(celda,[])
 vertices.get(celda).push([x,z])
}
for(let i=0;i<tramos.length;i+=5){
 const x=tramos[i],z=tramos[i+1],u=tramos[i+2],v=tramos[i+3],sentido=tramos[i+4]
 const dx=u-x,dz=v-z,l=dx*dx+dz*dz,cortes=[]
 for(let a=Math.floor((Math.min(x,u)-1)/500);a<=Math.floor((Math.max(x,u)+1)/500);a++)
  for(let b=Math.floor((Math.min(z,v)-1)/500);b<=Math.floor((Math.max(z,v)+1)/500);b++){
   const grupo=vertices.get(a*65536+b)
   if(!grupo)continue
   for(const [X,Z] of grupo){
    const avance=(X-x)*dx+(Z-z)*dz
    if(avance<=0||avance>=l||((X-x)*dz-(Z-z)*dx)**2>l)continue
    cortes.push([avance,X,Z])
   }
  }
 let px=x,pz=z
 for(const [,X,Z] of cortes.sort((a,b)=>a[0]-b[0])){
  partidos.push(px,pz,X,Z,sentido);px=X;pz=Z
 }
 partidos.push(px,pz,u,v,sentido)
}
const datos=gzipSync(Buffer.from(new Int32Array(partidos).buffer),{level:9})
writeFileSync(new URL('rutasGPS.bin',raiz),datos)
console.log(archivos.size,conteo,partidos.length/5,datos.length)
