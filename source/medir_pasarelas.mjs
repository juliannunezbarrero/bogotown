// node source/medir_pasarelas.mjs a05bafb
// Mantener los datos actuales en ambas pruebas, incluso al añadir puentes.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import * as T from '../dist/three.module.min.js'
import {nivelPasarela} from '../dist/perfilPasarela.js'
import {pasarelas} from '../dist/pasarelas.js'
import {accesoPasarela,cotaPasarela,datosPasarelas} from '../dist/pasarelasDatos.js'

const fuenteAnterior=execFileSync('git',['show',(process.argv[2]||'HEAD')+':dist/pasarelas.js'],{cwd:new URL('../',import.meta.url),encoding:'utf8'})
// Usar el mismo gris de la ciclorruta al cotejar todos los atributos.
// Cualquier diferencia en los otros colores conserva la prueba de firma.
const bici=/(\bbici:\s*(?:new T.Color\()?)0x([\da-f]+)/i
const gris=readFileSync(new URL('../dist/pasarelas.js',import.meta.url),'utf8').match(bici)?.[2]
assert.ok(gris&&bici.test(fuenteAnterior),'Falta el color del tablero ciclista')
const fuente=fuenteAnterior.replace(bici,(_,inicio)=>`${inicio}0x${gris}`)
const anterior=Function('nivelPasarela','accesoPasarela','cotaPasarela','datosPasarelas',fuente.replace(/^import .*$/gm,'').replace('export function','function')+';return pasarelas')(nivelPasarela,accesoPasarela,cotaPasarela,datosPasarelas)
const suelo=(x,z)=>.01*x-.004*z
const rutas=datosPasarelas.map(d=>d[3][0][2][0])
const tiempos=[[],[]]
function probar(fn,i,r){
 const scene=new T.Scene(),grupo=fn(T,scene,suelo),hash=createHash('sha256')
 const procesadas=new Set()
 for(const [x,z] of rutas){
  for(const delta of [0,24,156]){
   let pendientes
   do{
    const t=performance.now()
    pendientes=grupo.actualizar(x+delta,z)
    if(r>0)tiempos[i].push(performance.now()-t)
   }while(pendientes)
   if(r===0)for(const o of scene.children){
    if(procesadas.has(o))continue
    procesadas.add(o)
    hash.update(o.name)
    const g=o.geometry
    hash.update(JSON.stringify(g.boundingSphere))
    for(const a of [g.index,...Object.values(g.attributes)])hash.update(a.array)
   }
  }
 }
 return hash.digest('hex')
}
for(let r=0;r<4;r++){
 const firmas=[]
 for(const i of r%2?[1,0]:[0,1])firmas[i]=probar([anterior,pasarelas][i],i,r)
 assert.equal(firmas[0],firmas[1])
}
for(const t of tiempos){
 t.sort((a,b)=>a-b)
 console.log({cambios:t.length,p95:t[Math.floor(t.length*.95)],p99:t[Math.floor(t.length*.99)],max:t.at(-1)})
}
