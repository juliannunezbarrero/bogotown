// node source/prueba_predios_obras.mjs
// Predios de source/predios/obras.mjs: lo registrado está en las celdas una sola vez, los pisos
// son de los que dibuja ciudad.js, ningún árbol cae en vía, edificio o piso, y hay tierra y recebo.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {RAIZ,leerCelda} from './parques/comun.mjs'
import {dentro,distancia} from './predios/comun.mjs'
const m=r=>r.map(([x,z])=>[x/10,z/10]),pisos={},ciudad=readFileSync(RAIZ+'dist/ciudad.js','utf8')
let arboles=0
for(const n of ['bavaria','portal','marlene']){
 const r=JSON.parse(readFileSync(RAIZ+'source/predios/datos/aplicado_'+n+'.json','utf8'))
 for(const [id,a] of Object.entries(r)){
  const d=leerCelda(id),veces=(l,v)=>l.filter(q=>JSON.stringify(q)===JSON.stringify(v)).length
  for(const z of a.zonas){assert.equal(veces(d[2],z),1,id+' zona');if(z[2]&&z[2]!=='prado')pisos[z[2]]=(pisos[z[2]]??0)+1}
  for(const e of a.edificios)assert.equal(veces(d[1],e),1,id+' edificio')
  for(const t of a.arboles){
   assert.equal(veces(d[3],t),1,id+' árbol');arboles++
   const x=t[0]/10,z=t[1]/10
   for(const e of d[1])if(e[3]?.length>2)assert.ok(!dentro(m(e[3]),x,z),id+' árbol en edificio')
   for(const v of d[0])assert.ok(distancia(m(v[3]),x,z)>v[0]/100+2,id+' árbol en vía '+v[2])
   for(const q of a.zonas)if(q[0]===5)assert.ok(!dentro(m(q[1]),x,z),id+' árbol en '+q[2])
  }
 }
}
for(const p of Object.keys(pisos))assert.ok(ciudad.includes(`\n  ${p}:[`),'ciudad.js no dibuja '+p)
assert.ok(pisos.tierra&&pisos.recebo&&pisos.asfalto)
console.log({arboles,pisos})
