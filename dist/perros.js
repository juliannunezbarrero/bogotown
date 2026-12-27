// Perros del norte de Bogotá: el paseador con su jauría por la Carrera 15, otro
// esperando en la esquina del Parque de la 93, perros sueltos en el prado y
// peatones de vida.js que sacan uno o dos perros con correa.
// Un solo modelo (calle/perro.bin, source/perros/convertir.py): un escaneo de
// pastor con seis ciclos horneados en una textura de vértices. Todos los perros
// son una InstancedMesh; la raza sale del tinte, la escala, el ancho y el largo
// de las patas. Las correas son una sola LineSegments y las sombras de contacto
// otra InstancedMesh: tres dibujos más una persona por escena cercana.
import {R} from './nivelGrafico.js'
import {T,scene,mobile} from './render.js'
import {altura} from './relieve.js'
import {bloqueo,calleCercana} from './espacio.js'
import {bytes} from './vida.js'
import {modeloPersona,escenaEditable,personaDe} from './modelosPersonas.js'
import {sueloDePie} from './personajes.js'
const {sin,cos,atan2,hypot,min,max,abs,floor,sqrt,PI}=Math
const envolver=a=>atan2(sin(a),cos(a)),limitar=(x,a,b)=>max(a,min(b,x))
const MAX=R.baja?2:mobile?6:12,RADIO=mobile||R.baja?42:62,DUENOS=mobile||R.baja?1:3
// Razas del norte: [cruz m, largo de patas, ancho, color sRGB, cuánto tiñe].
// El tinte sobre el pelaje del pastor conserva sus sombras; 0 deja el pastor.
const RAZAS={
 golden:[.57,1,1.06,0xc4a27a,.9],labrador:[.56,1,1.12,0xd9c194,.9],negro:[.56,1,1.1,0x24211e,.92],
 criollo:[.47,1,.98,0x8a6040,.6],crema:[.44,.95,1,0xd8cbb2,.85],pastor:[.6,1,1,0,0],
 schnauzer:[.38,.88,1.02,0x7a7875,.9],beagle:[.37,.78,1.06,0xa8743f,.4],
 bulldog:[.31,.6,1.32,0x9c8466,.85],pug:[.3,.64,1.22,0xcfb488,.8]
}
const CORREAS=[0xb3262b,0x1f4f9a,0x151515,0x2f7a3d,0xd2701f,0x6a2f87,0x2c8c99,0xc9b21c]
// Escenas fijas. Ruta del paseador en la franja libre del andén oriental de la
// 15 (sardinel en x≈99,8; la ruta de vida.js va por x=105,5). La esquina del
// parque queda entre el sardinel de la 93A (z≈-144,5) y la ruta de z=-148,45.
const ESCENAS=[
 {tipo:'paseo',x:103.35,z:-26,u:103.35,v:-71,a:PI,correa:2.1,persona:[0,7],
  razas:['golden','labrador','criollo','schnauzer','pug','beagle','bulldog','negro']},
 {tipo:'espera',x:397.7,z:-146.4,a:-.5,correa:2.2,persona:[0,12],
  razas:['labrador','crema','pug','pastor','golden','schnauzer','criollo'],
  puestos:[[-1.3,-.4,'sentado'],[1.2,.2,'echado'],[.3,1.05,'sentado'],[-2.1,.6,'echado'],[2.2,-.2,'quieto'],[-.6,1.1,'olfatear'],[1.5,1,'echado']]},
 {tipo:'sueltos',x:452,z:-177,a:.4,persona:[1,5],razas:['golden','criollo','bulldog']},
 // Multicentro: paseo por el andén de la Calle 122 y perros sueltos en el prado del parque.
 {tipo:'paseo',x:250,z:-3060.6,u:292,v:-3079.8,a:2,correa:2.1,persona:[1,5],razas:['golden','schnauzer','labrador','beagle']},
 {tipo:'sueltos',x:428,z:-3270,a:-1.2,persona:[0,12],razas:['labrador','criollo','pug']}
]
// ---------------------------------------------------------------- Modelo
let modelo=null,cargando=false
async function cargar(){
 const buf=await bytes('perro',AbortSignal.timeout(10000)),dv=new DataView(buf),n=dv.getUint32(4,true)
 const cab=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,8,n)))
 const al4=b=>b+(-b%4+4)%4
 let o=8+n
 const idx=new Uint16Array(buf,o,cab.i);o+=al4(cab.i*2)
 const uv=new Uint16Array(buf,o,cab.v*2);o+=al4(cab.v*4)
 const N=cab.v*3,F=cab.cuadros
 const qp=new Int16Array(buf,o,N*F);o+=al4(N*F*2)
 const qn=new Int8Array(buf,o,N*F);o+=al4(N*F)
 const imagen=await createImageBitmap(new Blob([new Uint8Array(buf,o,cab.tex)],{type:'image/webp'}))
 // Cada cuadro ocupa R filas de W vértices; las diferencias se acumulan por ciclo.
 const W=1024,R=Math.ceil(cab.v/W),pos=new Float32Array(W*R*F*4),nrm=new Uint8Array(W*R*F*4)
 const a=new Int32Array(N),b=new Int32Array(N),{min:lo,max:hi}=cab
 // Ceder entre cuadros sin interrumpir la reconstrucción de las diferencias.
 let inicio=performance.now()
 for(const [,ini,cuantos] of cab.ciclos)for(let f=ini;f<ini+cuantos;f++){
  if(f&&performance.now()-inicio>1){
   await new Promise(resolver=>setTimeout(resolver,0))
   inicio=performance.now()
  }
  for(let k=0;k<N;k++){
   const j=f*N+k
   a[k]=f===ini?qp[j]:((a[k]+qp[j]+32768)&65535)-32768
   b[k]=f===ini?qn[j]:((b[k]+qn[j]+128)&255)-128
   const i=k/3|0,c=k%3,t=(f*R*W+i)*4+c
   pos[t]=lo[c]+(a[k]+32768)/65535*(hi[c]-lo[c]);nrm[t]=b[k]+128
  }
 }
 const textura=(datos,tipo)=>{const t=new T.DataTexture(datos,W,R*F,T.RGBAFormat,tipo);t.needsUpdate=true;return t}
 const posTex=textura(pos,T.FloatType),nrmTex=textura(nrm,T.UnsignedByteType)
 const quieto=cab.ciclos.find(c=>c[0]==='quieto')[1],g=new T.BufferGeometry()
 const reposo=new Float32Array(N),normal=new Float32Array(N)
 for(let i=0;i<cab.v;i++)for(let c=0;c<3;c++){
  const t=((quieto*R+(i/W|0))*W+i%W)*4+c
  reposo[i*3+c]=pos[t];normal[i*3+c]=(nrm[t]-128)/127
 }
 g.setIndex(new T.BufferAttribute(idx,1))
 g.setAttribute('position',new T.BufferAttribute(reposo,3))
 g.setAttribute('normal',new T.BufferAttribute(normal,3))
 g.setAttribute('uv',new T.BufferAttribute(uv,2,true))
 const mapa=new T.Texture(imagen);mapa.flipY=false;mapa.colorSpace=T.SRGBColorSpace;mapa.anisotropy=4;mapa.needsUpdate=true
 const vientre=.46*cab.alto
 const material=new T.MeshStandardMaterial({map:mapa,roughness:1,metalness:0})
 material.onBeforeCompile=s=>{
  s.uniforms.posTex={value:posTex};s.uniforms.nrmTex={value:nrmTex}
  s.vertexShader=`uniform highp sampler2D posTex;uniform sampler2D nrmTex;
attribute vec4 cuadros,cuadrosB,pelaje;varying vec4 vPelaje;
ivec2 celda(float f){return ivec2(gl_VertexID%${W},int(f)*${R}+gl_VertexID/${W});}
vec3 posDe(float f){return texelFetch(posTex,celda(f),0).xyz;}
vec3 nrmDe(float f){return texelFetch(nrmTex,celda(f),0).xyz*(255./127.)-128./127.;}
`+s.vertexShader.replace('#include <beginnormal_vertex>',`vec3 objectNormal=normalize(mix(
 mix(nrmDe(cuadros.x),nrmDe(cuadros.y),cuadros.z),mix(nrmDe(cuadrosB.x),nrmDe(cuadrosB.y),cuadrosB.z),cuadros.w));`)
   .replace('#include <begin_vertex>',`vec3 transformed=mix(mix(posDe(cuadros.x),posDe(cuadros.y),cuadros.z),
 mix(posDe(cuadrosB.x),posDe(cuadrosB.y),cuadrosB.z),cuadros.w);
 // Patas cortas: se comprime solo lo que queda bajo el vientre.
 transformed.y=transformed.y<${vientre.toFixed(4)}?transformed.y*cuadrosB.w:transformed.y-${vientre.toFixed(4)}*(1.-cuadrosB.w);
 vPelaje=pelaje;`)
  s.fragmentShader='varying vec4 vPelaje;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 // El tinte conserva el relieve del pelaje (luminancia relativa) y aclara la silla negra.
 {float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));
 diffuseColor.rgb=mix(diffuseColor.rgb,vPelaje.rgb*clamp(pow(l/.1,.38),.35,1.25),vPelaje.a);}`)
 }
 material.customProgramCacheKey=()=>'perro-vat-1'
 const ciclos={}
 for(const [nombre,ini,cuantos,zancada] of cab.ciclos)ciclos[nombre]={ini,n:cuantos,zancada}
 return {g,material,ciclos,collar:cab.collar,vientre,alto:cab.alto}
}
// ---------------------------------------------------------------- Personas
// Una persona realista con sus clips Walk e Idle, la mano derecha adelante
// sosteniendo las correas. Sin el IK de vida.js: solo para las escenas fijas.
const brazoU=new T.Quaternion(),brazoL=new T.Quaternion()
async function persona([tipo,semilla]){
 const nombre=personaDe(tipo,semilla),m=await modeloPersona(nombre)
 const g=m.asset?.extras?.realista?m.clone(m.scene):escenaEditable(m)
 const mix=new T.AnimationMixer(g),clip=n=>m.animations.find(c=>c.name===n)
 const andar=mix.clipAction(clip('Walk')),quieto=mix.clipAction(clip('Idle'))
 andar.play();quieto.play();andar.weight=0
 const ua=g.getObjectByName('UpperArm_R'),la=g.getObjectByName('LowerArm_R'),mano=g.getObjectByName('Hand_R')
 const k=Math.sign(la.position.x)||-1
 const q1=new T.Quaternion().setFromUnitVectors(la.position.clone().normalize(),new T.Vector3(k*.2,-.93,.3).normalize())
 const q2=new T.Quaternion().setFromUnitVectors(mano.position.clone().normalize(),
  new T.Vector3(k*.12,-.42,.9).normalize().applyQuaternion(q1.clone().invert()))
 g.scale.setScalar(.97+(semilla%7)*.01)
 g.traverse(o=>{if(o.isMesh)o.receiveShadow=true})
 g.visible=false;g.userData.perros=true;scene.add(g)
 return {g,mix,andar,quieto,ua,la,mano,q1,q2,dur:andar.getClip().duration,v:0,peso:0}
}
function animarPersona(h,dt,v){
 // Zancada de vida.js: 2,63·L·(v/√(gL))^0,55 con L≈0,85 m.
 h.peso+=((v>.15?1:0)-h.peso)*min(1,dt*5)
 h.andar.weight=h.peso;h.quieto.weight=1-h.peso
 if(v>.15)h.andar.timeScale=v*h.dur/(2.63*.85*(v/sqrt(9.8*.85))**.55*h.g.scale.y)
 h.mix.update(dt)
 brazoU.copy(h.q1);brazoL.copy(h.q2)
 h.ua.quaternion.slerp(brazoU,.85);h.la.quaternion.slerp(brazoL,.85)
}
// ---------------------------------------------------------------- Creación
export function perros(){
 const v=new T.Vector3(),m4=new T.Matrix4(),qq=new T.Quaternion(),esc=new T.Vector3(),arriba=new T.Vector3(0,1,0)
 let malla=null,sombras=null,correas=null,cuadros,cuadrosB,pelaje,tiempo=0,ultimoBarrido=-1
 const activos=[],escenas=ESCENAS.map(e=>({...e,activa:false,perros:[],h:null,cargandoPersona:false}))
 const duenos=new Map()  // peatón de vida.js → {perros}
 function montar(){
  const {g,material}=modelo
  malla=new T.InstancedMesh(g,material,MAX)
  cuadros=new T.InstancedBufferAttribute(new Float32Array(MAX*4),4).setUsage(T.DynamicDrawUsage)
  cuadrosB=new T.InstancedBufferAttribute(new Float32Array(MAX*4),4).setUsage(T.DynamicDrawUsage)
  pelaje=new T.InstancedBufferAttribute(new Float32Array(MAX*4),4).setUsage(T.DynamicDrawUsage)
  g.setAttribute('cuadros',cuadros);g.setAttribute('cuadrosB',cuadrosB);g.setAttribute('pelaje',pelaje)
  malla.instanceMatrix.setUsage(T.DynamicDrawUsage)
  malla.count=0;malla.boundingSphere=new T.Sphere();malla.userData.sinPiso=malla.userData.perros=true;malla.receiveShadow=true
  malla.userData.anticiparMateriales=true
  scene.add(malla)
  // Sombra de contacto: un disco difuso por perro y por persona de las escenas.
  const d=32,alfa=new Uint8Array(d*d*4)
  for(let i=0;i<d;i++)for(let j=0;j<d;j++){
   const r=hypot(i-d/2+.5,j-d/2+.5)/(d/2),k=(i*d+j)*4
   alfa[k]=alfa[k+1]=alfa[k+2]=255*(1-limitar((r-.25)/.75,0,1))**1.6;alfa[k+3]=255
  }
  const mapa=new T.DataTexture(alfa,d,d);mapa.needsUpdate=true;mapa.magFilter=mapa.minFilter=T.LinearFilter
  const disco=new T.PlaneGeometry(1,1).rotateX(-PI/2)
  sombras=new T.InstancedMesh(disco,new T.MeshBasicMaterial({color:0x0c0a08,alphaMap:mapa,transparent:true,opacity:.55,
   depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),MAX+escenas.length)
  sombras.instanceMatrix.setUsage(T.DynamicDrawUsage);sombras.count=0;sombras.boundingSphere=new T.Sphere()
  sombras.userData.anticiparMateriales=true
  sombras.renderOrder=1;sombras.userData.sinPiso=sombras.userData.perros=true;scene.add(sombras)
  const seg=10,pos=new Float32Array(MAX*seg*6),col=new Float32Array(MAX*seg*6)
  const lg=new T.BufferGeometry()
  lg.setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage))
  lg.setAttribute('color',new T.BufferAttribute(col,3).setUsage(T.DynamicDrawUsage))
  correas=new T.LineSegments(lg,new T.LineBasicMaterial({vertexColors:true}))
  correas.frustumCulled=false;correas.userData.sinPiso=correas.userData.perros=true;scene.add(correas)
 }
 // ------------------------------------------------ Un perro
 function nuevoPerro(raza,semilla,x,z,a){
  const [cruz,patas,ancho,color,tinte]=RAZAS[raza]
  const c=new T.Color(color).convertSRGBToLinear()
  const s=cruz/(.6-modelo.vientre*(1-patas))
  return {raza,s,patas,ancho,c,tinte,x,z,a,y:0,v:0,semilla,clip:'quieto',fase:(semilla%97)/97,
   antes:null,mezcla:1,postura:'quieto',reloj:2+semilla%7,correa:CORREAS[semilla%CORREAS.length],visible:true}
 }
 // Un paso libre: sin obstáculos fijos y, salvo que el dueño esté cruzando, fuera de la calzada.
 function libre(x,z,r,calzada){
  if(bloqueo(x,z,r,null,false))return false
  return calzada||calleCercana(x,z)[0]>.3
 }
 // Persecución con rumbo: el perro gira y avanza hacia donde debe estar,
 // sumando la velocidad del objetivo para no quedarse atrás.
 function mover(q,tx,tz,vx,vz,vmax,dt,calzada){
  let dx=(tx-q.x)*2.2+vx,dz=(tz-q.z)*2.2+vz
  const d=hypot(tx-q.x,tz-q.z),deseo=d<.12&&hypot(vx,vz)<.1?0:min(vmax,hypot(dx,dz))
  if(deseo>.05){
   const r=envolver(atan2(dx,dz)-q.a),giro=(2.2+2.4*min(q.v,2))*dt
   q.a+=limitar(r,-giro,giro)
   q.v+=limitar((abs(r)>1.4?min(deseo,.45):deseo)-q.v,-5*dt,3.2*dt)
  }else q.v=max(0,q.v-5*dt)
  if(q.v<.01)return
  const nx=q.x+sin(q.a)*q.v*dt,nz=q.z+cos(q.a)*q.v*dt
  if(cabe(q,nx,nz,calzada)){q.x=nx;q.z=nz}
  else if(cabe(q,nx,q.z,calzada))q.x=nx
  else if(cabe(q,q.x,nz,calzada))q.z=nz
  else q.v*=.4
 }
 // El cuerpo: el centro y la cabeza y la grupa, a un tercio del largo.
 function cabe(q,x,z,calzada){
  const r=.11*q.s/.6+.04,l=.34*q.s/.6,u=sin(q.a)*l,w=cos(q.a)*l
  return libre(x,z,r,calzada)&&libre(x+u,z+w,r*.8,calzada)&&libre(x-u,z-w,r*.8,calzada)
 }
 // Empujones entre perros y con el dueño, sin meterlos en un poste o una caneca.
 function empujar(q,dx,dz,calzada){
  if(cabe(q,q.x+dx,q.z+dz,calzada)){q.x+=dx;q.z+=dz}
 }
 function separar(lista,cx,cz,calzada=false){
  for(let i=0;i<lista.length;i++){
   const a=lista[i]
   for(let j=i+1;j<lista.length;j++){
    const b=lista[j],dx=b.x-a.x,dz=b.z-a.z,d=hypot(dx,dz),m=.28*(a.s+b.s)/.6
    if(d>1e-4&&d<m){const k=(m-d)*.5/d;empujar(a,-dx*k,-dz*k,calzada);empujar(b,dx*k,dz*k,calzada)}
   }
   const dx=a.x-cx,dz=a.z-cz,d=hypot(dx,dz)
   if(d>1e-4&&d<.42){const k=(.42-d)/d;empujar(a,dx*k,dz*k,calzada)}
  }
 }
 // Una correa no deja alejar al perro más allá de su largo desde la mano.
 function sujetar(q,mx,mz,largo){
  const dx=q.x-mx,dz=q.z-mz,d=hypot(dx,dz)
  if(d>largo){q.x=mx+dx*largo/d;q.z=mz+dz*largo/d;q.v=min(q.v,1.6)}
 }
 // Ciclo según la velocidad (paso, o trote si el paso iría muy rápido) o la postura.
 function elegir(q,dt){
  const c=modelo.ciclos
  let clip=q.postura,ritmo=1/4
  // Histéresis: sin parpadeo entre el paso y la postura al arrancar o frenar.
  if(q.v>(q.clip==='paso'||q.clip==='trote'?.05:.12)){
   const paso=q.v/(c.paso.zancada*q.s)
   clip=paso>2.9||q.v>2.1?'trote':'paso'
   ritmo=q.v/(c[clip].zancada*q.s)
  }else if(clip==='olfatear')ritmo=1/3
  if(clip!==q.clip){
   const lento=clip==='sentado'||clip==='echado'||q.clip==='sentado'||q.clip==='echado'
   q.antes={clip:q.clip,fase:q.fase};q.clip=clip;q.mezcla=0;q.tMezcla=lento?.7:.22
   if(clip!=='paso'&&clip!=='trote')q.fase=(q.semilla%13)/13
  }
  q.fase=(q.fase+ritmo*dt)%1
  if(q.mezcla<1)q.mezcla=min(1,q.mezcla+dt/q.tMezcla)
 }
 function filas(clip,fase,arr,i){
  const c=modelo.ciclos[clip],f=fase*c.n,a=floor(f)%c.n
  arr[i]=c.ini+a;arr[i+1]=c.ini+(a+1)%c.n;arr[i+2]=f-floor(f)
 }
 // Punto del collar en el mundo, del mismo cuadro que dibuja el sombreador.
 function collar(q,sal){
  const c=modelo.ciclos[q.clip],f=q.fase*c.n,a=floor(f)%c.n,b=(a+1)%c.n,t=f-floor(f),C=modelo.collar
  let x=0,y=0,z=0
  for(const [k,w] of [[c.ini+a,(1-t)*q.mezcla],[c.ini+b,t*q.mezcla]]){x+=C[k*3]*w;y+=C[k*3+1]*w;z+=C[k*3+2]*w}
  if(q.mezcla<1){
   const p=modelo.ciclos[q.antes.clip],g=q.antes.fase*p.n,i=floor(g)%p.n,w=1-q.mezcla
   x+=C[(p.ini+i)*3]*w;y+=C[(p.ini+i)*3+1]*w;z+=C[(p.ini+i)*3+2]*w
  }
  const V=modelo.vientre
  y=y<V?y*q.patas:y-V*(1-q.patas)
  x*=q.s*q.ancho;y*=q.s;z*=q.s
  return sal.set(q.x+x*cos(q.a)+z*sin(q.a),q.y+y,q.z-x*sin(q.a)+z*cos(q.a))
 }
 // ------------------------------------------------ Escenas fijas
 function sueloEscena(e,x,z){return sueloDePie(altura,x,z)}
 async function prepararPersona(e){
  e.cargandoPersona=true
  try{e.h=await persona(e.persona)}catch(err){console.warn(err);e.reintento=tiempo+10}
  e.cargandoPersona=false
 }
 function activar(e){
  e.activa=true;e.t=0;e.pos=0;e.sentido=1;e.pausa=3
  e.hx=e.x;e.hz=e.z;e.ha=e.a
  const cuantos=mobile?Math.ceil(e.razas.length*.62):e.razas.length
  e.perros=e.razas.slice(0,cuantos).map((r,i)=>{
   const s=Math.imul(i+1,2654435761)>>>8^(e.x*13|0)
   let x=e.x,z=e.z
   if(e.puestos){const [px,pz]=e.puestos[i],c=cos(e.a),sn=sin(e.a);x+=px*c+pz*sn;z+=-px*sn+pz*c}
   else{x+=sin(e.a)*(1+.4*(i>>2))+cos(e.a)*((i%4)-1.5)*.5;z+=cos(e.a)*(1+.4*(i>>2))-sin(e.a)*((i%4)-1.5)*.5}
   const q=nuevoPerro(r,s,x,z,e.a+(s%5-2)*.5)
   if(e.puestos)q.postura=e.puestos[i][2]
   if(e.tipo==='sueltos')q.postura=i===2?'echado':'quieto'
   q.ix=x;q.iz=z
   return q
  })
 }
 function desactivar(e){e.activa=false;e.perros=[];if(e.h)e.h.g.visible=false}
 function escena(e,dt,p){
  const h=e.h
  if(e.tipo==='paseo'){
   // Ida y vuelta por el andén, con paradas en los extremos y a mitad.
   const L=hypot(e.u-e.x,e.v-e.z),ux=(e.u-e.x)/L,uz=(e.v-e.z)/L
   let vel=0
   if(e.pausa>0)e.pausa-=dt
   else{
    vel=.98;e.pos+=e.sentido*vel*dt
    if(e.pos>=L||e.pos<=0){e.pos=limitar(e.pos,0,L);e.sentido*=-1;e.pausa=5+(e.t%3)}
    else if(abs(e.pos-L*.5)<vel*dt*.6)e.pausa=4
   }
   const objetivo=atan2(ux*e.sentido,uz*e.sentido)
   e.ha+=envolver(objetivo-e.ha)*min(1,dt*(e.pausa>0?1.2:3))
   e.hx=e.x+ux*e.pos;e.hz=e.z+uz*e.pos
   e.vx=ux*e.sentido*vel;e.vz=uz*e.sentido*vel
   if(h)animarPersona(h,dt,vel)
  }else{e.vx=e.vz=0;if(h)animarPersona(h,dt,0)}
  if(h){
   h.g.position.set(e.hx,sueloEscena(e,e.hx,e.hz),e.hz);h.g.rotation.y=e.ha;h.g.visible=true
   h.mano.updateWorldMatrix(true,false);h.mano.getWorldPosition(v);e.mx=v.x;e.my=v.y;e.mz=v.z
  }else{e.mx=e.hx;e.mz=e.hz;e.my=sueloEscena(e,e.hx,e.hz)+.85}
  const fx=sin(e.ha),fz=cos(e.ha)
  e.perros.forEach((q,i)=>{
   q.reloj-=dt
   if(e.tipo==='paseo'){
    // Jauría en abanico delante del paseador; en las paradas cada perro se queda.
    const lado=((i%4)-1.5)*.46+(i>>2)*.2,frente=1.05+.55*(i>>2)+.12*sin(e.t*.7+i)
    if(e.pausa>0&&q.v<.3){
     if(q.reloj<0){q.postura=['olfatear','quieto','sentado','olfatear'][(q.semilla+floor(e.t/6))%4];q.reloj=3+q.semilla%4}
     mover(q,q.x,q.z,0,0,1.2,dt,false)
    }else{q.postura='quieto';mover(q,e.hx+fx*frente+fz*lado,e.hz+fz*frente-fx*lado,e.vx,e.vz,2.4,dt,false)}
    sujetar(q,e.hx,e.hz,e.correa)
   }else if(e.tipo==='espera'){
    // Cada tanto uno se levanta, da una vuelta corta y vuelve a echarse.
    if(q.reloj<0){
     q.reloj=9+q.semilla%11
     if(q.postura!=='quieto'&&(q.semilla+floor(e.t))%3===0){q.paseo=2.5;q.postura='quieto'}
     else q.postura=e.puestos[i][2]
    }
    let tx=q.ix,tz=q.iz
    if(q.paseo>0){q.paseo-=dt;tx+=.8*sin(q.semilla+e.t*.8);tz+=.8*cos(q.semilla+e.t*.8)}
    else if(q.paseo<=0&&q.postura==='quieto'&&q.reloj<6)q.postura=e.puestos[i][2]
    mover(q,tx,tz,0,0,1.3,dt,false)
    sujetar(q,e.hx,e.hz,e.correa)
   }else{
    // Sueltos: los dos primeros se persiguen en el prado; el tercero, echado junto al dueño.
    if(i<2){
     const juego=(e.t%16)<11,c=e.t*.62+i*.55
     if(juego){q.postura='quieto';mover(q,e.x+3.6*sin(c)+1.2*sin(2.3*c),e.z+2.4*cos(c)-2,0,0,3.2,dt,false)}
     else{q.postura=i?'olfatear':'quieto';mover(q,q.x,q.z,0,0,1,dt,false)}
    }else{
     q.postura='echado';mover(q,q.ix,q.iz,0,0,1,dt,false)
     if(q.v<.05)q.a+=envolver(e.ha+.8-q.a)*min(1,dt)
    }
   }
   if(q.v<.05&&q.postura!=='quieto'&&e.tipo!=='sueltos')q.a+=envolver(atan2(q.x-e.hx,q.z-e.hz)+(q.semilla%3-1)*.9-q.a)*min(1,dt*.5)
  })
  separar(e.perros,e.hx,e.hz)
  for(const q of e.perros){q.y=sueloEscena(e,q.x,q.z);q.mano=e.tipo==='sueltos'?null:e}
  e.t+=dt
 }
 // ------------------------------------------------ Peatones con perro
 // Cada medio segundo se repasan los peatones de vida.js cercanos. Uno de cada
 // tres o cuatro saca perro; solo se asignan lejos para que nadie aparezca de golpe.
 function barrer(p,extra,ux,uz){
  for(const [g,d] of duenos)if(!g.parent||hypot(g.position.x-p.x,g.position.z-p.z)>d.salida)duenos.delete(g)
  if(duenos.size>=DUENOS)return
  const candidatos=[]
  for(const g of scene.children){
   if(!g.userData.peaton||g.userData.vendedor||duenos.has(g)||!g.visible)continue
   const d=hypot(g.position.x-p.x,g.position.z-p.z)
   const margen=(g.position.x-p.x)*ux+(g.position.z-p.z)*uz>d*.45?extra:0
   if(d>RADIO-6+margen||(d<26+margen&&tiempo>3))continue
   if((Math.imul(g.id+7,2654435761)>>>0)%100>=34)continue
   const mano=g.getObjectByName('Hand_R')
   if(mano)candidatos.push([d,g,mano,margen])
  }
  candidatos.sort((a,b)=>a[0]-b[0])
  for(const [,g,mano,margen] of candidatos){
   if(duenos.size>=DUENOS)break
   const s=Math.imul(g.id+3,2654435761)>>>0,razas=['golden','labrador','criollo','schnauzer','beagle','bulldog','pug','crema','negro']
   const n=s%3===0?2:1,lista=[]
   for(let i=0;i<n;i++){
    const r=razas[(s>>>(4+i*5))%razas.length],x=g.position.x+sin(g.rotation.y)*1.1,z=g.position.z+cos(g.rotation.y)*1.1
    lista.push(nuevoPerro(r,s+i*977,x,z,g.rotation.y))
   }
   duenos.set(g,{g,mano,salida:RADIO+8+margen,perros:lista,px:g.position.x,pz:g.position.z,vx:0,vz:0,quieto:0})
  }
 }
 function pasear(o,dt){
  const g=o.g,x=g.position.x,z=g.position.z
  const vx=(x-o.px)/max(dt,1e-3),vz=(z-o.pz)/max(dt,1e-3)
  o.vx+=(limitar(vx,-3,3)-o.vx)*min(1,dt*6);o.vz+=(limitar(vz,-3,3)-o.vz)*min(1,dt*6);o.px=x;o.pz=z
  const vel=hypot(o.vx,o.vz)
  o.quieto=vel<.2?o.quieto+dt:0
  o.mano.updateWorldMatrix(true,false);o.mano.getWorldPosition(v);o.mx=v.x;o.my=v.y;o.mz=v.z
  const fx=vel>.2?o.vx/vel:sin(g.rotation.y),fz=vel>.2?o.vz/vel:cos(g.rotation.y)
  // El dueño puede estar cruzando la calle: entonces el perro lo sigue.
  const calzada=calleCercana(x,z)[0]<.3,base=g.position.y-altura(x,z)
  o.perros.forEach((q,i)=>{
   const lado=(o.perros.length>1?(i?.38:-.38):.3)
   if(o.quieto>1.2){
    if(q.reloj<0){q.postura=['olfatear','quieto','sentado'][(q.semilla>>>3)%3];q.reloj=4+q.semilla%5}
    q.reloj-=dt
    mover(q,q.x,q.z,0,0,1,dt,calzada)
   }else{q.postura='quieto';mover(q,x+fx*1.05+fz*lado,z+fz*1.05-fx*lado,o.vx,o.vz,2.5,dt,calzada)}
   sujetar(q,x,z,1.6)
   q.y=altura(q.x,q.z)+(calleCercana(q.x,q.z)[0]<0?.19:base)
   q.mano=o
  })
  separar(o.perros,x,z,calzada)
 }
 // ------------------------------------------------ Dibujo
 const tmp=new T.Vector3(),cola=new T.Vector3()
 function dibujar(p){
  activos.sort((a,b)=>a.d-b.d)
  const n=min(MAX,activos.length)
  let cx=0,cz=0,ns=0,lp=0
  const pos=correas.geometry.attributes.position.array,col=correas.geometry.attributes.color.array
  const color=new T.Color()
  for(let i=0;i<n;i++){
   const q=activos[i]
   qq.setFromAxisAngle(arriba,q.a);esc.set(q.s*q.ancho,q.s,q.s)
   m4.compose(v.set(q.x,q.y,q.z),qq,esc);malla.setMatrixAt(i,m4)
   const A=cuadros.array,B=cuadrosB.array
   if(q.mezcla<1){filas(q.antes.clip,q.antes.fase,A,i*4);A[i*4+3]=q.mezcla}else{filas(q.clip,q.fase,A,i*4);A[i*4+3]=1}
   filas(q.clip,q.fase,B,i*4);B[i*4+3]=q.patas
   pelaje.array.set([q.c.r,q.c.g,q.c.b,q.tinte],i*4)
   cx+=q.x;cz+=q.z
   const largo=q.clip==='echado'?1.15:1,anchoS=q.clip==='echado'?.62:.5
   m4.compose(v.set(q.x+sin(q.a)*.05*q.s,q.y+.012,q.z+cos(q.a)*.05*q.s),qq,esc.set(anchoS*q.s*q.ancho*1.6,1,largo*q.s*1.7))
   sombras.setMatrixAt(ns++,m4)
   // Correa: de la mano al collar, con comba según la holgura.
   if(q.mano){
    const o=q.mano,c=collar(q,cola),dx=c.x-o.mx,dy=c.y-o.my,dz=c.z-o.mz,d=sqrt(dx*dx+dy*dy+dz*dz)
    const holgura=max(0,(o.correa||1.6)+.25-d),comba=min(.55,holgura*.6)
    color.setHex(q.correa)
    for(let s=0;s<10;s++)for(const t of [s/10,(s+1)/10]){
     pos[lp*3]=o.mx+dx*t;pos[lp*3+1]=o.my+dy*t-comba*4*t*(1-t);pos[lp*3+2]=o.mz+dz*t
     col[lp*3]=color.r;col[lp*3+1]=color.g;col[lp*3+2]=color.b;lp++
    }
   }
  }
  for(const e of escenas)if(e.activa&&e.h?.g.visible){
   const g=e.h.g;qq.setFromAxisAngle(arriba,e.ha)
   m4.compose(v.set(g.position.x,g.position.y+.012,g.position.z),qq,esc.set(.62,1,.5));sombras.setMatrixAt(ns++,m4)
  }
  malla.count=n;sombras.count=ns
  if(n){
   cx/=n;cz/=n;let r=0
   for(let i=0;i<n;i++)r=max(r,hypot(activos[i].x-cx,activos[i].z-cz))
   malla.boundingSphere.center.set(cx,activos[0].y+.3,cz);malla.boundingSphere.radius=r+1.2
   sombras.boundingSphere.copy(malla.boundingSphere);sombras.boundingSphere.radius+=6
   malla.instanceMatrix.needsUpdate=true;cuadros.needsUpdate=cuadrosB.needsUpdate=pelaje.needsUpdate=true
  }
  sombras.instanceMatrix.needsUpdate=true
  correas.geometry.setDrawRange(0,lp)
  correas.geometry.attributes.position.needsUpdate=correas.geometry.attributes.color.needsUpdate=true
  malla.visible=n>0;sombras.visible=ns>0;correas.visible=lp>0
 }
 function preparar(){
  if(cargando||modelo)return
  cargando=true
  cargar().then(m=>{modelo=m;montar()}).catch(e=>{
   modelo=null;console.warn(e);setTimeout(()=>{cargando=false},15000)
  })
 }
 function actualizar(dt,p){
  dt=min(dt,.1)
  tiempo+=dt
  if(!modelo){preparar();return}
  activos.length=0
  const a=(p.a||0)+(p.aim||0),ux=sin(a),uz=-cos(a)
  const extra=p.seat?min(mobile?20:32,abs(p.v||0)*1.2):0
  for(const e of escenas){
   const d=hypot(e.x-p.x,e.z-p.z)-(e.tipo==='paseo'?hypot(e.u-e.x,e.v-e.z)*.5:0)
   const radio=max(e.activa?e.radio||0:0,RADIO+((e.x-p.x)*ux+(e.z-p.z)*uz>d*.45?extra:0))
   if(d<radio+10){
    e.radio=radio
    if(!e.activa)activar(e)
    if(!e.h&&!e.cargandoPersona&&tiempo>(e.reintento??0))prepararPersona(e)
    escena(e,dt,p)
    for(const q of e.perros){q.d=hypot(q.x-p.x,q.z-p.z);if(q.d<radio)activos.push(q)}
   }else if(e.activa&&d>radio+20)desactivar(e)
  }
  if(tiempo-ultimoBarrido>.5){ultimoBarrido=tiempo;barrer(p,extra,ux,uz)}
  for(const o of duenos.values()){
   if(!o.g.parent||!o.g.visible||o.g.userData.soloReflejo){o.px=o.g.position.x;o.pz=o.g.position.z;continue}
   pasear(o,dt)
   for(const q of o.perros){q.d=hypot(q.x-p.x,q.z-p.z);activos.push(q)}
  }
  for(const q of activos)elegir(q,dt)
  dibujar(p)
 }
 return {preparar,actualizar,get cuantos(){return malla?.count||0},escenas,duenos}
}
