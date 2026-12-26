// Profundidad invertida para la vista principal.
//
// Con el plano cercano a 8,5 cm y el lejano a 26 km, la profundidad corriente gasta
// casi toda su precisión en el primer metro: a 1,5 km no distingue dos caras
// separadas metro y medio, y la ventana de una torre pelea con su muro en cada
// cuadro. Guardada al revés (1 cerca, 0 lejos) y en coma flotante, el error es
// parejo a cualquier distancia y las dos caras quedan siempre en su orden.
//
// Sólo cambia mientras se dibuja la escena. Las sombras, los espejos, el cubo y las
// pasadas de pantalla siguen con la convención corriente, así que la bandera de
// three no se usa: compilaría otra variante de cada material.
// ?profundidad=directa vuelve a la anterior, para comparar.
// Con ella no hace falta alejar el plano cercano en vuelo (juego.js).
export let precisa=false
export function profundidadInvertida(T,renderer){
 const pedida=new URLSearchParams(globalThis.location?.search).get('profundidad')
 if(pedida==='directa'||!renderer.extensions?.get?.('EXT_clip_control')||!renderer.state?.buffers?.depth?.setReversed)return null
 precisa=true
 const gl=renderer.getContext(),vistos=new WeakSet()
 let activa=false,factor=0,unidades=0
 const ajustar=gl.polygonOffset.bind(gl)
 // Acercar una calcomanía es sumar profundidad, no restarla.
 gl.polygonOffset=(f,u)=>{factor=f;unidades=u;activa?ajustar(-f,-u):ajustar(f,u)}
 function poner(v){
  const z=renderer.state.buffers.depth
  // Tras perder el contexto three estrena otro estado.
  if(!vistos.has(z)){z.getReversed=()=>false;vistos.add(z)}
  // setReversed recuerda el valor de borrado ya invertido y al volver lo deja en 0.
  activa=v;z.setReversed(v);z.setClear(1);ajustar(v?-factor:factor,v?-unidades:unidades)
 }
 // El mapa del sol se dibuja desde dentro de renderer.render. Tras perder el contexto three estrena también `shadowMap`: sin
 // envolver el nuevo, el sol quedaba dibujado al revés y todo amanecía en sombra.
 function envolver(){
  const mapas=renderer.shadowMap,sombras=mapas.render
  mapas.render=function(...a){
   if(!activa)return sombras.apply(this,a)
   poner(false)
   try{return sombras.apply(this,a)}finally{poner(true)}
  }
 }
 envolver()
 // three escucha primero, desde que se crea.
 renderer.domElement?.addEventListener?.('webglcontextrestored',envolver)
 // three ordena con la profundidad proyectada: aquí crece hacia la cámara.
 const base=(a,b)=>a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder
 const opacos=(a,b)=>base(a,b)||a.material.id-b.material.id||b.z-a.z||a.id-b.id
 const claros=(a,b)=>base(a,b)||a.z-b.z||a.id-b.id
 const previa=new T.Matrix4()
 return function pintar(camera,dibujar){
  const e=camera.projectionMatrix.elements
  previa.copy(camera.projectionMatrix)
  // De z entre -w y w a z entre w y 0.
  for(let i=0;i<4;i++)e[4*i+2]=.5*(e[4*i+3]-e[4*i+2])
  renderer.setOpaqueSort(opacos);renderer.setTransparentSort(claros)
  poner(true)
  try{return dibujar()}finally{
   poner(false)
   renderer.setOpaqueSort(null);renderer.setTransparentSort(null)
   camera.projectionMatrix.copy(previa)
  }
 }
}
