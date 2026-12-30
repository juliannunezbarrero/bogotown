// node source/prueba_rutasVagonTM.mjs
// Los tableros de estación solo anuncian rutas que paran ahí, y ninguna que pare se queda sin anunciar.
import assert from 'node:assert/strict'
import {rutasEstacion,rutasVagon} from '../dist/rutasVagonTM.js'
import {estacionesTM} from '../dist/pisoTM.js'
import {recorridosTM} from '../dist/recorridosTM.js'

const enJuego=new Set(recorridosTM.map(r=>r.ruta)),porId=new Map(estacionesTM.map(e=>[e.id,e]))
let costados=0,dobles=0
for(const e of estacionesTM){
 if(!e.abierta)continue
 for(const p of e.piezas)if(p.tipo===0||p.tipo===5){
  const abren=p.bordes.map((b,k)=>b[0]===2?k:-1).filter(k=>k>=0)
  for(const k of abren){
   const r=rutasVagon(e,p,k);costados++
   assert.ok(r.length,`${e.nombre} ${p.i}/${k}: tablero vacío`)
   assert.equal(new Set(r).size,r.length,'sin repetir')
   for(const c of r)assert.ok(enJuego.has(c),`${e.nombre}: ${c} no circula`)
  }
  if(abren.length===2&&rutasVagon(e,p,abren[0]).join()!==rutasVagon(e,p,abren[1]).join())dobles++
 }
}
for(const r of recorridosTM)for(const q of r.paradas){
 const e=porId.get(q.id);if(!e||q.pieza===null)continue
 const p=e.piezas[q.pieza]
 assert.ok(p.bordes.some((b,k)=>b[0]===2&&rutasVagon(e,p,k).includes(r.ruta)),`${e.nombre}: falta ${r.ruta}`)
}
assert.ok(dobles>50,'Cada costado anuncia su sentido: '+dobles)
const portalSur=estacionesTM.find(e=>e.nombre.startsWith('Portal Sur'))
for(const c of ['4','B12','G12','K53','G53','S45'])assert.ok(rutasEstacion(portalSur).includes(c),'Portal Sur: '+c)
console.log({costados,dobles,rutas:enJuego.size})
