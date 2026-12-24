// node source/prueba_fachadasGenericas.mjs
// Sólo los edificios genéricos del catastro llevan la marca de la fachada
// nueva. Lo que tiene ficha, medida o modelo conserva color y UV, y
// ?fachadas=antes devuelve el dibujo anterior de todos.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {pielTorre,torre,torreGenerica,aspectoTorre,azoteaTorre} from '../dist/torres.js'
import {perfilNorte,vestirNorte} from '../dist/fachadasNorte.js'
import {perfilCorredor,relieveFrente} from '../dist/corredores.js'
import {fichaAuto,frenteAuto} from '../dist/frentesAuto.js'
const leer=r=>readFileSync(new URL('../dist/'+r,import.meta.url))
const fuente=String(leer('edificios.js'))
const modulo=nuevas=>Function('brillo','T','mats','terreno','pielTorre','torre','torreGenerica','aspectoTorre','azoteaTorre','fachadasNuevas','patinaActiva','noroccidente','idEstacion','perfilNorte','vestirNorte','perfilCorredor','relieveFrente','fichaAuto','frenteAuto',
 fuente.slice(fuente.indexOf('const coberturaGLSL=')).replace(/^export /gm,'')+';return {edificios,aspectoEdificio,fachada}')(
 {activo:true},T,{urbano:{}},()=>0,pielTorre,torre,torreGenerica,aspectoTorre,azoteaTorre,nuevas,true,null,0,perfilNorte,vestirNorte,perfilCorredor,relieveFrente,fichaAuto,frenteAuto)
const nuevo=modulo(true),antes=modulo(false)
const dibujar=(m,p,nivel)=>{
 const s=[];const b={face(k,pts,c,uv){s.push([k,pts,c?.isColor?c.getHex():c,uv&&[...uv]])}}
 const pasos=m.edificios(b,[p],nivel);if(pasos?.next)for(const _ of pasos);return s
}
const cuenta={genericos:0,propios:0,torres:0}
for(const celda of ['1_2','2_2','3_4','2_-6','4_-9','0_-4']){
 const d=JSON.parse(gunzipSync(leer('ciudad/'+celda+'.bin')))
 for(const [id,pisos,perfil,crudo,frentes] of d[1]){
  if(crudo.length<3)continue
  const p=[id,pisos,perfil,crudo.map(([x,z])=>[x/10,z/10]),frentes],a=nuevo.aspectoEdificio(id,perfil,pisos)
  assert.equal(antes.aspectoEdificio(id,perfil,pisos).generico,false)
  const caras=dibujar(nuevo,p,1),viejas=dibujar(antes,p,1),alta=Math.round(pisos)>=16
  // La geometría es la misma en los dos modos.
  assert.deepEqual(caras.map(q=>q[1]),viejas.map(q=>q[1]))
  if(!a.generico){assert.deepEqual(caras,viejas);cuenta.propios++;continue}
  for(const [k,,,uv] of caras){
   if(k!=='urbano'||!uv)continue
   if(alta&&uv[1]< -15)assert.ok(uv[0]>=8192)
   if(uv[1]>=0)assert.ok(uv[1]>=8192&&uv[1]<16384,'la marca cabe en la V')
  }
  cuenta[alta?'torres':'genericos']++
 }
}
assert.ok(cuenta.genericos>100&&cuenta.propios>25&&cuenta.torres>2)
for(const [m,texto] of [[nuevo,'bool nuevaU=pisosU>=16.'],[antes,'const bool nuevaU=false']])assert.ok(m.fachada.includes(texto))
console.log(cuenta)
