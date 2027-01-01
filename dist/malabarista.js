// Malabarista de semáforo. Espera en el andén y, con el rojo, se para delante del primer carro detenido, lanza tres
// antorchas, toma un trago, bota una bocanada de fuego, pide plata por las ventanillas y se devuelve antes del verde.
// El sitio sale de movilidad.accesos: la línea donde de verdad frenan los carros.
// Es una de las personas en reposo de vendedores.js y hay uno solo a la vez.
import {T,scene,mobile,horaLocal} from './render.js'
import {calleCercana,bloqueo} from './espacio.js'
import {sueloDePie} from './personajes.js'
import {traffic} from './cars.js'
import {persona,vestir,soltar,animar,porVestir,brazo,rojoRestante} from './vendedores.js'
import {ALTO,CLAVAS,PULSO,VUELO,PASO,PRISA,BOCANADA,PIDE,MINIMO,MARGEN,azar,baile,clava,conMalabarista,pose,primero,enLinea,siguienteCarro,alOtroLado,regreso,metros,sigue} from './malabares.js'
import {fuego} from './fuego.js'
import {canal} from './volumen.js'
const {sin,cos,atan2,hypot,abs,min,max,floor,round,PI}=Math
const GENTE=mobile?['hombre20','hombre17']:['hombre20','hombre17','mujer07','mujer14','hombre05']
// Alcance en metros.
const LEJOS=mobile?60:95
// ?malabarista=1 lo saca en el cruce ancho más cercano sin esperar su turno, para probarlo.
const siempre=new URLSearchParams(globalThis.location?.search).get('malabarista')==='1'
const envolver=a=>atan2(sin(a),cos(a)),suave=v=>(v=max(0,min(1,v)),v*v*(3-2*v))
// Dónde esperar: en el andén derecho, a la altura de la línea. null si no hay, undefined si la cuadra aún carga.
function anden(l){
 for(let o=l.ancho-1;o<l.ancho+4;o+=.25)for(const s of [1,3,5]){
  const x=l.x-l.v*o-l.u*s,z=l.z+l.u*o-l.v*s
  if(calleCercana(x,z)[0]<.45)continue
  const b=bloqueo(x,z,.35,null,false)
  if(b===2)return
  if(!b)return {x,z}
 }
 return null
}
const INCLINA=.95,estadoPose={},estadoClava={},en=new T.Vector3(),matriz=new T.Matrix4(),giro=new T.Quaternion(),uno=new T.Vector3(1,1,1),angulos=new T.Euler(0,0,0,'YXZ')
// De la mano al centro de la antorcha, y del centro a la mecha.
const MANGO=.17,MECHA=.2
// Poses de un brazo para brazo(): [x, z, codo, y].
const SUELTO=[.05,0,.3,.02]
const doblar=(q,h,p)=>brazo(q,h?'L':'R',...p),entre=(a,b,w)=>a.map((v,i)=>v+(b[i]-v)*w)
function brazos(q,t){
 for(let h=0;h<2;h++){const o=pose(h,t,estadoPose);brazo(q,h?'L':'R',-.2-.5*o.sube,.06+.2*o.fuera,1.0+.5*o.sube,-.42+.4*o.fuera)}
}
const manoEn=(q,h,o=new T.Vector3())=>{q.manos[h].updateWorldMatrix(true,false);return q.g.worldToLocal(q.manos[h].getWorldPosition(o))}
// Pose que lleva la mano h a un punto del cuerpo. Se busca una sola vez, al vestirlo: cada persona mide distinto.
function alcanzar(q,h,punto,p=[-.7,.1,1.2,-.2]){
 const falla=p=>{doblar(q,h,p);return manoEn(q,h,en).distanceToSquared(punto)+.0006*(p[1]**2+p[3]**2)},tope=[[-2.2,.5],[-.5,.9],[.05,2.35],[-1.3,.6]]
 let mejor=falla(p)
 for(let paso=.4;paso>.02;paso*=.6)for(let i=0;i<4;i++)for(const s of [paso,-paso]){
  const o=p.slice();o[i]=max(tope[i][0],min(tope[i][1],o[i]+s));const f=falla(o)
  if(f<mejor){mejor=f;p=o}
 }
 return p
}
// Se miden una vez las manos donde lanzan y donde reciben: así la antorcha sale de una y llega a la otra.
function medir(q){
 q.manos=[q.mano,q.huesos.Hand_L]
 const donde=(h,t)=>{brazos(q,t);const v=manoEn(q,h);v.y+=MANGO*cos(INCLINA);v.z+=MANGO*sin(INCLINA);return v}
 q.g.updateWorldMatrix(true,false)
 q.lanza=[0,1].map(h=>donde(h,h*PULSO));q.recibe=[0,1].map(h=>donde(h,(h+VUELO-1)*PULSO))
 const b=q.boca=q.g.worldToLocal(q.huesos.Head.getWorldPosition(new T.Vector3()));b.y+=.045;b.z+=.1
 const cerca=(x,y,z)=>new T.Vector3(b.x+x,b.y+y,b.z+z)
 q.poses={trago:alcanzar(q,1,cerca(.05,-.1,.13)),aparte:alcanzar(q,0,cerca(-.42,-.42,.12)),
  soplo:alcanzar(q,0,cerca(-.1,-.2,.4)),pide:alcanzar(q,0,cerca(-.1,-.3,.46)),arriba:alcanzar(q,0,cerca(-.5,.3,.1)),abierto:alcanzar(q,1,cerca(.5,-.1,.15))}
}
// Las tres antorchas y la botella, con colores por vértice y un solo material.
function torno(partes,material,n,nombre){
 const pos=[],nor=[],col=[],c=new T.Color()
 for(const [r1,r0,y0,y1,color] of partes){
  const g=new T.CylinderGeometry(r1,r0,y1-y0,8,1).toNonIndexed();g.translate(0,(y0+y1)/2,0);c.setHex(color)
  pos.push(...g.attributes.position.array);nor.push(...g.attributes.normal.array)
  for(let i=0;i<g.attributes.position.count;i++)col.push(c.r,c.g,c.b)
  g.dispose()
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 const m=new T.InstancedMesh(g,material,n)
 m.name=nombre;m.castShadow=true;m.frustumCulled=false;m.visible=false
 scene.add(m)
 return m
}
export function malabarista({altura,compilar,contexto=()=>null}){
 let q=null,clavas=null,botella=null,llamas=null,repaso=0
 const sinAnden=new Set(),vecinos=[],bultos=[],yo={activo:false,x:0,z:0,nivel:0},puntas=Array.from({length:CLAVAS},()=>new T.Vector3()),antes=puntas.map(()=>new T.Vector3())
 let chispas=0,seguidas=false,jugador=null
 const marcha=a=>a===jugador?.seat?abs(jugador.v):a.marcha??1,meneo={},meneo2={}
 const fuerza=t=>suave((t-q.desde)/.7)
 // Dónde queda un punto medido en reposo cuando la cadera se balancea.
 function mecido(o,punto,t,b){
  baile(t,fuerza(t),b);const s=sin(b.ry),c=cos(b.ry)
  return o.set(punto.x*c+punto.z*s+b.x,punto.y-b.y,punto.z*c-punto.x*s)
 }
 const desdeMano=new T.Vector3(),haciaMano=new T.Vector3()
 function armar(){
  const material=new T.MeshLambertMaterial({vertexColors:true})
  clavas=torno([[.014,.02,-.28,-.26,0x1d1d1d],[.016,.016,-.26,-.04,0x1d1d1d],[.008,.008,-.04,.12,0xb9bcc0],[.026,.026,.11,.21,0x2b2119],[.012,.02,.21,.225,0x2b2119]],material,CLAVAS,'Antorchas')
  botella=torno([[.03,.03,-.09,.04,0xd9e4e6],[.012,.03,.04,.075,0xd9e4e6],[.013,.013,.075,.1,0x2b62b0]],material,1,'Botella')
  llamas=fuego(T,scene,mobile)
  for(const m of [clavas,botella,llamas.malla])compilar?.(m)?.catch?.(()=>{})
 }
 function quitar(){soltar(q.persona);q=null;yo.activo=false;if(clavas){clavas.visible=botella.visible=false;llamas.apagar()}}
 function buscar(p,m){
  if(horaLocal>=0&&(horaLocal<9||horaLocal>=21))return
  let mejor=null,d0=LEJOS
  for(const l of m.accesos??[]){
   const d=hypot(l.x-p.x,l.z-p.z)
   // Nadie se materializa pegado al jugador, y sólo donde llegan carros.
   if(d>d0||d<12||!(siempre?!l.peatonal&&!l.cruce?.salida&&l.ancho>=3:conMalabarista(l))||sinAnden.has(azar(l.x,l.z))||!primero(l,traffic,30))continue
   mejor=l;d0=d
  }
  if(!mejor)return
  const s=anden(mejor),semilla=azar(mejor.x,mejor.z)
  if(!s){if(s===null)sinAnden.add(semilla);return}
  const a=atan2(mejor.v,-mejor.u)
  q={l:mejor,...s,y:sueloDePie(altura,s.x,s.z),px:s.x,pz:s.z,ruta:[],estado:'andén',auto:null,carro:null,desde:0,hizo:false,pedidos:[],calculo:0,persona:persona(GENTE[(semilla>>>5)%GENTE.length],semilla,s.x,0,s.z,a,true)}
  q.persona.malabar=true;q.persona.alcance=LEJOS;q.persona.g.position.y=q.y
 }
 const pasar=(estado,t,ruta=[])=>{q.estado=estado;q.desde=t;q.ruta=ruta;q.plantado=false}
 const quieto=a=>marcha(a)<.15
 // El siguiente a quien pedirle desde (al, la). `uno`: ir, pedir y volver al andén; `falta`: lo mismo con otro más.
 function colecta(al,la){
  const {l}=q,c=siguienteCarro(l,vecinos,bultos,al,la,q.pedidos,quieto);if(!c)return null
  const uno=c.largo/PASO+PIDE+MARGEN+metros(...enLinea(l,c.v.al,c.v.la),regreso(l,bultos,c.v.al,c.v.la,q.x,q.z))/PRISA
  return {...c,uno,falta:uno+(vecinos.filter(quieto).length>q.pedidos.length+1?PIDE+2.4:0)}
 }
 const donde=()=>{const dx=q.px-q.l.x,dz=q.pz-q.l.z;return [-(dx*q.l.u+dz*q.l.v),dz*q.l.u-dx*q.l.v]}
 const irse=t=>pasar('vuelve',t,regreso(q.l,bultos,...donde(),q.x,q.z))
 function decidir(p,rojo,t){
  const {l}=q,alarma=q.persona.g.userData.alarma
  jugador=p
  vecinos.length=0
  for(const a of traffic)if(a.obj?.visible&&abs(a.x-l.x)<32&&abs(a.z-l.z)<32)vecinos.push(a)
  if(p.seat&&!p.seat.avion&&abs(p.seat.x-l.x)<32&&abs(p.seat.z-l.z)<32&&!vecinos.includes(p.seat))vecinos.push(p.seat)
  // Las motos se cuelan entre las filas: no son la primera de la fila, pero ocupan sitio.
  bultos.length=0;for(const a of vecinos)bultos.push(a)
  for(const o of p.movilidad.ligeros)if(o.activo&&abs(o.x-l.x)<32&&abs(o.z-l.z)<32)bultos.push(o)
  if(q.estado==='andén'){
   const c=rojo>10&&!alarma?primero(l,vecinos):null
   // Entre el carro y la línea, sin pasarse de ella: del otro lado cruza la gente.
   if(!c||marcha(c.a)>=.15||l.ancho-c.la>=7)return
   const s=min(c.frente-1.3,3),[x,z]=enLinea(l,s,c.la),ida=hypot(x-q.x,z-q.z)/PASO,cobro=colecta(s,c.la)
   // Sólo sale si alcanza a lanzar, a pedir y a devolverse.
   if(s>-2.4&&rojo>ida+MINIMO+(cobro?.uno??ida+PIDE+MARGEN)){q.auto=c.a;q.carro=c;q.al=s;q.hizo=q.pidio=false;q.pedidos.length=0;pasar('sale',t,[[x,z]])}
   return
  }
  if(q.estado==='vuelve')return
  const vuelta=metros(q.px,q.pz,regreso(l,bultos,...donde(),q.x,q.z))/PRISA
  if(marcha(q.auto)>.2||alarma||rojo<vuelta+1)return irse(t)
  if(q.estado==='malabar'){
   const cobro=colecta(q.al,q.carro.la),que=sigue(rojo,cobro?.uno??vuelta+PIDE+MARGEN,cobro?.falta??vuelta+PIDE+MARGEN,t-q.desde,q.hizo)
   if(que==='bocanada'){q.hizo=true;pasar('bocanada',t)}
   else if(que==='cobra')cobrar(cobro,t)
  }else if(q.estado==='bocanada'&&t-q.desde>BOCANADA)cobrar(colecta(q.al,q.carro.la),t)
  else if(q.estado==='pide'&&t-q.desde>PIDE){
   const [al,la]=donde(),otro=q.lado&&q.cara===q.lado?alOtroLado(l,vecinos,al,la,q.lado,a=>quieto(a)&&!q.pedidos.includes(a)):null
   // Primero se voltea al de la otra fila, si lo tiene a la mano; luego al más cercano que falte, mientras alcance el rojo.
   if(otro&&rojo>PIDE+vuelta+MARGEN){q.cara=-q.lado;q.pedidos.push(otro);return pasar('pide',t)}
   const c=q.lado?colecta(al,la):null
   if(c&&rojo>c.uno)return cobrar(c,t)
   irse(t)
  }
 }
 function cobrar(c,t){
  q.pidio=true;q.cara=q.lado=c?.v.lado??0
  if(c){q.auto=c.a;q.pedidos.push(c.a)}
  // Sin espacio junto a las ventanillas pide desde donde está, de frente a la fila.
  pasar(c?'cobra':'pide',t,c?.ruta)
 }
 function mover(dt,p,t){
  const v=q.persona,g=v.g,{l}=q
  let d=0
  while(q.ruta.length&&(d=hypot(q.ruta[0][0]-q.px,q.ruta[0][1]-q.pz))<.06)q.ruta.shift()
  if(q.ruta.length){
   const dx=q.ruta[0][0]-q.px,dz=q.ruta[0][1]-q.pz,paso=q.estado==='vuelve'?PRISA:PASO,s=min(d,paso*dt)
   q.px+=dx/d*s;q.pz+=dz/d*s
   g.rotation.y+=envolver(atan2(dx,dz)-g.rotation.y)*min(1,dt*9)
   v.walk.weight=1;v.idle.weight=0;v.walk.timeScale=paso*v.duracion/1.45
   v.mix.update(dt);v.caminando=true
  }else{
   const sig={vuelve:'andén',sale:'malabar',cobra:'pide'}[q.estado]
   if(sig)pasar(sig,t)
   if(v.caminando){v.caminando=false;v.walk.weight=0;v.idle.weight=1}
   v.ocupada=q.estado!=='andén'
   // De frente a los carros; al pedir, hacia la ventanilla; en el andén, hacia la calle. Una vez encarado, los pies son
   // de reposo(): si aquí se le sigue girando el cuerpo mientras mira al jugador, da pasitos sin parar.
   const a=q.estado==='andén'?atan2(l.v,-l.u):q.estado==='pide'&&q.cara?atan2(q.cara*l.v,-q.cara*l.u):atan2(-l.u,-l.v),falta=envolver(a-g.rotation.y)
   if(!q.plantado){g.rotation.y+=falta*min(1,dt*8);q.plantado=abs(falta)<.03}
   v.mirar=a;v.bajar=q.estado==='malabar'?-.34+.12*sin(2*PI*t/(3*PULSO)):q.estado==='pide'?.12:.08
   g.userData.baile=q.estado==='malabar'?baile(t,fuerza(t),meneo):q.estado==='bocanada'?doblado(t-q.desde):null
   animar(v,dt,t,p)
  }
  g.position.set(q.px,hypot(q.px-q.x,q.pz-q.z)>.6?sueloDePie(altura,q.px,q.pz):q.y,q.pz)
 }
 // Tramos de la bocanada, en segundos: trago, antorchas a la boca, soplo y venia.
 const TRAGO=[.3,.9],SOPLO=[1.4,2.5],VENIA=[2.65,3.65],cede={x:0,y:0,ry:0}
 const venia=s=>suave((s-VENIA[0])/.35)*suave((VENIA[1]-s)/.35)
 // Dobla las rodillas para tomar impulso, se estira al soplar y vuelve a bajar en la venia.
 function doblado(s){
  cede.y=.11*suave((s-.9)/.35)*suave((SOPLO[0]+.12-s)/.2)+.07*venia(s);cede.ry=.25*suave((s-.9)/.35)*suave((SOPLO[0]-s)/.25)
  return cede
 }
 function gestos(t,p){
  // animar() sólo rehace la espalda y la cabeza en cada cuadro cuando el jugador está cerca.
  const v=q.persona,P=v.poses,s=t-q.desde,cerca=hypot(q.px-p.x,q.pz-p.z)<26
  if(q.estado==='malabar')brazos(v,t)
  else if(q.estado==='pide'){
   const w=suave(s/.25)*suave((PIDE-s)/.22)
   doblar(v,0,entre(SUELTO,P.pide,w));v.huesos.UpperArm_R.rotation.x+=.13*w*sin(s*9)
   if(cerca)v.huesos.Spine.rotateX(.32*w)
  }else if(q.estado==='bocanada'){
   const trago=suave(s/TRAGO[0])*suave((TRAGO[1]+.3-s)/.3),boca=suave((s-TRAGO[1])/.45)*suave((SOPLO[1]+.4-s)/.35),aparte=suave(s/.3)*suave((BOCANADA-s)/.35),fin=venia(s),abre=suave((s-1.1)/.3)*suave((SOPLO[1]+.3-s)/.3)
   doblar(v,1,entre(entre(SUELTO,P.trago,trago),P.abierto,max(abre,fin)));doblar(v,0,entre(entre(entre(SUELTO,P.aparte,aparte),P.soplo,boca),P.arriba,fin))
   if(cerca){
    const atras=max(.5*trago,.62*suave((s-SOPLO[0]+.3)/.3)*suave((SOPLO[1]+.3-s)/.3))
    v.huesos.Head.rotateX(-.75*atras+.35*fin);v.huesos.Spine.rotateX(-.45*atras+.75*fin)
   }
  }
 }
 const poner=(m,i,x,ang,lado=0)=>{matriz.compose(x,giro.setFromEuler(angulos.set(ang,q.persona.g.rotation.y,lado)),uno);m.setMatrixAt(i,matriz)}
 function llevar(t,dt,p){
  const v=q.persona,g=v.g,juega=q.estado==='malabar',s=t-q.desde
  if(!v.manos)medir(v)
  gestos(t,p)
  g.updateWorldMatrix(true,false)
  const sopla=q.estado==='bocanada',prendidas=juega||sopla&&s<SOPLO[1]+.3||q.estado==='sale'
  // Al pedir, la derecha queda libre.
  const carga=q.estado==='cobra'||q.estado==='pide'||q.estado==='vuelve'&&q.pidio?1:0
  for(let i=0;i<CLAVAS;i++){
   let ang=INCLINA,lado=0
   if(juega&&clava(i,t,estadoClava).w>=0){
    const {mano,w}=estadoClava
    const sale=t-w*VUELO*PULSO
    en.lerpVectors(mecido(desdeMano,v.lanza[mano],sale,meneo2),mecido(haciaMano,v.recibe[1-mano],sale+VUELO*PULSO,meneo2),w)
    // Dos vueltas en el aire.
    en.y+=4*ALTO*w*(1-w);en.z+=.5*w*(1-w);ang-=4*PI*w
   }else{
    manoEn(v,juega?estadoClava.mano:carga,en)
    // Quieto o caminando, las tres en abanico y hacia abajo; prendidas, paradas y lejos del cuerpo.
    if(!juega){ang=sopla||q.estado==='sale'?.25+.13*i:2.4+.16*i;lado=sopla||q.estado==='sale'?.12*(i-1):0;en.x+=.03*(i-1)}
    en.x-=MANGO*sin(lado);en.y+=MANGO*cos(ang);en.z+=MANGO*sin(ang)
   }
   g.localToWorld(en);poner(clavas,i,en,ang,lado)
   const m=matriz.elements;antes[i].copy(puntas[i]);puntas[i].set(m[12]+m[4]*MECHA,m[13]+m[5]*MECHA,m[14]+m[6]*MECHA)
  }
  clavas.instanceMatrix.needsUpdate=true;clavas.visible=v.cuerpo.visible
  botella.visible=v.cuerpo.visible&&sopla&&s<TRAGO[1]+.3
  if(botella.visible){
   // El pico hacia la boca.
   manoEn(v,1,en);en.z-=.02;en.y+=.03;g.localToWorld(en);poner(botella,0,en,-1.9);botella.instanceMatrix.needsUpdate=true
  }
  llamas.avanzar(t)
  if(!prendidas||!v.cuerpo.visible){seguidas=false;return}
  const {r}=llamas,lejos=hypot(q.px-p.x,q.pz-p.z)>40?.5:1
  if(!seguidas){seguidas=true;chispas=0;for(let i=0;i<CLAVAS;i++)antes[i].copy(puntas[i])}
  // Nacen repartidas entre la punta de antes y la de ahora: al volar dejan una estela continua.
  for(chispas=min(3,chispas+dt*(mobile?20:36)*lejos);chispas>=1;chispas--)for(let i=0;i<CLAVAS;i++){
   en.lerpVectors(antes[i],puntas[i],r())
   llamas.nacer(0,en.x+(r()-.5)*.03,en.y+(r()-.3)*.05,en.z+(r()-.5)*.03,(r()-.5)*.3,.5+.5*r(),(r()-.5)*.3,.28+.16*r(),.2+.1*r())
  }
  if(sopla&&s>SOPLO[0]&&s<SOPLO[1]){
   if(!q.sono){q.sono=true;soplar(hypot(q.px-p.x,q.pz-p.z))}
   const a=g.rotation.y,cx=sin(a),cz=cos(a);en.copy(v.boca);en.z+=.36;en.y+=.1;g.localToWorld(en)
   q.soplo=min(8,(q.soplo??0)+dt*(mobile?45:85))
   for(;q.soplo>=1;q.soplo--){
    // Hacia arriba y adelante, por encima del carro.
    const f=6.5+3.2*r(),b=(r()-.5)*.24,h=.72+(r()-.5)*.2,k=.69
    llamas.nacer(1,en.x+cx*.1*r(),en.y+.1*r(),en.z+cz*.1*r(),(cx*k+cz*b)*f,h*f,(cz*k-cx*b)*f,.5+.45*r(),.5+.35*r())
    if(r()<.1)llamas.nacer(2,en.x+cx,en.y+1.1,en.z+cz,cx*2,2,cz*2,1.3+.6*r(),.7)
   }
  }else if(!sopla)q.sono=false
 }
 // El soplo de la llamarada: ruido grave que se abre y se apaga.
 function soplar(d){
  const c=contexto();if(!c||d>45)return
  const t=c.currentTime,n=floor(c.sampleRate*1.5),b=c.createBuffer(1,n,c.sampleRate),x=b.getChannelData(0)
  for(let i=0;i<n;i++)x[i]=Math.random()*2-1
  const f=c.createBufferSource(),paso=c.createBiquadFilter(),vol=c.createGain(),alto=.16*(1-d/45)**2
  f.buffer=b;paso.type='lowpass';paso.frequency.setValueAtTime(300,t);paso.frequency.linearRampToValueAtTime(1100,t+.25);paso.frequency.exponentialRampToValueAtTime(160,t+1.4)
  vol.gain.setValueAtTime(.0001,t);vol.gain.linearRampToValueAtTime(alto,t+.18);vol.gain.setValueAtTime(alto,t+.9);vol.gain.exponentialRampToValueAtTime(.0001,t+1.45)
  f.connect(paso).connect(vol).connect(canal(c,'ambiente'));f.start(t);f.onended=()=>vol.disconnect()
 }
 return {
  actualizar(dt,p,now){
   const m=p.movilidad
   if(!m)return
   if(q&&hypot(q.x-p.x,q.z-p.z)>LEJOS+15)quitar()
   if(!q){if((repaso-=dt)>0)return;repaso=1;buscar(p,m);if(!q)return}
   const v=q.persona,t=now/1000
   if(porVestir(v,now))vestir(v)
   if(!v.cuerpo||!v.walk)return
   if(!clavas)armar()
   // Las cuentas de carros y caminos, cuatro veces por segundo.
   if((q.calculo-=dt)<=0){q.calculo=.25;decidir(p,rojoRestante(m.reloj,q.l.cruce,q.l.principal),t)}
   mover(dt,p,t);llevar(t,dt,p)
   // Los carros y las motos no le pasan por encima ni arrancan con él al frente.
   if(m.artistas&&!m.artistas.includes(yo))m.artistas.push(yo)
   yo.x=q.px;yo.z=q.pz;yo.activo=hypot(q.px-q.x,q.pz-q.z)>.8
  },
  alarmar(x,z){
   const g=q?.persona.cuerpo&&q.persona.g
   if(!g||hypot(g.position.x-x,g.position.z-z)>38)return false
   if(!(g.userData.alarma>=2.6))g.userData.alarma=3
   return true
  },
  estado:()=>q&&{x:q.px,z:q.pz,a:q.persona.g.rotation.y,estado:q.estado,desde:q.desde,fuera:hypot(q.px-q.x,q.pz-q.z),cuerpo:!!q.persona.cuerpo,acceso:q.l,lado:q.lado,pedidos:q.pedidos.length}
 }
}
