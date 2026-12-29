// La línea que lleva por las calles hasta el destino marcado en el mapa. Pide el camino a rutas.js en otro hilo, se va
// borrando a medida que se avanza y pide otro cuando el jugador se desvía.
const RED=new URL('./ciudad/rutas.bin',import.meta.url).href
const {hypot,max,min}=Math
// Metros de más que hay que apartarse de la línea, y cada cuánto se puede volver a calcular.
const DESVIO=22,ESPERA=900,REINTENTO=15000

function buscador(){
 let hilo=null,espera=null
 const aqui=async pedido=>{const r=await import('./rutas.js');return r.camino(await r.abrirRed(RED),pedido)}
 const sinHilo=()=>{hilo?.terminate();hilo=false;const p=espera;espera=null;if(p)aqui(p.pedido).then(p.resolve,p.reject)}
 return pedido=>new Promise((resolve,reject)=>{
  if(hilo===null)try{
   hilo=new Worker(new URL('./rutas.js',import.meta.url),{type:'module',name:'Rutas'})
   hilo.onmessage=({data})=>{const p=espera;espera=null;if(p)data.error?p.reject(Error(data.error)):p.resolve(data.ruta)}
   hilo.onerror=sinHilo
  }catch{hilo=false}
  if(!hilo){aqui(pedido).then(resolve,reject);return}
  espera={resolve,reject,pedido};hilo.postMessage({url:RED,...pedido})
 })
}

export function guiaRuta(alLlegar,buscar=buscador(),reloj=()=>performance.now()){
 let meta=null,ruta=null,resta=null,tramo=0,px=0,pz=0,holgura=0,pidiendo=false,proximo=0
 function soltar(){ruta=resta=null;tramo=0}
 function fijar(x,z){
  if(meta&&meta[0]===x&&meta[1]===z)return
  meta=[x,z];soltar();proximo=0
 }
 function quitar(){meta=null;soltar()}
 async function pedir(p){
  const para=meta
  pidiendo=true;proximo=reloj()+ESPERA
  try{
   const r=await buscar({x:p.x,z:p.z,a:p.a,X:para[0],Z:para[1],auto:!!p.seat})
   if(meta!==para)return
   if(!r||r.length<4){soltar();proximo=reloj()+REINTENTO;return}
   ruta=r;resta=new Float64Array(r.length/2);tramo=0
   for(let i=resta.length-2;i>=0;i--)resta[i]=resta[i+1]+hypot(r[2*i+2]-r[2*i],r[2*i+3]-r[2*i+1])
   // Quien está en un parque arranca lejos de la calle: eso no es desviarse.
   holgura=ubicar(p);alLlegar()
  }catch(e){
   if(meta===para)proximo=reloj()+REINTENTO
   console.warn('Ruta',e)
  }finally{pidiendo=false}
 }
 // Avanza hasta el punto de la línea más próximo, sin saltar a otra parte del recorrido que pase cerca.
 function ubicar(p){
  let cerca=Infinity
  const n=resta.length,tope=resta[tramo]-250
  for(let i=tramo;i<n-1&&(i===tramo||resta[i]>tope);i++){
   const x=ruta[2*i],z=ruta[2*i+1],dx=ruta[2*i+2]-x,dz=ruta[2*i+3]-z,l=dx*dx+dz*dz
   const t=l?max(0,min(1,((p.x-x)*dx+(p.z-z)*dz)/l)):0,d=hypot(x+t*dx-p.x,z+t*dz-p.z)
   if(d<cerca-.01){cerca=d;tramo=i;px=x+t*dx;pz=z+t*dz}
  }
  return cerca
 }
 // Una vez por cuadro. Devuelve los metros que faltan por las calles, o null si no hay línea.
 function seguir(p){
  if(!meta)return null
  if(p.seat?.avion){soltar();return null}
  let lejos=0
  if(ruta){
   lejos=ubicar(p)
   if(lejos<holgura)holgura=lejos
  }
  if((!ruta||lejos>holgura+DESVIO)&&!pidiendo&&reloj()>=proximo)pedir(p)
  if(!ruta)return null
  const i=tramo+1
  return lejos+hypot(ruta[2*i]-px,ruta[2*i+1]-pz)+resta[i]+hypot(meta[0]-ruta.at(-2),meta[1]-ruta.at(-1))
 }
 // El lienzo llega en metros del mundo; `s` son sus píxeles por metro y `radio`, lo que alcanza a verse.
 function pintar(ctx,p,s,ancho,radio=Infinity){
  if(!ruta)return
  ctx.save();ctx.lineCap=ctx.lineJoin='round';ctx.beginPath()
  if(hypot(px-p.x,pz-p.z)>9){ctx.moveTo(p.x,p.z);ctx.lineTo(px,pz)}else ctx.moveTo(px,pz)
  let x=px,z=pz,dentro=true
  const n=resta.length
  for(let i=tramo+1;i<=n;i++){
   const u=i<n?ruta[2*i]:meta[0],v=i<n?ruta[2*i+1]:meta[1]
   const fuera=min(x,u)>p.x+radio||max(x,u)<p.x-radio||min(z,v)>p.z+radio||max(z,v)<p.z-radio
   if(!fuera){if(!dentro)ctx.moveTo(x,z);ctx.lineTo(u,v)}
   dentro=!fuera;x=u;z=v
  }
  ctx.strokeStyle='#092a32';ctx.lineWidth=(ancho+ancho*.55)/s;ctx.stroke()
  ctx.strokeStyle='#62ffdf';ctx.lineWidth=ancho/s;ctx.stroke()
  ctx.restore()
 }
 return {fijar,quitar,seguir,pintar}
}
