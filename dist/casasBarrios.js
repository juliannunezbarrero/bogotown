// Recetas por barrio para casasPopulares.js: qué acabados, colores, techos y pisos se ven en la calle
// real de cada zona. Para sumar un barrio: copiar una receta, ajustar sus pesos mirando la calle y
// anotar sus celdas en source/casas/celdas.json. Cada familia de casas vive en su archivo. Las listas [valor, peso] se sortean con una semilla
// estable por predio o por calle; las pieles salen de casasPieles.js y las piezas de casasPiezas.js.
import {celdasCasas} from './casasIndice.js'
import {popular,porvenir} from './casasBase.js'
import {recetas as plana} from './casasPlana.js'
import {recetas as ladera} from './casasLadera.js'
import {recetas as obrero} from './casasObrero.js'
import {recetas as media} from './casasMedia.js'
import {recetas as antiguas} from './casasAntiguas.js'
import {recetas as conjuntos} from './casasConjuntos.js'
import {recetas as norte} from './casasNorte.js'
export const barrios={bosa:popular,porvenir,...plana,...ladera,...obrero,...media,...antiguas,...conjuntos,...norte}
export const barrioDe=celda=>barrios[celdasCasas.get(celda)?.[1]]
const {floor,sin}=Math
export const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
export const azarDeTexto=t=>{let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return((h^h>>>13)>>>0)/4294967296}
export function sortear(v,l){let s=0;for(const [,p] of l)s+=p;s*=v;for(const [e,p] of l)if((s-=p)<0)return e;return l[0][0]}
const ruido=(a,b)=>{const h=sin(a*12.9898+b*78.233)*43758.5453;return h-floor(h)}
// Piso de la calle: el mismo para toda la calle aunque cruce varias celdas.
export const calzadaDe=(b,nombre,clase)=>clase>1||!b.calzadas?null:b.fijas?.[nombre]??sortear(azarDeTexto('piso '+nombre),b.calzadas[clase?'principal':'local'])
// Cada vecino hizo su pedazo de andén: cambia cada 5 o 6 m.
export function andenDe(b,x,z,u,v){
 const D=b.tramoAnden,t=floor((x*u+z*v)/(D??5.4)),w=floor((x*v-z*u)/(D??7))
 return [b.andenFijo?.(x,z)??sortear(ruido(t+.37,w+.71),b.andenes),.84+.2*ruido(w+3.3,t+.19)]
}
// Franjas de sardinel y de poste: las pinta la cuadra entera, con el mismo juego de colores.
export function franjasEn(x,z){
 const b=barrioDe(celdaDe(x,z));if(!b?.franjas)return null
 const i=floor(x/62),j=floor(z/62)
 return ruido(i+.13,j+.57)<b.franjas.parte?b.franjas.juegos[floor(ruido(j+.91,i+.29)*b.franjas.juegos.length)]:null
}
