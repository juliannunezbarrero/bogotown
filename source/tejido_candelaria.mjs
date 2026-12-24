// Regenera la tabla de predios de dist/candelariaTejido.js.
// node source/tejido_candelaria.mjs
// Toma los predios elegibles (regla `elegible` del módulo) de las celdas del
// núcleo y descarta los que ya tienen módulo propio (candelaria.js, oro.js).
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {elegible,celdasTejido} from '../dist/candelariaTejido.js'
import {sustituye as candelaria} from '../dist/candelaria.js'
import {sustituye as oro} from '../dist/oro.js'
import {sustituye as chorro} from '../dist/chorro.js'
import {sustituye as hitos} from '../dist/centroHitos.js'
import {sustituye as andes} from '../dist/uniandes.js'
// Predios con módulo propio de otro frente: no son del tejido.
const ajeno=(id,sector)=>candelaria(id,sector)||oro(id,sector)||chorro(id,sector)||hitos(id,sector)||andes(id,sector)

const dist=new URL('../dist/',import.meta.url)
export function leerCelda(sector){
 for(const carpeta of ['urbana','norte']){
  try{
   const d=JSON.parse(gunzipSync(readFileSync(new URL('ciudad/'+carpeta+'/'+sector+'.bin',dist))))
   for(const p of d[1])p[3]=p[3].map(([a,b])=>[a/10,b/10])
   return d
  }catch(error){if(error.code!=='ENOENT')throw error}
 }
 return null
}
import {fileURLToPath} from 'node:url'
if(process.argv[1]===fileURLToPath(import.meta.url))generar()
function generar(){
const tabla={},resumen={}
for(const sector of celdasTejido){
 const d=leerCelda(sector)
 if(!d)continue
 const ids=d[1].filter(p=>!ajeno(p[0],sector)&&elegible(p)).map(p=>p[0]).sort((a,b)=>a-b)
 tabla[sector]=ids.map(id=>id.toString(36)).join(' ')
 resumen[sector]=ids.length+'/'+d[1].length
}
const archivo=new URL('candelariaTejido.js',dist)
const texto=readFileSync(archivo,'utf8')
const inicio='// Inicio de predios generados por source/tejido_candelaria.mjs\n',fin='// Fin de predios generados'
const a=texto.indexOf(inicio)+inicio.length,b=texto.indexOf(fin)
const cuerpo='const tabla={\n'+Object.entries(tabla).map(([s,t])=>` '${s}':'${t}'`).join(',\n')+'\n}\n'
writeFileSync(archivo,texto.slice(0,a)+cuerpo+texto.slice(b))
console.log(JSON.stringify(resumen),Object.values(tabla).reduce((s,t)=>s+(t?t.split(' ').length:0),0))
}
