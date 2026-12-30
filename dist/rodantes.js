import {cierre} from './calzadaCerrada.js'
// Tráfico ligero. Los circuitos se comparten con los carros, pero cada piloto
// decide su velocidad y su posición lateral. El jugador conserva sus monturas.
import {entradaCilindro} from './impactos.js'
import {CAIDA,PASOS,ZANCADA} from './cicloviaPoses.js'
const {sin,cos,min,max,abs,hypot,sqrt,atan2,sign,floor,PI}=Math
const calles=[0,0,4,0,5,1,2,4,0,5,2,1,0]
let estreno=0 // revisión de la ciclovía ya aplicada
const consulta={listas:[[]],autos:[],cotas:new Float64Array(0),x:Infinity,z:Infinity}
function salida(q,p,fz,trazar,inicial){
 const n=q.salida??0
 q.salida=n+1
 // Alternar los accesos si el primero cae frente a la cámara o está ocupado.
 const r=q.circuito=calles[(q.turno+3*Math.floor(n/3))%calles.length]
 const distancia=fz>.45&&!inicial?171+(q.turno*11+n*17)%50:36+(q.turno*29+n*17)%113
 if(r===0)q.d=max(0,435-p.z-distancia)
 else if(r<3)q.d=max(0,(r===1?207+p.x:207-p.x)-distancia)
 else q.d=max(0,(r===4?205:296)-p.z-distancia)
 return trazar(q,q.d)
}
function obstruido(m,p,q,x,z,a){
 const u=sin(a),v=cos(a)
 for(const o of m.ligeros){
  if(o===q||!o.activo)continue
  const dx=o.x-x,dz=o.z-z
  if(abs(dx)>3||abs(dz)>3)continue
  if(abs(dx*v+dz*u)<1.03+.65*abs(sin(a-o.a))&&abs(dx*u-dz*v)<2.28)return true
 }
 if(abs(p.nivel||0)>.8)return false
 // A velocidad no se frena en seco antes de tocar: contra carros y buses decide `bloqueo`, que mide la carrocería.
 if(q.marcha>=MINIMA)return p.seat&&!p.seat.ride?false:contraJugador(p,q,x,z)
 const dx=p.x-x,dz=p.z-z
 return abs(dx*v+dz*u)<(p.seat?1.65:.86)&&abs(dx*u-dz*v)<(p.seat?(p.seat.semilargo??2.3)+1.25:1.63)
}
// Verificar el corredor completo antes de cambiar de línea. Las medidas son
// relativas al eje de la vía y se amplían para buses y vehículos atravesados.
function corredor(m,q,u,v,lado){
 for(const lista of [m.trafico,m.estacionados])for(const o of lista){
  const dx=o.x-q.x,dz=o.z-q.z
  if(abs(dx)>19||abs(dz)>19||o.obj?.visible===false||abs(o.nivel||0)>.9)continue
  const f=dx*u-dz*v,mitad=o.contorno?.largo??2.3
  if(f< -mitad-1.6||f>mitad+15)continue
  const l=q.lateral+dx*v+dz*u
  // Si ya llegó a la fila, puede abrirse despacio sin avanzar.
  const paso=q.marcha<1&&f>mitad+1.36?lado:q.lateral+(lado-q.lateral)*min(1,max(0,(f-mitad-1)/4.5))
  const ancho=(o.contorno?.ancho??.98)+.49+mitad*abs(sin(o.a-q.a))
  if(abs(l-paso)<ancho||abs(l-lado)<ancho)return false
 }
 for(const o of m.ligeros){
  if(o===q||!o.activo)continue
  const dx=o.x-q.x,dz=o.z-q.z,f=dx*u-dz*v
  if(f> -3&&f<5&&abs(q.lateral+dx*v+dz*u-lado)<1.1)return false
 }
 return true
}
// El jugador también es un obstáculo: el piloto frena si alcanza a verlo. Si se le atraviesa de cerca, no alcanza.
function frenarAnte(p,q,u,v){
 const c=p.seat
 if(c===q||abs((c?.nivel??p.nivel)||0)>.8)return Infinity
 return frenarEn(q,u,v,p.x,p.z,c?.a??p.a,c)
}
function frenarEn(q,u,v,x,z,a,c,margen=.5){
 const dx=x-q.x,dz=z-q.z,f=dx*u-dz*v,l=abs(dx*v+dz*u)
 if(f<=0||f>30)return Infinity
 const cruce=c?abs(sin(a-q.a)):0,largo=c?c.contorno?.largo??c.semilargo??2.3:.3,ancho=c?c.contorno?.ancho??.98:.3
 if(l>ancho+margen+cruce*largo)return Infinity
 const libre=f-(c?largo+(ancho-largo)*cruce:largo)-1.8
 return libre<.05?0:min(libre*1.44,sqrt(12*libre))
}
function objetivo(q,m,p){
 const u=sin(q.a),v=cos(q.a),bici=q.tipo==='bike'
 let tope=min(m.regular(q),bici?5.15+q.turno%3*.35:11.9+q.turno%5*.56,frenarAnte(p,q,u,v))
 let masCerca=17,centro=0,separacion=0,entre=false
 for(const o of m.trafico){
  const dx=o.x-q.x,dz=o.z-q.z
  if(abs(dx)>26||abs(dz)>26||!o.obj.visible||abs(o.nivel||0)>.9)continue
  const f=dx*u-dz*v,l=dx*v+dz*u
  if(f<0||abs(l)>5)continue
  const cruce=abs(sin(o.a-q.a)),ancho=(o.contorno?.ancho??.98)+.47
  const largo=o.contorno?.largo??o.semilargo??2.3
  if(abs(l)<ancho+cruce*largo){
   tope=min(tope,f-largo<1.74?0:min((f-largo-1.72)*1.44,sqrt(14*max(0,f-largo-1.72))))
   if(!bici&&f<masCerca&&cruce<.22&&(o.marcha||0)<6){
    masCerca=f;centro=q.lateral+l;separacion=ancho+.16
   }
  }else if(!bici&&abs(l)<2.65){
   entre=true;tope=min(tope,5.65+max(0,o.marcha||0)*.62)
  }
 }
 // Los estacionados que se meten en el carril se rodean como a un carro detenido; si no hay por dónde, se frena detrás. A los que
 // sólo quedan cerca del borde no se les hace caso.
 for(const o of m.estacionados){
  const dx=o.x-q.x,dz=o.z-q.z
  if(o===p.seat||abs(dx)>26||abs(dz)>26||o.obj?.visible===false||abs(o.nivel||0)>.9)continue
  const f=dx*u-dz*v,l=dx*v+dz*u,cruce=abs(sin(o.a-q.a)),ancho=(o.contorno?.ancho??.98)+.45,largo=o.contorno?.largo??2.3
  if(f<-largo-.7||f>26||abs(l)>=ancho+cruce*largo)continue
  if(f<17&&f<masCerca&&cruce<.22){masCerca=f;centro=q.lateral+l;separacion=ancho+.16}
  if(f>0)tope=min(tope,frenarEn(q,u,v,o.x,o.z,o.a,o,.45))
 }
 // Quien cruza o camina por la calzada también: si alcanza a verlo, frena.
 if(m.peatones)for(const o of m.peatones)if(abs(o.px-q.x)<16&&abs(o.pz-q.z)<16&&enPie(o,q))tope=min(tope,frenarEn(q,u,v,o.px,o.pz,0,null))
 if(!bici||separacion||q.hueco!=null){
  // Mantener la decisión durante la pasada para no oscilar entre espejos.
  if(m.reloj>=q.revisar){
   q.revisar=m.reloj+.16
   if(separacion){
    const signo=q.lado>=centro?1:-1
    for(const s of [signo,-signo]){
     const lado=centro+s*separacion
     if(lado<q.minimo||lado>q.maximo||abs(lado-q.lateral)>2.25)continue
     if(!corredor(m,q,u,v,lado))continue
     q.hueco=lado;q.hasta=m.reloj+1.25
     break
    }
   }else if(entre&&q.hueco!=null)q.hasta=m.reloj+.68
   else if(m.reloj>=q.hasta&&corredor(m,q,u,v,q.lado))q.hueco=null
  }
 }
 return tope
}
export const suave=t=>{t=min(1,max(0,t));return t*t*(3-2*t)}
function restaurar(q){
 const datos=q.obj.userData,piloto=datos.rider
 if(q.vuelco?.articulado)datos.articular(q.vuelco,0,0,0)
 piloto.position.set(0,0,0);piloto.rotation.set(0,0,0)
 q.vuelco=null;q.bloqueado=0;q.revisar=0
}
// ---- La caída del piloto. Sale con la velocidad que llevaba, vuela, se arrastra hasta que el pavimento lo frena, queda tendido, se
// levanta, camina hasta la montura, la alza y se vuelve a subir. Todo se decide una vez al caer; por cuadro sólo se evalúa.
const G=9.81,ROCE=6.5,SUELO=.202,ESPALDA=.15,ALZARSE=1.25,ANDAR=1.3,MONTAR=1.12
const sinMuro=(bloqueo,x,z,radio,excepto,nivel)=>!bloqueo(x,z,radio,excepto,true,nivel)
export function lanzar(q,r,bloqueo){
 const bici=q.tipo==='bike',u=sin(q.a),v=cos(q.a),nivel=q.nivel||0,h=q.obj.userData.cadera??.84
 // choques.js y los tiros dan el recorrido del chasis; de ahí sale la rapidez con que se separa el cuerpo.
 const rapidez=min(15,r.rapidez??r.dist/.42)
 let vy=r.altura<.05?.25:min(4.1,.75+.27*rapidez)
 // El costado por donde suelta el manubrio pesa menos cuanto más rápido iba.
 const lado=r.salto?0:max(.25,1.25-.08*rapidez)
 let vx=.85*rapidez*r.dx+lado*r.salida*v,vz=.85*rapidez*r.dz+lado*r.salida*u
 if(r.salto){
  // Por encima del capó sólo si hay dónde caer al otro lado; si no, se da contra el carro y cae al pie.
  vy=max(vy,3.7)
  const t=(vy+sqrt(vy*vy+2*G*(h-SUELO)))/G,D=.85*rapidez*t
  let cae=0
  for(let k=1.2;k>=.7&&!cae;k-=.1)if(sinMuro(bloqueo,q.x+k*D*r.dx,q.z+k*D*r.dz,.45,null,nivel))cae=k*D
  for(let d=.4;d<cae;d+=.4)if(!sinMuro(bloqueo,q.x+d*r.dx,q.z+d*r.dz,.3,r.salto,nivel))cae=0
  if(cae){vx=r.dx*cae/t;vz=r.dz*cae/t}
  else{r.salto=null;vy=1.2}
 }
 const V=hypot(vx,vz)||1e-6
 r.ux=vx/V;r.uz=vz/V;r.vh=V;r.vy=vy
 r.aire=(vy+sqrt(vy*vy+2*G*(h-SUELO)))/G
 r.frena=.6*V/ROCE
 r.quieto=r.aire+r.frena
 r.yace=max(bici?3.1:4.2,r.quieto+1.6)+(rapidez>10?1.6:0)
 // Hacia adelante y con vuelo da la voltereta y queda de espaldas; si no, cae sobre el hombro.
 const frente=r.ux*u-r.uz*v
 r.voltereta=frente>.6&&vy>=1.9
 r.rumbo=atan2(r.ux*v+r.uz*u,frente)
 if(!r.voltereta)r.rumbo=max(-.7,min(.7,abs(r.rumbo)>PI/2?0:r.rumbo))
 r.andado=0;r.llega=null;r.gesto={de:-1,a:CAIDA.tendido,k:0}
}
// Metros recorridos por la cadera a los t segundos de haber salido.
function recorrido(r,t){
 if(t<r.aire)return r.vh*t
 const s=min(r.frena,t-r.aire)
 return r.vh*r.aire+.6*r.vh*s-.5*ROCE*s*s
}
export function deslizarPiloto(q,r,bloqueo){
 if(r.parado||r.andado>=r.vh*r.aire&&r.t>r.quieto+.1)return
 const meta=recorrido(r,r.t),aire=r.t<r.aire
 let d=meta-r.andado
 const n=max(1,Math.ceil(d/.18));d/=n
 for(let i=0;i<n;i++){
  const x=r.px+d*r.ux,z=r.pz+d*r.uz
  // El carro que lo golpeó no lo frena, ni el que pasa volando por encima.
  const salvo=aire&&r.salto||r.auto,nivel=q.nivel||0
  // En el aire la cabeza va adelante: es lo primero que toca.
  if(!sinMuro(bloqueo,x,z,.32,salvo,nivel)||aire&&r.voltereta&&!sinMuro(bloqueo,x+.55*r.ux,z+.55*r.uz,.2,salvo,nivel)){r.parado=true;break}
  r.px=x;r.pz=z;r.andado+=d
 }
}
// Por dónde vuelve a pie: derecho o dando la vuelta a lo que haya en medio.
function libreAPie(bloqueo,x,z,X,Z,nivel){
 const l=hypot(X-x,Z-z),n=Math.ceil(l/.35)
 for(let i=1;i<=n;i++)if(!sinMuro(bloqueo,x+(X-x)*i/n,z+(Z-z)*i/n,.25,null,nivel))return false
 return true
}
function buscarVuelta(q,r,bloqueo){
 const u=sin(q.a),v=cos(q.a),nivel=q.nivel||0,{px:x,pz:z}=r
 const cerca=(x-q.x)*v+(z-q.z)*u<0?-1:1
 for(const lado of [cerca,-cerca]){
  const X=q.x+lado*.6*v,Z=q.z+lado*.6*u
  if(!sinMuro(bloqueo,X,Z,.25,null,nivel))continue
  let ruta=libreAPie(bloqueo,x,z,X,Z,nivel)?[x,z,X,Z]:null
  const l=hypot(X-x,Z-z)
  // Rodear: salir de lado, seguir paralelo y volver a entrar.
  if(l>.3)for(let d=.9;d<6.5&&!ruta;d+=.8)for(const s of [1,-1]){
   const ex=-s*d*(Z-z)/l,ez=s*d*(X-x)/l
   if(libreAPie(bloqueo,x,z,x+ex,z+ez,nivel)&&libreAPie(bloqueo,x+ex,z+ez,X+ex,Z+ez,nivel)&&libreAPie(bloqueo,X+ex,Z+ez,X,Z,nivel)){
    ruta=[x,z,x+ex,z+ez,X+ex,Z+ez,X,Z];break
   }
  }
  if(!ruta)continue
  r.ruta=ruta;r.largo=0;r.tramo=0;r.previo=0
  for(let i=2;i<ruta.length;i+=2)r.largo+=hypot(ruta[i]-ruta[i-2],ruta[i+1]-ruta[i-1])
  r.llega=r.yace+ALZARSE+r.largo/ANDAR
  return true
 }
 return false
}
function caminar(q,r,dt,bloqueo){
 const d=max(0,(r.t-r.yace-ALZARSE)*ANDAR),R=r.ruta
 if(!d)return
 let i=r.tramo,l=hypot(R[i+2]-R[i],R[i+3]-R[i+1])
 while(d>r.previo+l&&i+4<R.length){r.previo+=l;r.tramo=i+=2;l=hypot(R[i+2]-R[i],R[i+3]-R[i+1])}
 const k=l?min(1,(d-r.previo)/l):1,x=R[i]+(R[i+2]-R[i])*k,z=R[i+1]+(R[i+3]-R[i+1])*k
 if(!sinMuro(bloqueo,x,z,.22,null,q.nivel||0)){
  // Se le metió un carro: espera de pie y al rato busca otro camino.
  r.t-=dt;r.espera=(r.espera||0)+dt
  if(r.espera>1.5){r.espera=0;const antes=r.t;r.t=r.yace+ALZARSE;if(!buscarVuelta(q,r,bloqueo))r.t=antes}
  return
 }
 r.px=x;r.pz=z
}
// Giro más corto de a hasta b.
export const torcer=(a,b,k)=>a+atan2(sin(b-a),cos(b-a))*k
// El cuerpo en el aire y tendido, igual para el jugador (caidaJugador.js): deja en r su rumbo, cabeceo, ladeo, altura y pose.
// `h` es la altura de la cadera en el sillín.
export function volar(r,h){
 const {t,gesto}=r,suelo=r.voltereta?ESPALDA:SUELO
 r.cabeceo=r.ladeo=0
 if(t<r.aire){
  const k=t/r.aire
  r.alto=max(suelo,h+r.vy*t-G*t*t/2)
  r.guiño=r.rumbo*suave(k*1.6)
  if(r.voltereta)r.cabeceo=-1.5*PI*k
  else r.ladeo=-1.55*r.salida*suave((k-.05)/.95)
  gesto.de=-1;gesto.a=r.voltereta?CAIDA.tirado:CAIDA.tendido;gesto.k=suave(t/.24)
  return gesto.k
 }
 // Un rebote corto y luego el arrastre.
 const s=t-r.aire,bote=.07*min(1,r.vy/3)*max(0,1-s/.32)*abs(sin(PI*s/.16))
 r.alto=suelo+bote;r.guiño=r.rumbo
 if(r.voltereta)r.cabeceo=PI/2;else r.ladeo=-1.55*r.salida
 gesto.de=gesto.a=r.voltereta?CAIDA.tirado:CAIDA.tendido;gesto.k=0
 return 1
}
function animarPiloto(q,p,r,u,v,giro,apoyo){
 const datos=q.obj.userData,piloto=datos.rider,h=datos.cadera??.84,sz=datos.montura?.sillin[2]??0
 const pie=r.alturas?.[0]??.9,baja=r.alturas?.[1]??.5,{t,gesto}=r
 // Rumbo del cuerpo respecto a la montura, cabeceo, ladeo y altura de la cadera.
 let soltura=volar(r,h),{guiño,cabeceo,ladeo,alto}=r
 const alzarse=r.llega==null&&t<=r.yace?0:min(1,max(0,(t-r.yace)/ALZARSE)),suelo=r.voltereta?ESPALDA:SUELO
 const montar=r.llega==null?0:suave((t-r.llega)/MONTAR)
 if(alzarse>0){
  const a=suave(alzarse*1.8),b=suave((alzarse-.5)*2)
  cabeceo*=1-a;ladeo*=1-a
  alto=suelo+(baja-suelo)*a+(pie-baja)*b
  if(b>0){gesto.de=CAIDA.agachado;gesto.a=CAIDA.paso;gesto.k=b}else{gesto.a=CAIDA.agachado;gesto.k=a}
  // De pie mira hacia donde va a caminar.
  const R=r.ruta,i=r.tramo,X=R[i+2]-R[i],Z=R[i+3]-R[i+1]
  const meta=X*X+Z*Z>.01?atan2(X*v+Z*u,X*u-Z*v):0
  r.mira=r.mira==null?torcer(r.rumbo,meta,0):torcer(r.mira,meta,max(0,min(1,(t-r.visto)*4.5)))
  guiño=r.mira
 }
 r.visto=t
 if(alzarse===1){
  const d=(t-r.yace-ALZARSE)*ANDAR,f=max(0,min(r.largo,d))/(4*ZANCADA)*PASOS,i=floor(f)
  gesto.de=CAIDA.paso+i%PASOS;gesto.a=CAIDA.paso+(i+1)%PASOS;gesto.k=f-i
  if(montar>0){
   if(gesto.k>.5)gesto.de=gesto.a
   gesto.a=-1;gesto.k=montar;alto=pie+(h-pie)*montar+.12*sin(PI*montar)
   guiño=torcer(r.mira,0,montar);soltura=1-montar
  }
 }
 const lateral=((r.px-q.x)*v+(r.pz-q.z)*u)*(1-montar)
 const frente=((r.px-q.x)*u-(r.pz-q.z)*v)*(1-montar)
 // Deshacer el ladeo del chasis y aplicar rumbo, cabeceo y ladeo del cuerpo (cuaterniones, sin crear objetos).
 const cy=cos(-guiño/2),sy=sin(-guiño/2),cx=cos(cabeceo/2),sx=sin(cabeceo/2),cz=cos(ladeo/2),ss=sin(ladeo/2)
 const ax=cy*sx,ay=sy*cx,az=-sy*sx,aw=cy*cx
 const bx=ax*cz+ay*ss,by=ay*cz-ax*ss,bz=az*cz+aw*ss,bw=aw*cz-az*ss
 const gc=cos(-giro/2),gs=sin(-giro/2)
 const X=gc*bx-gs*by,Y=gc*by+gs*bx,Z=gc*bz+gs*bw,W=gc*bw-gs*bz
 piloto.quaternion.set(X,Y,Z,W)
 const co=cos(giro),si=sin(giro)
 piloto.position.set(co*lateral+si*(alto-apoyo)-(2*(X*Y-W*Z)*h+2*(X*Z+W*Y)*sz),
  -si*lateral+co*(alto-apoyo)-((1-2*(X*X+Z*Z))*h+2*(Y*Z-W*X)*sz),
  sz-frente-(2*(Y*Z+W*X)*h+(1-2*(X*X+Y*Y))*sz))
 // El piloto simple mueve sus vértices sólo cuando cambia de pose. No se crean huesos ni programas de sombreado.
 if(r.aterrizo&&t<=r.yace||soltura===0&&!r.articulado)return
 const d2=(q.x-p.x)**2+(q.z-p.z)**2,paso=d2<18**2?(p.movilidad.movil?1/20:1/30):1/12
 if(datos.articular&&(d2<38**2||r.articulado)&&(r.siguiente==null||t>=r.siguiente||t>=r.aire&&!r.aterrizo||soltura===0)){
  datos.articular(r,soltura,t<r.aire?sin(PI*t/r.aire)*.82:0,alzarse*(1-montar)*.4)
  r.articulado=soltura>0;r.siguiente=t+paso-.00001;r.aterrizo=t>=r.aire
 }
}
// Lanzada contra un árbol, un poste, un muro u otro carro: otro golpe con la velocidad que todavía traía.
function rematar(q,p,r,duracion,bloqueo){
 const v=2*r.dist/duracion*(1-min(1,r.t/duracion))
 if(!r.caida||v<2.4)return
 const x=q.x+.8*r.dx,z=q.z+.8*r.dz,solido=bloqueo(x,z,.6,null,false,q.nivel||0)===1
 q.obj.userData?.averiar?.({fuerza:v,frontal:abs(r.dx*sin(q.a)-r.dz*cos(q.a)),lado:r.lado})
 p.movilidad.estruendo={x,z,nx:-r.dx,nz:-r.dz,auto:!solido,fuerza:v,tipo:q.tipo}
}
// Dejar la ruta congelada durante la caída. El chasis desliza hasta
// detenerse, el piloto se separa y la montura se incorpora donde quedó.
function recuperar(q,p,dt,bloqueo,pose){
 const r=q.vuelco,bici=q.tipo==='bike',radio=bici?.34:.42
 const cuerpo=r.caida&&!r.parqueada
 if(cuerpo&&r.vh==null)lanzar(q,r,bloqueo)
 // La montura queda golpeada una sola vez por caída. Un empujón sin caerse no le hace nada.
 if(r.caida&&!r.golpeada){
  r.golpeada=true
  if(!r.tumbada)q.obj.userData?.averiar?.({fuerza:r.fuerza||0,frontal:abs(r.frontal||0),lado:r.lado})
 }
 r.t+=dt
 if(r.reposo&&(r.muerto||r.t<r.yace))return
 if(cuerpo&&!r.muerto&&r.t>r.yace&&r.llega==null&&!buscarVuelta(q,r,bloqueo)){
  // Sin paso hasta la montura sigue en el piso y vuelve a mirar en medio segundo.
  r.t=r.yace-.5
  if(r.reposo)return
 }
 const pausa=r.muerto||r.parqueada&&r.caida?Infinity:cuerpo?r.llega??Infinity:.42,levantar=r.caida?MONTAR:.34
 const u=sin(q.a),v=cos(q.a)
 const ocupado=(x,z,excepto)=>{
  for(let i=-1;i<=1;i++)if(bloqueo(x+i*u*.6,z-i*v*.6,radio,excepto,true,q.nivel||0))return true
  return false
 }
 const duracion=r.caida?(bici?.72:.87):.36
 const avance=r.dist*(1-(1-min(1,r.t/duracion))**2)
 while(r.recorrido<avance){
  const d=min(.16,avance-r.recorrido),x=q.x+d*r.dx,z=q.z+d*r.dz
  if(ocupado(x,z,r.auto)){rematar(q,p,r,duracion,bloqueo);r.dist=r.recorrido;break}
  q.x=x;q.z=z;r.recorrido+=d
 }
 if(cuerpo){if(r.llega==null)deslizarPiloto(q,r,bloqueo);else if(r.t<=r.llega)caminar(q,r,dt,bloqueo)}
 if(!r.reincorporado&&r.t>pausa&&(ocupado(q.x,q.z,null)||r.caida&&bloqueo(r.px,r.pz,.32,null,true,q.nivel||0))){
  r.t=pausa-.1
  if(r.reposo)return
 }
 const vuelta=suave((r.t-pausa)/levantar)
 if(vuelta===1){
  r.reincorporado=true
  // La que se estrelló sola siguió por su carril: continúa desde donde quedó.
  if(r.propia){q.d+=r.recorrido;restaurar(q);pose(q);return}
  const d=hypot(r.x-q.x,r.z-q.z)
  if(r.parqueada||d<.001){restaurar(q);pose(q);return}
  const k=min(1,1.5*dt/d),x=q.x+(r.x-q.x)*k,z=q.z+(r.z-q.z)*k
  if(!ocupado(x,z,null)&&!obstruido(p.movilidad,p,q,x,z,q.a)){q.x=x;q.z=z}
 }
 pose(q)
 const factor=(r.tumbada?1:suave(r.t/(r.caida?.44:.19)))*(1-vuelta)
 const giro=-r.lado*factor*(r.caida?1.46:.29)
 q.obj.rotation.z+=giro
 // El apoyo pasa de la cubierta al pedal o estribo y luego al manubrio.
 // Elevar el chasis antes de que toque el costado deja las ruedas en el aire.
 const s=abs(sin(giro)),c=cos(giro)
 const apoyo=max((bici?.31:.24)*(c-1),(bici?.16:.23)*s-.25*c,(bici?.31:.39)*s-.96*c)
 q.obj.position.y+=apoyo
 if(r.parqueada&&r.caida&&r.t>=duracion)r.quieta=true
 if(r.caida&&!r.parqueada){
  animarPiloto(q,p,r,u,v,giro,apoyo)
  r.reposo=r.t>=max(.95,r.quieto+.1)&&r.t<=r.yace
 }

}
// Bala o puño contra quien va en moto o bicicleta. Mismo contrato que
// tocarPeaton: {t,golpe(daño)}. Cualquier herida lo tumba; sin salud no se levanta.
export function tocarPiloto(m,x,y,z,tx,ty,tz,radio,bloqueo){
 const u=tx-x,v=ty-y,w=tz-z
 let t=Infinity,q
 for(const o of m.ligeros){
  if(!o.activo||!o.obj.visible||o.vuelco?.muerto)continue
  const r=o.vuelco,tendido=r?.yace??(o.tipo==='bike'?3.1:4.2),suelo=r?.caida&&r.t<tendido,aPie=r?.llega!=null&&r.t>tendido&&r.t<=r.llega
  // Mientras se monta otra vez va de un lado a otro: ahí no se le da.
  if(r?.caida&&!suelo&&!aPie&&r.t<(r.llega??tendido)+MONTAR)continue
  const h=entradaCilindro(x-(suelo||aPie?r.px:o.x),y-o.obj.position.y,z-(suelo||aPie?r.pz:o.z),u,v,w,(suelo?.55:.34)+radio,suelo?.6:1.72)
  if(h<=1&&h<t){t=h;q=o}
 }
 if(!q)return null
 let usado=false
 return {t,cabeza:!q.vuelco&&y+v*t-q.obj.position.y>1.42,golpe(daño){
  if(usado||!q.activo||q.vuelco?.muerto||!(daño>0))return
  usado=true
  const primera=(q.salud??100)===100,antes=q.vuelco
  q.salud=max(0,(q.salud??100)-daño)
  const muerto=q.salud===0
  if(antes?.caida&&antes.t<(antes.yace??(q.tipo==='bike'?3.1:4.2)))antes.muerto=muerto
  else{
   // Conserva parte de la marcha y cae hacia el lado contrario al tiro.
   const ex=sin(q.a),ez=-cos(q.a),L=hypot(u,w)||1,rodar=min(5,(q.marcha||0)*.6)
   const vx=ex*rodar+u/L*1.2,vz=ez*rodar+w/L*1.2,velocidad=hypot(vx,vz)||1
   const lado=vx*cos(q.a)+vz*sin(q.a)<0?-1:1
   let salida=lado
   if(bloqueo(q.x-ez*salida*1.3,q.z+ex*salida*1.3,.32,null,true,q.nivel||0))salida=-salida
   q.vuelco={auto:null,t:0,caida:true,muerto,dx:vx/velocidad,dz:vz/velocidad,dist:min(3.2,velocidad*.45),recorrido:0,
    x:antes?.x??q.x,z:antes?.z??q.z,lado,parqueada:false,salida,frontal:0,px:q.x,pz:q.z,desliz:0,altura:.04,fuerza:3,articulado:antes?.articulado}
   q.marcha=0;q.hueco=null
   // Iba a pie hacia la montura: cae donde estaba y ella sigue acostada.
   if(antes?.llega!=null&&antes.t<=antes.llega)Object.assign(q.vuelco,{px:antes.px,pz:antes.pz,lado:antes.lado,dist:0,rapidez:1.2,tumbada:true})
   m.registrarCaida?.(q,true)
  }
  return muerto?'bajaPeaton':primera?'peaton':'herida'
 }}
}
// La montura se estrella: contra el carro del jugador, contra el jugador a pie, contra otro vehículo o contra algo fijo que tenga justo al frente. Un
// frenazo a tiempo o un roce al cambiar de línea no tumban a nadie.
const MINIMA=3.8
function deFrente(q,x,z,X,Z,A,ancho,largo,centro){
 const u=sin(q.a),v=cos(q.a),dx=X-x,dz=Z-z
 if(dx*u-dz*v<=0)return false
 // La trompa (la rueda y el manubrio) contra la caja del otro.
 const px=x+.95*u-X,pz=z-.95*v-Z,U=sin(A),V=cos(A)
 return abs(px*V+pz*U)<ancho+.36&&abs(px*U-pz*V+centro)<largo+.34
}
function contraJugador(p,q,x,z){
 const c=p.seat
 return deFrente(q,x,z,p.x,p.z,c?.a??p.a,c?c.contorno?.ancho??(c.ride?.4:.98):.3,c?c.contorno?.largo??(c.ride?1:2.3):.3,c?.contorno?.centro??0)
}
function contraQue(m,p,q,x,z){
 const c=p.seat
 if(abs((c?.nivel??p.nivel)||0)<.8&&c!==q){
  if(contraJugador(p,q,x,z))return p
 }
 for(const lista of [m.trafico,m.estacionados])for(const o of lista){
  if(o===c||abs(o.x-x)>10||abs(o.z-z)>10||o.obj?.visible===false||abs(o.nivel||0)>.9)continue
  if(deFrente(q,x,z,o.x,o.z,o.a,o.contorno?.ancho??.98,o.contorno?.largo??2.3,o.contorno?.centro??0))return o
 }
 return null
}
function tumbar(m,q,dx,dz,rapidez,fuerza,dist,salto,bloqueo,solido=false){
 const u=sin(q.a),v=cos(q.a),giro=dx*v+dz*u,lado=abs(giro)>.1?sign(giro):q.turno%2?1:-1
 let salida=lado
 if(bloqueo(q.x+v*salida*1.3,q.z+u*salida*1.3,.32,null,true,q.nivel||0))salida=-salida
 q.vuelco={auto:null,salto,t:0,caida:true,muerto:false,dx,dz,dist,recorrido:0,x:q.x,z:q.z,lado,parqueada:false,salida,
  frontal:dx*u-dz*v,px:q.x,pz:q.z,altura:.2,fuerza,rapidez}
 q.marcha=0;q.hueco=null
 m.registrarCaida?.(q,true)
 // juego.js lo hace sonar y suelta las chispas.
 m.estruendo={x:q.x+.9*dx,z:q.z+.9*dz,nx:-dx,nz:-dz,auto:!solido,fuerza,tipo:q.tipo}
}
function estrellarse(m,p,q,x,z,bloqueo){
 const v=q.marcha
 if(v<MINIMA)return false
 const o=contraQue(m,p,q,x,z),u=sin(q.a),w=-cos(q.a)
 if(!o){
  // Un árbol, un poste, un muro o una cerca de obra justo delante de la rueda. El 2 es una cuadra sin cargar, no un golpe.
  if(v<(q.tipo==='bike'?MINIMA:5)||bloqueo(x+.72*u,z+.72*w,.41,null,false,0)!==1)return false
  tumbar(m,q,u,w,v,v,min(.35,v*.03),null,bloqueo,true)
  q.vuelco.propia=true
  return true
 }
 const va=o===p?(p.seat?p.v||0:0):o.marcha||0
 const cierreV=v-va*(sin(o.a)*u-cos(o.a)*w)
 // Entre ellos sólo cuentan los golpes fuertes: los roces al girar en un cruce los resuelven parando.
 if(cierreV<(o===p?MINIMA:7))return false
 const c=o===p?p.seat:o
 // Un carro bajo se puede pasar volando; un bus o un furgón no.
 const bajo=c&&!c.bus&&!c.tm&&(c.contorno?.largo??2.3)<2.65
 tumbar(m,q,u,w,v,cierreV,min(.6,v*.05),cierreV>=6.5&&bajo?c:null,bloqueo)
 q.vuelco.propia=true
 // Al jugador también le duele: juego.js se lo descuenta de la salud.
 if(o===p)m.atropello={fuerza:cierreV,tipo:q.tipo,dx:u,dz:w}
 return true
}
// El jugador en bicicleta o moto contra otra: el que iba montado también se cae. (x,z,a) es a donde quería avanzar.
export function embestir(m,p,x,z,bloqueo){
 const c=p.seat,U=sin(p.a),W=-cos(p.a),s=sign(p.v)||1
 for(const q of m.ligeros){
  if(!q.activo||q.vuelco||abs((q.nivel||0)-(c.nivel||0))>1)continue
  const dx=q.x-x,dz=q.z-z,l=hypot(dx,dz)
  if(l>2.4||(dx*U+dz*W)*s<=0)continue
  const ex=sin(q.a),ez=-cos(q.a),vx=p.v*U-(q.marcha||0)*ex,vz=p.v*W-(q.marcha||0)*ez
  const golpe=(vx*dx+vz*dz)/(l||1)
  if(golpe<MINIMA)continue
  const X=.6*vx+(q.marcha||0)*ex,Z=.6*vz+(q.marcha||0)*ez,V=hypot(X,Z)||1
  tumbar(m,q,X/V,Z/V,V,golpe,min(2.4,V*.25),null,bloqueo)
  return golpe
 }
 return 0
}
// Un peatón contra una moto o bicicleta: se caen los dos. `peatones` es la lista de vida.js, sólo adultos, la misma que ya usan los
// carros; los niños viven en otros módulos y nada de aquí los alcanza.
const enPie=(o,q)=>o.g?.visible&&!o.reaccion&&!(o.cobertura?.value<.25)&&abs((o.nivel||0)-(q.nivel||0))<1.1
function alFrente(lista,q,x,z,u,w){
 if(lista)for(const o of lista){
  const dx=o.px-x,dz=o.pz-z
  if(abs(dx)>2||abs(dz)>2)continue
  const f=dx*u+dz*w
  if(f>0&&f<1.24&&abs(dx*w-dz*u)<.52&&enPie(o,q))return o
 }
 return null
}
function derribar(m,o,q,x,z,u,w,v){
 // Sale empujado hacia adelante y hacia el lado por donde lo tocaron.
 const l=(o.px-x)*-w+(o.pz-z)*u,lado=l<0?-1:1,k=.35*lado,L=hypot(1,k),dx=(u-k*w)/L,dz=(w+k*u)/L
 const golpe={auto:q,t:0,caida:true,dx,dz,dist:min(3.6,.3+v*.22),recorrido:0,a:atan2(-dx,-dz),lado,fuerza:v*.8}
 if(o.atropellar)o.atropellar(golpe)
 else{o.reaccion=golpe;m.registrarCaida?.(o,false)}
}
function atropellar(m,q,x,z,a,bloqueo){
 const v=q.marcha,u=sin(a),w=-cos(a)
 if(v<3)return false
 const o=alFrente(m.peatones,q,x,z,u,w)??alFrente(m.armados,q,x,z,u,w)
 if(!o)return false
 derribar(m,o,q,x,z,u,w,v)
 // El cuerpo cede: el golpe es más blando que contra un carro y la montura sigue rodando un poco.
 tumbar(m,q,u,w,.8*v,.6*v,min(2,v*.16),null,bloqueo)
 q.vuelco.propia=true
 return true
}
// El jugador en moto o bicicleta contra quien camina. Devuelve la fuerza del golpe para juego.js.
export function arrollar(m,p,x,z){
 const c=p.seat,v=abs(p.v),s=sign(p.v),u=s*sin(p.a),w=-s*cos(p.a)
 if(v<3)return 0
 const o=alFrente(m.peatones,c,x,z,u,w)??alFrente(m.armados,c,x,z,u,w)
 if(!o)return 0
 derribar(m,o,c,x,z,u,w,v)
 p.golpeUrbano={tipo:'peaton',fuerza:v,parqueada:false,caida:true,x:o.px,z:o.pz,armado:!!o.atropellar}
 return v
}
export function circular(p,dt,fuera,iniciar,muestra,bloqueo,pose,trazar,inicial=false){
 const m=p.movilidad
 // Los autos permanecen quietos durante esta llamada. Los apoyos de cada
 // vehículo comparten candidatos, nunca el resultado de una colisión.
 consulta.x=Infinity;consulta.preparada=false
 const angulo=(p.a||0)+(p.aim||0),fx=sin(angulo),fz=-cos(angulo)
 const enVista=(dx,dz)=>dx*fx+dz*fz+8>hypot(dx,dz)*.45
 // Sin piloto, la montura queda en el suelo hasta que alguien la levante.
 if(m.monturas)for(const q of m.monturas)if(q.vuelco&&!q.vuelco.quieta)recuperar(q,p,dt,bloqueo,pose)
 for(const q of m.ligeros){
  if(q.activo){
   const dx=q.x-p.x,dz=q.z-p.z
   if(dx*dx+dz*dz>245**2||q!==p.seat&&cierre.dentro&&cierre.dentro(q.x,q.z)&&(estreno!==cierre.revision||dx*dx+dz*dz>70**2||!enVista(dx,dz))||!enVista(dx,dz)&&dx*dx+dz*dz>(q.fuera!==fuera?75:126)**2){
    if(q.vuelco)restaurar(q)
    q.activo=q.obj.visible=false;q.ruta=null
   }
  }
  if(q.vuelco?.muerto&&q.activo){
   // Quien no se levanta queda ahí mientras se vea; después se libera la vía.
   const dx=q.x-p.x,dz=q.z-p.z
   if(q.vuelco.t>20&&!enVista(dx,dz)){restaurar(q);q.activo=q.obj.visible=false;q.ruta=null}
  }
  if(q.vuelco){recuperar(q,p,dt,bloqueo,pose);continue}
  const nuevo=!q.activo,bici=q.tipo==='bike'
  if(nuevo){
   q.espera-=dt
   if(!inicial&&q.espera>0)continue
   q.espera=.24+(q.turno%5)*.054;q.fuera=fuera
   if(!(fuera?iniciar(q,p,inicial):salida(q,p,fz,trazar,inicial)))continue
   q.obj.userData?.reparar?.()
   q.salud=100;q.lateral=q.lado;q.marcha=0;q.hueco=null;q.hasta=q.revisar=q.bloqueado=0
   q.ambarX=undefined;q.hastaRojo=Infinity
  }
  if(!nuevo&&q.marcha===0&&q.bloqueado>m.reloj)continue
  // Con la horquilla torcida se va despacio.
  const tope=nuevo?0:objetivo(q,m,p)*(1-.45*(q.obj.userData?.averia?.frente??0))
  if(!nuevo&&tope===0&&q.marcha===0&&q.hueco==null)continue
  q.marcha=min(q.marcha+dt*(bici?1.84:5.1),max(tope,q.marcha-dt*8.4))
  if(q.enFila)q.marcha=min(q.marcha,tope)
  const d=q.d+min(q.marcha*dt,q.hastaRojo??Infinity)
  if(!nuevo&&!(q.fuera?muestra(q,d):trazar(q,d))){
   if(hypot(q.x-p.x,q.z-p.z)>58&&!enVista(q.x-p.x,q.z-p.z)){q.activo=q.obj.visible=false;q.ruta=null}
   else q.marcha=0
   continue
  }
  const meta=min(q.maximo,max(q.minimo,q.hueco??q.lado))
  const paso=dt*(bici?.87:min(2.12,.65+q.marcha*.28))
  const lado=q.lateral+min(paso,max(-paso,meta-q.lateral))
  const a=q.A,u=sin(a),v=cos(a),x=q.X+v*lado,z=q.Z+u*lado
  if(nuevo&&hypot(x-p.x,z-p.z)<(inicial?9:155)&&(inicial||enVista(x-p.x,z-p.z)))continue
  // En la ciclovía la gente es otra: ni motos ni bicicletas del tráfico.
  if(cierre.dentro&&cierre.dentro(x,z)&&(nuevo||!cierre.dentro(q.x,q.z))){q.marcha=0;q.bloqueado=m.reloj+.12;continue}
  if(!nuevo&&atropellar(m,q,x,z,a,bloqueo)){recuperar(q,p,dt,bloqueo,pose);continue}
  if(obstruido(m,p,q,x,z,a)||bloqueo(x,z,.43,null,true,0,false,consulta)||bloqueo(x+.72*u,z-.72*v,.41,null,true,0,false,consulta)||
      (nuevo||lado!==q.lateral)&&bloqueo(x-.75*u,z+.75*v,.42,null,true,0,false,consulta)){
   if(!nuevo&&estrellarse(m,p,q,x,z,bloqueo)){recuperar(q,p,dt,bloqueo,pose);continue}
   q.marcha=0;q.bloqueado=m.reloj+.12;continue
  }
  if(nuevo){
   q.px=q.pz=null;q.estrenado=q.activo=q.obj.visible=true;q.marcha=bici?3:5
  }
  const giro=nuevo?0:sin(a-q.a)
  const inclinacion=(lado-q.lateral)/max(.01,dt)
  q.x=x;q.z=z;q.a=a;q.d=d;q.lateral=lado
  pose(q)
  q.obj.rotation.z-=min(.27,max(-.27,giro*q.marcha/max(.01,dt)*.068+inclinacion*.063))
 }
 estreno=cierre.revision
}
