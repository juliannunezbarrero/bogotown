// Recortes sucesivos con y sin subida a la GPU entre dos vistas.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {desglosar,encuadre} from '../dist/encuadre.js'

const g=new T.BufferGeometry(),paso=72*3
const puntos=[],indices=[]
for(let i=0;i<32;i++){
 puntos.push(i,0,0,i+.1,0,0,i,.1,0)
 for(let k=0;k<72;k++)indices.push(i*3,i*3+1,i*3+2)
}
g.setAttribute('position',new T.Float32BufferAttribute(puntos,3))
g.setIndex(indices)
function preparar(){
 const iter=desglosar(T,g,4)
 let turnos=0,r=iter.next()
 while(!r.done){turnos++;r=iter.next()}
 return {recortar:r.value,turnos}
}
const a=preparar(),b=preparar()
assert.ok(a.turnos>0)
assert.equal(b.turnos,0)
function vista(i,j){
 const cam=new T.OrthographicCamera(i-.5,j-.5,4,-4,.1,10)
 cam.position.z=3;cam.updateMatrixWorld()
 return new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
}
function corte(i,j){
 const m=a.recortar(vista(i,j))
 assert.equal(m.drawRange.count,(j-i)*paso)
 assert.deepEqual([...m.index.array.subarray(0,m.drawRange.count)],indices.slice(i*paso,j*paso))
 return m.index
}
const idx=corte(0,21)
assert.notEqual(idx,b.recortar(vista(0,21)).index)
idx.clearUpdateRanges()
corte(0,24)
assert.deepEqual(idx.updateRanges,[{start:21*paso,count:3*paso}])
corte(0,26)
assert.deepEqual(idx.updateRanges,[{start:21*paso,count:5*paso}])
idx.clearUpdateRanges()
const version=idx.version
corte(0,17)
assert.equal(idx.version,version)
assert.equal(a.recortar(vista(0,32)),g)
assert.equal(a.recortar(vista(34,40)),null)
corte(4,19)
assert.deepEqual(idx.updateRanges,[{start:0,count:15*paso}])
g.attributes.position.needsUpdate=true
assert.ok(preparar().turnos>0)
g.index.needsUpdate=true
assert.ok(preparar().turnos>0)
g.dispose()
console.log('Índices visibles · prefijos, escrituras diferidas, límites compartidos e invalidación correctos.')

// Un sector cerrado fuera de cuadro puede proyectar una sombra visible.
{
 const s=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.1,80)
 const grupo=new T.Group(),m=new T.Mesh(new T.BoxGeometry(),new T.MeshBasicMaterial())
 m.castShadow=true
 m.position.set(120,0,-6)
 m.matrixAutoUpdate=false
 m.updateMatrix()
 grupo.userData.calleFija=grupo.userData.sectorEstatico=true
 grupo.add(m);s.add(grupo)
 s.updateMatrixWorld(true);cam.updateMatrixWorld()
 const corte=encuadre(T,s,cam)
 corte.excluir(false)
 assert.equal(grupo.visible,false)
 corte.restaurar()
 assert.ok(grupo.visible&&m.visible)
 corte.excluir(true)
 assert.ok(grupo.visible&&m.visible)
 corte.restaurar()
 cam.position.x=120;cam.updateMatrixWorld()
 corte.excluir(false)
 assert.ok(grupo.visible&&m.visible)
 corte.restaurar()
}
