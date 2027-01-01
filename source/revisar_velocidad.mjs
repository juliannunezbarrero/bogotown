// Compara la velocidad de esta copia con la de otra revisión: abre las dos en el mismo equipo, en la misma cuadra y a la misma hora
// del juego, recorre el mismo tramo de la carrera 16 y dice qué subió. Sale con 1 si algo pasa de su margen.
//
//   node source/revisar_velocidad.mjs                      contra origin/main
//   node source/revisar_velocidad.mjs --contra v8.0.91     contra otra revisión de git
//   node source/revisar_velocidad.mjs --contra /otra/dist  contra una carpeta
//   Opciones: --dist dist  --chrome /ruta/al/chrome  --salida informe.json  --resumen informe.md  --cuadros 240  --software 1 (sin tarjeta gráfica)
//
// No hay cifras guardadas que actualizar: siempre se mide contra otra versión, así que sirve igual en un Mac que en un servidor sin
// tarjeta gráfica. Sin tarjeta los cuadros por segundo no dicen nada, y por eso no están en los márgenes: se cuenta lo que la versión
// descarga, lo que le pide a la GPU y lo que ocupa el procesador. Si algo pasa, se repite y vale la mejor corrida de cada una: un equipo ocupado
// sólo puede hacer ver más lento de lo que es.
import {execFileSync,spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {existsSync,mkdtempSync,rmSync} from 'node:fs'
import {readFile,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {extname,join,normalize,resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {gzipSync} from 'node:zlib'

// [clave, qué es, unidad, margen relativo, margen en la unidad]. Falla lo que pasa de los dos.
export const MARGENES=[
 ['archivos','Archivos antes de entrar','',.05,15],
 ['descarga','Descarga antes de entrar','MB',.03,.5],
 ['codigo','Código descargado','MB',.03,.1],
 ['llamadas','Llamadas de dibujo por cuadro','',.05,20],
 ['triangulos','Triángulos por cuadro','miles',.05,50],
 ['gpu','Memoria de la GPU al terminar','MB',.05,20],
 ['memoria','Memoria de JavaScript al terminar','MB',.12,40],
 ['carga','Procesador durante la carga','s',.25,1.5],
 ['recorrido','Procesador por cuadro en el recorrido','ms',.25,3],
 ['tirones','Cuadros con más de 50 ms de procesador','',.5,6]
]
// Mezcla varias corridas de una versión: la mejor de cada cifra.
export const mejor=corridas=>Object.fromEntries(MARGENES.map(([k])=>[k,Math.min(...corridas.map(c=>c[k]))]))
export function comparar(antes,ahora){
 return MARGENES.map(([clave,que,unidad,relativo,minimo])=>{
  const a=antes[clave],b=ahora[clave]
  if(!Number.isFinite(a)||!Number.isFinite(b))throw Error('Falta la medida: '+que)
  return {clave,que,unidad,antes:a,ahora:b,cambio:a?(b-a)/a:0,pasa:b-a<=Math.max(minimo,a*relativo)}
 })
}
const cifra=n=>String(Math.round(n*100)/100)
export const tabla=filas=>['| Qué | Antes | Ahora | Cambio | |','| --- | ---: | ---: | ---: | --- |',
 ...filas.map(f=>`| ${f.que}${f.unidad?' ('+f.unidad+')':''} | ${cifra(f.antes)} | ${cifra(f.ahora)} | ${f.cambio>0?'+':''}${Math.round(f.cambio*1000)/10} % | ${f.pasa?'bien':'**subió**'} |`)].join('\n')

const TIPOS={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.ico':'image/x-icon','.txt':'text/plain','.mp3':'audio/mpeg'}
const COMPRIME=new Set(['.html','.js','.css','.json','.svg'])
const GANCHO='function tick(now){'
async function servir(dist){
 const guardado=new Map()
 const servidor=createServer(async(pide,da)=>{
  try{
   let ruta=normalize(decodeURIComponent(new URL(pide.url,'http://x').pathname));if(ruta.endsWith('/'))ruta+='index.html'
   const archivo=join(dist,ruta),tipo=extname(archivo);if(!archivo.startsWith(dist))throw 0
   if(!guardado.has(ruta)){
    let cuerpo=await readFile(archivo)
    // Un solo gancho, y sólo en memoria: quién mueve al jugador.
    if(ruta==='/juego.js'){
     const t=cuerpo.toString();if(t.split(GANCHO).length!==2)throw Error('No se reconoce el bucle del juego')
     cuerpo=Buffer.from(t.replace(GANCHO,GANCHO+'\n if(cargaInicial.hidden)globalThis.__mover?.(p)'))
    }
    guardado.set(ruta,COMPRIME.has(tipo)?gzipSync(cuerpo):cuerpo)
   }
   da.writeHead(200,{'content-type':TIPOS[tipo]||'application/octet-stream','cache-control':'no-store',...COMPRIME.has(tipo)?{'content-encoding':'gzip'}:{}});da.end(guardado.get(ruta))
  }catch{da.writeHead(404);da.end()}
 })
 await new Promise(r=>servidor.listen(0,'127.0.0.1',r))
 return servidor
}

// Corre en la página antes que el juego. Azar y reloj fijos: un martes a las diez, sin ciclovía y con el mismo tráfico en las dos.
function sonda(cuadros){
 const D=Date,corrido=D.UTC(2026,9,6,15)-D.now()
 globalThis.Date=class extends D{constructor(...a){if(a.length)super(...a);else super(D.now()+corrido)}static now(){return D.now()+corrido}}
 let s=20261006;Math.random=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
 const P=WebGL2RenderingContext.prototype,M=globalThis.__vel={bytes:0,llamadas:0,triangulos:0,ms:[],vistas:[],listo:false,fin:false,n:0}
 // Memoria: texturas y búferes por lo que se reserva. Los formatos raros cuentan 4 bytes por píxel: basta para comparar.
 const BPP={0x8229:1,0x822B:2,0x822D:2,0x822F:4,0x881A:8,0x8814:16,0x81A5:2,0x8230:8,0x8CAD:8},pesos=new WeakMap(),puesta=new Map()
 let unidad=0
 const pesar=(o,clave,n)=>{if(!o)return;let r=pesos.get(o);if(!r)pesos.set(o,r=new Map());M.bytes+=n-(r.get(clave)||0);r.set(clave,n)}
 const soltar=o=>{for(const n of (o&&pesos.get(o))?.values()??[])M.bytes-=n;pesos.delete(o)}
 const cara=t=>t>=0x8515&&t<=0x851A?0x8513:t,tex=t=>puesta.get(unidad+':'+cara(t))
 const envolver=(k,antes)=>{const f=P[k];P[k]=function(...a){antes.apply(this,a);return f.apply(this,a)}}
 envolver('activeTexture',u=>{unidad=u})
 envolver('bindTexture',(t,o)=>{puesta.set(unidad+':'+t,o)})
 envolver('bindBuffer',(t,o)=>{puesta.set('b'+t,o)})
 envolver('texImage2D',(t,l,f,...a)=>{const [w,h]=a.length>=6?a:[a[2]?.width||a[2]?.naturalWidth||0,a[2]?.height||a[2]?.naturalHeight||0];pesar(tex(t),t+':'+l,w*h*(BPP[f]??4))})
 envolver('texImage3D',(t,l,f,w,h,d)=>pesar(tex(t),t+':'+l,w*h*d*(BPP[f]??4)))
 envolver('texStorage2D',(t,n,f,w,h)=>pesar(tex(t),'s',w*h*(BPP[f]??4)*(t===0x8513?6:1)*(n>1?4/3:1)))
 envolver('texStorage3D',(t,n,f,w,h,d)=>pesar(tex(t),'s',w*h*d*(BPP[f]??4)*(n>1?4/3:1)))
 envolver('bufferData',(t,d,u,desde,n)=>pesar(puesta.get('b'+t),'s',typeof d==='number'?d:n?n*d.BYTES_PER_ELEMENT:d?.byteLength||0))
 envolver('deleteTexture',soltar);envolver('deleteBuffer',soltar)
 for(const [k,i,copias] of [['drawElements',1],['drawArrays',2],['drawElementsInstanced',1,4],['drawArraysInstanced',2,3],['drawRangeElements',3]])
  envolver(k,(...a)=>{M.llamadas++;M.triangulos+=a[i]/3*(copias?a[copias]:1)})
 // La extensión que dibuja muchas mallas en una llamada: también son triángulos.
 const pedir=P.getExtension
 P.getExtension=function(n){
  const e=pedir.call(this,n)
  if(n==='WEBGL_multi_draw'&&e&&!e.__vel){
   e.__vel=true
   for(const [k,desde] of [['multiDrawElementsWEBGL',1],['multiDrawArraysWEBGL',3]]){
    const f=e[k];e[k]=function(...a){const c=a[desde],o=a[desde+1],n=a.at(-1);M.llamadas++;for(let i=0;i<n;i++)M.triangulos+=c[o+i]/3;return f.apply(this,a)}
   }
  }
  return e
 }
 addEventListener('juego-listo',()=>{M.listo=true})
 // Metro y medio por cuadro hacia el sur: el mismo camino sin importar qué tan rápido dibuje el equipo.
 const QUIETO=20
 globalThis.__mover=p=>{
  if(!M.midiendo||M.fin)return
  p.x=0;p.z=-140+1.5*Math.max(0,M.n-QUIETO);p.a=Math.PI;p.pitch=.05;M.n++
 }
 const raf=requestAnimationFrame.bind(globalThis)
 globalThis.requestAnimationFrame=f=>raf(t=>{
  const n=M.n,l=M.llamadas,q=M.triangulos,t0=performance.now()
  f(t)
  if(M.n===n)return
  M.ms.push(performance.now()-t0);M.vistas.push([M.llamadas-l,M.triangulos-q])
  if(M.n>=cuadros+QUIETO)M.fin=true
 })
}

const dormir=ms=>new Promise(r=>setTimeout(r,ms))
function buscarChrome(dado){
 // En Windows Chrome cuelga de Archivos de programa o del perfil del usuario, y esas carpetas cambian de nombre con el idioma:
 // se arman con las variables del sistema en vez de escribirlas.
 const enWindows=[process.env.ProgramFiles,process.env['ProgramFiles(x86)'],process.env.LOCALAPPDATA].filter(Boolean)
  .map(d=>join(d,'Google','Chrome','Application','chrome.exe'))
 const l=[dado,process.env.CHROME,'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium','/opt/pw-browsers/chromium',...enWindows].filter(Boolean)
 const c=l.find(existsSync);if(!c)throw Error('No encuentro Chrome: pásalo con --chrome');return c
}
async function medir(dist,{chrome,cuadros,software}){
 const servidor=await servir(dist),perfil=mkdtempSync(join(tmpdir(),'velocidad-'))
 const proceso=spawn(chrome,['--headless=new','--remote-debugging-port=0','--user-data-dir='+perfil,'--no-first-run','--no-sandbox','--ignore-gpu-blocklist',
  '--disable-background-timer-throttling','--disable-renderer-backgrounding',...software?['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']:[],'about:blank'],{stdio:'ignore'})
 let ws
 try{
  let puerto
  for(let i=0;i<150&&!puerto;i++){await dormir(200);puerto=await readFile(join(perfil,'DevToolsActivePort'),'utf8').then(t=>t.split('\n')[0],()=>null)}
  if(!puerto)throw Error('Chrome no abrió')
  const pagina=(await (await fetch(`http://127.0.0.1:${puerto}/json`)).json()).find(t=>t.type==='page')
  ws=new WebSocket(pagina.webSocketDebuggerUrl);await new Promise((si,no)=>{ws.onopen=si;ws.onerror=no})
  let id=0,bytes=0,archivos=0,codigo=0,entro=false;const espera=new Map(),urls=new Map(),errores=[]
  ws.onmessage=e=>{
   const m=JSON.parse(e.data),q=m.params
   if(m.id){espera.get(m.id)?.(m);espera.delete(m.id)}
   else if(m.method==='Network.requestWillBeSent')urls.set(q.requestId,q.request.url)
   else if(m.method==='Network.loadingFinished'&&/^http/.test(urls.get(q.requestId))){if(!entro){archivos++;bytes+=q.encodedDataLength};if(/\.js(\?|$)/.test(urls.get(q.requestId)))codigo+=q.encodedDataLength}
   else if(m.method==='Runtime.exceptionThrown')errores.push(q.exceptionDetails.exception?.description||q.exceptionDetails.text)
  }
  const enviar=(method,params={})=>new Promise((si,no)=>{const n=++id;espera.set(n,m=>m.error?no(Error(m.error.message)):si(m.result));ws.send(JSON.stringify({id:n,method,params}))})
  const ver=async t=>(await enviar('Runtime.evaluate',{expression:t,returnByValue:true})).result?.value
  const ocupado=async()=>(await enviar('Performance.getMetrics')).metrics.find(m=>m.name==='TaskDuration').value
  for(const d of ['Page','Runtime','Network','Performance','HeapProfiler'])await enviar(d+'.enable')
  const [width,height]=software?[320,180]:[1280,720]
  await enviar('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false})
  await enviar('Page.addScriptToEvaluateOnNewDocument',{source:`(${sonda})(${cuadros})`})
  await enviar('Page.navigate',{url:`http://127.0.0.1:${servidor.address().port}/?lugar=reflejos&ciclovia=0&calidad=auto`})
  const hasta=async(expr,ms,que)=>{const t=Date.now();while(!await ver(expr)){if(Date.now()-t>ms)throw Error(que+(errores.length?': '+errores[0].slice(0,300):''));await dormir(200)}}
  await hasta('globalThis.__vel?.listo',150000,'El juego no terminó de cargar')
  entro=true
  const carga=await ocupado()
  // Lo que llega justo después de entrar no es del recorrido.
  await dormir(3000);await ver('__vel.midiendo=true')
  await hasta('__vel.fin',240000,'No se completó el recorrido')
  const r=JSON.parse(await ver('JSON.stringify({ms:__vel.ms,vistas:__vel.vistas,bytes:__vel.bytes})'))
  await enviar('HeapProfiler.collectGarbage')
  const memoria=(await enviar('Runtime.getHeapUsage')).usedSize
  if(errores.length)console.warn('Errores en la página: '+errores[0].slice(0,300))
  const medio=l=>l.reduce((a,b)=>a+b,0)/l.length,MB=1048576
  return {archivos,descarga:bytes/MB,codigo:codigo/MB,llamadas:medio(r.vistas.map(v=>v[0])),triangulos:medio(r.vistas.map(v=>v[1]))/1000,gpu:r.bytes/MB,memoria:memoria/MB,
   carga,recorrido:medio(r.ms),tirones:r.ms.filter(m=>m>50).length}
 }finally{
  ws?.close();proceso.kill();servidor.close();servidor.closeAllConnections();await dormir(400)
  try{rmSync(perfil,{recursive:true,force:true,maxRetries:5})}catch{}
 }
}

async function principal(){
 const arg={};for(let i=2;i<process.argv.length;i+=2)arg[process.argv[i].replace(/^--/,'')]=process.argv[i+1]
 const raiz=fileURLToPath(new URL('../',import.meta.url)),contra=arg.contra||'origin/main',dist=resolve(arg.dist||raiz+'dist')
 const opciones={chrome:buscarChrome(arg.chrome),cuadros:Number(arg.cuadros)||240,software:arg.software==='1'}
 let otra=resolve(contra),copia=null
 if(!existsSync(join(otra,'index.html'))){
  copia=mkdtempSync(join(tmpdir(),'velocidad-base-'));otra=join(copia,'dist')
  const tar=join(copia,'dist.tar')
  // El tar de GNU lee «C:\…» como si C fuera un servidor remoto y no se conecta: se extrae parado en la carpeta, con nombre
  // relativo, que no lleva dos puntos. Da igual qué tar haya en el camino.
  execFileSync('git',['archive','-o',tar,contra,'dist'],{cwd:raiz});execFileSync('tar',['-xf','dist.tar'],{cwd:copia});rmSync(tar)
 }
 try{
  const antes=[],ahora=[];let filas
  for(let vuelta=0;vuelta<2;vuelta++){
   // La segunda vuelta en el otro orden: el equipo se calienta.
   for(const [l,d,que] of vuelta?[[ahora,dist,'esta copia'],[antes,otra,contra]]:[[antes,otra,contra],[ahora,dist,'esta copia']]){
    const t=Date.now();l.push(await medir(d,opciones));console.log(`Medida ${que} en ${Math.round((Date.now()-t)/1000)} s`)
   }
   filas=comparar(mejor(antes),mejor(ahora))
   if(filas.every(f=>f.pasa))break
   if(!vuelta)console.log('Algo subió: se mide otra vez para descartar el ruido.')
  }
  const malas=filas.filter(f=>!f.pasa),texto=`## Velocidad contra ${contra}\n\n${malas.length?'Subió: '+malas.map(f=>f.que.toLowerCase()).join(', ')+'.':'Nada pasa de su margen.'}\n\n${tabla(filas)}\n`
  console.log('\n'+texto)
  if(arg.resumen)await writeFile(arg.resumen,texto)
  if(arg.salida)await writeFile(arg.salida,JSON.stringify({contra,antes,ahora,filas},null,1))
  process.exitCode=malas.length?1:0
 }finally{if(copia)rmSync(copia,{recursive:true,force:true})}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await principal().catch(e=>{console.error(e.message);process.exitCode=2})
