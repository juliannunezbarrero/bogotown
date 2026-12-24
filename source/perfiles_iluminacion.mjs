// Usa el mismo selector de color de los edificios del juego, sin iniciar WebGL.
import {registerHooks} from 'node:module'
import {readFileSync} from 'node:fs'
const dist=new URL('../dist/',import.meta.url)
registerHooks({load(url,options,next){
 if(url===new URL('render.js',dist).href)return {format:'module',shortCircuit:true,source:`
  export * as T from './three.module.min.js'
  export const mats={}
  export function addMat(){}
 `}
 return next(url,options)
}})
const {aspectoEdificio}=await import(new URL('edificios.js',dist))
const {aspectoTorre}=await import(new URL('torres.js',dist))
const leer=n=>readFileSync(new URL(n,dist),'utf8')
const alturas=JSON.parse(leer('edificios.js').match(/const alturas=(\[[^\]]+\])/)[1])
const barrio=leer('barrio.js')
const tipos=Function('return '+barrio.match(/^const types=(\{[^}]+\})/m)[1])()
const colores=Function('return '+barrio.match(/\?\x27clay\x27:\x27brick\x27,c=(\[[^\]]+\])/)[1])()
const {Color}=await import(new URL('three.module.min.js',dist))
const {predios,nucleo}=JSON.parse(readFileSync(0,'utf8'))
const result=predios.map(([id,pisos,uso])=>{
 const {color,uso:tipo,ladrillo}=aspectoEdificio(id,uso,pisos)
 let altura=alturas[tipo]*pisos+.43
 if(pisos>=16||id===704565217){
  const modelo=aspectoTorre(id,tipo).tipo
  altura=(modelo===4?3.43:modelo<4?3.62:3.09)*pisos+.35
 }
 // Promedio difuso de muro con vanos y juntas.
 const opaco=ladrillo?.76:tipo===2?.61:.78
 return [altura,...color.toArray().map(c=>c*opaco)]
})
const core=nucleo.map(([id,,pisos])=>{
 const tipo=tipos[id]??((id*473+Math.floor(id/21))%7)
 const altura=pisos*(tipo===2||tipo===4?3.25:3.01)+.9
 const color=new Color(colores[tipo]).toArray()
 const acabado=[.42,.57,.74,.54,.59,.66,.47][tipo]
 return [altura,...color.map(c=>c*acabado)]
})
process.stdout.write(JSON.stringify([result,core]))
