// Ejecutar con node --test source/prueba_deportistas.mjs
// Una manzana de parque dentro de la caja del Parque de la 93: el anillo de
// andén, un poste, peatones quietos en el andén cada 30 m, el prado con un
// sendero y un árbol. Los módulos del juego se sustituyen por versiones mínimas.
import assert from 'node:assert/strict'
import {test} from 'node:test'
import {registerHooks} from 'node:module'
import * as T from '../dist/three.module.min.js'

const X0=380,X1=530,Z0=-220,Z1=-150
// Distancia con signo al bordillo: positiva dentro de la manzana.
const borde=(x,z)=>Math.min(x-X0,X1-x,z-Z0,Z1-z)
const poste=[467,-218.8]
const pasto=[[390,-210],[520,-210],[520,-160],[390,-160]],sendero=[[390,-185],[520,-185]],arbol=[430,-200]
globalThis.__deporte={T,
 scene:new T.Scene(),
 bloqueo:(x,z,r)=>Math.hypot(x-poste[0],z-poste[1])<r+.2||Math.hypot(x-arbol[0],z-arbol[1])<r+.3?1:0,
 calleCercana:(x,z)=>[borde(x,z),'Prueba'],
 protagonista(T,scene,{persona}){
  const raiz=new T.Group();scene.add(raiz)
  return {raiz,medidas:{},persona,listo:Promise.resolve(),actualizar(dt,e){
   raiz.visible=e.visible!==false
   if(raiz.visible){raiz.position.set(e.x,e.y,e.z);raiz.rotation.y=Math.PI-e.a}
  }}
 }}
const fuente={
 'render.js':'const d=globalThis.__deporte;export const T=d.T,scene=d.scene,mobile=false',
 'personajes.js':'export const sueloDePie=()=>.315',
 'relieve.js':'export const altura=()=>0',
 'espacio.js':'const d=globalThis.__deporte;export const bloqueo=d.bloqueo,calleCercana=d.calleCercana,carrilParalelo=()=>false',
 'carrilTM.js':'export const invasionTM=()=>false',
 'hundido.js':'export const hueco94=()=>false,islote94=()=>false',
 'protagonista.js':'export const protagonista=globalThis.__deporte.protagonista'
}
const ganchos=registerHooks({resolve(especificador,contexto,siguiente){
 const nombre=especificador.split('/').pop()
 if(contexto.parentURL?.endsWith('/dist/deportistas.js')&&fuente[nombre])return {url:'data:text/javascript,'+encodeURIComponent(fuente[nombre]),shortCircuit:true}
 return siguiente(especificador,contexto)
}})
const {deportistas}=await import('../dist/deportistas.js')
ganchos.deregister()
const {scene}=globalThis.__deporte

function distSeg(x,z,[[a,b],[u,v]]){
 const dx=u-a,dz=v-b,t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
 return Math.hypot(x-a-t*dx,z-b-t*dz)
}

test('trotan por el andén y el sendero, sin calzada, a paso real y sin atravesar a nadie', ()=>{
 // Peatones parados a 1,2-1,6 m del bordillo en los cuatro costados.
 const peatones=[]
 for(let s=10;s<440;s+=30){
  const o=new T.Object3D(),lado=1.2+(s%60?0:.4)
  if(s<150)o.position.set(X0+s,0,Z0+lado)
  else if(s<220)o.position.set(X1-lado,0,Z0+s-150)
  else if(s<370)o.position.set(X1-(s-220),0,Z1-lado)
  else o.position.set(X0+lado,0,Z1-(s-370))
  o.userData.peaton=true;scene.add(o);peatones.push(o)
 }
 const anillo=[[X0,Z0],[X1,Z0],[X1,Z1],[X0,Z1],[X0,Z0]]
 const vecinas=[[[],[],[[1,pasto],[6,sendero]],[[...arbol,10,1]],[anillo]]]
 const d=deportistas(),p={x:455,z:-185,a:0}
 const dt=1/30,previo=new Map(),velocidades=[]
 let maxGente=0,minPeaton=Infinity,minOtros=Infinity
 for(let i=0;i<60/dt;i++){
  d.actualizar(dt,p,vecinas)
  const todos=d.grupos.flatMap(g=>g.miembros.map(q=>({q,g})))
  maxGente=Math.max(maxGente,todos.length)
  for(const {q,g} of todos){
   const b=borde(q.x,q.z)
   assert.ok(b>.2,`en la calzada: ${q.x.toFixed(2)},${q.z.toFixed(2)}`)
   assert.ok(b<2.7||distSeg(q.x,q.z,sendero)<.8,`fuera del andén y del sendero: ${q.x.toFixed(2)},${q.z.toFixed(2)}`)
   assert.ok(Math.hypot(q.x-poste[0],q.z-poste[1])>.4,'atraviesa el poste')
   for(const o of peatones)minPeaton=Math.min(minPeaton,Math.hypot(q.x-o.position.x,q.z-o.position.z))
   for(const o of todos)if(o.g!==g)minOtros=Math.min(minOtros,Math.hypot(o.q.x-q.x,o.q.z-q.z))
   const a=previo.get(q)
   if(a)velocidades.push(Math.hypot(q.x-a[0],q.z-a[1])/dt)
   previo.set(q,[q.x,q.z])
  }
 }
 velocidades.sort((a,b)=>a-b)
 const mediana=velocidades[velocidades.length>>1]
 assert.ok(maxGente>=3&&maxGente<=10,'trotadores: '+maxGente)
 assert.ok(mediana>=2.4&&mediana<=3.5,'velocidad mediana '+mediana)
 assert.ok(velocidades[velocidades.length-1]<3.8,'velocidad máxima '+velocidades[velocidades.length-1])
 assert.ok(minPeaton>.5,'distancia al peatón '+minPeaton)
 assert.ok(minOtros>.45,'distancia entre grupos '+minOtros)
 // Puestos en el prado: lejos del sendero y del tronco, sin pasar el tope.
 const gente=d.activas.reduce((a,e)=>a+e.personas,0)
 assert.ok(d.activas.length>0&&gente<=8,'personas en el parque: '+gente)
 for(const e of d.activas){
  assert.ok(e.x>pasto[0][0]&&e.x<pasto[1][0]&&e.z>pasto[0][1]&&e.z<pasto[2][1],'fuera del pasto: '+e.tipo)
  for(const q of e.gente){
   assert.ok(distSeg(q.x,q.z,sendero)>1.1,`${e.tipo} sobre el sendero`)
   assert.ok(Math.hypot(q.x-arbol[0],q.z-arbol[1])>.9,`${e.tipo} dentro del árbol`)
  }
 }
 for(const o of peatones)scene.remove(o)
})
