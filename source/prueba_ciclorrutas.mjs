import * as moduloCanchas from '../dist/canchas.js'
import * as moduloDesniveles from '../dist/desniveles.js'
globalThis.moduloCanchas=moduloCanchas
globalThis.moduloDesniveles=moduloDesniveles
globalThis.moduloCruces=await import('../dist/crucesZonas.js')
globalThis.moduloCorredores=await import('../dist/corredores.js');globalThis.moduloCauces=await import('../dist/cauces.js')
import {numeroCarriles} from '../dist/demarcacion.js'
import {ejesAnden,acabadoAnden,sendaCaracas} from '../dist/corredores.js'
import {ejeMetro} from '../dist/metroDatos.js'
// node source/prueba_ciclorrutas.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {ajustarSenderosCruces} from '../dist/crucesEspeciales.js'
import {senderosCruces} from '../dist/crucesEspecialesDatos.js'

const dist=new URL('../dist/',import.meta.url)
const ciudad=readFileSync(new URL('ciudad.js',dist),'utf8')
const desde=ciudad.indexOf('const enCentro='),hasta=ciudad.indexOf('function cruces(',desde)
assert.ok(desde>=0&&hasta>desde)
const actual=ciudad.slice(desde,hasta)
// Misma generación y datos. Sólo revertir el material de la ciclorruta.
const anterior=actual.replaceAll("'old',concretoCiclo","'pavers',0xaeb2a4")
 .replace("'road',asfaltoCiclo","'road',0xc08474").replace("||m==='old'",'')
const compilar=fuente=>Function('coberturaSuelo','numeroCarriles','ejesAnden','acabadoAnden','sendaCaracas','ejeMetro','T','altura','mats','redAgua','vadoParqueo93',
 'const {canchaDe,deFutbol,pintarCanchas,pisoCancha}=globalThis.moduloCanchas;const {excavado}=globalThis.moduloDesniveles;const {cauces,quebradas,fajaDePasto,senderoARas}=globalThis.moduloCruces,{bordeSeco}=globalThis.moduloCauces,{rematesPeatonales,anotarRemates,enfrentados}=globalThis.moduloCorredores;const sectorRural=()=>false\nconst {abs,hypot,ceil,min,max,floor}=Math;\n'+fuente+'\nreturn fasesSuelo')(()=>null,numeroCarriles,ejesAnden,acabadoAnden,sendaCaracas,ejeMetro,T,()=>0,{}, {},()=>false)
const suelo=[compilar(anterior),compilar(actual)]
const pavimentoViejo=new Set([0xc08474,0xaeb2a4]),pavimentoGris=new Set([0xc4c8cf,0xa2b0ce])
const material=c=>c===0xc4c8cf?'road':'old'

function comparar(i,j,red,zonas,bordes,nivel,obra){
 const [previas,nuevas]=suelo.map((dibujar,k)=>{
  const caras=[],marcas=[]
  const b={face(m,pts,c,uv){
   if((k?pavimentoGris:pavimentoViejo).has(c)){
    if(k)assert.equal(m,material(c))
    caras.push([pts,uv.slice()])
   }
   if(m==='paint')marcas.push([pts,c,uv?.slice()])
  }}
  const datos=[red,[],zonas,[],bordes,[],[],[]]
  for(const _ of dibujar(b,i,j,datos,nivel,obra)){}
  return {caras,marcas}
 })
 assert.ok(nuevas.caras.length)
 assert.deepEqual(nuevas,previas,'Cambian los materiales, se preservan las caras, las UV y la pintura')
 return nuevas
}

const carretera=[[345,1,'Prueba',[[154,-34],[154,34]],0]],ciclos=[[7,[[122,0],[196,0]]]]
const bordes=[[[149.5,-24],[149.5,24]],[[158.5,24],[158.5,-24]]]
const resultado=comparar(0,0,carretera,ciclos,bordes,2)
assert.ok(resultado.caras.some(([p])=>p.some(v=>v[1]>.185)),'Cruce con calzada proyectada')
assert.ok(resultado.marcas.some(([,c])=>c===0xdabb71),'Eje de ciclorruta')
assert.ok(resultado.marcas.some(([,c])=>c===0xd9d6c6),'Pictogramas y flechas')
assert.ok(resultado.marcas.some(([,c])=>c===0xc9c5b5),'Bordes de cruce')
for(const nivel of [0,1])comparar(0,0,carretera,ciclos,bordes,nivel)

const recortes=[]
comparar(0,0,[],ciclos,[],2,{recortarCruce94(puntos){
 if(puntos.some(([x,y,z])=>x>=122&&x<=196&&y===.161&&Math.abs(z)<1.2))recortes.push(puntos)
 return null
}})
assert.ok(recortes.length>0,'El acabado de concreto sigue pasando por el recorte local de la 94')

let bajoTableros=0
for(const [id,[,altas]] of Object.entries(senderosCruces)){
 if(!altas.length)continue
 const datos=JSON.parse(gunzipSync(readFileSync(new URL(`ciudad/${id}.bin`,dist))))
 const rutas=ajustarSenderosCruces(datos[2],id).slice(-altas.length)
 assert.deepEqual(rutas,altas)
 const [i,j]=id.split('_').map(Number)
 for(const [tipo,eje] of rutas){
  comparar(i,j,[],[[tipo,eje.map(([x,z])=>[x/10,z/10])]],[],2)
  bajoTableros++
 }
}
assert.equal(bajoTableros,13)
console.log(`Ciclorrutas grises en tres niveles, cruce y recorte de rampa, marcas conservadas y ${bajoTableros} tramos bajo tablero.`)
