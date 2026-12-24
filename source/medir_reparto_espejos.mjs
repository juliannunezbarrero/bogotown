// Cuánto cambian de manos los espejos de fachada, sin GPU: cuadras reales y la
// misma lógica del juego (entorno.js registra los vidrios, planos.js los reparte).
//   node source/medir_reparto_espejos.mjs [lugar...]
// vaivén: una fachada pierde su espejo y lo recupera antes de 1,5 s (se ve como
// parpadeo). relevos: espejos que cambian de fachada. cubierto: vidrio visible con
// espejo, frente a las fachadas que más ocupan en cada cuadro. listos: cuadros que pasan
// desde la llegada hasta que están registrados los vidrios visibles.
import {preparar} from './prueba_carga.mjs'
import {entorno} from '../dist/entorno.js'
import {planos} from '../dist/planos.js'
import {ESPEJOS} from '../dist/optica.js'
const {T,scene,mats,cargar,limpiar}=await preparar(false)
const {sectores}=await cargar('ciudad'),{altura}=await cargar('relieve')
const PI=Math.PI
// x, z, rumbo, altura del ojo, velocidad (m/s), segundos
const RUTAS={
 'Séptima con 72, a pie':[851,2232,.02,1.75,1.5,8],
 'Séptima con 72, 54 km/h':[851,2330,.02,3,15,10],
 'Autopista con 103, 58 km/h':[-1033,-1040,-.31,8,16,8],
 'Teleport, a pie':[905,-2330,.35,1.75,1.5,8],
 'Teleport, 50 km/h':[880,-2230,.3,3,14,10],
 'Parque de la 93, a pie':[430,-215,1.2,1.75,1.5,8],
 'Carrera 15, 110 km/h':[180,560,.02,3,30.5,8],
 'La Novena desde el aire':[800,-2050,.32,95,60,5]
}
const pedidas=process.argv.slice(2),filas=[]
const cam=new T.PerspectiveCamera(71,16/9,.085,26000),lienzo={width:1920,height:1080}
const ciudad=sectores(null,null)
const raf=globalThis.requestAnimationFrame
globalThis.requestAnimationFrame=cb=>setTimeout(cb,1)
try{
 for(const [nombre,[x,z,a,alto,v,seg]] of Object.entries(RUTAS)){
  if(pedidas.length&&!pedidas.some(q=>nombre.toLowerCase().includes(q.toLowerCase())))continue
  const selector=planos(T,cam,lienzo,ESPEJOS),copia=new T.Scene()
  // El juez tiene cupo de sobra: dice qué fachadas se ven y cuánto ocupan.
  const juez=planos(T,cam,lienzo,48)
  let altas=0,ultimaAlta=0,cuadro=0
  const {agregar,quitar}=selector
  selector.agregar=(...q)=>{altas++;ultimaAlta=cuadro;agregar(...q);juez.agregar(...q)}
  selector.quitar=m=>{quitar(m);juez.quitar(m)}
  const mx=x+Math.sin(a)*v*seg/2,mz=z-Math.cos(a)*v*seg/2
  // Los modelos hechos desde fotos llegan después de la cuadra y la reemplazan.
  for(let i=0;i<4;i++){await ciudad.centrar(mx,mz);await new Promise(r=>setTimeout(r,250))}
  const barrio=entorno(T,scene,copia,cam,mats,selector,false,true)
  scene.updateMatrixWorld()
  let t=1000,cpu=0
  const poner=s=>{
   const X=x+Math.sin(a)*v*s,Z=z-Math.cos(a)*v*s,paso=v<3?Math.sin(s*11)*.02:0
   cam.position.set(X,altura(X,Z)+alto+paso,Z)
   cam.rotation.set(alto>20?-.12:0,-(a+(v<3?.25*Math.sin(s*.9):.015*Math.sin(s*1.3))),0,'YXZ');cam.updateMatrixWorld()
  }
  // Llegada: quieto hasta que deja de haber altas.
  poner(0)
  for(;cuadro<900&&(cuadro<60||cuadro-ultimaAlta<60);cuadro++){barrio(0);selector.elegir(t+=16.67,0)}
  const listos=ultimaAlta,registradas=altas
  // Recorrido.
  // Un espejo es su plano: dos hojas casi coplanares comparten la misma imagen.
  const planosVistos=[];let vaiven=0,relevos=0,uso=0
  const buscar=p=>{
   const x=p.normal.x,z=p.normal.z,c=p.constante
   let q=planosVistos.find(q=>q.x*x+q.z*z>.99999&&Math.abs(q.c-c)<.35)
   if(!q)planosVistos.push(q={x,z,c,on:false,visto:-1,apagado:-1e9})
   return q
  }
  const n=Math.round(seg*60);let cubierto=0,ideal=0
  for(let i=0;i<n;i++){
   cuadro++;poner(i/60)
   barrio(0)
   const t0=performance.now();selector.elegir(t+=16.67,v);cpu+=performance.now()-t0
   juez.elegir(t,v)
   if(i%6===0){
    const vistas=juez.todos().filter(p=>p.peso>.1&&p.f?.n>0&&!p.f.guardada).map(p=>[p.f.n/(1+.03*p.alcance),p]).sort((a,b)=>b[0]-a[0])
    const mios=selector.todos().filter(p=>p.peso>.5)
    vistas.forEach(([q,p],k)=>{
     if(k<ESPEJOS)ideal+=q
     if(mios.some(m=>m.normal.dot(p.normal)>.99999&&Math.abs(m.constante-p.constante)<.35))cubierto+=q
    })
   }
   for(const p of selector.todos())if(p.peso>.5&&p.f){const q=buscar(p);if(q.visto!==i){q.visto=i;uso++}}
   for(const q of planosVistos){
    const on=q.visto===i
    if(on&&!q.on){if(i-q.apagado<90)vaiven++;else relevos++}
    if(!on&&q.on)q.apagado=i
    q.on=on
   }
  }
  filas.push({ruta:nombre,vaiven,relevos,'espejos en uso':+(uso/n).toFixed(1),'cubierto %':Math.round(100*cubierto/ideal),'ms reparto':+(cpu/n).toFixed(3),'cuadros hasta listos':listos,mallas:registradas})
  barrio.dispose()
 }
 console.table(filas)
}finally{
 if(raf)globalThis.requestAnimationFrame=raf
 else delete globalThis.requestAnimationFrame
 await limpiar()
}
