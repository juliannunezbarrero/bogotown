// Lo que avanza con la cámara: el carro del jugador o su figura en tercera
// persona. Para el suavizado y la oclusión toda la imagen está quieta en la
// calle, y eso le negaba el histórico al carro (contorno dentado) y dejaba su
// sombra pegada al suelo por donde pasaba (una mancha que vibra). Con la caja
// del objeto y su movimiento de un cuadro a otro, cada píxel suyo encuentra el
// lugar donde estaba.
import * as T from './three.module.min.js'

export const propioGLSL=`
 uniform mat4 cajaPropio,anteriorPropio,anteriorHalo;
 uniform float marchaPropio;
 uniform vec4 marcoPropio;
 uniform vec3 haloPropio;`
export function propio(camera){
 const uniforms={cajaPropio:{value:new T.Matrix4()},anteriorPropio:{value:new T.Matrix4()},
  // La sombra del suelo alrededor. La de una figura no gira con ella.
  anteriorHalo:{value:new T.Matrix4()},marchaPropio:{value:0},
  // Rectángulo de pantalla (vacío si no hay nada) y margen de la sombra, en cajas.
  marcoPropio:{value:new T.Vector4(2,2,-2,-2)},haloPropio:{value:new T.Vector3(1,1,1)}}
 const ahora=new T.Matrix4(),antes=new T.Matrix4(),caja=new T.Matrix4(),m=new T.Matrix4()
 const pos=new T.Vector3(),giro=new T.Quaternion(),escala=new T.Vector3(),uno=new T.Vector3(1,1,1),v=new T.Vector3()
 const media=new T.Vector3(),centro=new T.Vector3(),halo=1.3
 const quieto=new T.Quaternion(),sinGiro=new T.Matrix4(),antesSinGiro=new T.Matrix4(),posAntes=new T.Vector3()
 let objeto=null,previo=null,figura=false
 function fijar(o,x,y,z,alto,z0=0,persona=false){
  objeto=o||null;figura=persona
  if(!o)return
  media.set(x,y,z);centro.set(0,alto,z0)
 }
 function preparar(estado){
  const {cajaPropio,anteriorPropio,anteriorHalo,marchaPropio,marcoPropio,haloPropio}=uniforms
  marcoPropio.value.set(2,2,-2,-2)
  if(!objeto){previo=null;return}
  objeto.matrixWorld.decompose(pos,giro,escala)
  ahora.compose(pos,giro,uno);sinGiro.compose(pos,quieto,uno)
  if(previo===objeto&&estado.valido){
   // vista de ahora → mundo → objeto → mundo de antes → imagen de antes
   anteriorPropio.value.copy(estado.anterior).multiply(camera.matrixWorldInverse).multiply(antes)
    .multiply(m.copy(ahora).invert()).multiply(camera.matrixWorld)
   if(figura)anteriorHalo.value.copy(estado.anterior).multiply(camera.matrixWorldInverse).multiply(antesSinGiro)
    .multiply(m.copy(sinGiro).invert()).multiply(camera.matrixWorld)
   else anteriorHalo.value.copy(anteriorPropio.value)
   // Con la figura quieta el suelo conserva toda su memoria, aunque gire la cámara.
   marchaPropio.value=Math.min(1,pos.distanceTo(posAntes)/.02)
   caja.copy(ahora).multiply(m.makeTranslation(centro)).multiply(m.makeScale(media.x,media.y,media.z))
   cajaPropio.value.copy(caja).invert().multiply(camera.matrixWorld)
   haloPropio.value.set(1+halo/media.x,1+.25/media.y,1+halo/media.z)
   // Rectángulo que cubre la caja con su halo. Si la cámara va dentro, todo.
   let x0=1,y0=1,x1=0,y1=0,dentro=false
   for(let i=0;i<8;i++){
    v.set(i&1?haloPropio.value.x:-haloPropio.value.x,i&2?haloPropio.value.y:-haloPropio.value.y,i&4?haloPropio.value.z:-haloPropio.value.z).applyMatrix4(caja).applyMatrix4(camera.matrixWorldInverse)
    if(v.z>-.2){dentro=true;break}
    v.applyMatrix4(camera.projectionMatrix)
    x0=Math.min(x0,.5+.5*v.x);x1=Math.max(x1,.5+.5*v.x);y0=Math.min(y0,.5+.5*v.y);y1=Math.max(y1,.5+.5*v.y)
   }
   if(dentro)marcoPropio.value.set(-1,-1,2,2)
   else marcoPropio.value.set(x0,y0,x1,y1)
  }
  previo=objeto;antes.copy(ahora);antesSinGiro.copy(sinGiro);posAntes.copy(pos)
 }
 return {uniforms,fijar,preparar}
}
