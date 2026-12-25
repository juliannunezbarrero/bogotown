// Que choque lo que se ve y no haya paredes invisibles, en siete cuadras donde fallaba. Toda la ciudad: auditar_paredes.mjs.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,readFileSync,readdirSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {area,huellaDeCortes} from './huellas_foto_contorno.mjs'
import {celdasHuellas,huellasFoto,traerHuellas} from '../dist/huellasFoto.js'

// --- Contorno de un modelo cortado a la altura del cuerpo ---
const caja=(x0,z0,x1,z1)=>[[x0,z0,x1,z0],[x1,z0,x1,z1],[x1,z1,x0,z1],[x0,z1,x0,z0]],lote=[[0,0],[20,0],[20,20],[0,20]]
assert.equal(huellaDeCortes(lote,caja(.3,.3,19.7,19.8)),null,'el lote que ya coincide no se guarda')
const corto=huellaDeCortes(lote,caja(0,0,20,15))
assert.equal(corto.modo,'huella');assert.ok(Math.abs(area(corto.contornos[0])-300)<20,'manda el modelo, no el lote')
assert.ok(Math.abs(area(huellaDeCortes(lote,caja(0,0,20,15).slice(0,3).concat([[0,15,0,3]])).contornos[0])-300)<25,'una boca de tres metros se cierra')
const abierto=huellaDeCortes(lote,caja(0,0,20,15).slice(0,1),1.5,true)
assert.equal(abierto.modo,'abierta');assert.ok(area(abierto.contornos[0])<25,'de un muro suelto choca el muro')

// --- Archivos de huellas ---
globalThis.fetch=async u=>new Response(readFileSync(new URL('../dist/'+String(u).split('?')[0],import.meta.url)))
let predios=0
const bloques=readdirSync(new URL('../dist/ciudad/huellas/',import.meta.url))
for(const b of bloques){
 const d=JSON.parse(readFileSync(new URL('../dist/ciudad/huellas/'+b,import.meta.url)))
 for(const id in d){
  assert.ok(celdasHuellas.has(id),id);await traerHuellas(id)
  for(const p in d[id]){const h=huellasFoto(p,id);predios++;assert.ok(h.length&&h.every(r=>r.length>2&&r.every(q=>q.every(Number.isFinite))),id+' '+p)}
 }
}
assert.ok(predios>1500);assert.equal(huellasFoto(1,[...celdasHuellas][0]),undefined)

// --- Cuadras de muestra: metros que chocan sin verse, metros que se ven sin chocar, gradas por las que se hunde ---
const topes={
 '-21_36':[15,15,0], // rejas y garajes de antejardín
 '-7_25':[10,10,0],  // casas antiguas con reja
 '-11_-22':[15,15,0],// conjuntos con cerca
 '-13_74':[60,60,0], // bloques de ladera medio enterrados
 '2_0':[60,60,0],    // Parque de la 93
 '1_4':[70,90,1],    // Calle 85 y Zona T
 '-51_46':[50,30,0]  // Hospital de Bosa
},carpeta=mkdtempSync(join(tmpdir(),'prueba-paredes-'))
try{
 const f=join(carpeta,'r.json')
 execFileSync(process.execPath,[fileURLToPath(new URL('./auditar_paredes.mjs',import.meta.url)),f,'--celdas',Object.keys(topes).join(',')],{stdio:'inherit'})
 const r=JSON.parse(readFileSync(f)),medida={}
 assert.deepEqual(r.fallas,[])
 for(const id in topes){
  const largo=k=>Math.round(r[k].filter(q=>q.id===id).reduce((s,q)=>s+q.largo,0)),m=medida[id]=[largo('a'),largo('b'),r.c.filter(q=>q.id===id).length]
  m.forEach((v,k)=>assert.ok(v<=topes[id][k],`${id}: ${['choca sin verse','se ve sin chocar','gradas que hunden'][k]} ${v}, tope ${topes[id][k]}`))
 }
 console.log(medida,{predios,bloques:bloques.length})
}finally{rmSync(carpeta,{recursive:true,force:true})}
