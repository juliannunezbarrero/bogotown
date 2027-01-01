// Los policías acostados de Bogotá, donde están de verdad. Salen de los nodos traffic_calming de OpenStreetMap, ya
// pegados al eje de la calle del juego por source/bajar_resaltos_osm.mjs, así que cada uno está en su cuadra y no
// donde lo ponga un azar. Datos © colaboradores de OpenStreetMap, ODbL.
// El archivo son 10 KB comprimidos y no entra en el arranque: se pide la primera vez que alguien lo necesita, y
// cuando llega se avisa, porque calleViva.js guarda por cuadra lo que va a dibujar y tiene que rehacerlo.
import {descomprimir} from './chico.js'
// 0 mini_bumps, 1 table, 2 hump, 3 bump. El orden va de más suave a más seco y así lo usan el dibujo y el golpe.
// alto: cuánto levanta, en metros. largo: cuánto mide en el sentido de la marcha. Medidas de la norma del IDU
// para reductores (1040-18): el pompeyano es el más largo y tendido; el resalto corto es el que de verdad duele.
export const FORMAS=[
 {alto:.055,largo:.70,nombre:'mini_bumps'},
 {alto:.10,largo:4.2,nombre:'table'},
 {alto:.09,largo:3.0,nombre:'hump'},
 {alto:.10,largo:.90,nombre:'bump'}
]
// Sello del archivo de datos, que lo escribe source/bajar_resaltos_osm.mjs al generarlo. El .gz no es un módulo,
// así que no le toca hash del mapa de importación: sin esto, quien ya jugó se queda con la copia vieja en caché
// y los resaltos que se añadan no le aparecen nunca.
export const SELLO='da2ea3faa5'
let porCelda=null,pidiendo=null,avisar=null
// A quién avisarle cuando lleguen los datos (calleViva.js).
export function alLlegarResaltos(fn){avisar=fn}
export function cargarResaltos(){
 if(porCelda)return Promise.resolve(porCelda)
 return pidiendo??=fetch('calle/resaltos.json.gz?v='+SELLO)
  .then(r=>r.ok?r.arrayBuffer():Promise.reject(Error('resaltos '+r.status)))
  .then(descomprimir)
  .then(d=>{porCelda=d;avisar?.();return d})
  .catch(()=>{
   // Sin el archivo la ciudad sigue igual, sólo que lisa. No vale la pena tumbar nada por diez kilobytes.
   porCelda={};return porCelda
  })
}
// Los de una celda, ya en metros. Devuelve vacío mientras el archivo no haya llegado.
export function resaltosDe(id){
 const l=porCelda?.[id]
 if(!l)return []
 return l.map(([x,z,u,v,w,t])=>({x:x/10,z:z/10,u:u/1000,v:v/1000,w:w/10,t}))
}
export const hayResaltos=()=>!!porCelda
