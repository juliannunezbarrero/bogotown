import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Group,Scene} from '../dist/three.module.min.js'
import {superficiesSalto,movimiento,alturaRemota} from '../dist/salto.js'

function mundo(hz=90,altura=()=>0){
 const p={x:0,z:0},red=superficiesSalto(),caja=red.lote()
 const piso={offset:0,apoyo:()=>.30,perfilSalto:red.consultar,libre:()=>0}
 const m=movimiento(p,altura,piso)
 const y=()=>altura(p.x,p.z)+piso.offset+piso.apoyo()+m.salto
 const pieza=(x,w,alto,base=0)=>caja('solid',x,(alto+base)/2,0,w,alto-base,3,0)
 function avanzar(t,v=0){
  let trepo=false,pico=-Infinity
  const n=Math.ceil(t*hz)
  for(let i=0;i<n;i++){
   const cruce=m.iniciar(t/n,v*t/n,0)
   const x=p.x+(cruce?cruce.u*cruce.paso:v*t/n)
   if(!m.libre(x,p.z,.29))p.x=x
   m.terminar()
   pico=Math.max(pico,y())
   trepo||=m.trepando
  }
  return {trepo,pico}
 }
 return {p,m,pieza,piso,avanzar,y}
}
for(const hz of [64,90,120]){
 test('Muro, segundo nivel, caída a un piso intermedio y al suelo a '+hz+' Hz',()=>{
  const {p,m,pieza,avanzar,y}=mundo(hz)
  pieza(1.55,2,1.18)
  pieza(3.65,2,2.65,2.45)
  pieza(5.75,2,1.05)
  avanzar(.5,1.7)
  assert.ok(p.x<.3)
  m.pedir()
  avanzar(.95,1.7)
  assert.equal(y(),1.18)
  assert.ok(!m.enVuelo&&m.aire===0)
  m.pedir()
  assert.ok(avanzar(1.15,1.7).trepo)
  assert.ok(Math.abs(y()-2.65)<1e-6)
  avanzar(1.7,1.7)
  assert.ok(!m.enVuelo)
  assert.equal(y(),1.05)
  avanzar(1.6,1.7)
  assert.ok(p.x>7&&m.salto===0&&!m.enVuelo)
 })
}
test('Saltar una reja corriendo, respetar paredes altas y no trepar sin espacio para la cabeza',()=>{
 const {p,m,pieza,avanzar}=mundo()
 pieza(1.4,.09,1.02)
 pieza(5,.41,3.3)
 m.pedir();avanzar(.85,5.25)
 assert.ok(p.x>3.8&&!m.enVuelo)
 m.pedir();avanzar(1,5.25)
 assert.ok(p.x<4.6&&!m.enVuelo)
 const otro=mundo()
 otro.pieza(1,.6,1.67)
 otro.pieza(1,.8,2.76,2.55)
 otro.m.pedir()
 assert.ok(!otro.avanzar(1,1.7).trepo)
 assert.ok(otro.p.x<.5)
})
test('Techo bajo, caída libre, reinicio durante el vuelo y pendiente',()=>{
 const {p,m,piso,pieza,avanzar,y}=mundo()
 pieza(0,2,2.78,2.5)
 m.pedir()
 const {pico}=avanzar(1)
 assert.ok(pico<=.781&&pico>.7)
 p.x=4;piso.offset=3.1
 avanzar(.1)
 piso.offset=0
 avanzar(.12)
 assert.ok(m.enVuelo&&y()>3.20)
 m.reiniciar()
 assert.ok(!m.enVuelo&&m.salto===0&&m.apoyo===0)
 const cuesta=mundo(100,x=>x*.4)
 cuesta.m.pedir()
 cuesta.avanzar(.4,1.7)
 const impulso=3.94+.16*1.7/5.25
 assert.ok(Math.abs(cuesta.y()-(.3+impulso*.4-9.81*.4**2/2))<.001)
})
test('Las piezas rotadas nacen con el sector y desaparecen al descargarlo',()=>{
 const indice=superficiesSalto(),grupo=new Group(),escena=new Scene()
 indice.lote(grupo)('old',7.9,.5,0,2,1,.22,Math.PI/4)
 const consultar=()=>indice.consultar(8.4,.5,.1,.3)
 assert.equal(consultar(),null)
 escena.add(grupo)
 assert.equal(consultar().cima,1)
 assert.equal(indice.consultar(8.4,-.5,.1,.3),null)
 escena.remove(grupo)
 assert.equal(consultar(),null)
})

test('El mismo control elige salto, paso lateral o trepa según el apoyo disponible',()=>{
 for(const [alto,tipo] of [[.69,undefined],[1.08,false],[1.78,true],[2.24,undefined]]){
  const {m,p,pieza,avanzar}=mundo()
  pieza(.79,.18,alto)
  m.pedir()
  avanzar(.23,1.7)
  assert.equal(m.gesto?.trepar,tipo)
  if(tipo!=null){
   assert.ok(Math.abs(m.gesto.x-.79)<.04)
   const punto=m.gesto.x
   avanzar(.12,1.7)
   assert.equal(m.gesto.x,punto)
  }
  avanzar(1.6,1.7)
  if(alto>2)assert.ok(p.x<.5)
  else assert.ok(p.x>1.4)
  assert.equal(m.gesto,null)
  assert.ok(!m.enVuelo)
 }
})
test('Saltar quieto no engancha una baranda cercana y viajar cancela el apoyo',()=>{
 const {m,pieza,avanzar}=mundo()
 pieza(.65,.3,1.67)
 m.pedir();avanzar(.23)
 assert.equal(m.gesto,null)
 avanzar(.08,1.7)
 assert.ok(m.gesto?.trepar)
 m.reiniciar()
 assert.equal(m.gesto,null)
 assert.equal(m.trepando,false)
})
test('Se puede salir de un borde sin volver a entrar lateralmente en el muro',()=>{
 for(const hz of [64,90,120]){
  const {p,m,pieza,avanzar,y}=mundo(hz)
  pieza(1.55,2,1.18)
  avanzar(.5,1.7);m.pedir();avanzar(1,1.7)
  assert.equal(y(),1.18)
  for(let i=0;i<2*hz&&p.x<2.7;i++)avanzar(1/hz,1.7)
  assert.ok(p.x>=2.7)
  avanzar(.9);avanzar(.5,-1.7)
  assert.ok(p.x>=2.69&&y()===.3)
  avanzar(.5,1.7)
  assert.ok(p.x>3.5)
 }
})
test('El pie remoto conserva su cota al pasar de una pasarela a vuelo y al aterrizar',()=>{
 const alto=alturaRemota(null,5.70,0,1.057,.2)
 const salida=alturaRemota(alto,0,.188,6.569,.2)
 assert.ok(Math.abs(salida-alto)<.001)
 assert.equal(alturaRemota(null,0,2.65,0,.2),2.65)
 assert.equal(alturaRemota(salida,0,.3,0,1).toFixed(2),'0.30')
})

test('Un paso sin tiempo durante la trepa mantiene la velocidad finita',()=>{
 const {m,pieza,avanzar}=mundo()
 pieza(.79,.18,1.78);m.pedir();avanzar(.32,1.7)
 assert.ok(m.trepando)
 const v=m.vertical
 m.paso(0)
 assert.equal(m.vertical,v)
 assert.ok(Number.isFinite(v))
})
test('La anticipación de manos en calle abierta no se repite por subpaso',()=>{
 const {m,piso,avanzar}=mundo(120)
 let barridos=0
 piso.perfilSalto=(x,z,r)=>{if(r===.055)barridos++;return null}
 m.pedir();avanzar(.5,5.25)
 assert.ok(barridos>0&&barridos<=150,barridos+' consultas')
})
test('Defensa de 55 cm: salto corto sin manos',()=>{
 const {m,p,pieza,avanzar}=mundo()
 pieza(.82,.17,.85)
 m.pedir()
 const {pico}=avanzar(.4,1.7)
 assert.equal(m.gesto,null)
 assert.ok(pico>.85&&pico<1.16)
 avanzar(.55,1.7)
 assert.ok(p.x>1.4&&!m.enVuelo)
})
test('Pasar de largo al soltar el control sobre una reja, pero parar sobre una losa',()=>{
 for(const hz of [30,60,90,120])for(const [ancho,alto] of [[.12,1.18],[.30,1.92],[1.2,1.92]]){
  const {m,p,pieza,avanzar,y}=mundo(hz)
  pieza(.65+ancho/2,ancho,alto)
  m.pedir()
  avanzar(alto<1.3?.34:.60,1.7)
  if(ancho<.4)assert.ok(m.enVuelo)
  avanzar(1.1)
  assert.ok(!m.enVuelo)
  if(ancho<.4){
   assert.ok(p.x>.65+ancho+.29&&p.x<.65+ancho+.5)
   assert.equal(y(),.30)
  }else{
   assert.ok(p.x<1&&Math.abs(y()-alto)<.001)
  }
 }
})
test('No forzar el paso si detrás hay colisión, un muro o un techo bajo',()=>{
 for(const tipo of ['choque','muro','techo']){
  const {p,m,pieza,piso,avanzar}=mundo()
  pieza(.8,.30,1.92)
  if(tipo==='choque')piso.libre=x=>x>1.05?1:0
  if(tipo==='muro')pieza(1.63,.55,3)
  if(tipo==='techo')pieza(1.69,.7,2.8,2.6)
  m.pedir()
  avanzar(.60,1.7)
  avanzar(1)
  assert.ok(p.x<.95&&!m.enVuelo,tipo)
 }
})
test('Se puede retroceder durante el cruce y reiniciar sin arrastrar el impulso',()=>{
 for(const reiniciar of [false,true]){
  const {m,p,pieza,avanzar}=mundo()
  pieza(.80,.30,1.92)
  m.pedir()
  avanzar(.56,1.7)
  assert.ok(m.enVuelo&&m.gesto?.trepar)
  if(reiniciar){
   m.reiniciar()
   p.x=-2
   avanzar(.5)
   assert.ok(p.x===-2&&!m.enVuelo&&m.gesto===null)
  }else{
   avanzar(.36,-1.7)
   avanzar(.8)
   assert.ok(p.x<.35&&!m.enVuelo)
  }
 }
})

test('Inercia, corrección aérea y contacto único a distintas tasas de cuadros',()=>{
 for(const hz of [30,60,120]){
  const {m,p}=mundo(hz),dt=1/hz
  function mover(x,z){
   const v=m.desplazar(dt,x,z)
   m.iniciar(dt,v.x*dt,v.z*dt)
   p.x+=v.x*dt;p.z+=v.z*dt
   m.terminar()
   return v
  }
  assert.ok(mover(5.25,0).x<1)
  for(let i=0;i<hz;i++)mover(5.25,0)
  m.pedir();mover(5.25,0)
  const inicio=p.x
  for(let i=0;i<hz/3;i++)mover(0,0)
  assert.ok(p.x-inicio>1.6&&m.vertical>0)
  assert.ok(mover(-5.25,0).x>4)
  for(let i=0;i<hz&&m.enVuelo;i++)mover(0,0)
  assert.ok(Math.abs(m.aterrizar()-4.1)<.001)
  assert.equal(m.aterrizar(),0)
  m.chocar(true,false)
  assert.equal(mover(0,0).x,0)
 }
})
test('Margen al abandonar una cornisa, sin doble salto y con caída libre',()=>{
 for(const t of [.05,.15]){
  const {m,piso,avanzar}=mundo(120)
  piso.offset=5;avanzar(.1);piso.offset=0;avanzar(t)
  m.pedir();avanzar(.02)
  assert.equal(m.vertical>0,t<.09)
  if(t<.09){
   const v=m.vertical
   m.pedir();avanzar(.02)
   assert.ok(m.vertical<v)
  }else{
   avanzar(1.3)
   assert.ok(Math.abs(m.aterrizar()-Math.sqrt(2*9.81*5))<.001)
  }
 }
})
