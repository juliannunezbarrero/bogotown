import {efectosVista} from './preferenciasVista.js'
import {R,ligero as flojo} from './nivelGrafico.js'
import {rayos} from './rayos.js'
import {camaraEspejo} from './camaraEspejo.js'
import {altura} from './relieve.js'
import {moviles} from './moviles.js'
import {planos} from './planos.js'
import {entorno} from './entorno.js'
import {luzReflejo,sereno} from './luzDelDia.js'
import {ESPEJOS} from './optica.js'

// Las cámaras de fachada siguen al jugador en cada cuadro.
// Una escena secundaria sin superficies recursivas mantiene el coste acotado.
export let cubosPintados=0
// ?cubo=alterno: también en marcha se reutiliza el cubo un cuadro (hasta
// 1,6 m de avance). Por defecto el margen cubre un cuadro a 100 km/h
// a 60 Hz más el movimiento de la suspensión. El vidrio plano sigue en vivo.
export const cadenciaCubo={alterno:new URLSearchParams(globalThis.location?.search).get('cubo')==='alterno'}
// La sonda secundaria es omnidireccional. Reutilizar el cubo completo
// como máximo un cuadro, sólo a pie o con desplazamiento pequeño. Nunca
// mezclar caras de distintos instantes, ni conservarlo al viajar o cambiar la luz.
// En un Android flojo (pausado) el cubo se repinta cuatro veces por segundo o cada 3 m: son seis vistas de la ciudad.
export function relojCubo(pausado=false){
 let anterior=-Infinity,x,y,z,hora,reusado=false
 return (p,h,t)=>{
  const capturar=pausado?t<anterior||t-anterior>=250||h!==hora||(p.x-x)**2+(p.y-y)**2+(p.z-z)**2>9:
   reusado||t<anterior||t-anterior>=25||h!==hora||
   (p.x-x)**2+(p.y-y)**2+(p.z-z)**2>(cadenciaCubo.alterno?1.6**2:.64**2)
  reusado=!capturar
  if(capturar){anterior=t;x=p.x;y=p.y;z=p.z;hora=h}
  return capturar
 }
}
// Rapidez de la cámara en m/s, suavizada en un cuarto de segundo. Un viaje
// desde el mapa no cuenta como marcha.
export function ritmoCamara(){
 let x,z,antes=-Infinity,v=0
 return (p,ahora)=>{
  const dt=(ahora-antes)*.001,m=Math.hypot(p.x-x,p.z-z)
  if(!(dt<.5)||!(m<Math.max(4,dt*70)))v=0
  else if(dt>0)v+=(m/dt-v)*(1-Math.exp(-dt*4))
  antes=ahora;x=p.x;z=p.z
  return v
 }
}
// Conservar incluso los reflejos débiles hasta 85 km/h. Atenuarlos de
// forma continua al acelerar y al frenar, también en los dos pases laterales.
export function pesoEnMarcha(p,rapidez){
 if(p>=.35||rapidez<=85/3.6)return p
 const t=Math.min(1,(rapidez*3.6-85)/3)
 return p+(Math.max(0,(p-.2)*7/3)-p)*t*t*(3-2*t)
}
export function reflejos(T,scene,renderer,camera,mats,software,mobile){
 const ligero=software||mobile,tam=software?80:mobile?128:192
 const sonda=mats.sonda,copia=new T.Scene(),ajustes=new URLSearchParams(location.search)
 const cupos=Math.min(ESPEJOS,Math.max(1,Number(ajustes.get('espejos'))||(ligero?3:ESPEJOS)))
 const espejos=sonda.espejos,paredes=planos(T,camera,renderer.domElement,cupos)
 espejos.paredes=()=>paredes.todos();espejos.camara=camera
 const hemi=new T.HemisphereLight(),sol=new T.DirectionalLight()
 const original=scene.children.find(o=>o.isDirectionalLight),cielo=scene.children.find(o=>o.isHemisphereLight)
 copia.add(hemi,sol)
 copia.matrixAutoUpdate=false
 copia.matrixWorldAutoUpdate=false
 const multiple=renderer.extensions.has('WEBGL_multi_draw')
 const modo=ajustes.get('rayos')
 const trazador=rayos(T,camera,sonda,ligero,modo,renderer)
 // Sólo pide el enlace, que sigue en paralelo. El destino lineal es el de los espejos: cambia la clave del programa.
 const lineal=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
 const enlazar=renderer.compile&&renderer.extensions.has('KHR_parallel_shader_compile')?malla=>{
  // Con los gráficos perdidos crear un programa falla, y cortaría la entrada de lo lejano a la escena.
  if(renderer.getContext().isContextLost())return
  const previo=renderer.getRenderTarget(),cara=renderer.getActiveCubeFace(),nivel=renderer.getActiveMipmapLevel()
  try{renderer.setRenderTarget(lineal);renderer.compile(malla,camera,copia)}
  finally{renderer.setRenderTarget(previo,cara,nivel)}
 }:null
 const barrio=entorno(T,scene,copia,camera,mats,paredes,ligero,multiple,trazador,enlazar)
 // Un muro claro al sol devuelve 2,3 y una nube más: con 8 bits el espejo los
 // recortaba en 1 y el rayo y el cielo no. El alfa (distancia) también gana
 // precisión: a 8 bits su escalón medía tanto como la tolerancia que decide
 // entre la captura y el impacto. En celular y software sigue en 8 bits.
 if(ligero&&sereno.value[2]){sereno.value[0]=80;sereno.value[1]=130}
 const amplio=!ligero&&renderer.extensions.has('EXT_color_buffer_float')
 const tipoColor=amplio?T.HalfFloatType:T.UnsignedByteType
 luzReflejo.topeRef.value=amplio?64:1
 const cubo=new T.WebGLCubeRenderTarget(tam,{
  type:tipoColor,format:T.RGBAFormat,depthBuffer:true,stencilBuffer:false,
  generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter
 })
 cubo.texture.name='Entorno en vivo'
 const seis=new T.CubeCamera(.16,17000,cubo)
 seis.layers.enable(1)
 // La fachada ya se filtra al proyectar y al acumular el cuadro. Evitar
 // superficies RGBA16F con MSAA 4x y su resolución por cuadro.
 // Pedir 2 sólo si es nativo: WebGL puede redondear a 4 sin avisar.
 const gl=amplio?renderer.getContext():null
 const doble=gl?.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES)?.includes(2)
 const muestras=software?0:amplio?(doble?2:0):Math.min(renderer.capabilities.maxSamples,ligero?2:4)
 // Cada espejo se pinta en la mesa más chica donde quepa y pasa a su capa. Limpiar y
 // resolver cuesta por el tamaño de la mesa, no por la ventana usada: con una sola de
 // 848 px, una fachada lejana de 200 px costaba lo mismo que la de al lado.
 const mesas=[1,.5,.25].map(parte=>{
  const m=new T.WebGLRenderTarget(2,2,{type:tipoColor,samples:muestras,resolveDepthBuffer:false,depthBuffer:true,stencilBuffer:false,minFilter:T.LinearFilter})
  m.texture.name='Fachada en vivo '+parte;m.parte=parte
  return m
 })
 const capas=new T.WebGLArrayRenderTarget(2,2,cupos,{type:tipoColor,depthBuffer:false,stencilBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false})
 capas.texture.name='Espejos de fachada'
 const pintarEspejo=camaraEspejo(T,camera,renderer,copia)
 // La copia de three le hace cinco preguntas a la GPU y espera cada respuesta: con seis
 // espejos eran 1,8 ms por cuadro.
 function guardar(destino,capa,x,y){
  const g=renderer.getContext(),{state,properties}=renderer
  state.bindFramebuffer(g.READ_FRAMEBUFFER,properties.get(destino).__webglFramebuffer)
  state.bindTexture(g.TEXTURE_2D_ARRAY,properties.get(capas.texture).__webglTexture)
  g.copyTexSubImage3D(g.TEXTURE_2D_ARRAY,0,0,0,capa,0,0,x,y)
  state.bindFramebuffer(g.READ_FRAMEBUFFER,null)
 }
 const seguir=moviles(T,scene,copia,mats,camera,renderer,mesas[0])
 // Pintar un espejo es volver a dibujar la ciudad. Los que no están al lado se turnan, y entre una imagen y la
 // siguiente el vidrio corrige lo que se movió la cámara (corridoEspejo, optica.js). Los turnos van repartidos.
 const hechos=Array.from({length:cupos},()=>({edad:Infinity,ojo:new T.Vector3()})),paso=new T.Vector3()
 let turno=0
 const cada=alcance=>alcance<12||!R.turnos?1:alcance<60?2:alcance<160?3:4
 function vigente(h,pared,maximo,hora){
  const {alcance,normal,constante,marco:m}=pared
  return ++h.edad<8&&(turno+pared.capa)%cada(alcance)&&h.ojo.distanceTo(camera.position)<.05*alcance&&
   h.maximo===maximo&&h.hora===hora&&h.d===constante&&h.x===normal.x&&h.z===normal.z&&
   h.l===m.l&&h.r===m.r&&h.b===m.b&&h.h===m.h
 }
 function captar(pared,maximo,rapidez,hora){
  const i=pared.capa,hecho=hechos[i],peso=sereno.value[2]?pared.peso:pesoEnMarcha(pared.peso,rapidez)
  espejos.peso.value[i]=peso<.001?0:peso
  if(peso<.001){hecho.edad=Infinity;return}
  const corrido=espejos.corrido.value[i]
  if(vigente(hecho,pared,maximo,hora)){
   paso.subVectors(camera.position,hecho.ojo)
   corrido.copy(paso).addScaledVector(pared.normal,-2*paso.dot(pared.normal))
   return
  }
  corrido.set(0,0,0)
  const {normal,constante}=pared
  const m=pared.marco,p=camera.position
  const d=Math.max(.01,normal.dot(p)+constante),u0=p.x*normal.z-p.z*normal.x
  // La proyección y la densidad de texeles pertenecen al paño, con
  // independencia de la orientación del jugador y del orden de dibujo.
  const anguloX=Math.atan2(m.r-u0,d)-Math.atan2(m.l-u0,d)
  const cerca=Math.hypot(d,Math.max(0,m.l-u0,u0-m.r))
  const anguloY=Math.atan2(m.h-p.y,cerca)-Math.atan2(m.b-p.y,cerca)
  const ancho=maximo*Math.min(1,.14+anguloX*.84),alto=maximo*Math.min(1,.14+anguloY*.84)
  const x=Math.ceil(ancho),y=Math.ceil(alto)
  if(mesas[0].width!==maximo){
   for(const m of mesas)m.setSize(Math.ceil(maximo*m.parte),Math.ceil(maximo*m.parte))
   capas.setSize(maximo,maximo,cupos)
   renderer.initRenderTarget(capas)
  }
  const destino=mesas.findLast(m=>x<=m.width&&y<=m.height)
  destino.viewport.set(0,0,x,y)
  // Sin recorte: borrar sólo una parte obliga a la GPU a cargar primero lo que
  // había en todo el destino. El borde de la ventana ya entra con peso cero.
  destino.scissorTest=false
  espejos.escala.value[i].set(x/maximo,y/maximo)
  // Ampliar sólo el radio del espejo, sin encarecer el cubo de seis caras.
  // En vistas rasantes la ventana puede estar a una cuadra de distancia
  // aunque caminemos a pocos metros de la recta de la fachada. Lo que refleja está
  // junto a ella, no junto al jugador: sin esos 90 m de más, de lejos sólo daba cielo.
  const radio=ligero?58+42*T.MathUtils.smoothstep(pared.alcance,28,76):Math.max(86+49*T.MathUtils.smoothstep(pared.alcance,40,100),Math.min(500,pared.alcance+90),mats.enVuelo?.value>0?R.vuelo:R.hasta)
  barrio.excluirVidrio(normal,constante,radio)
  pintarEspejo(normal,constante,destino,espejos.vista.value[i],true,ancho/x,alto/y,m)
  guardar(destino,i,x,y)
  hecho.ojo.copy(p)
  Object.assign(hecho,{edad:0,maximo,hora,d:constante,x:normal.x,z:normal.z,l:m.l,r:m.r,b:m.b,h:m.h})
  espejos.plano.value[i].set(normal.x,normal.y,normal.z,constante)
  espejos.imagen.value=capas.texture
 }
 let fallo=false,refrescar=relojCubo(flojo)
 const ritmo=ritmoCamara()
 function actualizar(hour,detalle){
  if(fallo)return
  const previo=renderer.getRenderTarget(),cara=renderer.getActiveCubeFace(),nivel=renderer.getActiveMipmapLevel()
  const mapas=renderer.shadowMap,pendiente=mapas.needsUpdate,auto=mapas.autoUpdate,xr=renderer.xr.enabled
  try{
   mapas.autoUpdate=mapas.needsUpdate=renderer.xr.enabled=false
   copia.background=mats.env??scene.background
   copia.backgroundRotation.copy(scene.backgroundRotation)
   copia.backgroundIntensity=scene.backgroundIntensity
   copia.fog=scene.fog
   hemi.color.copy(cielo.color);hemi.groundColor.copy(cielo.groundColor);hemi.intensity=cielo.intensity
   sol.position.subVectors(original.position,original.target.position)
   sol.color.copy(original.color);sol.intensity=original.intensity
   barrio(hour)
   detalle?.('Entorno')
   seguir(hour)
   copia.updateMatrixWorld()
   const suelo=altura(camera.position.x,camera.position.z)
   sonda.suelo.value=suelo
   seis.position.copy(camera.position)
   detalle?.('Actores')
   const ahora=performance.now(),rapidez=ritmo(camera.position,ahora)
   if(refrescar(camera.position,hour,ahora)){
    seis.update(renderer,copia)
    sonda.ojo?.value.copy(camera.position)
    cubosPintados++
   }
   detalle?.('Cubo')
   if(sonda.ojo)sonda.ojo.value.w=T.MathUtils.smoothstep(rapidez,3,12)
   sonda.value=cubo.texture
   if(!efectosVista.reflejos.value){
    espejos.peso.value.fill(0)
    for(const h of hechos)h.edad=Infinity
    return
   }
   paredes.elegir(ahora,rapidez)
   const {width,height}=renderer.domElement
   const maximo=Math.max(1,Math.round(Math.min(ligero?448:960,.74*Math.max(width,height))*R.nitidez*.01))
   try{
    turno++
    for(const pared of paredes.todos())captar(pared,maximo,rapidez,hour)
   }finally{barrio.excluirVidrio(null)}
   detalle?.('Fachadas')
   trazador?.actualizar(hour)
   detalle?.('Rayos')
  }catch(error){
   fallo=true;sonda.value=mats.env;espejos.peso.value.fill(0)
   console.warn('No se pudo dibujar el reflejo en vivo.',error)
  }finally{
   renderer.xr.enabled=xr
   mapas.autoUpdate=auto;mapas.needsUpdate=pendiente
   renderer.setRenderTarget(previo,cara,nivel)
  }
 }
 const restaurar=()=>{
  fallo=false
  // `capas` sólo se estrenaba al cambiar de tamaño: al volver los gráficos los vidrios se quedaban sin reflejo.
  if(mesas[0].width>2)renderer.initRenderTarget(capas)
  for(const h of hechos)h.edad=Infinity;refrescar=relojCubo();seguir.restaurar();barrio.restaurar()
 }
 renderer.domElement.addEventListener('webglcontextrestored',restaurar)
 actualizar.dispose=()=>{
  renderer.domElement.removeEventListener('webglcontextrestored',restaurar)
  seguir.dispose();barrio.dispose();trazador?.dispose();lineal.dispose();cubo.dispose();for(const m of mesas)m.dispose();capas.dispose()
  sonda.value=mats.env;espejos.imagen.value=null;espejos.peso.value.fill(0)
 }
 return actualizar
}
