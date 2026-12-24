// Datos abiertos de los predios en obra o industriales (Bavaria, ladrillera del Portal, La Marlene).
//   node source/predios/bajar_obras.mjs
// - Lotes: Catastro Distrital (UAECD), catastro/lote/MapServer/0, CC BY 4.0.
// - OpenStreetMap por Overpass, ODbL, © colaboradores de OpenStreetMap.
// Escribe source/predios/datos/{lotes,osm}_<predio>.json, ya en metros del juego.
import {writeFileSync} from 'node:fs'
import {RAIZ,aGeo,aJuego} from '../parques/comun.mjs'
const D=RAIZ+'source/predios/datos/',r1=v=>Math.round(v*10)/10
const pasar=p=>{const [x,z]=aJuego(p[0],p[1]);return [r1(x),r1(z)]}
export const predios={bavaria:[-6300,7280,-5620,8620],portal:[300,16860,800,17360],marlene:[-14250,13200,-13350,14150]}
const lote='https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/catastro/lote/MapServer/0/query'
const soloLotes={bavaria:/^006501/,portal:/^002589/,marlene:/^00459/}
for(const [n,[x0,z0,x1,z1]] of Object.entries(predios)){
 const e=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]].map(p=>aGeo(...p)),lo=e.map(p=>p[0]),la=e.map(p=>p[1])
 const caja=[Math.min(...lo),Math.min(...la),Math.max(...lo),Math.max(...la)]
 const q=new URLSearchParams({geometry:caja.join(','),geometryType:'esriGeometryEnvelope',inSR:'4326',outSR:'4326',where:"LOTCODIGO LIKE '"+soloLotes[n].source.slice(1)+"%'",outFields:'LOTCODIGO',f:'geojson'})
 const j=await (await fetch(lote+'?'+q,{signal:AbortSignal.timeout(60000)})).json()
 const lotes=(j.features??[]).filter(f=>f.geometry).map(f=>({codigo:f.properties.LOTCODIGO,anillos:(f.geometry.type==='MultiPolygon'?f.geometry.coordinates.flat():f.geometry.coordinates).map(r=>r.map(pasar))}))
 writeFileSync(D+'lotes_'+n+'.json',JSON.stringify(lotes));console.log(n,'lotes',lotes.length)
 const b=[caja[1],caja[0],caja[3],caja[2]].map(v=>v.toFixed(5)).join(',')
 for(let k=0;k<4;k++){
  try{
   const r=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:'data='+encodeURIComponent(`[out:json][timeout:60];(way(${b})[!building];node(${b})[barrier];node(${b})[tourism];);out geom;`),headers:{'content-type':'application/x-www-form-urlencoded','user-agent':'bogotown-parques/1.0'},signal:AbortSignal.timeout(70000)})
   const t=await r.json()
   const w=t.elements.map(q=>({id:q.id,tipo:q.type,tags:q.tags,puntos:q.geometry?q.geometry.map(p=>pasar([p.lon,p.lat])):[pasar([q.lon,q.lat])]}))
   writeFileSync(D+'osm_'+n+'.json',JSON.stringify(w));console.log(n,'osm',w.length);break
  }catch(err){console.log(n,'osm',err.message);await new Promise(r=>setTimeout(r,8000*(k+1)))}
 }
}
