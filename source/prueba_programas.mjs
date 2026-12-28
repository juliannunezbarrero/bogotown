// node source/prueba_programas.mjs
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {prepararProgramas,puertaProgramas,turnoGPU} from '../dist/prepararProgramas.js'

const sala=new T.Scene(),cam=new T.PerspectiveCamera()
const espera=[],ocioso=[],preparados=[],props=new WeakMap()
const previo=new T.WebGLCubeRenderTarget(4)
let destino=previo,cara=3,nivel=2
const renderer={
 properties:props,extensions:{has:n=>n==='KHR_parallel_shader_compile'},
 getRenderTarget:()=>destino,getActiveCubeFace:()=>cara,getActiveMipmapLevel:()=>nivel,
 setRenderTarget:(d,c=0,n=0)=>{destino=d;cara=c;nivel=n},
 compile:(o,c,s)=>{
  assert.equal(c,cam);assert.equal(s,sala)
  assert.ok(destino.isWebGLRenderTarget&&!destino.isWebGLCubeRenderTarget)
  assert.equal(destino.width,1);assert.equal(destino.height,1)
  preparados.push(o.material);props.set(o.material,{currentProgram:{}})
 }
}
function material(vidrio=false){
 const m=new T.MeshPhongMaterial()
 m.onBeforeCompile=()=>{}
 m.userData.espejo=vidrio
 return m
}
const geo=new T.PlaneGeometry(1,1)
function lote(...materiales){
 const g=new T.Group();g.userData.calleFija=true
 for(const m of materiales)g.add(new T.Mesh(geo,m))
 return g
}
const comun=material(),espejo=material(true),usado=material(),otrom=material()
props.set(usado,{currentProgram:{}})
sala.add(lote(comun,espejo,espejo,usado,new T.MeshPhongMaterial()))
const raf=globalThis.requestAnimationFrame,idle=globalThis.requestIdleCallback
try{
 globalThis.requestAnimationFrame=cb=>espera.push(cb)
 globalThis.requestIdleCallback=cb=>ocioso.push(cb)
 // Sin KHR se puede enviar el programa y su mapa antes de publicar
 // una calle, pero no consultar el estado del enlace en el hilo de dibujo.
 const veces=[],prueba=material(),mapa=new T.Texture({width:4,height:4})
 mapa.needsUpdate=true;prueba.map=mapa
 const sectorNuevo=lote(prueba)
 const sinKHR=prepararProgramas(T,sala,cam,{...renderer,extensions:{has:()=>false},
  compile(o){
   veces.push(o.material)
   props.set(o.material,{programs:new Map([['nuevo',{program:{},isReady(){veces.push('consulta')},getUniforms(){veces.push('espera')}}]])})
  },initTexture:t=>veces.push(t)})
 assert.equal(sinKHR.paralelo,false)
 assert.equal(espera.length,0)
 sinKHR(sectorNuevo);sinKHR(sectorNuevo)
 assert.equal(veces.length,0)
 espera.shift()();ocioso.shift()()
 sinKHR.adelantar()
 assert.deepEqual(veces,[prueba,mapa])
 assert.equal(sinKHR.pendientes(),0)
 assert.equal(destino,previo);assert.equal(cara,3);assert.equal(nivel,2)
 while(espera.length){espera.shift()();ocioso.shift()()}
 assert.equal(espera.length,0)
 // Un material sencillo con reflejo del cielo es otro programa; sin él, el de todos.
 const cielo=new T.MeshPhongMaterial({envMap:new T.CubeTexture()})
 veces.length=0;sinKHR(lote(new T.MeshPhongMaterial(),cielo))
 while(espera.length){espera.shift()();ocioso.shift()()}
 assert.deepEqual(veces,[cielo])
 const preparar=prepararProgramas(T,sala,cam,renderer)
 assert.equal(espera.length,1);assert.equal(preparados.length,0)
 espera.shift()();assert.equal(preparados.length,0)
 ocioso.shift()()
 assert.deepEqual(preparados,[espejo]);assert.equal(destino,previo)
 assert.equal(cara,3);assert.equal(nivel,2)
 const vencido=material(true),sector=lote(comun,otrom,vencido)
 preparar(sector);sala.add(sector);vencido.dispose()
 delete globalThis.requestIdleCallback
 espera.shift()()
 assert.equal(preparados.length,2)
 assert.equal(preparados[1],otrom)
 props.set(comun,{currentProgram:{}}) // La cámara llegó antes que la cola.
 espera.shift()()
 assert.equal(espera.length,0);assert.equal(preparados.length,2)
 const tarde=material(true)
 sala.add(lote(tarde,espejo,comun))
 espera.shift()()
 assert.deepEqual(preparados,[espejo,otrom,tarde]);assert.equal(destino,previo)
 console.log('Programas · destino lineal, un material personalizado por turno, prioridades, cancelación y restauración verificadas.')
}finally{
 if(raf)globalThis.requestAnimationFrame=raf;else delete globalThis.requestAnimationFrame
 if(idle)globalThis.requestIdleCallback=idle;else delete globalThis.requestIdleCallback
}

// Los lotes de tráfico y las sombras individuales usan la misma textura
// pero requieren dos variantes del programa. La primera consulta del
// controlador puede indicar que el enlace sigue pendiente.
{
 const tareas=[],libres=[],cargas=[],variantes=[],consultas=[],escena=new T.Scene()
 const cola=()=>{tareas.shift()();libres.shift()({timeRemaining:()=>4})}
 const textura=()=>{
  const t=new T.Texture({width:16,height:16})
  t.needsUpdate=true
  return t
 }
 const mascara=textura(),rotulo=textura(),tela=textura(),descartada=textura(),vista=textura()
 const compartido=new T.MeshBasicMaterial({map:rotulo,transparent:true})
 const vestido=new T.MeshStandardMaterial({map:vista})
 vestido.userData.tejidos=[tela,tela,descartada,previo.texture]
 const llamadas=new WeakMap()
 const sim={
  ...renderer,
  initTexture(t){cargas.push(t);props.set(t,{__version:t.version})},
  compile(o){
   variantes.push([o.material,!!o.isInstancedMesh])
   assert.equal(destino.width,1)
   const programa={
    program:{},
    isReady(){
     llamadas.set(this,(llamadas.get(this)||0)+1)
     return llamadas.get(this)>1
    },
    getUniforms(){
     assert.ok(llamadas.get(this)>=2)
     consultas.push(this)
    }
   }
   props.set(o.material,{uniforms:{recorteMascara0:{value:mascara}},instancing:!!o.isInstancedMesh,currentProgram:programa,programs:new Map([[0,programa]])})
  }
 }
 const auto=new T.Group()
 auto.userData.auto=true
 auto.add(new T.Mesh(geo,compartido))
 const peaton=new T.Group()
 peaton.userData.peaton=true
 peaton.add(new T.Group().add(new T.SkinnedMesh(geo,vestido)))
 escena.add(auto,peaton,new T.InstancedMesh(geo,compartido,2))
 try{
  globalThis.requestAnimationFrame=f=>tareas.push(f)
  globalThis.requestIdleCallback=f=>libres.push(f)
  const colaCalle=prepararProgramas(T,escena,cam,sim)
  descartada.dispose()
  props.set(vista,{__version:vista.version})
  for(let i=0;tareas.length&&i<40;i++){
   const antes=cargas.length,antesProgramas=variantes.length
   cola()
   assert.ok(cargas.length-antes<=1&&variantes.length-antesProgramas<=1)
   assert.equal(destino,previo)
  }
  assert.equal(tareas.length,0)
  assert.deepEqual(cargas,[rotulo,tela,mascara])
  const adicional=textura(),noUsada=textura()
  const oculto=new T.Mesh(geo,new T.MeshPhongMaterial({map:adicional,emissiveMap:adicional,normalMap:noUsada}))
  oculto.visible=false
  colaCalle.aviso(adicional)
  colaCalle.aviso(adicional)
  colaCalle.aviso(noUsada)
  assert.equal(colaCalle.pendientes(),2)
  assert.deepEqual(cargas,[rotulo,tela,mascara])
  colaCalle.mapas([oculto,oculto,...auto.children])
  noUsada.dispose()
  assert.equal(colaCalle.pendientes(),1)
  cola()
  oculto.material.normalMap=null
  colaCalle.mapas([oculto])
  assert.equal(colaCalle.pendientes(),0)
  assert.deepEqual(cargas,[rotulo,tela,mascara,adicional])
  assert.equal(consultas.length,3)
  assert.deepEqual(variantes.filter(([m])=>m===compartido).map(([,inst])=>inst).sort(),[false,true])
  assert.equal(variantes.filter(([m])=>m===vestido).length,1)
  console.log('Giros · carga única, descarte de imágenes, peatones, instancias y enlace diferido verificados.')
 }finally{
  globalThis.requestAnimationFrame=raf;globalThis.requestIdleCallback=idle
 }
}

// Mantener diagnósticos ante un fallo del enlace. Los dos materiales simples
// se compilan juntos, sin modificar el árbol de objetos.
{
 const tareas=[],escena=new T.Scene()
 const debug={checkShaderErrors:true},historial=[]
 const gl={LINK_STATUS:1,getProgramParameter(p,k){assert.equal(k,1);return p.exito}}
 const marcador=new T.MeshBasicMaterial({fog:false})
 const respaldo=new T.MeshPhongMaterial({side:T.BackSide})
 const programa=exito=>({
  program:{exito},isReady:()=>true,
  getUniforms(){historial.push(debug.checkShaderErrors)}
 })
 const sim={
  ...renderer,debug,getContext:()=>gl,
  compile(grupo){
   assert.equal(grupo.children.length,2)
   for(const o of grupo.children){
    assert.equal(o.parent,o.material===marcador?escena.children[0]:escena)
    const p=programa(o.material===marcador)
    props.set(o.material,{currentProgram:p,programs:new Map([[0,p]])})
   }
  }
 }
 try{
  globalThis.requestAnimationFrame=f=>tareas.push(f)
  delete globalThis.requestIdleCallback
  escena.add(new T.Group().add(new T.Mesh(geo,marcador)),new T.Mesh(geo,respaldo))
  prepararProgramas(T,escena,cam,sim)
  for(let i=0;tareas.length&&i<8;i++){
   tareas.shift()()
   assert.equal(debug.checkShaderErrors,true)
  }
  assert.deepEqual(historial,[true,false])
  assert.equal(tareas.length,0)
 }finally{
  globalThis.requestAnimationFrame=raf;globalThis.requestIdleCallback=idle
 }
}

// Si el controlador falla, el camino normal de dibujo sigue disponible.
{
 const escena=new T.Scene(),tareas=[],debug={checkShaderErrors:true},avisos=[]
 const m=material(true),warn=console.warn
 const p={program:{},isReady:()=>true,getUniforms(){
  assert.equal(debug.checkShaderErrors,false)
  throw Error('fallo simulado')
 }}
 const sim={
  ...renderer,debug,getContext:()=>({getProgramParameter:()=>true}),
  compile(){props.set(m,{currentProgram:p,programs:new Map([[0,p]])})}
 }
 try{
  console.warn=(...args)=>avisos.push(args)
  globalThis.requestAnimationFrame=f=>tareas.push(f)
  delete globalThis.requestIdleCallback
  escena.add(lote(m))
  prepararProgramas(T,escena,cam,sim)
  for(let i=0;tareas.length&&i<8;i++)tareas.shift()()
  assert.equal(avisos.length,1)
  assert.equal(avisos[0][1].message,'fallo simulado')
  assert.equal(debug.checkShaderErrors,true)
  assert.equal(destino,previo)
  escena.add(lote(material()))
  assert.equal(tareas.length,0)
 }finally{
  console.warn=warn;globalThis.requestAnimationFrame=raf;globalThis.requestIdleCallback=idle
 }
}

// En ausencia de KHR, anticipar antes de jugar sin mover hijos de la escena.
{
 const {anticiparInicio}=await import('../dist/prepararProgramas.js')
 const grupo=new T.Group(),m=new T.MeshPhongMaterial()
 const a=new T.Mesh(geo,m),b=new T.Mesh(geo,m)
 grupo.add(a,b);grupo.visible=false
 let consultas=0
 const prog={getUniforms(){consultas++}}
 const sim={...renderer,compile(lote){
  assert.deepEqual(lote.children,[a])
  assert.equal(a.parent,grupo)
  props.set(m,{programs:new Map([['a',prog],['b',prog]])})
 }}
 anticiparInicio(T,sala,cam,sim,[grupo])
 assert.equal(consultas,1)
 assert.equal(a.parent,grupo);assert.equal(destino,previo)
 assert.throws(()=>anticiparInicio(T,sala,cam,{...sim,compile(){throw Error('simulada')}},[grupo]),/simulada/)
 assert.equal(destino,previo)
}

// Simular el enlace, incluido el conductor que aparece al cambiar de vehículo.
// Aplazar la consulta hasta el final de la carga y respetar el destino anterior.
{
 const {anticiparVariantes}=await import('../dist/prepararProgramas.js')
 const objetos=[],consultas=[],programas=new Map()
 const sim={...renderer,compile(lote){
  for(const o of lote.children){
   objetos.push(o)
   const programa={program:{},isReady:()=>true,getUniforms(){consultas.push(this)}}
   programas.set(o,programa)
   props.set(o.material,{programs:new Map([[0,programa]])})
  }
 }}
 const variante=new T.MeshPhongMaterial()
 // El vidrio de las estaciones lleva la opacidad en el color; la multitud por instancias, su propia silueta.
 const estacion=new T.MeshPhongMaterial({vertexColors:true}),multitud=new T.InstancedMesh(geo,new T.MeshStandardMaterial(),1)
 estacion.userData.opacidadEnColor=true;multitud.userData.silueta=new T.MeshDepthMaterial()
 const completar=anticiparVariantes(T,sala,cam,sim,new T.MeshPhongMaterial(),[variante,estacion],[],false,undefined,[multitud])
 assert.equal(objetos.find(o=>o.material===estacion).geometry.attributes.color.itemSize,4)
 assert.ok(objetos.includes(multitud))
 assert.ok(objetos.some(o=>o.isInstancedMesh&&o.material===multitud.userData.silueta))
 assert.ok(objetos.some(o=>o.material===variante))
 assert.ok(objetos.some(({material:m})=>m.isMeshStandardMaterial&&m.vertexColors&&!m.map))
 assert.ok(objetos.some(({material:m})=>m.isMeshPhongMaterial&&m.vertexColors&&m.map&&!m.alphaTest&&m.side===T.FrontSide))
 assert.ok(objetos.some(({material:m})=>m.isMeshLambertMaterial&&m.map&&m.side===T.DoubleSide))
 for(const piel of [true,false])assert.ok(objetos.some(({isSkinnedMesh,material:m})=>
  !!isSkinnedMesh===piel&&m.isMeshDepthMaterial&&m.side===T.DoubleSide&&
  m.depthPacking===T.BasicDepthPacking&&!m.colorWrite))
 // El número de gestos entra en la clave: con los dos del protagonista es otro programa.
 for(const gestos of [0,2])assert.ok(objetos.some(({isSkinnedMesh,geometry:g,material:m})=>
  isSkinnedMesh&&(g.morphAttributes.position?.length||0)===gestos&&m.isMeshDepthMaterial&&
  m.side===T.DoubleSide&&m.depthPacking===T.BasicDepthPacking&&!m.colorWrite),'silueta con esqueleto y '+gestos+' gestos')
 assert.ok(objetos.some(o=>!o.isSkinnedMesh&&o.material.isMeshStandardMaterial&&o.material.map&&o.material.vertexColors))
 assert.ok(objetos.some(o=>o.isInstancedMesh&&o.instanceColor&&o.material.isMeshLambertMaterial))
 assert.ok(objetos.some(o=>!o.isSkinnedMesh&&o.material.isMeshStandardMaterial&&!o.material.map))
 assert.ok(objetos.some(({material:m})=>m.isMeshPhongMaterial&&m.alphaTest===.45&&m.map&&m.vertexColors))
 assert.ok(objetos.some(o=>o.isLineSegments&&o.material.vertexColors))
 assert.ok(objetos.some(({material:m})=>m.isMeshPhongMaterial&&m.map&&m.vertexColors&&m.side===T.DoubleSide))
 for(const corte of [0,.5])assert.ok(objetos.some(({material:m})=>
  m.isMeshLambertMaterial&&m.map&&m.emissiveMap&&m.alphaTest===corte))
 assert.equal(consultas.length,0)
 assert.equal(destino,previo);assert.equal(cara,3);assert.equal(nivel,2)
 completar()
 assert.deepEqual(new Set(consultas),new Set(programas.values()))
}

// Sin enlace en paralelo los programas anticipados se piden de a uno, dos por delante de la GPU como mucho, y son los mismos.
{
 const {anticiparVariantes,filaGPU}=await import('../dist/prepararProgramas.js')
 const vallas=[],hechos=[],pedidos=[],gl={SYNC_STATUS:1,SIGNALED:2,SYNC_GPU_COMMANDS_COMPLETE:3,fenceSync:()=>{const v={};vallas.push(v);return v},getSyncParameter:v=>hechos.includes(v)?2:0,deleteSync(){},flush(){},isContextLost:()=>false}
 const armar=goteo=>{
  const vistos=[],consultas=[]
  const sim={...renderer,extensions:{has:()=>false},getContext:()=>gl,compile(lote){
   for(const o of lote.children){vistos.push(o.type+o.material.type+!!o.isInstancedMesh+o.material.side+!!o.material.map+o.material.vertexColors);props.set(o.material,{programs:new Map([[0,{program:{},isReady:()=>true,getUniforms(){consultas.push(this)}}]])})}
   pedidos.push(lote.children.length)
  }}
  return [vistos,consultas,anticiparVariantes(T,sala,cam,sim,new T.MeshPhongMaterial(),[new T.MeshPhongMaterial()],[],false,undefined,[],goteo),sim]
 }
 const [todos,,]=armar(false);pedidos.length=0
 const [uno,consultas,terminar,sim]=armar(true)
 assert.equal(pedidos.length,0,'Nada se pide hasta el primer turno')
 for(let i=0;i<5;i++)terminar.paso()
 assert.deepEqual(pedidos,[1,1],'Con dos por delante se espera a la GPU')
 hechos.push(vallas[0]);terminar.paso();terminar.paso()
 assert.deepEqual(pedidos,[1,1,1]);assert.equal(filaGPU(sim).cabe(),false)
 assert.equal(consultas.length,0,'Pedir no consulta')
 terminar()
 assert.deepEqual([...uno].sort(),[...todos].sort(),'Al terminar están todos')
 assert.equal(consultas.length,todos.length)
 terminar.paso();assert.equal(uno.length,todos.length)
}

// La puerta aplaza el dibujo de un programa sin consultar, no hace llamadas
// síncronas dentro del dibujo, consulta fuera del cuadro, nunca oculta nada
// para siempre, pide repintar la sombra y no actúa durante la carga.
{
 const programas=[],dibujados=[],debug={checkShaderErrors:true},diagnostico=[]
 let listo=false,reloj=0,preguntas=0
 const gl={LINK_STATUS:35714,getProgramParameter:(q,k)=>k===35714&&q==='bien'}
 const programa={name:'Fachada',program:'bien',isReady(){preguntas++;return listo},
  getUniforms(){if(!listo)throw Error('bloqueó');diagnostico.push(debug.checkShaderErrors);return {}}}
 const sim={extensions:{has:n=>n==='KHR_parallel_shader_compile'},info:{programs:programas},shadowMap:{needsUpdate:false},
  debug,getContext:()=>gl,domElement:{addEventListener(){}},
  renderBufferDirect(c,escena,g,m,o){
   if(!programas.includes(programa))programas.push(programa)
   programa.getUniforms()
   dibujados.push(o)
  }}
 const ahora=performance.now,turno=()=>new Promise(r=>setTimeout(r,5))
 performance.now=()=>reloj
 try{
  const cam=new T.PerspectiveCamera(),malla=new T.Mesh()
  malla.position.set(30,0,40);malla.updateMatrixWorld()
  // Durante la carga three compila en el cuadro como siempre.
  const carga={name:'Carga',getUniforms(){return {}},isReady:()=>false},enCarga=[]
  const sim0={...sim,info:{programs:enCarga},renderBufferDirect(c,e,g,m,o){if(!enCarga.length)enCarga.push(carga);carga.getUniforms();dibujados.push(o)}}
  puertaProgramas(sim0,cam)
  sim0.renderBufferDirect(cam,{},null,null,malla)
  assert.equal(dibujados.length,1);dibujados.length=0
  const puerta=puertaProgramas(sim,cam,4000)
  puerta.activa=true
  sim.renderBufferDirect(cam,{},null,null,malla)
  sim.renderBufferDirect(cam,null,null,null,malla)
  assert.equal(dibujados.length,0);assert.equal(puerta.saltos,2);assert.equal(puerta.saltosSombra,1)
  assert.equal(preguntas,0,'ninguna consulta síncrona dentro del dibujo')
  // Fuera del cuadro: aún sin enlazar, nada cambia.
  await turno()
  assert.ok(preguntas>0);assert.equal(sim.shadowMap.needsUpdate,false);assert.equal(puerta.pendientes(),1)
  reloj=120;listo=true
  await turno()
  assert.equal(puerta.pendientes(),0);assert.equal(sim.shadowMap.needsUpdate,true)
  assert.deepEqual(diagnostico,[false]);assert.equal(debug.checkShaderErrors,true)
  assert.deepEqual(puerta.esperas.map(({ms,dist})=>({ms,dist})),[{ms:120,dist:50}])
  sim.renderBufferDirect(cam,{},null,null,malla)
  assert.deepEqual(dibujados,[malla])
  // Los errores ajenos a la puerta siguen saliendo.
  const otro={...sim,info:{programs:[]},renderBufferDirect(){throw Error('ajeno')}}
  puertaProgramas(otro,cam).activa=true
  assert.throws(()=>otro.renderBufferDirect(cam,{},null,null,malla),/ajeno/)
  // Un programa que nunca termina vuelve al camino normal tras el plazo.
  const lento={name:'Lento',program:'x',getUniforms(){return {}},isReady:()=>false},lista=[]
  const sim2={...sim,info:{programs:lista},renderBufferDirect(c,e,g,m,o){if(!lista.length)lista.push(lento);lento.getUniforms();dibujados.push(o)}}
  const p3=puertaProgramas(sim2,cam,4000);p3.activa=true
  reloj=1000;sim2.renderBufferDirect(cam,{},null,null,malla)
  reloj=5001;sim2.renderBufferDirect(cam,{},null,null,malla)
  assert.equal(p3.saltos,1);assert.equal(p3.vencidos,1);assert.equal(dibujados.length,2);assert.equal(p3.pendientes(),0)
  // Un programa liberado mientras espera sale de la cola.
  const suelto={name:'Suelto',program:'y',getUniforms(){return {}},isReady:()=>false},l5=[]
  const sim5={...sim,info:{programs:l5},renderBufferDirect(){if(!l5.length)l5.push(suelto);suelto.getUniforms()}}
  const p5=puertaProgramas(sim5,cam);p5.activa=true
  sim5.renderBufferDirect(cam,{},null,null,malla)
  suelto.program=undefined
  await turno()
  assert.equal(p5.pendientes(),0)
  // Ni un primer enlace ni una espera iniciada lejos ocultan una malla cercana.
  for(const aplazar of [false,true]){
   const prog={program:'bien',isReady:()=>false,getUniforms(){return {}}}
   const visibles=[],visor={...sim,info:{programs:[prog]},shadowMap:{needsUpdate:false},
    renderBufferDirect(c,e,g,m,o){prog.getUniforms();visibles.push(o)}}
   const filtro=puertaProgramas(visor,cam);filtro.activa=true
   if(aplazar){
    visor.renderBufferDirect(cam,{},null,null,malla)
    visor.renderBufferDirect(cam,null,null,null,malla)
    assert.equal(filtro.pendientes(),1)
   }
   const cerca=new T.Mesh(new T.BoxGeometry(2,2,2))
   cerca.position.z=-5;cerca.updateMatrixWorld()
   visor.renderBufferDirect(cam,{},cerca.geometry,cerca.material,cerca)
   assert.deepEqual(visibles,[cerca])
   assert.equal(filtro.pendientes(),0)
   assert.equal(filtro.enlacesCercanos,1)
   assert.equal(visor.shadowMap.needsUpdate,aplazar)
  }
  // Sin compilación paralela no hay puerta.
  assert.equal(puertaProgramas({...sim,extensions:{has:()=>false}},cam),null)
 }finally{performance.now=ahora}
 console.log('Puerta · aplazamiento sin consultas en el cuadro, consulta fuera, sombra, plazo, liberación, errores ajenos y carga verificados.')
}

// Las consultas al proceso de la GPU esperan a que pase la valla anterior.
{
 let estado=0,borradas=0,vallas=0
 const gl={SYNC_STATUS:1,SIGNALED:2,SYNC_GPU_COMMANDS_COMPLETE:3,fenceSync(){vallas++;return {}},getSyncParameter:()=>estado,deleteSync(){borradas++},flush(){},isContextLost:()=>false}
 const r={getContext:()=>gl,domElement:new T.EventDispatcher()}
 const t=turnoGPU(r)
 assert.equal(turnoGPU(r),t)
 assert.ok(t.libre())
 t.marcar();t.marcar()
 assert.equal(vallas,1)
 assert.equal(t.libre(),false)
 estado=2
 assert.ok(t.libre());assert.equal(borradas,1)
 estado=0;t.marcar()
 r.domElement.dispatchEvent({type:'webglcontextrestored'})
 assert.ok(t.libre());assert.equal(borradas,1)
 assert.ok(turnoGPU({getContext:()=>({})}).libre())
 console.log('Turno de GPU · valla única, espera sin bloquear y liberación verificadas.')
}

// Con precalentar, una combinación nueva de programa y formato de vértices
// espera a un dibujo de prueba recortado a un píxel y a que pase su valla.
{
 let senal=0
 const gl={SYNC_STATUS:1,SIGNALED:2,SYNC_GPU_COMMANDS_COMPLETE:3,LINK_STATUS:4,fenceSync:()=>({}),getSyncParameter:()=>senal,deleteSync(){},flush(){},isContextLost:()=>false,getProgramParameter:()=>true}
 const programa={id:7,name:'Fachada',program:'p',isReady:()=>true,getUniforms(){return {}}},programas=[]
 const sala=new T.Scene(),cam=new T.PerspectiveCamera(),luz=new T.DirectionalLight(),dibujados=[],pruebas=[]
 sala.add(luz)
 const destino=new T.WebGLRenderTarget(8,8)
 let actual=null
 const sim={extensions:{has:n=>n==='KHR_parallel_shader_compile'},info:{programs:programas},shadowMap:{needsUpdate:false,autoUpdate:false},
  debug:{checkShaderErrors:true},getContext:()=>gl,domElement:{addEventListener(){}},autoClear:true,
  getRenderTarget:()=>actual,setRenderTarget(rt){actual=rt},getActiveCubeFace:()=>0,getActiveMipmapLevel:()=>0,
  renderBufferDirect(c,e,g,m,o){if(!programas.length)programas.push(programa);programa.getUniforms();dibujados.push(o)},
  render(s,c){
   pruebas.push({recorte:actual?.scissorTest&&actual.scissor.z===1,capas:c.layers.mask})
   s.traverse(o=>{if(o.isMesh&&o.layers.test(c.layers))sim.renderBufferDirect(c,s,o.geometry,o.material,o)})
   s.onAfterRender?.(sim,s,c)
  }}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([0,0,0],3))
 const otra=new T.BufferGeometry();otra.setAttribute('position',new T.Float32BufferAttribute([0,0,0],3));otra.setAttribute('color',new T.Float32BufferAttribute([0,0,0],3))
 const vieja=new T.Mesh(geo,new T.MeshPhongMaterial()),nueva=new T.Mesh(otra,vieja.material)
 nueva.position.z=-100;sala.add(vieja,nueva);sala.updateMatrixWorld()
 const puerta=puertaProgramas(sim,cam,4000,true)
 const turno=()=>new Promise(r=>setTimeout(r,5))
 // Durante la carga se dibuja todo y se recuerda lo ya visto.
 actual=destino;sim.renderBufferDirect(cam,sala,geo,vieja.material,vieja)
 puerta.activa=true;dibujados.length=0
 sim.renderBufferDirect(cam,sala,geo,vieja.material,vieja)
 sim.renderBufferDirect(cam,sala,otra,vieja.material,nueva)
 assert.deepEqual(dibujados,[vieja]);assert.equal(puerta.saltosPipeline,1)
 actual=null
 await turno()
 assert.equal(pruebas.length,1);assert.ok(pruebas[0].recorte);assert.equal(pruebas[0].capas,(1<<31)>>>0)
 assert.equal(actual,null,'el destino se restaura');assert.equal(destino.scissorTest,false)
 assert.equal(cam.layers.mask,1);assert.equal(nueva.layers.mask,1);assert.equal(luz.layers.mask,1)
 actual=destino;dibujados.length=0
 sim.renderBufferDirect(cam,sala,otra,vieja.material,nueva)
 assert.deepEqual(dibujados,[],'espera la valla')
 senal=2;await turno()
 sim.renderBufferDirect(cam,sala,otra,vieja.material,nueva)
 assert.deepEqual(dibujados,[nueva]);assert.equal(puerta.pipelines,1)
 // A menos de 25 m no se espera: se dibuja y se paga el pipeline.
 const tercera=new T.BufferGeometry();tercera.setAttribute('position',new T.Float32BufferAttribute([0,0,0],3));tercera.setAttribute('uv',new T.Float32BufferAttribute([0,0],2))
 const cerca=new T.Mesh(tercera,new T.MeshLambertMaterial());cerca.position.z=-5;sala.add(cerca);sala.updateMatrixWorld()
 dibujados.length=0
 sim.renderBufferDirect(cam,sala,tercera,cerca.material,cerca)
 assert.deepEqual(dibujados,[cerca]);assert.equal(puerta.cercanos,1)
 // En la carga: una malla por combinación, también las ocultas, y todo se restaura.
 const oculta=new T.Group();oculta.visible=false
 const lejana=new T.Mesh(tercera,new T.MeshLambertMaterial());lejana.frustumCulled=true
 oculta.add(lejana);sala.add(oculta);sala.updateMatrixWorld()
 actual=destino;sim.renderBufferDirect(cam,sala,geo,vieja.material,vieja)
 const antesPruebas=pruebas.length
 const n=await puerta.precalentarEscena(sala,1000)
 assert.ok(n>=1);assert.ok(pruebas.length>antesPruebas)
 assert.equal(oculta.visible,false);assert.equal(lejana.frustumCulled,true);assert.equal(lejana.layers.mask,1)
 assert.equal(sim.shadowMap.needsUpdate,true)
 // Pase de sombras (escena nula): se aplaza, se ensaya en el mapa del sol
 // dentro de una escena vacía y al quedar listo se pide repintar el mapa.
 const mapaSol=new T.WebGLRenderTarget(16,16,{type:T.FloatType}),profundidad=new T.MeshDepthMaterial(),camSol=new T.OrthographicCamera()
 const sombreada=new T.Mesh(otra,profundidad);sombreada.position.z=-60;sala.add(sombreada);sala.updateMatrixWorld()
 actual=mapaSol;dibujados.length=0;sim.shadowMap.needsUpdate=false
 sim.renderBufferDirect(camSol,null,otra,profundidad,sombreada)
 assert.deepEqual(dibujados,[],'sombra aplazada')
 senal=0;await turno()
 assert.deepEqual(dibujados,[sombreada],'dibujo de prueba en el mapa del sol')
 assert.equal(mapaSol.scissorTest,false)
 senal=2;await turno()
 assert.equal(sim.shadowMap.needsUpdate,true);assert.equal(puerta.pipelinesSombra,1)
 actual=mapaSol;dibujados.length=0
 sim.renderBufferDirect(camSol,null,otra,profundidad,sombreada)
 assert.deepEqual(dibujados,[sombreada])
 console.log('Precalentado · dibujo de prueba recortado, capas restauradas, espera de la valla, ensayo de carga y sombras verificados.')
}
