// Ejecutar con node source/prueba_temporal.mjs. Se usa la cámara real de Three.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {secuenciaTemporal} from '../dist/temporal.js'

const grados=T.MathUtils.degToRad
const camara=(w,h,fov=71)=>new T.PerspectiveCamera(fov,w/h,.085,17000)
let puntos=0,cuadros=0,errorPx=0

// Un punto estático proyectado directamente por la cámara anterior debe
// coincidir con la reproyección de sus coordenadas de vista actuales.
function verificarHistoria(anterior,previa,cam,w,h){
 for(const z of [.23,3,19,218,6900])for(const u of [-.83,0,.76])for(const v of [-.65,.52]){
  const ojo=new T.Vector3(u*z/cam.projectionMatrix.elements[0],v*z/cam.projectionMatrix.elements[5],-z)
  const mundo=ojo.clone().applyMatrix4(cam.matrixWorld)
  const destino=mundo.clone().project(previa)
  const q=new T.Vector4(ojo.x,ojo.y,ojo.z,1).applyMatrix4(anterior)
  const error=Math.max(Math.abs(q.x/q.w-destino.x)*w/2,Math.abs(q.y/q.w-destino.y)*h/2)
  assert.ok(error<1e-6,'La historia se mueve respecto a la geometría')
  assert.ok(Math.abs(q.w+mundo.applyMatrix4(previa.matrixWorldInverse).z)<1e-8,
   'La profundidad de comparación debe pertenecer a la vista anterior')
  errorPx=Math.max(errorPx,error)
  puntos++
 }
}

// Vertical y horizontal, gran angular, recorrido a pie y cámara del carro.
// Primero se deja quieto el ojo y luego se mueve sin reiniciar la historia.
for(const [w,h,fov] of [[1089,501,71],[501,1089,83],[956,440,86],[440,956,91],[1920,1080,71]]){
 const t=secuenciaTemporal(),cam=camara(w,h,fov)
 const muestras=new Set()
 let previa
 for(let i=0;i<64;i++){
  const paso=Math.max(0,i-24)
  cam.position.set(-5.5+.025*paso,5.5+.01*Math.sin(paso),-154.3+.044*paso)
  cam.rotation.set(.07*Math.sin(paso*.1),5*Math.PI/6-.005*paso,0,'YXZ')
  cam.updateMatrixWorld()
  const base=cam.projectionMatrix.clone(),inversa=cam.projectionMatrixInverse.clone()
  const estado=t.preparar(cam,w,h,0,500+i*16)
  assert.equal(estado.valido,i!==0)
  assert.ok(cam.projectionMatrix.equals(base)&&cam.projectionMatrixInverse.equals(inversa))
  if(previa)verificarHistoria(estado.anterior,previa,cam,w,h)
  const {x,y}=estado.desvio
  assert.ok(Number.isFinite(x)&&Number.isFinite(y)&&Math.max(Math.abs(x),Math.abs(y))<1)
  muestras.add(x+','+y)
  const esperada=base.clone()
  esperada.elements[8]+=2*x/w
  esperada.elements[9]+=2*y/h
  t.aplicar(cam)
  assert.ok(cam.projectionMatrix.equals(esperada),'El desvío no corresponde al tamaño de la pantalla')
  const ndc=new T.Vector3(.39,-.29,.47)
  const restaurado=ndc.clone().unproject(cam).project(cam)
  assert.ok(restaurado.distanceTo(ndc)<1e-8,'La proyección inversa perdió el desvío')
  t.restaurar(cam)
  assert.ok(cam.projectionMatrix.equals(base)&&cam.projectionMatrixInverse.equals(inversa),
   'La cámara de espejos o sombras heredaría el desvío')
  previa=cam.clone()
  cuadros++
 }
 assert.ok(muestras.size>=2,'El muestreo se repite siempre en el mismo punto')
}

// Cada discontinuidad debe descartar el cuadro previo y permitir acumular
// de nuevo en el siguiente, incluso cuando la resolución sólo cambia un eje.
const t=secuenciaTemporal(),cam=camara(1089,501)
let ancho=1089,alto=501,hora=0,ms=0
function paso(esperado,motivo,dt=16){
 cam.updateMatrixWorld()
 const estado=t.preparar(cam,ancho,alto,hora,ms+=dt)
 assert.equal(estado.valido,esperado,motivo)
 t.aplicar(cam)
 t.restaurar(cam)
}
function reinicio(motivo,dt){
 paso(false,motivo,dt)
 paso(true,'Recuperación tras '+motivo)
}
reinicio('primer cuadro')
hora=1
reinicio('cambio de luz')
ancho=956
reinicio('cambio de ancho')
alto=440
reinicio('cambio de alto')
cam.fov=86
cam.updateProjectionMatrix()
reinicio('gran angular')
cam.position.x=2.99
paso(true,'trayecto continuo')
cam.position.z=3
reinicio('salto de tres metros')
cam.position.set(920,73,-2460)
reinicio('viaje a otro sector')
cam.rotation.y=grados(32)
reinicio('giro de 32 grados')
cam.rotation.y=grados(.01)
paso(true,'giro inferior a 32 grados')
paso(true,'intervalo de 300 ms',300)
reinicio('pausa larga',301)
t.invalidar()
reinicio('invalidación manual')
console.log('Reproyección y restauración de la cámara verificadas',{cuadros,puntos,errorPx})
