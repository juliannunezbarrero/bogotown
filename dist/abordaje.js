import {giroDe,suave as entre} from './sentarse.js'
import {CAMIONES} from './puertaAuto.js'
const {sin,cos,hypot,atan2,min,PI}=Math
// Por dónde se llega: costado, rodeo para no atravesarlo y puesto.
const CARRO={puerta:1.3,rodeo:3.1,largo:-.15}
const MOTO={puerta:.45,rodeo:1.5,largo:-.165}
const BUS={puerta:2.04,adentro:.7,escalon:.55,duracion:1.8}
const esCamion=c=>CAMIONES.includes(c.real)
const medidas=c=>c.ride?MOTO:esCamion(c)?{puerta:1.6,rodeo:4.6,largo:-c.dimensiones.z}:CARRO
const SUBIDA=2.1,MONTADA=1.6,RITMO_BAJADA=1.2
const tramo=(t,desde,hasta)=>Math.max(0,min(1,(t-desde)/(hasta-desde)))
const suave=t=>t*t*(3-2*t)

export const seAborda=c=>!!c&&!c.avion&&!c.tm&&Math.abs(c.marcha||0)<.3

// Puntos del carro a su lado derecho (lado>0) y adelante (largo>0).
const punto=(c,lado,largo)=>({x:c.x+cos(c.a)*lado+sin(c.a)*largo,z:c.z+sin(c.a)*lado-cos(c.a)*largo})

export function rutaALaPuerta(p,c){
 const dx=p.x-c.x,dz=p.z-c.z,lado=dx*cos(c.a)+dz*sin(c.a),largo=dx*sin(c.a)-dz*cos(c.a)
 if(c.bus){
  // La puerta va a la derecha; desde el otro lado se rodea por la trompa.
  const z=c.bus.puerta,puerta=punto(c,BUS.puerta,z)
  return lado>1.3?[puerta]:[punto(c,-BUS.puerta,z+2.8),punto(c,BUS.puerta,z+2.8),puerta]
 }
 const m=medidas(c),puerta=punto(c,-m.puerta,m.largo)
 if(lado<0)return [puerta]
 const extremo=largo<0?-m.rodeo:m.rodeo
 return [punto(c,m.puerta+.2,extremo),punto(c,-m.puerta-.2,extremo),puerta]
}

export function crearAbordaje({p,entrar,abrirPuerta}){
 let carro=null,ruta=[],tiempo=0,subida=0,atasco=0,menor=Infinity,desde=null,puerta=null,bajando=false

 function cancelar(){puerta?.quitar();puerta=null;carro=null;ruta=[];subida=0;bajando=false}
 const duracion=()=>carro.bus?BUS.duracion:carro.ride?MONTADA:SUBIDA
 function empezarPuesto(){
  desde={x:p.x,z:p.z};puerta=abrirPuerta?.(carro)||null
  // Quien iba en la moto se quita antes de que aparezca el jugador sobre ella.
  if(carro.obj?.userData.rider)carro.obj.userData.rider.visible=false
 }
 // En el carro va de 0 (al volante) a 1 (afuera), al subir y al bajar.
 const afuera=()=>1-min(1,subida/duracion())
 const moverPuerta=()=>puerta?.mover(entre(afuera(),0,.14)*(1-entre(afuera(),.86,1)))
 // Bajarse es la misma maniobra al revés, desde el puesto hasta donde quedó el jugador.
 function bajar(c){
  const lado=seAborda(c)?(p.x-c.x)*cos(c.a)+(p.z-c.z)*sin(c.a):0
  if(!lado||(c.bus?lado<0:lado>0))return false
  cancelar();carro=c;bajando=true;subida=duracion()
  empezarPuesto();moverPuerta()
  return true
 }
 function terminar(){
  const c=carro
  cancelar();entrar(c)
 }
 function iniciar(c){
  if(!seAborda(c))return false
  carro=c;ruta=rutaALaPuerta(p,c);tiempo=atasco=subida=0;menor=Infinity;desde=null
  return true
 }
 // Devuelve hacia dónde correr, en los ejes de la cámara, mientras dura la maniobra.
 function controlar(dt,quiereMoverse){
  if(!carro)return null
  if(p.seat||quiereMoverse&&!subida||hypot(p.x-carro.x,p.z-carro.z)>(carro.bus?18:12)){cancelar();return null}
  if(subida){
   subida+=bajando?-dt*(carro.ride?1:RITMO_BAJADA):dt
   moverPuerta()
   if(bajando){if(subida<=0)cancelar()}
   else if(subida>=duracion())terminar()
   return {f:0,s:0,correr:false}
  }
  const meta=ruta[0],falta=hypot(meta.x-p.x,meta.z-p.z)
  tiempo+=dt
  if(falta<menor-.05){menor=falta;atasco=0}else atasco+=dt
  if(falta<(ruta.length>1?.55:.3)){
   ruta.shift();menor=Infinity;atasco=0
   if(!ruta.length){subida=dt;empezarPuesto()}
   return {f:0,s:0,correr:false}
  }
  if(atasco>.7||tiempo>7){terminar();return null}
  const rumbo=atan2(meta.x-p.x,p.z-meta.z)-p.a,freno=ruta.length>1?1:min(1,.3+falta)
  return {f:cos(rumbo)*freno,s:sin(rumbo)*freno,correr:falta>1.2}
 }
 function postura(){
  if(!subida||!carro)return null
  if(carro.ride){
   // Se cuadra junto al sillín; el resto del movimiento lo hace montar.js.
   const sz=carro.obj?.userData.puestos?.cadera[1]??-MOTO.largo,t=tramo(subida,0,MONTADA),llega=suave(tramo(subida,0,.25))
   // La sombra acompaña a la cadera cuando pasa de estar al lado a quedar sobre el sillín.
   const junto=punto(carro,-.42*(1-suave(tramo(t,.4,.78))),-sz)
   return {x:desde.x+(junto.x-desde.x)*llega,z:desde.z+(junto.z-desde.z)*llega,a:carro.a,montar:{obj:carro.obj,t}}
  }
  if(carro.bus){
   // Sube o baja el escalón caminando: k va de 0 (adentro) a 1 (en el andén).
   const k=1-min(1,subida/BUS.duracion),dentro=punto(carro,BUS.adentro,carro.bus.puerta),sale=suave(k)
   return {x:dentro.x+(desde.x-dentro.x)*sale,z:dentro.z+(desde.z-dentro.z)*sale,a:carro.a+(bajando?PI/2:-PI/2),
    velocidad:1.1,escalon:BUS.escalon*(1-suave(tramo(k,.15,.85)))}
  }
  const k=afuera(),silla=carro.sport?.46:esCamion(carro)?1.3:carro.suv?.68:.56,via=carro.sport?.806:carro.dimensiones?.x??.7
  // En el camión el puesto queda adelante, sobre la rueda.
  const adelante=esCamion(carro)?carro.dimensiones.z:0
  const asiento=punto(carro,-via+.33,-.1-adelante),sale=entre(k,.15,.85)
  return {x:asiento.x+(desde.x-asiento.x)*sale,z:asiento.z+(desde.z-asiento.z)*sale,a:carro.a+giroDe(k),
   coche:{obj:carro.obj,k,via,silla,adelante,fuera:desde}}
 }
 return {iniciar,bajar,cancelar,controlar,postura,get activo(){return !!carro}}
}
