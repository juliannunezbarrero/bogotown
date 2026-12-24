// node source/medir_anticipacion.mjs [rápida|lenta] [km/h]
// El reloj de desplazamiento y el enlace son simulados. El generador y sus
// turnos de CPU son reales. No mide presentación, JS de otros sistemas ni GPU.
import {readFileSync} from 'node:fs'
import {setImmediate as giro,setTimeout as pausa} from 'node:timers/promises'
import {preparar} from './prueba_carga.mjs'
import {luzSectores} from '../dist/iluminacion.js'
const lenta=process.argv[2]==='lenta'
const enlace=lenta?1500000:20000000,latencia=lenta?240:35
const sitios=[
 ['Chicó',420,-140,1200,-105],
 ['Usaquén',365,-2608,1390,-2608],
 ['Virrey',-780,940,-650,140],
 ['Centro',1180,8909,2170,8910],
 ['Sur',420,15500,1690,15500],
 ['Occidente',-8800,2720,-7750,2720]
]
const archivo=r=>readFileSync(new URL('../dist/'+r,import.meta.url))
const indice=JSON.parse(archivo('ciudad/luz_v1/indice.json'))
const redondear=n=>Math.round(n*100)/100
const percentil=(a,p)=>a.length?redondear(a.slice().sort((a,b)=>a-b)[Math.ceil(a.length*p)-1]):null
const datos=new Map()
async function prueba([zona,x,z,X,Z],kmh){
 const w=await preparar(false)
 try{
  const {sectores}=await w.cargar('ciudad')
  const ciudad=sectores(),luz=luzSectores(w.T,indice)
  let ahora=0,cola=[],medir=false,volumen=0,pedidos=0,simultaneos=0
  const visibles=new Map(),inicios=new Map(),entradas=[],duraciones=[]
  w.scene.addEventListener('childadded',({child})=>{
   const m=/^Sector (.+) · (\d)$/.exec(child.name)
   if(m)visibles.set(m[1],{nivel:Number(m[2]),t:ahora})
  })
  globalThis.fetch=(url,{signal}={})=>new Promise((ok,fallo)=>{
   const ruta=url.split('?')[0]
   if(!datos.has(ruta))datos.set(ruta,archivo(ruta))
   const buf=datos.get(ruta)
   const id=/^ciudad\/(?:urbana\/|norte\/)?(-?\d+_-?\d+)\.bin$/.exec(ruta)?.[1]
   if(id)inicios.set(id,ahora)
   if(medir){volumen+=buf.length;pedidos++}
   cola.push({signal,ok,fallo,buf,resto:buf.length,desde:ahora+latencia})
   simultaneos=Math.max(simultaneos,cola.length)
  })
  const paso=1000/60
  async function turno(a,b){
   ahora+=paso
   const cantidad=cola.filter(q=>ahora>=q.desde).length
   cola=cola.filter(q=>{
    if(q.signal?.aborted){q.fallo(q.signal.reason);return false}
    if(ahora<q.desde)return true
    q.resto-=enlace*paso/8000/cantidad
    if(q.resto>0)return true
    q.ok(new Response(q.buf));return false
   })
   const t=performance.now()
   ciudad.actualizar(a,b,false,medir?(kmh<=6?3.5:4.8):0,{seat:kmh>6,v:kmh/3.6,a:Math.atan2(X-x,z-Z)})
   luz.actualizar(a,b,ahora)
   if(medir)duraciones.push(performance.now()-t)
   if(cola.length||!medir||duraciones.length%20===0)await pausa(1)
   else await giro()
  }
  // Dar tiempo a que terminen también las promesas de descompresión.
  for(let i=0,libres=0;i<3000&&libres<20;i++){
   await turno(x,z)
   libres=ciudad.listo(550)&&!cola.length?libres+1:0
  }
  if(!ciudad.listo(550))throw Error('Inicio incompleto en '+zona)
  medir=true;simultaneos=0
  const n=Math.ceil(60*Math.hypot(X-x,Z-z)*3.6/kmh)
  let ultima=null,sinSector=0,sinDetalle=0
  for(let k=0;k<=n;k++){
   const a=x+(X-x)*k/n,b=z+(Z-z)*k/n
   await turno(a,b)
   const id=Math.floor((a+128)/256)+'_'+Math.floor((b+243)/256)
   const m=visibles.get(id)
   if(!m)sinSector++
   if(m?.nivel!==2)sinDetalle++
   if(ultima!==id){
    if(ultima!==null)entradas.push({id,antelacionPedidoS:redondear((ahora-inicios.get(id))/1000),detalleS:m?.nivel===2?redondear((ahora-m.t)/1000):null})
    ultima=id
   }
  }
  const carga=duraciones.filter(d=>d>=.1)
  console.log(JSON.stringify({p99Activo:percentil(carga,.99),msAcumulados:redondear(duraciones.reduce((a,b)=>a+b,0)),mas16:duraciones.filter(d=>d>1000/60).length,zona,kmh,enlace,latencia,pedidos,volumen,simultaneos,entradas,sinSector,sinDetalle,turnos:n+1,p99:percentil(duraciones,.99),max:percentil(duraciones,1),mas5:duraciones.filter(x=>x>5).length}))
 }finally{await w.limpiar()}
}
for(const kmh of process.argv[3]?[Number(process.argv[3])]:[5,60,120])for(const datos of sitios)await prueba(datos,kmh)
