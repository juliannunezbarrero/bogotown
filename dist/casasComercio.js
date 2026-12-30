// La receta completa de cada celda: la de su barrio (casasBarrios.js) más las calles comerciales y los conjuntos que pasan por ella.
// Cada zona llega con la primera celda suya que se prepara. Importadas todas desde casasBarrios.js, que abre con el juego, eran 67
// archivos y 410 KB comprimidos más antes de poder jugar, aunque la partida empezara al otro lado de la ciudad.
//
// Qué celdas toca cada módulo está en casasZonas.js, que escribe source/casas/zonas.mjs: hay que correrlo si se mueve una calle.
import {barrios} from './casasBarrios.js'
import {celdasCasas} from './casasIndice.js'
import {zonas} from './casasZonas.js'
// Recetas que no salen de casasBarrios.js: su módulo las trae hechas.
const PROPIAS=[
 [/^(porvenir|bosa|patio)(Conjuntos|Calle)/,'bosaOccidenteRecetas',()=>import('./bosaOccidenteRecetas.js')],
 [/^sb/,'casasSimonBolivar',()=>import('./casasSimonBolivar.js')],
 [/^sf/,'casasSantafe',()=>import('./casasSantafe.js')],
 [/^pa/,'puenteArandaRecetas',()=>import('./puenteArandaRecetas.js')],
 [/^nr/,'narinoComercio',()=>import('./narinoComercio.js')],
 [/(Colina|Cedritos|Calle)$/,'colinaRecetas',()=>import('./colinaRecetas.js')]
]
// Las de Los Mártires, Galerías y el Siete de Agosto parten de la de su barrio.
const PARTEN={cm_talleres:'an_talleres',cm_soledad:'an_soledad',cm_ingles:'an_ingles',mt_taller:'obTaller',mt_industria:'norteIndustria',mt_soledad:'an_soledad'}
// [recetas a las que se suma ('' es a todas), módulo, cómo llega, cómo envuelve la receta]. El orden importa: cada uno envuelve lo que
// dejó el anterior. Fuera de sus calles ninguno cambia nada: por eso basta con traerlo a sus celdas.
const PASOS=[
 // Centro de Bosa y Piamonte.
 ['bosa','bosaComercio',()=>import('./bosaComercio.js'),(m,B)=>({...B,vestir:m.vestirComercio,frente:m.frenteComercio,andenFijo:m.andenComercio})],
 // Santa Fe y Teusaquillo.
 ['an_centro an_ingles an_soledad an_alto','casasSantafe',()=>import('./casasSantafe.js'),(m,B)=>m.conCalles(B)],
 // La Estancia, Perdomo, Olarte, Bosa La Estación y Santa Viviana.
 ['bosa laderaSur ladera','bosaOrienteComercio',()=>import('./bosaOrienteComercio.js'),(m,B)=>m.comercial(B)],
 // Tunjuelito.
 ['planaTunjuelito','tunjuelitoComercio',()=>import('./tunjuelitoComercio.js'),(m,B)=>m.conComercio(B)],
 // Venecia, Isla del Sol, Candelaria La Nueva y Jerusalén. Después, las casas de Sierra Morena, Jerusalén y Potosí.
 ['obKennedy planaTunjuelito planaCoruna laderaSur ladera','tunjuelitoOccidenteComercio',()=>import('./tunjuelitoOccidenteComercio.js'),(m,B)=>m.conComercio(B)],
 ['laderaSur ladera','tunjuelitoOccidenteLadera',()=>import('./tunjuelitoOccidenteLadera.js'),(m,B)=>m.conLadera(B)],
 // Patio Bonito, Corabastos y Castilla.
 ['planaPatio planaMercado obKennedy','kennedyOccidenteComercio',()=>import('./kennedyOccidenteComercio.js'),(m,B)=>m.conComercio(B)],
 // Verbenal, San Antonio, Toberín, Villa del Prado y Servitá.
 ['conjuntos conjuntosPopular laderaNorte','norteComercio',()=>import('./norteComercio.js'),(m,B)=>m.comercial(B)],
 // Alrededor del Portal de la 80, y luego Quirigua, Villas de Granada, Garcés Navas, Santa Helenita y Boyacá Real.
 ['obGranada','portal80Comercio',()=>import('./portal80Comercio.js'),(m,B)=>m.conComercio(B)],
 ['obAntejardin obGranada','calle80Comercio',()=>import('./calle80Comercio.js'),(m,B)=>m.conComercio(B)],
 // Suba: el occidente, el oriente y sus casas de conjunto.
 ['planaSuba obAntejardin conjuntos','subaCalles',()=>import('./subaCalles.js'),(m,B)=>m.conComercio(B)],
 ['laderaNorte conjuntos conjuntosPopular','subaOrienteComercio',()=>import('./subaOrienteComercio.js'),(m,B)=>m.conComercio(B)],
 ['laderaNorte conjuntos conjuntosPopular conjuntosBavaria mediaAlta','subaOrienteVivienda',()=>import('./subaOrienteVivienda.js'),(m,B)=>m.conVivienda(B)],
 // San Cristóbal.
 ['laderaSur ladera obTaller planaTunjuelito','sanCristobalComercio',()=>import('./sanCristobalComercio.js'),(m,B)=>m.conComercio(B)],
 // Cedritos.
 ['mediaAlta conjuntos','cedritosComercio',()=>import('./cedritosComercio.js'),(m,B)=>m.conCedritos(B)],
 // El Siete de Agosto, Galerías y San Luis.
 ['cm_talleres cm_soledad cm_ingles','campinComercio',()=>import('./campinComercio.js'),(m,B)=>m.comercial(B)],
 // Las Cruces, Belén, Egipto y Lourdes.
 ['an_cruces laderaPerseverancia laderaColor','candelariaBarrio',()=>import('./candelariaBarrio.js'),(m,B)=>m.conBarrio(B)],
 // Fontibón y Modelia: en sus celdas lo que sigue hasta Ciudad Bolívar no se suma.
 ['','fontibonCalles',()=>import('./fontibonCalles.js'),(m,B)=>m.conFontibon(B),true],
 // Carvajal, La Alquería, Boitá, Villa del Río y la Primera de Mayo.
 ['obKennedy','kennedyOrienteComercio',()=>import('./kennedyOrienteComercio.js'),(m,B)=>m.conComercio(B)],
 // Los Mártires.
 ['mt_taller mt_industria mt_soledad','martiresComercio',()=>import('./martiresComercio.js'),(m,B)=>m.comercial(B)],
 // Engativá occidental, Unir, Santa Cecilia y Lisboa.
 ['planaEngativa planaSuba obGranada conjuntosPopular','engativaComercio',()=>import('./engativaComercio.js'),(m,B)=>m.comercial(B)],
 // Santa Librada, Yomasa, El Virrey y Alfonso López.
 ['ladera laderaSur planaLibrada','usmeSurComercio',()=>import('./usmeSurComercio.js'),(m,B)=>m.conComercio(B)],
 // El Palenque, la 78B, la plaza de Kennedy, Nuevo Timiza y la Primero de Mayo.
 ['obKennedy bosa','kennedyCalles',()=>import('./kennedyCalles.js'),(m,B)=>m.conCalles(B)]
].map(([r,...p])=>[r&&new Set(r.split(' ')),...p])
// Los que miran la celda misma, sea cual sea su receta: Ciudad Bolívar, Rafael Uribe Uribe y los conjuntos de Ciudad Tunal.
const POR_CELDA=[
 ['bolivarComercio',()=>import('./bolivarComercio.js'),(m,c,B)=>m.recetaBolivar(c,B)],
 ['rafaelUribeCasas',()=>import('./rafaelUribeCasas.js'),(m,c,B)=>m.recetaUribe(c,B)],
 ['ciudadTunalFachadas',()=>import('./ciudadTunalFachadas.js'),(m,c,B)=>m.recetaTunal(c,B)]
]
const de=Object.fromEntries(Object.entries(zonas).map(([m,c])=>[m,new Set(c.split(' '))]))
/** Qué módulos lleva una celda: el que trae su receta, los que la envuelven y los que miran la celda. */
export function pasosDe(celda,receta=celdasCasas.get(celda)?.[1]){
 const base=PARTEN[receta]??receta,propia=base in barrios?null:PROPIAS.find(([r])=>r.test(receta))??null,envuelven=[]
 for(const p of propia?[]:PASOS){if((!p[0]||p[0].has(base)||p[0].has(receta))&&de[p[1]]?.has(celda)){envuelven.push(p);if(p[4])break}}
 return {base,propia,envuelven,porCelda:POR_CELDA.filter(([m])=>de[m]?.has(celda))}
}
const traidos=new Map(),hechas=new Map(),completas=new Map()
const traer=(nombre,cargar)=>{if(!traidos.has(nombre))traidos.set(nombre,cargar().catch(e=>{traidos.delete(nombre);throw e}));return traidos.get(nombre)}
// Sin una calle comercial el barrio se dibuja con sus casas de siempre: mejor eso que dejar la cuadra sin casas.
const conSuerte=(nombre,cargar)=>traer(nombre,cargar).catch(e=>{console.warn('Comercio '+nombre,e)})
export async function prepararReceta(celda){
 const receta=celdasCasas.get(celda)?.[1];if(!receta||completas.has(celda))return
 // Una partida abierta desde antes de publicar estas láminas no las tiene en su índice: sigue con las casas de siempre.
 if(!celdasCasas.has('lamina-vitrinas')){completas.set(celda,barrios[receta]);return}
 const {base,propia,envuelven,porCelda}=pasosDe(celda,receta)
 const [suya,capas,ultimas]=await Promise.all([propia&&traer(propia[1],propia[2]),Promise.all(envuelven.map(p=>conSuerte(p[1],p[2]))),Promise.all(porCelda.map(p=>conSuerte(p[0],p[1])))])
 // Las celdas que llevan lo mismo comparten receta.
 const clave=receta+envuelven.map((p,i)=>capas[i]?' '+p[1]:'').join('')
 if(!hechas.has(clave))hechas.set(clave,envuelven.reduce((B,p,i)=>capas[i]?p[3](capas[i],B):B,suya?suya.recetas[receta]:barrios[base]))
 completas.set(celda,porCelda.reduce((B,p,i)=>ultimas[i]?p[2](ultimas[i],celda,B):B,hechas.get(clave)))
}
/** La receta de una celda ya preparada. */
export const barrioDe=celda=>completas.get(celda)
