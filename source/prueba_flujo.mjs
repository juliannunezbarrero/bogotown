// node source/prueba_flujo.mjs
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {prueba} from './escena_autos.mjs'
const p={x:5.45,z:-140.25,a:-1.45}
const {sin,cos,abs,hypot,PI}=Math
const {cars,traffic,moveTraffic,mostrarAutos,scene}=prueba(true)
mostrarAutos(p,.016)
scene.updateMatrixWorld()
assert.equal(cars.length,36)
assert.equal(cars[0].num,'KRY 416')
assert.equal(cars.at(-1).num,'HMT 818')
assert.equal(traffic.length,40)
assert.ok(traffic.every(q=>!q.bus))
assert.equal(traffic.filter(t=>t.taxi).length,6)
assert.equal(traffic.filter(t=>t.especial).length,4)
assert.equal(traffic.filter(t=>t.r===4&&t.x<0).length,6)
assert.equal(scene.children.filter(o=>o.isInstancedMesh).length,10)
const vehiculos=traffic.concat(cars)
function contacto(a,b){
 const x=b.x-a.x,z=b.z-a.z
 if(abs(x)>5||abs(z)>5)return false
 const u=sin(a.a),v=cos(a.a),s=abs(sin(b.a-a.a)),c=abs(cos(b.a-a.a))
 const ancho=.96*(1+c)+2.3*s,largo=2.3*(1+c)+.96*s
 return abs(x*u-z*v)<largo&&abs(x*v+z*u)<ancho&&abs(x*sin(b.a)-z*cos(b.a))<largo&&abs(x*cos(b.a)+z*sin(b.a))<ancho
}
const choques=new Set(),detenidos=traffic.map(()=>0),vueltas=traffic.map(()=>0)
let coste=0,parada=0,n16=0
const form=o=>[o.r,o.x.toFixed(2),o.z.toFixed(2),o.a.toFixed(2)]
for(let k=0;k<16000;k++){
 const t0=performance.now()
 moveTraffic(.015,p,k%2===0)
 coste+=performance.now()-t0
 for(const [i,q] of traffic.entries()){
  if(q.r===4&&q.x<0)n16++
  if(q.t<(q.prev??0))vueltas[i]++
  q.prev=q.t
  detenidos[i]=q.marcha<.02?detenidos[i]+1:0
  parada=Math.max(parada,detenidos[i])
  if(k%3)continue
  for(let j=i+1;j<vehiculos.length;j++){
   const o=vehiculos[j]
   if(q.inactivo||o.inactivo)continue
   if(!contacto(q,o))continue
   const key=i+' '+j
   if(!choques.has(key)&&choques.size<10)console.log('choque',k*.015,i,j,form(q),form(o))
   choques.add(key)
  }
 }
}
assert.equal(choques.size,0)
assert.ok(vueltas.every((n,i)=>n>=1||traffic[i].soloExterior))
assert.ok(parada*.015<8)
assert.ok(n16/16000>4.5)
console.log({vehiculos:traffic.length,estacionados:cars.length,costeMsPorPaso:coste/16000,paradaMaxSeg:parada*.015,media16:n16/16000,choques:choques.size})
// Verificar los tres niveles de detalle al cambiar la cota y la inclinación.
// La sombra debe acompañar la transformación completa de la carrocería.
for(const mobile of [true,false]){
 const {traffic,enlazarNivel,ubicarAuto,mostrarAutos,scene}=prueba(mobile)
 const q=traffic[0]
 enlazarNivel(c=>{c.nivel=4.53;c.obj.position.y+=c.nivel;c.obj.rotation.x+=.081})
 ubicarAuto(q,102,-120,.38)
 assert.equal(q.nivel,4.53)
 for(const d of [90,39,8,120]){
  mostrarAutos({x:q.x+d,z:q.z},.016)
  scene.updateMatrixWorld()
  if(d<48){
   assert.equal(q.lejos[0].visible,d===39)
   assert.equal(q.cerca,d===8)
   continue
  }
  const matriz=new T.Matrix4()
  for(const pieza of [...q.lejos,q.sombra]){
   const grupo=scene.children.find(o=>o.isInstancedMesh&&o.geometry===pieza.geometry)
   assert.ok(grupo?.visible&&!pieza.visible)
   grupo.getMatrixAt(0,matriz)
   const objetivo=q.obj.matrixWorld.clone().multiply(pieza.matrix)
   assert.ok(matriz.elements.every((e,i)=>abs(e-objetivo.elements[i])<.00002))
  }
 }
}
console.log('Altura, giro y sombra verificados en ambos perfiles.')
