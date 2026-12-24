// La sombra lejana se inserta en los fragmentos de three por texto. Si una
// versión nueva cambia esas líneas, debe fallar aquí y no quedar en silencio.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {instalarEnTodos,uniformsLejana,lejana} from '../dist/sombraLejana.js'

assert.equal(instalarEnTodos(T,26,16),true)
// Un material enlazado durante la carga no puede quedarse con un null.
assert.ok(lejana.textura.value?.isDepthTexture&&lejana.cerco.value)
const una=T.ShaderChunk.lights_pars_begin
assert.equal(instalarEnTodos(T,26),true)
assert.equal(T.ShaderChunk.lights_pars_begin,una,'instalar dos veces no repite el código')
assert.ok(lejana.instalada)
const luces=T.ShaderChunk.lights_fragment_begin
assert.match(luces,/sombraDeLejos\(/)
assert.match(luces,/getShadow\( directionalShadowMap\[ i \]/)
assert.doesNotMatch(luces,/directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap/)
assert.match(T.ShaderChunk.shadowmap_vertex,/vCercoL=/)
assert.match(T.ShaderChunk.lights_fragment_end,/cieloAbierto\(irradiance\)/)
for(const k of ['phong','lambert','physical','toon']){
 const L=T.ShaderLib[k]
 for(const trozo of ['lights_pars_begin','lights_fragment_begin','lights_fragment_end'])assert.ok(L.fragmentShader.includes('#include <'+trozo+'>'),k+' '+trozo)
 for(const trozo of ['shadowmap_pars_vertex','shadowmap_vertex','worldpos_vertex'])assert.ok(L.vertexShader.includes('#include <'+trozo+'>'),k+' '+trozo)
 // Cada material recibe una copia de los uniforms, pero no de estos valores.
 const copia=T.UniformsUtils.clone(L.uniforms)
 for(const [nombre,u] of Object.entries(uniformsLejana))assert.equal(copia[nombre].value,u.value,k+' '+nombre)
}
console.log('Sombra lejana instalada en los materiales iluminados, con valores compartidos.')
