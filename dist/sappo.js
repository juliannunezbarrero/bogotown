// Sappo: la rana de Interactive Media, fotógrafa de carros y motos. Es un NPC
// de adorno (no se habla con ella, no da misiones ni tiene rombo): se queda en
// el andén, mira pasar el tráfico y, cuando un vehículo pasa cerca, levanta la
// cámara, le toma unas fotos y la baja.
// El modelo (sappo.glb, 42 huesos y sin clips) viene de la entrega de Interactive
// Media, reducido a ~13 mil triángulos y texturas de 1024. Como no trae
// animaciones, la pose se escribe aquí sobre los huesos. Todas las rotaciones se
// dan en el espacio del personaje (+Z de frente, +Y arriba, brazo izquierdo en +X)
// y se pasan al eje local de cada hueso con su pose de reposo.
const {sin,cos,abs,min,max,atan2,hypot,sqrt,PI}=Math
const envolver=a=>atan2(sin(a),cos(a)),limitar=(x,a)=>max(-a,min(a,x))
const suave=x=>{const t=max(0,min(1,x));return t*t*(3-2*t)}
// Sitios en el mapa del juego: [x,z,rumbo a mirar]. El rumbo sólo vale mientras no
// haya un vehículo cerca: es hacia donde mira la calle.
export const SITIOS=[
 // Frente a donde empieza el jugador, en el andén de enfrente: en el Parque de la 93
 // (una en la Calle 93A y otra en la 93B) y a cada lado de la Carrera 12 en Andino y la Zona T.
 {nombre:'93a',x:463.9,z:-130.2,a:PI},
 {nombre:'93b',x:498,z:-235.3,a:0},
 {nombre:'andino',x:413,z:1034.2,a:1.32},
 {nombre:'zonat',x:434.5,z:1013.9,a:-1.88},
 // Otros dos puntos lejos de ahí: al sur (Carrera 18, Restrepo) y al oriente (Calle 11, La Candelaria).
 {nombre:'sur',x:-84.9,z:11474.7,a:-1.91},
 {nombre:'oriente',x:1767.1,z:8903.5,a:-1.22}
]
// Para que el jugador no empiece encima de una rana: la usa juego.js al buscar dónde aparecer.
export const ocupaSitio=(x,z,r=0)=>SITIOS.some(s=>Math.hypot(s.x-x,s.z-z)<r+.9)
const ESCALA=1          // tamaño original de la rana (1,90 m): así se ve por encima de los carros parqueados
const VER=170          // más lejos no se dibuja
const ANIMAR=90        // más lejos no se anima
const ALCANCE=42       // distancia máxima a un vehículo para fotografiarlo
const CERCA=5          // más cerca no alcanza a encuadrarlo

// quietos: listas de vehículos parqueados (cars.js: cars e invitados). traffic: los que circulan.
export function sappo({T,scene,p,altura,suelo:sueloDePie,traffic,rides,quietos=[]}){
 const grupos=[]
 let plantilla=null,cargando=false,reintentar=0
 const ejeX=new T.Vector3(1,0,0),ejeY=new T.Vector3(0,1,0),ejeZ=new T.Vector3(0,0,1)
 const q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion()
 const v1=new T.Vector3(),v2=new T.Vector3()

 // ── Plantilla: un solo GLB para todas las ranas ─────────────────────────
 async function cargar(){
  cargando=true
  try{
   const [{GLTFLoader},{clone}]=await Promise.all([import('./GLTFLoader.js'),import('./SkeletonUtils.js')])
   const gltf=await new GLTFLoader().loadAsync(new URL('./sappo/sappo.glb',import.meta.url).href)
   gltf.scene.traverse(o=>{
    if(o.isMesh){o.castShadow=false;o.frustumCulled=false}
    // El barniz del ojo cuesta un pase más: en la calle no se nota.
    if(o.material?.clearcoat)o.material.clearcoat=0
   })
   gltf.scene.updateMatrixWorld(true)
   plantilla={escena:gltf.scene,clone,reposo:leerReposo(gltf.scene)}
  }catch(e){console.warn('Sappo',e);reintentar=performance.now()+10000}
  cargando=false
 }
 // Posición y orientación de cada hueso en reposo, en el espacio del personaje.
 function leerReposo(escena){
  const r={}
  escena.traverse(o=>{
   if(!o.isBone)return
   r[o.name]={pos:o.getWorldPosition(new T.Vector3()),mundo:o.getWorldQuaternion(new T.Quaternion())}
  })
  // Dirección de cada tramo del brazo y longitudes (el brazo derecho es el espejo).
  const lado=l=>{
   const S=r['UpperArm'+l].pos,E=r['LowerArm'+l].pos,H=r['Hand'+l].pos
   return {S,E,H,l1:S.distanceTo(E),l2:E.distanceTo(H),d1:E.clone().sub(S).normalize(),d2:H.clone().sub(E).normalize()}
  }
  r.brazo={L:lado('L'),R:lado('R')}
  return r
 }
 // Giro en el espacio del personaje →cuaternión local del hueso (post‑multiplica el reposo).
 function aLocal(h,D,fuera){
  const w=h.reposo.mundo
  fuera.copy(w).invert().multiply(D).multiply(w)
  return fuera
 }
 // Dos huesos hacia una mano que debe quedar en `objetivo` (espacio del personaje).
 // `polo` indica hacia dónde sube el codo. Devuelve los giros del brazo y del antebrazo.
 function brazoA(b,objetivo,polo,D1,D2){
  const dir=v1.copy(objetivo).sub(b.S),alcance=b.l1+b.l2
  let d=dir.length();dir.divideScalar(d||1)
  d=min(d,alcance*.985)
  const a=(b.l1*b.l1-b.l2*b.l2+d*d)/(2*d),h=sqrt(max(0,b.l1*b.l1-a*a))
  const perp=v2.copy(polo).addScaledVector(dir,-polo.dot(dir)).normalize()
  const codo=new T.Vector3().copy(b.S).addScaledVector(dir,a).addScaledVector(perp,h)
  D1.setFromUnitVectors(b.d1,codo.clone().sub(b.S).normalize())
  const d2actual=b.d2.clone().applyQuaternion(D1),mano=new T.Vector3().copy(b.S).addScaledVector(dir,d)
  D2.setFromUnitVectors(d2actual,mano.sub(codo).normalize())
 }

 // ── Una rana ────────────────────────────────────────────────────────────
 function armar(sitio){
  const e=plantilla.clone(plantilla.escena),h=plantilla.reposo
  e.scale.setScalar(ESCALA)
  const hueso={}
  e.traverse(o=>{if(o.isBone)hueso[o.name]=o})
  // Pose de foto: dos manos al frente, a la altura de la barbilla.
  const foto={}
  const pol=(s)=>new T.Vector3(s*.5,-1,-.35)
  for(const [lado,s] of [['L',1],['R',-1]]){
   const D1=new T.Quaternion(),D2=new T.Quaternion()
   brazoA(h.brazo[lado],new T.Vector3(s*.15,1.33,.23),pol(s),D1,D2)
   foto['UpperArm'+lado]=D1;foto['LowerArm'+lado]=D2
  }
  // Cámara: caja con lente, visor y flash, en el espacio del personaje.
  const camara=new T.Group()
  const negro=new T.MeshStandardMaterial({color:0x1b1d21,roughness:.5,metalness:.3})
  const plata=new T.MeshStandardMaterial({color:0xb9bec4,roughness:.35,metalness:.7})
  const cuerpo=new T.Mesh(new T.BoxGeometry(.26,.15,.09),negro),tapa=new T.Mesh(new T.BoxGeometry(.26,.04,.092),plata)
  tapa.position.y=.075
  const lente=new T.Mesh(new T.CylinderGeometry(.052,.058,.07,18),negro);lente.rotation.x=PI/2;lente.position.z=.075
  const cristal=new T.Mesh(new T.CircleGeometry(.04,18),new T.MeshStandardMaterial({color:0x2a3d66,roughness:.08,metalness:.9}));cristal.position.z=.111
  const flash=new T.Mesh(new T.BoxGeometry(.04,.028,.01),new T.MeshBasicMaterial({color:0xffffff}));flash.position.set(.09,.055,.047)
  camara.add(cuerpo,tapa,lente,cristal,flash)
  for(const o of camara.children)o.userData.sinPiso=true
  const destello=new T.Sprite(new T.SpriteMaterial({color:0xfff6dc,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false}))
  destello.position.set(.09,.06,.12);destello.scale.setScalar(.9);destello.userData.sinPiso=true
  camara.add(destello)
  camara.visible=false
  e.add(camara)
  const g=new T.Group()
  g.add(e)
  g.userData.sinPiso=true;g.userData.figuraSol=true
  g.userData.sappo=sitio.nombre
  g.position.set(sitio.x,sueloDePie(altura,sitio.x,sitio.z),sitio.z)
  g.rotation.y=sitio.a
  scene.add(g)
  const r={g,e,sitio,hueso,foto,camara,destello,flash,
   fase:'espera',t:0,tomas:0,proxima:1+Math.random()*2,ultimo:null,blanco:null,k:0,yaw:sitio.a,
   parpado:3+Math.random()*3,cierre:0,semilla:Math.random()*100,d:Infinity,ocupado:0}
  g.userData.estado=r
  return r
 }

 // Un vehículo al azar entre los que están a tiro, en movimiento o parqueados, sin repetir el
 // de la foto anterior. Sólo los que quedan del lado de la calle (hasta ~100° de donde mira).
 function elegir(r){
  const {x,z,a}=r.sitio,fx=sin(a),fz=cos(a)
  let mejor=null,n=0
  const mirar=q=>{
   if(!q?.obj?.visible||q.inactivo||q.x>9e4||q===r.ultimo)return
   const dx=q.x-x,dz=q.z-z,d=dx*dx+dz*dz
   if(d>ALCANCE*ALCANCE||d<CERCA*CERCA||dx*fx+dz*fz<-.17*sqrt(d))return
   if(Math.random()*++n<1)mejor=q
  }
  for(const q of traffic)mirar(q)
  for(const l of quietos)for(const q of l)mirar(q)
  for(const q of rides)if(!q.tomado)mirar(q)
  return mejor
 }

 // Pose del cuadro actual: respiración, cuello, parpadeo y brazos con la cámara.
 const D=new T.Quaternion(),L=new T.Quaternion(),ID=new T.Quaternion()
 function poner(r,t,mira,elevar){
  const h=plantilla.reposo,H=r.hueso
  const aplicar=(nombre,delta)=>{
   const b=H[nombre];if(!b)return
   aLocal({reposo:h[nombre]},delta,L)
   b.quaternion.copy(b.userData.base).multiply(L)
  }
  const s=r.semilla
  // Respiración y cambio de peso.
  const resp=sin(t*1.9+s)*.014
  aplicar('Hips',D.setFromAxisAngle(ejeY,sin(t*.5+s)*.03))
  aplicar('Spine',q1.setFromAxisAngle(ejeX,resp-.02*elevar))
  aplicar('Chest',q1.setFromAxisAngle(ejeX,resp*.7))
  // Cuello y cabeza hacia lo que mira.
  const yaw=mira?mira.yaw:sin(t*.3+s)*.25,pitch=mira?mira.pitch:.02*sin(t*.4+s)
  q1.setFromAxisAngle(ejeY,yaw*.4);q2.setFromAxisAngle(ejeX,pitch*.4)
  aplicar('Neck',q1.multiply(q2))
  q1.setFromAxisAngle(ejeY,yaw*.5);q2.setFromAxisAngle(ejeX,pitch*.6-.1*elevar)
  aplicar('Head',q1.multiply(q2))
  // Brazos: en reposo cuelgan un poco más que en la pose A; al levantar, a la cámara.
  const k=suave(elevar)
  for(const lado of ['L','R']){
   const s2=lado==='L'?1:-1
   // Reposo: los brazos se pegan al cuerpo y se mecen con la respiración.
   q1.setFromAxisAngle(ejeZ,-s2*(.42+resp*2))
   q3.copy(r.foto['UpperArm'+lado])
   // Mezcla de la pose de reposo con la pose de foto.
   ID.identity().slerp(q3,k)
   q2.copy(q1).slerp(ID,k)
   aplicar('UpperArm'+lado,q2)
   ID.identity().slerp(r.foto['LowerArm'+lado],k)
   aplicar('LowerArm'+lado,ID)
  }
  // Parpadeo: el párpado baja sobre el ojo.
  if(r.cierre>0){
   const c=sin(PI*(1-r.cierre/.18))
   for(const lado of ['L','R'])aplicar('Lid'+lado,q1.setFromAxisAngle(ejeX,-.9*c))
  }else for(const lado of ['L','R'])aplicar('Lid'+lado,ID.identity())
 }

 function actualizar(dt,now){
  if(!plantilla){
   if(!cargando&&performance.now()>=reintentar){
    // Sólo se baja el modelo cuando el jugador está cerca de alguna.
    for(const s of SITIOS)if(hypot(s.x-p.x,s.z-p.z)<VER){cargar();break}
   }
   return
  }
  const t=now/1000
  for(const s of SITIOS){
   let r=grupos.find(q=>q.sitio===s)
   const d=hypot(s.x-p.x,s.z-p.z)
   if(!r){
    if(d>=VER)continue
    r=armar(s);grupos.push(r)
    for(const b of Object.values(r.hueso))b.userData.base=b.quaternion.clone()
    r.hueso.Hips.userData.base=r.hueso.Hips.quaternion.clone()
   }
   r.d=d
   const ve=d<VER
   r.g.visible=ve
   if(!ve||d>ANIMAR)continue
   // Altura del piso: se vuelve a leer a ratos, por si la página del relieve llegó tarde.
   if((r.ocupado-=dt)<=0){r.ocupado=1;r.g.position.y=sueloDePie(altura,s.x,s.z)}
   dt=min(dt||.016,.1)
   // Qué fotografiar.
   if(r.fase==='espera'||r.fase==='tomando'){
    if(!r.blanco||!r.blanco.obj?.visible||hypot(r.blanco.x-s.x,r.blanco.z-s.z)>ALCANCE+6)r.blanco=null
    if(!r.blanco&&(r.revisar=(r.revisar||0)-dt)<=0){r.revisar=.5;r.blanco=elegir(r)}
   }
   // Hacia dónde gira el cuerpo.
   let mira=null
   if(r.blanco){
    const dx=r.blanco.x-s.x,dz=r.blanco.z-s.z
    const a=atan2(dx,dz),da=envolver(a-r.yaw)
    r.yaw+=limitar(da,dt*2.2)
    // El cuello alcanza hasta cierto punto; el cuerpo hace el resto.
    mira={yaw:envolver(a-r.yaw),pitch:.0}
   }else{
    const da=envolver(s.a-r.yaw);r.yaw+=limitar(da,dt*.8)
   }
   r.g.rotation.y=r.yaw
   // Máquina de estados.
   r.t+=dt
   if(r.fase==='espera'){
    r.k=max(0,r.k-dt*2.2)
    if(r.blanco&&(r.proxima-=dt)<=0&&abs(envolver(atan2(r.blanco.x-s.x,r.blanco.z-s.z)-r.yaw))<.5){r.fase='subiendo';r.t=0;r.tomas=3+(Math.random()*3|0)}
   }else if(r.fase==='subiendo'){
    r.k=min(1,r.k+dt*2.4)
    if(r.k>=1){r.fase='tomando';r.t=0;r.sigue=.55}
   }else if(r.fase==='tomando'){
    r.k=1
    if((r.sigue-=dt)<=0){
     if(r.tomas>0&&r.blanco){
      // Una ráfaga: varias fotos seguidas, y a veces cambia de vehículo entre una y otra.
      r.tomas--;r.fogonazo=.14;r.sigue=1.2+Math.random()*.9;r.ultimo=r.blanco
      if(Math.random()<.4)r.blanco=elegir(r)||r.blanco
     }else{r.fase='bajando';r.t=0}
    }
   }else if(r.fase==='bajando'){
    r.k=max(0,r.k-dt*2.2)
    if(r.k<=0){r.fase='espera';r.proxima=5+Math.random()*6;r.blanco=null}
   }
   // Destello.
   if(r.fogonazo>0){
    r.fogonazo-=dt
    const f=max(0,r.fogonazo/.14)
    r.destello_op=f
   }else r.destello_op=0
   r.destello.material.opacity=r.destello_op
   r.flash.material.color.setScalar(.35+.65*r.destello_op)
   // Parpadeo.
   if(r.cierre>0)r.cierre=max(0,r.cierre-dt)
   else if((r.parpado-=dt)<=0){r.cierre=.18;r.parpado=2.5+Math.random()*4}
   r.camara.visible=r.k>.02
   if(r.camara.visible){
    const k=suave(r.k)
    r.camara.position.set(0,1.0+.4*k,.1+.26*k)
    r.camara.scale.setScalar(.6+.55*k)
    r.camara.rotation.set(-.12*(1-k),0,0)
   }
   poner(r,t,mira,r.k)
  }
 }
 return {actualizar,grupos}
}
