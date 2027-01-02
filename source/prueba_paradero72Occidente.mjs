// El panel se añade sólo a los refugios próximos, reutilizando sus materiales.
import assert from 'node:assert/strict'
import {preparar} from './prueba_carga.mjs'
const p=await preparar()
try{
 const {paraderoSitp,paradero72Occidente}=await p.cargar('arborizacion')
 assert.ok(paradero72Occidente('Avenida Calle 72',-6233))
 assert.ok(!paradero72Occidente('Avenida Carrera 86',-6233))
 assert.ok(!paradero72Occidente('Avenida Calle 72',-6000))
 const dibujar=(nivel,anuncioLateral)=>{
  const cajas=[],b={box:(...args)=>cajas.push(args),face(){},rod(){}}
  paraderoSitp(b,-6233,865,0,1,{nivel,cubierta:-2.5,anuncioLateral})
  return cajas
 }
 const con=dibujar(2,true),sin=dibujar(2,false),lejos=dibujar(1,true)
 assert.equal(con.length,sin.length+2)
 assert.ok(con.some(c=>c[0]==='solid'&&c[1]===0x8d3038))
 assert.ok(!lejos.some(c=>c[1]===0x8d3038))
}finally{await p.limpiar()}
