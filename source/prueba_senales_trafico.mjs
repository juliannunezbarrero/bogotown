import {numeroCarriles} from '../dist/demarcacion.js'
// node source/prueba_senales_trafico.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {enCarrilTM} from '../dist/carrilTM.js'
import {crearMovilidad,fase,planSemaforo,verdePeatonal} from '../dist/movilidad.js'
import {senales,semaforo} from '../dist/semaforos.js'
import {pasoDeRuta} from '../dist/desniveles.js'
import {offsetPuente} from '../dist/viaductos.js'
import {offset94} from '../dist/hundido.js'
import {viasTransito94} from '../dist/sentidos94.js'
import {preparar} from './prueba_carga.mjs'

for(const [e,esperados] of [[{},[16,10,36]],[{avenida:true},[22,14,46]],[{peatonal:true},[16,10,48]]]){
 e.desfase=7
 const {ciclo}=planSemaforo(e)
 const verdes=[0,0],ambar=[0,0]
 for(let t=0;t<ciclo;t++){
  for(const i of [0,1]){
   const c=fase(t,e,!!i)
   if(c===2)verdes[i]++
   if(c===1)ambar[i]++
   if(c)assert.equal(fase(t,e,!i),0)
   if(verdePeatonal(t,e,!!i)>0)assert.equal(c,0)
   if(c===2&&fase(t-1,e,!!i)!==2)for(const s of [1,2]){
    assert.equal(fase(t+ciclo-s,e,false),0)
    assert.equal(fase(t+ciclo-s,e,true),0)
   }
  }
 }
 assert.deepEqual([...verdes.reverse(),ciclo],esperados)
 assert.deepEqual(ambar,[3,3])
}
// Un amarillo próximo no debe tapar un rojo más adelante, en ningún orden.
for(const invertir of [false,true]){
 const m=crearMovilidad([],[])
 for(const z of [0,-13])m.accesos.push({x:500,z,u:0,v:-1,ancho:4,principal:true,
  cruce:{x:500,z,desfase:z?22:16}})
 if(invertir)m.accesos.reverse()
 const q={x:500,z:5.24,a:0,marcha:9}
 m.regular(q)
 assert.equal(q.hastaRojo,16)
 const lento={x:500,z:5.24,a:0,marcha:2}
 m.regular(lento)
 assert.equal(lento.hastaRojo,3)
 m.avanzar(q,2.95)
 const tarde={x:500,z:5.24,a:0,marcha:9}
 m.regular(tarde)
 assert.equal(tarde.hastaRojo,3)
}
const codigo=readFileSync(new URL('../dist/transito.js',import.meta.url),'utf8')
 .replace(/^import .*$/gm,'').replace(/^export /gm,'')
const {T,cargar,construirSector,limpiar}=await preparar()
let detenidos=0,arranques=0
try{
 // Dos accesos al norte sobre una avenida, separados por 160 metros.
 // El segundo da el mismo color a una fila que tarda 20 s en llegar.
 {
  const scene=new T.Scene(),g=new T.Group(),m=crearMovilidad([],[])
  const caras=g.userData.semaforos=[],p={x:500,z:1500}
  for(const z of [1580,1420]){
   semaforo({face(){},box(){},rod(){}},506.06,z,1,0,{r:5.18,clase:1,u:0,v:-1,unico:true},[],2,caras)
  }
  scene.add(g)
  m.avanzar(p,0);senales(T,scene,()=>0,m)(p)
  const [a,b]=m.accesos.filter(a=>a.cruce)
  assert.notEqual(a.cruce,b.cruce)
  for(let t=0;t<46;t++)assert.equal(fase(t,a.cruce,true),fase(t+20,b.cruce,true))
 }
 // La misma red y el integrador del juego. Aislar sólo los obstáculos externos.
 for(const hz of [20,30,60,120])for(const bus of [false,true])for(const cerca of [false,true]){
  const q={x:1e5,z:1e5,exterior:true,obj:{visible:false,rotation:{}},contorno:{largo:bus?6.2:2.24,centro:bus?.8:0}}
  if(bus)q.bus={servicio:'dual'}
  const deps={pasoDeRuta,offsetPuente,offset94,traffic:[q],cars:[],numeroCarriles,viasTransito94,ubicarAuto:(q,x,z,a)=>Object.assign(q,{x,z,a,nivel:0}),
   enCarrilTM:()=>false,cabeAuto:()=>false,ambulancias:[],darTurnos(){},acabarTurno(){},reiniciarTurnos(){},permiteParqueoEnDosSentidos:()=>false,moveTraffic(){},mostrarAutos(){}}
  const red=new Function(...Object.keys(deps),codigo+';return {limpiarTransito,simular,colocar,construir,nodos:()=>nodos}')(...Object.values(deps))
  const datos=[[[[518,2,'Avenida Carrera 7',[[500,90],[500,0],[500,-280]],1],
                [360,1,'Calle 90',[[410,0],[500,0],[580,0]],1]]]]
  red.limpiarTransito(q);red.construir(datos)
  const m=crearMovilidad([q],[]),p={x:525,z:20,a:0,movilidad:m}
  m.reconstruir(red.nodos(),()=>true);m.avanzar(p,0)
  const e=m.cruces.at(-1)
  assert.equal(e.entradas.length,2)
  const scene=new T.Scene(),g=new T.Group()
  const caras=g.userData.semaforos=[]
  semaforo({face(){},box(){},rod(){}},506.06,8,1,0,{r:5.18,clase:2},[],2,caras)
  scene.add(g)
  const dibujar=senales(T,scene,()=>0,m)
  m.avanzar(p,(26-e.desfase+46)%46);dibujar(p)
  assert.equal(fase(m.reloj,e,true),0)
  const accesos=m.accesos.filter(a=>a.cruce===e)
  assert.equal(accesos.length,2,'Completar sólo el sentido ausente')
  const linea=accesos.find(a=>a.principal)
  const frente=q.contorno.largo-q.contorno.centro
  const s=[...red.nodos().values()][0].salidas[0]
  assert.ok(red.colocar(q,p,{s,d:90-linea.z-frente-(cerca?.14:24)}))
  let parado=false,paso=false
  for(let f=0;f<hz*28;f++){
   m.avanzar(p,1/hz);dibujar(p)
   red.simular(p,1/hz,datos)
   if(!fase(m.reloj,e,true)){
    assert.ok(q.z-frente>=linea.z-1e-5,'La trompa rebasó la línea en rojo')
    if(!q.marcha&&q.z-frente<linea.z+.1)parado=true
   }
   if(q.z-frente<linea.z-.01){paso=true;assert.equal(fase(m.reloj,e,true),2);break}
  }
  assert.ok(parado&&paso,'Debe detenerse y volver a arrancar')
  detenidos+=Number(parado);arranques+=Number(paso)
  // El mismo poste junto a la calzada opuesta o al puente no debe frenarlos.
  m.avanzar(p,26)
  for(const cambio of [{nivel:6},{nivelRuta:-1},{subterraneo:true},{x:510},{a:Math.PI}]){
   assert.equal(m.regular({x:500,z:15,a:0,...cambio}),Infinity)
  }
 }
 // La 80 con 24 tiene dos nodos separados por 37 m y cuatro entradas.
 // Los giros de los conectores se regulan aparte.
 {
  const {abrir}=await cargar('ciudad'),datos=[],scene=new T.Scene()
  const deps={traffic:[],cars:[],numeroCarriles,viasTransito94,enCarrilTM,ambulancias:[],darTurnos(){},acabarTurno(){},reiniciarTurnos(){},permiteParqueoEnDosSentidos:()=>false}
  const red=new Function(...Object.keys(deps),codigo+';return {construir,nodos:()=>nodos}')(...Object.values(deps))
  const p={x:-643.44,z:1347.17},m=crearMovilidad([],[])
  for(const id of ['-3_6','-2_6','-3_5','-2_5']){
   const archivo=new URL('../dist/ciudad/'+id+'.bin',import.meta.url)
   datos.push(abrir(JSON.parse(gunzipSync(readFileSync(archivo))),id))
   scene.add(await construirSector(id,1))
  }
  red.construir(datos);m.reconstruir(red.nodos());m.avanzar(p,0)
  senales(T,scene,()=>0,m)(p)
  const entradas=m.accesos.filter(a=>a.cruce&&a.ancho>=3.5&&Math.hypot(a.x-p.x,a.z-p.z)<60)
  assert.equal(entradas.length,4,'Un solo semáforo por entrada en la 80 con 24')
  assert.ok(entradas.every(a=>a.origen&&a.cruce===entradas[0].cruce))
  assert.deepEqual(entradas.map(a=>a.principal?Math.sign(a.u):2*Math.sign(a.v)).sort((a,b)=>a-b),[-2,-1,1,2])
 }
 for(const id of ['0_2','0_6']){
  const g=await construirSector(id,2),scene=new T.Scene(),m=crearMovilidad([],[])
  const p={x:95,z:id==='0_2'?445:1428}
  const caras=g.userData.semaforos
  const i=caras.findIndex((t,k)=>k%7===4&&t===(id==='0_2'?3:5))
  assert.ok(i>=4,'Falta la cara animada de '+id)
  scene.add(g)
  const dibujar=senales(T,scene,()=>0,m),luces=scene.children.at(-1)
  const cambios=new Set()
  for(let t=0;t<48;t++){
   m.avanzar(p,1);dibujar(p)
   const j=(i-4)/7*3
   if(id==='0_2'){
    const cara=luces.geometry.attributes.celda.array.slice(j,j+3).indexOf(0)
    cambios.add(cara)
    const limite=m.regular({x:94.8,z:452.57,a:0,marcha:0})
    if(cara!==2)assert.equal(limite,0)
    else assert.equal(limite,Infinity)
   }else{
    const color=new T.Color();luces.getColorAt(j+1,color)
    cambios.add(color.getHex())
   }
  }
  assert.equal(cambios.size,id==='0_2'?3:2)
  scene.remove(g);dibujar(p)
  assert.ok(!m.accesos.some(a=>a.cruce),'Eliminar las líneas al retirar el sector')
 }
 console.log({detenidos,arranques,sectores:['Virrey','Unilago']})
}finally{await limpiar()}
