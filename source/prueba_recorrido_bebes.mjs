// node source/prueba_recorrido_bebes.mjs
// Ida y vuelta a 5,25 m/s por la 93A, con el trazado, predios, arbolado y
// circuitos del juego. Se aíslan los avatares, el tráfico y el renderizador.
import {cierre,tocaSolido,esperaPaso} from '../dist/calzadaCerrada.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {hueco94,islote94} from '../dist/hundido.js'
import {invasionTM} from '../dist/carrilTM.js'
import {carriles} from '../dist/carriles.js'
import {parquesDatos} from '../dist/parquesDatos.js'
import {obstaculosEje93} from '../dist/eje93.js'
import {obstaculosTorres} from '../dist/torres.js'
import * as sedes from '../dist/sedes.js'
const base=new URL('../dist/',import.meta.url)
const leer=r=>readFileSync(new URL(r,base))
const codigo=r=>leer(r+'.js').toString().replace(/^import .*$/gm,'').replace(/^export \{.*\}$/gm,'')
 .replace(/^export /gm,'').replaceAll('import.meta.url',JSON.stringify(base.href))
const cargar=(r,mas,nombres)=>{const deps={cierre,tocaSolido,esperaPaso,...mas};return new Function(...Object.keys(deps),codigo(r)+';return {'+nombres+'}')(...Object.values(deps))}
const parque=cargar('parque',{},'obstaculosParque,ajustarArbolesParque')
const nada=()=>{}
const mapa=cargar('espacio',{...sedes,...parque,carriles,obstaculosEje93,obstaculosTorres,
 cars:[],traffic:[],walls:[],obstacles:[],nearRoad:()=>[99,''],obstaculosMetro:nada,obstaculosObras:nada,
 idEstacion:null},'registrar,bloqueo,fueraCalzada,carrilParalelo')
const sectores=[]
for(let i=0;i<=3;i++)for(let j=-1;j<=1;j++){
 const id=i+'_'+j,d=JSON.parse(gunzipSync(leer('ciudad/'+id+'.bin')))
 for(const r of [...d[4],...d[0].map(a=>a[3]),...d[1].map(a=>a[3]),...d[2].map(a=>a[1]),d[3]])
  for(const p of r){p[0]/=10;p[1]/=10}
 if(id==='2_0')parque.ajustarArbolesParque(d[3],d[2])
 mapa.registrar(id,d)
 sectores.push({x:i*256,z:j*256-115,d})
}
function protagonista(T,scene,listo=Promise.resolve()){
 const raiz=new T.Group()
 for(const lado of ['L','R'])for(const parte of ['UpperArm','LowerArm','Hand']){
  const hueso=new T.Group();hueso.name=parte+'_'+lado;hueso.position.y=.27;raiz.add(hueso)
 }
 scene.add(raiz)
 return {raiz,listo,actualizar(dt,p){raiz.visible=p.visible}}
}
const binario=gunzipSync(leer('bebes/coche.bin'))
for(const mobile of [false,true]){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera()
 // Tiempo simulado para que el generador ceda siempre tras el mismo nº de pasos.
 let reloj=0
 const deps={cierre,tocaSolido,esperaPaso,...mapa,T,scene,camera,mobile,protagonista:()=>protagonista(T,scene),hueco94,islote94,invasionTM,parquesDatos,
  streetX:()=>0,sueloDePie:()=>0,altura:()=>0,fetch:async()=>new Response(binario),
  performance:{now:()=>reloj+=.002}}
 const coches=cargar('bebes',deps,'bebes').bebes(),p={x:210,z:-140}
 await coches.preparar()
 let entorno=[]
 async function paso(dt,signo,inicio=false){
  camera.position.set(p.x-signo*5,2,p.z)
  camera.lookAt(p.x+signo,1,p.z)
  const vecinas=sectores.filter(q=>Math.hypot(Math.max(0,Math.abs(p.x-q.x)-128),Math.max(0,Math.abs(p.z-q.z)-128))<135).map(q=>q.d)
  if(vecinas.length!==entorno.length||vecinas.some((q,i)=>q!==entorno[i]))entorno=vecinas
  coches.actualizar(dt,p,entorno,inicio)
  await Promise.resolve()
 }
 for(let i=0;i<60;i++)await paso(0,1,true)
 const visibles=()=>coches.puestos.filter(q=>q.rig&&q.av.raiz.visible)
 const inicio=visibles().length,limite=mobile?2:3,entrada=mobile?42:55
 assert.equal(inicio,limite,'montar durante la precarga sin avanzar el reloj')
 let prev=new Map(visibles().map(q=>[q.rig,{...q.estado}])),altas=0,bajas=0,minima=Infinity,bajasDelante=0,cuadros=0,suma=0,cerca=0
 for(const signo of [1,-1])for(let i=0;i<1600;i++){
  p.x+=signo*5.25/20
  await paso(.05,signo)
  const actuales=visibles()
  assert.equal(coches.grupo.getObjectByName('Coches de bebé').count,actuales.length)
  assert.ok(actuales.length<=limite)
  cuadros++;suma+=actuales.length
  for(const q of actuales){
   const {x,z}=q.estado,d=Math.hypot(x-p.x,z-p.z),a=prev.get(q.rig)
   if(!a){altas++;minima=Math.min(minima,d,Math.hypot(x-camera.position.x,z-camera.position.z))}
   else assert.ok(Math.hypot(x-a.x,z-a.z)<.1,'continuidad del adulto')
   if(d<30&&(x-p.x)*signo>=0)cerca++
   prev.delete(q.rig)
  }
  for(const {x,z} of prev.values()){
   bajas++
   if((x-camera.position.x)*signo>=0&&Math.hypot(x-p.x,z-p.z)<entrada)bajasDelante++
  }
  prev=new Map(actuales.map(q=>[q.rig,{...q.estado}]))
 }
 assert.ok(altas>12&&bajas>12,'el recorrido debe reciclar puestos')
 assert.ok(minima>=entrada,'ninguna alta a quemarropa')
 assert.equal(bajasDelante,0,'ninguna baja cercana en el campo de visión')
 assert.ok(suma/cuadros>=limite*.95&&cerca/cuadros>.4,'mantener la densidad y los encuentros')
 console.log({mobile,inicio,altas,bajas,minima,bajasDelante,promedio:suma/cuadros,cerca:cerca/cuadros})

 // Los adultos solicitados en la precarga terminan de cargar después de
 // quitar la pantalla y girar la cámara. No se pueden mostrar en el sitio
 // inicial aunque siga libre y el reloj apenas haya avanzado.
 const espera=Promise.withResolvers()
 deps.protagonista=()=>protagonista(T,scene,espera.promise)
 const tarde=cargar('bebes',deps,'bebes').bebes()
 await tarde.preparar()
 for(let i=0;i<60;i++)tarde.actualizar(0,p,entorno,true)
 assert.ok(tarde.puestos.some(q=>q.av))
 assert.ok(tarde.puestos.every(q=>!q.av?.raiz.visible))
 camera.position.set(p.x-5,2,p.z);camera.lookAt(p.x,1,p.z)
 tarde.actualizar(.05,p,entorno)
 espera.resolve();await Promise.resolve()
 tarde.actualizar(.05,p,entorno)
 assert.ok(tarde.puestos.some(q=>q.av?.raiz.visible),'reutilizar los adultos ya cargados')
 for(const {av,estado:{x,z}} of tarde.puestos)if(av?.raiz.visible){
  assert.ok(Math.hypot(x-p.x,z-p.z)>=entrada)
  assert.ok(Math.hypot(x-camera.position.x,z-camera.position.z)>=entrada)
 }
}
