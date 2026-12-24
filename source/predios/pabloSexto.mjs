// Conjunto Pablo VI (Teusaquillo): prados, parqueaderos, plaza y árboles entre los bloques, que
// salían como explanada de concreto. Los bloques los dibuja dist/pabloSexto.js y la reja sale de
// cerramientos/pabloSexto.json.
//   node source/predios/pabloSexto.mjs     aplica a las celdas -7..-10 × 17..18
// Idempotente: lo que pone queda en datos/aplicado_pabloSexto.json y al repetir quita sólo eso.
// Fuentes: contornos de OpenStreetMap (ODbL: reja 682119719, supermanzana 1485388451, plaza) y
// clasificación de copas y pavimento mirando Esri World Imagery (source/parques/cobertura.mjs
// pablosexto -10_17,...,-7_18 --estricto). Ninguna imagen entra al juego.
import {construirPredio} from './comun.mjs'
import {Rejilla,leerCelda,leerCobertura} from '../parques/comun.mjs'
// Supermanzana A (azul), D (amarilla), B y C (roja y verde, con la cancha) y segunda etapa.
const A=[[-1833,4460],[-1819.5,4464],[-1813.5,4473.8],[-1801.3,4574.6],[-1801.7,4583.8],[-1809.4,4602.5],[-1821.2,4614.3],[-1840.5,4623.2],[-1858.3,4629.4],[-1873,4630],[-1932.8,4619.9],[-1973.9,4606.6],[-1990,4560],[-1972,4490],[-1950,4426]]
const D=[[-1843.5,4435.3],[-2011.3,4387.4],[-1942.3,4160.2],[-1845.4,4174.4],[-1822.4,4394],[-1830.5,4424.7],[-1835.6,4431.4]]
const BC=[[-1957,4163],[-2112,4142],[-2122,4205],[-2140,4250],[-2140,4310],[-2150,4352],[-2168,4430],[-2168,4589],[-2096,4599],[-2016,4610],[-1975,4490],[-2011,4400]]
const segunda=[[-2146,4245],[-2240,4235],[-2330,4222],[-2420,4205],[-2455,4225],[-2520,4290],[-2570,4345],[-2625,4395],[-2655,4500],[-2648,4524],[-2290,4572],[-2275,4545],[-2262,4480],[-2248,4425],[-2168,4430],[-2150,4352]]
export const plaza=[[-2023.4,4402.5],[-2033.1,4436.7],[-1995.9,4447.4],[-2000.7,4466.6],[-1986.2,4471.1],[-1969.9,4417.8]]
// Parqueaderos y patios duros: lo que la imagen ve pavimentado, a más de 6 m del eje de las
// calles, fuera de edificios y canchas, y de al menos 7 m de ancho.
function parqueaderos(){
 const cob=leerCobertura('pablosexto'),R=new Rejilla(cob.celdas,1),duro=R.nueva()
 for(const p of [A,D,BC,segunda])duro.poligono([p],k=>duro.g[k]=cob.clase[k]===0?1:0)
 const quitar=k=>duro.g[k]=0,m=r=>r.map(([x,z])=>[x/10,z/10])
 for(const id of cob.celdas){
  const d=leerCelda(id)
  for(const v of d[0])duro.banda(m(v[3]),v[0]/100+2.4,quitar)
  for(const e of d[1]){duro.poligono([m(e[3])],quitar);duro.banda(m([...e[3],e[3][0]]),1.6,quitar)}
  for(const [t,r] of d[2])if(t===4)duro.poligono([m(r)],quitar)
 }
 duro.poligono([plaza],quitar)
 duro.cerrar(1).abrir(3)
 return cob.celdas.flatMap(id=>duro.contornos(id,130,1.6).map(m))
}
const pisos=parqueaderos()
if(import.meta.url==='file://'+process.argv[1]){
 console.log('parqueaderos',pisos.length)
 console.log(construirPredio({nombre:'pabloSexto',sitio:'pablosexto',tope:170,prados:[A,D,BC,segunda],
  // La plaza va sin apellido: es el adoquín de ladrillo de las plazas (zona 5).
  pisos:[...pisos.map(p=>['asfalto',p]),['',plaza]]}))
}
