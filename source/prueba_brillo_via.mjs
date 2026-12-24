import assert from 'node:assert/strict'
import {ShaderLib,ShaderChunk} from '../dist/three.module.min.js'
import {variarSuelos} from '../dist/suelos.js'
import {brillo} from '../dist/brillo.js'

for(const fisico of [false,true])for(const triple of [false,true]){
 brillo.activo=fisico
 const mats={road:{onBeforeCompile(){}},grass:{onBeforeCompile(){}}}
 variarSuelos(mats,{},ShaderChunk,triple)
 for(const key of ['road','grass']){
  const shader={uniforms:{},fragmentShader:ShaderLib.phong.fragmentShader}
  mats[key].onBeforeCompile(shader)
  const f=shader.fragmentShader
  if(key==='grass'){
   assert.ok(!f.includes('brilloVia')&&!f.includes('tramaVia'))
   assert.ok(f.includes('#include <lights_phong_fragment>'))
   continue
  }
  if(fisico){
   assert.ok(!f.includes('brilloVia')&&!f.includes('BRDF_BlinnPhong'))
   assert.equal(f.match(/especularSol\(/g)?.length,2)
   assert.ok(f.indexOf('Via tramaVia=')<f.indexOf('rugosidadB=clamp(acabado.x'))
   assert.ok(f.includes('cieloB(reflejoB'))
   assert.equal(shader.uniforms.acabado.value.length,4)
   continue
  }
  assert.equal(f.match(/brilloVia\(/g)?.length,2)
  assert.ok(!f.includes('specularShininess'))
  assert.ok(f.includes('float rugosidad;'))
  assert.equal(f.includes('#define ASFALTO_TRIPLE'),triple)
  assert.ok(f.includes('material.rugosidad = rugosidadVia(campoSuelo)+.07*tramaVia.arreglo;'))
  assert.equal(f.match(/Via tramaVia=distribuirVia\(vW.xz,campoSuelo\)/g)?.length,1)
  // La vía recién hecha (boyacaNorte.js) lee su textura de la posición; las demás, de la misma coordenada de siempre.
  assert.ok(f.includes('vec2 uvVia=viaNueva?vW.xz/6.3:vMapUv;'))
  assert.ok(f.includes('muestraVia(map,uvVia,tramaVia,false)'))
  assert.ok(f.includes('muestraVia(normalMap,uvVia,tramaVia,true)'))
  assert.ok(f.indexOf('vec3 campoSuelo=')<f.indexOf('material.rugosidad ='))
  assert.ok(f.includes('material.specularStrength'))
  assert.equal(f.match(/detalleSuelo\(vW.xz\)/g)?.length,1)
 }
}
