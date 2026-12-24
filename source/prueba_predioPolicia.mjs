// Piezas de la Escuela de Policía: coordenadas finitas, dentro del recinto, turnos cortos y
// niveles de detalle crecientes. También que no queden árboles sobre canchas ni calzadas.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {altura,cargarPagina} from '../dist/relieve.js'
import {arboladoOnce,celdasPolicia,dibujar,sustituye} from '../dist/predioPolicia.js'
import {datos} from '../dist/predioPoliciaDatos.js'
globalThis.fetch=async ruta=>new Response(await readFile(new URL('../dist/'+ruta,import.meta.url)))
const cuenta=[0,0,0];let turno=0,peor='',tribuna=0,arboles=0
const dentro=(r,x,z)=>{let s=false;for(let a=0,b=r.length-1;a<r.length;b=a++){const [xa,za]=r[a],[xb,zb]=r[b];if((za>z)!==(zb>z)&&x<(xb-xa)*(z-za)/(zb-za)+xa)s=!s}return s}
const canchas=Object.values(datos).flatMap(d=>(d.canchas??[]).map(c=>c[1])),vias=Object.values(datos).flatMap(d=>d.vias??[])
for(const id of celdasPolicia){
 const [i,j]=id.split('_').map(Number);await cargarPagina(i*256,j*256-115)
 const d=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url))))
 for(const a of d[3]){a[0]/=10;a[1]/=10}
 arboladoOnce(id,d);arboles+=d[3].length
 for(const [x,z] of d[3]){
  assert(!canchas.some(q=>dentro(q,x,z)),'Árbol en una cancha '+x+','+z)
  for(const [w,p] of vias)for(let k=1;k<p.length;k++){
   const [a,b]=p[k-1],dx=p[k][0]-a,dz=p[k][1]-b,t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)))
   assert(Math.hypot(x-a-t*dx,z-b-t*dz)>w/2-.6,'Árbol en la calzada '+x+','+z)
  }
 }
 for(const n of [0,1,2]){
  let k=0,antes=0
  const punto=([x,y,z])=>{assert([x,y,z].every(Number.isFinite),id);assert(x>-3900&&x<-2950&&z>12150&&z<13150&&y>-5&&y<35,id+' '+[x,y,z]);if(id==='-13_49')tribuna=Math.max(tribuna,y)}
  const b={face(m,p,c,uv){k++;assert(p.length===3||p.length===4);p.forEach(punto);if(m==='road')assert.equal(uv.length,p.length*2)},
   box(m,c,x,y,z,w,h,p){k++;assert(w>0&&h>0&&p>0);punto([x,y,z])},rod(m,c,a,q,r,s){k++;assert(r>0&&s>0);punto(a);punto(q)}}
  const medir=()=>{if(k-antes>turno){turno=k-antes;peor=id+' '+n}antes=k}
  for(const _ of dibujar(b,{id},n,d,altura,T))medir()
  medir();cuenta[n]+=k
 }
}
assert(sustituye(2213742088)&&!sustituye(2213742085))
assert(tribuna>8,'La cubierta de la tribuna '+tribuna)
assert(cuenta[0]<cuenta[1]&&cuenta[1]<cuenta[2])
assert(turno<260,'Turno máximo '+turno+' en '+peor)
console.log({celdas:celdasPolicia.length,geometria:cuenta,turno,peor,tribuna:+tribuna.toFixed(1),arboles})
