import {sereno} from './luzDelDia.js'
// El trazado de rayos del vidrio se hace en una pasada previa a una fracción
// de los píxeles. Los mismos materiales, con la misma cámara y el mismo
// desvío temporal, escriben el impacto en lugar de su color (optica.js, modo
// 1). En la vista principal (modo 2) cada fragmento de vidrio lo lee del
// bloque 2×2 vecino; sin dato usa el respaldo del cubo, nunca traza.
export function trazoReducido(T,renderer,scene,rt,fraccion=.25){
 const capa=7
 // Dos destinos que se relevan: cada pasada acumula sobre la anterior
 // (acumularRT en optica.js). Con un rayo por cada 16 píxeles, sin memoria los
 // bordes y ventanas lejanas hormiguean al avanzar.
 const crear=()=>{
  const d=new T.WebGLRenderTarget(2,2,{type:T.HalfFloatType,format:T.RGBAFormat,
   minFilter:T.LinearFilter,magFilter:T.LinearFilter,
   generateMipmaps:false,stencilBuffer:false})
  d.texture.name='Reflejo trazado'
  return d
 }
 let destino=crear(),anterior=crear(),valida=false,anchoUtil=0,altoUtil=0
 const forzada=new URLSearchParams(globalThis.location?.search).has('trazo')
 const ojoPrevio=new T.Vector3(),ojo=new T.Vector3()
 const vista=new T.PerspectiveCamera(),fondo=new T.Color()
 let cuadros=0
 // Las mallas con vidrio aparecen al cargar sectores y autos. Marcarlas cada
 // seis cuadros; mientras tanto la malla nueva usa el respaldo del cubo.
 // Las luces también: con otra cantidad de luces Three compilaría otra
 // variante de cada material de vidrio.
 // En esta pasada alfa guarda metros + 2. Mezclar con SRC_ALPHA
 // multiplica el color por la distancia y resta el fondo del cristal.
 // Conservar el impacto más cercano, incluso entre barandas superpuestas.
 const cristales=new Map(),otros=new Map()
 const guardar=m=>{
  if(!m)return
  if(!m.userData?.espejo)otros.set(m,m.visible)
  else if((m.transparent||!m.depthWrite||m.blending!==T.NormalBlending)&&!cristales.has(m))cristales.set(m,{})
 }
 const marcar=o=>{
  if(o.isLight){o.layers.enable(capa);return}
  const m=o.material
  if(m&&(Array.isArray(m)?m.some(x=>x?.userData?.espejo):m.userData?.espejo)){
   o.layers.enable(capa)
   if(Array.isArray(m))m.forEach(guardar)
   else guardar(m)
  }else if(o.layers.isEnabled(capa))o.layers.disable(capa)
 }
 function previa(camara,w,h){
  // Con pocos píxeles el trazado completo cuesta menos que repetir las
  // fachadas en otra pasada (1600×813: 5,1 contra 5,4 ms). Sólo desde 3 Mpx.
  // ?trazo=... la fuerza a cualquier tamaño, para probarla.
  // Con el reflejo sereno las fachadas no trazan (optica.js).
  if(w*h<3e6&&!forzada||sereno.value[2]){valida=false;return null}
  if(cuadros++%6===0){cristales.clear();otros.clear();scene.traverse(marcar)}
  const a=Math.max(1,Math.ceil(w*fraccion)),b=Math.max(1,Math.ceil(h*fraccion))
  if(destino.width<a||destino.height<b||destino.width>a*1.7||destino.height>b*1.7)destino.setSize(a,b)
  // La anterior sólo sirve si es del cuadro previo, con el mismo encuadre.
  if(a!==anchoUtil||b!==altoUtil||anterior.width!==destino.width||anterior.height!==destino.height)valida=false
  // No alternar entre dos reservas de distinto tamaño al cambiar la
  // resolución dinámica. Eso invalidaría la historia indefinidamente.
  if(anterior.width!==destino.width||anterior.height!==destino.height)anterior.setSize(destino.width,destino.height)
  destino.viewport.set(0,0,a,b);destino.scissor.set(0,0,a,b)
  destino.scissorTest=destino.width!==a||destino.height!==b
  // Sin hijos ni recálculo: la cámara del juego puede colgar del jugador.
  vista.copy(camara,false);vista.layers.set(capa)
  vista.matrixWorldAutoUpdate=false
  // Más allá de 170 m el vidrio ya no traza (optica.js, 115 a 165 m): un
  // plano lejano corto descarta esas fachadas sin mover la rejilla x, y.
  const e=vista.projectionMatrix.elements,n=camara.near,f=170
  e[10]=-(f+n)/(f-n);e[14]=-2*f*n/(f-n)
  vista.projectionMatrixInverse.copy(vista.projectionMatrix).invert()
  ojo.setFromMatrixPosition(camara.matrixWorld)
  if(ojo.distanceToSquared(ojoPrevio)>64)valida=false
  const mapas=renderer.shadowMap,pendiente=mapas.needsUpdate,auto=mapas.autoUpdate
  const previo=renderer.getRenderTarget(),alfa=renderer.getClearAlpha(),cielo=scene.background
  renderer.getClearColor(fondo)
  mapas.needsUpdate=mapas.autoUpdate=false
  const modo=rt.modo.value,propio=rt.propio.modo.value,imagen=rt.imagen.value
  rt.modo.value=1;rt.propio.modo.value=3
  // Leer el destino que se escribe sería un bucle y WebGL descarta cada
  // dibujo. Enlazar la pasada anterior, o nada.
  rt.imagen.value=valida?anterior.texture:null
  if(rt.historia){
   rt.historia.peso.value=valida?.8:0
   if(valida)rt.marco.value.set(a/anterior.width,b/anterior.height,1/a,1/b)
  }
  try{
   for(const [m,estado] of cristales){
    estado.blending=m.blending;estado.depthWrite=m.depthWrite
    m.blending=T.NoBlending;m.depthWrite=true
   }
   // En una geometría de varios materiales, una pieza opaca ordinaria
   // escribiría su color en la textura que sólo debe guardar impactos.
   for(const m of otros.keys()){otros.set(m,m.visible);m.visible=false}
   scene.background=null
   renderer.setClearColor(0x000000,0)
   renderer.setRenderTarget(destino)
   renderer.render(scene,vista)
  }catch(error){
   valida=false
   throw error
  }finally{
   for(const [m,estado] of cristales){
    m.blending=estado.blending;m.depthWrite=estado.depthWrite
   }
   for(const [m,visible] of otros)m.visible=visible
   rt.modo.value=modo;rt.propio.modo.value=propio;rt.imagen.value=imagen
   scene.background=cielo
   renderer.setClearColor(fondo,alfa)
   renderer.setRenderTarget(previo)
   mapas.needsUpdate=pendiente;mapas.autoUpdate=auto
  }
  rt.imagen.value=destino.texture
  if(rt.historia)rt.historia.vista.value.multiplyMatrices(vista.projectionMatrix,vista.matrixWorldInverse)
  ojoPrevio.copy(ojo);anchoUtil=a;altoUtil=b;valida=!!rt.historia
  const usado=destino;destino=anterior;anterior=usado
  // zw: el último texel útil (la reserva puede ser mayor que la vista).
  rt.marco.value.set(a/w,b/h,1/a,1/b)
  rt.modo.value=2
  // Fuera de la vista principal (espejos, cubo) se traza como siempre.
  return ()=>{rt.modo.value=modo}
 }
 previa.dispose=()=>{cristales.clear();otros.clear();destino.dispose();anterior.dispose()}
 previa.fraccion=v=>{fraccion=v}
 return previa
}
