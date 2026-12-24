// Parque Metropolitano Guaymaral (Sector Suba), IDRD 11-1113, entre la Calle 217 y la 222 al
// occidente de la Autopista Norte. Es un parque propuesto: hoy es un potrero seco con arbolado
// suelto, el bosquete del canal Guaymaral y una trocha. Se dibuja con los mecanismos de las
// celdas: pasto (1) donde la imagen muestra hierba dentro del lindero, bosque (2) y árboles
// donde hay copas, senderos (6) de OSM que falten y el agua del canal si la celda no la tiene.
//   node source/parques/guaymaral.mjs            (idempotente)
// Datos: datos/idrd_guaymaral.geojson (IDRD, CC BY 4.0), datos/osm_guaymaral.json (OSM, ODbL),
// datos/cobertura_guaymaral.json (clasificación propia derivada de la imagen aérea de Esri).
import {readFileSync} from 'node:fs'
import {RAIZ,aJuego,poligonosGeo,construirParque,osmAnillo,osmLineas} from './comun.mjs'
const D=RAIZ+'source/parques/datos/'
const celdas=['-19_-47','-20_-49','-20_-48','-19_-48','-19_-46','-18_-46','-21_-50','-21_-49']
const osm=JSON.parse(readFileSync(D+'osm_guaymaral.json','utf8')).elements
const anillo=e=>osmAnillo(e,aJuego),lineas=e=>osmLineas(e,aJuego)
const senderos=[],agua=[],excluir=[],rondas=[],cauces=[]
for(const e of osm){
 const t=e.tags??{}
 if(['footway','path','track','bridleway'].includes(t.highway)&&!t.area)senderos.push(...lineas(e))
 if(e.type==='way'&&t.natural==='water'&&anillo(e))agua.push([anillo(e)])
 // Ronda de 15 m del canal Guaymaral y la quebrada San Juan donde bordean el parque.
 if(['river','stream','canal'].includes(t.waterway))for(const l of lineas(e)){rondas.push({linea:l,ancho:15,cerca:60});cauces.push(l)}
 if(e.type==='way'&&(['industrial','commercial','construction','farmyard'].includes(t.landuse)||t.amenity==='parking'||t.man_made==='works')&&anillo(e))excluir.push([anillo(e)])
}
const resumen=construirParque({
 nombre:'guaymaral',sitio:'guaymaral',celdas,
 lindero:poligonosGeo(JSON.parse(readFileSync(D+'idrd_guaymaral.geojson','utf8')),aJuego),
 agua,excluir,senderos,rondas,cauces,maxArboles:320,
})
console.table(resumen)
