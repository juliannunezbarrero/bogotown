// Qué predios de Catastro son de cada conjunto de Ciudad Tunal, para vestirlos con la fachada de su conjunto (dist/ciudadTunalFachadas.js).
//   node source/parqueTunal/fachadas.mjs && node source/casas/zonas.mjs
// Linderos de OpenStreetMap (conjuntos_osm.json, ODbL). Escribe dist/ciudadTunalConjuntos.js. No cambia las celdas. Es idempotente.
import {readFileSync,writeFileSync} from 'node:fs'
import {aJuego,leerCelda} from '../parques/comun.mjs'
import {celdasCiudadTunal} from '../../dist/ciudadTunal.js'
const {conjuntos}=JSON.parse(readFileSync(new URL('conjuntos_osm.json',import.meta.url),'utf8'))
const dentro=(r,x,z)=>{let s=false;for(let a=0,b=r.length-1;a<r.length;b=a++){const [xa,za]=r[a],[xb,zb]=r[b];if((za>z)!==(zb>z)&&x<(xb-xa)*(z-za)/(zb-za)+xa)s=!s}return s}
const linderos=conjuntos.map(c=>[c.nombre,c.contorno.map(q=>aJuego(...q))]),de=new Map(),celdas=new Set()
for(const id of celdasCiudadTunal)for(const [predio,,,g] of leerCelda(id)[1]){
 const r=g.map(([x,z])=>[x/10,z/10]),m=[0,1].map(k=>r.reduce((s,p)=>s+p[k],0)/r.length),c=linderos.find(([,l])=>dentro(l,...m)||dentro(l,...r[0]));if(!c)continue
 celdas.add(id);(de.get(c[0])??de.set(c[0],[]).get(c[0])).push(predio)
}
// Los números de Catastro vienen casi seguidos: se guarda el primero y luego lo que falta para el siguiente.
const lineas=[...de].sort(([a],[b])=>a<b?-1:1).map(([n,l])=>{l=[...new Set(l)].sort((a,b)=>a-b);return ' '+JSON.stringify(n)+':['+l.map((p,k)=>k?p-l[k-1]:p)+']'})
writeFileSync(new URL('../../dist/ciudadTunalConjuntos.js',import.meta.url),`// Generado por source/parqueTunal/fachadas.mjs con linderos de © colaboradores de OpenStreetMap (ODbL 1.0) y predios de Catastro.
// No editar a mano. Conjunto -> [primer predio, lo que falta para el siguiente, …].
export const celdas='${[...celdas].sort().join(' ')}'.split(' ')
export const conjuntos={
${lineas.join(',\n')}
}
`)
console.log(de.size,'conjuntos',[...de.values()].reduce((s,l)=>s+l.length,0),'predios',celdas.size,'celdas')
