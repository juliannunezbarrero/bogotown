import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {prueba} from './escena_autos.mjs'
import * as T from '../dist/three.module.min.js'

// Probar la geometría final que usan los tres niveles de detalle.
const {cars,traffic,perfilesCarro,mostrarAutos,ubicarAuto,scene,ampliar}=prueba(false)
assert.equal(new Set(perfilesCarro.map(p=>p[6])).size,44)
const activos=[...new Map([...traffic,...ampliar(130)].filter(q=>!q.taxi).map(q=>[q.perfilGeometria,q])).values()]
// Esta escena no carga el catálogo. Los cinco buses se comprueban con
// sus mallas reales en prueba_buses y no pueden aparecer como carros.
// La ambulancia tampoco sale sin su malla (prueba_autos_reales).
// Los súper carros del concesionario (peso 0) tampoco salen a la calle.
const generados=perfilesCarro.filter(p=>p[5]!=='bus'&&p[6]!=='ambulancia'&&p[7]!==0)
assert.equal(generados.length,32)
assert.deepEqual(new Set(activos.map(q=>perfilesCarro[q.perfilGeometria][6])),new Set(generados.map(p=>p[6])))
for(const q of activos)if(q.pool){q.obj.visible=true;ubicarAuto(q,0,0,0)}
const firmas=[new Set(),new Set()]
for(const q of activos){
 const perfil=q.perfilGeometria
 const [,familia,sx,sy,sz]=perfilesCarro[perfil]
 assert.equal(q.id,familia)
 mostrarAutos({x:q.x,z:q.z},.016)
 assert.ok(q.cerca&&q.detalles.length)
 const rin=q.detalles.find(m=>m.name==='rin')
 rin.geometry.computeBoundingBox()
 assert.ok(Math.abs(rin.geometry.boundingBox.min.y)<1e-5)
 assert.ok(Math.abs(rin.geometry.boundingBox.max.y-2*q.dimensiones.y)<1e-5)
 const exterior=q.detalles.find(m=>m.name==='chapa')
 for(const [nivel,m] of [exterior,q.lejos[0]].entries()){
  const coords=m.geometry.attributes.position.array
  assert.ok(coords.every(Number.isFinite))
  const normales=m.geometry.attributes.normal.array
  assert.ok(normales.every(Number.isFinite))
  const sinEscala=Int32Array.from(coords,(x,i)=>Math.round(10000*x/[sx,sy,sz][i%3]))
  firmas[nivel].add(createHash('sha256').update(sinEscala).digest('hex'))
 }
}
for(const grupo of firmas)assert.equal(grupo.size,generados.length)
// Una sola fila de cada atlas por perfil. Comparar los seis componentes
// por vértice con la geometría que se dibuja a media distancia.
const piezas=new Map()
let bytes=0
function verificar(){
 const lotes=scene.children.filter(m=>m.isInstancedMesh)
 assert.equal(lotes.length,10)
 for(const m of lotes){
  assert.ok(m.count<=m.instanceMatrix.count)
  if(!m.geometry.attributes.perfilAuto)continue
  const shader={uniforms:{},vertexShader:T.ShaderLib.phong.vertexShader,fragmentShader:T.ShaderLib.phong.fragmentShader}
  m.material.onBeforeCompile(shader)
  const atlas=shader.uniforms.perfilesAuto.value.image,paso=shader.uniforms.pasoPerfil.value
  const filas=m.geometry.attributes.perfilAuto
  assert.ok(filas.count>=m.count)
  if(!piezas.has(atlas)){
   piezas.set(atlas,true);bytes+=atlas.data.byteLength
  }
  for(let i=0;i<m.count;i++){
   const matrix=new T.Matrix4()
   m.getMatrixAt(i,matrix)
   const q=[...traffic,...cars].find(q=>q.obj.visible&&Math.abs(q.x-matrix.elements[12])<.001&&Math.abs(q.z-matrix.elements[14])<.001)
   assert.ok(q&&!q.taxi)
   const pieza=q.lejos.find(p=>p.geometry.index===m.geometry.index)
   assert.ok(pieza)
   const {position,normal}=pieza.geometry.attributes
   const inicio=filas.getX(i)*paso*4,datos=atlas.data
   for(let k=0;k<position.count;k++)for(let c=0;c<3;c++){
    assert.equal(datos[inicio+k*8+c],position.array[k*3+c])
    assert.equal(datos[inicio+k*8+c+4],normal.array[k*3+c])
   }
  }
 }
}
for(const q of cars)if(q.pool)q.obj.visible=false
const vista={x:0,z:-115}
for(const [i,q] of [...traffic,...cars.filter(q=>!q.pool)].entries())ubicarAuto(q,120+i*4,-110,.3)
mostrarAutos(vista,.016)
verificar()
for(const [i,q] of ampliar(170).slice(0,40).entries()){
 q.obj.visible=true
 ubicarAuto(q,-120-i*4,-110,-.3)
}
mostrarAutos(vista,.016)
verificar()
assert.equal(piezas.size,6)
console.log({perfiles:firmas[0].size,lejanos:firmas[1].size,atlas:piezas.size,bytes,lotes:10})
