// Red controlada. Comprobar lectura paralela con el relieve pendiente,
// límite de cuatro sectores y publicación progresiva al devolverlos juntos.
import {preparar} from './prueba_carga.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {setTimeout as pausa} from 'node:timers/promises'
const {cargar,limpiar}=await preparar(false)
const lecturas=[],peticiones=[],eventos=[]
let abrir,liberarFotos
const fotos=[],pausaFotos=new Promise(r=>liberarFotos=r)
const barrera=new Promise(r=>abrir=r)
const raiz=new URL('../dist/',import.meta.url)
try{
 const {sectores}=await cargar('ciudad')
 const c=sectores(null,null,(fase,id,n)=>eventos.push({fase,id,n}))
 let retenido=true
 globalThis.fetch=async (url,{signal,priority}={})=>{
  const ruta=url.split('?')[0]
  const datos=readFileSync(new URL(ruta,raiz))
  if(ruta.startsWith('edificios/')){
   fotos.push({ruta,priority})
   await pausaFotos
   return new Response(datos)
  }
  // Parqueaderos, fichas y láminas de las casas y huellas de fotos no son cuadras.
  if(/parqueo\/|casas\/|huellas\//.test(ruta))return new Response(datos)
  if(ruta.includes('mdt/')){
   if(retenido)await barrera
   return new Response(datos)
  }
  peticiones.push({ruta,signal})
  return {ok:true,async arrayBuffer(){
   lecturas.push(ruta)
   return Uint8Array.from(datos).buffer
  }}
 }
 const turno=()=>c.actualizar(420,1102,false,3.5,{seat:true,v:20,a:Math.PI/2})
 turno()
 await pausa(15)
 // Con la ciudad a 1.500 m se piden ocho a la vez.
 assert.equal(peticiones.length,8)
 assert.equal(lecturas.length,8)
 assert.equal(eventos.filter(e=>e.fase==='datos').length,0)
 retenido=false;abrir()
 for(let i=0;i<500&&!eventos.some(e=>e.fase==='datos');i++)await pausa(1)
 assert.ok(eventos.some(e=>e.fase==='datos'))
 assert.ok(!eventos.some(e=>e.fase==='abierto'))
 for(let i=0;i<2000&&!c.listo();i++){
  const desde=eventos.length
  turno()
  assert.ok(eventos.slice(desde).filter(e=>e.fase==='abierto').length<=1)
  await pausa(1)
 }
 assert.ok(c.listo())
 // Las fachadas pueden tardar más que la calle sin bloquear el inicio.
 assert.ok(fotos.length>=1&&fotos.length<=2)
 liberarFotos()
 const {celdasFoto,prepararFotos}=await cargar('edificiosFoto')
 const ok=await Promise.all([...celdasFoto].map(prepararFotos))
 assert.ok(ok.every(Boolean))
 assert.equal(fotos.length,celdasFoto.size)
 assert.ok(fotos.every(f=>f.priority==='low'))
 assert.equal(new Set(lecturas).size,lecturas.length)
 assert.ok(eventos.some(e=>e.fase==='visible'&&e.n===2))
 assert.ok(!eventos.some(e=>e.fase==='error'))
 console.log('Lectura paralela, prioridad y montaje escalonado con sectores reales',lecturas.length)
}finally{abrir();liberarFotos();await limpiar()}
