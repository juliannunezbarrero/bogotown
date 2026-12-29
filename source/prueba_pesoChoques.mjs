// En un choque entre carros cuenta el peso, y pegar por fuera del centro hace girar a los dos.
// Conduce con control.js y choques.js de verdad y mide con qué velocidad y rumbo sale cada uno.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const leer=async n=>(await readFile(new URL('../dist/'+n,import.meta.url),'utf8')).replace(/^import .*$/gm,'').replace(/^export \{.*$/gm,'').replace(/^export /gm,'')
const choques=await leer('choques.js'),control=await leer('control.js'),{abs,hypot,max,PI}=Math

function chocar({carro={},autos,muro=()=>0,v=14,cuadros=60,dura=3,freno=false,antes=()=>{}}){
 const auto=q=>({x:0,z:0,a:0,salud:100,obj:{visible:true,rotation:{x:0,z:0},scale:{x:1,z:1}},...q})
 const c=auto(carro),otros=autos.map(auto),cars=[c,...otros],nada=()=>0
 const deps={cars,traffic:[],rides:[],ubicarAuto(q,x,z,a){q.x=x;q.z=z;q.a=a},cierre:{},chocaCuerpo:nada,chocaPilar:nada,
  bloqueo:muro,calleCercana:()=>[0,''],poseRide:nada,devolverPiloto:nada}
 const {actor:p,step,contacto}=new Function(...Object.keys(deps),`const {conducir,inercia,detenerGolpe,contacto}=(()=>{${choques};return {conducir,inercia,detenerGolpe,contacto}})()
  const blocked=bloqueo;${control};return {actor,step,contacto}`)(...Object.values(deps))
 const piso={offset:0,permiteAuto:()=>true},rumbos=otros.map(q=>q.a)
 Object.assign(p,{x:0,z:0,a:0,v:0,seat:c});step(0,0,0,false,false,piso);p.v=v;antes(p)
 let queda=null,sale=0,metido=0
 const golpes=[]
 for(let i=0;i<dura*cuadros;i++){
  p.impacto=0;step(1/cuadros,0,0,freno&&queda!==null,false,piso)
  if(p.impacto>1)golpes.push({t:i/cuadros,fuerza:p.impacto})
  const s=hypot(otros[0].vxGolpe||0,otros[0].vzGolpe||0)
  if(s&&queda===null)queda=p.v
  sale=max(sale,s)
  for(let i=0;i<cars.length;i++)for(const q of cars.slice(i+1))metido=max(metido,contacto(cars[i],cars[i].x,cars[i].z,cars[i].a,q,q.x,q.z)?.d||0)
 }
 return {golpes,queda,sale,metido,giro:p.a,giros:otros.map((q,i)=>q.a-rumbos[i]),otros,p}
}
const picanto={real:'picanto3'},fortuner={real:'fortuner',suv:true},bus={bus:true,contorno:{ancho:1.25,largo:5.5,centro:0,eje:4.2}}

test('el liviano se frena más y el pesado sale más despacio',()=>{
 for(const [liviano,pesado,z] of [[picanto,fortuner,-8],[picanto,bus,-12]]){
  const sube=chocar({carro:liviano,autos:[{...pesado,z}]}),baja=chocar({carro:pesado,autos:[{...liviano,z}]})
  assert.ok(baja.queda>sube.queda*1.3,`el que pega queda a ${sube.queda.toFixed(1)} si es liviano y a ${baja.queda.toFixed(1)} si es pesado`)
  assert.ok(baja.sale>sube.sale*1.6,`el golpeado sale a ${sube.sale.toFixed(1)} si es pesado y a ${baja.sale.toFixed(1)} si es liviano`)
 }
 assert.ok(chocar({carro:picanto,autos:[{...bus,z:-12}]}).sale<3,'un carro pequeño apenas mueve un bus')
})
test('dos carros iguales de frente chocan como antes',()=>{
 const {queda,sale,giro,giros}=chocar({autos:[{z:-8}]})
 assert.ok(abs(queda/13.2-.68)<.03,'pierde el 32 %: '+queda)
 assert.ok(abs(sale/13.2-.74)<.03,'el otro se lleva el 74 %: '+sale)
 assert.ok(abs(giro)<.001&&abs(giros[0])<.001,'por el centro nadie gira')
})
test('pegar con la esquina hace girar a los dos, hacia el lado que toca',()=>{
 const der=chocar({autos:[{z:-8,x:.9}]}),izq=chocar({autos:[{z:-8,x:-.9}]})
 assert.ok(der.giro>.2&&der.giros[0]>.5,`${der.giro} ${der.giros}`)
 assert.ok(abs(der.giro+izq.giro)<.02&&abs(der.giros[0]+izq.giros[0])<.02,'es simétrico')
 // Atravesado y golpeado en la trompa: la trompa se va con el golpe.
 assert.ok(chocar({autos:[{z:-8,x:-1.5,a:PI/2}]}).giros[0]<-.2)
})
test('se siente igual a 30, 60 y 120 cuadros',()=>{
 const r=[30,60,120].map(cuadros=>chocar({autos:[{z:-8,x:.9}],cuadros}))
 for(const q of r){assert.ok(abs(q.giros[0]-r[1].giros[0])<.12,q.giros+'');assert.ok(abs(q.queda-r[1].queda)<.4,q.queda+'')}
})
test('al girar no se mete en otro carro ni en un muro',()=>{
 for(const x of [1.95,2.1,2.6])for(const lado of [-1,1]){
  const {metido}=chocar({autos:[{z:-8,x:.9*lado},{z:-9,x:(.9+x)*lado},{z:-13.4,x:.9*lado}]})
  assert.ok(metido<.02,`${x*lado}: se metió ${metido.toFixed(3)} m`)
 }
 // Contra lo fijo el juego mide cada carro con círculos en fila, de .899 m en un sedán.
 const {otros:[q]}=chocar({autos:[{z:-8,x:.9}],muro:(x,z,r)=>+(x+r>2.1)})
 assert.ok(abs(q.a)>.1,'alcanza a girar');assert.ok(q.x+abs(Math.sin(q.a))*1.371+.899<=2.1,'queda del lado de acá del muro')
})
test('el golpe del empujado contra otro carro suena cuando pasa, y no queda guardado para después',()=>{
 const {golpes,p}=chocar({carro:{sport:true},autos:[{z:-8},{z:-13.2}],freno:true,dura:4})
 assert.equal(golpes.length,2,'el choque y el del empujado: '+golpes)
 assert.ok(golpes[1].fuerza<golpes[0].fuerza&&golpes[1].t-golpes[0].t<.3,JSON.stringify(golpes))
 assert.ok(abs(p.v)<.01,'el jugador ya está quieto')
})
test('quien queda quieto no sigue girando contra el carro de al lado',()=>{
 const {metido,p}=chocar({carro:bus,autos:[{z:-2,x:2.25}],v:0,antes:p=>p.wGolpe=2.4,dura:2})
 assert.ok(metido<.02,`se metió ${metido.toFixed(2)} m`);assert.equal(p.wGolpe,0)
})
