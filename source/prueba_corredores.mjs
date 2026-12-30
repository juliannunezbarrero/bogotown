// En las calles 72, 85, 92, 94, 100 y 116, lo que se dibuja con ángulo sigue su vía o la planta de su edificio.
// En Batch.box un ángulo positivo hace crecer z con x: con el signo al revés, los muros y las bancas salían torcidos.
import assert from 'node:assert/strict'
import {auditar} from './auditar_corredores.mjs'
// Bordes curvos: cada tramo sigue su propia curva y no la vía.
const CURVOS=new Set(['bordeJardineraHDI','antejardinOnceA116'])
const {hallazgos,errores}=await auditar()
assert.deepEqual(errores,[],'todas las celdas se dibujan')
const mal=hallazgos.filter(h=>h.tipo==='signo'&&!CURVOS.has(h.funcion.split(':')[0]))
assert.equal(mal.length,0,'ángulo con el signo al revés:\n'+mal.slice(0,12).map(h=>`calle ${h.calle}, ${h.funcion} en ${h.x},${h.z}: tuerce ${h.hoy}° y con el otro signo ${h.otro}°`).join('\n'))
console.log('Corredores: ángulos bien en las seis calles')
process.exit(0)
