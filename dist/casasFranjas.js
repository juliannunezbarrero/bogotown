// Lo escribe source/casas/zonas.mjs con lo que dicen las recetas (casasBarrios.js y casasComercio.js). Los postes de toda la ciudad
// (arborizacion.js) sólo necesitan esto de ellas: así las recetas no abren con el juego.
import {celdasCasas} from './casasIndice.js'
const {floor,sin}=Math
export const ruido=(a,b)=>{const h=sin(a*12.9898+b*78.233)*43758.5453;return h-floor(h)}
const recetaEn=(x,z)=>celdasCasas.get(floor((x+128)/256)+'_'+floor((z+243)/256))?.[1]
// [parte de las cuadras que las llevan, juegos de colores, recetas]
const franjas=new Map()
for(const [parte,juegos,recetas] of [
 [0.5,[['#c2a24a','#4c7358','#cfccc2'],['#a24a46','#cfccc2','#4c7358'],['#a24a46','#c9b058'],['#c79f48','#45454a'],['#57769f','#cfccc2']],'bosa bosaCalle bosaConjuntos bosaConjuntosCalle'],
 [0.08,[['#c2a24a','#4c7358','#cfccc2'],['#a24a46','#cfccc2','#4c7358'],['#a24a46','#c9b058'],['#c79f48','#45454a'],['#57769f','#cfccc2']],'conjuntosPopular conjuntosPopularColina paPopular planaSuba'],
 [0.3,[['#8f4a48','#7f8790'],['#a24a46','#cfccc2'],['#c9b058','#45454a'],['#4c7358','#cfccc2']],'ladera laderaSur'],
 [0.55,[['#8f4a48','#7f8790'],['#a24a46','#cfccc2'],['#c9b058','#45454a'],['#4c7358','#cfccc2']],'laderaColor'],
 [1,[['#3f74a8','#dcd8cc']],'laderaMariposa'],
 [0.4,[['#a24a46','#cfccc2'],['#a24a46','#d8d4c8','#45454a'],['#c9b058','#45454a']],'laderaNorte laderaNorteColina sfPardo'],
 [0.12,[['#8f4a48','#7f8790'],['#a24a46','#cfccc2'],['#c9b058','#45454a'],['#4c7358','#cfccc2']],'laderaPerseverancia'],
 [0.2,[['#a24a46','#cfccc2'],['#a24a46','#cfccc2','#4c7358'],['#c2a24a','#45454a']],'mt_taller nrTaller obTaller paTaller paTallerCalle'],
 [0.12,[['#a24a46','#cfccc2'],['#a24a46','#cfccc2','#4c7358'],['#c2a24a','#45454a']],'obAntejardin obFontibon obGranada obKennedy paKennedy paKennedyCalle sbTabora'],
 [0.7,[['#a24a46','#cfccc2'],['#a24a46','#cfccc2'],['#a24a46','#cfccc2','#4c7358']],'obFerias sbFerias'],
 [0.06,[['#a24a46','#cfccc2'],['#a24a46','#cfccc2','#4c7358'],['#c2a24a','#45454a']],'obVillaRio'],
 [0.24,[['#a24a46','#4c7358'],['#c2a24a','#45454a'],['#a24a46','#cfccc2','#4c7358']],'patioConjuntos planaMercado planaPatio'],
 [0.12,[['#c2a24a','#4c7358','#cfccc2'],['#a24a46','#cfccc2','#4c7358'],['#a24a46','#c9b058'],['#c79f48','#45454a'],['#57769f','#cfccc2']],'planaCoruna'],
 [0.45,[['#a24a46','#cfccc2','#4c7358'],['#a24a46','#cfccc2'],['#c2a24a','#45454a']],'planaEngativa'],
 [0.3,[['#c2a24a','#4c7358','#cfccc2'],['#a24a46','#cfccc2','#4c7358'],['#a24a46','#c9b058'],['#c79f48','#45454a'],['#57769f','#cfccc2']],'planaLibrada'],
 [0.6,[['#a24a46','#cfccc2'],['#a24a46','#cfccc2'],['#a24a46','#cfccc2','#4c7358']],'planaTunjuelito'],
 [0.26,[['#c2a24a','#4c7358','#cfccc2'],['#a24a46','#cfccc2','#4c7358'],['#a24a46','#c9b058'],['#c79f48','#45454a'],['#57769f','#cfccc2']],'porvenir porvenirCalle porvenirConjuntos porvenirConjuntosCalle'],
 [0.14,[['#a24a46','#cfccc2'],['#a24a46','#cfccc2','#4c7358'],['#c2a24a','#45454a']],'sbDoce']
])for(const k of recetas.split(' '))franjas.set(k,{parte,juegos})
// Franjas de sardinel y de poste: las pinta la cuadra entera, con el mismo juego de colores.
export function franjasEn(x,z){
 const f=franjas.get(recetaEn(x,z));if(!f)return null
 const i=floor(x/62),j=floor(z/62)
 return ruido(i+.13,j+.57)<f.parte?f.juegos[floor(ruido(j+.91,i+.29)*f.juegos.length)]:null
}
// Barrios donde del poste salen las acometidas en abanico hasta las casas.
const acometidas=new Set('an_alto an_centro an_cruces an_ingles an_santos an_soledad an_talleres bosa bosaCalle bosaConjuntos bosaConjuntosCalle cm_ingles cm_soledad cm_talleres conjuntos conjuntosBavaria conjuntosCalle conjuntosColina conjuntosColsubsidio conjuntosPopular conjuntosPopularColina ladera laderaColor laderaMariposa laderaNorte laderaNorteColina laderaPerseverancia laderaSur mt_industria mt_soledad mt_taller norteIndustria norteJardin norteJardinCalle nortePrado nortePradoCalle nortePradoColina nrSantos nrTaller obAntejardin obFerias obFontibon obGranada obKennedy obTaller obVillaRio paConjuntos paIndustria paIndustriaCalle paKennedy paKennedyCalle paPopular paTaller paTallerCalle patioConjuntos planaCoruna planaEngativa planaLibrada planaMercado planaPatio planaSuba planaTunjuelito porvenir porvenirCalle porvenirConjuntos porvenirConjuntosCalle sbDoce sbFerias sbTabora sfBosque sfMacarena sfMerced sfPardo sfPerseverancia'.split(' '))
export const conAcometidas=(x,z)=>acometidas.has(recetaEn(x,z))
