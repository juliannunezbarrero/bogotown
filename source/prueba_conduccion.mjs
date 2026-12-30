// node source/prueba_conduccion.mjs
// Media vuelta al fondo de una ciega y turnos en la esquina: nadie se sale de la calzada, se toca ni se queda.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {cierre} from '../dist/calzadaCerrada.js'
import {numeroCarriles} from '../dist/demarcacion.js'
import {crearMovilidad} from '../dist/movilidad.js'
import * as conduccion from '../dist/conduccion.js'
const {abs,sin,cos,hypot,PI}=Math
for(const [ancho,x] of [[2.2,1.03],[2.38,1.21],[3.6,2.18],[5,2.18]]){
 const m=conduccion.mediaVuelta({x,z:0,a:0},{x:0,z:0,u:0,v:-1},ancho),[X,,a]=m.poses.at(-1)
 assert.ok(abs(cos(a)+1)<.01&&X<0,'Termina de regreso y en el otro carril')
 assert.ok(m.poses.some(p=>p[3]<0)&&m.avance<4.5)
 for(const [i,p] of m.poses.entries())if(i)assert.ok(hypot(p[0]-m.poses[i-1][0],p[1]-m.poses[i-1][1])<.2&&abs(p[2]-m.poses[i-1][2])<.05,'Sin saltos')
 // Los ejes de las ruedas, a 1,3 m del centro, quedan sobre la calzada.
 for(const [px,,g] of m.poses)for(const e of [-1.3,1.3])for(const w of [-.8,.8])assert.ok(abs(px+sin(g)*e+cos(g)*w)<=Math.max(ancho,2.05)+.35,'Rueda en el andén, ancho '+ancho)
}
const codigo=(await readFile(new URL('../dist/transito.js',import.meta.url),'utf8')).replace(/^import .*$/gm,'').replace(/^export /gm,'').replace(/^import\('.\/conduccion.*$/m,'media=conduccion')
function red(vias,n,parqueo){
 const traffic=Array.from({length:n},()=>({x:1e5,z:1e5,a:0,nivel:0,exterior:true,obj:{visible:false,rotation:{}},contorno:{largo:2.24,ancho:.96,centro:0}}))
 const deps={conduccion,cierre,traffic,cars:[],numeroCarriles,viasTransito94:d=>d.flat(),ubicarAuto:(q,x,z,a)=>Object.assign(q,{x,z,a}),enCarrilTM:()=>false,cabeAuto:()=>false,ambulancias:[],darTurnos(){},acabarTurno(){},reiniciarTurnos(){},permiteParqueoEnDosSentidos:()=>parqueo,moveTraffic(){},mostrarAutos(){},offsetPuente:()=>0,pasoDeRuta:()=>0,offset94:()=>0}
 const r=new Function(...Object.keys(deps),codigo+';return {construir,circulando,ruta,incorporar,transito,nodos:()=>nodos}')(...Object.values(deps))
 return {...r,traffic,datos:[vias]}
}
const via=(nombre,...r)=>[360,0,nombre,r,0,null,0]
// Los carros en ruta desde el principio de cada calle; el jugador mira desde un puente.
function correr(vias,salidas,seg,parqueo=false){
 const t=red(vias,salidas.length,parqueo),p={x:400,z:0,a:-PI/2,aim:0,nivel:50}
 p.movilidad=crearMovilidad(t.traffic,[]);t.construir(t.datos);t.transito(p,1/30,t.datos)
 for(const q of t.circulando.keys())t.circulando.delete(q)
 salidas.forEach(([x,z,d],i)=>{
  const n=[...t.nodos().values()].find(n=>n.x===x&&n.z===z),r=t.ruta(n.salidas[0],d,i+1),q=t.traffic[i]
  Object.assign(r,{tipo:0,vel:8,v:0});t.incorporar(q,r);q.x=n.x+n.salidas[0].u*d;q.z=n.z+n.salidas[0].v*d;q.a=Math.atan2(n.salidas[0].u,-n.salidas[0].v);q.obj.visible=true
 })
 const quietos=new Map();let vueltas=new Set(),peor=0
 for(let f=0;f<30*seg;f++){
  const antes=t.traffic.map(q=>[q.x,q.z]);p.movilidad.avanzar(p,1/30);t.transito(p,1/30,t.datos)
  for(const [i,q] of t.traffic.entries()){
   const r=t.circulando.get(q);if(!r)continue
   if(r.vuelta)vueltas.add(q)
   if(f&&hypot(antes[i][0]-q.x,antes[i][1]-q.z)<1e3)assert.ok(hypot(antes[i][0]-q.x,antes[i][1]-q.z)<1.2,'Salto')
   quietos.set(q,r.v<.3?(quietos.get(q)||0)+1/30:0);peor=Math.max(peor,quietos.get(q))
   for(const o of t.traffic)if(o!==q&&t.circulando.has(o))assert.ok(hypot(o.x-q.x,o.z-q.z)>1.5,'Uno encima de otro')
  }
 }
 return {vueltas:vueltas.size,peor,quedan:t.circulando.size}
}
// Cuatro carros en fila entran a una ciega de 120 m y todos salen.
const ciega=correr([via('Avenida',[300,-200],[300,0],[300,200]),via('Ciega',[300,0],[180,0])],[[300,200,20],[300,200,34],[300,200,48],[300,200,62]],50)
assert.ok(ciega.peor<15,'Nadie se queda parado en la avenida: '+ciega.peor)
const fondo=correr([via('Ciega',[340,0],[220,0])],[[340,0,20],[340,0,34],[340,0,48],[340,0,62]],70)
assert.equal(fondo.vueltas,4,'Los cuatro se devuelven');assert.ok(fondo.peor<30,'Espera al fondo: '+fondo.peor)
// Codo cerrado de 105°, como la 9 con 192: se dobla.
const codo=correr([via('Novena',[300,-100],[300,0]),via('192',[300,0],[203.4,-25.9])],[[300,-100,20],[300,-100,34],[300,-100,48],[203.4,-25.9,20],[203.4,-25.9,34]],60)
assert.ok(codo.peor<20,'Codo trancado: '+codo.peor)
// Cruce de cuatro bocas con carros por todas.
const bocas=[via('Calle',[200,0],[300,0],[400,0]),via('Carrera',[300,-100],[300,0],[300,100])]
const entradas=[[200,0,20],[200,0,50],[400,0,20],[400,0,50],[300,-100,20],[300,-100,50],[300,100,20],[300,100,50]]
const cruce=correr(bocas,entradas,90)
assert.ok(cruce.peor<25,'Cruce trancado: '+cruce.peor)
// Con una orilla parqueada se circula por el centro: el que espera no puede tapar la salida.
const angosto=correr(bocas,entradas,90,true)
assert.ok(angosto.peor<30,'Cruce angosto trancado: '+angosto.peor)
console.log({ciega,fondo,codo,cruce,angosto})
