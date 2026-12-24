import {R} from './nivelGrafico.js'
import {turnoGPU} from './prepararProgramas.js'
// Los actores pertenecen a la simulación principal. Las seis direcciones del
// entorno y los espejos leen la misma pose, sin volver a avanzar el reloj.
export function esMovil(o){
 return o.userData.auto===true||o.userData.peaton===true
}

// Una malla por vehículo. Las lunas reflejadas reciben un tinte fijo para
// evitar una segunda reflexión y el acceso al destino que se está pintando.
const exterior=new Set(['body','glass','tire','leds','lights','grills'])
function simplificar(geo,escala,cache){
 const p=geo.attributes.position,indice=geo.index
 const vp=p.version??p.data?.version
 let estado=cache.get(geo)
 if(!estado||estado.p!==p||estado.indice!==indice||estado.vp!==vp||estado.vi!==indice.version){
  estado={p,indice,vp,vi:indice.version,formas:new Map()}
  cache.set(geo,estado)
 }
 const anterior=estado.formas.get(escala)
 if(anterior)return anterior
 // Los modelos comparten geometría. Conservar los primeros vértices de
 // cada cuadrícula y su orden exacto, cualquiera que sea el color del auto.
 const tabla=new Map(),ids=new Uint32Array(p.count),fuentes=new Uint32Array(p.count)
 let cantidad=0
 for(let i=0;i<p.count;i++){
  const clave=Math.round(p.getX(i)*escala)+Math.round(p.getY(i)*escala)*256+Math.round(p.getZ(i)*escala)*65536
  let k=tabla.get(clave)
  if(k===undefined){k=cantidad++;tabla.set(clave,k);fuentes[k]=i}
  ids[i]=k
 }
 const idx=indice.array,caras=cantidad>65535?new Uint32Array(idx.length):new Uint16Array(idx.length)
 let usados=0,mayor=-1
 for(let i=0;i<idx.length;i+=3){
  const a=ids[idx[i]],b=ids[idx[i+1]],c=ids[idx[i+2]]
  if(a===b||b===c||c===a)continue
  caras[usados++]=a;caras[usados++]=b;caras[usados++]=c
  mayor=Math.max(mayor,a,b,c)
 }
 const forma={vertices:fuentes.slice(0,cantidad),caras:caras.slice(0,usados),mayor}
 estado.formas.set(escala,forma)
 return forma
}
function carroceria(T,g,mats,cache){
 const partes=[]
 let nv=0,ni=0,mayor=-1
 const vidrio=new T.Color(0x4b6677),tono=new T.Color()
 g.traverse(o=>{
  if(!o.isMesh||o.material.transparent||o.material.map)return
  const pieza=o.userData.pieza
  if(pieza&&!exterior.has(pieza)&&!pieza.startsWith('rim'))return
  const {position:p,normal:n,color:c}=o.geometry.attributes
  const indices=o.geometry.index
  if(!indices||!n)return
  const forma=simplificar(o.geometry,pieza?9:18,cache)
  partes.push({o,p,n,c,forma,luna:o.material===mats.windows||pieza==='glass'})
  if(forma.mayor>=0)mayor=Math.max(mayor,nv+forma.mayor)
  nv+=forma.vertices.length;ni+=forma.caras.length
 })
 const pos=new Float32Array(nv*3),normal=new Float32Array(nv*3),color=new Float32Array(nv*3)
 const tri=mayor>=65535?new Uint32Array(ni):new Uint16Array(ni)
 let v=0,j=0
 for(const {o,p,n,c,forma,luna} of partes){
  const base=o.material.color
  // Los grupos de ruedas del cupé conservan los ejes de cada vehículo.
  const eje=o.parent!==g?o.parent.position:null
  const primero=v/3
  for(const i of forma.caras)tri[j++]=primero+i
  for(const i of forma.vertices){
   pos[v]=p.getX(i)+o.position.x
   pos[v+1]=p.getY(i)+o.position.y+(eje?.y||0)
   pos[v+2]=p.getZ(i)+o.position.z+(eje?.z||0)
   normal[v]=n.getX(i);normal[v+1]=n.getY(i);normal[v+2]=n.getZ(i)
   if(luna)tono.copy(vidrio)
   else if(c&&o.material.vertexColors)tono.fromBufferAttribute(c,i).multiply(base)
   else tono.copy(base)
   color[v]=tono.r;color[v+1]=tono.g;color[v+2]=tono.b
   v+=3
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(pos,3))
 geo.setAttribute('normal',new T.BufferAttribute(normal,3))
 geo.setAttribute('color',new T.BufferAttribute(color,3))
 geo.setIndex(new T.BufferAttribute(tri,1));geo.computeBoundingSphere()
 return geo
}
export function moviles(T,scene,copia,mats,camera,renderer,destino){
 const pintura=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const sombras=mats.sonda.sombras
 const actores=new Map(),formas=new WeakMap(),copiasMaterial=new Map()
 // Una copia por variante mantiene vivo el programa usando el ciclo normal de
 // Three. No tocar usedTimes ni conservar los datos del actor al retirarlo.
 const reservas=new Set(),conocidos=new WeakSet(),pendientes=new Set()
 const gpu=renderer?.compile?turnoGPU(renderer):null
 function soltar(){
  this.removeEventListener('dispose',soltar)
  const c=copiasMaterial.get(this)
  copiasMaterial.delete(this)
  if(reservas.has(c)){
   c.userData={}
   delete c.onBeforeCompile
   delete c.customProgramCacheKey
  }else c.dispose()
 }
 function materialCopia(m){
  if(Array.isArray(m))return m.map(materialCopia)
  let c=copiasMaterial.get(m)
  if(!c){
   // Material.copy serializa userData con JSON: con las texturas de tela
   // de la persona dentro costaba 100 ms. Compartir el mismo objeto.
   const datos=m.userData
   m.userData={}
   try{c=m.clone()}finally{m.userData=datos}
   c.onBeforeCompile=m.onBeforeCompile
   c.customProgramCacheKey=m.customProgramCacheKey
   c.userData=datos
   // El espejo no reconstruye: conservar el programa que ya se adelantó.
   if(c.defines?.ACTOR){c.defines={...c.defines};delete c.defines.ACTOR}
   copiasMaterial.set(m,c)
   m.addEventListener('dispose',soltar)
  }
  return c
 }
 // El espejo tiene otras luces que la calle. Preparar como máximo una
 // malla nueva por cuadro y consultar un enlace por turno, en rotación.
 function pedirPrograma(malla){
  const previo=renderer.getRenderTarget(),cara=renderer.getActiveCubeFace(),nivel=renderer.getActiveMipmapLevel()
  try{
   renderer.setRenderTarget(destino)
   renderer.compile(malla,camera,copia)
  }finally{renderer.setRenderTarget(previo,cara,nivel)}
  const espera=[]
  const materiales=Array.isArray(malla.material)?malla.material:[malla.material]
  for(const m of materiales)for(const p of renderer.properties.get(m).programs?.values()??[]){
   if(!conocidos.has(p)){
    conocidos.add(p)
    reservas.add(m)
    if(p.isReady&&!p.enUso)pendientes.add(p)
   }
   if(pendientes.has(p))espera.push(p)
  }
  return espera.length?espera:null
 }
 function consultar(){
  if(!pendientes.size||!gpu.libre())return
  const p=pendientes.values().next().value
  pendientes.delete(p)
  // Ya se dibujó en la calle: preguntar por él vaciaría la cola de la GPU.
  if(p.enUso)return
  if(!p.isReady())pendientes.add(p)
  gpu.marcar()
 }
 function liberar(){
  for(const m of copiasMaterial.keys())soltar.call(m)
  for(const c of reservas)c.dispose()
  reservas.clear()
  pendientes.clear()
 }
 function incluir(o){
  if(o.userData.figuraSol)sombras.figura?.(o,true)
  if(esMovil(o))actores.set(o,{actor:o,auto:!!o.userData.auto,malla:null})
 }
 function retirar(o){
  if(o.userData.figuraSol)sombras.figura?.(o,false)
  const a=actores.get(o)
  if(!a)return
  sombras.retirar(o,a)
  if(a.malla){
   copia.remove(a.malla)
   if(a.sombra)copia.remove(a.sombra)
   if(a.auto)a.malla.geometry.dispose()
  }
  actores.delete(o)
 }
 // Las altas y bajas anidadas de una copia reutilizan el evento de
 // Three. Conservar el hijo original para los demás oyentes de la calle.
 const alta=e=>{const child=e.child;try{incluir(child)}finally{e.child=child}}
 const baja=e=>{const child=e.child;try{retirar(child)}finally{e.child=child}}
 scene.children.forEach(incluir)
 scene.addEventListener('childadded',alta)
 scene.addEventListener('childremoved',baja)
 function actualizar(){
  consultar()
  let compilado=false
  const p=camera.position
  sombras.figurar?.()
  for(const a of actores.values()){
   const o=a.actor
   const d2=(o.position.x-p.x)**2+(o.position.z-p.z)**2
   const visible=(o.visible||o.userData.soloReflejo)&&
    (a.auto?d2<Math.max(R.autosVidrio,R.sombraAutos>23?R.sombraAutos+5:0)**2&&d2>.64:d2<Math.max(25,R.sombraAutos>23?R.sombraAutos+5:0)**2)
   if(!visible){
    if(a.malla)a.malla.visible=false
    if(a.sombra)a.sombra.visible=false
    if(a.sol)a.sol.visible=false
    if(!a.auto)o.userData.sombraSol=0
    continue
   }
   if(a.auto){
    // La carrocería inicial cambia al terminar la descarga del deportivo.
    if(!a.malla||a.inicio!==o.children[0]){
     const geo=carroceria(T,o,mats,formas)
     if(a.malla){a.malla.geometry.dispose();a.malla.geometry=geo}
     else a.malla=new T.Mesh(geo,pintura)
     a.inicio=o.children[0];a.fuente=o
    if(!a.sombra){
     const base=o.children.find(m=>m.isMesh&&m.material.transparent&&(m.material.map||m.material.userData.contacto))
     if(base){
      a.sombra=base.clone(false);a.sombra.layers.set(1)
      a.sombra.matrixAutoUpdate=a.sombra.matrixWorldAutoUpdate=false
      a.sombra.matrixWorld=base.matrixWorld
      copia.add(a.sombra)
     }
    }
    }
   }else if(!a.malla){
    // SkinnedMesh.clone(false) comparte los huesos, la geometría y el traje.
    // La esfera fija evita evaluar todos los vértices para cada cámara.
    a.fuente=o.getObjectByProperty('isSkinnedMesh',true)
    if(!a.fuente)continue
    a.malla=a.fuente.clone(false)
    // Material propio de la copia: la escena del espejo tiene otras luces y,
    // compartido, three reevaluaba el programa de cada peatón en cada pasada.
    // Mismo sombreado y misma clave: reutiliza el programa ya enlazado.
    a.malla.material=materialCopia(a.fuente.material)
    a.malla.frustumCulled=true
    a.malla.boundingSphere??=new T.Sphere(new T.Vector3(0,.92,0),1.28)
    a.malla.receiveShadow=false
    // La fuente ya resolvió la inversa de enlace de la piel. La copia no
    // tiene huesos propios y no debe volver a invertir la misma matriz.
    a.malla.bindMatrixInverse=a.fuente.bindMatrixInverse
    a.malla.updateMatrixWorld=T.Mesh.prototype.updateMatrixWorld
    // En el cubo un peatón a 10-25 m ocupa pocos píxeles y costaba
    // ~50 mil triángulos con esqueleto por cuadro. Queda en los espejos.
    a.malla.layers.set(2)
   }
   const m=a.malla
   if(!m.parent){
    m.matrixAutoUpdate=m.matrixWorldAutoUpdate=false
    m.matrixWorld=a.fuente.matrixWorld
   }
   // La sombra solar usa su propio material y debe seguir la pose de la
   // calle aunque el espejo aún no pueda dibujar el traje.
   if(a.sombra)a.sombra.visible=true
   sombras.incluir(o,a,d2)
   // La silueta solar se clona de la copia: vuelve a la capa de siempre.
   if(a.sol&&!a.auto&&a.sol.layers.mask!==1)a.sol.layers.set(0)
   if(!m.parent){
    if(!a.auto&&gpu){
     if(a.programas===undefined){
      if(compilado)continue
      a.programas=pedirPrograma(m)
      compilado=true
     }
     if(a.programas?.some(p=>pendientes.has(p)))continue
     a.programas=null
    }
    copia.add(m)
   }
   // Más allá de su límite sigue viva para la sombra, pero no sale en los vidrios.
   m.visible=a.auto?d2<R.autosVidrio**2:d2<25*25
  }
 }
 actualizar.restaurar=()=>{
  for(const a of actores.values())if(!a.auto&&a.malla){
   copia.remove(a.malla)
   a.malla=null
   a.programas=undefined
  }
  liberar()
 }
 actualizar.dispose=()=>{
  scene.removeEventListener('childadded',alta)
  scene.removeEventListener('childremoved',baja)
  // También hay figuras con sombra que no pertenecen al mapa de reflejos.
  scene.children.forEach(retirar)
  liberar()
  pintura.dispose()
 }
 return actualizar
}
