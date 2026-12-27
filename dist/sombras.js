import {R,alcanceSombra} from './nivelGrafico.js'
import {penumbraGLSL} from './penumbra.js'
import {soloProfundidad,cotaDirecta,cota} from './soloProfundidad.js'
import {instalarEnTodos,uniformsLejana,mundoLejano} from './sombraLejana.js'

// El mapa de la ciudad se mueve a saltos de texel. La transición, en cambio,
// sigue el centro ideal delante del ojo, sin los saltos del mapa.
// Así no se mueve con los saltos, incluso al cambiar entre día y tarde.
// En espacio de vista la cámara siempre mira hacia -Z.
export const adelantoSol=26
const ciudad=`
 vec3 ejeU=normalize(cross(viewMatrix[1].xyz,directLight.direction));
 vec3 ejeV=cross(directLight.direction,ejeU);
 vec3 relativoSol=geometryPosition+vec3(0.,0.,${adelantoSol}.);
 vec2 plano=abs(vec2(dot(relativoSol,ejeU),dot(relativoSol,ejeV)));
 float limite=smoothstep(37.,52.,max(plano.x,plano.y));
 float solCalle=1.;
 if(receiveShadow&&directLight.visible){
  if(limite<1.)solCalle=getShadow(directionalShadowMap[ i ],directionalLightShadow.shadowMapSize,
   directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,
   directionalLightShadow.shadowRadius,vDirectionalShadowCoord[ i ]);
  solCalle=mix(solCalle,.84,limite);
 }
`
// Con la sombra lejana, lo que queda fuera del mapa cercano (o no lo recibe,
// como las cuadras de detalle bajo) lee el segundo mapa en vez de un valor fijo.
// Al subir en la avioneta el mapa cercano baja de intensidad y el lejano ocupa su lugar.
const conLejana=codigo=>codigo.replace('float limite=smoothstep(37.,52.,max(plano.x,plano.y));',
  'float limite=receiveShadow?max(smoothstep(37.,52.,max(plano.x,plano.y)),(1.-directionalLightShadow.shadowIntensity)*ajusteLejano.x):ajusteLejano.x;')
 .replace('if(receiveShadow&&directLight.visible','if(directLight.visible')
 .replace('if(limite<1.)solCalle','if(limite<1.&&receiveShadow)solCalle')
 .replace('solCalle=mix(solCalle,.84,limite);','if(limite>0.)solCalle=mix(solCalle,sombraDeLejos('+mundoLejano+'),limite);')
// PCFSoft de Three r178 equivale a un filtro separable de pesos
// [1-f, 1, 1, f] por eje. La GPU compara los cuatro texeles de cada
// cuadrante antes de interpolar. El producto de los pesos suma nueve.
const profundidadSol='uniform highp sampler2DShadow profundidadSol;\n'
const filtroSol=profundidadSol+`
 float solFiltrado(vec2 lado,float intensidad,float sesgo,vec4 coord){
  vec3 q=coord.xyz/coord.w;
  q.z+=sesgo;
  if(any(lessThan(q.xy,vec2(0.)))||any(greaterThan(q,vec3(1.))))return 1.;
  vec2 t=q.xy*lado+.5;
  vec2 f=fract(t),centro=floor(t)-.5;
  vec2 a=2.-f,b=1.+f;
  vec2 lo=(centro-1.+1./a)/lado;
  vec2 hi=(centro+1.+f/b)/lado;
  float luz=a.y*(a.x*texture(profundidadSol,vec3(lo,q.z))
                +b.x*texture(profundidadSol,vec3(hi.x,lo.y,q.z)))
           +b.y*(a.x*texture(profundidadSol,vec3(lo.x,hi.y,q.z))
                +b.x*texture(profundidadSol,vec3(hi,q.z)));
  return mix(1.,luz*(1./9.),intensidad);
 }
`

// Se reutiliza la misma pasada de profundidad D24 del sol. En celular
// (`comparar`) se conserva la salida RGBA original para los reflejos y los
// materiales externos al barrio; en computador todos leen la cota directa.
let revisarSol=null
function prepararSol(T,renderer,sh,comparar){
 const {x,y}=sh.mapSize
 if(sh.map||!renderer.capabilities.isWebGL2||renderer.shadowMap.type!==T.PCFSoftShadowMap||
    Math.max(x,y)>(renderer.capabilities.topeGrafica??renderer.capabilities.maxTextureSize)||
    new URLSearchParams(globalThis.location?.search).get('pcf')==='manual'||
    !comparar&&!(renderer.properties?.get&&renderer.initRenderTarget))return null
 const gl=renderer.getContext(),previo=renderer.getRenderTarget()
 const profundidad=new T.DepthTexture(x,y,T.UnsignedIntType)
 if(comparar){
  profundidad.minFilter=profundidad.magFilter=T.LinearFilter
  profundidad.compareFunction=T.LessEqualCompare
 }
 const mapa=new T.WebGLRenderTarget(x,y,{
  depthTexture:profundidad,minFilter:T.NearestFilter,magFilter:T.NearestFilter
 })
 let completo=false
 try{
  renderer.setRenderTarget(mapa)
  completo=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE
 }catch{
  // Si falla la asignación, Three creará su mapa normal en la primera pasada.
 }finally{
  renderer.setRenderTarget(previo)
  if(!completo)mapa.dispose()
 }
 if(!completo)return null
 // Three sólo actualiza la proyección al crear su propio mapa.
 sh.camera.updateProjectionMatrix()
 if(!comparar){
  revisarSol=cotaDirecta(renderer,mapa)
  renderer.setRenderTarget(previo)
  T.ShaderChunk.shadowmap_pars_fragment=T.ShaderChunk.shadowmap_pars_fragment.replace('unpackRGBAToDepth( texture2D( depths, uv ) )',cota('texture2D( depths, uv )'))
 }
 return mapa
}
const locales=`
 uniform highp sampler2DShadow profundidadActor;
 uniform mat4 mapaActor;
 uniform float hayActores,sesgoActor;
 uniform vec2 alcanceActor;
 float solActor(vec3 p){
  vec2 delta=p.xz-cameraPosition.xz;
  float f=1.-smoothstep(alcanceActor.x,alcanceActor.y,dot(delta,delta));
  if(f<=0.||hayActores<.5)return 1.;
  vec3 q=(mapaActor*vec4(p,1.)).xyz*.5+.5;
  if(any(greaterThan(abs(q-.5),vec3(.497))))return 1.;
  // Margen para la suela sobre andenes inclinados. Cuatro comparaciones
  // bilineales en la GPU suavizan la silueta sin desenfocar el resto.
  q.z-=sesgoActor;
  vec2 a=vec2(.57/float(textureSize(profundidadActor,0).x),0.);
  float luz=texture(profundidadActor,q+a.xyy)+texture(profundidadActor,q-a.xyy)
           +texture(profundidadActor,q+a.yxy)+texture(profundidadActor,q-a.yxy);
  return mix(1.,luz*.25,f);
 }
`
const receptores=new Set(['road','paint','pavers','ladrilloVirrey','paving','grass','old','solid','cement','concretoFoto','adoquin93','losa93a'])
const penumbraArquitectura=new Set(['brick','ladrilloFoto','clay','urbano','travertino','rojo93','adoquinUsaquen'])
export function sombras(T,renderer,camera,sun,ligero,hardware=false){
 const opciones=new URLSearchParams(globalThis.location?.search)
 const mapaPropio=(hardware||!ligero)&&prepararSol(T,renderer,sun.shadow,hardware),mapaSol=hardware&&mapaPropio
 const {camera:camaraSol}=sun.shadow
 const volumenSol={value:new T.Vector2(camaraSol.right-camaraSol.left,camaraSol.far-camaraSol.near)}
 const penumbra=opciones.get('sol')!=='fijo'&&opciones.get('pcf')!=='manual'
 const lado=ligero?640:1024
 const ojo=new T.OrthographicCamera(-25,25,25,-25,.1,80)
 const mapa=new T.DepthTexture(lado,lado,T.UnsignedIntType)
 mapa.compareFunction=T.LessEqualCompare
 mapa.minFilter=mapa.magFilter=T.LinearFilter
 const destino=new T.WebGLRenderTarget(lado,lado,{depthTexture:mapa,format:T.RedFormat})
 destino.texture.name='Siluetas en movimiento'
 const escena=new T.Scene(),centro=new T.Vector3()
 const ejeU=new T.Vector3(),ejeV=new T.Vector3(),dir=new T.Vector3()
 const vista=new T.Frustum(),volumen=new T.Sphere(),vp=new T.Matrix4()
 escena.matrixWorldAutoUpdate=false
 // Separar las variantes de profundidad para no reconfigurar el programa
 // de Three cada vez que alternan carrocerías y figuras con esqueleto.
 const rigido=new T.MeshDepthMaterial({side:T.DoubleSide,colorWrite:false})
 const articulado=rigido.clone()
 const u={profundidadActor:{value:mapa},mapaActor:{value:new T.Matrix4()},hayActores:{value:0},sesgoActor:{value:.00042},alcanceActor:alcanceSombra}
 // Más alcance pide un mapa más grande, o la silueta se vuelve escalones.
 let alcance=23,media=25
 function ampliar(){
  if(alcance===R.sombraAutos)return
  alcance=R.sombraAutos;media=alcance+2
  alcanceSombra.value=[(alcance*.826)**2,alcance**2]
  const l=ligero?640:alcance<=25?1024:alcance<=60?2048:4096,hondo=Math.max(40,alcance*1.3)
  if(destino.width!==l)destino.setSize(l,l)
  ojo.left=-media;ojo.right=media;ojo.top=media;ojo.bottom=-media;ojo.far=2*hondo;ojo.updateProjectionMatrix()
  ojo.userData.hondo=hondo;u.sesgoActor.value=.00042*80/ojo.far*(alcance>60?1.6:1);iniciado=false
 }
 const sol=/directLight\.color \*= .*getShadow\( directionalShadowMap[^;]*;/
 const base=T.ShaderChunk.lights_fragment_begin
 // En celular y software se conserva el valor fijo, sin otro muestreador.
 const lejos=!ligero&&renderer.capabilities.isWebGL2&&opciones.get('lejana')!=='0'&&instalarEnTodos(T,adelantoSol)
 const conLejos=lejos?conLejana:codigo=>codigo
 const calle=mapaSol?ciudad.replace('getShadow(directionalShadowMap[ i ],','solFiltrado(')
   .replace('directionalLightShadow.shadowRadius,',''):ciudad
 const calleSuave=ciudad.replace('getShadow(directionalShadowMap[ i ],','sombraConPenumbra(directionalShadowMap[ i ],')
   .replace('directionalLightShadow.shadowRadius,vDirectionalShadowCoord[ i ]);',`vDirectionalShadowCoord[ i ],
     nonPerturbedNormal,ejeU,ejeV,directLight.direction,dot(viewMatrix[1].xyz,directLight.direction));`)
   .replace('receiveShadow&&directLight.visible',
     'receiveShadow&&directLight.visible&&dot(geometryNormal,directLight.direction)>0.')
 const actor='if(receiveShadow&&solCalle>0.&&dot(geometryNormal,directLight.direction)>0.)solCalle*=solActor(vW);\n'
 const iluminacion=(suelto,local)=>base.replace(sol,conLejos(suelto)+(local?actor:'')+'directLight.color*=solCalle;')
 const fijo=iluminacion(calle,false),movil=iluminacion(calle,true)
 const fijoSuave=iluminacion(calleSuave,false),movilSuave=iluminacion(calleSuave,true)
 function instalar(shader,key){
  const local=receptores.has(key),suave=penumbra&&(local||penumbraArquitectura.has(key))
  if(local)Object.assign(shader.uniforms,u)
  if(lejos)Object.assign(shader.uniforms,uniformsLejana)
  if(mapaSol)shader.uniforms.profundidadSol={value:mapaSol.depthTexture}
  if(suave)shader.uniforms.volumenSol=volumenSol
  const filtro=mapaSol?(suave?profundidadSol:filtroSol):''
  const luces=suave?(local?movilSuave:fijoSuave):(local?movil:fijo)
  shader.fragmentShader=filtro+(local?locales:'')+shader.fragmentShader.replace('#include <lights_fragment_begin>',luces)
  if(suave)shader.fragmentShader=shader.fragmentShader.replace('#include <shadowmap_pars_fragment>',
   '#include <shadowmap_pars_fragment>\n'+(mapaSol?'#define PROFUNDIDAD_SOL\n':'')+penumbraGLSL())
 }
 // Una vista de la geometría ya simplificada de cada reflejo. Conserva la
 // matriz y el esqueleto por referencia, sin volver a animar ni copiar huesos.
 let activo=true
 function preparar(proyectar=true){
  ampliar()
  revisarSol?.()
  activo=proyectar
  if(!activo){u.hayActores.value=0;return}
  vista.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  u.hayActores.value=0
  largos?.(camera.position)
 }
 // `a.radio`: vehículos largos, cuyo centro puede quedar lejos y su cola encima.
 let largos=null
 function incluir(o,a,d2){
  if(!activo)return
  if(!a.auto)o.userData.sombraSol=1-T.MathUtils.smoothstep(d2,...alcanceSombra.value)
  const limite=alcance+5
  // El volumen incluye la sombra larga de la tarde. Un vehículo fuera de
  // encuadre todavía puede oscurecer una franja visible de la calle.
  volumen.center.copy(o.position)
  volumen.radius=a.radio??(a.auto?6.8:4.8)
  if(d2>=(a.radio?(limite+a.radio)**2:limite**2)||!vista.intersectsSphere(volumen)){if(a.sol)a.sol.visible=false;return}
  // Las figuras completas proyectan lo que se ve de ellas: figurar().
  if(figuras.has(o))return
  const m=a.malla
  if(!a.sol){
   const s=a.sol=m.clone(false)
   s.material=s.isSkinnedMesh?articulado:rigido
   s.matrixAutoUpdate=s.matrixWorldAutoUpdate=false
   s.matrixWorld=m.matrixWorld
   if(s.isSkinnedMesh)s.bindMatrixInverse=m.bindMatrixInverse
   escena.add(s)
  }
  a.sol.geometry=a.silueta??m.geometry
  a.sol.visible=true
  u.hayActores.value=1
 }
 function retirar(o,a){
  if(!a.auto)o.userData.sombraSol=0
  if(a.sol)escena.remove(a.sol)
 }
 // Figuras completas (el jugador, personajes de misión, policías): cada malla
 // visible proyecta su silueta con la pose del cuadro, también el arma en la mano.
 const figuras=new Map()
 function figura(o,alta){
  if(alta){if(!figuras.has(o))figuras.set(o,new Map());return}
  for(const s of figuras.get(o)?.values()??[])escena.remove(s)
  figuras.delete(o)
 }
 function figurar(){
  if(!activo)return
  for(const [o,piezas] of figuras){
   for(const s of piezas.values())s.visible=false
   const p=o.position,q=camera.position
   volumen.center.copy(p);volumen.radius=4.8
   if(!o.visible||(p.x-q.x)**2+(p.z-q.z)**2>=(alcance+5)**2||!vista.intersectsSphere(volumen))continue
   o.traverseVisible(m=>{
    if(!m.isMesh||m.isInstancedMesh&&!m.userData.silueta||m.material.transparent||m.userData.sinPiso)return
    let s=piezas.get(m)
    if(!s){
     s=m.clone(false)
     // Una multitud por instancias (cicloviaGente.js) trae el material que sabe mover su silueta.
     s.material=m.userData.silueta??(m.isSkinnedMesh?articulado:rigido)
     if(m.isInstancedMesh)s.instanceMatrix=m.instanceMatrix
     s.matrixAutoUpdate=s.matrixWorldAutoUpdate=false
     s.matrixWorld=m.matrixWorld
     s.layers.set(0);s.frustumCulled=false
     if(m.isSkinnedMesh)s.bindMatrixInverse=m.bindMatrixInverse
     piezas.set(m,s);escena.add(s)
    }
    s.geometry=m.geometry;s.visible=true
    if(m.isInstancedMesh)s.count=m.count
    u.hayActores.value=1
   })
  }
 }
 let iniciado=false
 renderer.domElement.addEventListener('webglcontextrestored',()=>{iniciado=false;renderer.shadowMap.needsUpdate=true})
 function alinear(eje){
  const x=centro.dot(eje),paso=2*media/destino.width
  centro.addScaledVector(eje,Math.round(x/paso)*paso-x)
 }
 function dibujar(){
  // La primera vista reflejada aún no tiene sombra de ciudad para leer.
  if(mapaPropio&&!sun.shadow.map){sun.shadow.map=mapaPropio;renderer.shadowMap.needsUpdate=true}
  if(iniciado&&!u.hayActores.value)return
  centro.copy(camera.position);centro.y-=1
  dir.subVectors(sun.position,sun.target.position).normalize()
  ejeU.set(0,1,0).cross(dir).normalize();ejeV.crossVectors(dir,ejeU)
  alinear(ejeU);alinear(ejeV)
  ojo.position.copy(centro).addScaledVector(dir,ojo.userData.hondo??40)
  ojo.lookAt(centro);ojo.updateMatrixWorld()
  u.mapaActor.value.multiplyMatrices(ojo.projectionMatrix,ojo.matrixWorldInverse)
  const anterior=renderer.getRenderTarget(),pendiente=renderer.shadowMap.needsUpdate
  try{
   renderer.shadowMap.needsUpdate=false
   soloProfundidad(renderer,destino)
   renderer.setRenderTarget(destino)
   renderer.render(escena,ojo)
   iniciado=true
  }finally{
   renderer.setRenderTarget(anterior)
   renderer.shadowMap.needsUpdate=pendiente
  }
 }
 return {figura,figurar,lejos,seguir(f){largos=f},preparar,incluir,retirar,instalar,dibujar}
}
