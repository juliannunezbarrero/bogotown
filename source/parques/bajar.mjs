// Baja los datos abiertos de los parques de Guaymaral y del río Bogotá a source/parques/datos/.
//   node source/parques/bajar.mjs
// - Lindero del IDRD: capa "Sistema Distrital de Parques y Escenarios Públicos Deportivos"
//   (serviciosgis.catastrobogota.gov.co, recreaciondeporte/parquesyescenarios/MapServer/1),
//   datos abiertos de Bogotá, CC BY 4.0. OBJECTID 2501 "Guaymaral (Sector Suba)" y 5241
//   "Parque Lineal Hídrico del Río Bogotá y adaptación al cambio climático".
// - OpenStreetMap por Overpass (ODbL, © colaboradores de OpenStreetMap): vías, agua y cobertura
//   (sólo vías, con su geometría completa) que tocan la caja de cada sitio. Si Overpass falla se
//   conserva el archivo anterior.
import {writeFileSync,existsSync} from 'node:fs'
import {RAIZ,aGeo,caja} from './comun.mjs'
const D=RAIZ+'source/parques/datos/'
const capa='https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/recreaciondeporte/parquesyescenarios/MapServer/1/query'
for(const [nombre,id] of [['guaymaral',2501],['rio',5241]]){
 const u=capa+'?objectIds='+id+'&outFields=OBJECTID,NOMBREPAR,TIPOPARQUE,NIVEL,ESTADOCER&outSR=4326&f=geojson'
 const j=await (await fetch(u,{signal:AbortSignal.timeout(60000)})).json()
 if(!j.features?.length)throw Error('IDRD sin respuesta para '+id)
 writeFileSync(D+'idrd_'+nombre+'.geojson',JSON.stringify(j))
 console.log('IDRD',id,j.features[0].properties.NOMBREPAR)
}
// Cajas: celdas de cada sitio con su vecindad.
const sitios={guaymaral:[-21,-51,-18,-46],r22:[-48,21,-46,23],r45:[-37,-46,-35,-44],r58:[-31,-59,-29,-57]}
for(const [n,[i0,j0,i1,j1]] of Object.entries(sitios)){
 const [X0,Z0]=caja(i0+'_'+j0),[X1,Z1]=caja(i1+'_'+j1),lo=[],la=[]
 for(const x of [X0,X1+256])for(const z of [Z0,Z1+256]){const [a,b]=aGeo(x,z);lo.push(a);la.push(b)}
 const b=[Math.min(...la),Math.min(...lo),Math.max(...la),Math.max(...lo)].map(v=>v.toFixed(5)).join(',')
 // Geometría completa de cada vía (sin recortar a la caja) para que los polígonos cierren bien.
 const q=`[out:json][timeout:90];way(${b});out geom;`
 let ok=false
 for(let k=0;k<4&&!ok;k++){
  try{
   const r=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:'data='+encodeURIComponent(q),
    headers:{'content-type':'application/x-www-form-urlencoded','user-agent':'bogotown-parques/1.0'},signal:AbortSignal.timeout(90000)})
   const t=await r.text()
   if(r.ok&&t.startsWith('{')){writeFileSync(D+'osm_'+n+'.json',t);ok=true}
  }catch{}
  if(!ok)await new Promise(r=>setTimeout(r,15000*(k+1)))
 }
 console.log('OSM',n,ok?'bajado':existsSync(D+'osm_'+n+'.json')?'falló; se conserva el anterior':'FALTA')
}
