// node source/prueba_glorieta63.mjs
// Glorieta de la Calle 63 con Carrera 50: sentido del anillo, continuidad de
// entradas y salidas, ocho semáforos con su acceso y tráfico sin bloqueo.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {numeroCarriles} from '../dist/demarcacion.js'
import {pasoDeRuta} from '../dist/desniveles.js'
import {offsetPuente} from '../dist/viaductos.js'
import {offset94} from '../dist/hundido.js'
import {viasTransito94} from '../dist/sentidos94.js'
import {crearMovilidad,fase} from '../dist/movilidad.js'
import {senales} from '../dist/semaforos.js'
import {controles63} from '../dist/glorieta63.js'
import {preparar} from './prueba_carga.mjs'
const {hypot,sin,cos}=Math,cx=-1855,cz=3910
const codigo=readFileSync(new URL('../dist/transito.js',import.meta.url),'utf8').replace(/^import .*$/gm,'').replace(/^export /gm,'')
const {T,cargar,construirSector,limpiar}=await preparar()
try{
 const {abrir}=await cargar('ciudad'),datos=[],scene=new T.Scene()
 for(const id of ['-8_15','-7_15','-8_16','-7_16']){
  datos.push(abrir(JSON.parse(gunzipSync(readFileSync(new URL('../dist/ciudad/urbana/'+id+'.bin',import.meta.url)))),id))
  scene.add(await construirSector(id,1))
 }
 const traffic=Array.from({length:26},()=>({x:1e5,z:1e5,a:0,exterior:true,obj:{visible:false,rotation:{}},contorno:{largo:2.24,centro:0}}))
 const deps={pasoDeRuta,offsetPuente,offset94,traffic,cars:[],numeroCarriles,viasTransito94,ubicarAuto:(q,x,z,a)=>Object.assign(q,{x,z,a,nivel:0}),
  enCarrilTM:()=>false,cabeAuto:()=>false,ambulancias:[],darTurnos(){},acabarTurno(){},reiniciarTurnos(){},permiteParqueoEnDosSentidos:()=>false,moveTraffic(){},mostrarAutos(){}}
 const red=new Function(...Object.keys(deps),codigo+';return {transito,construir,nodos:()=>nodos,ruta,circulando}')(...Object.values(deps))
 red.construir(datos)

 // El anillo es un solo ciclo antihorario visto desde arriba (z crece al sur).
 const nodo=(x,z)=>[...red.nodos().values()].find(n=>hypot(n.x-x,n.z-z)<.2)
 const enAnillo=s=>s.nombre==='Vía local'&&hypot((s.a.x+s.b.x)/2-cx,(s.a.z+s.b.z)/2-cz)<70
 const inicio=nodo(-1912.6,3928.3);let n=inicio,area=0,pasos=0
 do{
  const s=n.salidas.filter(enAnillo)
  assert.equal(s.length,1,`Una sola continuación por el anillo en ${n.x},${n.z}`)
  assert.equal(n.entradas.filter(enAnillo).length,1)
  area+=n.x*s[0].b.z-s[0].b.x*n.z;n=s[0].b;pasos++
 }while(n!==inicio&&pasos<200)
 assert.equal(n,inicio);assert.ok(area<0,'Antihorario');assert.ok(-area/2>6000)
 // Tres entradas llegan al anillo y tres salidas lo dejan.
 for(const [x,z,entra] of [[-1912.6,3928.3,1],[-1819,3950.4,1],[-1811.8,3867.1,1],[-1887.9,3953.9,0],[-1794.3,3921,0],[-1906.8,3885.4,0]]){
  const b=nodo(x,z),fuera=l=>l.filter(s=>!enAnillo(s)).length
  assert.deepEqual([fuera(b.entradas),fuera(b.salidas)],entra?[1,0]:[0,1],`Boca ${x},${z}`)
 }

 // Cada semáforo tiene su línea sobre la calzada y en el sentido que regula.
 const p={x:cx,z:cz,a:0,aim:0},m=p.movilidad=crearMovilidad(traffic,[])
 m.reconstruir(red.nodos());m.avanzar(p,0)
 const dibujar=senales(T,scene,()=>0,m);dibujar(p)
 const lineas=controles63.map(([x,z,cruce,principal,nombre])=>{
  const l=m.accesos.filter(a=>a.origen&&hypot(a.origen[0]-x,a.origen[1]-z)<.3)
  assert.equal(l.length,1,nombre)
  assert.deepEqual(l[0].cruce,cruce);assert.equal(l[0].principal,principal)
  let mejor=9
  for(const o of red.nodos().values())for(const s of o.salidas){
   const t=(l[0].x-o.x)*s.u+(l[0].z-o.z)*s.v
   if(t>-.5&&t<s.l+.5&&s.u*l[0].u+s.v*l[0].v>.9)mejor=Math.min(mejor,Math.abs((l[0].x-o.x)*s.v-(l[0].z-o.z)*s.u))
  }
  assert.ok(mejor<1,`${nombre}: línea fuera de su calzada (${mejor})`)
  return {...l[0],nombre,pasan:0,rojos:0}
 })
 assert.equal(m.accesos.filter(a=>a.cruce&&hypot(a.x-cx,a.z-cz)<110).length,8,'Ningún semáforo de más')
 for(let t=0;t<46;t++)assert.ok(!fase(t,controles63[0][2],true)||!fase(t,controles63[0][2],false))

 // Cuatro minutos de tráfico: nadie en rojo, todos avanzan.
 const quieto=new Map();let peor=0,contravia=0
 for(let f=0;f<2400;f++){
  const antes=traffic.map(q=>[q.x,q.z])
  m.avanzar(p,.1);dibujar(p);red.transito(p,.1,datos)
  traffic.forEach((q,i)=>{
   if(!q.obj.visible||hypot(q.x-antes[i][0],q.z-antes[i][1])>4){quieto.delete(q);return}
   const [X,Z]=antes[i],r=hypot(q.x-cx,q.z-cz)
   if(r<62&&q.marcha>1&&(q.x-cx)*-cos(q.a)-(q.z-cz)*sin(q.a)>0)contravia++
   for(const l of lineas){
    // La trompa puede quedar unos centímetros sobre la línea en la curva.
    const d=(x,z)=>(l.x-x)*l.u+(l.z-z)*l.v-2.24+.3
    if(d(X,Z)>=0&&d(q.x,q.z)<0&&Math.abs((l.x-q.x)*l.v-(l.z-q.z)*l.u)<l.ancho&&sin(q.a)*l.u-cos(q.a)*l.v>.8){
     l.pasan++;if(!fase(m.reloj,l.cruce,l.principal))l.rojos++
    }
   }
   const t=q.marcha>.3||r>75?0:(quieto.get(q)??0)+.1
   quieto.set(q,t);peor=Math.max(peor,t)
  })
 }
 console.log(lineas.map(l=>`${l.nombre}: ${l.pasan}`).join(' · '),{peorEspera:+peor.toFixed(1),contravia})
 assert.equal(contravia,0,'Carros en contravía')
 assert.ok(lineas.every(l=>!l.rojos),'Alguien pasó en rojo')
 assert.ok(lineas.every(l=>l.pasan>=8),'Hay un acceso sin tráfico')
 assert.ok(peor<46,'Fila detenida más de un ciclo dentro de la glorieta')
}finally{await limpiar()}
