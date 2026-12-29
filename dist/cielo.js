import {prepararNubes,uniformesNubes,radioSolar} from './nubes.js'
import {prepararNubes as prepararPlanas} from './nubesPlanas.js'
import {cieloViejo,dispersionGLSL,uniformesAire,iluminarAire,prepararAire,apagarAire} from './atmosfera.js'
import {luzDelDia} from './luzDelDia.js'

// Hora solar aproximada del equinoccio, a 4,68° N. Las bases de mediodía
// y occidente incluyen el giro del plano urbano respecto al norte.
export function relojSolar(T){
 const lat=4.68*Math.PI/180
 const oeste=new T.Vector3(-.889,0,.4579).normalize()
 const cenit=new T.Vector3(oeste.z*Math.sin(lat),Math.cos(lat),-oeste.x*Math.sin(lat))
 const rumbo=new T.Vector3(),fase=new T.Vector2()
 function fijar(h){
  const a=(h-12)*Math.PI/12
  fase.set(Math.sin(a),Math.cos(a))
  rumbo.copy(oeste).multiplyScalar(fase.x).addScaledVector(cenit,fase.y)
  // La luz y los materiales sólo conocen de 0 a 1: antes de las 7 y después
  // de las 17 conservan la calidez del atardecer.
  return Math.min(1,Math.max(0,(Math.abs(h-12)-3)/2)**1.6)
 }
 return {oeste,cenit,rumbo,fase,fijar}
}
export function leerHora(valor){
 if(valor==='tarde')return 17
 if(valor==='dia')return 12
 const h=Number(valor)
 return valor!=null&&String(valor).trim()&&h>=0&&h<24?Math.min(23.5,Math.round(h*2)/2):16
}

// Cielo de foto, para ?cielo=viejo y para dibujo por software.
export const fragmentoCielo=`
uniform sampler2D atlas;
uniform vec3 sol;
uniform float tarde,escalaFondo;
uniform vec2 pendiente;
varying vec3 rumbo;
void main(){
 vec3 r=normalize(rumbo);
 float azimut=atan(r.z*sol.x-r.x*sol.z,dot(r.xz,sol.xz));
 vec2 altura=atan(max(0.,r.y)*pendiente,vec2(max(.00001,length(r.xz))));
 // Cada mitad conserva su horizonte. Se funden una sola vez al cambiar la hora.
 vec2 v=clamp(.5-altura/3.14159265,.00049,.49951);
 float u=.5+azimut/6.2831853;
 vec3 foto=mix(texture2D(atlas,vec2(u,v.x)).rgb,texture2D(atlas,vec2(u,.5+v.y)).rgb,tarde)*1.8;
 float haciaSol=max(0.,dot(r,sol));
 float horizonte=1.-smoothstep(.015,.52,r.y);
 vec3 poniente=mix(vec3(.55,.58,.74),vec3(.87,.52,.31),haciaSol*haciaSol);
 vec3 balance=mix(vec3(.78,.94,1.15),poniente,tarde);
 vec3 cielo=foto*balance;
 cielo+=tarde*horizonte*mix(vec3(.031,.026,.057),vec3(.18,.052,.009),haciaSol*haciaSol);
 // Medir la cuerda conserva precisión cerca del
 // centro. El ancho de un texel del cubo suaviza el borde al hornearlo.
 cielo*=escalaFondo;
 float cuerda=length(r-sol);
 float borde=max(.0002,.5*fwidth(cuerda));
 float disco=1.-smoothstep(${radioSolar}-borde,${radioSolar}+borde,cuerda);
 // Preservar contraste contra las nubes claras sin agrandar la fotosfera.
 // La dispersión se calcula sólo al generar el cubo, no por cuadro.
 float aureola=1./(1.+18500.*cuerda*cuerda);
 float velo=1./(1.+105.*cuerda*cuerda);
 cielo*=1.-.23*velo;
 cielo+=mix(vec3(1.,.94,.80),vec3(1.,.64,.31),tarde)*(11.*disco+.86*aureola+smoothstep(.62,1.,escalaFondo)*(1.55*aureola+.26*velo));
 // El hemisferio inferior sólo se ve bajo el terreno o en los reflejos.
 cielo=mix(cielo,mix(vec3(.16,.18,.17),vec3(.10,.071,.065),tarde),smoothstep(-.018,.04,-r.y));
 gl_FragColor=vec4(cielo,1.);
}`

// La puerta de prepararProgramas.js aplaza el primer dibujo de una malla
// lejana cuyo programa o pipeline no está listo. En una captura de una sola
// vez ese aplazamiento la deja vacía para siempre: era el cielo negro al
// cambiar la hora. Estas capturas se dibujan siempre, y completas.
export function sinPuerta(renderer,pintar){
 const puerta=renderer.puertaProgramas,activa=puerta?.activa
 if(puerta)puerta.activa=false
 try{return pintar()}finally{if(puerta)puerta.activa=activa}
}

function prepararFoto(T,renderer,atlas,ligero,ruido){
 atlas.flipY=false
 atlas.wrapS=T.RepeatWrapping
 // Evitar mips que mezclarían el horizonte de día con el cenit de tarde.
 atlas.generateMipmaps=false
 atlas.minFilter=T.LinearFilter
 atlas.needsUpdate=true
 const hdr=renderer.extensions.has('EXT_color_buffer_float')
 const cubo=new T.WebGLCubeRenderTarget(ligero?384:512,{
  type:hdr?T.HalfFloatType:T.UnsignedByteType,depthBuffer:false,
  generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter
 })
 cubo.texture.name='Cielo de Bogotá'
 const captura=new T.CubeCamera(.1,5,cubo),escena=new T.Scene()
 const u={atlas:{value:atlas},sol:{value:new T.Vector3()},tarde:{value:0},pendiente:{value:new T.Vector2()},escalaFondo:{value:hdr?1:.62}}
 const material=new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,side:T.BackSide,
  vertexShader:`varying vec3 rumbo;
  void main(){rumbo=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:fragmentoCielo})
 escena.add(new T.Mesh(new T.BoxGeometry(2,2,2),material))
 const pintar=()=>sinPuerta(renderer,()=>captura.update(renderer,escena))
 renderer.domElement.addEventListener('webglcontextrestored',pintar)
 const nubes=prepararPlanas(T,cubo.texture,ruido,{sol:u.sol,tarde:u.tarde,escalaFondo:u.escalaFondo},ligero)
 for(const k in uniformesNubes)uniformesNubes[k].value=nubes.cielo.material.uniforms[k].value
 return {textura:cubo.texture,nubes,cambiar(sol,tarde){
  u.sol.value.copy(sol)
  u.tarde.value=tarde
  const luz=luzDelDia(tarde,sol.y)
  iluminarAire(luz,sol)
  // El cielo de reserva y sus nubes tampoco deben quedarse en el atardecer.
  u.escalaFondo.value=(hdr?1:.62)*(.035+.965*luz.claridad)
  // Recortar el estiramiento de las nubes a mediodía y cerca del horizonte.
  const f=Math.hypot(sol.x,sol.z)/Math.max(.01,sol.y)
  const ajustar=y=>Math.max(.67,Math.min(2.2,Math.tan((512-y)*Math.PI/1024)*f))
  u.pendiente.value.set(ajustar(239.6),ajustar(267.4))
  pintar()
 }}
}

// Cielo despejado con cirros altos. El hemisferio inferior sólo aparece en
// los reflejos y bajo el terreno.
const fragmentoDespejado=dispersionGLSL+`
 uniform sampler2D campoNubes;
 uniform vec3 sol,solColor,energia,luzCirro,encapotado;
 uniform float lluvia;
 uniform vec2 oeste;
 uniform float tarde;
 varying vec3 rumbo;
 float velos(vec2 p){
  // Velos altos: el mismo campo, plegado sobre su versión ancha.
  vec2 t=textureLod(campoNubes,p*.37,0.).gb-.5;
  p+=.9*t;
  float a=0.,k=.5;
  for(int i=0;i<5;i++){a+=k*(textureLod(campoNubes,p,0.)[i%3]-.5);p=mat2(1.5,1.32,-1.32,1.5)*p+.37;k*=.56;}
  return smoothstep(.40,.86,textureLod(campoNubes,p*.021+vec2(.21,.63),0.).b)*smoothstep(-.06,.42,a);
 }
 void main(){
  vec3 r=normalize(rumbo),alto=normalize(vec3(r.x,max(r.y,.0),r.z));
  float poniente=max(0.,dot(normalize(alto.xz+1e-5),oeste))*(1.-alto.y);
  float lado=.5+.5*dot(normalize(alto.xz+1e-5),normalize(sol.xz+1e-5));
  // El oro baja por el lado del sol; el cielo opuesto conserva su azul.
  vec3 tinte=normalize(mix(sol,solColor,.15+.85*lado*lado));
  vec3 cielo=cieloDespejado(alto,sol,tinte,(4.6e-6)*(1.+1.9*poniente+.9*tarde))*energia;
  // Los rebotes sucesivos pesan más arriba cuando el sol baja.
  cielo*=1.+.85*alto.y*alto.y*(1.-sol.y);
  // Rosa hacia el sol poniente; enfrente y arriba queda el azul.
  float ocaso=tarde*pow(1.-alto.y,3.);
  cielo*=mix(vec3(1.),mix(vec3(1.04,.92,1.07),vec3(1.16,.84,.80),lado),ocaso);
  float mu=dot(alto,sol);
  if(alto.y>.05){
   vec2 p=alto.xz/(alto.y+.09);
   p=vec2(p.x*.82+p.y*.57,p.y*.82-p.x*.57);
   float v=velos(p*.21+.18)*smoothstep(.05,.3,alto.y);
   cielo=mix(cielo,cielo*.55+luzCirro*(.062+.5*faseMie(mu,.72)),.30*v);
  }
  // Con aguacero, una sola capa gris, más clara hacia el horizonte y manchada por el mismo campo de los velos.
  if(lluvia>0.){
   vec2 q=alto.xz/(alto.y+.35);
   float mancha=.6*textureLod(campoNubes,q*.11,0.).g+.4*textureLod(campoNubes,q*.31+.4,0.).r;
   cielo=mix(cielo,encapotado*(1.12-.3*alto.y)*(1.+(mancha-.5)*.9*smoothstep(.02,.4,alto.y)),lluvia);
  }
  // Bajo el horizonte, suelo en bruma.
  vec3 suelo=mix(vec3(.10,.105,.095),vec3(.085,.066,.058),tarde)*dot(energia,vec3(.2))*.55;
  cielo=mix(cielo,suelo,smoothstep(.02,.32,-r.y));
  gl_FragColor=vec4(min(cielo,vec3(24.)),1.);
 }`
// Lo que ven los vidrios: el cielo despejado, el disco y los cúmulos.
const fragmentoEspejo=nubes=>nubes+`
 uniform float parte;
 uniform samplerCube limpio;
 varying vec3 rumbo;
 void main(){
  vec3 r=normalize(rumbo);
  float cuerda=length(r-sol),borde=max(.0002,.5*fwidth(cuerda));
  vec3 disco=luzDisco*(.55*(1.-smoothstep(${radioSolar}-borde,${radioSolar}+borde,cuerda))+.035/(1.+18500.*cuerda*cuerda));
  gl_FragColor=vec4(cubrir(textureLod(limpio,r,0.).rgb,disco,r,smoothstep(0.,.03,r.y),cuerda),parte);
 }`

export function prepararCielo(T,renderer,atlas,ligero,ruido,software=false){
 prepararAire(T)
 if(cieloViejo||software||!renderer.extensions.has('EXT_color_buffer_float')){
  apagarAire()
  return prepararFoto(T,renderer,atlas,ligero,ruido)
 }
 const cuboDe=(lado,nombre)=>{
  const c=new T.WebGLCubeRenderTarget(lado,{type:T.HalfFloatType,depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
  c.texture.name=nombre
  return {cubo:c,captura:new T.CubeCamera(.1,5,c)}
 }
 const limpio=cuboDe(ligero?256:512,'Cielo despejado'),espejo=cuboDe(ligero?256:512,'Cielo de Bogotá')
 const sol={value:new T.Vector3(0,1,0)},tarde={value:0}
 const u={campoNubes:{value:ruido},sol,solColor:{value:new T.Vector3()},energia:{value:new T.Vector3()},luzCirro:{value:new T.Vector3()},encapotado:{value:new T.Vector3()},lluvia:{value:0},
  oeste:{value:new T.Vector2(-.889,.458)},tarde}
 const nubes=prepararNubes(T,limpio.cubo.texture,ruido,{sol,tarde},ligero,renderer,sinPuerta)
 const caja=(uniforms,fragmentShader,transparent=false)=>{
  const escena=new T.Scene()
  escena.add(new T.Mesh(new T.BoxGeometry(2,2,2),new T.ShaderMaterial({uniforms,fragmentShader,transparent,depthTest:false,depthWrite:false,side:T.BackSide,
   vertexShader:'varying vec3 rumbo;\nvoid main(){rumbo=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}'})))
  return escena
 }
 const escenaLimpia=caja(u,fragmentoDespejado)
 const parte={value:1}
 const escenaEspejo=caja({...nubes.uniformes,parte,limpio:{value:limpio.cubo.texture}},fragmentoEspejo(nubes.cubrirGLSL),true)
 const pintar=()=>sinPuerta(renderer,()=>{
  limpio.captura.update(renderer,escenaLimpia)
  nubes.rehacer()
  parte.value=1
  espejo.captura.update(renderer,escenaEspejo)
 })
 // Los vidrios siguen a las nubes: una cara cada doce cuadros, mezclada
 // con lo anterior. Cada retoque es de décimas de grado y no se nota como
 // salto; los mipmaps se rehacen una vez por vuelta.
 const avanzarNubes=nubes.avanzar
 let turno=0
 if(!ligero)nubes.avanzar=ms=>{
  avanzarNubes(ms)
  if(++turno%12)return
  const cara=(turno/12)%6,textura=espejo.cubo.texture
  const previo=renderer.getRenderTarget(),c=renderer.getActiveCubeFace(),n=renderer.getActiveMipmapLevel(),limpiar=renderer.autoClear
  sinPuerta(renderer,()=>{
   try{
    renderer.autoClear=false;textura.generateMipmaps=cara===5;parte.value=.5
    nubes.mirarDesde()
    renderer.setRenderTarget(espejo.cubo,cara)
    renderer.render(escenaEspejo,espejo.captura.children[cara])
   }finally{
    renderer.autoClear=limpiar;textura.generateMipmaps=true
    renderer.setRenderTarget(previo,c,n)
   }
  })
 }
 renderer.domElement.addEventListener('webglcontextrestored',pintar)
 uniformesAire.aireCielo.value=limpio.cubo.texture
 return {textura:espejo.cubo.texture,limpio:limpio.cubo.texture,nubes,cambiar(rumbo,calidez){
  const luz=luzDelDia(calidez,rumbo.y)
  sol.value.copy(rumbo);tarde.value=calidez
  // Las nubes se apagan en la media hora que sigue a la puesta del sol.
  const alumbra=luz.claridad
  // De tarde el color corresponde a un sol más bajo que su posición: oro y
  // rosa del lado del sol sin mover las sombras de la ciudad.
  const y=Math.sin(Math.asin(rumbo.y)*(1-.62*calidez)),h=Math.hypot(rumbo.x,rumbo.z)||1,k=Math.sqrt(1-y*y)/h
  u.solColor.value.set(rumbo.x*k,y,rumbo.z*k)
  // La luz de la calle ya cruzó el aire: fuera de él es algo más intensa.
  u.energia.value.setScalar(luz.sol*(1.62+.80*calidez)*alumbra)
  iluminarAire(luz,rumbo)
  u.luzCirro.value.fromArray(luz.colorSol).lerp(new T.Vector3(1,1,1),.35).multiplyScalar(luz.sol*alumbra)
  u.lluvia.value=luz.lluvia??0;u.encapotado.value.fromArray(luz.colorCielo).multiplyScalar(luz.cielo*.2*(.04+.96*alumbra))
  nubes.iluminar(luz,alumbra)
  pintar()
 }}
}
