// Compara dos versiones aunque el equipo esté ocupado. Abre las dos a la vez,
// pausa una mientras corre la otra y las alterna cada segundo en el mismo punto
// de la calle: lo que haga el resto de la máquina les toca a ambas.
//   node source/medir_par.mjs distA distB [--pares 24] [--win 1728,913] [--escala 2]
//        [--poses "nombre:x,z,a,pitch;..."] [--ruta "x,z;x,z"] [--vel 27.8] [--salida f.json]
// Para comparar los modos en Retina: --consultaA calidad=maxima --consultaB calidad=reconstruida
// Poses quietas: tras cada cuadro lee un píxel y cuenta hilo + GPU. Ruta: sin
// esperar a la GPU ni tope de pantalla, el intervalo entre cuadros es el costo.
// El resultado es la mediana de las diferencias por pareja y su intervalo del 90 %.
import {spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {readFile,writeFile} from 'node:fs/promises'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {extname,join,resolve} from 'node:path'
const [distA,distB,...resto]=process.argv.slice(2),op=(k,d)=>{const i=resto.indexOf('--'+k);return i<0?d:resto[i+1]}
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),pares=+op('pares',24),vel=+op('vel',27.8)
const poses=op('poses','').split(';').filter(Boolean).map(s=>{const [n,c]=s.split(':'),[x,z,a,pitch=0]=c.split(',').map(Number);return {n,x,z,a,pitch}})
const ruta=op('ruta','').split(';').filter(Boolean).map(s=>s.split(',').map(Number))
if(!distA||!distB||(!poses.length&&!ruta.length)||!(vel>0)||!Number.isInteger(pares)||pares<1)
 throw Error('Indica dos carpetas y una ruta o poses válidas')
if(ruta.length&&(ruta.length<2||ruta.some(([x,z],i)=>!Number.isFinite(x)||!Number.isFinite(z)||
 (i&&x===ruta[i-1][0]&&z===ruta[i-1][1]))))throw Error('Ruta inválida')
const q=(v,p)=>{const o=v.slice().sort((a,b)=>a-b);return o.length?o[Math.min(o.length-1,Math.floor(o.length*p))]:NaN}
const tipos={'.js':'text/javascript','.json':'application/json','.html':'text/html','.css':'text/css','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.svg':'image/svg+xml'}
const cerrar=[]
// Al cancelarla no puede dejar sus dos navegadores abiertos: siguen cargando la GPU.
for(const s of ['SIGTERM','SIGINT'])process.on(s,async()=>{for(const c of cerrar)await c();process.exit(1)})
function compuerta(){
 const raf=window.requestAnimationFrame.bind(window),M=window.__m={pausa:false,t:[],sinc:false,previo:0,dist:0}
 let cola=[],gl=null
 const px=new Uint8Array(4)
 const pedir=cb=>raf(t=>{
  if(M.pausa){cola.push(cb);return}
  const a=performance.now()
  if(M.dib){M.cuentas.push([M.dib,M.tri]);if(M.cuentas.length>400)M.cuentas.shift();M.dib=M.tri=0}
  if(M.sinc)gl??=document.querySelector('#game')?.getContext('webgl2')
  if(!M.sinc&&M.previo)M.t.push(a-M.previo)
  M.dt=M.previo?a-M.previo:0;M.previo=a
  cb(t)
  if(M.sinc&&gl){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);M.t.push(performance.now()-a)}
 })
 window.requestAnimationFrame=pedir
 // Qué dibuja cada página: si no es lo mismo, la diferencia de tiempo no dice nada.
 M.dib=M.tri=0;M.cuentas=[]
 const P=WebGL2RenderingContext.prototype,contar=(o,k,f)=>{const v=o[k];if(v)o[k]=function(...a){M.dib++;M.tri+=f(a)/3;return v.apply(this,a)}}
 contar(P,'drawElements',a=>a[1]);contar(P,'drawArrays',a=>a[2]);contar(P,'drawElementsInstanced',a=>a[1]*a[4]);contar(P,'drawArraysInstanced',a=>a[2]*a[3])
 const ext=P.getExtension
 P.getExtension=function(n){const e=ext.call(this,n);if(e&&n==='WEBGL_multi_draw'&&!e.__par){e.__par=true;contar(e,'multiDrawElementsWEBGL',a=>{let s=0;for(let i=0;i<a[6];i++)s+=a[1][a[2]+i];return s})}return e}
 M.parar=()=>{M.pausa=true;const t=M.t;M.t=[];return t}
 M.seguir=()=>{M.pausa=false;M.previo=0;M.t=[];const c=cola;cola=[];for(const cb of c)pedir(cb)}
}
async function abrir(dist,consulta=''){
 dist=resolve(dist)
 let juego=await readFile(join(dist,'juego.js'),'utf8');const marca='function tick(now){'
 if(juego.split(marca).length!==2)throw Error('No se reconoce el bucle')
 juego=juego.replace(marca,marca+'\n if(cargaInicial.hidden)globalThis.__mover?.(p)')
 const servidor=createServer(async(req,res)=>{try{
  let r=decodeURIComponent(new URL(req.url,'http://x').pathname);if(r.endsWith('/'))r+='index.html'
  const f=join(dist,r);if(!f.startsWith(dist))throw 0
  const d=r==='/juego.js'?Buffer.from(juego):await readFile(f)
  res.writeHead(200,{'content-type':tipos[extname(f)]||'application/octet-stream'});res.end(d)
 }catch{res.writeHead(404);res.end()}}).listen(0,'127.0.0.1')
 await new Promise(r=>servidor.once('listening',r))
 const cdp=20000+Math.floor(Math.random()*20000),perfil=mkdtempSync(tmpdir()+'/par-')
 const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+cdp,'--user-data-dir='+perfil,
  '--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+op('win','1728,913'),'--force-device-scale-factor='+op('escala','2'),
  '--disable-gpu-vsync','--disable-frame-rate-limit','--no-first-run','about:blank'],{stdio:'ignore'})
 cerrar.push(async()=>{chrome.kill();servidor.close();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}})
 let info;for(let i=0;i<120;i++){await sleep(250);try{info=await (await fetch(`http://127.0.0.1:${cdp}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
 const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0;const espera=new Map(),errores=[]
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){espera.get(m.id)?.(m);espera.delete(m.id)}
  if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,300))}
 const send=(method,params={})=>new Promise(r=>{espera.set(++id,r);ws.send(JSON.stringify({id,method,params}))})
 const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result?.result?.value
 await send('Page.enable');await send('Runtime.enable')
 await send('Page.addScriptToEvaluateOnNewDocument',{source:`(${compuerta})()`})
 const p=poses[0]||{x:ruta[0][0],z:ruta[0][1],a:3.137,pitch:.05}
 const params=new URLSearchParams(consulta)
 if(!params.has('calidad'))params.set('calidad','maxima')
 params.set('calle',[p.x,p.z,p.a,p.pitch].join(','))
 await send('Page.navigate',{url:`http://127.0.0.1:${servidor.address().port}/?${params}`})
 for(let i=0;i<300;i++){await sleep(400);if(await ev(`document.querySelector('#loading')?.hidden===true`))break}
 if(!await ev(`document.querySelector('#loading')?.hidden===true`))throw Error('Carga incompleta en '+dist)
 console.log(dist,params.get('calidad'),await ev(`(c=>c.width+' × '+c.height)(document.querySelector('#game'))`))
 return {ev,errores}
}
// Diferencia relativa por pareja, con intervalo por remuestreo.
function resumir(A,B,f){
 const r=A.map((a,i)=>f(B[i])/f(a)-1).filter(Number.isFinite),m=[]
 for(let k=0;k<2000;k++)m.push(q(r.map(()=>r[Math.floor(Math.random()*r.length)]),.5))
 return {cambio:q(r,.5),bajo:q(m,.05),alto:q(m,.95)}
}
const por=x=>(x*100).toFixed(1).padStart(6)+'%'
const J=[]
try{
 const a=await abrir(distA,op('consultaA',''));await a.ev('__m.parar()')
 const b=await abrir(distB,op('consultaB',''));await b.ev('__m.parar()')
 const V=[a,b]
 for(const p of poses){
  for(const v of V){
   await v.ev(`globalThis.__mover=p=>{p.x=${p.x};p.z=${p.z};p.a=${p.a};p.pitch=${p.pitch}};__m.sinc=true;__m.seguir()`)
   await sleep(7000);await v.ev('__m.parar()')
  }
  const D=[[],[]]
  for(let i=0;i<pares;i++)for(const k of i&1?[1,0]:[0,1]){
   await V[k].ev('__m.seguir()');await sleep(900)
   D[k].push((await V[k].ev('__m.parar()')).slice(4))
  }
  const med=resumir(D[0],D[1],v=>q(v,.5)),p20=resumir(D[0],D[1],v=>q(v,.2))
  console.log(`${p.n.padEnd(10)} A ${q(D[0].flat(),.5).toFixed(1)} ms  B ${q(D[1].flat(),.5).toFixed(1)} ms   cambio${por(med.cambio)}  [${por(med.bajo)},${por(med.alto)}]   p20${por(p20.cambio)}  [${por(p20.bajo)},${por(p20.alto)}]`)
  for(const [k,n] of [[0,'A'],[1,'B']]){
   const c=await V[k].ev('__m.cuentas');console.log(`           ${n}: ${q(c.map(x=>x[0]),.5)} dibujos, ${Math.round(q(c.map(x=>x[1]),.5)/1000)} mil triángulos por cuadro`)
  }
  J.push({pose:p.n,D})
 }
 if(ruta.length){
  const largos=ruta.slice(1).map((r,i)=>Math.hypot(r[0]-ruta[i][0],r[1]-ruta[i][1])),total=largos.reduce((x,y)=>x+y,0)
  const tramo=28,n=Math.floor(total/tramo)
  if(!n)throw Error('La ruta debe medir al menos 28 m')
  for(const v of V){
   await v.ev(`(()=>{const R=${JSON.stringify(ruta)},L=${JSON.stringify(largos)};__m.dist=0;__m.meta=0;__m.sinc=false
    globalThis.__mover=p=>{__m.dist=Math.min(__m.meta,__m.dist+Math.min(100,__m.dt)*.001*${vel})
     let s=__m.dist,i=0;while(i<L.length-1&&s>L[i])s-=L[i++]
     const a=R[i],b=R[i+1],u=s/L[i];p.x=a[0]+(b[0]-a[0])*u;p.z=a[1]+(b[1]-a[1])*u;p.a=Math.atan2(b[0]-a[0],-(b[1]-a[1]));p.pitch=.05
     if(__m.dist>=__m.meta)__m.llego=true}
    __m.seguir()})()`)
   await sleep(7000);await v.ev('__m.parar()')
  }
  const D=[[],[]]
  for(let i=1;i<=n;i++)for(const k of i&1?[0,1]:[1,0]){
   await V[k].ev(`__m.meta=${i*tramo};__m.llego=false;__m.seguir()`)
   const plazo=Math.max(200,Math.ceil(tramo/vel*160))
   for(let j=0;j<plazo;j++){await sleep(25);if(await V[k].ev('__m.llego'))break}
   if(!await V[k].ev('__m.llego'))throw Error('Tramo incompleto '+i+' en la versión '+k)
   D[k].push((await V[k].ev('__m.parar()')).slice(1))
  }
  for(const [n,f] of [['mediana',v=>q(v,.5)],['p90',v=>q(v,.9)],['peor cuadro',v=>Math.max(...v)]]){
   const r=resumir(D[0],D[1],f);console.log(`ruta ${n.padEnd(12)} cambio${por(r.cambio)}  [${por(r.bajo)},${por(r.alto)}]`)
  }
  for(const [k,n] of [[0,'A'],[1,'B']]){const v=D[k].flat();console.log(`ruta ${n}: ${v.length} cuadros, p50 ${q(v,.5).toFixed(1)}  p95 ${q(v,.95).toFixed(1)}  p99 ${q(v,.99).toFixed(1)}  máx ${Math.max(...v).toFixed(0)} ms; >33 ms: ${v.filter(x=>x>33).length}  >50: ${v.filter(x=>x>50).length}  >100: ${v.filter(x=>x>100).length}`)}
  J.push({ruta,D})
 }
 const e=[...new Set([...a.errores,...b.errores])];if(e.length)console.log('ERRORES',e.slice(0,5))
 if(op('salida'))await writeFile(op('salida'),JSON.stringify(J))
}finally{for(const c of cerrar)await c()}
process.exit(0)
