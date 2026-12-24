// Ruta reproducible al abrir ?prueba=15 o ?prueba=fluidez. Nunca se transmiten mediciones.
// Contar el tiempo entre fotogramas presentados, incluida la carga de la calle
// durante el recorrido, pero sin contar el arranque o una pestaña en segundo plano.
import {altura,pendiente} from './relieve.js'
import {cubosPintados} from './reflejos.js'
import {resumenCarga} from './metricas.js'
function percentiles(serie){
 if(!serie.length)return null
 const ordenada=serie.slice().sort((a,b)=>a-b)
 const valor=q=>Math.round(100*ordenada[Math.ceil(q*ordenada.length)-1])/100
 return {n:serie.length,p50:valor(.5),p95:valor(.95),p99:valor(.99),max:valor(1)}
}
export function prueba(renderer,salida,p,finalizar,larga=false,informe=null){
 const duracion=larga?40000:15000,lugar=larga?'Calle 93A':'Carrera 16'
 const canvas=renderer.domElement
 const ruta=renderer.extensions.has('WEBGL_multi_draw')?'Multi':'Índices'
 const gpu=larga&&new URLSearchParams(globalThis.location?.search).get('gpu')==='1'?perfilGPU(renderer.getContext(),!!informe):null
 const tiempos=[],trabajos=[],resoluciones=[]
 const fases=Object.create(null)
 // Para la ruta instrumentada bastan las marcas de cada pasada.
 // Evitar llamar al reloj dos veces por malla en cada fotograma.
 if(informe)informe.detalle.filtro=()=>{if(inicio&&!fin)gpu?.fase('Filtros')}
 let coste=0,cuadros=0,inicio=0,previo=0,cubos=0,ultimo=-1,fin=false,calentando=0,w,h
 // En la ruta larga, registrar dónde pasó el tiempo del cuadro más
 // largo. Mide tiempo de pared del navegador, no tiempo interno de GPU.
 let marca=0,tramo=0,fase='',mayor=0,detalle=''
 function medir(nombre,ahora=performance.now()){
  if(fin||!inicio)return
  if(nombre==='Actualizar sol'){gpu?.fase(nombre);return}
  const d=ahora-marca
  if(informe)(fases[nombre]??=[]).push(d)
  if(d>tramo){tramo=d;fase=nombre}
  marca=ahora
  gpu?.fase(nombre)
 }
 const aviso=informe?'Prueba automática · Mantén la pestaña activa':'Toca para jugar'
 const control=new AbortController()
 function cerrar(e){
  if(e?.target?.id==='guardarDiagnostico')return
  gpu?.limpiar()
  if(informe)delete informe.detalle.filtro
  control.abort()
  salida.hidden=true
  salida.classList.remove('prueba','resultado')
  finalizar()
 }
 function iniciar(){
  if(fin)return
  gpu?.limpiar()
  coste=cuadros=inicio=previo=calentando=0;ultimo=-1;tiempos.length=trabajos.length=0
  resoluciones.length=0
  for(const k in fases)fases[k].length=0
  w=canvas.width;h=canvas.height;mayor=tramo=0;detalle=''
  salida.textContent='Preparando recorrido…\n'+aviso
 }
 for(const evento of ['pointerdown','keydown'])window.addEventListener(evento,cerrar,{capture:true,signal:control.signal})
 document.addEventListener('visibilitychange',iniciar,{signal:control.signal})
 salida.hidden=false;salida.classList.add('prueba')
 iniciar()
 function avanzar(t){
  if(fin||document.hidden)return
  if(!larga&&(w!==canvas.width||h!==canvas.height))iniciar()
  if(!calentando)calentando=t
  if(t-calentando<(larga?6000:2400))return
  if(!inicio){inicio=previo=t;cubos=cubosPintados}
  else{
   const dt=t-previo
   if(larga&&dt>=100&&dt>mayor){
    mayor=dt
    medir('Entre cuadros',t)
    detalle='\nPico · '+fase+' '+Math.round(tramo)+' ms'
   }
   tiempos.push(dt);previo=t
  }
  marca=t;tramo=0;fase=''
  const ms=t-inicio,seg=Math.floor(ms/1000)
  if(informe&&(!resoluciones.length||w!==canvas.width||h!==canvas.height)){
   w=canvas.width;h=canvas.height
   resoluciones.push({ms:Math.round(ms),ancho:w,alto:h})
  }
  if(ms>=duracion){
   if(!larga){p.z=-145.125;p.a=-Math.PI*.5;p.pitch=-.035}
   fin=true;avanzar.medir=avanzar.registrar=undefined
   const n=tiempos.length,lento=Math.round(tiempos.sort((a,b)=>a-b)[Math.ceil(.95*n)-1])
   const pausas=tiempos.filter(d=>d>=100).length
   const cola=Math.round(tiempos[Math.ceil(.99*n)-1])
   const breves=larga?tiempos.filter(d=>d>=50&&d<100).length:0
   const hilo=trabajos.length?'P99 del hilo principal '+trabajos.sort((a,b)=>a-b)[Math.ceil(.99*trabajos.length)-1].toFixed(1).replace('.',',')+' ms\n':''
   const resumenGPU=gpu?.resultado()??''
   if(informe){
    informe.recorrido={lugar,inicioMs:inicio,duracionMs:ms,ruta,resoluciones,
     cuadrosMs:percentiles(tiempos),hiloMs:percentiles(trabajos),picos50ms:pausas+breves,
     gpuMs:gpu?.lectura?.()??null,estadoGPU:resumenGPU||'Sin temporizador',
     fasesMs:Object.fromEntries(Object.entries(fases).map(([k,v])=>[k,percentiles(v)]))}
    informe.completo?.()
   }
   salida.classList.add('resultado')
   salida.textContent=lugar+'  ·  '+duracion/1000+' s  ·  '+(document.documentElement?.dataset.version||'Bogotown')+'\n'+(n*1000/ms).toFixed(1).replace('.',',')+' FPS  ·  P95 '+lento+' ms  ·  P99 '+cola+' ms\n'+
    (larga?'50 a <100 ms · '+breves+'\n':'')+
    '≥100 ms · '+pausas+'  ·  Máx. '+Math.round(tiempos[n-1])+' ms'+detalle+'\n'+(cuadros?resumenCarga(coste,cuadros)+'\n'+hilo:'')+canvas.width+' × '+canvas.height+'  ·  '+ruta+'\nReflejos '+(cubosPintados-cubos)+'/'+n+resumenGPU+'\n'+(informe?'Pulsa Guardar diagnóstico':'Toca para jugar')
   gpu?.limpiar()
   return
  }
  if(larga){
   p.x=393+ms*.00765;p.z=-138.9
   p.a=Math.PI/2+.45*Math.sin(ms*.0006);p.pitch=.13
  }else{
   // Ida y vuelta por el andén occidental de la 16, con giro ante la fachada.
   const u=ms/15000
   p.x=-5.5;p.z=-145.125-11.5*Math.sin(Math.PI*u)**2
   p.a=-Math.PI*.5+1.47*Math.sin(2*Math.PI*u)
   p.pitch=-.035+.135*Math.sin(Math.PI*u)
  }
  if(seg!==ultimo){
   ultimo=seg
   salida.textContent=lugar+'  ·  '+(duracion/1000-seg)+' s\n'+aviso
  }
 }
 avanzar.registrar=ms=>{if(inicio&&!fin){coste+=ms;cuadros++;if(larga)trabajos.push(ms)}}
 if(larga)avanzar.medir=medir
 return avanzar
}

// Recorrido opcional de cámara. Usa los mismos controles de calidad, la
// misma escena y los mismos materiales que la caminata libre.
export function pasear(p,inicios,finalizar,modo='costado'){
 const aviso=informe?'Prueba automática · Mantén la pestaña activa':'Toca para jugar'
 const control=new AbortController()
 function cerrar(){control.abort();finalizar()}
 for(const e of ['pointerdown','keydown'])window.addEventListener(e,cerrar,{capture:true,signal:control.signal})
 let previo=0,tiempo=0
 const cerca=inicios.get('cercano'),medio=inicios.get('costado'),lejos=inicios.get('dieciseis')
 function mover(a,b,u){
  const t=u*u*(3-2*u)
  p.x=a[0]+(b[0]-a[0])*t;p.z=a[1]+(b[1]-a[1])*t
  p.a=a[2]+(b[2]-a[2])*t;p.pitch=a[3]+(b[3]-a[3])*t
 }
 return function avanzar(ms){
  if(previo&&!document.hidden)tiempo+=Math.min(100,ms-previo)
  previo=ms
  if(tiempo<1100)return
  if(modo==='giro'||modo==='angulo'){
   const giro=modo==='giro',duracion=giro?3200:7700
   const u=Math.min(2,(tiempo-1100)/duracion)
   const f=.5-.5*Math.cos(u*Math.PI)
   if(giro)mover(inicios.get('giro'),inicios.get('lateral'),f)
   else{
    // Recorrer la plaza en paralelo al vidrio. Compensar la pendiente
    // y la diferencia de altura del ojo para fijar el punto en el mundo.
    const a=inicios.get('plaza'),b=inicios.get('oblicuo')
    const x=-19.495,z=-188.978,y=altura(a[0],a[1])+4.64
    p.x=a[0]+(b[0]-a[0])*f;p.z=a[1]+(b[1]-a[1])*f
    p.a=Math.atan2(x-p.x,p.z-z)
    p.pitch=Math.atan2(y-altura(p.x,p.z)-p.height,Math.hypot(x-p.x,p.z-z))-.55*Math.atan(pendiente(p.x,p.z,p.a,6))
   }
   if(u>=2)cerrar()
   return
  }
  if(tiempo<4600)mover(cerca,medio,(tiempo-1100)/3500)
  else if(tiempo<10600)mover(medio,lejos,(tiempo-4600)/6000)
  else if(tiempo<16600)mover(lejos,medio,(tiempo-10600)/6000)
  else{mover(lejos,medio,1);cerrar()}
 }
}

// Activar con ?prueba=fluidez&calidad=maxima&gpu=1. Las marcas de draw()
// delimitan tres intervalos consecutivos. Consultar solo cuadros anteriores.
export function perfilGPU(gl,separar=false){
 const ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
 if(!ext)return {fase(){},limpiar(){},resultado:()=> '\nGPU no disponible'}
 const objetivo=ext.TIME_ELAPSED_EXT
 const nombres=separar?['Reflejos','Sombra móvil','Vista','Filtros']:['Reflejos','Sombra móvil','Vista y filtros']
 const finales=separar?['Reflejos','Sombras','Filtros','Dibujo']:['Reflejos','Sombras','Dibujo']
 const pendientes=[],datos=nombres.map(()=>[]),conSol=[]
 let cuadro=null,activa=false,perdido=false
 function terminar(){
  if(activa)gl.endQuery(objetivo)
  activa=false
 }
 function liberar(grupo){
  for(const q of grupo)gl.deleteQuery(q)
 }
 function descartar(){
  terminar()
  if(cuadro)liberar(cuadro)
  cuadro=null
  for(const grupo of pendientes)liberar(grupo)
  pendientes.length=0
 }
 function limpiar(){
  descartar()
  conSol.length=0
  for(const serie of datos)serie.length=0
 }
 function leer(){
  // Consultar disponibilidad antes de validar el reloj. Una discontinuidad
  // invalida todos los resultados aún pendientes, incluidos los no listos.
  let listos=0
  for(const grupo of pendientes){
   if(!grupo.every(q=>gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE)))break
   listos++
  }
  if(gl.getParameter(ext.GPU_DISJOINT_EXT)){descartar();return}
  while(listos-- > 0){
   const grupo=pendientes.shift()
   const ms=grupo.map(q=>{
    const ns=gl.getQueryParameter(q,gl.QUERY_RESULT)
    // Una consulta inválida puede devolver null. Dividirlo daría un cero ficticio.
    return Number.isFinite(ns)?ns/1e6:NaN
   })
   // Algunos controladores devuelven el reloj absoluto en la primera
   // consulta aunque DISJOINT sea falso. Una serie ya resuelta dentro
   // del recorrido no puede tardar más que los 40 s de la ruta.
   if(ms.every(n=>Number.isFinite(n)&&n>=0)&&ms.reduce((a,b)=>a+b,0)<=40000){
    ms.forEach((n,i)=>datos[i].push(n))
    if(grupo.solar)conSol.push(ms[2])
   }
   liberar(grupo)
  }
 }
 function empezar(){
  const q=gl.createQuery()
  if(!q){descartar();return}
  cuadro.push(q)
  gl.beginQuery(objetivo,q)
  activa=true
 }
 function fase(nombre){
  if(perdido)return
  if(nombre==='Escena'){
   if(gl.isContextLost()){perdido=true;limpiar();return}
   if(cuadro)descartar()
   leer()
   if(pendientes.length>=8||gl.getQuery(objetivo,gl.CURRENT_QUERY))return
   cuadro=[]
   empezar()
  }else if(cuadro&&nombre==='Actualizar sol'){
   // Reutilizar el intervalo completo de vista. No abrir consultas anidadas.
   if(cuadro.length===3)cuadro.solar=true
  }else if(cuadro&&finales.includes(nombre)){
   terminar()
   const esperada=finales[cuadro.length-1]
   if(nombre!==esperada){liberar(cuadro);cuadro=null;return}
   if(nombre==='Dibujo'){
    pendientes.push(cuadro)
    cuadro=null
   }else empezar()
  }
 }
 function resultado(){
  if(perdido||gl.isContextLost())return '\nGPU · contexto perdido'
  leer()
  const n=datos[0].length
  if(!n)return '\nGPU sin muestras válidas'
  const filas=datos.map((serie,i)=>{
   serie.sort((a,b)=>a-b)
   const valor=p=>serie[Math.ceil(n*p)-1].toFixed(2).replace('.',',')
   return nombres[i]+'  '+valor(.5)+' / '+valor(.95)
  })
  if(conSol.length){
   conSol.sort((a,b)=>a-b)
   const valor=p=>conSol[Math.ceil(conSol.length*p)-1].toFixed(2).replace('.',',')
   filas.push('Vista al actualizar sol ('+conSol.length+')  '+valor(.5)+' / '+valor(.95))
  }
  return '\nGPU ms · P50 / P95 · '+n+' cuadros\n'+filas.join('\n')
 }
 function lectura(){
  if(!datos[0].length||perdido||gl.isContextLost())return null
  return {...Object.fromEntries(nombres.map((k,i)=>[k,percentiles(datos[i])])),vistaConSol:percentiles(conSol)}
 }
 return {fase,limpiar,resultado,lectura}
}
