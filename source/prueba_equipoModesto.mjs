// node source/prueba_equipoModesto.mjs
// A quién se le propone la calidad Baja al entrar.
import assert from 'node:assert/strict'
import {equipoModesto} from '../dist/panelInicio.js'
assert.ok(equipoModesto({memoria:4,nucleos:8}))
assert.ok(equipoModesto({memoria:8,nucleos:4}))
assert.ok(equipoModesto({memoria:8,nucleos:8,grafica:'ANGLE (Intel, Intel(R) HD Graphics 520 Direct3D11)'}))
assert.ok(!equipoModesto({memoria:8,nucleos:8,grafica:'ANGLE (NVIDIA, NVIDIA GeForce RTX 3060)'}))
assert.ok(!equipoModesto({nucleos:10,grafica:'ANGLE (Apple, ANGLE Metal Renderer: Apple M2)'}))
console.log('Detección de equipos modestos verificada.')
