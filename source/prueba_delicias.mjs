// El suelo detrás de la Calle 60 (celda 8_14) y del Politécnico (8_16) llega hasta la malla de los cerros: sin vacíos desde la calle ni desde el aire, sin
// escalón con las celdas vecinas, con las vías empalmadas y el bosque fuera de ellas.
//   node source/prueba_delicias.mjs
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {peor,paginas,vias,altura} from './delicias/huecos.mjs'
import {lejana} from '../dist/relieve.js'
import {sectorUrbano} from '../dist/urbana.js'
await paginas(3000,4400)
for(const [que,x,z,ojo] of [['Calle 57',1790,4001,1.65],['Transversal 2 Este',1905,3998,1.65],['Transversal 5 Este',2005,3845,1.65],['Politécnico desde el aire',1880,4170,40],
 ['Calle 60',1905,3550,1.65],['Calle 60 arriba',1878,3508,1.65],['Transversal 7 Este',1926,3632,1.65],['Calle 60 desde el aire',1850,3560,40]]){
 // Se perdonan rendijas de menos de 3°: son de otras celdas del borde, anotadas en la revisión.
 const h=peor(x,z,ojo);assert(!h||h.grados<3&&!['8_14','8_16'].includes(h.celda),`Vacío de ${h?.grados.toFixed(1)}° por ${h?.ancho}° desde ${que}: falta la celda ${h?.celda}`)
}
const celdas=new Map(['8_14','8_16'].map(id=>{
 const ruta=new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url);assert(existsSync(ruta)&&sectorUrbano(...id.split('_').map(Number)),'Falta la celda '+id)
 return [id,JSON.parse(gunzipSync(readFileSync(ruta)))]
}))
// Cada vía que se cortaba en el borde sigue al otro lado.
for(const [vecina,x,z] of [['7_16',1920,3981],['7_16',1920,3909.7],['8_15',2005.5,3853]]){
 const toca=r=>[r[0],r.at(-1)].some(p=>Math.hypot(p[0]-x,p[1]-z)<.3)
 assert(vias(vecina).some(v=>toca(v[1])),'Cambió la vía de '+vecina);assert(vias('8_16').some(v=>toca(v[1])),'Vía cortada en '+[x,z])
}
const aTramo=([x,z],a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));return Math.hypot(x-a[0]-t*u,z-a[1]-t*v)}
const dentro=([x,z],r)=>{let s=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,d]=r[j];if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))s=!s}return s}
const casas=JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/norte/7_14.bin',import.meta.url))))[1].map(e=>e[3])
for(const [id,[calles,predios,zonas,arboles]] of celdas){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243
 assert.equal(predios.length,0);assert(arboles.length>150&&arboles.length<=258,'Bosque: '+arboles.length)
 for(const [ax,az] of arboles){
  const p=[ax/10,az/10];assert(p[0]>X&&p[0]<X+256&&p[1]>Z&&p[1]<Z+256,'Árbol fuera de la celda')
  assert(!casas.some(r=>dentro([ax,az],r)),'Árbol en una casa: '+p)
  for(const [ancho,,,r] of calles)for(let i=1;i<r.length;i++)assert(aTramo([ax,az],r[i-1],r[i])/10>ancho/100+.6,'Árbol en la vía: '+p)
  for(const [t,r] of zonas)if(t===6)for(let i=1;i<r.length;i++)assert(aTramo([ax,az],r[i-1],r[i])/10>1.2,'Árbol en el sendero: '+p)
 }
}
const l=(b,c)=>Math.hypot(c[0]-b[0],c[2]-b[2])
// El faldón baja del suelo hasta por debajo de la malla, de punta a punta.
const {dibujar,faldones}=await import('../dist/bordeDelicias.js')
for(const id in faldones)for(const n of [0,1,2]){
 let largo=0
 dibujar({face(m,p){const [a,b,c,d]=p;largo+=Math.hypot(c[0]-b[0],c[2]-b[2]);assert(altura(a[0],a[2])+a[1]<lejana(a[0],a[2])-21,'El faldón no llega a la malla');assert(b[1]>0&&b[1]<.3&&d[1]<c[1])
  // Mira hacia donde no hay celda.
  const x=(b[0]+c[0])/2+(c[2]-b[2])/l(b,c)*4,z=(b[2]+c[2])/2-(c[0]-b[0])/l(b,c)*4;assert(!sectorUrbano(Math.round(x/256),Math.round((z+115)/256)),'Faldón al revés en '+id)}},{id},n,null,altura)
 assert.equal(Math.round(largo),256*faldones[id].length)
}
console.log('Delicias: sin vacíos;',[...celdas].map(([id,d])=>id+' '+d[2].length+' zonas y '+d[3].length+' árboles').join(', '))
process.exit(0)
