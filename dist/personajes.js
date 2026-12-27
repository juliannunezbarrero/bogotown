import {colorMapa} from './cartografia.js'
// Personajes quietos con los que se puede hablar: dan misiones o atienden la armería.
// Cada uno es una persona realista (o uno de los modelos de calle/*.bin) con el
// clip Idle y, encima, una capa por huesos que le da vida: respiración, cambio
// de peso con los pies plantados, brazos sueltos, parpadeo y una mirada que sigue
// al jugador con el cuello, luego el tronco y al final el cuerpo, que gira dando
// pasos. Llevan un rombo de color sobre la cabeza.
import {calleCercana} from './espacio.js'
import {tr} from './idioma.js'
import {apoyoAndino,apoyoRosa,apoyoUnilago,apoyoNoroccidente,apoyoSantaAna} from './sedes.js'
export const HABLAR=4
// Todos los personajes creados (las herramientas de source/personas los revisan).
export const lista=[]
const {sin,cos,abs,min,max,atan2,acos,exp,sign,PI}=Math
const envolver=a=>atan2(sin(a),cos(a)),limitar=(x,a)=>max(-a,min(a,x))
const suave=x=>{const t=max(0,min(1,x));return t*t*(3-2*t)}

// Piso de una persona parada: la regla del jugador (control.js:120 y
// pisos.js:229), 0,19 m sobre el terreno en la calzada y 0,315 m en el andén,
// más el relieve propio de las plazas. También la usan enemigos y otros jugadores.
export function sueloDePie(altura,x,z){
 let h=altura(x,z)+(calleCercana(x,z)[0]<0?.19:.315)
 if(x>409&&x<556&&z>968&&z<1111)h+=apoyoAndino(x,z)
 else if(x>200&&x<470&&z>1190&&z<1300)h+=apoyoRosa(x,z)
 else if(x>39&&x<89&&z>1426&&z<1547)h+=apoyoUnilago(x,z)
 else if(x> -580&&x< -362&&z> -670&&z< -520)h+=apoyoNoroccidente(x,z)
 else if(x>800&&x<960&&z> -2260&&z< -2040)h+=apoyoSantaAna(x,z)
 return h
}
// Semilla estable por personaje: los capítulos con la misma persona en el
// mismo sitio salen idénticos.
function semillaDe(q){
 let s=2166136261
 for(const c of q.nombre+'|'+q.x+'|'+q.z)s=Math.imul(s^c.charCodeAt(0),16777619)
 return s>>>0
}
function azar(s){
 return ()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}
}
// Estatura del modelo en reposo (la suela está en y=0).
const estaturas=new WeakMap()
function estatura(escena){
 let h=estaturas.get(escena)
 if(h==null){
  h=0
  escena.traverse(o=>{if(o.isSkinnedMesh){o.geometry.boundingBox||o.geometry.computeBoundingBox();h=max(h,o.geometry.boundingBox.max.y)}})
  estaturas.set(escena,h)
 }
 return h
}
// Párpado sobre la cara dibujada de los cuatro modelos anteriores: los ojos
// están en u=.5±.063, v=.499 (mismos UV que usa vida.js). Un programa para todos.
function conParpado(m,parpado){
 const n=m.clone()
 n.onBeforeCompile=s=>{
  s.uniforms.parpado=parpado
  s.fragmentShader='uniform float parpado;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   {vec2 d=vec2(abs(vMapUv.x-.5)-.063,vMapUv.y-.499);
   float ojo=(1.-smoothstep(.51,1.,length(d*vec2(23.,15.))))*parpado;
   float borde=smoothstep(.003,.008,abs(vMapUv.y-.504+7.*d.x*d.x));
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*texture2D(map,vec2(vMapUv.x,.55)).rgb*mix(.47,1.,borde),ojo);}`)
 }
 n.customProgramCacheKey=()=>'personaje-parpado-1'
 return n
}

// Capa de vida sobre el clip Idle. El esqueleto es el de 17 huesos con reposo
// identidad y brazos en A (CONTRATO 2.2-2.3), así que las rotaciones se
// escriben igual que en vida.js. Trabaja en el espacio de la armadura.
export function reposo(T,g,c,mix,r){
 const hueso=n=>c.getObjectByName(n)
 const cadera=hueso('Hips'),espalda=hueso('Spine'),torso=hueso('Chest'),cuello=hueso('Neck'),cabeza=hueso('Head')
 const origen=cadera.position.clone(),tronco0=[cadera,espalda,torso,cuello,cabeza].map(b=>[b,b.quaternion.clone()])
 const Y=new T.Vector3(0,1,0),X=new T.Vector3(1,0,0)
 const inv=new T.Quaternion(),Qm=new T.Quaternion(),Qt=new T.Quaternion(),Qp=new T.Quaternion(),aux=new T.Quaternion()
 const cad=new T.Vector3(),dir=new T.Vector3(),pol=new T.Vector3(),mus=new T.Vector3(),tib=new T.Vector3(),fin=new T.Vector3(),v=new T.Vector3()
 const meta=new T.Vector3()
 // Rasgos estables: ritmo de respiración, postura, apertura de pies, brazos.
 const respira=3.4+1.4*r(),fase=r()*9,abrir=.07+.1*r(),encorvar=-.02+.07*r(),ladeo=(r()-.5)*.07
 const curiosidad=.5+r(),holgura=.025*r()
 const piernas=['L','R'].map((s,i)=>{
  const k=i?-1:1,m=hueso('UpperLeg_'+s),t=hueso('LowerLeg_'+s),p=hueso('Foot_'+s)
  const A=t.position,B=p.position
  return {k,m,t,p,a:A.length(),b:B.length(),a0:A.clone().normalize(),b0:B.clone().normalize(),
   tobillo:origen.clone().add(m.position).add(A).add(B),giro:0,desde:0,s:1}
 })
 const brazos=['L','R'].map((s,i)=>{
  const k=i?-1:1
  return {k,h:hueso('UpperArm_'+s),c:hueso('LowerArm_'+s),m:hueso('Hand_'+s),eje:new T.Vector3(cos(.68),k*sin(.68),0),
   flex:.27+.1*r(),f:r()*7}
 })
 let peso=(r()-.5)*1.4,pesoMeta=peso,cambio=2+6*r(),tronco=0,cuelloY=0,cuelloX=0,vistazo=0,vistazoX=.05,proximo=1+3*r()
 let parpadeo=-1,siguiente=1+3*r(),girando=false,rumboMeta=g.rotation.y
 let pisando=null
 // Primero el pie del lado hacia el que gira (o el más torcido).
 const elegir=()=>{const [a,b]=piernas;return abs(a.giro-b.giro)>.05?(abs(a.giro)>abs(b.giro)?a:b):a.giro<0?a:b}
 // Pierna de dos huesos con el tobillo en `meta` y el pie girado `giro`.
 function pierna(l,giro,levantar){
  cad.copy(l.m.position).applyQuaternion(cadera.quaternion).add(cadera.position)
  meta.copy(l.tobillo).applyAxisAngle(Y,l.giro)
  meta.y+=levantar
  dir.subVectors(meta,cad)
  const L=min(dir.length(),l.a+l.b-.0005)
  dir.normalize()
  const alfa=acos(max(-1,min(1,(l.a*l.a+L*L-l.b*l.b)/(2*l.a*L))))
  // La rodilla apunta hacia la punta del pie.
  pol.set(sin(giro),0,cos(giro));pol.addScaledVector(dir,-pol.dot(dir)).normalize()
  mus.copy(dir).multiplyScalar(cos(alfa)).addScaledVector(pol,sin(alfa))
  fin.copy(cad).addScaledVector(dir,L)
  tib.copy(cad).addScaledVector(mus,l.a);tib.subVectors(fin,tib).normalize()
  Qm.setFromUnitVectors(l.a0,mus).premultiply(aux.setFromAxisAngle(mus,-giro))
  Qt.setFromUnitVectors(v.copy(l.b0).applyQuaternion(Qm),tib).multiply(Qm)
  Qp.setFromAxisAngle(Y,giro)
  if(levantar>0)Qp.multiply(aux.setFromAxisAngle(X,.5*levantar))
  l.m.quaternion.copy(inv.copy(cadera.quaternion).invert()).multiply(Qm)
  l.t.quaternion.copy(inv.copy(Qm).invert()).multiply(Qt)
  l.p.quaternion.copy(inv.copy(Qt).invert()).multiply(Qp)
 }
 // dt, tiempo, guiño (uniforme o null), mira: {yaw, pitch, cerca} o null
 return (dt,t,parpado,mira)=>{
  // Reposo y clip; la capa de abajo suma o escribe sobre eso.
  for(const [b,q] of tronco0)b.quaternion.copy(q)
  cadera.position.copy(origen)
  mix.update(dt)
  // Mirada: al jugador si está atento; si no, vistazos sueltos.
  if(t>proximo){
   const antes=vistazo
   vistazo=r()<.35?0:(r()-.5)*curiosidad;vistazoX=-.03+.14*r()
   proximo=t+2+5*r()
   if(abs(vistazo-antes)>.35&&parpadeo<0)parpadeo=0
  }
  let yaw=mira?mira.yaw:vistazo,pitch=mira?mira.pitch:vistazoX
  // El cuerpo gira cuando la cabeza y el tronco no alcanzan, o para hablar.
  if(mira&&!girando&&(mira.cerca?abs(yaw)>.3:abs(yaw)>1.5)){
   girando=true;rumboMeta=g.rotation.y+yaw-(mira.cerca?0:sign(yaw)*.7)
  }
  if(girando){
   const d=envolver(rumboMeta-g.rotation.y),w=sign(d)*min(abs(d),dt*min(2.2,.4+2.6*abs(d)))
   g.rotation.y+=w;yaw-=w
   // Los pies quedan plantados: giran al revés del cuerpo hasta dar el paso.
   for(const l of piernas)l.giro-=w
   if(abs(d)<.02)girando=false
  }
  // Pasos: cuando los pies quedan torcidos más de 17°, primero el del lado del giro.
  const torcido=max(abs(piernas[0].giro),abs(piernas[1].giro))
  if(!pisando&&(torcido>.3||!girando&&torcido>.06))pisando=elegir()
  let levantar=0
  if(pisando){
   const l=pisando
   if(l.s>=1){l.s=0;l.desde=l.giro}
   l.s=min(1,l.s+dt/.42)
   l.giro=l.desde*(1-suave(l.s))
   levantar=.06*sin(PI*l.s)
   if(l.s>=1){
    const otra=piernas[1-piernas.indexOf(l)]
    pisando=abs(otra.giro)>.03?otra:null
   }
  }
  // Peso: cada pocos segundos pasa a la otra pierna; al dar un paso, a la de apoyo.
  if(t>cambio){pesoMeta=-sign(pesoMeta||1)*(.35+.6*r());cambio=t+4+8*r()}
  const apoyo=pisando?-pisando.k*.9:pesoMeta
  peso+=(apoyo-peso)*(1-exp(-dt*(pisando?5:1.2)))
  const aire=sin(2*PI*t/respira+fase),vaiven=sin(t*.37+fase)*.6+sin(t*.83+2*fase)*.4
  // Cubrirse durante un disparo cercano sin perder el diálogo ni el apoyo.
  const alarma=g.userData.alarma||0
  if(alarma)g.userData.alarma=max(0,alarma-dt)
  const cubrir=alarma?suave(alarma/.5)*suave((3-alarma)/.18):0
  // Cadera sobre la pierna de apoyo, cae del lado libre; el tronco compensa.
  cadera.position.x+=.03*peso+.004*vaiven
  cadera.position.z+=.004*sin(t*.29+fase)
  cadera.position.y=origen.y-.19*cubrir-.006-.008*abs(peso)-.002*levantar/.06
  cadera.rotateZ(.045*peso);cadera.rotateY(.02*peso)
  // Tronco: postura propia, respiración y lo que la mirada pide pasados los 60°.
  const troncoMeta=limitar(yaw-limitar(yaw,1.05),.45)
  tronco+=(troncoMeta-tronco)*(1-exp(-dt*2.5))
  espalda.rotateZ(-.03*peso);espalda.rotateX(encorvar+.32*cubrir-.005*aire);espalda.rotateY(.4*tronco)
  torso.rotateZ(-.03*peso);torso.rotateX(.6*encorvar-.014*aire);torso.rotateY(.6*tronco)
  // Cuello y cabeza hasta 60°, más rápido que el tronco.
  const cy=limitar(yaw-tronco,1.05),cx=limitar(pitch,.35)
  cuelloY+=(cy-cuelloY)*(1-exp(-dt*6));cuelloX+=(cx-cuelloX)*(1-exp(-dt*5))
  cuello.rotateY(.4*cuelloY);cuello.rotateX(.4*cuelloX-.4*encorvar)
  cabeza.rotateY(.6*cuelloY);cabeza.rotateX(.6*cuelloX-.4*encorvar+.008*aire);cabeza.rotateZ(ladeo+.012*vaiven)
  // Brazos sueltos (mismos ejes que los peatones), con respiración y vaivén.
  for(const b of brazos){
   const k=b.k,m=sin(t*.53+b.f)*.6+sin(t*1.13+2*b.f)*.4
   b.h.rotation.set(.05-1.45*cubrir+.02*m-.012*k*peso,k*.022,k*(-.64+holgura+.008*aire+.012*k*peso),'XZY')
   b.c.quaternion.setFromAxisAngle(b.eje,-(b.flex+1.14*cubrir+.03*m))
   b.m.rotation.set(.05*k*cos(t*.41+b.f),-k*(.24+.04*m),-k*.055)
  }
  for(const l of piernas)pierna(l,l.giro+l.k*abrir,l===pisando?levantar:0)
  // Parpadeo cada 2-6 s, a veces doble; también al cambiar la mirada.
  if(parpado){
   if(parpadeo<0&&t>siguiente)parpadeo=0
   if(parpadeo>=0){
    parpadeo+=dt
    parpado.value=parpadeo<.05?parpadeo/.05:parpadeo<.08?1:max(0,1-(parpadeo-.08)/.09)
    if(parpadeo>.17){parpadeo=-1;parpado.value=0;siguiente=t+(r()<.15?.25:2+4*r())}
   }
  }
 }
}
export function personajes({T,scene,p,altura}){
 let deps
 // Los locales de la misma clase comparten una sola placa esmaltada.
 const placas=new Map()
 function distintivo(tipo,color){
  if(!placas.has(tipo)){
   const c=document.createElement('canvas')
   c.width=c.height=128
   const ctx=c.getContext('2d'),tinta='#'+color.toString(16).padStart(6,'0')
   const esmalte=ctx.createLinearGradient(0,8,0,120)
   esmalte.addColorStop(0,'#344557');esmalte.addColorStop(.6,'#142031');esmalte.addColorStop(1,'#0a101c')
   ctx.lineCap=ctx.lineJoin='round'
   ctx.beginPath();ctx.arc(64,64,54,0,2*Math.PI)
   ctx.fillStyle=esmalte;ctx.fill()
   ctx.strokeStyle='#07111c';ctx.lineWidth=13;ctx.stroke()
   ctx.strokeStyle=tinta;ctx.lineWidth=7;ctx.stroke()
   const trazos={
    armas:'M41 64 A23 23 0 1 0 87 64 A23 23 0 1 0 41 64 M64 30V49 M64 79V98 M30 64H49 M79 64H98 M63 64H65',
    taller:'M61 58 A21 21 0 0 1 83 32 L72 44 L83 55 L96 43 A21 21 0 0 1 72 68 L48 94 A9 9 0 0 1 35 81 Z',
    ropa:'M52 37 Q64 57 76 37 L99 51 L89 67 L81 62 L81 92 L47 92 L47 62 L39 67 L29 51 Z'
   }
   ctx.strokeStyle='#fff';ctx.lineWidth=6;ctx.stroke(new Path2D(trazos[tipo]))
   const textura=new T.CanvasTexture(c)
   textura.colorSpace=T.SRGBColorSpace
   placas.set(tipo,new T.SpriteMaterial({map:textura,alphaTest:.32,transparent:false,fog:false}))
  }
  const placa=new T.Sprite(placas.get(tipo))
  placa.scale.setScalar(.78)
  return placa
 }
 async function vestir(q){
  q.cargando=true
  try{
   const {modeloPersona,personaDe,realistas}=await (deps??=import('./modelosPersonas.js'))
   // persona: nombre de archivo realista. Si no, una de la clase `modelo`;
   // con ?personas=viejas (sin realistas), el modelo anterior de esa clase.
   const clave=q.persona&&realistas.length?q.persona:typeof q.modelo==='string'?q.modelo:personaDe(q.modelo??0,q.semilla)
   const modelo=await modeloPersona(clave)
   const extras=modelo.asset?.extras||{}
   const tipo=extras.tipo??(typeof q.modelo==='number'?q.modelo:0),mujer=tipo%2===1
   const r=azar(q.semilla)
   const c=modelo.clone(modelo.scene)
   // Las realistas ya traen su estatura; a los modelos anteriores se les da
   // una de Bogotá (hombres ~1,71 m, mujeres ~1,58 m) con variación estable.
   const alto=estatura(modelo.scene)
   const escala=extras.realista?.97+.06*r():((mujer?1.585:1.715)+(r()+r()-1)*(mujer?.065:.075))/alto
   c.scale.setScalar(escala)
   q.alto=alto*escala
   // Pose siempre cerca del reposo: una esfera fija permite descartarlo fuera de vista.
   const esfera=new T.Sphere(new T.Vector3(0,.9,0),1.25)
   q.parpado=null
   c.traverse(o=>{
    if(!o.isMesh)return
    // La sombra de una persona va en el mapa de actores, no en el de la ciudad.
    o.castShadow=false
    if(o.isSkinnedMesh)o.boundingSphere=esfera
    if(/^Face_/.test(o.material?.name)&&o.material.map){q.parpado??={value:0};o.material=conParpado(o.material,q.parpado)}
   })
   const mix=new T.AnimationMixer(c)
   const idle=modelo.animations.find(a=>a.name==='Idle')
   if(idle){const a=mix.clipAction(idle).play();a.time=r()*idle.duration;a.timeScale=.85+.3*r()}
   q.vida=reposo(T,q.g,c,mix,r)
   q.cuerpo=c;q.g.add(c)
  }catch(e){console.warn('Personaje',e);q.cargando=false;q.reintentar=performance.now()+10000}
 }
 // La regla del jugador falla por unos centímetros en andenes inclinados y por
 // 10 cm en plazas más bajas (terrazas de la 93). Como no se mueven, se mide
 // una vez la superficie real bajo los pies: mediana de 5 rayos hacia abajo
 // contra las mallas fijas cercanas, aceptada sólo cerca de la regla.
 // Una sola búsqueda incremental para toda la calle. No lanzar cinco
 // raycasts completos por personaje ni intersectar el tráfico, ropa o plantas.
 let medicion=null
 function* medirPiso(q,regla){
  const y0=altura(q.x,q.z),x=q.x,z=q.z
  const esfera=new T.Sphere(),caja=new T.Box3(),abajo=new T.Vector3(0,-1,0)
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),h=new T.Vector3()
  const rayos=[[0,0],[.2,0],[-.2,0],[0,.2],[0,-.2]].map(([u,v])=>
   new T.Ray(new T.Vector3(x+u,regla+1.2,z+v),abajo))
  const alturas=rayos.map(()=>-Infinity)
  // Conservar sólo las raíces estáticas que puedan contener un piso. Un
  // sector descargado durante la medición no debe retenerse al viajar.
  const pila=scene.children.slice()
  let cuota=0
  while(pila.length){
   if(++cuota>=96){cuota=0;yield}
   const o=pila.pop()
   if(!o.visible||!o.parent||o.userData.sinPiso||o.userData.auto||o.userData.peaton)continue
   for(const hijo of o.children)pila.push(hijo)
   const g=o.geometry
   if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||o.material?.transparent||!g?.boundingSphere)continue
   esfera.copy(g.boundingSphere).applyMatrix4(o.matrixWorld)
   if((esfera.center.x-x)**2+(esfera.center.z-z)**2>(esfera.radius+.3)**2||
      esfera.center.y-esfera.radius>regla+.12||esfera.center.y+esfera.radius<regla-.25)continue
   if(g.boundingBox){
    caja.copy(g.boundingBox).applyMatrix4(o.matrixWorld)
    if(caja.max.x<x-.21||caja.min.x>x+.21||caja.max.z<z-.21||caja.min.z>z+.21||
       caja.max.y<regla-.25||caja.min.y>regla+.12)continue
   }
   const pos=g.attributes.position,idx=g.index,mat=o.matrixWorld
   if(!pos)continue
   const ini=g.drawRange.start,fin=min(idx?.count??pos.count,ini+g.drawRange.count)
   const lado=o.material.side
   // Las cinco muestras comparten las transformaciones de cada triángulo.
   // Descartar por la huella antes de calcular intersecciones exactas.
   for(let j=ini;j+2<fin;j+=3){
    if((j-ini)%1152===0)yield
    a.fromBufferAttribute(pos,idx?idx.getX(j):j).applyMatrix4(mat)
    b.fromBufferAttribute(pos,idx?idx.getX(j+1):j+1).applyMatrix4(mat)
    c.fromBufferAttribute(pos,idx?idx.getX(j+2):j+2).applyMatrix4(mat)
    if(min(a.x,b.x,c.x)>x+.21||max(a.x,b.x,c.x)<x-.21||
       min(a.z,b.z,c.z)>z+.21||max(a.z,b.z,c.z)<z-.21)continue
    for(let i=0;i<5;i++){
     const toca=lado===T.BackSide?rayos[i].intersectTriangle(c,b,a,true,h):
      rayos[i].intersectTriangle(a,b,c,lado!==T.DoubleSide,h)
     if(toca&&h.y>regla-.25&&h.y<regla+.12)alturas[i]=max(h.y,alturas[i])
    }
   }
  }
  const hallados=alturas.filter(Number.isFinite).sort((a,b)=>a-b)
  return hallados.length<3?null:hallados[hallados.length>>1]-y0
 }
 function avanzarPiso(){
  if(!medicion)return
  const {q,pasos}=medicion
  if(!q.g.visible||q.d>90){medicion=null;return}
  const fin=performance.now()+.26
  do{
   const r=pasos.next()
   if(r.done){
    q.piso=r.value
    if(q.piso!=null)q.g.position.y=altura(q.x,q.z)+q.piso
    q.intentos=(q.intentos||0)+1
    q.espera=1.5;medicion=null
    return
   }
  }while(performance.now()<fin)
 }
 // De frente a la calle más cercana, con un poco de variación.
 function orientar(q){
  let mejor=Infinity,a=null
  for(let i=0;i<12;i++){
   const b=i*PI/6,[d]=calleCercana(q.x+2.5*sin(b),q.z+2.5*cos(b))
   if(d<mejor){mejor=d;a=b}
  }
  if(!Number.isFinite(mejor))return
  q.g.rotation.y=q.fachada?a:a+(azar(q.semilla^0x9e37)()-.5)*.6
  q.orientado=true
 }
 // datos: {nombre,modelo,persona?,x,z,a?,color,activo:()=>bool,...}
 function crear(datos){
  const g=new T.Group()
  const marca=datos.local?distintivo(datos.local,datos.color):new T.Mesh(new T.OctahedronGeometry(.32),new T.MeshBasicMaterial({color:datos.color,fog:false}))
  if(!datos.local)marca.scale.y=1.5
  marca.position.y=2.45;marca.userData.sinPiso=true;g.add(marca)
  g.position.set(datos.x,sueloDePie(altura,datos.x,datos.z),datos.z)
  if(datos.a!=null)g.rotation.y=datos.a
  g.userData.figuraSol=true
  scene.add(g)
  const q={...datos,g,marca,vida:null,cuerpo:null,cargando:false,d:Infinity,orientado:datos.a!=null,espera:0}
  q.semilla=semillaDe(q)
  lista.push(q)
  return q
 }
 // Diálogo o tienda abierta: {q,e(),cerrar()}. Se cierra al alejarse.
 let abierto=null,cerca=null
 function abrir(d){if(abierto&&abierto!==d)abierto.cerrar();abierto=d}
 function soltar(d){if(abierto===d)abierto=null}
 // E a pie: confirma lo abierto o habla con el más cercano. true si se usó.
 function hablar(){
  if(p.seat)return false
  if(abierto){abierto.e();return true}
  if(cerca){cerca.alHablar();return true}
  return false
 }
 const etiqueta=()=>!p.seat&&cerca&&!abierto?(cerca.etiqueta||tr('Hablar con {nombre}',{nombre:cerca.nombre})):null
 // Busca el personaje activo más cercano a menos de HABLAR metros (a pie)
 function actualizar(dt,now){
  cerca=null
  const t=now/1000
  for(const q of lista){
   const activo=q.activo?q.activo():true
   q.g.visible=activo
   if(!activo)continue
   const g=q.g,d=q.d=Math.hypot(g.position.x-p.x,g.position.z-p.z)
   if(d<160){
    // Al viajar, la página de relieve fina y las calles pueden llegar después.
    if((q.espera-=dt)<=0){
     const regla=sueloDePie(altura,q.x,q.z)
     q.espera=.5
     // Medir cuando el piso cercano ya cargó; si no hay superficie clara, la regla.
     if(!medicion&&q.piso==null&&d<65&&(q.intentos||0)<6)medicion={q,pasos:medirPiso(q,regla)}
     g.position.y=q.piso==null?regla:altura(q.x,q.z)+q.piso
    }
    if(!q.orientado)orientar(q)
    if(q.fachada&&!q.local3d){q.local3d=q.fachada(T);g.add(q.local3d)}
    if(!q.fachada&&!q.cuerpo&&!q.cargando&&now>=(q.reintentar??0))vestir(q)
   }
   if(q.local3d)q.local3d.visible=d<160
   q.marca.position.y=max(2.45,(q.alto||0)+.62)+.12*Math.sin(now/300)
   if(!q.local)q.marca.rotation.y=now/600
   else q.marca.visible=!q.fachada&&d<105
   if(q.cuerpo){
    q.cuerpo.visible=d<160
    // Lejos basta con animar a ratos.
    q.acumulado=(q.acumulado||0)+dt
    if(d<160&&(d<60||q.acumulado>.1)){
     const paso=min(.1,q.acumulado);q.acumulado=0
     let mira=null
     if(d<14){
      const ojo=altura(p.x,p.z)+(p.seat?1.15:p.height??1.9)-g.position.y-.93*q.alto
      mira={yaw:envolver(atan2(p.x-g.position.x,p.z-g.position.z)-g.rotation.y),pitch:-atan2(ojo,max(d,.5)),cerca:d<6&&!p.seat}
     }
     q.vida(paso,t,q.parpado,mira)
    }
   }
   if(d<HABLAR&&!p.seat&&(!cerca||d<cerca.d))cerca=q
  }
  avanzarPiso()
  if(abierto&&abierto.q!==cerca){abierto.cerrar();abierto=null}
  return cerca
 }
 return {crear,actualizar,lista,abrir,soltar,hablar,etiqueta,get objetivo(){return cerca?.g.position},get ocupado(){return !!abierto?.raton}}
}

// Punto o flecha en el minimapa (440×440, jugador en el centro)
// clave: punto de la historia o destino de la misión; sale más grande y con borde blanco.
export function puntoMini(map,p,x,z,scale,color,clave=false){
 color=colorMapa(color)
 const dx=(x-p.x)*scale,dz=(z-p.z)*scale,r=Math.hypot(dx,dz)
 map.save();map.setTransform(1,0,0,1,0,0);map.translate(220,220)
 if(r<185){
  map.beginPath();map.arc(dx,dz,clave?16:13,0,Math.PI*2);map.fillStyle=color;map.fill()
  map.lineWidth=5;map.strokeStyle=clave?'#fff':'#1c282b';map.stroke()
 }else{
  map.rotate(Math.atan2(dz,dx));map.translate(190,0)
  if(clave)map.scale(1.5,1.5)
  map.beginPath();map.moveTo(14,0);map.lineTo(-9,-11);map.lineTo(-9,11);map.closePath()
  map.fillStyle=color;map.fill();map.lineWidth=4;map.strokeStyle=clave?'#fff':'#1c282b';map.stroke()
 }
 map.restore()
}
