// Desde la raíz de Chicó, ejecutar node source/prueba_camara_espejo.mjs
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {camaraEspejo} from '../dist/camaraEspejo.js'

const origen=new T.Vector3(.74,2.55,134.6)
const escena=new T.Scene(),destino=new T.WebGLRenderTarget(4,4)
const matriz=new T.Matrix4()
let virtual,objetivo,rayos=0,vistas=0,errorMaximo=0
// Interceptar la cámara y el destino entregados al dibujante sin necesitar WebGL.
const renderer={
 setRenderTarget(t){objetivo=t},
 render(s,c){
  assert.equal(objetivo,destino)
  assert.equal(s,escena)
  virtual=c
 }
}

function comprobarRayo(camara,normal,x,y){
 // Rayo desde el ojo real a través de un píxel, intersectado con la fachada.
 const rayo=new T.Vector3(x,y,0).unproject(camara).sub(camara.position).normalize()
 const frente=-rayo.dot(normal)
 if(frente<=.01)return
 const altura=camara.position.clone().sub(origen).dot(normal)
 const vidrio=camara.position.clone().addScaledVector(rayo,altura/frente)
 // La ley de reflexión conserva la componente tangencial y cambia la normal.
 const salida=rayo.clone().addScaledVector(normal,2*frente)
 const objeto=vidrio.clone().addScaledVector(salida,12)
 const ndc=objeto.project(virtual)
 assert.ok(Math.abs(ndc.z)<1,'El objeto físico quedó fuera del recorte')

 // La cámara enviada al render debe ver el mismo objeto que la dirección
 // proyectada en el shader. El ojo reflejado invierte X y conserva Y.
 const q=new T.Vector4(salida.x,salida.y,salida.z,0).applyMatrix4(matriz)
 assert.ok(q.w>0)
 const error=Math.max(Math.abs(ndc.x-q.x/q.w),Math.abs(ndc.y-q.y/q.w))
 errorMaximo=Math.max(errorMaximo,error)
 assert.ok(error<1e-9,'La dirección del vidrio se desplaza respecto al objeto')
 assert.ok(Math.abs(ndc.x+.906*x)<1e-9,'El espejo debe invertir la horizontal')
 assert.ok(Math.abs(ndc.y-.906*y)<1e-9,'La altura del reflejo debe conservarse')

 // Medir perpendicularmente a la pared. El corte a 23 mm excluye el
 // vidrio y deja pasar los objetos que sobresalen hacia la calle.
 const z=distancia=>vidrio.clone().addScaledVector(salida,distancia/frente).project(virtual).z
 assert.ok(z(.022)<-1&&z(.024)>-1,'El recorte oblicuo no coincide con el vidrio')
 rayos++
}

function comprobarVista(camara,pintar,angulo,distancia,giro,inclinacion){
 const normal=new T.Vector3(Math.sin(angulo),0,Math.cos(angulo))
 camara.position.copy(origen).addScaledVector(normal,distancia)
 camara.rotation.set(inclinacion,giro+angulo,0,'YXZ')
 camara.updateMatrixWorld()
 virtual=objetivo=null
 pintar(normal,-normal.dot(origen),destino,matriz,true)
 assert.ok(virtual?.isPerspectiveCamera&&virtual!==camara)
 const reflejado=origen.clone().addScaledVector(normal,-distancia)
 assert.ok(reflejado.distanceTo(virtual.position)<1e-9,'El ojo virtual está descentrado')
 for(const x of [-.96,0,.9])for(const y of [-.965,0,.956])comprobarRayo(camara,normal,x,y)
 vistas++
}

const camara=new T.PerspectiveCamera(71,1,.085,17000)
const pintar=camaraEspejo(T,camara,renderer,escena)
// Reutilizar la cámara también al rotar el móvil y al cambiar de lente.
for(const fov of [71,83,86,91])for(const aspecto of [2.13,1.76,.48]){
 camara.fov=fov
 camara.aspect=aspecto
 camara.updateProjectionMatrix()
 for(const inclinacion of [-1,-.56,0,.56,1])
  for(const distancia of [.18,.45,2,9,17.9])
   for(const giro of [-1.39,-1.08,-.87,0,.56,.98,1.13,1.45])
    for(const angulo of [0,.4,1.9,2.9])
     comprobarVista(camara,pintar,angulo,distancia,giro,inclinacion)
}
// El centro del reflejo varía continuamente aun si el viewport redondea
// una dimensión hacia arriba. Comprobar ambos lados de más de 400 umbrales.
const normal=new T.Vector3(0,0,1)
camara.position.copy(origen).addScaledVector(normal,55)
camara.rotation.set(.14,.05,0,'YXZ')
camara.updateMatrixWorld()
const obj=origen.clone().add(new T.Vector3(8,15,20))
pintar(normal,-normal.dot(origen),destino,matriz,true)
const esperado=obj.clone().project(virtual)
for(let i=0;i<5000;i++){
 const w=83+i*.093,h=w*.561
 const x=Math.ceil(w),y=Math.ceil(h)
 pintar(normal,-normal.dot(origen),destino,matriz,true,w/x,h/y)
 const q=obj.clone().project(virtual)
 assert.ok(Math.abs((q.x+1)*x-(esperado.x+1)*w)<1e-9)
 assert.ok(Math.abs((q.y+1)*y-(esperado.y+1)*h)<1e-9)
}
// El mismo punto del cristal pasa del centro a los dos bordes de la
// pantalla. La textura del espejo debe conservar exactamente la misma matriz.
let anclados=0
function comprobarMarco(angulo,d,lado,alto){
 const n=new T.Vector3(Math.sin(angulo),0,Math.cos(angulo))
 const tangente=new T.Vector3(n.z,0,-n.x)
 const centro=new T.Vector3(1780.75,17.35,-2165.21)
 const u=tangente.dot(centro)
 const marco={l:u-11,r:u+11,b:centro.y-8,h:centro.y+8}
 camara.position.copy(centro).addScaledVector(n,d).addScaledVector(tangente,lado)
 camara.position.y+=alto
 let anterior
 for(const giro of [0,-.96,.96,-.56,.35]){
  camara.lookAt(centro)
  camara.rotateY(giro*Math.atan(1/camara.projectionMatrix.elements[0]))
  camara.updateMatrixWorld()
  assert.ok(Math.abs(centro.clone().project(camara).x)<1)
  pintar(n,-n.dot(centro),destino,matriz,true,.997,.993,marco)
  if(anterior)assert.ok(anterior.equals(matriz),'Al girar cambió la proyección de la fachada')
  anterior=matriz.clone()
  for(const x of [-11,0,11])for(const y of [-8,0,8]){
   const p=centro.clone().addScaledVector(tangente,x)
   p.y+=y
   const r=p.clone().sub(camara.position).normalize().reflect(n)
   const frente=r.dot(n)
   const q=new T.Vector4(r.x,r.y,r.z,0).applyMatrix4(matriz)
   assert.ok(q.w>0&&Math.max(Math.abs(q.x/q.w),Math.abs(q.y/q.w))<.925,
    'El borde de la ventana pierde el reflejo planar')
   const objeto=p.clone().addScaledVector(r,Math.max(12,.1/frente)).project(virtual)
   assert.ok(Math.abs(objeto.z)<1)
   const error=Math.max(Math.abs(objeto.x-q.x/q.w),Math.abs(objeto.y-q.y/q.w))
   errorMaximo=Math.max(errorMaximo,error)
   assert.ok(error<1e-8,'La textura no proyecta el objeto físico correcto')
   const z=h=>p.clone().addScaledVector(r,h/frente).project(virtual).z
   assert.ok(z(.022)<-1&&z(.024)>-1,'El corte debe seguir a la pared al girar')
   anclados++
  }
 }
}
for(const angulo of [0,.54,3.02,-1.78])
 for(const d of [.16,1.85,12,42,380])
  for(const lado of [-80,-11,0,8,42])
   for(const alto of [-23,0,8,26])
    comprobarMarco(angulo,d,lado,alto)
destino.dispose()
assert.ok(rayos>60000)
console.log('Cámara de espejo verificada',{vistas,rayos,anclados,errorMaximo})
