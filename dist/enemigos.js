// Enemigos de las misiones y policías. Cada uno es una persona realista de
// calle/ con las animaciones del jugador y un arma; reciben bala por el mismo
// rayo que los peatones y le disparan al jugador cuando lo tienen cerca. Los
// que persiguen (policía) caminan o corren hacia él; los demás se plantan.
import {entradaCilindro} from './impactos.js'
import {protagonista,PERSONA} from './protagonista.js'
import {ARMAS} from './arsenal.js'
import {tr} from './idioma.js'
import {blocked} from './control.js'
import {sueloDePie,lista as personajes} from './personajes.js'

const ALCANCE=34
const {sin,cos,atan2,min,max,abs,exp,sqrt,PI}=Math
const paso=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const envolver=a=>atan2(sin(a),cos(a))
const limitar=(x,a)=>max(-a,min(a,x))

// Personas por papel (capturas en source/personas/capturas). Matones con ropa
// de calle: sin oficina formal, sin adultos mayores y sin dejar al único afro de
// villano (GUIA_BOGOTA: ningún oficio estereotipado).
const MATONES=['hombre17','repartidor01','hombre07','obrero01']
const PAPEL={Celador:'vigilante01','Policía':'policia01'}
// Otros jugadores (multijugador.js): gente joven de calle, escogida por su id
// y nunca con la persona del jugador local; si ya la tiene otro de la sala,
// la siguiente libre. Un solo afro de ocho, cerca del reparto de la guía
// (afro 3-5 % de la gente en Bogotá).
const CIVILES=['hombre17','hombre07','hombre04','mujer07','mujer14','mujer11','obrero01','repartidor01']
export function personaJugador(id,usadas=new Set()){
 const lista=CIVILES.filter(c=>c!==PERSONA),n=semilla(id)
 for(let i=0;i<lista.length;i++)if(!usadas.has(lista[(n+i)%lista.length]))return lista[(n+i)%lista.length]
 return lista[n%lista.length]
}
export function semilla(s){
 let h=2166136261
 for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619)
 return h>>>0
}

// Huesos del avatar, cuando ya cargó.
function huesos(av){
 if(av.huesos)return av.huesos
 const H=n=>av.raiz.getObjectByName?.(n)
 if(!H('Hips'))return null
 const lados=['L','R'].map((s,i)=>{
  const mano=H('Hand_'+s),d=mano.position
  return {k:i?-1:1,muslo:H('UpperLeg_'+s),tibia:H('LowerLeg_'+s),pie:H('Foot_'+s),h:H('UpperArm_'+s),c:H('LowerArm_'+s),mano,
   eje:d.clone().set(-d.y,d.x,0).normalize(),A:H('LowerLeg_'+s).position.length(),B:H('Foot_'+s).position.length()}
 })
 const cuerpo={cadera:H('Hips'),espalda:H('Spine'),torso:H('Chest'),cuello:H('Neck'),cabeza:H('Head'),lados}
 // Puntos que no deben quedar bajo el piso al caer, con su radio en metros.
 cuerpo.puntos=[[cuerpo.cabeza,.11],[cuerpo.cuello,.07],[cuerpo.torso,.13],[cuerpo.espalda,.12],[cuerpo.cadera,.12],
  ...lados.flatMap(l=>[[l.mano,.04],[l.c,.05],[l.tibia,.06],[l.pie,.06]])]
 cuerpo.v=av.raiz.position.clone();cuerpo.w=cuerpo.v.clone()
 return av.huesos=cuerpo
}

// Giro del tronco hacia donde apunta (rumbo relativo, radianes): lo reparten
// la espalda y el pecho; los brazos y el arma van con el pecho.
export function torcer(av,t){
 const h=t&&huesos(av)
 if(!h)return
 h.espalda.rotateY(-.45*t);h.torso.rotateY(-.55*t)
}

// Sitio libre para caer: sin paredes ni carros.
export const libreParaCaer=(x,z)=>!blocked(x,z,.25,null,true)

// Caída al morir. Elige hacia dónde caer sin atravesar paredes ni carros:
// de espaldas (dos de cada tres) o de frente; si no hay sitio, girando de
// lado; si tampoco, se desploma donde está. a es el rumbo del cuerpo.
export function iniciarCaida(x,z,a,libre,n=0){
 const atras=n%3?1:-1
 for(const [lado,giro] of [[atras,0],[-atras,0],[1,PI/2],[1,-PI/2]]){
  const r=a+giro+(lado>0?PI:0),ux=sin(r),uz=-cos(r)
  if([.6,1.1,1.6].every(s=>libre(x+ux*s,z+uz*s)))return {t:0,th:.03,w:lado>0?.55:.35,lado,giro,max:PI/2-.03,choques:0,quieto:false}
 }
 return {t:0,th:.02,w:.2,lado:1,giro:0,max:.32,choques:0,quieto:false}
}
// Pose de la caída encima de la del avatar (llamar después de av.actualizar):
// 1) en 0,25 s ceden las rodillas (~90°), baja la cadera y se vence el tronco;
// 2) el cuerpo cae como un péndulo invertido (θ''=g/L·sen θ), acelerando;
// 3) choca con el piso, rebota un poco y queda tendido con los brazos sueltos.
// La raíz se levanta lo justo para que nada quede bajo el piso real (pisoEn).
export function posarCaida(av,c,dt,suelo,pisoEn){
 const h=huesos(av),m=av.medidas
 if(!h||!m?.cadera||c.quieto)return
 c.t+=dt
 const ceder=paso(c.t/.25)
 const L=max(.45,.55*(m.coronilla||1.75)-.25*ceder)
 for(let i=0;i<4;i++){
  const d=dt/4
  c.w+=9.8/L*sin(c.th)*d;c.th+=c.w*d
  if(c.th>=c.max){c.th=c.max;c.w=c.w>1.2&&c.choques<2?-c.w*.16:0;c.choques++}
  if(c.th<.02){c.th=.02;c.w=max(0,c.w)}
 }
 const tendido=paso((c.th-.45)/(c.max-.45)),vuelo=c.max>1?sin(PI*min(1,c.th/c.max)):0
 // Rodillas y cadera. De espaldas se sienta: el pie queda bajo la cadera
 // (muslo a la mitad del ángulo). De frente se arrodilla: muslo casi vertical
 // y canilla hacia atrás, y el tronco se va de frente sobre las rodillas.
 const frente=c.lado<0
 const kappa=(frente?1.75*(1-.7*tendido):1.55*(1-.6*tendido))*ceder,phi=kappa*(frente?.12:.5),[l0]=h.lados
 h.cadera.position.y=m.cadera-l0.A*(1-cos(phi))-l0.B*(1-cos(kappa-phi))
 for(const l of h.lados){
  l.muslo.rotation.set(-phi,0,l.k*.07*tendido)
  l.tibia.rotation.set(kappa,0,0)
  l.pie.rotation.set(phi-kappa+.45*tendido,0,0)
  l.h.rotation.set((frente?1.1:.85)*vuelo+.12*tendido,0,l.k*(-.61+.5*tendido),'XZY')
  l.c.quaternion.setFromAxisAngle(l.eje,-(.22+.4*vuelo))
  l.mano.rotation.set(0,0,0)
 }
 const encorvar=.42*ceder*(1-.85*tendido)*(frente?1.4:1)
 h.espalda.rotateX(encorvar*.55);h.torso.rotateX(encorvar*.45)
 h.cabeza.rotateX(.3*ceder*(1-tendido)-(frente?.2:0)*tendido)
 h.cabeza.rotateY((frente?1.1:.45)*tendido*(c.giro<0?-1:1))
 const r=av.raiz
 r.rotation.order='YXZ';r.rotation.x=-c.th*c.lado
 r.position.y=suelo;r.updateMatrixWorld(true)
 let falta=0
 for(const [o,radio] of h.puntos){
  o.getWorldPosition(h.v)
  falta=max(falta,pisoEn(h.v.x,h.v.z)+radio-h.v.y)
 }
 // Puntas de los dedos: 13 cm más allá de la muñeca, siguiendo el antebrazo.
 for(const l of h.lados){
  const codo=l.c.getWorldPosition(h.w)
  l.mano.getWorldPosition(h.v)
  h.v.addScaledVector(codo.sub(h.v).normalize(),-.13)
  falta=max(falta,pisoEn(h.v.x,h.v.z)+.025-h.v.y)
 }
 r.position.y=suelo+falta
 if(c.t>1.6&&c.choques&&!c.w)c.quieto=true
}

export function enemigos({T,scene,p,altura,salud,alDisparar,alGolpear,despejado=()=>true,objetivoY}){
 // Avatares guardados para reutilizar, por persona: un policía nunca
 // reaparece con el cuerpo de un enemigo.
 const lista=[],trazos=[],reserva=new Map()
 function avatar(persona){
  const av=reserva.get(persona)?.pop()
  if(!av)return protagonista(T,scene,{persona})
  scene.add(av.raiz)
  return av
 }
 // El patrullero se carga desde ya: el primero que se baja de una patrulla
 // no espera la descarga de su modelo sin cuerpo.
 const patrullero=protagonista(T,scene,{persona:'policia01'})
 scene.remove(patrullero.raiz);reserva.set('policia01',[patrullero])
 // Persona estable por enemigo: la que pide la misión; la del personaje con
 // el mismo nombre si ya habló con el jugador (El Mono); la de su oficio; o un
 // matón escogido por nombre y lugar, sin repetir dentro del mismo grupo.
 function elegir(datos){
  if(datos.persona)return datos.persona
  const visto=personajes.find(q=>q.nombre===datos.nombre&&q.persona)
  if(visto)return visto.persona
  if(PAPEL[datos.nombre])return PAPEL[datos.nombre]
  const grupo=new Set(lista.filter(e=>Math.hypot(e.x-datos.x,e.z-datos.z)<30).map(e=>e.persona))
  const n=semilla(datos.nombre+'|'+datos.x+'|'+datos.z)
  for(let i=0;i<MATONES.length;i++){
   const clave=MATONES[(n+i)%MATONES.length]
   if(!grupo.has(clave))return clave
  }
  return MATONES[n%MATONES.length]
 }
 const linea=new T.LineBasicMaterial({color:0xffb08a,transparent:true,opacity:.9})
 const v=new T.Vector3()
 const alto=e=>e.av.medidas?.coronilla??1.75
 const piso=(x,z)=>sueloDePie(altura,x,z)

 function etiqueta(nombre,color='#ff6b5c'){
  const c=document.createElement('canvas');c.width=256;c.height=64
  const x=c.getContext('2d')
  x.font='bold 32px system-ui';x.textAlign='center';x.textBaseline='middle'
  x.lineWidth=7;x.strokeStyle='#000c';x.strokeText(nombre,128,32);x.fillStyle=color;x.fillText(nombre,128,32)
  const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false,fog:false}))
  s.scale.set(1.5,.375,1);s.renderOrder=20
  return s
 }

 // datos: {nombre,x,z,arma:'glock17',vida:100,precision:1,persona?}
 function crear(datos){
  const arma=ARMAS.find(a=>a.id===datos.arma)||ARMAS[2]
  const persona=elegir(datos)
  const e={...datos,persona,arma,modelo:ARMAS.indexOf(arma),vidaMax:datos.vida||100,vida:datos.vida||100,
   av:avatar(persona),activo:false,caida:0,tumbo:null,ataque:-1,espera:1+Math.random(),a:0,vel:0,tor:0,lado:1,tag:etiqueta(datos.nombre,datos.color)}
  scene.add(e.tag)
  e.tag.visible=false
  lista.push(e)
  return e
 }
 function activar(e,si){
  e.activo=si;e.vida=e.vidaMax;e.caida=0;e.tumbo=null;e.ataque=-1;e.espera=1.2+Math.random();e.suelo=null
  e.ve=false;e.revisar=0;e.rastroX=p.x;e.rastroZ=p.z;e.esquiva=0;e.herido=0;e.cobertura=null
  e.vel=0;e.tor=0;e.giro=null;e.salir=null;e.atasco=0;e.mejor=Infinity
  if(e.av.raiz)e.av.raiz.rotation.x=0
  if(!si){e.av.actualizar(0,{visible:false});e.tag.visible=false}
 }
 const vivo=e=>e.activo&&e.vida>0

 // Mismo contrato que tocarPeaton: {t,golpe(daño)} con t en [0,1] del tramo.
 // Cilindro de radio .4 desde la suela hasta la coronilla de su persona.
 function tocar(x,y,z,tx,ty,tz,radio=0){
  let mejor=null
  const u=tx-x,v=ty-y,w=tz-z
  for(const e of lista){
   if(!vivo(e))continue
   const r=.4+radio,Y=e.suelo??altura(e.x,e.z)
   const t=entradaCilindro(x-e.x,y-Y,z-e.z,u,v,w,r,alto(e)+.03)
   if(t>1)continue
   if(!mejor||t<mejor.t)mejor={t,e}
  }
  if(!mejor)return null
  let usado=false
  return {t:mejor.t,golpe(daño,puno=0){
   if(usado||!vivo(mejor.e))return
   usado=true
   return golpear(mejor.e,daño,puno)
  }}
 }
 function golpear(e,daño,puno=0){
  if(!vivo(e)||!(daño>0))return
  const primera=e.vida===e.vidaMax
  e.vida=Math.max(0,e.vida-daño)
  e.herido=.45;e.puno=puno;e.revisar=0
  if(puno){
   const d=Math.hypot(e.x-p.x,e.z-p.z)||1,x=e.x+(e.x-p.x)/d*.28,z=e.z+(e.z-p.z)/d*.28
   if(libreParaCaer(x,z)){e.x=x;e.z=z}
  }
  e.rastroX=p.x;e.rastroZ=p.z
  alGolpear?.(e,e.vida===0,primera)
  e.espera=Math.min(e.espera,.35)
  if(!e.vida){e.caida=.001;e.tumbo=iniciarCaida(e.x,e.z,e.a,libreParaCaer,semilla(e.nombre+e.x));e.alMorir?.(e)}
  if(e.policia)return 'delito'
 }

 function trazo(x,y,z,tx,ty,tz){
  const g=new T.BufferGeometry().setFromPoints([new T.Vector3(x,y,z),new T.Vector3(tx,ty,tz)])
  const l=new T.Line(g,linea);scene.add(l);trazos.push({l,t:.1})
 }

 // Camina o corre hacia el jugador: acelera a ~3 m/s², corre lejos y baja a
 // trote al acercarse; frena antes del punto donde se planta. Rodea obstáculos
 // siguiendo siempre el mismo lado; si no avanza en 2,5 s cambia de lado.
 function perseguir(e,dt,d,dx,dz){
  let objetivo=0
  if(e.salir){
   // Bajándose de la patrulla: unos pasos hacia afuera de la puerta.
   e.salir.t-=dt
   const u=e.salir
   if(u.t<=0)e.salir=null
   else{e.vel=1.25;e.x+=u.ux*e.vel*dt;e.z+=u.uz*e.vel*dt;e.mov=atan2(u.ux,-u.uz);return}
  }
  if(e.cobertura){
   const c=e.cobertura
   c.t-=dt
   if(c.t<=0||!e.dispara?.()||salud.muerto)e.cobertura=null
   else{
    dx=c.x-e.x;dz=c.z-e.z;d=Math.hypot(dx,dz)||1e-3
    if(d>.18)objetivo=min(2.2,d*3)
   }
  }
  if(!e.cobertura&&e.persigue&&!salud.muerto){
   const parar=e.ve?(e.parar?.()??(p.seat?6:9)):.6
   // Caminan al acercarse y, de lejos, corren algo menos que el jugador.
   if(d>parar)objetivo=min(1.5+3.1*paso((d-24)/14),sqrt(4*(d-parar))+.3)
  }
  // Tras disparar, cambiar de posición lateralmente entre ráfagas.
  e.esquiva=max(0,e.esquiva-dt)
  if(!e.cobertura&&!salud.muerto&&e.persigue&&e.ve&&e.esquiva&&d>4&&d<16&&!objetivo){
   const lateral=dx;dx=-dz*e.lado;dz=lateral*e.lado;objetivo=1.65
  }
  const acel=objetivo>e.vel?3:4.5
  e.vel+=limitar(objetivo-e.vel,acel*dt)
  if(e.vel<.05&&!objetivo)e.vel=0
  if(!e.vel)return
  if(d<e.mejor-.5){e.mejor=d;e.atasco=0}
  else if((e.atasco+=dt)>2.5){e.lado=-e.lado;e.atasco=0;e.mejor=d}
  const s=e.vel*dt,ux=dx/d,uz=dz/d,l=e.lado
  for(const giro of [0,.6*l,1.2*l,1.9*l,2.5*l,-.6*l,-1.2*l,-1.9*l]){
   const c=cos(giro),n=sin(giro),mx=(ux*c-uz*n)*s,mz=(ux*n+uz*c)*s
   if(!blocked(e.x+mx,e.z+mz,.3,null,true)){e.x+=mx;e.z+=mz;e.mov=atan2(mx,-mz);return}
  }
  e.vel=0
 }

 // Rumbo del cuerpo: el de la marcha al moverse. Parado, gira el tronco hacia
 // el jugador (hasta ~34°) y los pies solo cuando hace falta: un paso de
 // pivote de hasta 57° en 0,3-0,5 s sobre un pie que no se mueve del piso,
 // mientras el otro se levanta y da la vuelta. Si falta más, otro paso.
 function orientar(e,dt,objetivo){
  const g=e.giro
  if(e.vel>.4){e.a+=envolver(e.mov-e.a)*(1-exp(-dt*8));e.giro=null}
  else if(g){
   g.t=min(g.T,g.t+dt)
   e.a=g.a0+g.d*paso(g.t/g.T)
   const c=cos(e.a),s=sin(e.a)
   // Raíz tal que el pie de apoyo quede donde estaba (izquierda (-c,-s), frente (s,-c)).
   e.x=g.px+c*g.lx-s*g.lz;e.z=g.pz+s*g.lx+c*g.lz
   if(g.t>=g.T)e.giro=null
  }else{
   const err=envolver(objetivo-e.a),h=abs(err)>.5&&huesos(e.av)
   if(h){
    // Girando a la derecha (rumbo creciente) se apoya el pie izquierdo.
    const i=err>0?0:1,P=h.lados[i].pie.getWorldPosition(v),c=cos(e.a),s=sin(e.a),dx=P.x-e.x,dz=P.z-e.z,d=limitar(err,1)
    // Recién activado, el cuerpo sigue donde quedó la última vez: pivotar sobre
    // ese pie lo mandaría lejos. Se espera al cuadro siguiente.
    if(dx*dx+dz*dz<1)e.giro={a0:e.a,d,t:0,T:.3+.18*abs(d),px:P.x,pz:P.z,lx:-c*dx-s*dz,lz:s*dx-c*dz,vuela:1-i}
   }
  }
  e.tor+=(limitar(envolver(objetivo-e.a),.6)-e.tor)*(1-exp(-dt*10))
 }
 // El pie que da la vuelta se levanta ~10 cm (cadera y rodilla).
 function levantarPie(e){
  const g=e.giro,h=g&&huesos(e.av)
  if(!h)return
  const s=sin(PI*g.t/g.T),l=h.lados[g.vuela]
  l.muslo.rotateX(-.32*s);l.tibia.rotateX(.62*s);l.pie.rotateX(-.12*s)
 }

 // Buscar resguardo a un paso, únicamente en las pausas largas. El mismo
 // tramo que protege al jugador determina si el lateral tiene cobertura.
 function cubrir(e,d){
  if(!e.persigue||d<5||d>22||e.espera<1)return
  const dx=(p.z-e.z)/d,dz=(e.x-p.x)/d
  for(const lado of [e.lado,-e.lado]){
   const x=e.x+dx*lado*1.35,z=e.z+dz*lado*1.35
   if(blocked(x,z,.32)||blocked((x+e.x)/2,(z+e.z)/2,.32))continue
   if(!despejado({x,z,suelo:piso(x,z)})){
    e.cobertura={x,z,t:min(e.espera,1.65)}
    return
   }
  }
 }
 function disparar(e,d,suelo){
  // Las automáticas tiran ráfagas cortas; las demás, un tiro y pausa
  e.espera=e.arma.auto?(Math.random()<.65?e.arma.cadencia*1.6:1.4+Math.random()*.8):Math.max(1.3,e.arma.cadencia*2.6)+Math.random()*.7
  if(e.policia&&!e.esquiva){e.lado=-e.lado;e.esquiva=.65;cubrir(e,d)}
  e.ataque=0;alDisparar?.(e.x,e.z,e.arma.id)
  const prob=Math.max(.1,.48-d*.012)*(p.seat?.5:1)*(e.precision??1)
  const acierto=Math.random()<prob,fallo=acierto?0:(Math.random()-.5)*2.4
  const tx=p.x+fallo,ty=(objetivoY?.()??piso(p.x,p.z)+(p.seat?.9:1.2))+(acierto?0:Math.random()),tz=p.z+fallo
  // Desde la boca del arma que tiene en la mano, o a la altura del hombro.
  const arma=e.av.raiz?.getObjectByName?.('Equipo en tercera persona')
  if(arma?.visible)arma.getWorldPosition(v)
  else v.set(e.x+sin(e.a)*.4,suelo+(e.av.medidas?.hombro??1.42),e.z-cos(e.a)*.4)
  const L=Math.hypot(tx-v.x,ty-v.y,tz-v.z)||1,boca=e.arma.clase===2?.5:.2
  trazo(v.x+(tx-v.x)/L*boca,v.y+(ty-v.y)/L*boca,v.z+(tz-v.z)/L*boca,tx,ty,tz)
  if(acierto)salud.dañar(e.arma.daño*.25,tr('Te dio {nombre}',{nombre:e.nombre}))
 }

 // Alternar las consultas de visión. La cadencia limita el coste en reposo
 // y el tiro vuelve a comprobar la cobertura en el cuadro exacto.
 let cursor=0
 function observar(e){
  e.ve=despejado(e)
  if(e.ve){e.rastroX=p.x;e.rastroZ=p.z}
  e.revisar=.22
 }
 function actualizar(dt){
  for(let i=0;i<lista.length;i++){
   cursor=(cursor+1)%lista.length
   const e=lista[cursor]
   if(vivo(e)&&!e.salir&&e.revisar<=0&&Math.hypot(p.x-e.x,p.z-e.z)<(e.policia?75:ALCANCE)){
    observar(e);break
   }
  }
  for(const e of lista){
   if(!e.activo)continue
   // Piso del andén o de la calzada, como el jugador; al subir el bordillo, suave.
   const pisoAhora=piso(e.x,e.z)
   e.suelo=e.suelo==null||Math.abs(pisoAhora-e.suelo)>1?pisoAhora:e.suelo+(pisoAhora-e.suelo)*(1-Math.exp(-dt*14))
   const suelo=e.suelo
   const dx=p.x-e.x,dz=p.z-e.z,d=Math.hypot(dx,dz)
   if(e.vida>0){
    if(e.ataque>=0){e.ataque+=dt/Math.max(e.arma.cadencia,.08);if(e.ataque>=1)e.ataque=-1}
    e.revisar-=dt;e.herido=max(0,e.herido-dt)
    if(d>=(e.policia?75:ALCANCE))e.ve=false
    const rx=e.ve?dx:e.rastroX-e.x,rz=e.ve?dz:e.rastroZ-e.z
    perseguir(e,dt,Math.hypot(rx,rz)||1e-3,rx,rz)
    orientar(e,dt,atan2(rx,-rz))
    if(e.ve&&d<ALCANCE&&!salud.muerto&&!e.salir&&(e.dispara?.()??true)&&(e.espera-=dt)<=0){
     observar(e)
     if(e.ve)disparar(e,d,suelo)
    }
   }else e.caida=Math.min(1,e.caida+dt*2)
   const c=e.tumbo
   e.tag.visible=e.vida>0&&(!e.policia||e.ve)
   e.tag.position.set(e.x,suelo+alto(e)+.55,e.z)
   // Tendido y quieto: la pose ya no cambia.
   if(c?.quieto)continue
   e.av.actualizar(dt,{x:e.x,y:suelo,z:e.z,a:c?e.a+c.giro*paso(c.t/.4):e.a,visible:true,velocidad:c?0:e.vel,salto:0,vertical:0,
    ataque:c?-1:e.ataque,arma:c?0:e.arma.clase,modelo:e.modelo,apuntar:!c&&!e.salir&&e.ve&&d<ALCANCE,pitch:0,combo:0})
   if(c)posarCaida(e.av,c,min(.1,dt),suelo,piso)
   else{
    if(e.av.raiz)e.av.raiz.rotation.x=0
    torcer(e.av,e.tor);levantarPie(e)
    if(e.herido){
     const s=sin(PI*e.herido/.45),torso=huesos(e.av)?.torso,cabeza=e.av.raiz?.getObjectByName?.('Head')
     torso?.rotateX(-.34*s);torso?.rotateY(-e.puno*.4*s)
     cabeza?.rotateX(-.55*s);cabeza?.rotateY(-e.puno*.65*s)
    }
   }
  }
  for(let i=trazos.length-1;i>=0;i--){
   const q=trazos[i];q.t-=dt
   if(q.t<=0){scene.remove(q.l);q.l.geometry.dispose();trazos.splice(i,1)}
  }
 }
 function quitar(e){
  const i=lista.indexOf(e)
  if(i<0)return
  activar(e,false)
  if(e.av.raiz){
   scene.remove(e.av.raiz)
   if(!reserva.has(e.persona))reserva.set(e.persona,[])
   reserva.get(e.persona).push(e.av)
  }
  scene.remove(e.tag);e.tag.material.map.dispose();e.tag.material.dispose()
  lista.splice(i,1)
 }
 return {crear,activar,tocar,golpear,actualizar,vivo,lista,quitar}
}
