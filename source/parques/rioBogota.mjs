// Parque Lineal Hídrico del Río Bogotá (IDRD, objeto 5241): tres tramos de la ronda del río
// en el borde occidental del mapa. Es un parque propuesto; hoy es la franja entre el cauce y
// lo construido: jarillón con pasto, potreros, arbolado en hileras y bosquetes, y el agua del
// río. Se dibuja con los mecanismos de las celdas en las celdas que toca cada mancha medida y
// sus vecinas inmediatas:
//  r22  Fontibón, Calle 13 (celda -47_22): sólo la franja de 45 m junto al agua; el resto del
//       lindero del IDRD son bodegas y patios industriales.
//  r45  Suba, Carrera 120 (celda -36_-45): potrero arbolado y bosquete entre el río y los
//       invernaderos.
//  r58  Suba, Calle 242 (celda -30_-58): potreros y matorral entre el río y la vía.
//   node source/parques/rioBogota.mjs            (idempotente)
// Datos: datos/idrd_rio.geojson (IDRD, CC BY 4.0), datos/osm_<tramo>.json (OSM, ODbL),
// datos/cobertura_<tramo>.json (clasificación propia derivada de la imagen aérea de Esri).
import {readFileSync} from 'node:fs'
import {RAIZ,aJuego,poligonosGeo,construirParque,osmAnillo,osmLineas} from './comun.mjs'
const D=RAIZ+'source/parques/datos/'
const tramos={
 r22:{celdas:['-47_22','-47_23','-46_21','-46_22'],franja:45},
 r45:{celdas:['-36_-46','-36_-45','-36_-44','-35_-46','-35_-45','-35_-44']},
 r58:{celdas:['-30_-58','-30_-57','-29_-58']},
}
const lindero=poligonosGeo(JSON.parse(readFileSync(D+'idrd_rio.geojson','utf8')),aJuego)
// Usos que no son parque. Los invernaderos no se excluyen por OSM: el polígono "Cultivo de
// flores" junto a la Carrera 120 cubre un potrero que la imagen reciente muestra sin
// invernaderos; los techos de plástico ya quedan fuera por la cobertura.
const ajenos=['industrial','commercial','residential','construction','farmyard','retail']
for(const [tramo,c] of Object.entries(tramos)){
 const osm=JSON.parse(readFileSync(D+'osm_'+tramo+'.json','utf8')).elements
 const anillo=e=>osmAnillo(e,aJuego),lineas=e=>osmLineas(e,aJuego)
 const senderos=[],agua=[],excluir=[]
 for(const e of osm){
  const t=e.tags??{}
  if(['footway','path','track','bridleway','cycleway'].includes(t.highway)&&!t.area)senderos.push(...lineas(e))
  if(e.type==='way'&&t.natural==='water'&&anillo(e))agua.push([anillo(e)])
  if(e.type==='way'&&(ajenos.includes(t.landuse)||t.amenity==='parking'||t.leisure==='golf_course')&&anillo(e))excluir.push([anillo(e)])
 }
 console.log('Tramo',tramo)
 console.table(construirParque({nombre:'rio_'+tramo,sitio:tramo,celdas:c.celdas,lindero,agua,excluir,senderos,franja:c.franja,aguaCobertura:true,maxArboles:320}))
}
