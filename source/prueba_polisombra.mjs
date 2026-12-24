// node source/prueba_polisombra.mjs
import assert from 'node:assert/strict'
import {cerca,formarCaja,datosSectorMetro,sectoresMetro} from '../dist/metro.js'
import {obras} from '../dist/obrasDatos.js'
import {preparar} from './prueba_carga.mjs'

// La lona debe verse desde dentro incluso antes de inicializar el tráfico.
const {T,mats,limpiar}=await preparar(false)
try{assert.equal(mats.solid.side,T.DoubleSide)}finally{await limpiar()}

const anillos=obras.filter(o=>o.tipo!=='redes'&&o.tipo!=='vial')
 .map(o=>formarCaja(o.x,o.z,o.largo-.23,o.ancho-.23,o.a))
for(const id of sectoresMetro){
 const {lotes,frentes}=datosSectorMetro(id)
 for(const {ring} of lotes)anillos.push(ring)
 for(const {x,z,largo,a} of frentes)anillos.push(formarCaja(x,z,2.8,largo,a))
}
const terreno=(x,z)=>x*.086-z*.025
const clave=p=>p.map(([x,y,z])=>[x,y,z].map(n=>n.toFixed(5)).join(',')).sort().join('|')
let total=0
for(const ring of anillos)for(const nivel of [0,1,2]){
 const vistos=new Set()
 let esperados=0,area=0
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [x,z]=ring[j],[u,v]=ring[i]
  esperados+=Math.ceil(Math.hypot(u-x,v-z)/(nivel===2?3.15:6))
  area+=x*v-u*z
 }
 const b={face(m,p,c){
  if(c!=='#67816a'&&c!=='#42614e')return
  assert.equal(m,'solid')
  assert.equal(p.length,4)
  const k=clave(p)
  assert.ok(!vistos.has(k),'Paño duplicado '+k)
  vistos.add(k)
  const [[x,y,z],[X,Y,Z],[u,h,v]]=p
  const nx=(Y-y)*(v-z)-(Z-z)*(h-y),nz=(X-x)*(h-y)-(Y-y)*(u-x)
  const lado=ring.findIndex(([a,b],i)=>{
   const [d,e]=ring[(i+1)%ring.length]
   return [[x,z],[X,Z]].every(([l,r])=>Math.abs((l-a)*(e-b)-(r-b)*(d-a))<1e-6)
  })
  assert.ok(lado>=0)
  const [a,bz]=ring[lado],[d,e]=ring[(lado+1)%ring.length]
  assert.ok(area*(nx*(e-bz)-nz*(d-a))>0,'Normal hacia la obra')
  for(const [x,y,z] of p)assert.ok([.36,2.11].some(t=>Math.abs(y-terreno(x,z)-t)<1e-6))
 }}
 cerca(b,ring,terreno,nivel,true)
 assert.equal(vistos.size,esperados)
 if(nivel===2)total+=vistos.size
}
console.log({perimetros:anillos.length,panelesCercanos:total,triangulosEvitados:total*2})
