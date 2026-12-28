// Reacción de conductores tras colisiones simples y múltiples.
// Algunos intentan escapar del choque maniobrando; otros prenden estacionarias,
// se bajan del vehículo y caminan a revisar los daños.

const {sin,cos,abs,min,max,hypot,atan2}=Math
const activos=new Set()
let secuencia=0

// Decide si el conductor intenta escapar o se baja a revisar los daños.
// En choques múltiples alterna ambos comportamientos para que la escena sea dinámica.
export function elegirReaccion(q,fuerza,multiples){
 const salud=q.salud??100
 if(salud<=25||q.bus||q.tm)return 'revisar'
 if(fuerza<2.1&&!multiples)return null
 const idx=(secuencia++)%5
 // ~40 % escapan en choques múltiples (o ~50 % si el golpe es moderado), el resto revisa daños.
 return (idx===1||idx===3)?'escapar':'revisar'
}

export function registrarChoqueConductor(q,{fuerza=0,multiples=false,origenX=q.x,origenZ=q.z}={}){
 if(!q||q.estacionado||q.bahia||q.tomado||q.ride||q.avion||q.reaccionChoque)return null
 const modo=elegirReaccion(q,fuerza,multiples)
 if(!modo)return null
 const estado={
  modo,
  fase:'espera',
  tiempo:0,
  espera:.65+((secuencia*37)%100)/140,
  origenX,
  origenZ,
  velocidad:0,
  reversa:0,
  bloqueos:0,
  pitoHecho:false
 }
 q.reaccionChoque=estado
 activos.add(q)
 return estado
}

export function limpiarReaccionChoque(q){
 if(!q)return
 activos.delete(q)
 q.reaccionChoque=null
 q.sinConductor=false
 q.estacionarias=false
}

function pasoLibre(q,x,z,a,piso,bloqueo,chocaPilar){
 const nivel=q.nivel||0
 if(piso&&!piso.permiteAuto(x,z,a,q))return false
 const r=.88,l=1.55,u=sin(a)*l,v=-cos(a)*l
 for(const t of [0,1,-1]){
  const X=x+t*u,Z=z+t*v
  if(bloqueo?.(X,Z,r,q,true,nivel,true))return false
  if(chocaPilar?.(X,Z,r,nivel))return false
 }
 return true
}

export function actualizarReaccionesChoque(dt,p,piso,{bajarConductor,pitar,ubicarAuto,bloqueo,chocaPilar}={}){
 if(!activos.size)return
 for(const q of [...activos]){
  const r=q.reaccionChoque
  if(!r||!q.obj?.visible||q===p?.seat||q.tomado){
   activos.delete(q)
   continue
  }
  r.tiempo+=dt
  const vGolpe=hypot(q.vxGolpe||0,q.vzGolpe||0)
  if(r.fase==='espera'){
   if(vGolpe>.55||r.tiempo<r.espera)continue
   if(r.modo==='revisar'){
    r.fase='revisando'
    q.estacionarias=true
    q.sinConductor=true
    bajarConductor?.(q.x,q.z,q.a,q.nivel||0,{revisar:q})
    activos.delete(q)
    continue
   }
   r.fase='escapando'
   r.tiempo=0
   if(!r.pitoHecho){
    r.pitoHecho=true
    pitar?.(q,q)
   }
  }
  if(r.fase==='escapando'){
   // Escapa durante ~4.5 s alejándose del punto del choque; si queda encerrado, baja a revisar.
   if(r.tiempo>4.8||(q.salud??100)<=20){
    r.fase='listo'
    q.estacionarias=true
    activos.delete(q)
    continue
   }
   // Calcular dirección de fuga alejándose del origen del impacto.
   const dx=q.x-r.origenX,dz=q.z-r.origenZ
   const deseado=hypot(dx,dz)>.3?atan2(dx,-dz):q.a
   const diff=atan2(sin(deseado-q.a),cos(deseado-q.a))
   let dir=r.reversa>0?-1:1
   const giro=max(-.55,min(.55,diff*dir))
   const objetivoV=dir>0?9.2:3.6
   r.velocidad+=(objetivoV-r.velocidad)*min(1,dt*2.4)
   const paso=r.velocidad*dt*dir
   const na=q.a+giro*dt*min(1.6,abs(r.velocidad)*.32)*dir
   const nx=q.x+sin(na)*paso,nz=q.z-cos(na)*paso
   if(pasoLibre(q,nx,nz,na,piso,bloqueo,chocaPilar)){
    r.bloqueos=0
    if(r.reversa>0)r.reversa=max(0,r.reversa-dt)
    if(ubicarAuto)ubicarAuto(q,nx,nz,na)
    else{q.x=nx;q.z=nz;q.a=na}
   }else{
    r.velocidad*=.2
    r.bloqueos+=dt
    if(r.reversa<=0&&r.bloqueos<.9)r.reversa=.75
    else if(r.bloqueos>1.6){
     // Atrapado en el trancón del choque: prende estacionarias y se baja a revisar.
     r.modo='revisar';r.fase='revisando'
     q.estacionarias=true;q.sinConductor=true
     bajarConductor?.(q.x,q.z,q.a,q.nivel||0,{revisar:q})
     activos.delete(q)
    }
   }
  }
 }
}
