// node source/prueba_revisarVelocidad.mjs
// Las cuentas de revisar_velocidad.mjs, sin abrir el navegador: qué deja pasar, qué no, y que el gancho siga encajando en el juego.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {MARGENES,comparar,mejor,tabla} from './revisar_velocidad.mjs'
const base={archivos:578,descarga:28.4,codigo:4.7,llamadas:749,triangulos:2236,gpu:887,memoria:134,carga:20,recorrido:37,tirones:6}
assert.deepEqual(Object.keys(base).sort(),MARGENES.map(m=>m[0]).sort())
const malas=cambio=>comparar(base,{...base,...cambio}).filter(f=>!f.pasa).map(f=>f.clave)
assert.deepEqual(malas({}),[])
// El ruido que se vio entre dos corridas de la misma versión no hace ruido aquí.
assert.deepEqual(malas({archivos:577,llamadas:749.5,triangulos:2240,recorrido:37.6,tirones:7}),[])
assert.deepEqual(malas({descarga:30.7}),['descarga'])
assert.deepEqual(malas({llamadas:830,triangulos:2500}),['llamadas','triangulos'])
assert.deepEqual(malas({recorrido:55,tirones:60}),['recorrido','tirones'])
// Bajar siempre está bien, y partir de cero no divide por cero.
assert.deepEqual(malas(Object.fromEntries(Object.entries(base).map(([k,v])=>[k,v/2]))),[])
assert.equal(comparar({...base,tirones:0},{...base,tirones:5}).find(f=>f.clave==='tirones').pasa,true)
// Una medida que faltó no puede pasar por buena.
assert.throws(()=>comparar(base,{...base,gpu:NaN}),/Memoria de la GPU/)
assert.equal(mejor([{...base,carga:26},{...base,carga:19}]).carga,19)
assert.match(tabla(comparar(base,{...base,descarga:30.7})),/Descarga antes de entrar \(MB\) \| 28\.4 \| 30\.7 \| \+8\.1 % \| \*\*subió\*\*/)
assert.equal(readFileSync(new URL('../dist/juego.js',import.meta.url),'utf8').split('function tick(now){').length,2,'el gancho del recorrido')
console.log('La comparación de velocidad deja pasar el ruido y detiene lo que sube.')
