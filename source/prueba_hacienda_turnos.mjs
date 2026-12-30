import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {hacienda,materialesUsaquen} from '../dist/hacienda.js'

const sectores=['4_-10','4_-11','5_-10','5_-11']
const predios=new Map()
for(const sector of sectores){
 const datos=JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/'+sector+'.bin',import.meta.url))))
 for(const [id,pisos,,ring,frentes] of datos[1]){
  predios.set(id,[id,pisos,ring.map(([x,z])=>[x/10,z/10]),frentes])
 }
}
const letreros=new WeakMap()
globalThis.document={createElement(){
 const canvas={}
 const avisos=[]
 letreros.set(canvas,avisos)
 // El letrero va en trazos (letrasTrazo.js): se anota cada llamada al lienzo.
 canvas.getContext=()=>new Proxy({},{get:(o,k)=>k in o?o[k]:(...a)=>{avisos.push([k,o.fillStyle,o.strokeStyle,o.lineWidth,...a])}})
 return canvas
}}
// El último decimal de sin y cos cambia entre Mac y Linux: se comparan centésimas de milímetro. El corrimiento evita
// que una medida exacta quede justo en el borde del redondeo.
const redondo=(_,v)=>typeof v==='number'?Math.floor(v*1e5+.37)+0:v
const huella=hash=>({face(...cara){hash.update(JSON.stringify(cara,redondo)+'\n')}})
const hash=createHash('sha256')
const mats={}
function verificarMateriales(materiales){
 for(const material of Object.values(materiales)){
  hash.update(JSON.stringify([material.color.getHex(),material.specular.getHex(),material.shininess,material.alphaTest]))
  if(material.map?.isDataTexture)hash.update(material.map.image.data)
  if(material.map?.isCanvasTexture)hash.update(JSON.stringify(letreros.get(material.map.image),redondo))
 }
}
const construir=(m,b,[id,pisos,ring,frentes],nivel,diferir=false)=>hacienda(T,m,b,id,pisos,ring,nivel,frentes,diferir)
const centro=predios.get(676571458)
const casavieja=predios.get(1854596423)
assert.ok(centro&&casavieja)

let total=0
for(let nivel=0;nivel<3;nivel++)for(const predio of predios.values()){
 if(construir(mats,huella(hash),predio,nivel))total++
}
assert.equal(total,63)
verificarMateriales(mats)
assert.equal(hash.digest('hex'),'229fc1b86ab8bfeef42391af60fbd0e65958358e1cae34af62829d43e0d40359')

const compartidos={}
const noop={face(){}}
const a=construir(compartidos,noop,centro,2,true)
const b=construir(compartidos,noop,casavieja,2,true)
assert.equal(a.next().done,false)
assert.equal(b.next().done,false)
assert.equal(compartidos.adoquinUsaquen,undefined)
assert.equal(a.return().done,true)
materialesUsaquen(T,compartidos)
assert.equal(compartidos.letrerosUsaquen.map.isCanvasTexture,true)
const material=compartidos.adoquinUsaquen
for(const _ of b){}
assert.equal(compartidos.adoquinUsaquen,material)

for(let nivel=0;nivel<3;nivel++)for(const predio of [centro,casavieja]){
 const sincronico=createHash('sha256'),diferido=createHash('sha256')
 assert.equal(construir(mats,huella(sincronico),predio,nivel),true)
 let caras=0,mayor=0,turnos=0
 const destino=huella(diferido)
 const pasos=construir(compartidos,{face(...args){caras++;destino.face(...args)}},predio,nivel,true)
 for(;;){
  caras=0
  const {done}=pasos.next()
  mayor=Math.max(mayor,caras)
  if(done)break
  turnos++
 }
 assert.equal(diferido.digest('hex'),sincronico.digest('hex'))
 if(nivel===2)assert.ok(turnos>2&&mayor<=420,JSON.stringify({predio:predio[0],mayor,turnos}))
}
assert.equal(hacienda(T,mats,noop,0,2,[],2,[],true),false)
console.log('Usaquén',total,'combinaciones de predio y nivel con sus materiales y geometría originales')
