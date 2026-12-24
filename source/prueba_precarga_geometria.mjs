// node source/prueba_precarga_geometria.mjs
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {precargaGeometria} from '../dist/precargaGeometria.js'

const scene=new T.Scene(),cola=precargaGeometria(T,scene)
const referencia=scene.children.find(o=>o.userData.soloSubida)
const vacia=referencia.geometry
assert.ok(!referencia.visible&&!referencia.material.visible&&!referencia.frustumCulled)
const pieza=()=>new T.Mesh(new T.PlaneGeometry(8,12,40,40))
const grupo=new T.Group(),a=pieza(),b=pieza(),invisible=pieza(),proxima=pieza()
grupo.userData.sectorEstatico=true
invisible.visible=false
grupo.add(new T.Mesh(new T.BoxGeometry()),invisible,new T.InstancedMesh(a.geometry,a.material,4),a,b)
scene.add(grupo,proxima)
const original=a.geometry
cola.agregar(a)
cola.avanzar(proxima)
assert.equal(referencia.geometry,proxima.geometry)
cola.avanzar()
assert.equal(referencia.geometry,original)
assert.ok(referencia.visible&&!referencia.material.visible)
assert.ok(a.visible&&a.material.visible&&b.visible&&!invisible.visible)
assert.equal(a.geometry,original)
assert.equal(a.parent,grupo)
// Descargar una cuadra antes de que se hayan procesado todas sus mallas.
scene.remove(grupo)
cola.avanzar()
assert.equal(referencia.geometry,vacia)
assert.equal(referencia.visible,false)
scene.add(grupo)
for(const o of [a,b]){
 cola.avanzar()
 assert.equal(referencia.geometry,o.geometry)
}
cola.avanzar()
assert.equal(referencia.geometry,vacia)
assert.equal(referencia.visible,false)
console.log('Precarga de geometría · prioridad, referencias, descarga y reingreso correctos')
