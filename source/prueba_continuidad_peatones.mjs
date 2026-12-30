// node source/prueba_continuidad_peatones.mjs [dist de referencia]
// Marcha y mallas del juego sobre sus aceras. Sin GPU, tráfico ni mobiliario.
// Se aísla la admisión reutilizando una misma plantilla con esqueletos distintos.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import * as T from '../dist/three.module.min.js'
import {GLTFLoader} from '../dist/GLTFLoader.js'
import {clone} from '../dist/SkeletonUtils.js'
import {mergeGeometries} from '../dist/BufferGeometryUtils.js'
import {crearMovilidad} from '../dist/movilidad.js'
import {carriles,rutaPeatonal} from '../dist/carriles.js'
import {separadores} from '../dist/franjaSeparador.js'

globalThis.self=globalThis
globalThis.createImageBitmap=async()=>({width:128,height:128})
const dist=new URL('../dist/',import.meta.url),ref=process.argv[2]
const fuente=(await readFile(new URL('vida.js',ref?pathToFileURL(resolve(ref)+'/'):dist),'utf8'))
 .replace(/^import .*$/gm,'').replace(/^export /gm,'')
const archivo=await readFile(new URL('calle/hombre07.bin',dist))
const bytes=archivo[0]===31?gunzipSync(archivo):archivo
const gltf=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
const ciclas=carriles(),sectores=[]
for(let i=-1;i<=4;i++)for(let j=-3;j<=1;j++){
 const id=i+'_'+j,d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+id+'.bin',dist))))
 for(const r of [...d[4],...d[2].map(z=>z[1])])for(const p of r){p[0]/=10;p[1]/=10}
 ciclas.registrar(id,d[2]);sectores.push({x:i*256,z:j*256-115,d})
}
const no=()=>false
function escenario(mobile,bloqueo=no){
 const scene=new T.Scene(),deps={cambios:[],tocaPoste:()=>false,pasosTren:[],entraAlTren:()=>false,fueraCalzada:()=>true,T,scene,mobile,hour:0,altura:()=>0,cars:[{sport:true}],bloqueo,
  rutaPeatonal,separadores,carrilParalelo:ciclas.paralelo,enCorredor:no,hueco94:no,islote94:no,excavado:no,invasionTM:no,bloqueoTM:no,museoTM:null,personaDe:()=>0}
 return new Function(...Object.keys(deps),'gltf','clone','mergeGeometries',fuente+`
  mergeGeo=mergeGeometries
  plantillas.set(0,{gltf,clone,ciclos:ciclos(gltf),...unir(gltf,mergeGeo)})
  return {vida,visibles,rutas,plantillas,rad,limite,scene}
 `)(...Object.values(deps),gltf,clone,mergeGeometries)
}
function recorrido(mobile,p,metros){
 const {vida,visibles,scene,limite}=escenario(mobile)
 p.movilidad=crearMovilidad([],[])
 const velocidad=p.v||5.25,dt=1/30,dx=Math.sin(p.a),dz=-Math.cos(p.a),frames=Math.round(metros/(velocidad*dt))
 let anteriores=new Set(),altas=0,cerca=0,personas=0,frontal=0,peor=Infinity,instancias=0
 const muestras=[]
 for(let i=0;i<=frames;i++){
  const vecinas=sectores.filter(s=>Math.hypot(Math.max(0,Math.abs(s.x-p.x)-128),Math.max(0,Math.abs(s.z-p.z)-128))<135).map(s=>s.d)
  p.movilidad.avanzar(p,i?dt:0)
  const desde=performance.now()
  vida(p,i?dt:0,i*1000*dt,vecinas,!i)
  muestras.push(performance.now()-desde)
  const presentes=new Set()
  for(const q of visibles)if(q.g.visible){
   presentes.add(q)
   const frente=(q.px-p.x)*dx+(q.pz-p.z)*dz
   if(frente>.6*q.d){
    frontal++
    if(i&&!anteriores.has(q)){
     altas++
     peor=Math.min(peor,q.d)
     if(q.cruce==null&&!q.pasajera&&q.d<(mobile?30:44)+(p.seat?(mobile?20:33):0))cerca++
     if(!ref&&q.cruce==null&&!q.pasajera)assert.ok(q.cobertura.value<.025,'entrada gradual')
    }
   }
  }
  assert.ok(presentes.size<=limite)
  instancias=Math.max(instancias,scene.children.length)
  personas+=presentes.size;anteriores=presentes
  p.x+=velocidad*dx*dt;p.z+=velocidad*dz*dt
 }
 const media=n=>+(n/(frames+1)).toFixed(2)
 if(!ref){
  assert.equal(cerca,0)
  assert.ok(media(frontal)>(mobile?2.9:5.5))
  assert.ok(instancias<limite*3)
 }
 const p95=+muestras.sort((a,b)=>a-b)[Math.floor(.95*frames)].toFixed(3)
 console.log({mobile,velocidad,metros,altas,cerca,min:+peor.toFixed(2),media:media(personas),frente:media(frontal),instancias,p95})
}
for(const mobile of [false,true]){
 recorrido(mobile,{x:88,z:37,a:0},700) // Carrera 15
 recorrido(mobile,{x:88,z:37,a:0,seat:{},v:100/3.6},700)
 recorrido(mobile,{x:55,z:-134,a:Math.PI/2},820) // Calle 93A
}
function ensayo(bloqueo){
 const sim=escenario(true,bloqueo),p={x:0,z:0,a:0}
 sim.rutas.length=0
 let i=0
 function persona(x,z,u=x,v=z,f=0){
  const q={x,z,u,v,f,tipo:0,suelo:.30,vel:1.2,len:Math.hypot(u-x,v-z)}
  sim.rutas.push(q)
  return q
 }
 const paso=()=>sim.vida(p,1/30,(i++)*1000/30,[])
 return {...sim,p,persona,paso}
}
if(!ref)pruebasPuntuales()
function pruebasPuntuales(){
 {
  // Caminan de verdad: siguen de cuadra en cuadra en vez de ir y volver por el mismo tramo de 31 m.
  const {vida,visibles}=escenario(false),p={x:320,z:-60,a:0},vecinas=sectores.filter(s=>Math.hypot(s.x-p.x,s.z-p.z)<400).map(s=>s.d)
  const rastros=new Map()
  for(let i=0;i<3600;i++){
   vida(p,1/30,i*1000/30,vecinas,!i)
   for(const q of visibles)if(q.tramo){
    const r=rastros.get(q)??{x0:q.px,x1:q.px,z0:q.pz,z1:q.pz,x:q.px,z:q.pz,i};rastros.set(q,r)
    if(i-r.i===1)assert.ok(Math.hypot(q.px-r.x,q.pz-r.z)<.2,'nadie da saltos: '+Math.hypot(q.px-r.x,q.pz-r.z).toFixed(2))
    Object.assign(r,{x:q.px,z:q.pz,i,x0:Math.min(r.x0,q.px),x1:Math.max(r.x1,q.px),z0:Math.min(r.z0,q.pz),z1:Math.max(r.z1,q.pz)})
   }
  }
  const largos=[...rastros.values()].map(r=>Math.hypot(r.x1-r.x0,r.z1-r.z0))
  console.log({caminantes:largos.length,recorrenMasDe35:largos.filter(l=>l>35).length,elMasLargo:Math.round(Math.max(...largos))})
  assert.ok(largos.length>8,'no hay a quién medir');assert.ok(largos.filter(l=>l>35).length>=largos.length*.3)
 }
 {
  // El andén estuvo vacío mientras se esperaba el modelo. Se puede
  // incorporar al girar, cuando la cámara lo ha perdido de vista.
  const {persona,paso,plantillas,p}=ensayo()
  const q=persona(0,-14);q.modelo='tardio'
  paso();plantillas.set(q.modelo,plantillas.get(0));p.z-=.175;paso()
  assert.ok(!q.g?.visible)
  p.a=Math.PI;paso()
  assert.ok(q.g.userData.soloReflejo&&!q.g.visible)
  p.a=0;paso()
  assert.ok(q.g.visible&&!q.g.userData.soloReflejo)
  const shader={uniforms:{},fragmentShader:T.ShaderLib.standard.fragmentShader}
  q.material.onBeforeCompile(shader)
  assert.equal(shader.uniforms.coberturaPeaton,q.cobertura)
  assert.match(shader.fragmentShader,/coberturaPeaton<1\./)
 }
 {
  // Una acera con más personas que cupos. Al salir una por detrás, nadie
  // aparece de golpe en el lugar desocupado.
  const {persona,paso,p,limite}=ensayo()
  const primera=persona(0,-1),fila=Array.from({length:limite},(_,i)=>persona(0,-8-i))
  paso()
  assert.ok(primera.g.visible&&!fila.at(-1).g?.visible)
  for(let i=0;i<34;i++){p.z-=.175;paso()}
  assert.ok(primera.g.userData.soloReflejo)
  assert.ok(fila.slice(0,-1).every(q=>q.g.visible)&&!fila.at(-1).g?.visible)
 }
 {
  const {persona,paso}=ensayo((x,z)=>z< -15)
  const q=persona(0,-12,0,-22)
  let detenido=false
  for(let i=0;i<150;i++){
   paso()
   assert.ok(q.g.visible&&q.pz>=-15)
   detenido||=q.espera
  }
  assert.ok(detenido&&q.pz> -14,'cambio de sentido al persistir un bloqueo')
 }
 {
  const {persona,paso}=ensayo()
  const a=persona(0,-10,0,-20,.3),b=persona(0,-10,0,-20,1.3)
  for(let i=0;i<160;i++){
   paso()
   assert.ok(a.g.visible&&b.g.visible&&a.pz-b.pz>=Math.sqrt(.39))
  }
  assert.ok(a.pz> -14&&b.pz< -16)
 }
 {
  // Anticipar sin instanciar ni retener la pantalla de inicio.
  const {persona,rad,vida,p}=ensayo()
  const q=persona(0,-rad-12);q.modelo='futuro'
  assert.equal(vida(p,0,0,[],true),true)
  assert.equal(vida(p,1/30,50,[]),false)
  assert.equal(q.g,undefined)
 }
 {
  // Quien cruza se dibuja aunque lo estén mirando: si su modelo llegó tarde, se asoma de a poco.
  const {persona,paso,plantillas}=ensayo()
  const q=persona(0,-20);q.cruce=0;q.modelo='tardio'
  paso();plantillas.set(q.modelo,plantillas.get(0));paso()
  assert.ok(q.g.visible&&q.cobertura.value<.1,'sin aparecer de golpe')
  for(let i=0;i<30;i++)paso()
  assert.equal(q.cobertura.value,1)
 }
 // Para entrar se espera el modelo de quien está cerca, no el de quien apenas se ve.
 for(const [z,entra] of [[-50,true],[-20,false]]){
  const {persona,vida,p}=ensayo()
  persona(0,z).modelo='futuro'
  assert.equal(vida(p,0,1,[],true),entra,'a '+-z+' m')
 }
 {
  // Reproducir el ciclo completo de la pasajera, incluida la espera
  // posterior al embarque, y un cruce autorizado por la luz peatonal.
  const {vida,rutas}=escenario(false)
  const taxi={taxi:true,r:3,x:98,z:-103,recogiendo:false,obj:{visible:true}},movilidad=crearMovilidad([taxi],[])
  const p={x:100,z:-89,a:0,movilidad}
  const pasajera=rutas.find(q=>q.pasajera),cruce=rutas.find(q=>q.cruce===0)
  rutas.splice(0,rutas.length,pasajera,cruce)
  function avanzar(n){
   for(let i=0;i<n;i++){
    movilidad.avanzar(p,1/30)
    vida(p,1/30,movilidad.reloj*1000,[])
   }
  }
  avanzar(1)
  assert.ok(pasajera.g.visible&&pasajera.espera)
  taxi.recogiendo=true;avanzar(95)
  assert.ok(!pasajera.g.visible&&pasajera.f===1)
  taxi.recogiendo=false;avanzar(30*19)
  assert.ok(pasajera.g.visible&&pasajera.f===0)
  p.x=90;p.z=0;avanzar(1)
  assert.ok(cruce.espera&&cruce.g.visible)
  avanzar(30*16)
  assert.ok(cruce.g.visible&&cruce.f>0&&cruce.f<1)
 }
}
