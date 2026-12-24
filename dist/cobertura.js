import {sectorUrbano} from './urbana.js'
import {sectoresNorte} from './extensionNorte.js'

// Las celdas miden 256 m y su origen está en (0, -115).
export function enMapa(x,z){
 const i=Math.round(x/256),j=Math.round((z+115)/256)
 return Math.abs(i)<=11&&Math.abs(j)<=11||sectoresNorte.has(i+'_'+j)||sectorUrbano(i,j)
}
export function interiorMapa(x,z,r=3){
 return enMapa(x-r,z-r)&&enMapa(x+r,z-r)&&enMapa(x-r,z+r)&&enMapa(x+r,z+r)
}
