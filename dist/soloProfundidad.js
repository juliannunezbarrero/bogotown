// Un mapa de sombra sólo necesita su profundidad, pero three le reserva también una imagen de color del mismo tamaño que nadie
// lee: 34 MB entre las siluetas y la sombra lejana. Aquí se le quita al destino recién creado. Llamar antes de dibujar: al
// cambiar de tamaño o recuperar los gráficos three estrena destino, y vuelve a quitarse.
const hechos=new WeakSet()
export function soloProfundidad(renderer,destino){
 const {properties,state}=renderer
 if(!properties?.get||!renderer.initRenderTarget)return
 let marco=properties.get(destino).__webglFramebuffer
 if(marco&&hechos.has(marco))return
 if(!marco){renderer.initRenderTarget(destino);marco=properties.get(destino).__webglFramebuffer}
 const gl=renderer.getContext(),color=properties.get(destino.texture).__webglTexture
 if(!marco||!color||gl.isContextLost?.())return
 hechos.add(marco)
 state.bindFramebuffer(gl.FRAMEBUFFER,marco)
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,null,0)
 // Un controlador que no acepte un destino sin color se queda con el suyo.
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE)gl.deleteTexture(color)
 else gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,color,0)
}
