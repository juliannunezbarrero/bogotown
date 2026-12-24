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
const crear=Function('performance','construir','registrar',`
 const {min,max,hypot,floor,abs}=Math,mobile=false,telefono=false,R={cargar:1500,medio:1500,fino:400,armado:1}
 const sectorUrbano=()=>true,sectoresNorte=new Set(),T={Group:class{userData={}}},requestIdleCallback=undefined
 const scene={userData:{},add(){}},renderer={shadowMap:{}},liberar=()=>{},retirar=()=>{}
 ${codigo}
 return sectores()
`)
for(const v of [0,27.8])for(const a of [0,Math.PI/2,2.2]){
 let reloj=0
 const orden=[],c=crear({now:()=>reloj},function*(t,d,n){for(let k=0;k<[4,8,24][n];k++){reloj+=.25;yield}},id=>orden.push(id))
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
console.log('Orden de las cuadras hacia donde se mira verificado, quieto y a 100 km/h.')
