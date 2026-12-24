// Baja de Overpass (API pública de OSM) la planta de los accesos de los
// deprimidos que se prolongan en rampas_deprimidos.mjs y la guarda en metros
// del juego. Datos © colaboradores de OpenStreetMap, licencia ODbL.
// Uso: node source/bajar_accesos_osm.mjs
import {writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {dirname,join} from 'node:path'

const RAIZ=join(dirname(fileURLToPath(import.meta.url)),'..')
// Calle 100 · Avenida Carrera 9: calzadas de la Novena entre el portal y el
// cruce siguiente. La zanja real (MDT de IDECA 2025 y el ciclopuente OSM
// 318439226 sobre la Novena) empieza antes que los 62 m que usaba el generador.
const VIAS=[1015987847,1015987848,913418855,1157067603]
const SERVIDORES=['https://overpass-api.de/api/interpreter','https://maps.mail.ru/osm/tools/overpass/api/interpreter','https://overpass.kumi.systems/api/interpreter']
function juego(lat,lon){
 const a=(lon+74.0526848)*110954,b=(lat-4.6771797)*110585
 return [+(.889*a-.4579*b).toFixed(3),+(-.4579*a-.889*b).toFixed(3)]
}
const consulta=`[out:json][timeout:60];way(id:${VIAS.join(',')});out tags geom;`
// Los servidores públicos se saturan: reintentar con espera creciente.
let datos
for(let intento=0;intento<6&&!datos;intento++){
 for(const s of SERVIDORES){
  try{
   const r=await fetch(s,{method:'POST',body:new URLSearchParams({data:consulta}),headers:{'User-Agent':'bogotown-desniveles/1.0'}})
   if(r.ok){datos=await r.json();break}
  }catch{}
 }
 if(!datos)await new Promise(r=>setTimeout(r,2000*2**intento))
}
if(!datos)throw Error('Overpass no respondió')
const salida={}
for(const w of datos.elements)salida[w.id]={nombre:w.tags.name||'',puntos:w.geometry.map(p=>juego(p.lat,p.lon))}
writeFileSync(join(RAIZ,'source/datos/accesos_deprimidos_osm.json'),JSON.stringify(salida)+'\n')
console.log('vías:',Object.keys(salida).length)
