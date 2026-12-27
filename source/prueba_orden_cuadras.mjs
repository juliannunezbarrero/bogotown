// node source/prueba_orden_cuadras.mjs
// Con la ciudad cargada a 1.500 m, lo que falta hacia donde se mira se arma antes que lo de atrás y que mejorar lo
// que ya está. Las torres del fondo llegaban de últimas y aparecían con el carro encima.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const fuente=readFileSync(new URL('../dist/ciudad.js',import.meta.url),'utf8')
const codigo=fuente.slice(fuente.indexOf('const radio=mobile?'))
 .replace('export function sectores','function sectores')
 .replace('function red(){','function red(){return;')
 .replace('return {actualizar,centrar','return {cache,actualizar,centrar')
const crear=Function('performance','construir','registrar','R','medir',`
 const montarPostes=()=>{}
 const {min,max,hypot,floor,abs}=Math,mobile=false,telefono=false
 const sectorUrbano=()=>true,sectoresNorte=new Set(),T={Group:class{userData={}}},requestIdleCallback=undefined
 const scene={userData:{},add(){}},renderer={shadowMap:{}},liberar=()=>{},retirar=()=>{}
 ${codigo}
 return sectores(undefined,undefined,medir)
`)
const alcances=()=>({cargar:1500,medio:1500,fino:400,armado:1})
for(const v of [0,27.8])for(const a of [0,Math.PI/2,2.2]){
 let reloj=0
 const orden=[],c=crear({now:()=>reloj},function*(t,d,n){for(let k=0;k<[4,8,24][n];k++){reloj+=.25;yield}},id=>orden.push(id),alcances())
 for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++)c.cache.set(i+'_'+j,[])
 const p={x:40,z:-60,a,v,seat:v?{}:null,aim:0}
 for(let k=0;k<4000&&orden.length<90;k++){reloj+=1;c.actualizar(p.x,p.z,false,4.8,p)}
 const lugar=id=>{const [i,j]=id.split('_').map(Number),x=i*256-p.x,z=j*256-115-p.z,d=Math.hypot(x,z);return {d,f:(x*Math.sin(a)-z*Math.cos(a))/d}}
 const frente=orden.map(lugar).map((q,k)=>({...q,k})).filter(q=>q.f>.7&&q.d>700&&q.d<1300),atras=orden.map(lugar).map((q,k)=>({...q,k})).filter(q=>q.f<0&&q.d>700)
 assert.ok(frente.length>=8,'llegan las del fondo')
 const ultima=Math.max(...frente.map(q=>q.k))
 assert.ok(atras.every(q=>q.k>ultima),'lo de atrás espera a que esté completo el frente')
 const cerca=orden.map(lugar).findIndex(q=>q.d<130)
 assert.ok(cerca>=0&&cerca<4,'la cuadra que se pisa sigue de primera')
}
// La ciudad puesta hasta 450 m sin detalle; al abrir los alcances faltan el fondo y las mejoras.
let vistas=0,intermedias=0
for(const v of [0,27.8])for(const a of [0,Math.PI/2,2.2]){
 let reloj=0
 const R={...alcances(),cargar:450,fino:60},orden=[],p={x:40,z:-60,a,v,seat:v?{}:null,aim:0}
 const c=crear({now:()=>reloj},function*(t,d,n){for(let k=0;k<[4,8,24][n];k++){reloj+=.25;yield}},()=>{},R,(fase,id,n)=>{
  if(fase!=='visible')return
  const [i,j]=id.split('_').map(Number),x=i*256-p.x,z=j*256-115-p.z
  orden.push({id,n,f:x*Math.sin(a)-z*Math.cos(a),d:Math.hypot(Math.max(0,Math.abs(x)-128),Math.max(0,Math.abs(z)-128))})
 })
 for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++)c.cache.set(i+'_'+j,[])
 const andar=n=>{for(let k=0;k<n;k++){reloj+=1;c.actualizar(p.x,p.z,false,4.8,p)}}
 andar(2500);const puestas=new Set(orden.map(q=>q.id));orden.length=0
 R.cargar=1500;R.fino=400;andar(6000)
 const lejos=orden.findIndex(q=>!puestas.has(q.id)&&q.d>500+4*v),mejoras=orden.map((q,k)=>({...q,k})).filter(q=>puestas.has(q.id)&&q.n===2)
 const cerca=mejoras.filter(q=>q.d>112&&q.d<250&&q.f>0),atras=mejoras.filter(q=>q.d>112&&q.f<-300)
 assert.ok(lejos>=0,'llegan las lejanas');vistas+=cerca.length
 assert.ok(cerca.every(q=>q.k<lejos),'el detalle de la cuadra cercana llega antes que lo que falta lejos')
 assert.ok(atras.every(q=>q.k>lejos),'lo que quedó atrás no le quita el turno al fondo')
 const medio=orden.map((q,k)=>({...q,k})).filter(q=>!puestas.has(q.id)&&q.d>214&&q.d<500+4*v&&q.f>.75*q.d+128)
 intermedias+=medio.length
 assert.ok(!cerca.length||medio.every(q=>q.k<cerca.at(-1).k),'lo que falta al frente a menos de 500 m sigue antes que las mejoras')
}
assert.ok(vistas>=6&&intermedias>=2,'la prueba encuentra de las dos clases')
console.log('Orden de las cuadras hacia donde se mira verificado, quieto y a 100 km/h.')
