// Sólo se importa con ?diagnostico=1. Todo queda en memoria hasta que la
// persona descarga su informe. No registrar URL externas ni parámetros.
function historial(n){
 const datos=[]
 let cursor=0
 return {
  guardar(d){if(datos.length<n)datos.push(d);else{datos[cursor]=d;cursor=(cursor+1)%n}},
  leer(){return datos.slice(cursor).concat(datos.slice(0,cursor))}
 }
}
const ms=n=>Math.round(n*100)/100
export function registro(){
 const recursos=historial(2000),sectores=historial(3000),lentos=historial(500),largas=historial(250)
 const muestras=new Float32Array(18000),bucles=new Float32Array(muestras.length)
 let marcaDetalle=0
 let previo=null,n=0,espera=0,picos=0,trabajo=0,fase='',mayor=0,marca=0
 function recurso(e,origen){
  const u=new URL(e.name)
  if(u.origin!==origen||!/[.](?:bin|json|js|jpg|webp|png|mp3)$/.test(u.pathname))return
  recursos.guardar({archivo:u.pathname,inicio:ms(e.startTime),primerByte:e.responseStart?ms(e.responseStart):null,
   fin:ms(e.responseEnd),transferencia:e.transferSize,contenido:e.encodedBodySize,
   cache:e.transferSize>0?false:e.encodedBodySize>0?true:null})
 }
 // Los huecos entre cuadros pueden incluir tareas, estilos y pintura del
 // navegador. Guardar tiempos y sólo nombres de módulos locales del juego.
 function animacion(e,origen){
  const scripts=[]
  for(const s of e.scripts??[]){
   let modulo=null
   try{
    const u=new URL(s.sourceURL)
    if(u.origin===origen&&/^\/[a-zA-Z0-9_-]+\.js$/.test(u.pathname))modulo=u.pathname
   }catch{}
   scripts.push({modulo,tipo:s.invokerType,t:ms(s.startTime),ms:ms(s.duration)})
  }
  scripts.sort((a,b)=>b.ms-a.ms)
  largas.guardar({t:ms(e.startTime),ms:ms(e.duration),bloqueo:ms(e.blockingDuration),
   render:ms(e.renderStart),estilos:ms(e.styleAndLayoutStart),scripts:scripts.slice(0,5)})
 }
 function cuadro(t,p){
  if(previo){
   const dt=t-previo.t
   bucles[n%muestras.length]=trabajo
   muestras[n++%muestras.length]=dt
   if(previo.espera)espera+=dt
   if(dt>=33||previo.espera){
    if(dt>=50)picos++
    lentos.guardar({...previo,ms:ms(dt),bucle:ms(trabajo),fase,mayorMs:ms(mayor),entreCuadros:ms(Math.max(0,dt-trabajo))})
   }
  }
  previo={t:ms(t),x:Math.round(p.x),z:Math.round(p.z),kmh:Math.round(Math.abs(p.v||0)*3.6),espera:false}
  marcaDetalle=marca=t;trabajo=mayor=0;fase=''
 }
 // Reloj independiente para conservar las fases y los percentiles previos.
 function detalle(nombre,ahora=performance.now()){
  if(!previo)return
  previo.detalleMs??={}
  previo.detalleMs[nombre]=ms(ahora-marcaDetalle)
  marcaDetalle=ahora
 }
 // En Three r178 la carga de atributos precede al mapa de sombras. Separar
 // esa preparación, la sombra y los materiales sin consultas síncronas a GL.
 detalle.vista=(renderer,dibujar)=>{
  if(detalle.filtro){
   dibujar()
   detalle.filtro()
   detalle('Vista')
   return
  }
  const mapas=renderer.shadowMap,anterior=mapas.render,directo=renderer.renderBufferDirect
  const programas=renderer.info.programs?.length
  let mayor=0
  mapas.render=function(...args){
   detalle('Lista y atributos')
   try{return anterior.apply(this,args)}finally{detalle('Mapa de sombras')}
  }
  renderer.renderBufferDirect=function(c,s,g,m,o,grupo){
   const inicio=performance.now()
   try{return directo.call(this,c,s,g,m,o,grupo)}
   finally{
    const dt=performance.now()-inicio
    if(previo&&dt>=2&&dt>mayor){
     mayor=dt
     const u=renderer.properties?.get(m)?.uniforms
     const mascaras=['recorteMascara0','recorteMascara1','recorteMascara2','recorteMascara3'].filter(k=>u?.[k]&&u[k].value?.image?.width>1)
     previo.paseLento={ms:ms(dt),material:m.type,mascaras,vertices:g.attributes.position?.count??0}
    }
   }
  }
  try{return dibujar()}finally{
   mapas.render=anterior;renderer.renderBufferDirect=directo
   if(previo&&programas!==undefined)previo.cambioProgramas=renderer.info.programs.length-programas
   detalle('Vista')
  }
 }
 function medir(nombre,ahora=performance.now()){
  if(!previo||nombre==='Actualizar sol')return
  if(ahora-marca>mayor){mayor=ahora-marca;fase=nombre}
  marcaDetalle=marca=ahora
 }
 function resultado(){
  const duraciones=muestras.slice(0,Math.min(n,muestras.length)).sort()
  // El tiempo del bucle incluye las esperas de WebGL dentro del dibujo.
  // Separarlo de la cadencia de pantalla, sin forzar sincronización con la GPU.
  const bucle=bucles.slice(0,duraciones.length).sort()
  const percentil=(p,serie=duraciones)=>serie.length?ms(serie[Math.ceil(p*serie.length)-1]):null
  const archivos=recursos.leer()
  const cuadros=lentos.leer().map(c=>({...c,terminaron:archivos.filter(e=>e.fin>=c.t&&e.fin<c.t+c.ms).map(e=>e.archivo)}))
  return {cuadrosTotales:n,muestraP99:duraciones.length,p50:percentil(.5),p95:percentil(.95),p99:percentil(.99),picos50ms:picos,
   bucleMs:{p50:percentil(.5,bucle),p95:percentil(.95,bucle),p99:percentil(.99,bucle)},
   esperaMovimientoMs:ms(espera),cuadros,recursos:archivos,sectores:sectores.leer(),animacionesLargas:largas.leer()}
 }
 return {recurso,animacion,cuadro,medir,detalle,resultado,pausa(){previo=null},fin(ms){trabajo=ms},
  espera(){if(previo)previo.espera=true},
  evento(fase,id,nivel){sectores.guardar({t:ms(performance.now()),fase,id,nivel})}}
}
export function diagnostico(){
 const r=registro(),boton=document.createElement('button')
 const recibir=lista=>{for(const e of lista)r.recurso(e,location.origin)}
 let observador
 try{
  observador=new PerformanceObserver(lista=>recibir(lista.getEntries()))
  observador.observe({type:'resource',buffered:true})
 }catch{observador=null}
 const recibirLargas=lista=>{for(const e of lista)r.animacion(e,location.origin)}
 let navegador
 try{
  if(PerformanceObserver.supportedEntryTypes?.includes('long-animation-frame')){
   navegador=new PerformanceObserver(lista=>recibirLargas(lista.getEntries()))
   navegador.observe({type:'long-animation-frame'})
  }
 }catch{navegador=null}
 const etiqueta=observador?'Guardar diagnóstico':'Guardar tiempos sin red'
 r.completo=()=>{boton.textContent='Guardar diagnóstico de 40 s';boton.style.background='#165f42'}
 boton.id='guardarDiagnostico'
 boton.textContent=etiqueta
 boton.style.cssText='position:fixed;z-index:40;right:12px;top:55%;background:#102428ed;color:#fff;border:1px solid #ffffff55;border-radius:10px;padding:10px 14px;font:600 14px system-ui'
 document.body.append(boton)
 document.addEventListener('visibilitychange',r.pausa)
 // No disparar una acción ni cancelar la prueba automática al descargar.
 for(const k of ['pointerdown','mousedown','touchstart'])boton.addEventListener(k,e=>e.stopPropagation())
 boton.onclick=e=>{
  e.stopPropagation()
  if(observador)recibir(observador.takeRecords())
  if(navegador)recibirLargas(navegador.takeRecords())
  const datos={version:document.documentElement.dataset.version,redDisponible:!!observador,
   animacionesDisponibles:!!navegador,recorrido:r.recorrido,configuracion:r.configuracion?.(),...r.resultado()}
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(datos)],{type:'application/json'}))
  a.download='bogotown-diagnostico.json';a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),10000)
  r.pausa()
  boton.textContent='Guardado · '+datos.picos50ms+' picos ≥50 ms'
  setTimeout(()=>{boton.textContent=etiqueta},3000)
 }
 return r
}
