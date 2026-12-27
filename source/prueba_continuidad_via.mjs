// Una celda a la vez, con datos en caché y tiempo ocioso variable. Simular
// trabajo repartido permite repetir el mismo cuello de botella en CI.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const fuente=readFileSync(new URL('../dist/ciudad.js',import.meta.url),'utf8')
const codigo=fuente.slice(fuente.indexOf('const radio=mobile?'))
 .replace('export function sectores','function sectores')
 .replace('function red(){','function red(){return;')
 .replace('return {actualizar,centrar','return {activos,cache,actualizar,centrar')
const crear=Function('mobile','performance','construir','registrar','retirar','requestIdleCallback',`
 const montarPostes=()=>{}
 const telefono=false
 const {min,max,hypot,floor,abs}=Math,R={cargar:mobile?406:530,medio:214,fino:88,armado:1}
 const sectorUrbano=()=>true,sectoresNorte=new Set(),T={Group:class{userData={}}}
 const scene={userData:{},add(){}},renderer={shadowMap:{}}
 const liberar=()=>{}
 ${codigo}
 return sectores()
`)
// En el arranque y al cambiar de barrio aún no hay pose del jugador.
const quieta=crear(false,{now:()=>0},function*(){},()=>{},()=>{})
quieta.actualizar(0,-115,true,10,null,{x:0,z:-115})
quieta.actualizar(0,-115,true,10)
for(const ocioso of [false,true])for(const mobile of [false,true])for(const hz of [30,60])for(const kmh of [100,130])
for(const a of [0,Math.PI,Math.PI/2,-Math.PI/2,Math.PI/4]){
 let reloj=0
 function* construir(t,d,n){
  for(let k=0;k<[35,115,800][n];k++){
   reloj+=.25
   yield
  }
 }
 const colisiones=new Set()
 function registrar(id){assert.ok(!colisiones.has(id));colisiones.add(id)}
 const citas=[]
 const c=crear(mobile,{now:()=>reloj},construir,registrar,id=>colisiones.delete(id),ocioso?fn=>citas.push(fn):undefined)
 for(let i=-13;i<=13;i++)for(let j=-13;j<=13;j++)c.cache.set(i+'_'+j,[])
 const x=d=>97+Math.sin(a)*d,z=d=>-115-Math.cos(a)*d
 const mover=(d,v)=>c.actualizar(x(d),z(d),false,1.5,{seat:true,v,a},undefined,1/hz)
 for(let i=0;i<1300;i++)mover(0,0)
 assert.ok(c.listo(265))
 let d=0
 for(let i=0;i<60*hz;i++){
  const v=i%(hz*6)<4?0:kmh/3.6
  d+=v/hz
  reloj+=1000/hz
  mover(d,v)
  // Alternar entre intervalos útiles, insuficientes y callbacks tardíos.
  if(citas.length&&i%11>1){
   const margen=i%7<3?3:8,antes=reloj
   citas.shift()({timeRemaining:()=>margen})
   if(margen<4)assert.equal(reloj,antes)
   assert.ok(reloj-antes<=2.9)
  }
  for(const m of [0,65]){
   const id=Math.floor((x(d+m)+128)/256)+'_'+Math.floor((z(d+m)+243)/256)
   assert.ok(colisiones.has(id)&&c.activos.has(id),`Falta ${id}, a ${m} m en el paso ${i} a ${hz} Hz, ${kmh} km/h, dirección ${a}, móvil ${mobile}`)
  }
 }
 // Al estacionar, comprobar que las mejoras no quedaron olvidadas.
 for(let i=0;i<2600;i++){reloj+=1000/hz;mover(d,0)}
 assert.ok(c.listo(265))
}
console.log('Continuidad de la vía y las colisiones a 100 y 130 km/h con frenadas, cinco rumbos, 30/60 Hz y ambos perfiles')
