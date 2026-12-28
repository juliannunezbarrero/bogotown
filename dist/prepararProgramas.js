import {franjas} from './franjas.js'
import {telefono} from './telefono.js'
import {plan} from './planificador.js'
// Una consulta a WebGL que espera respuesta del proceso de la GPU (isReady,
// estado del enlace, uniforms) dura lo que ese proceso tarde en vaciar su
// cola: 0,1 ms en reposo, 20 a 50 ms medidos si está creando pipelines de
// Metal. Consultar sólo cuando ya pasó la valla puesta tras la consulta
// anterior; leer el estado de una valla no espera. Compartido por la cola de
// prepararProgramas y la puerta.
const turnos=new WeakMap()
export function turnoGPU(renderer){
 let turno=turnos.get(renderer)
 if(turno)return turno
 const gl=renderer.getContext?.()
 let valla=null,desde=0
 turno=gl?.fenceSync?{
  libre(){
   if(!valla)return true
   // Un contexto perdido nunca señala: no bloquear la cola por eso.
   if(gl.getSyncParameter(valla,gl.SYNC_STATUS)!==gl.SIGNALED&&performance.now()-desde<1000)return false
   gl.deleteSync(valla);valla=null
   return true
  },
  marcar(){
   if(valla||gl.isContextLost?.())return
   valla=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);desde=performance.now()
   gl.flush()
  }
 }:{libre:()=>true,marcar(){}}
 // La valla pertenece al contexto perdido. Consultarla al volver puede
 // dar INVALID_OPERATION y frenar la cola compartida hasta el timeout.
 if(gl?.fenceSync)renderer.domElement?.addEventListener?.('webglcontextrestored',()=>{valla=null})
 turnos.set(renderer,turno)
 return turno
}

// Sin enlace en paralelo (los Android) el proceso de la GPU compila de a un programa, de 30 a 300 ms cada uno, y todo lo que
// llega después espera detrás. Pedir los siguientes sólo cuando ya casi acabó con los anteriores: mientras tanto el hilo sigue
// armando cuadras y sus subidas no se quedan haciendo fila. Dos por delante, para que nunca se quede sin trabajo.
const filas=new WeakMap()
export function filaGPU(renderer){
 let fila=filas.get(renderer)
 if(fila)return fila
 const gl=renderer.getContext?.(),vallas=[]
 fila=gl?.fenceSync?{
  cabe(){
   // Un contexto perdido nunca señala: a los tres segundos se da por hecha.
   while(vallas.length&&(gl.getSyncParameter(vallas[0].v,gl.SYNC_STATUS)===gl.SIGNALED||performance.now()-vallas[0].t>3000))gl.deleteSync(vallas.shift().v)
   return vallas.length<2
  },
  anotar(){
   if(gl.isContextLost?.())return
   vallas.push({v:gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0),t:performance.now()});gl.flush()
  }
 }:{cabe:()=>true,anotar(){}}
 if(gl?.fenceSync)renderer.domElement?.addEventListener?.('webglcontextrestored',()=>{vallas.length=0})
 filas.set(renderer,fila)
 return fila
}

// La primera vista de una fachada requiere enlazar el programa, consultar
// sus atributos y cargar las imágenes. Repartir las tres fases fuera de draw.
// El dibujo nunca depende de la cola y puede adelantarse a cualquier tarea.
export function prepararProgramas(T,scene,camera,renderer){
 if(!renderer.compile)return
 const paralelo=!!renderer.extensions?.has('KHR_parallel_shader_compile')
 const gpu=turnoGPU(renderer),fila=telefono&&!paralelo?filaGPU(renderer):null
 const vistos=new WeakSet(),instancias=new WeakSet(),espejos=[],otros=[]
 const imagenes=new Set(),enlace=new Set(),consultados=new WeakSet(),sinEspera=telefono&&!paralelo&&!!renderer.getContext?.().fenceSync
 let enlazado=null
 const mapas=['map','normalMap','emissiveMap','alphaMap','roughnessMap','metalnessMap','aoMap','bumpMap']
 const lineal=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
 let pendiente=false,activo=true
 const grandes=franjas(T,renderer)
 const props=m=>renderer.properties.has(m)?renderer.properties.get(m):null
 function retirar(){vistos.delete(this)}
 function retirarLote(){instancias.delete(this)}
 function cancelar(){
  this.removeEventListener('dispose',cancelar)
  imagenes.delete(this)
 }
 function textura(t){
  if(!t?.isTexture||!t.version||t.isRenderTargetTexture||t.isVideoTexture||imagenes.has(t))return
  if(!t.image?.width||t.image.complete===false||props(t)?.__version===t.version)return
  imagenes.add(t);t.addEventListener('dispose',cancelar)
 }
 // La sombra de un carro comparte material con el lote del tráfico.
 // Three genera programas diferentes según la presencia de instanceMatrix.
 function listo(o,m){
  const datos=props(m)
  return datos?.currentProgram&&!!datos.instancing===!!o.isInstancedMesh
 }
 function candidato(o){
  const m=o.material,registrados=o.isInstancedMesh?instancias:vistos
  if(!o.isMesh||!m?.isMaterial||registrados.has(m))return
  registrados.add(m)
  if(renderer.initTexture){
   for(const k of mapas)textura(m[k])
   if(o.isSkinnedMesh&&m.userData.tejidos)for(const t of m.userData.tejidos)textura(t)
  }
  if(o.children.length||listo(o,m))return
  // También cambian el programa el reverso de las señales y los
  // indicadores de misión sin niebla, aunque no utilicen un mapa.
  // El reflejo del cielo también lo cambia: sin él se enlazaba al dibujar la cuadra.
  if(!m.map&&!m.envMap&&!m.transparent&&!m.userData.espejo&&m.side===T.FrontSide&&m.fog!==false&&
     m.onBeforeCompile===T.Material.prototype.onBeforeCompile&&!m.isShaderMaterial)return
  m.addEventListener('dispose',o.isInstancedMesh?retirarLote:retirar)
  ;(m.userData.espejo||o.isSkinnedMesh?espejos:otros).push([o,m])
 }
 // Los mapas de una manzana ya construida pueden quedar ocultos hasta
 // cambiar de nivel. Preparar las imágenes aunque el programa ya exista.
 // Los lienzos están listos antes de cerrar los índices del sector.
 // Compartir la cola y el límite de una imagen por turno con los demás mapas.
 registrar.aviso=t=>{
  if(!activo||!renderer.initTexture)return
  textura(t)
  if(!pendiente&&imagenes.size)programar()
 }
 // Una imagen grande que todavía nadie dibuja: sube por franjas y avisa al terminar. Devuelve false si le toca subir entera.
 registrar.imagen=(t,listo)=>{
  if(!activo||!grandes.subir(t,listo))return false
  if(!pendiente)programar()
  return true
 }
 scene.userData.subirImagen=registrar.imagen
 if(telefono)scene.userData.subirCapas=t=>{if(activo&&grandes.capas(t)&&!pendiente)programar()}
 registrar.mapas=objetos=>{
  if(!activo||!renderer.initTexture)return
  for(const o of objetos)if(o.material)for(const k of mapas)textura(o.material[k])
  if(!pendiente&&imagenes.size)programar()
 }
 function registrar(raiz){
  if(!activo)return
  if(raiz.userData.peaton||raiz.userData.ride)raiz.traverse(candidato)
  else if(raiz.userData.auto){
   for(const o of raiz.children)if(!o.userData.pieza)candidato(o)
  }else if(raiz.isMesh)candidato(raiz)
  else if(raiz.userData.calleFija||raiz.userData.anticiparMateriales)for(const o of raiz.children)candidato(o)
  else if(raiz.isGroup)for(const o of raiz.children)if(o.material?.fog===false)candidato(o)
  if(!pendiente&&(espejos.length||otros.length||imagenes.size))programar()
 }
 function programar(){
  pendiente=true
  requestAnimationFrame(()=>{
   if(!activo)return
   if(typeof requestIdleCallback==='function')requestIdleCallback(turno,{timeout:12})
   else turno()
  })
 }
 // Three recorre las luces de la escena completa en cada compile().
 // Reunir hasta cuatro materiales simples en esa visita. El grupo presta
 // sólo la lista de lectura y nunca cambia el padre ni la pose de la malla.
 const lote=new T.Group()
 function compilar(){
  const lista=lote.children
  while(espejos.length||otros.length){
   const cola=espejos.length?espejos:otros
   const [o,m]=cola[cola.length-1]
   const individual=cola===espejos||m.onBeforeCompile!==T.Material.prototype.onBeforeCompile||m.isShaderMaterial
   if(lista.length&&(individual||lista.some(x=>x.material===m)))break
   cola.pop()
   m.removeEventListener('dispose',o.isInstancedMesh?retirarLote:retirar)
   if(!(o.isInstancedMesh?instancias:vistos).has(m)||o.material!==m||listo(o,m))continue
   lista.push(o)
   if(individual||lista.length===4)break
  }
  if(!lista.length)return
  const previo=renderer.getRenderTarget(),cara=renderer.getActiveCubeFace(),nivel=renderer.getActiveMipmapLevel()
  try{
   // La escena se pinta en un destino lineal, no directamente en sRGB.
   renderer.setRenderTarget(lineal)
   renderer.compile(lista.length===1?lista[0]:lote,camera,scene)
   // Los materiales transparentes a dos caras pueden tener dos programas.
   for(const o of lista){
    const datos=props(o.material)
    // Las máscaras del suelo se enlazan en onBeforeCompile. En ese
    // momento ya se pueden cargar en la misma cola que los mapas comunes.
    if(renderer.initTexture&&datos?.uniforms){
     for(const k of ['recorteMascara0','recorteMascara1','recorteMascara2','recorteMascara3'])textura(datos.uniforms[k]?.value)
    }
    // Sin KHR, isReady() no indica si el enlace terminó. Adelantar el
    // trabajo del controlador sin forzar una consulta bloqueante.
    if(paralelo)for(const p of datos?.programs?.values()||[]){
     // Chrome sólo responde al instante por los últimos 128 programas; por uno
     // anterior vacía toda la cola de la GPU. El que ya se dibujó está listo.
     if(p.isReady&&p.getUniforms&&!p.enUso&&!consultados.has(p))enlace.add(p)
    }
    // Sin KHR, una valla puesta tras el enlace dice lo mismo. Jugando, el primer dibujo esperaba de 35 a 60 ms por los uniforms.
    else if(sinEspera&&plan.enJuego)for(const p of datos?.programs?.values()||[])if(!consultados.has(p))enlace.add(p)
   }
   if(sinEspera&&enlace.size)avisar()
  }finally{
   lista.length=0
   renderer.setRenderTarget(previo,cara,nivel)
  }
 }
 function prepararImagen(){
  for(const t of imagenes){
   imagenes.delete(t);t.removeEventListener('dispose',cancelar)
   if(props(t)?.__version===t.version)continue
   renderer.initTexture(t)
   break
  }
 }
 // Una valla tras lo pedido: cuando pasa, la GPU ya enlazó.
 function avisar(){
  const gl=renderer.getContext()
  if(enlazado)gl.deleteSync(enlazado)
  enlazado=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush()
 }
 // Leer los tres registros de diagnóstico en WebGL puede esperar a
 // toda la cola de dibujo. Omitirlos sólo con enlace exitoso confirmado.
 function leerUniforms(p){
  const gl=renderer.getContext?.(),debug=renderer.debug
  const comprobar=debug?.checkShaderErrors
  try{
   if(comprobar&&gl?.getProgramParameter(p.program,gl.LINK_STATUS))debug.checkShaderErrors=false
   p.getUniforms()
   consultados.add(p)
  }finally{if(comprobar)debug.checkShaderErrors=comprobar}
 }
 // Al terminar la carga, los programas anticipados que aún no se han dibujado. Si la GPU sigue ocupada, preguntarle ahora la esperaría con
 // el juego quieto: quedan para cuando avise.
 registrar.consultar=alDia=>{
  if(!sinEspera||renderer.getContext().isContextLost())return
  if(alDia){
   for(const p of renderer.info.programs)if(p.program){p.getUniforms();consultados.add(p)}
   enlace.clear()
   return
  }
  for(const p of renderer.info.programs)if(p.program&&!consultados.has(p))enlace.add(p)
  if(!enlace.size)return
  avisar()
  if(!pendiente)programar()
 }
 function completar(){
  if(sinEspera&&enlazado){
   const gl=renderer.getContext()
   if(gl.getSyncParameter(enlazado,gl.SYNC_STATUS)!==gl.SIGNALED)return
   gl.deleteSync(enlazado);enlazado=null
  }
  for(const p of enlace){
   enlace.delete(p)
   if(!p.program||p.enUso)continue
   // Three deja la consulta de atributos y uniforms para el primer dibujo.
   // Consultarlos sólo cuando el driver confirme que acabó el enlace.
   if(!gpu.libre()){enlace.add(p);break}
   const listo=p.isReady()
   gpu.marcar()
   if(!listo){enlace.add(p);break}
   leerUniforms(p)
   break
  }
 }
 function procesar(plazo){
  if(!activo||renderer.getContext?.()?.isContextLost?.())return
  try{
   // Una consulta o subida no se puede interrumpir. Como máximo una
   // por fase, y no empezar la siguiente si se agotó el margen.
   const ms=plazo&&!plazo.didTimeout?Math.min(1,plazo.timeRemaining()):1
   grandes.avanzar()
   const hasta=performance.now()+ms
   if(enlace.size)completar()
   if(performance.now()<hasta&&(espejos.length||otros.length)&&(!fila||fila.cabe())){compilar();fila?.anotar()}
   if(performance.now()<hasta)prepararImagen()
  }catch(e){
   activo=false
   scene.removeEventListener('childadded',alta)
   for(const [o,mat] of [...espejos,...otros])mat.removeEventListener('dispose',o.isInstancedMesh?retirarLote:retirar)
   for(const t of imagenes)t.removeEventListener('dispose',cancelar)
   espejos.length=otros.length=0;imagenes.clear();enlace.clear();grandes.cerrar();lineal.dispose()
   console.warn('No se pudo anticipar el dibujo de la calle.',e)
   return
  }
 }
 function turno(plazo){
  pendiente=false
  procesar(plazo)
  if(registrar.pendientes())programar()
 }
 // Los programas del contexto perdido ya no existen: consultarlos apagaba la anticipación por el resto de la partida.
 renderer.domElement?.addEventListener?.('webglcontextrestored',()=>{enlace.clear();enlazado=null})
 registrar.pendientes=()=>espejos.length+otros.length+imagenes.size+enlace.size+grandes.pendientes
 // Antes del primer dibujo podemos compilar sin esperar un cuadro por
 // material. No girar en vacío si sólo falta la respuesta de la GPU.
 registrar.adelantar=()=>{
  const hasta=performance.now()+4
  while(registrar.pendientes()){
   procesar()
   if(performance.now()>=hasta||(!espejos.length&&!otros.length||fila&&!fila.cabe())&&!imagenes.size&&!grandes.pendientes)break
  }
 }
 function alta({child}){registrar(child)}
 registrar.paralelo=paralelo
 // Sin la extensión, un programa que nace jugando detiene la GPU de un celular de 50 a 300 ms. Los módulos que lo saben de antemano
 // (perros, pasajeros, casas) entregan aquí una malla de muestra durante la carga; no se dibuja nunca.
 if(telefono&&!paralelo)scene.userData.anticiparPrograma=registrar
 // Sin la extensión sólo se anticipan los sectores del generador.
 // Los actores y el resto de la escena conservan su carga inicial en lote.
 if(paralelo){
  scene.children.forEach(registrar)
  scene.addEventListener('childadded',alta)
 }
 return registrar
}

// Sin compilación paralela las consultas al controlador pueden detener un cuadro.
// Enlazar en lote durante la carga y consultar una vez por programa, incluso
// para las fachadas y vehículos todavía ocultos por el nivel de distancia.
export function anticiparInicio(T,scene,camera,renderer,grupos,espera=null){
 if(!renderer.compile)return
 const lote=new T.Group(),vistos=new Set(),programas=new Set()
 for(const raiz of grupos)raiz.traverse(o=>{
  const m=o.material
  if(!(o.isMesh||o.isLine)||!m?.isMaterial||vistos.has(m)||o.children.length)return
  vistos.add(m)
  lote.children.push(o)
 })
 if(!lote.children.length)return
 const anterior=renderer.getRenderTarget(),cara=renderer.getActiveCubeFace(),nivel=renderer.getActiveMipmapLevel()
 const lineal=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
 try{
  renderer.setRenderTarget(lineal)
  renderer.compile(lote,camera,scene)
  for(const m of vistos){
   for(const prog of renderer.properties.get(m)?.programs?.values()??[])programas.add(prog)
  }
  for(const prog of programas){
   if(espera&&prog.isReady)espera.add(prog)
   else prog.getUniforms()
  }
 }finally{
  renderer.setRenderTarget(anterior,cara,nivel)
  lineal.dispose()
 }
}

// Variantes observadas al aparecer la primera placa, la sombra de contacto
// o un peatón con y sin transparencia en el cristal. Solo enlazar programas:
// la geometría de prueba y el mapa sin imagen nunca se envían a la GPU.
// goteo: sin enlace en paralelo, pedir los programas de a uno con terminar.paso() (filaGPU) en vez de todos juntos.
export function anticiparVariantes(T,scene,camera,renderer,vidrio,entorno=[],figuras=[],marcados=false,fachada=vidrio,mallas=[],goteo=false){
 if(!renderer.compile)return
 const geo=new T.BufferGeometry(),map=new T.Texture(),lote=new T.Group()
 // Anticipar los programas de señalización, las placas sin mapa y
 // el cruce de sectores. El color por instancia cambia la clave de Three.
 const poste=new T.InstancedMesh(geo,new T.MeshLambertMaterial(),1)
 poste.setColorAt(0,new T.Color())
 lote.add(poste,new T.Mesh(geo,new T.MeshStandardMaterial()),
  new T.Mesh(geo,new T.MeshPhongMaterial({map,vertexColors:true,alphaTest:.45})))
 // Conos y colchonetas de los parques, rótulos de comercios sobre
 // el corredor de la 15 y los avisos de doble cara. Enlazarlos aquí
 // evita estrenar esos programas al entrar en el Virrey en plena marcha.
 lote.add(new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true})),
  new T.Mesh(geo,new T.MeshPhongMaterial({map,vertexColors:true})),
  new T.Mesh(geo,new T.MeshLambertMaterial({map,side:T.DoubleSide})))
 // Los rótulos de varios corredores cambian de textura y de material
 // al retirar la cuadra. Mantener la variante común a lo largo del viaje.
 lote.add(new T.Mesh(geo,new T.MeshStandardMaterial({map,vertexColors:true})))
 // Con la opacidad en el color de los vértices el programa es otro.
 const rgba=new T.BufferGeometry()
 rgba.setAttribute('color',new T.Float32BufferAttribute([1,1,1,1],4))
 for(const m of entorno)if(m?.isMaterial)lote.add(new T.Mesh(m.userData.opacidadEnColor?rgba:geo,m))
 for(const m of figuras)lote.add(new T.SkinnedMesh(geo,m))
 for(const o of mallas)lote.add(o)
 const profundidad={depthPacking:T.RGBADepthPacking,side:T.BackSide}
 // El pase de sombras usa luces de la ciudad sin la niebla del color.
 // Three incluye ambas opciones en la clave del programa.
 const sombras=new T.Scene(),sol=new T.DirectionalLight(),siluetas=new T.Group()
 sol.castShadow=true
 sombras.add(new T.HemisphereLight(),sol)
 siluetas.add(new T.Mesh(geo,new T.MeshDepthMaterial(profundidad)),
  new T.Mesh(geo,new T.MeshDepthMaterial({...profundidad,map})),
  new T.Mesh(geo,new T.MeshDepthMaterial({...profundidad,side:T.DoubleSide})))
 // Las manchas de los carros parqueados y lo que lleva textura por las dos caras: en celular se enlazaban en marcha.
 if(telefono)siluetas.add(new T.InstancedMesh(geo,new T.MeshDepthMaterial(profundidad),1),
  new T.Mesh(geo,new T.MeshDepthMaterial({...profundidad,map,side:T.DoubleSide})),
  // Letreros y rejas recortados que dan sombra.
  new T.Mesh(geo,new T.MeshDepthMaterial({...profundidad,map,alphaTest:.5})))
 lote.add(new T.Mesh(geo,new T.MeshBasicMaterial({fog:false})),
  new T.LineSegments(geo,new T.LineBasicMaterial({vertexColors:true})),
  new T.Mesh(geo,new T.MeshPhongMaterial({map})),
  new T.Mesh(geo,new T.MeshBasicMaterial({map,side:T.DoubleSide})),
  // Conductor y placas particulares o de servicio, incluidos al cambiar de carro.
  new T.Mesh(geo,new T.MeshPhongMaterial({map,vertexColors:true,side:T.DoubleSide})),
  new T.Mesh(geo,new T.MeshLambertMaterial({map,emissiveMap:map})),
  new T.Mesh(geo,new T.MeshLambertMaterial({map,emissiveMap:map,alphaTest:.5})),
  new T.InstancedMesh(geo,new T.MeshLambertMaterial({vertexColors:true}),1))
 // La carrocería y las puertas de un articulado usan el mismo sombreado,
 // pero solo las puertas llevan una matriz de instancia.
 lote.add(new T.Mesh(geo,new T.MeshPhongMaterial({vertexColors:true})),
  new T.InstancedMesh(geo,new T.MeshPhongMaterial({vertexColors:true}),1),
  new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true})),
  new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})),
  new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})),
  new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,map,alphaTest:.45,toneMapped:false})))
 if(vidrio?.isMaterial){
  lote.add(new T.Mesh(geo,vidrio))
  // Puertas y vitrinas de los edificios: el vidrio de fachada, que compila otro reflejo que el de los carros (optica.js).
  const ventana=fachada.clone()
  ventana.side=T.FrontSide;ventana.transparent=true
  ventana.customProgramCacheKey=fachada.customProgramCacheKey
  ventana.onBeforeCompile=fachada.onBeforeCompile
  const vitrina=ventana.clone()
  vitrina.combine=T.MultiplyOperation
  vitrina.customProgramCacheKey=ventana.customProgramCacheKey
  vitrina.onBeforeCompile=ventana.onBeforeCompile
  lote.add(new T.Mesh(geo,ventana),new T.Mesh(geo,vitrina))
 }
 lote.add(new T.Mesh(rgba,new T.MeshBasicMaterial({map,transparent:true,vertexColors:true})))
 // El metal y los letreros de las estaciones de TransMilenio (estacionTM.js), que en celular se enlazaban al llegar a la primera.
 if(telefono)lote.add(new T.Mesh(rgba,new T.MeshBasicMaterial({map,vertexColors:true})),new T.Mesh(rgba,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})))
 const gestos=new T.BufferGeometry(),punto=new T.Float32BufferAttribute([0,0,0],3)
 gestos.morphAttributes.position=[punto,punto]
 const espejo=new T.Scene(),copias=new T.Group()
 espejo.fog=scene.fog
 espejo.add(new T.HemisphereLight(),new T.DirectionalLight())
 for(const alphaTest of [0,.45]){
  siluetas.add(new T.SkinnedMesh(geo,new T.MeshDepthMaterial({...profundidad,map,alphaTest})))
  lote.add(new T.SkinnedMesh(gestos,new T.MeshStandardMaterial({map,alphaTest})))
  copias.add(new T.SkinnedMesh(geo,new T.MeshStandardMaterial({map,alphaTest})))
 }
 // El pase de sombras móviles de sombras.js no tiene luces ni niebla
 // y usa profundidad básica. El esqueleto del peatón cambia el programa.
 const actores=new T.Group()
 const siluetaMovil=()=>new T.MeshDepthMaterial({side:T.DoubleSide,colorWrite:false})
 actores.add(new T.Mesh(geo,siluetaMovil()),new T.SkinnedMesh(geo,siluetaMovil()),
  // El protagonista lleva dos gestos, y su número cambia la clave del programa.
  new T.SkinnedMesh(gestos,siluetaMovil()))
 // Una multitud por instancias trae el material que mueve su silueta en ese pase (sombras.js).
 for(const o of mallas)if(o.userData.silueta){const s=o.clone();s.material=o.userData.silueta;actores.add(s)}
 // Material.copy serializa userData y no copia el código propio.
 const copiar=m=>{
  const datos=m.userData;m.userData={}
  let c;try{c=m.clone()}finally{m.userData=datos}
  c.userData=datos;c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey
  return c
 }
 // Con la vista reconstruida, gente y vehículos llevan una marca que cambia la
 // clave del programa (reconstruir.js): sin esto se compilarían al aparecer.
 if(marcados)for(const o of [...lote.children]){
  const m=o.material
  if(m.transparent||m.defines?.ACTOR||m===vidrio)continue
  const c=o.clone(),n=c.material=copiar(m)
  n.defines={...m.defines,ACTOR:1};lote.add(c)
 }
 const pendientes=new Set(),tandas=[[new T.Scene(),actores],[scene,lote],[espejo,copias],[sombras,siluetas]]
 // Consumir los resultados al final de la carga, después de dar tiempo al
 // compilador paralelo mientras se construye la ciudad.
 const completar=()=>{for(const prog of pendientes)if(prog.program)prog.getUniforms()}
 if(!goteo){
  for(const [sala,grupo] of tandas)anticiparInicio(T,sala,camera,renderer,[grupo],pendientes)
  return completar
 }
 const cola=tandas.flatMap(([sala,grupo])=>grupo.children.map(o=>[sala,o])),fila=filaGPU(renderer)
 const pedir=()=>{const [sala,o]=cola.shift();anticiparInicio(T,sala,camera,renderer,[o],pendientes)}
 const terminar=()=>{while(cola.length)pedir();completar()}
 terminar.paso=()=>{
  if(!cola.length||!fila.cabe())return
  pedir();fila.anotar()
 }
 return terminar
}

// Three enlaza cada programa nuevo en paralelo, pero consulta sus uniforms en
// el mismo dibujo y el hilo espera al controlador de 10 a 800 ms. La puerta
// aplaza sólo ese dibujo hasta que el programa esté consultado, y hace la
// consulta fuera del cuadro cuando el controlador confirma el enlace: la malla
// aparece unos cuadros después en lugar de congelar el juego. Dentro del
// dibujo de una malla lejana no hace consultas síncronas: hasta isReady() espera a
// que el proceso de la GPU vacíe su cola (medido: 2 a 48 ms en pleno cuadro).
// Todas las pasadas (vista, sombras, espejos, cubo) dibujan con
// renderBufferDirect y three pide los uniforms antes de cambiar cualquier
// estado de WebGL, así que cortar ahí no deja nada a medias. Sin
// KHR_parallel_shader_compile no hay puerta y nada cambia.
export function puertaProgramas(renderer,camera,plazo=4000,precalentar=false){
 if(!renderer.extensions?.has('KHR_parallel_shader_compile'))return null
 const AUN={},estado={activa:false,saltos:0,saltosSombra:0,vencidos:0,esperas:[],pipelines:0,saltosPipeline:0,esperasPipeline:[]}
 const directo=renderer.renderBufferDirect,agregar=Array.prototype.push
 const pendientes=new Map(),posicion=camera.position.clone()
 const turno=turnoGPU(renderer),gl=renderer.getContext?.()
 let dibujando=0,objeto=null,sombra=false,lista=null,cita=false
 let escena=null,camara=null,geometria=null,material=null,calentando=false,anotarCalentando=false,principal=null
 function vigilar(){
  lista=renderer.info.programs
  if(!lista)return
  for(const p of lista)envolver(p)
  lista.push=function(...ps){for(const p of ps)envolver(p);return agregar.apply(this,ps)}
 }
 // Como en completar(): los registros de diagnóstico esperan a toda la cola
 // de dibujo (3 a 40 ms medidos). Leerlos sólo si el enlace falló.
 function consultar(p,leer){
  const debug=renderer.debug,comprobar=debug?.checkShaderErrors
  try{
   // Sin contexto los registros llegan nulos y three se cae al leerlos.
   if(comprobar&&(gl?.isContextLost?.()||p.program&&gl?.getProgramParameter(p.program,gl.LINK_STATUS)))debug.checkShaderErrors=false
   return leer.call(p)
  }finally{if(comprobar)debug.checkShaderErrors=comprobar}
 }
 function anotar(lista,e){
  if(lista.length<500)lista.push({ms:Math.round(performance.now()-e.inicio),dist:e.cerca===Infinity?null:Math.round(e.cerca),programa:e.nombre})
 }
 function distancia(e){
  // Distancia a la esfera que envuelve la malla (los lotes de sector tienen
  // el origen lejos de sus vértices); sin esfera, a su origen.
  if(sombra||!objeto?.matrixWorld)return
  if(objeto.userData.pantalla){e.cerca=0;return}
  const esfera=objeto.boundingSphere??geometria?.boundingSphere
  let d
  if(esfera){posicion.copy(esfera.center).applyMatrix4(objeto.matrixWorld);d=posicion.distanceTo(camera.position)-esfera.radius*objeto.matrixWorld.getMaxScaleOnAxis()}
  else d=posicion.setFromMatrixPosition(objeto.matrixWorld).distanceTo(camera.position)
  e.cerca=Math.min(e.cerca,Math.max(0,d))
 }
 // Además del enlace, la puerta espera al pipeline de
 // Metal: cada combinación nueva de programa, destino, mezcla y formato de
 // vértices se compila en el proceso de la GPU al dibujarla (20 a 60 ms en
 // frío, varias a la vez al aparecer una zona). Se dibuja primero sola, en su
 // destino y recortada a un píxel, de una en una y con la GPU al día.
 const listos=new Set(),cola=new Map(),firmas=new WeakMap(),CAPA=31,CERCA=25
 function firma(x,f){let v=firmas.get(x);if(v===undefined)firmas.set(x,v=f(x));return v}
 // Metal fija en el pipeline el formato de los atributos que el programa lee
 // (los que sobran en la geometría y el ancho del índice no cuentan).
 const firmasVertices=new WeakMap()
 function firmaVertices(g,p){
  let porPrograma=firmasVertices.get(g)
  if(!porPrograma)firmasVertices.set(g,porPrograma=new Map())
  let f=porPrograma.get(p.id)
  if(f===undefined){
   const usados=p.getAttributes?.()||g.attributes
   f=Object.keys(usados).sort().map(k=>{const a=g.attributes[k],d=a?.isInterleavedBufferAttribute?a.data:a;return a?k+a.itemSize+((d.plegado?.Tipo??d.array?.constructor)?.name[0]||'')+((d.plegado?.Tipo??d.array)?.BYTES_PER_ELEMENT||'')+(a.normalized?'n':'')+(a.isInterleavedBufferAttribute?'@'+a.data.stride+'+'+a.offset:''):k+'-'}).join(',')+(g.morphAttributes.position?'|m':'')
   porPrograma.set(p.id,f)
  }
  return f
 }
 const firmaDestino=rt=>`${rt.texture?.type}/${rt.texture?.format}/${rt.samples||0}/${rt.depthTexture?.type??(rt.depthBuffer?'d':'-')}/${rt.stencilBuffer?'s':''}`
 function clave(p,rt,m,g,o){
  return p.id+'|'+(rt?firma(rt,firmaDestino):'lienzo')+'|'+m.blending+(m.transparent?'t':'')+(m.colorWrite===false?'c':'')+(m.premultipliedAlpha?'p':'')+m.side+'|'+
   (g?firmaVertices(g,p):'')+'|'+(o.isInstancedMesh?'I':'')+(o.isBatchedMesh?'B':'')+(o.isSkinnedMesh?'S':'')+(o.isMesh?'m':o.isLine?'l':o.isPoints?'p':'')
 }
 function pipelineListo(p){
  const rt=renderer.getRenderTarget(),o=objeto,g=geometria,m=material
  // Camino rápido: la misma malla con el mismo programa, destino, geometría
  // y material que en sus últimos dibujos (hasta cuatro pasadas).
  // Las copias de la sombra lejana cambian de geometría en cada tanda.
  // El id único de Three evita que retengan los arreglos de cuadras retiradas.
  const v=o.__pipelines,id=g?.id??g
  if(v)for(let i=0;i<v.length;i+=4)if(v[i]===p&&v[i+1]===rt&&v[i+2]===id&&v[i+3]===m)return true
  // El dibujo de prueba pasa, pero la combinación sólo queda lista cuando
  // su valla confirma que el proceso de la GPU ya creó el pipeline.
  if(calentando&&!anotarCalentando)return true
  const k=clave(p,rt,m,g,o)
  if(listos.has(k)||!estado.activa||calentando||!sombra&&!escena?.isScene){
   listos.add(k)
   const w=v||(o.__pipelines=[])
   if(w.length>=16)w.splice(0,4)
   w.push(p,rt,id,m)
   return true
  }
  let e=cola.get(k)
  if(!e)cola.set(k,e={inicio:performance.now(),cerca:Infinity,nombre:m.type+' · '+(o.name||o.parent?.name||o.type),o,escena,camara,rt,sombra,material:m,geometria:g})
  distancia(e)
  // Cerca de la cámara (el carro al que se sube, un arma, un peatón al
  // lado) se dibuja ya y se paga el pipeline: mejor un tirón que un hueco.
  if(e.cerca<CERCA||performance.now()-e.inicio>=plazo){
   if(e.valla)gl.deleteSync(e.valla)
   cola.delete(k);listos.add(k)
   if(e.cerca<CERCA)estado.cercanos=(estado.cercanos||0)+1;else estado.vencidos++
   return true
  }
  estado.saltosPipeline++
  programar()
  return false
 }
 function envolver(p){
  if(!p||p.__puerta||typeof p.getUniforms!=='function')return
  p.__puerta=true
  const leer=p.getUniforms
  let consultado=false
  const pasar=function(){
   if(dibujando&&!pipelineListo(this))throw AUN
   return leer.call(this)
  }
  p.getUniforms=function(){
   if(estado.activa&&dibujando&&!calentando){
    const ahora=performance.now()
    let e=pendientes.get(this)
    if(!e)pendientes.set(this,e={inicio:ahora,cerca:Infinity,sombra:false,leer,nombre:(material?.type||'')+' · '+(objeto?.name||objeto?.parent?.name||''),pasar:precalentar?pasar:leer})
    // Un programa que no termina nunca (contexto perdido, controlador
    // atascado) vuelve al camino normal de three: nada queda oculto.
    // También el primer enlace debe respetar la proximidad. Un programa
    // aplazado por una fachada puede necesitarlo luego una malla cercana.
    distancia(e)
    if(e.cerca<CERCA){
     estado.enlacesCercanos=(estado.enlacesCercanos||0)+1
     if(e.sombra)renderer.shadowMap.needsUpdate=true
    }else if(ahora-e.inicio<plazo){
     estado.saltos++
     if(sombra){estado.saltosSombra++;e.sombra=true}
     programar()
     throw AUN
    }else estado.vencidos++
    pendientes.delete(this);anotar(estado.esperas,e)
   }
   consultado=true
   const r=consultar(this,leer)
   p.enUso=true
   p.getUniforms=precalentar?pasar:leer
   pendientes.delete(this)
   if(precalentar&&dibujando&&!pipelineListo(this))throw AUN
   return r
  }
 }
 // Dibujo real de la malla en su propio destino, recortado a un píxel. Sólo
 // la malla y las luces quedan en la capa de prueba; la pose, los estados y
 // el contenido de los destinos del juego no cambian.
 function calentar({o,escena:sala,camara:cam,rt,sombras=false}){
  const os=Array.isArray(o)?o:[o]
  if(!os.every(x=>x.parent)||!sala||!cam)return
  const luces=sala.children.filter(x=>x.isLight)
  const capas=[...os,cam,...luces].map(x=>x.layers.mask)
  const previo=renderer.getRenderTarget(),cara=renderer.getActiveCubeFace(),nivel=renderer.getActiveMipmapLevel()
  const mapas=renderer.shadowMap,pendiente=mapas.needsUpdate,auto=mapas.autoUpdate,limpiar=renderer.autoClear
  const mundo=sala.matrixWorldAutoUpdate,fondo=sala.background,recorte=rt?[rt.scissor.clone(),rt.scissorTest]:null
  calentando=true
  try{
   for(const x of os)x.layers.enable(CAPA);for(const l of luces)l.layers.enable(CAPA);cam.layers.set(CAPA)
   // En la carga también se repinta el mapa del sol con las mallas del lote
   // visibles: así se crean sus pipelines de profundidad.
   mapas.needsUpdate=sombras;mapas.autoUpdate=false;renderer.autoClear=false;sala.matrixWorldAutoUpdate=false;sala.background=null
   if(rt){rt.scissor.set(0,0,1,1);rt.scissorTest=true}
   renderer.setRenderTarget(rt)
   renderer.render(sala,cam)
  }catch(e){console.warn('No se pudo preparar el pipeline de una malla.',e)}
  finally{
   calentando=false
   ;[...os,cam,...luces].forEach((x,i)=>{x.layers.mask=capas[i]})
   if(rt){rt.scissor.copy(recorte[0]);rt.scissorTest=recorte[1]}
   mapas.needsUpdate=pendiente;mapas.autoUpdate=auto;renderer.autoClear=limpiar;sala.matrixWorldAutoUpdate=mundo;sala.background=fondo
   renderer.setRenderTarget(previo,cara,nivel)
  }
 }
 // El pase de sombras de three dibuja con escena nula y un material de
 // profundidad propio. Repetir ese mismo dibujo dentro de una escena vacía
 // (onAfterRender aún tiene el estado de luces de three) en el mapa del sol,
 // recortado a un píxel: Metal crea el pipeline de profundidad.
 let vacia=null
 function calentarSombra({o,camara:cam,rt,material:m,geometria:g}){
  if(!o.parent||!rt||!cam)return
  if(!vacia){
   const Escena=principal?.sala?.constructor
   if(!Escena)return
   vacia=new Escena()
  }
  const previo=renderer.getRenderTarget(),cara=renderer.getActiveCubeFace(),nivel=renderer.getActiveMipmapLevel()
  const mapas=renderer.shadowMap,pendiente=mapas.needsUpdate,limpiar=renderer.autoClear,recorte=[rt.scissor.clone(),rt.scissorTest]
  calentando=true
  vacia.onAfterRender=()=>{directo.call(renderer,cam,null,g,m,o,null)}
  try{
   mapas.needsUpdate=false;renderer.autoClear=false
   rt.scissor.set(0,0,1,1);rt.scissorTest=true
   renderer.setRenderTarget(rt)
   renderer.render(vacia,cam)
  }catch(e){console.warn('No se pudo preparar el pipeline de una sombra.',e)}
  finally{
   calentando=false;vacia.onAfterRender=()=>{}
   rt.scissor.copy(recorte[0]);rt.scissorTest=recorte[1]
   mapas.needsUpdate=pendiente;renderer.autoClear=limpiar
   renderer.setRenderTarget(previo,cara,nivel)
  }
 }
 function programar(){
  if(cita)return
  cita=true
  if(typeof requestIdleCallback==='function')requestIdleCallback(revisar,{timeout:32})
  else setTimeout(revisar,0)
 }
 // Fuera del cuadro: preguntar al controlador, consultar los ya enlazados y
 // preparar a lo sumo un pipeline por vuelta, siempre con la GPU al día.
 function revisar(plazoLibre){
  cita=false
  const hasta=performance.now()+(plazoLibre&&!plazoLibre.didTimeout?Math.max(1,plazoLibre.timeRemaining()):2)
  let sombraLista=false
  try{
   const libre=turno.libre()
   let usado=false
   for(const [p,e] of pendientes){
    if(!p.program){pendientes.delete(p);continue}
    if(p.getUniforms!==e.leer&&p.getUniforms!==e.pasar){
     if(!libre||!p.isReady())continue
     usado=true
     consultar(p,e.leer)
     p.enUso=true
     p.getUniforms=e.pasar
    }
    pendientes.delete(p);anotar(estado.esperas,e)
    // El mapa de sombras del sol sólo se repinta al moverse o al pedirlo.
    if(e.sombra)sombraLista=true
    if(performance.now()>=hasta)break
   }
   for(const [k,e] of cola){
    if(e.valla){
     if(gl.getSyncParameter(e.valla,gl.SYNC_STATUS)!==gl.SIGNALED&&performance.now()-e.inicio<plazo)continue
     gl.deleteSync(e.valla);cola.delete(k);listos.add(k);estado.pipelines++;anotar(estado.esperasPipeline,e)
     // La malla faltó en el mapa del sol mientras esperaba: repintarlo.
     if(e.sombra){sombraLista=true;estado.pipelinesSombra=(estado.pipelinesSombra||0)+1}
     continue
    }
    if(!e.o.parent){cola.delete(k);continue}
    if(!libre||usado||performance.now()>=hasta)continue
    usado=true
    if(e.sombra)calentarSombra(e);else calentar(e)
    e.valla=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush()
   }
   if(libre&&usado)turno.marcar()
  }finally{
   if(sombraLista)renderer.shadowMap.needsUpdate=true
   if(pendientes.size||cola.size)programar()
  }
 }
 renderer.renderBufferDirect=function(cam,sala,geo,mat,o){
  if(!estado.activa&&!precalentar)return directo.apply(this,arguments)
  if(renderer.info.programs!==lista)vigilar()
  // Mantener el contexto incluso con dibujos anidados, sin crear un
  // arreglo temporal por cada malla de cada cámara.
  const o0=objeto,s0=sombra,e0=escena,c0=camara,g0=geometria,m0=material
  dibujando++;objeto=o;sombra=sala===null;escena=sala;camara=cam;geometria=geo;material=mat
  if(cam===camera&&sala?.isScene&&!calentando)principal||(principal={sala,rt:renderer.getRenderTarget()})
  try{return directo.apply(this,arguments)}
  catch(e){if(e!==AUN)throw e}
  finally{dibujando--;objeto=o0;sombra=s0;escena=e0;camara=c0;geometria=g0;material=m0}
 }
 vigilar()
 // Tras restaurar el contexto se repintan capturas de una sola vez (cielo):
 // dejar que three compile en el cuadro como antes durante un momento.
 renderer.domElement?.addEventListener?.('webglcontextrestored',()=>{
  const estaba=estado.activa
  estado.activa=false;pendientes.clear();cola.clear();listos.clear()
  setTimeout(()=>{estado.activa=estaba;vigilar()},3000)
 })
 // Durante la pantalla de carga: dibujar en el destino de la vista, recortado
 // a un píxel, una malla por cada combinación de material, formato de
 // vértices y tipo de objeto que ya existe en la escena (también las ocultas
 // por distancia o por nivel de detalle), para que Metal cree sus pipelines
 // antes de jugar. En lotes, con tope de tiempo; con la GPU fría cada
 // pipeline cuesta de 20 a 100 ms y la carga ya está esperando.
 estado.precalentarEscena=async(sala,ms=1500)=>{
  const destino=principal?.sala===sala?principal.rt:null
  if(!precalentar||!destino||!gl?.fenceSync)return 0
  const vistos=new Set(),lista=[]
  sala.traverse(o=>{
   if(!(o.isMesh||o.isLine)||!o.material||Array.isArray(o.material)||!o.geometry?.attributes?.position)return
   if(o.isInstancedMesh&&!o.count||o.layers.mask===0)return
   const m=o.material,g=o.geometry
   const k=m.uuid+'|'+Object.keys(g.attributes).sort().join()+(o.isInstancedMesh?'I':'')+(o.isSkinnedMesh?'S':'')+(o.isBatchedMesh?'B':'')
   if(vistos.has(k))return
   vistos.add(k);lista.push(o)
  })
  const hasta=performance.now()+ms
  let hechos=0
  for(let i=0;i<lista.length&&performance.now()<hasta;i+=24){
   const lote=lista.slice(i,i+24)
   // Visibles y sin recorte por el encuadre sólo durante este dibujo.
   const estados=[]
   for(const o of lote){
    estados.push([o,o.frustumCulled]);o.frustumCulled=false
    for(let x=o;x;x=x.parent)if(!x.visible){estados.push([x,'v']);x.visible=true}
   }
   anotarCalentando=true
   try{calentar({o:lote,escena:sala,camara:camera,rt:destino,sombras:true})}
   finally{
    anotarCalentando=false
    for(const [x,v] of estados.reverse())if(v==='v')x.visible=false;else x.frustumCulled=v
   }
   hechos+=lote.length
   // Esperar a la GPU entre lotes: los pipelines se crean al ejecutar el
   // lote y el tope de tiempo debe contar ese trabajo, no sólo el envío.
   const valla=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
   gl.flush()
   while(gl.getSyncParameter(valla,gl.SYNC_STATUS)!==gl.SIGNALED&&performance.now()<hasta+2000)await new Promise(r=>setTimeout(r,4))
   gl.deleteSync(valla)
  }
  // El mapa del sol vio mallas ocultas durante el ensayo: rehacerlo.
  renderer.shadowMap.needsUpdate=true
  estado.precalentadosCarga=hechos
  return hechos
 }
 renderer.puertaProgramas=estado
 estado.pendientes=()=>pendientes.size+cola.size
 return estado
}
