import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {dibujar,sustituye} from '../dist/internacional.js'

const celda={id:'6_29'}, predio=2220365325
const lote=JSON.parse(gunzipSync(await readFile(new URL('../dist/ciudad/urbana/6_29.bin',import.meta.url))))[1].find(p=>p[0]===predio)
for(const p of lote[3]){p[0]/=10;p[1]/=10}
const original=JSON.stringify(lote)
const altura=(x,z)=>(x-1600)*.023-(z-7410)*.018
const nivelPlaza=altura(1610.1,7406.8)+.42
const niveles=[0,1,2]
const carasPorNivel=[]

// Los otros dos edificios de la celda no forman parte de este registro.
const d=[[],[lote]]
const base=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide})
base.onBeforeCompile=s=>{s.uniforms.timeOfDay={value:1}}
const mats={solid:base}
// Lienzo mínimo para el atlas de rótulos, como en prueba_internacional.
const textos=[]
const contexto={font:'',fillStyle:'',strokeStyle:'',lineWidth:1,lineJoin:'',textBaseline:'',textAlign:'',
 measureText:t=>({width:t.length*50}),fillText:t=>textos.push(t),save(){},restore(){},translate(){},scale(){},rotate(){},
 beginPath(){},arc(){},lineTo(){},stroke(){}}
globalThis.document={createElement:()=>({getContext:()=>contexto,width:0,height:0})}
assert.ok(sustituye(predio,celda.id))
assert.ok(!sustituye(predio,'6_28'))
for(const n of niveles){
 const caras=[]
 let pasos=0
 for(const _ of dibujar({face(m,p,c,uv){
  assert.ok(p.length===3||p.length===4)
  assert.ok(!uv||uv.length===p.length*2)
  const q=p.map(([x,y,z])=>[x,y+altura(x,z)-nivelPlaza,z])
  assert.ok(q.flat().every(Number.isFinite))
  caras.push({m,p:q,c,min:Math.min(...q.map(v=>v[1])),max:Math.max(...q.map(v=>v[1]))})
 }},celda,n,d,altura,T,mats))pasos++
 carasPorNivel.push(caras.length)

 const fuste=caras.filter(f=>f.c==='#d0d0c7'&&f.min<1&&f.max>191)
 assert.equal(fuste.length,48,'Los ocho paños mantienen las 48 costillas en todos los niveles')
 const ventanas=caras.filter(f=>f.m==='vidrioColpatria'&&f.min>8&&f.min<9&&f.max>189)
 assert.equal(ventanas.length,8,'Los chaflanes tienen su propio paño de vidrio')
 const pisos=caras.filter(f=>f.c==='#4b4e50')
 assert.equal(pisos.length,8*[16,24,48][n])
 assert.equal(new Set(pisos.map(f=>f.min.toFixed(2))).size,[16,24,48][n])
 const pista=caras.filter(f=>f.c==='#5379bd')
 assert.equal(pista.length,[14,22,38][n])
 assert.ok(pista.every(f=>Math.abs(f.min-196.024)<1e-6&&f.max-f.min<1e-6))
 const aspas=caras.filter(f=>f.c==='#f2eee0'&&f.min>196)
 assert.equal(aspas.length,6,'Las tres barras de la H son horizontales')
 const antenas=caras.filter(f=>f.c==='#61696c'&&f.max>197&&f.min>=196-1e-6)
 assert.ok(antenas.length>=8)
 const diodos=caras.filter(f=>f.m==='ledColpatria')
 assert.equal(diodos.length,40)
 assert.ok(diodos.every(f=>f.min>8&&f.max>189&&f.max<191))
 // TORRE y COLPATRIA salen del atlas tipográfico de internacional.js (antes,
 // 172 caras de letras de matriz): dos placas de granito con su rótulo encima.
 const rotulos=caras.filter(f=>f.m==='rotulosInternacional')
 assert.equal(rotulos.length,n?2:0)
 assert.equal(caras.filter(f=>f.c==='#272c2f').length,0,'Sin letras de matriz')
 assert.ok(rotulos.every(f=>f.min>5.5&&f.max<7.6),'Rótulo sobre el acceso '+rotulos.map(f=>f.min.toFixed(2)+'-'+f.max.toFixed(2)))
 assert.ok(caras.some(f=>f.c==='#b9c9cc'&&f.min<6&&f.max<10),'Vidrio opalino del cuerpo comercial')
 assert.ok(caras.some(f=>f.c==='#9a8076')===Boolean(n),'Escalinata sólo en planos próximos')
 assert.ok(caras.length<2500&&pasos>24, 'nivel '+n+' caras '+caras.length+' pasos '+pasos)
}
delete globalThis.document
assert.ok(textos.includes('TORRE')&&textos.includes('COLPATRIA'),'Atlas con TORRE y COLPATRIA')
assert.ok(carasPorNivel[0]<carasPorNivel[1]&&carasPorNivel[1]<carasPorNivel[2])
assert.equal(JSON.stringify(lote),original)

const shader={uniforms:{},fragmentShader:'#include <opaque_fragment>'}
mats.ledColpatria.onBeforeCompile(shader)
assert.equal(shader.uniforms.timeOfDay.value,1)
assert.match(shader.fragmentShader,/outgoingLight\+=nocheColpatria\*ledColpatria/)
console.log('Colpatria: cota de azotea 196 m, 48 niveles de oficinas, 8 paños, helipuerto, accesos e iluminación')
console.log('Caras por nivel:',carasPorNivel.join(' / '))
