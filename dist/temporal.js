import * as T from './three.module.min.js'

// Cuatro posiciones centradas, en parejas opuestas. La rejilla de salida es
// fija. Sólo se desplaza la muestra con la que se rasteriza la vista principal.
const cuatro=[-.125,-.375, .125,.375, -.375,.125, .375,-.125]
// Ocho puntos de Halton (2, 3) para el historial largo del escritorio.
export const ocho=[0,-.166667, -.25,.166667, .25,-.388889, -.375,-.055556, .125,.277778, -.125,-.277778, .375,.055556, -.4375,.388889]
// Al reconstruir desde menos píxeles, cada píxel final necesita que alguna
// muestra le caiga cerca: 18 puntos de Halton repartidos en el píxel grande.
const halton=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r}
export const dieciocho=Array.from({length:18},(_,i)=>[halton(i+1,2)-.4635,halton(i+1,3)-.4671]).flat()
export function secuenciaTemporal(patron=cuatro){
 const posicion=new T.Vector3(),giro=new T.Quaternion()
 const vp=new T.Matrix4(),limpia=new T.Matrix4(),inversa=new T.Matrix4()
 const estado={valido:false,anterior:new T.Matrix4(),desvio:new T.Vector2()}
 const limite=Math.cos(16*Math.PI/180)
 let ancho,alto,luz,tiempo,paso=0,existe=false
 function invalidar(){existe=false}
 function usar(p=cuatro){if(patron!==p){patron=p;paso=0}}
 function preparar(cam,w,h,hora,ms){
  const ok=existe&&w===ancho&&h===alto&&hora===luz&&ms-tiempo<=300&&ms>=tiempo&&
   limpia.equals(cam.projectionMatrix)&&posicion.distanceToSquared(cam.position)<9&&
   Math.abs(giro.dot(cam.quaternion))>limite+1e-12
  estado.valido=ok
  // Reproyectar entre cámaras sin desvío evita un arrastre de la imagen
  // incluso con el jugador quieto. Multiplicar en doble precisión en CPU.
  if(ok)estado.anterior.multiplyMatrices(vp,cam.matrixWorld)
  else{estado.anterior.copy(cam.projectionMatrix);paso=0}
  limpia.copy(cam.projectionMatrix)
  inversa.copy(cam.projectionMatrixInverse)
  vp.multiplyMatrices(limpia,cam.matrixWorldInverse)
  posicion.copy(cam.position);giro.copy(cam.quaternion)
  ancho=w;alto=h;luz=hora;tiempo=ms;existe=true
  if(ok){
   estado.desvio.set(patron[paso],patron[paso+1])
   paso=(paso+2)%patron.length
  }else estado.desvio.set(0,0)
  return estado
 }
 function aplicar(cam){
  const m=cam.projectionMatrix
  m.elements[8]+=2*estado.desvio.x/ancho
  m.elements[9]+=2*estado.desvio.y/alto
  cam.projectionMatrixInverse.copy(m).invert()
 }
 function restaurar(cam){
  cam.projectionMatrix.copy(limpia)
  cam.projectionMatrixInverse.copy(inversa)
 }
 return {preparar,aplicar,restaurar,invalidar,usar}
}
