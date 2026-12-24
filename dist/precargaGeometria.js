// Three r178 actualiza los atributos de una malla antes de comprobar si
// su material es visible. Reutilizar la geometría, sin copiar sus datos ni
// dibujarla. Si la cámara llega antes, la malla se muestra inmediatamente.
export function precargaGeometria(T,scene){
 const pendientes=new Set(),referencia=new T.Mesh()
 const vacia=referencia.geometry
 referencia.visible=referencia.material.visible=referencia.frustumCulled=referencia.matrixAutoUpdate=false
 referencia.userData.soloSubida=true
 scene.add(referencia)
 function agregar(o){
  // No anticipar las piezas pequeñas, instancias ni pieles animadas.
  if(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&o.geometry.attributes.position?.array.byteLength>=16384){
   pendientes.add(o)
   // Sus atributos suben por tramos; el primer dibujo sólo los copia en la GPU.
   scene.userData.encolarSubida?.(null,o.geometry)
  }
 }
 function retirar(){
  for(const o of this.children)pendientes.delete(o)
  this.removeEventListener('removed',retirar)
 }
 scene.addEventListener('childadded',({child})=>{
  if(!child.userData.sectorEstatico)return
  for(const o of child.children)agregar(o)
  child.addEventListener('removed',retirar)
 })
 function avanzar(prioritaria,ocupado=false){
  referencia.visible=!!prioritaria
  referencia.geometry=prioritaria?.geometry??vacia
  if(prioritaria||ocupado||!pendientes.size)return
  const lista=scene.userData.subidaLista
  for(const o of pendientes){
   if(lista&&!lista(o.geometry))continue
   pendientes.delete(o)
   if(!o.visible||!o.parent||!o.parent.visible)continue
   referencia.geometry=o.geometry
   referencia.visible=true
   break
  }
 }
 return {agregar,avanzar}
}
