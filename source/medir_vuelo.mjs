// node source/medir_vuelo.mjs [rápida|lenta] [km inicial] [km]
// Sectores sin detalle en el sobrevuelo de ?avioneta=medir, con enlace y reloj de
// desplazamiento simulados. El generador de sectores y sus turnos de CPU son
// reales. No mide GPU ni el resto del juego: para eso, medir_vuelo_chrome.py.
import {readFileSync} from 'node:fs'
import {setImmediate as giro,setTimeout as pausa} from 'node:timers/promises'
import {preparar} from './prueba_carga.mjs'
import {piloto,huecos,CRUCERO} from '../dist/medirVuelo.js'
const red=process.argv[2]==='lenta'?'lenta':'rápida',desde=1000*(Number(process.argv[3])||0),largo=1000*(Number(process.argv[4])||99)
const enlace=red==='lenta'?1500000:20000000,latencia=red==='lenta'?240:35
const datos=new Map(),archivo=r=>readFileSync(new URL('../dist/'+r,import.meta.url))
const w=await preparar(false)
try{
 const {sectores}=await w.cargar('ciudad'),{altura}=await w.cargar('relieve')
 const ciudad=sectores(),q=piloto(altura,undefined,desde,largo),e={}
 q.iniciar(e)
 let ahora=0,cola=[],medir=false,volumen=0,pedidos=0
 const visibles=new Map(),faltan=new Map()
 const nombre=n=>/^Sector (.+) · (\d)$/.exec(n)
 w.scene.addEventListener('childadded',({child})=>{const m=nombre(child.name);if(m)visibles.set(m[1],(visibles.get(m[1])||0)+1)})
 w.scene.addEventListener('childremoved',({child})=>{const m=nombre(child.name);if(m){const n=visibles.get(m[1])-1;if(n>0)visibles.set(m[1],n);else visibles.delete(m[1])}})
 globalThis.fetch=(url,{signal}={})=>new Promise((ok,fallo)=>{
  const u=String(url).split('?')[0],ruta=u.startsWith('file:')?u.split('/').pop():u
  if(!datos.has(ruta))datos.set(ruta,archivo(ruta))
  const buf=datos.get(ruta)
  if(medir){volumen+=buf.length;pedidos++}
  cola.push({signal,ok,fallo,buf,resto:buf.length,desde:ahora+latencia})
 })
 const paso=1000/60
 async function turno(){
  ahora+=paso
  const cantidad=cola.filter(c=>ahora>=c.desde).length
  cola=cola.filter(c=>{
   if(c.signal?.aborted){c.fallo(c.signal.reason);return false}
   if(ahora<c.desde)return true
   c.resto-=enlace*paso/8000/cantidad
   if(c.resto>0)return true
   c.ok(new Response(c.buf));return false
  })
  ciudad.actualizar(e.x,e.z,false,medir?4.8:0,{seat:{avion:true,nivel:Math.max(0,e.y-altura(e.x,e.z))},v:medir?CRUCERO:0,a:e.a})
  if(cola.length||!medir)await pausa(1);else await giro()
 }
 for(let i=0,libres=0;i<6000&&libres<20;i++){await turno();libres=ciudad.listo(530)&&!cola.length?libres+1:0}
 if(!ciudad.listo(530))throw Error('Inicio incompleto')
 medir=true
 const muestras=huecos(0,0,()=>false).length
 let n=0,con=0,debajo=0,area=0,racha=0,peor=0
 while(!q.fin){
  q.paso(e,1/60);await turno();n++
  const x=e.x-14*Math.sin(e.a),z=e.z+14*Math.cos(e.a)
  const l=huecos(x,z,(i,j)=>visibles.has(i+'_'+j))
  if(l.length){con++;racha++;peor=Math.max(peor,racha);area+=l.length/muestras}else racha=0
  if(!visibles.has(Math.floor((e.x+128)/256)+'_'+Math.floor((e.z+243)/256)))debajo++
  for(const [a,b] of l){const k=Math.floor((a+128)/256)+'_'+Math.floor((b+243)/256);faltan.set(k,(faltan.get(k)||0)+1)}
 }
 const pc=v=>Math.round(1000*v/n)/10
 console.log(JSON.stringify({red,km:[desde/1000,Math.round(q.s)/1000],turnos:n,huecos:{tiempo:pc(con),bajoElAvion:pc(debajo),areaMedia:pc(area),rachaS:Math.round(peor/6)/10},MB:Math.round(volumen/1e5)/10,Mbps:Math.round(volumen*8/(n/60)/1e4)/100,pedidos,sectores:[...faltan].sort((a,b)=>b[1]-a[1]).slice(0,6)}))
}finally{await w.limpiar()}
