// Sappo, la rana fotógrafa (dist/sappo.js): los sitios están repartidos, cerca de donde
// empieza el jugador, y el modelo reducido cabe en el presupuesto de una persona.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {SITIOS,ocupaSitio} from '../dist/sappo.js'
import {ZONAS} from '../dist/aparicion.js'
assert.ok(SITIOS.length>=5,'unas cinco ranas repartidas por la ciudad')
for(const s of SITIOS)assert.ok(Number.isFinite(s.x)&&Number.isFinite(s.z)&&Number.isFinite(s.a),s.nombre)
assert.equal(new Set(SITIOS.map(s=>s.nombre)).size,SITIOS.length,'nombres repetidos')
// Ninguna encima de otra: a menos de 12 m se taparían entre sí.
for(const [i,a] of SITIOS.entries())for(const b of SITIOS.slice(i+1))
 assert.ok(Math.hypot(a.x-b.x,a.z-b.z)>12,a.nombre+' y '+b.nombre+' muy juntas')
// Cada zona donde puede aparecer el jugador tiene una rana a menos de 80 m.
for(const z of ZONAS){
 const xs=z.contorno.map(q=>q[0]),zs=z.contorno.map(q=>q[1])
 const cx=xs.reduce((a,b)=>a+b)/xs.length,cz=zs.reduce((a,b)=>a+b)/zs.length
 assert.ok(SITIOS.some(s=>Math.hypot(s.x-cx,s.z-cz)<80),z.clave+' sin rana cerca')
}
// El jugador no empieza encima de una rana.
assert.ok(ocupaSitio(SITIOS[0].x+.3,SITIOS[0].z,.45)&&!ocupaSitio(SITIOS[0].x+5,SITIOS[0].z,.45))
// El GLB reducido: pocos megas y sin compresión que el cargador no sabe abrir.
const glb=fs.readFileSync(new URL('../dist/sappo/sappo.glb',import.meta.url))
assert.equal(glb.toString('latin1',0,4),'glTF')
assert.ok(glb.length<2e6,'sappo.glb pesa '+glb.length)
const json=JSON.parse(glb.toString('utf8',20,20+glb.readUInt32LE(12)))
for(const e of json.extensionsUsed??[])assert.ok(!/meshopt|draco|basisu/i.test(e),'extensión sin decodificador: '+e)
const tris=json.meshes.flatMap(m=>m.primitives).reduce((t,p)=>t+json.accessors[p.indices].count/3,0)
assert.ok(tris<20000,'triángulos: '+tris)
console.log({sitios:SITIOS.length,kb:Math.round(glb.length/1024),tris})
