import {cierre} from '../dist/calzadaCerrada.js'
import {numeroCarriles} from '../dist/demarcacion.js'
import {senales} from '../dist/semaforos.js'
import {crearMovilidad,fase} from '../dist/movilidad.js'
import {circular} from '../dist/rodantes.js'
import {idEstacion,obstaculosEstacion} from '../dist/estacion69.js'
import {obstaculosObras} from '../dist/obras.js'
import {obstaculosMetro} from '../dist/metro.js'
import {pasoDeRuta} from '../dist/desniveles.js'
import {offsetPuente} from '../dist/viaductos.js'
import {excavado,offsetPaso,permitePaso} from '../dist/desniveles.js'
// node source/prueba_densidad.mjs
// Carga el trazado, predios, mobiliario y calzadas usados por la ciudad.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {carriles} from '../dist/carriles.js'
import {obstaculosEje93} from '../dist/eje93.js'
import {enCarrilTM} from '../dist/carrilTM.js'
import {hueco94,offset94,permite94} from '../dist/hundido.js'
import {viasTransito94} from '../dist/sentidos94.js'
import {preparar} from './prueba_carga.mjs'

const base=new URL('../dist/',import.meta.url)
const conduccion=await import('../dist/conduccion.js')
const fuente=async ruta=>(await readFile(ruta,'utf8')).replace(/^import .*$/gm,'').replace(/^export \{.*$/gm,'').replace(/^export /gm,'').replace(/^import\('.\/conduccion.*$/m,'media=conduccion')
const archivo=nombre=>new URL(nombre+'.js',base)
const cargar=(codigo,mas,lista)=>{const deps={cierre,conduccion,...mas};return new Function(...Object.keys(deps),codigo+';return {'+lista+'}')(...Object.values(deps))}
const {permiteParqueoEnDosSentidos}=cargar(await fuente(archivo('parqueados')),{streetX:()=>0,patio93:[],registrarLote(){}},'permiteParqueoEnDosSentidos')
const parque=await fuente(archivo('parque'))
const {obstaculosParque,ajustarArbolesParque}=cargar(parque,{},'obstaculosParque,ajustarArbolesParque')
const casos=[['Parque de la 93',518.9,-181.7,.68],['Calle 100',-502,-876.85,1.26],
 ['Andino',405.4,1103.65,1.322],['Unilago',96.39,1536.3,-1.57],['Límite del Chicó',371,-117,1.57],
 ['Deprimido de la 94',-377,-292,-.7,-5.8]].filter(([nombre])=>nombre.includes(process.env.CASO_DENSIDAD??''))
// De Chicó a Unilago por la 15 en sentido opuesto al tráfico.
// SOLO_15=1 VELOCIDAD_15=2.41 node source/prueba_densidad.mjs
const recorrido15=process.env.SOLO_15==='1'
if(recorrido15)casos.length=0
const ruta15=Array.from({length:9},(_,j)=>['15',100,j*256-115,Math.PI])
// Puntos de la calzada hacia el norte tomados de Avenida Carrera 9.
const novena=[[-3053,893],[-2829,930],[-2544,941],[-2325,925],[-2270,896],[-2104,809],[-2034,759],[-1869,640],[-1779,579],[-1649,494],[-1495,393],[-1367,311],[-1227,226],[-1082,128],[-932,32],[-856,-15.6]]
const ruta9=novena.slice(3,-1).map(([z,x])=>['9',x,z,0])
const sectores=new Map()
for(const [,x,z] of [...casos,...ruta15,...ruta9])for(let i=Math.round(x/256)-1;i<=Math.round(x/256)+1;i++)
for(let j=Math.round((z+115)/256)-1;j<=Math.round((z+115)/256)+1;j++){
 const id=i+'_'+j
 if(sectores.has(id))continue
 const d=JSON.parse(gunzipSync(await readFile(new URL('ciudad/'+id+'.bin',base))))
 for(const r of [...d[4],...d[0].map(a=>a[3]),...d[1].map(a=>a[3]),...d[2].map(a=>a[1])])
  for(const p of r){p[0]/=10;p[1]/=10}
 for(const p of d[3]){p[0]/=10;p[1]/=10}
 if(id==='2_0')ajustarArbolesParque(d[3],d[2])
 sectores.set(id,{x:i*256,z:j*256-115,d})
}
// Preparar también los muros y patios de los sectores vecinos sin arrancar WebGL.
const {cargar:modulo,limpiar,construirSector,T}=await preparar()
try{
 const sedes=await modulo('sedes')
 const {obstaculosTorres}=await modulo('torres')
 await Promise.all([...sectores.keys()].map(sedes.prepararSede))
 const {murosSector,pasarPorPatio,obstaculosAndino,obstaculosUnilago,obstaculosNoroccidente}=sedes
 const {obstaculosAutoSur}=await modulo('autoSur')
 const {obstaculosAutoNorte}=await modulo('autoNorte')
const comparar=process.argv[2]
const codigo=await fuente(process.env.REFERENCIA?new URL(process.env.REFERENCIA,import.meta.url):comparar?new URL(comparar,import.meta.url):archivo('transito')),espacio=await fuente(archivo('espacio'))
// Tres calzadas del mismo nombre. Una está a distinto nivel y la paralela
// permanece recta cuando la calzada del jugador empieza a curvarse.
if(!comparar&&!process.env.REFERENCIA){
 const via=(x,fin,nivel)=>[360,1,'Avenida',[[x,0],[x,-96],[fin,-320]],1,undefined,nivel]
 const datos=[[[via(500,500,1),via(509,509,0),via(501,485,0)]]]
 const {construir,viaConductor}=cargar(codigo,{traffic:[],cars:[],numeroCarriles,viasTransito94,enCarrilTM:()=>false,offsetPuente:()=>6},'construir,viaConductor')
 construir(datos)
 for(const [nivel,fin] of [[0,485],[6,500]]){
  const p={x:500,z:-5,a:0,seat:{nivel}}
  const ruta=viaConductor(p,0,-1)
  assert.equal([...ruta.values()].at(-1).b.x,fin)
  assert.equal(viaConductor(p,0,1),null)
 }
}
const resultados=[]
const norte9=['9 norte',82,-1010,.57]
const norte=['15 norte',96.7,1610,0]
// Eje de la vía en metros locales [z,x].
const trazado15=[[-115,94.8],[13,94.1],[149,94.9],[270,95.4],[456,94.8],[597,99.7],[781,103.3],[849,105.4],[1156,112.6],[1293,107],[1420,101.5],[1623,94.8],[1727,91.6],[1878,83.7]]
function eje15(z,avenida=trazado15){
 const k=avenida.findIndex(([Z])=>Z>=z),[z0,x0]=avenida[k-1],[z1,x1]=avenida[k]
 return x0+(x1-x0)*(z-z0)/(z1-z0)
}
for(const [nombre,x,z,a,nivel=0] of comparar?casos:[...casos,norte,norte9,ruta15[0]]){
 const nueve=nombre===norte9[0],conducir=nueve||nombre===norte[0],viaje=nombre==='15'||conducir
 const real=viaje?(await import('./escena_autos.mjs')).prueba(false):null
 const p={x,z,a,nivel,aim:0}
 const vecinas=[...sectores.values()].filter(s=>Math.hypot(Math.max(0,Math.abs(x-s.x)-128),Math.max(0,Math.abs(z-s.z)-128))<(comparar?135:260)).map(s=>s.d)
 const auto=i=>({x:1e5,z:1e5,a:0,taxi:i%10<3,obj:{visible:false,rotation:{}}})
 const traffic=real?.traffic??Array.from({length:Number(process.env.COCHES_SIMULADOS||40)},(_,i)=>auto(i)),cars=real?.cars??[auto(88)]
 const m=p.movilidad=crearMovilidad(traffic,cars)
 for(let i=0;i<13;i++)m.ligeros.push({tipo:[1,4,7].includes(i)?'bike':'moto',ride:true,obj:{rotation:{z:0}},turno:i,espera:0})
 const ubicarAuto=(q,x,z,a)=>Object.assign(q,{x,z,a,nivel:offset94(x,z,a,q.subterraneo?-5.8:0)})
 const {registrar,estacionar,cabeAuto,calleCercana,bloqueo}=cargar(espacio,{murosSector,pasarPorPatio,obstaculosAutoSur,obstaculosAutoNorte,idEstacion,obstaculosEstacion,obstaculosObras,obstaculosMetro,excavado,offsetPaso,permitePaso,
  carriles,obstaculosParque,obstaculosEje93,obstaculosTorres,obstaculosAndino,obstaculosUnilago,obstaculosNoroccidente,
  traffic,cars,walls:[],obstacles:[],nearRoad:()=>[99,''],ubicarAuto,hueco94,offset94,permite94
 },'registrar,estacionar,cabeAuto,calleCercana,bloqueo')
 for(const [id,s] of sectores)registrar(id,s.d)
 if(!viaje)estacionar(p)
 const moveTraffic=real?.moveTraffic??(()=>{
  for(const q of traffic)if(!q.exterior)ubicarAuto(q,1e5,1e5,0)
 })
 const {zonaExterior,transito,rutaLigera,muestraLigera}=cargar(codigo,{pasoDeRuta,offsetPuente,traffic,cars,moveTraffic,mostrarAutos:()=>{},ubicarAuto,cabeAuto,enCarrilTM,offset94,
  ambulancias:[],darTurnos(){},acabarTurno(){},reiniciarTurnos(){},numeroCarriles,viasTransito94,permiteParqueoEnDosSentidos,prefiereCiclorruta:()=>false,rutaCiclo:()=>false,muestraCiclo:()=>false},comparar?'transito':'zonaExterior,transito,rutaLigera,muestraLigera')
 function simular15(dt){
  const fuera=zonaExterior(p.x,p.z)
  const cerca=fuera?[...sectores.values()].filter(s=>Math.hypot(Math.max(0,Math.abs(p.x-s.x)-128),Math.max(0,Math.abs(p.z-s.z)-128))<260).map(s=>s.d):null
  m.avanzar(p,dt)
  if(!fuera)moveTraffic(dt,p)
  transito(p,dt,cerca)
  circular(p,dt,fuera,rutaLigera,muestraLigera,bloqueo,()=>{},real.circuitoLigero)
 }
 if(conducir){
  // Por la calzada hacia el norte. Contar únicamente coches dentro de los
  // bordes de la 15 y con el mismo rumbo, incluso donde el eje se curva.
  const dt=1/20,velocidad=Number(process.env.KMH_NORTE||54)/3.6,franjas=Array(6).fill(0)
  const eje=z=>eje15(z,nueve?novena:trazado15)
  let contrario=0,pasos=0
  p.seat=cars[0];p.v=velocidad
  let vacio=0,maxVacio=0,moviles=0,laterales=0,cercano=Infinity
  for(let f=0;p.z>z-1350;f++){
   const prev=traffic.map(q=>q.obj.visible?[q.x,q.z]:null)
   p.a=Math.atan2(eje(p.z-2)-eje(p.z+2),4)
   p.z-=velocidad*dt*Math.cos(p.a)
   p.x=eje(p.z)+1.655
   pasos++
   ubicarAuto(p.seat,p.x,p.z,p.a)
   simular15(dt)
   let n=0
   for(const [i,q] of traffic.entries()){
    if(!q.obj.visible)continue
    const dx=q.x-p.x,dz=p.z-q.z,d=Math.hypot(dx,dz)
    if(f>0&&dx*Math.sin(p.a)+dz*Math.cos(p.a)>.5*d&&(!prev[i]||Math.hypot(q.x-prev[i][0],q.z-prev[i][1])>12))cercano=Math.min(cercano,d)
    if(d<110&&Math.abs(Math.cos(q.a-p.a))<.6)laterales++
    if(dz<=0||d>125||Math.abs(q.nivel)>1)continue
    const distancia=Math.abs(q.x-eje(q.z))*Math.cos(p.a),rumbo=Math.cos(q.a-p.a)
    if(distancia<30&&rumbo<-.9)contrario++
    if(distancia>5.4||rumbo<.9)continue
    n++
    if(q.marcha>1)moviles++
   }
   vacio=n?0:vacio+dt;maxVacio=Math.max(maxVacio,vacio)
   franjas[Math.min(5,Math.floor((z-p.z)/225))]+=n*velocidad*dt*Math.cos(p.a)/225
  }
  const media=n=>+(n/pasos).toFixed(2)
  console.log({nombre,velocidad,contrario:media(contrario),franjas:franjas.map(n=>+n.toFixed(2)),maxVacio,cercano,moviles:media(moviles),laterales:media(laterales)})
  if(process.env.REFERENCIA)continue
  assert.ok(franjas.every(n=>n>2)&&maxVacio<8,'Debe haber una fila por delante durante todo el recorrido')
  assert.ok(media(moviles)>2&&media(laterales)>(nueve?1:2),'Debe mantenerse el flujo del corredor y de sus transversales')
  assert.ok(cercano>=160,'No reponer coches visibles de cerca')
  continue
 }
 if(viaje){
  const franjas=Array(8).fill(0),dt=1/20,velocidad=Number(process.env.VELOCIDAD_15||5.25)
  assert.ok(velocidad>0&&velocidad<60)
  const pasan=Array(8).fill(0),flujo=Array(8).fill(0),detenidos=Array(8).fill(0)
  const pasosPorTipo={bike:0,moto:0}
  let ultimo=0,esperaMax=0,cruces=0,ligerosPasando=0,aparicionesLigeros=0
  let aparece=0,cercano=Infinity,vacio=0,maxVacio=0
  // Avanzar por el andén oriental.
  const longitud=1610-p.z
  for(let f=0;p.z<1610;f++){
   // Contar cruces frente al jugador además de la ocupación. Un carro
   // detenido en el semáforo no cuenta como un carro que pasó.
   const prevM=m.ligeros.map(q=>q.activo?[q.x,q.z]:null)
   const prev=traffic.map(q=>q.obj.visible?[q.x,q.z]:null)
   p.z+=velocidad*dt
   p.x=eje15(p.z)+6.4
   simular15(dt)
   const tramo=Math.floor((p.z+115)/230)
   for(const [j,q] of m.ligeros.entries()){
    if(!q.activo)continue
    const d=Math.hypot(q.x-p.x,q.z-p.z)
    if(!prevM[j]&&q.z-p.z>d*.5&&d<130&&f>3)aparicionesLigeros++
    if(prevM[j]&&prevM[j][1]>=p.z-velocidad*dt&&q.z<p.z&&q.marcha>1&&Math.abs(q.x-p.x)<18){ligerosPasando++;pasosPorTipo[q.tipo]++}
   }
   let n=0
   for(const [i,q] of traffic.entries()){
    if(!q.obj.visible)continue
    const dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz)
    if(prev[i]&&prev[i][1]>=p.z-velocidad*dt&&dz<0&&Math.abs(dx)<18&&Math.cos(q.a)>.75&&q.marcha>1&&Math.abs(q.z-prev[i][1])<5){
     pasan[tramo]++
     esperaMax=Math.max(esperaMax,f*dt-ultimo);ultimo=f*dt;cruces++
    }
    if(dz<0||dz<.5*d)continue
    if(f>0&&(!prev[i]||Math.hypot(q.x-prev[i][0],q.z-prev[i][1])>12)){
     cercano=Math.min(cercano,d)
     if(d<130){if(aparece<4)console.log('aparece',Math.round(p.z),Math.round(d),q.r);aparece++}
    }
    if(dz<175&&Math.abs(dx)<18&&Math.cos(q.a)>.75){
     n++
     if(q.marcha>1)flujo[tramo]+=dt*velocidad/Math.min(230,longitud-tramo*230)
     else detenidos[tramo]+=dt*velocidad/Math.min(230,longitud-tramo*230)
    }
   }
   vacio=n?0:vacio+dt;maxVacio=Math.max(maxVacio,vacio)
   franjas[tramo]+=n*velocidad*dt/Math.min(230,longitud-tramo*230)
  }
  esperaMax=Math.max(esperaMax,longitud/velocidad-ultimo)
  console.log(JSON.stringify({pasan,flujo:flujo.map(x=>+x.toFixed(1)),detenidos:detenidos.map(x=>+x.toFixed(1)),cruces,esperaMax,ligerosPasando,pasosPorTipo,aparicionesLigeros}))
  console.log({aparece,cercano,maxVacio,franjas:franjas.map(n=>+n.toFixed(2))})
  assert.equal(aparicionesLigeros,0)
  assert.equal(aparece,0)
  if(velocidad===2.41||velocidad===5.25){
   assert.ok(cruces>=160&&pasan.every(n=>n>0))
   assert.ok(esperaMax<45&&pasosPorTipo.bike>0&&pasosPorTipo.moto>0)
  }
  assert.ok(cercano>=160)
  assert.ok(maxVacio<15&&franjas.every(n=>n>0))
  continue
 }
 // SENALES_REALES=1 carga el sector y sus ocho vecinos con fachadas
 // y mobiliario. Comprobar el cruce por geometría, sin consultar q.hastaRojo.
 let dibujar,cruces=0,rojos=0
 if(process.env.SENALES_REALES==='1'){
  const scene=new T.Scene()
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const id=(Math.round(x/256)+i)+'_'+(Math.round((z+115)/256)+j)
   const g=await construirSector(id,i||j?1:2)
   const grupo=new T.Group()
   grupo.userData.semaforos=g.userData.semaforos
   scene.add(grupo)
  }
  dibujar=senales(T,scene,()=>0,m)
 }
 const recorrido=m.ligeros.map(()=>0)
 const ms=[],activos=[],cerca=[],aLaVista=[],moviendose=[],taxis=[],calles=[]
 const huella=process.env.HUELLA_TRANSITO==='1'?createHash('sha256'):null
 const poses=huella?new Float64Array(traffic.length*9):null
 let desaparecen=0,choques=0
 for(let f=0;f<1500;f++){
  const previo=traffic.map(q=>({x:q.x,z:q.z,a:q.a,visible:q.obj.visible}))
  const t=performance.now()
  m.avanzar(p,1/30)
  dibujar?.(p)
  transito(p,1/30,vecinas)
  if(dibujar)for(const [i,q] of traffic.entries()){
   const o=previo[i]
   if(!q.obj.visible||!o.visible||q.subterraneo||q.nivelRuta||Math.abs(q.nivel)>.7||Math.hypot(q.x-o.x,q.z-o.z)>1)continue
   for(const a of m.accesos){
    if(!a.cruce||a.u*Math.sin(o.a)-a.v*Math.cos(o.a)<.8)continue
    const dx=a.x-o.x,dz=a.z-o.z
    if(Math.abs(dx*a.v-dz*a.u)>a.ancho)continue
    const antes=dx*a.u+dz*a.v-2.24
    const ahora=(a.x-q.x)*a.u+(a.z-q.z)*a.v-2.24
    if(antes>=-1e-5&&ahora< -1e-5){
     cruces++
     if(fase(m.reloj,a.cruce,a.principal)===0)rojos++
    }
   }
  }
  if(!comparar)circular(p,1/30,true,rutaLigera,muestraLigera,bloqueo,q=>{recorrido[q.turno]+=q.marcha/30},null,f<3)
  ms.push(performance.now()-t)
  if(huella){
   let i=0
   for(const q of traffic){
    poses[i++]=q.x;poses[i++]=q.z;poses[i++]=q.a;poses[i++]=q.nivel;poses[i++]=q.marcha??0
    poses[i++]=q.nivelRuta??0;poses[i++]=Number(q.obj.visible)
    poses[i++]=Number(q.exterior);poses[i++]=Number(q.subterraneo)
   }
   huella.update(poses)
  }
  const presentes=traffic.filter(q=>q.obj.visible)
  if(f<45)continue
  activos.push(presentes.length)
  cerca.push(presentes.filter(q=>(q.x-x)**2+(q.z-z)**2<90**2).length)
  aLaVista.push(presentes.filter(q=>{
   const dx=q.x-x,dz=q.z-z
   return dx*Math.sin(a)-dz*Math.cos(a)>.66*Math.hypot(dx,dz)&&Math.hypot(dx,dz)<120
  }).length)
  moviendose.push(presentes.filter(q=>{
   const o=previo[traffic.indexOf(q)]
   return o.visible&&Math.hypot(q.x-o.x,q.z-o.z)>.025
  }).length)
  taxis.push(presentes.filter(q=>q.taxi&&Math.hypot(q.x-x,q.z-z)<90).length)
  if(f%30===0)calles.push(new Set(presentes.filter(q=>Math.hypot(q.x-x,q.z-z)<115).map(q=>calleCercana(q.x,q.z)[1])).size)
  for(let i=0;i<traffic.length;i++){
   const q=traffic[i],o=previo[i]
   if(o.visible&&!q.obj.visible&&(o.x-x)*Math.sin(a)-(o.z-z)*Math.cos(a)>.55*Math.hypot(o.x-x,o.z-z))desaparecen++
   if(f%7===0&&q.obj.visible&&cabeAuto(q.x,q.z,q.a,q))choques++
  }
 }
 const media=a=>Math.round(a.reduce((s,n)=>s+n,0)/a.length*10)/10
 const resultado={nombre,activos:media(activos),cerca:media(cerca),aLaVista:media(aLaVista),moviendose:media(moviendose),taxis:media(taxis),calles:media(calles),
  desaparecen,choques,recorrido:recorrido.map(Math.round),semaforos:m.cruces.length-2,p95Ms:Number(ms.sort((a,b)=>a-b)[Math.floor(ms.length*.95)].toFixed(3))}
 resultado.p99Ms=+ms[Math.floor(ms.length*.99)].toFixed(3)
 if(huella)resultado.huella=huella.digest('hex')
 if(!comparar&&nombre==='Límite del Chicó'){
  p.x=368
  const frente=traffic.filter(q=>q.obj.visible&&q.x-p.x>.66*Math.hypot(q.x-p.x,q.z-p.z))
   .map(q=>({q,x:q.x,z:q.z}))
  assert.ok(frente.length>=4)
  transito(p,1/30,null)
  for(const {q,x,z} of frente)assert.ok(q.obj.visible&&Math.hypot(q.x-x,q.z-z)<.6)
  resultado.conservadosAlCruzar=frente.length
 }
 if(dibujar){
  console.log({nombre,accesos:m.accesos.length-2,cruces,rojos})
  if(!nivel)assert.ok(cruces>0,'Sin pasos observados en '+nombre)
  assert.equal(rojos,0,nombre)
 }
 resultados.push(resultado)
 console.log(resultado)
}
if(!comparar)for(const {nombre,activos,cerca,aLaVista,moviendose,calles,desaparecen,choques} of resultados){
 // En Andino la Carrera 12 contaba más porque la mitad de sus carros estaban varados: ahora pasan de largo.
 assert.ok(activos>=24&&cerca>=8&&aLaVista>=1&&moviendose>=12&&calles>=2.5,nombre)
 assert.equal(desaparecen,0,nombre)
 assert.equal(choques,0,nombre)
}
}finally{await limpiar()}
