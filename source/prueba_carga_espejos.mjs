// node source/prueba_carga_espejos.mjs
// Comparar el alta inmediata y la preparación durante la creación del sector.
// Medir CPU en Node. No se incluye la subida de datos ni el render de WebGL.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {preparar} from './prueba_carga.mjs'
import {entorno} from '../dist/entorno.js'
import {planos} from '../dist/planos.js'

const {T,scene,mats,construirSector,cargar,limpiar}=await preparar()
const cam=new T.PerspectiveCamera(71,1.6,.085,17000)
const copia=new T.Scene()
let verificadas=0,turnos=0,caras=0
const medir=process.argv.includes('--medir')
function probar(g,ligero,multiple,porTurnos){
 const indice=[],altas=new Set(),tiempos=[]
 const rayos={
  alta(d,n,i,ni,ceder){
   assert.ok(ceder)
   const k=indice.push(structuredClone([d.subarray(0,n),i.subarray(0,ni)],{transfer:[d.buffer,i.buffer]}))
   altas.add(k)
   return k
  },
  baja(ids){for(const id of ids)assert.ok(altas.delete(id))}
 }
 const s=planos(T,cam)
 const actualizar=entorno(T,scene,copia,cam,mats,s,ligero,multiple,rayos)
 const {prepararEspejo}=scene.userData
 if(porTurnos){
  // La cancelación previa al alta no crea copias ni envía triángulos.
  const intento=prepararEspejo(g)
  assert.equal(intento.next().done,false)
  intento.return()
  assert.equal(indice.length+copia.children.length,0)
  const trabajo=prepararEspejo(g)
  let paso
  do{
   const inicio=performance.now()
   do{paso=trabajo.next()}while(!paso.done&&performance.now()-inicio<3.5)
   tiempos.push(performance.now()-inicio)
   assert.equal(indice.length+copia.children.length,0)
  }while(!paso.done)
  assert.equal(prepararEspejo(g).next().done,true)
 }
 const inicio=performance.now()
 scene.add(g);scene.updateMatrixWorld()
 actualizar(0)
 tiempos.push(performance.now()-inicio)
 assert.ok(copia.children.length&&indice.length)
 const n=indice.length
 // Comparar todos los atributos del índice, tramos, colores y caras
 // después de haber transferido realmente los ArrayBuffer al destinatario.
 const hash=createHash('sha256')
 for(const [datos,idx] of indice){
  hash.update(datos);hash.update(idx)
  if(porTurnos)caras+=idx.length/3
 }
 copia.onBeforeRender({},copia,cam)
 for(const m of copia.children){
  const geo=m.geometry
  for(const a of Object.values(geo.attributes)){
   assert.ok(a.array.length)
   hash.update(a.array)
  }
  if(geo.index)hash.update(geo.index.array)
  hash.update(JSON.stringify([geo.drawRange,geo.boundingSphere]))
 }
 for(let j=0;j<5;j++){
  actualizar(0)
  actualizar.excluirVidrio(new T.Vector3(0,0,1),10,135)
  actualizar.excluirVidrio(null)
 }
 assert.equal(indice.length,n)
 scene.remove(g)
 assert.equal(altas.size+copia.children.length,0)
 actualizar.dispose()
 assert.equal(scene.userData.prepararEspejo,undefined)
 if(porTurnos)turnos+=tiempos.length
 return {huella:hash.digest('hex'),triangulos:indice.reduce((n,[,i])=>n+i.length/3,0),pico:Math.max(...tiempos),alta:tiempos.at(-1)}
}

try{
 for(const id of medir?['0_0','-1_0','0_1','1_0','2_0','-2_-2','0_6','2_5']:['0_1','2_0']){
  const [i,j]=id.split('_').map(Number)
  cam.position.set(i*256,4,j*256-115);cam.updateMatrixWorld()
  const g=await construirSector(id,2)
  for(const [ligero,multiple] of [[true,false],[true,true],[false,true]]){
   const a=probar(g,ligero,multiple,false),b=probar(g,ligero,multiple,true)
   assert.equal(a.huella,b.huella)
   if(medir)console.log(id,ligero?multiple?'M+':'M-':'PC',a.pico.toFixed(2),b.pico.toFixed(2),b.alta.toFixed(2))
   verificadas++
  }
 }
 // La misma cuadra mantiene el índice principal y entrega menos caras a los reflejos.
 const fotos=await cargar('edificiosFoto'),{addMat}=await cargar('render')
 addMat('concretoFoto','concrete_wall_004');addMat('ladrilloFoto','red_bricks_04')
 assert.ok(await fotos.prepararFotos('0_-1'))
 cam.position.set(0,4,-371);cam.updateMatrixWorld()
 const cuadra=await construirSector('0_-1',2,null,null,null,fotos)
 const indices=cuadra.children.map(o=>o.geometry?.index).filter(i=>i?.detallesFoto)
 assert.ok(indices.length)
 const simplificado=probar(cuadra,false,true,true)
 for(const i of indices){
  const rangos=i.detallesFoto
  for(let k=0;k<rangos.length;k+=2){
   assert.ok(rangos[k]>=0&&rangos[k]<rangos[k+1]&&rangos[k+1]<=i.count)
   assert.ok(!k||rangos[k]>rangos[k-1])
   assert.ok(rangos[k]%3===0&&rangos[k+1]%3===0)
  }
  delete i.detallesFoto
 }
 const completo=probar(cuadra,false,true,true)
 assert.ok(simplificado.triangulos>0&&simplificado.triangulos<completo.triangulos)
 for(const o of cuadra.children)o.geometry?.dispose()
 // El prefijo del núcleo estático nunca se registra por sí solo. Si
 // cambia una malla durante el acercamiento se desecha la copia previa.
 const fijo=new T.Mesh(new T.PlaneGeometry(9,9),mats.brick)
 fijo.geometry.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(12).fill(.75),3))
 scene.add(fijo)
 const actualizar=entorno(T,scene,copia,cam,mats,planos(T,cam),true,false)
 cam.position.set(335,2,-100);actualizar(0)
 assert.equal(copia.children.length,0)
 scene.remove(fijo)
 cam.position.x=250;actualizar(0)
 assert.equal(copia.children.length,0)
 cam.position.x=335;fijo.position.x=253;scene.add(fijo);scene.updateMatrixWorld()
 actualizar(0);cam.position.x=250;actualizar(0)
 assert.equal(copia.children.length,1)
 assert.equal(copia.children[0].geometry.boundingSphere.center.x,253)
 actualizar.dispose()
 scene.remove(fijo)
 console.log({verificadas,turnos,caras})
}finally{await limpiar()}
