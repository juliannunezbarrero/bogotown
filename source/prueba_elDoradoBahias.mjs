// Una bahía se ocupa después de reservarla, a veces ya iniciada la maniobra.
import assert from 'node:assert/strict'
import {crearGuion} from '../dist/elDoradoAccesoGuion.js'

function ocuparBahia(deck,distancia,ultima=false){
 const sim=crearGuion(false,20261221),dt=1/30
 sim.enCuadro=()=>false
 Object.assign(sim.jugador,{u:5,v:58,y:deck?5.18:-1})
 const coches=sim.bahias.filter(b=>b.carril.deck===deck&&b.tipo==='carro'&&b.eje==='u')
 const final=coches.reduce((a,b)=>a.s>b.s?a:b)
 let V
 for(let i=0;i<30*240&&!V;i++){
  sim.paso(dt)
  V=sim.carros.find(v=>v.activo&&v.carril.deck===deck&&v.bahia?.tipo==='carro'&&
   (!ultima||v.bahia===final)&&v.bahia.s-v.s>distancia-1&&v.bahia.s-v.s<=distancia)
 }
 assert.ok(V,'falta un carro acercándose a la bahía de prueba')
 const b=V.bahia,pedido=sim.pedidos.find(p=>p.coche===V),pasajeros=pedido?.personas.slice()
 if(!deck)assert.ok(pasajeros?.length)
 if(distancia===7)assert.ok(V.man,'el obstáculo debe aparecer a mitad de la maniobra')
 sim.externos.push({u:b.u,v:b.v,r:b.r,vel:0,nivel:deck?6.2:0,w:.9,circulos:[-1.4,-.7,0,.7,1.4]})
 const vuelta=V.nacio,subidos=new Set()
 let avanzo=false,devuelto=false,retiro=false,lateral=sim.lado(V,V.s),maxSalto=0
 for(let i=0;i<30*(ultima?270:95);i++){
  sim.paso(dt)
  if(V.activo&&V.nacio===vuelta){
   const d=sim.lado(V,V.s);maxSalto=Math.max(maxSalto,Math.abs(d-lateral));lateral=d
   if(V.s>b.s+3)avanzo=true
   if(Math.hypot(V.u-b.u,V.v-b.v)<8){
    const cos=Math.cos,sin=Math.sin
    for(const [x,z,w] of V.formas)for(const t of sim.externos[0].circulos){
     const u=V.u-sin(V.r)*x-cos(V.r)*z-(b.u-cos(b.r)*t)
     const v=V.v+cos(V.r)*x-sin(V.r)*z-(b.v-sin(b.r)*t)
     assert.ok(Math.hypot(u,v)>=w+.9-.08,'la carrocería atraviesa el obstáculo')
    }
   }
  }
  if(!pedido)continue
  if(pedido.coche&&pedido.coche!==V)devuelto=true
  if(!sim.pedidos.includes(pedido))retiro=true
  for(const p of pasajeros)if(pedido.cerrado&&!retiro&&p.dentro===pedido.coche&&p.fuera)subidos.add(p)
  assert.ok(sim.pedidos.filter(p=>p===pedido).length<=1)
  if(!retiro){
   assert.ok(pasajeros.every(p=>pedido.personas.includes(p)))
   if(pedido.bahia){
    assert.equal(pedido.bahia.libre,false)
    assert.equal(sim.pedidos.filter(p=>p.bahia===pedido.bahia).length,1)
   }
  }
 }
 assert.ok(avanzo,'el mismo vehículo debe superar la bahía bloqueada')
 assert.ok(b.libre,'la bahía bloqueada retuvo su reserva')
 assert.ok(maxSalto<.25,'cambio lateral brusco de '+maxSalto+' m en un cuadro')
 if(pedido)assert.equal(subidos.size,pasajeros.length,'cada viajero debe abordar')
 if(ultima)assert.ok(devuelto&&retiro,'el pedido debe quedar disponible y atenderse en otra vuelta')
 console.log(deck?'Salidas':'Llegadas',{distancia,ultima,id:V.id,pasajeros:subidos.size,saltoMax:+maxSalto.toFixed(3)})
}
for(const [deck,distancia] of [[true,18],[false,55],[true,7],[false,7]])ocuparBahia(deck,distancia)
ocuparBahia(false,18,true)
