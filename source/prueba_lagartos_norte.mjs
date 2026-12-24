// node source/prueba_lagartos_norte.mjs
// Comprueba la cobertura del atlas contra el contorno y las aguas OSM.
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {sectorUrbano} from '../dist/urbana.js'
import {sectoresNorte} from '../dist/extensionNorte.js'
const leer=p=>JSON.parse(readFileSync(new URL(p,import.meta.url)))
const poligono=leer('./lagartos_campo_norte_osm.json').puntos
const referencias=leer('./lagartos_campo_norte_inventario.json').elementos
const dentro=(p,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){
 const a=r[i],b=r[j]
 if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c
}return c}
const cache=new Map()
function datos(x,z){
 const i=Math.round(x/256),j=Math.round((z+115)/256),id=i+'_'+j
 if(cache.has(id))return cache.get(id)
 const folder=sectorUrbano(i,j)?'urbana/':sectoresNorte.has(id)?'norte/':''
 const url=new URL('../dist/ciudad/'+folder+id+'.bin',import.meta.url)
 if(!existsSync(url))return null
 const d=JSON.parse(gunzipSync(readFileSync(url)))
 d[2]=d[2].map(([t,r])=>[t,r.map(p=>p.map(v=>v/10))])
 cache.set(id,d);return d
}
let muestras=0,verdes=0
for(let x=-5875;x< -4473;x+=25)for(let z=-1968;z< -1213;z+=25){
 if(!dentro([x,z],poligono))continue
 muestras++
 const d=datos(x,z);assert.ok(d,`Falta sector ${x},${z}`)
 if(d[2].some(([t,r])=>(t===1||t===2)&&dentro([x,z],r)))verdes++
}
assert.ok(muestras>800)
assert.ok(verdes/muestras>.99,`Cobertura verde ${verdes}/${muestras}`)
let agua=0
const aguas=referencias.filter(e=>e.tags.natural==='water')
assert.equal(aguas.length,8)
for(const e of aguas){
 const p=e.puntos,minx=Math.min(...p.map(q=>q[0])),maxx=Math.max(...p.map(q=>q[0]))
 const minz=Math.min(...p.map(q=>q[1])),maxz=Math.max(...p.map(q=>q[1]))
 let local=0
 for(let x=minx+1;x<maxx;x+=4)for(let z=minz+1;z<maxz;z+=4){
  if(!dentro([x,z],p))continue
  local++;agua++
  assert.ok(datos(x,z)?.[2].some(([t,r])=>t===3&&dentro([x,z],r)),`Agua OSM ${e.osm} ausente en ${x},${z}`)
 }
 assert.ok(local>0,`Agua OSM ${e.osm} sin muestras`)
}
assert.equal(referencias.filter(e=>e.tags.golf||['footway','path','service'].includes(e.tags.highway)).length,0)
console.log({muestras,verdes,aguas:aguas.length,muestrasAgua:agua,celdas:cache.size})
