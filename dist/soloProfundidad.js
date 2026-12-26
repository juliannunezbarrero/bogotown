// Un mapa de sombra sólo necesita su profundidad, pero three le reserva también una imagen de color del mismo tamaño que nadie
// lee: 34 MB entre las siluetas y la sombra lejana. Aquí se le quita al destino recién creado. Llamar antes de dibujar: al
// cambiar de tamaño o recuperar los gráficos three estrena destino, y vuelve a quitarse.
const hechos=new WeakSet()
export function soloProfundidad(renderer,destino){
 const {properties,state}=renderer
 if(!properties?.get||!renderer.initRenderTarget)return false
 let marco=properties.get(destino).__webglFramebuffer
 if(marco&&hechos.has(marco))return true
 if(!marco){renderer.initRenderTarget(destino);marco=properties.get(destino).__webglFramebuffer}
 const gl=renderer.getContext(),color=properties.get(destino.texture).__webglTexture
 if(!marco||!color||gl.isContextLost?.())return false
 hechos.add(marco)
 state.bindFramebuffer(gl.FRAMEBUFFER,marco)
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,null,0)
 // Un controlador que no acepte un destino sin color se queda con el suyo.
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE){gl.deleteTexture(color);return true}
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,color,0)
 return false
}
// En computador nadie compara el mapa del sol en la GPU: todos (penumbra, muros, espejos, haces de luz) leen la cota cruda. Three la
// guardaba dos veces, como profundidad y otra vez como color de cuatro bytes: 49 MB. Aquí `destino.texture` pasa a ser la misma
// textura de profundidad, sin filtro ni comparación, y el color se suelta.
export let cotaCruda=false
// Código para leer la cota de una muestra del mapa del sol.
export const cota=muestra=>cotaCruda?muestra+'.r':'unpackRGBAToDepth('+muestra+')'
// Devuelve lo que hay que llamar antes de dibujar cada cuadro: al recuperar los gráficos three estrena el destino.
export function cotaDirecta(renderer,destino){
 const {texture:color,depthTexture:cruda}=destino
 let marco=null
 function preparar(){
  const de=renderer.properties.get(destino)
  if(marco&&de.__webglFramebuffer===marco)return
  destino.texture=color
  // Si el controlador exige un color, se queda ahí sin que nadie lo lea.
  soloProfundidad(renderer,destino)
  marco=de.__webglFramebuffer??null
  destino.texture=cruda
 }
 preparar();cotaCruda=true
 return preparar
}
