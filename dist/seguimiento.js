// La cámara conserva el azimut del jugador. La proyección se usa para
// componer el plano sin cambiar el lente al pasar de horizontal a vertical.
const {abs,atan,cos,exp,hypot,max,min,sin,tan}=Math
const limitar=(x,a,b)=>min(b,max(a,x))
const acercar=(actual,meta,rapidez,dt)=>actual+(meta-actual)*(1-exp(-rapidez*dt))
import {cine,LENTE} from './lente.js'
const LARGO=2.10/tan(LENTE.pie*Math.PI/360)
const radio=.22,paso=.28,distanciaMinima=1.22,distanciaTecho=.8

export function seguimiento(T,camera,bloqueo,altura,techo=()=>Infinity){
 const posicion=new T.Vector3()
 let hundimiento=0
 let holgura=LARGO,iniciado=false,suelo=0,distancia=0,hombro=0,mira=0,alcance=1,lateral=0

 // Barrido desde el avatar con el mismo índice que usa el movimiento a pie.
 // El radio solapa las muestras para que una pared delgada corte el recorrido.
 function barrer(x,z,dx,dz,ojos,alto){
  const longitud=hypot(dx,dz),n=Math.ceil(longitud/paso)
  for(let i=1;i<=n;i++){
   const t=i/n
   if(!bloqueo(x+dx*t,z+dz*t,radio,ojos+t*(alto-ojos)))continue
   let libre=(i-1)/n,tope=t
   for(let j=0;j<3;j++){
    const medio=(libre+tope)/2
    if(bloqueo(x+dx*medio,z+dz*medio,radio,ojos+medio*(alto-ojos)))tope=medio
    else libre=medio
   }
   return libre
  }
  return 1
 }

 function colocar(dt,p,estado){
  const {x,z,a,pitch}=p
  const fx=sin(a),fz=-cos(a),rx=-fz,rz=fx
  const lente=tan(camera.fov*Math.PI/360)/camera.zoom
  const avance=limitar(estado.velocidad/5.25,0,1)
  // En exploración el eje de la cámara atraviesa el centro del jugador.
  // Acercar la vista y despejar la retícula sólo al levantar el arma.
  const objetivo=estado.apuntar?1:0
  mira=iniciado?acercar(mira,objetivo,11,dt):objetivo
  // Con el lente cerrado la cámara baja a la altura de los hombros: se ve menos piso y más ciudad.
  const cerca=cine&&camera.aspect>=1?limitar((71-camera.fov)/16,0,1):0,cenital=(.255-.085*mira)*(1-cerca)+.155*cerca
  const inclinacion=limitar(pitch-cenital,-1.38,1.43)
  const pendiente=tan(atan((.68+.14*mira)*lente)-limitar(inclinacion,-.65,1.2))
  // Bajo techo la cámara no sube más que el cielo raso: se acerca por el
  // mismo eje, así el encuadre no cambia al entrar a un bus.
  const tope=min(3.75,techo()),cubierto=tope<3.7,minima=cubierto?distanciaTecho:distanciaMinima
  let deseada=(2.10-.59*objetivo+avance*.12)/lente
  if(cubierto&&pendiente>0)deseada=min(deseada,max(1.25,tope/pendiente))
  const perfil=objetivo*limitar(.34*lente*camera.aspect,.32/deseada,.40)
  // Amortiguar el contacto sin sacudir la retícula ni inclinar el horizonte.
  hundimiento=iniciado?max(hundimiento*exp(-10*dt),limitar(((estado.impactoSuelo||0)-2)*.018,0,.115)):0
  const saltoSuave=max(0,estado.salto+limitar(estado.vertical*.04,-.12,.12))-hundimiento*(1-mira)
  if(!iniciado){
   iniciado=true
   distancia=deseada;hombro=perfil;lateral=perfil;alcance=1
   suelo=estado.suelo+saltoSuave
  }
  distancia=acercar(distancia,deseada,9,dt)
  hombro=acercar(hombro,perfil,11,dt)
  // Un solo filtro en coordenadas del mundo. Al salir de una terraza,
  // la pérdida de apoyo se compensa en el mismo instante con el vuelo.
  suelo=acercar(suelo,estado.suelo+saltoSuave,estado.salto>0?13:17,dt)

  // El brazo de la cámara pasa sobre el respaldo o la reja al bajar.
  const bajar=estado.descenso||0
  const ojos=estado.suelo+estado.salto+1.64-bajar,alto=suelo+limitar(distancia*pendiente-bajar,.48,tope)
  const proyectar=l=>barrer(x,z,distancia*(rx*l-fx),distancia*(rz*l-fz),ojos,alto)
  let libre=proyectar(hombro),perfilLibre=hombro
  // Si la pared corta el brazo, estrechar el encuadre antes de acercar
  // demasiado el objetivo. Revisar el otro hombro solo en pasos angostos.
  if(libre<.88&&hombro>.008){
   for(const factor of [.45,0,-.8]){
    const opcion=hombro*factor
    const extendido=proyectar(opcion)
    if(extendido>libre+.12*abs(perfilLibre-opcion)){
     libre=extendido;perfilLibre=opcion
    }
    if(libre>=.97)break
   }
  }
  lateral=acercar(lateral,perfilLibre,14,dt)
  const limite=abs(lateral-perfilLibre)<.008?libre:proyectar(lateral)
  if(limite*distancia<minima&&libre>limite){
   lateral=perfilLibre
   alcance=libre
  }else{
   alcance=min(limite,acercar(alcance,limite,7,dt))
  }

  const fondo=distancia*alcance
  // Con una pared detrás no cabe la distancia del lente cerrado y el personaje llenaría la pantalla:
  // medir cuánto hay libre para que el lente se abra lo justo. Se mide siempre sobre el mismo largo; si no, oscila.
  if(cine&&camera.aspect>=1)holgura=alcance<.985||holgura<LARGO-.01?LARGO*barrer(x,z,-LARGO*fx,-LARGO*fz,ojos,suelo+limitar(LARGO*pendiente,.48,tope)):LARGO
  // Una cámara recortada o que se aleja de una pared también baja.
  // Comprobar el segmento real antes de mostrar la tercera persona.
  const bajo=suelo+limitar(fondo*pendiente-bajar,.48,tope)
  if(fondo<minima||alcance<.999&&
     barrer(x,z,fondo*(rx*lateral-fx),fondo*(rz*lateral-fz),ojos,bajo)<1){
   camera.position.set(x,estado.suelo+estado.salto+1.63-bajar-altura(x,z),z)
   camera.rotation.set(pitch,-a,0,'YXZ')
   return false
  }
  posicion.set(x+fondo*(rx*lateral-fx),0,z+fondo*(rz*lateral-fz))
  const piso=altura(posicion.x,posicion.z)
  // Los pies quedan al 84 % de la pantalla. Al apuntar se ve más torso.
  // A grandes ángulos se limita la altura para que no se hunda ni levite.
  posicion.y=max(.62,bajo-piso)
  camera.position.copy(posicion)
  camera.rotation.set(inclinacion,-a,0,'YXZ')
  return true
 }

 // Lo que falta para la distancia del lente cerrado, de 0 a 1.
 return {colocar,get holgura(){return holgura/LARGO},reiniciar(){iniciado=false}}
}
