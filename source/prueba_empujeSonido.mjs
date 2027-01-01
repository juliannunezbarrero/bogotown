// Empujar un carro suena a un choque, no a uno cada tercio de segundo. Conduce con control.js y choques.js y cuenta
// los golpes con la misma regla de juego.js.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const leer=async n=>(await readFile(new URL('../dist/'+n,import.meta.url),'utf8')).replace(/^import .*$/gm,'').replace(/^export \{.*$/gm,'').replace(/^export /gm,'')
const regla=(await leer('juego.js')).match(/p\.impacto>([\d.]+)&&now-ultimoChoque>(\d+)/)
assert.ok(regla,'juego.js decide cuándo suena un choque')
const minimo=+regla[1],pausa=+regla[2]
const choques=await leer('choques.js'),control=await leer('control.js')

function conducir({carro={},autos=[],arboles=[],dt=1/60,dura=10}){
 const auto=q=>({x:0,z:0,a:0,salud:100,obj:{visible:true,rotation:{x:0,z:0},scale:{x:1,z:1}},...q})
 const c=auto(carro),cars=[c,...autos.map(auto)],nada=()=>0
 // Los huecos de la calle no entran aquí: sin nada enlazado la calzada es lisa (suspension.js).
 const deps={cars,traffic:[],rides:[],ubicarAuto(q,x,z,a){q.x=x;q.z=z;q.a=a},cierre:{},chocaCuerpo:nada,chocaPilar:nada,
  bloqueo:(x,z,r)=>+arboles.some(o=>Math.hypot(x-o.x,z-o.z)<r+.25),calleCercana:()=>[0,''],poseRide:nada,devolverPiloto:nada,
  sentirHuecos:nada,soltarHuecos:nada}
 const {actor:p,step}=new Function(...Object.keys(deps),`const {conducir,inercia,detenerGolpe}=(()=>{${choques};return {conducir,inercia,detenerGolpe}})()
  const blocked=bloqueo;${control};return {actor,step}`)(...Object.values(deps))
 Object.assign(p,{x:0,z:0,a:0,v:0,seat:c})
 const piso={offset:0,permiteAuto:()=>true},golpes=[],pasos=Math.ceil(dt/.016)
 let ultimo=-1000
 for(let t=0;t<dura;t+=dt){
  for(let i=0;i<pasos;i++)step(dt/pasos,1,0,false,false,piso)
  if(p.impacto>minimo&&t*1000-ultimo>pausa){ultimo=t*1000;golpes.push(p.impacto)}
  p.impacto=0
 }
 return {golpes,p,cars}
}

const modelos={cupé:{sport:true},sedán:{real:'mazda3'},camioneta:{suv:true,real:'fortuner'},taxi:{taxi:true}}
for(const [nombre,carro] of Object.entries(modelos))for(const dt of [1/120,1/60,1/30]){
 const {golpes,p,cars}=conducir({carro,autos:[{z:-6}],dt})
 assert.equal(golpes.length,1,`${nombre} a ${Math.round(1/dt)} cuadros: ${golpes.length} golpes al empujar un carro diez segundos`)
 assert.ok(p.v>8&&cars[1].z< -50,nombre+' sigue empujando')
}
// Lo que sí es otro choque se sigue oyendo: un segundo carro más adelante, o el árbol donde termina el empuje.
const otro=conducir({carro:modelos.cupé,autos:[{z:-6},{z:-60}]}).golpes
assert.equal(otro.length,2,'el segundo carro suena')
const arbol=conducir({carro:modelos.cupé,autos:[{z:-6}],arboles:[{x:-.6,z:-60}]}).golpes
assert.equal(arbol.length,2,'el árbol suena');assert.ok(arbol[1]>10,'con la velocidad que traía')
// Contra algo que no cede, el golpe es uno solo aunque siga el acelerador.
assert.equal(conducir({carro:modelos.cupé,arboles:[{x:-.5,z:-4.5}]}).golpes.length,1)
console.log('Empujar: un golpe por choque en '+Object.keys(modelos).length+' carros')
