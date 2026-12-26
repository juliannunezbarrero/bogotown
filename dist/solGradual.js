// El índice espacial se prepara por partes. Cada mapa solar se dibuja completo
// en su turno, con la proyección y los objetos móviles de ese mismo instante.
import {desglosar} from './encuadre.js'

function apta(o,g){
 const p=g?.attributes?.position
 return o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&!o.isBatchedMesh&&o.castShadow&&
  !o.morphTargetInfluences&&!o.customDepthMaterial&&!Array.isArray(o.material)&&!o.material.displacementMap&&
  p?.itemSize===3&&p.array instanceof Float32Array&&!p.isInterleavedBufferAttribute&&
  g.index?.count>=1728&&!g.groups.length&&!g.drawRange.start&&g.drawRange.count===Infinity
}

export function solGradual(T,renderer,scene,sun){
 const grupos=new Map(),pendientes=new Set(),cambios=[]
 const mundo=new T.Frustum(),local=new T.Frustum(),vp=new T.Matrix4(),m=new T.Matrix4(),identidad=new T.Matrix4()
 const datos={mapas:0,originales:0,enviados:0,bytesIndices:0,preparados:0}
 // Limitar la memoria de índices, también al viajar entre distritos.
 const limite=12*1024*1024
 function quitar(){
  for(const f of grupos.get(this)){
   pendientes.delete(f)
   f.recorte?.liberar()
   datos.bytesIndices-=f.bytes
  }
  grupos.delete(this)
  this.removeEventListener('removed',quitar)
 }
 function agregar(raiz){
  if(!raiz?.userData.calleFija||grupos.has(raiz))return
  const lista=[]
  for(const o of raiz.isMesh?[raiz]:raiz.children){
   const g=o.geometry
   if(!apta(o,g))continue
   const p=g.attributes.position,idx=g.index
   const f={o,g,p,idx,vp:p.version,vi:idx.version,bytes:0,recorte:null,pasos:null}
   lista.push(f)
  }
  if(lista.length){
   grupos.set(raiz,lista)
   raiz.addEventListener('removed',quitar)
  }
 }
 scene.children.forEach(agregar)
 scene.addEventListener('childadded',e=>agregar(e.child))

 function vigente({o,g,p,idx,vp,vi}){
  return o.geometry===g&&g.index===idx&&idx.version===vi&&g.attributes.position===p&&p.version===vp
 }
 function planos(o){
  return o.matrixWorld.equals(identidad)?mundo:local.setFromProjectionMatrix(m.multiplyMatrices(vp,o.matrixWorld))
 }
 function recortar(f,luz){
  const bytes=f.idx.array.byteLength
  if(!f.bytes&&datos.bytesIndices+bytes>limite)return f.g
  const parcial=f.recorte(luz,null)
  if(parcial&&parcial!==f.g&&!f.bytes){f.bytes=bytes;datos.bytesIndices+=bytes}
  return parcial
 }
 // Sólo indexar mallas que hayan entrado en el volumen de la luz. El primer
 // mapa y cualquier malla en preparación conservan los índices originales.
 function preparar(ms){
  if(!pendientes.size||ms<=0)return
  const fin=performance.now()+ms
  for(const f of pendientes){
   if(!vigente(f)){
    pendientes.delete(f);f.pasos=null
    if(performance.now()>=fin)break
    continue
   }
   f.pasos??=desglosar(T,f.g,16)
   do{
    const paso=f.pasos.next()
    if(paso.done){
     f.recorte=paso.value;f.pasos=null;pendientes.delete(f);datos.preparados++
     // Reservar y llenar el primer índice durante el turno libre. La pasada
     // del sol vuelve a comprobar los planos por si cambió la proyección.
     recortar(f,planos(f.o))
     break
    }
   }while(performance.now()<fin)
   if(performance.now()>=fin)break
  }
 }
 // La cola sigue siendo válida aunque cambiemos de calle o de hora.
 // Si no hay margen, diferir hasta el siguiente turno sin bloquear el mapa.
 let cita=false
 function programar(){
  if(!pendientes.size||cita)return
  if(typeof requestIdleCallback!=='function'){preparar(.22);return}
  cita=true
  requestIdleCallback(plazo=>{
   cita=false
   const ms=Math.min(.65,plazo.timeRemaining()-1.5)
   if(ms>.1)preparar(ms)
   else if(plazo.didTimeout)preparar(.12)
  },{timeout:90})
 }
 function seleccionar(){
  const sh=sun.shadow
  sh.camera.updateProjectionMatrix()
  sh.updateMatrices(sun)
  vp.multiplyMatrices(sh.camera.projectionMatrix,sh.camera.matrixWorldInverse)
  mundo.setFromProjectionMatrix(vp)
  let total=0,enviados=0
  for(const [raiz,lista] of grupos){
   if(!raiz.visible)continue
   for(const f of lista){
    const {o,g,idx}=f
    if(!o.visible||!vigente(f)||!apta(o,g)||!g.boundingBox||!g.boundingSphere)continue
    if(o.frustumCulled&&!mundo.intersectsObject(o))continue
    const luz=planos(o)
    total+=idx.count
    let parcial=null
    if(luz.intersectsBox(g.boundingBox)){
     if(!f.recorte){pendientes.add(f);enviados+=idx.count;continue}
     parcial=recortar(f,luz)
     if(parcial===g){enviados+=idx.count;continue}
     if(parcial)enviados+=parcial.drawRange.count
    }
    cambios.push(f)
    if(parcial)o.geometry=parcial
    else o.castShadow=false
   }
  }
  datos.mapas++;datos.originales=total/3;datos.enviados=enviados/3
 }
 // Three r178 genera su lista de cámara antes de visitar las sombras.
 // Sustituir los índices sólo dentro de esa visita y restaurarlos incluso
 // si falla un material. No cambiar la vista, los reflejos ni renderer.clear.
 function dibujar(vista,principal,restaurarVista){
  // Al recuperar los gráficos three estrena `shadowMap`: no guardar el de antes.
  const mapas=renderer.shadowMap,normal=mapas.render
  mapas.render=function(luces,escena,camara){
   // El trazado de los vidrios visita la misma escena antes de la
   // cámara principal con las sombras desactivadas. No consumir su turno.
   if(escena!==scene||principal&&principal!==camara)return normal.call(this,luces,escena,camara)
   // Three ya guardó la geometría recortada en su lista de color.
   // Devolver al sol también los objetos que la cámara no alcanzaba a ver.
   restaurarVista?.()
   if(luces.length!==1||luces[0]!==sun)return normal.call(this,luces,escena,camara)
   mapas.render=normal
   try{
    seleccionar()
    return normal.call(this,luces,escena,camara)
   }finally{
    for(const {o,g} of cambios){o.geometry=g;o.castShadow=true}
    cambios.length=0
   }
  }
  try{vista()}finally{mapas.render=normal}
 }
 return {preparar,programar,dibujar,datos}
}
