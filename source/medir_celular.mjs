// Abre el juego como lo abriría un celular Android flojo y cuenta lo que le pide a la GPU: memoria de texturas,
// destinos de dibujo y búferes, llamadas de dibujo, triángulos y tiempo por cuadro. Chrome sin ventana, con la GPU
// real del computador: el tiempo sirve para comparar dos corridas, no como el de un Adreno. La memoria sí es la misma
// cuenta en cualquier equipo, porque sale de lo que la página reserva.
//
//   node source/medir_celular.mjs
//   node source/medir_celular.mjs --tarjeta 'PowerVR Rogue GE8320' --memoria 4 --consulta 'lugar=centro'
//   node source/medir_celular.mjs --tarjeta 'Adreno (TM) 740' --memoria 8 --foto /tmp/alto.png
//
// Tras medir quieto camina corriendo en línea recta (--recorrido 30 segundos, 0 lo quita) y da el P95 y el P99 del tiempo
// entre cuadros. --freno 4 frena el procesador cuatro veces, como el de un celular barato.
// --adb 1 mide en el Chrome de un Android de verdad conectado por USB con la depuración activa: sin disfraz ni freno,
// con su tarjeta, su memoria y su pantalla.
// Opciones: --dist dist  --win 393,851  --dpr 2.75  --quieto 12000 (ms tras abrir)  --cuadros 240  --salida archivo.json
import {spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {readFile,writeFile} from 'node:fs/promises'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {extname,join,resolve,normalize} from 'node:path'
import {fileURLToPath} from 'node:url'

const arg=Object.fromEntries(process.argv.slice(2).join(' ').split(/\s*--/).filter(Boolean).map(s=>{
 const i=s.indexOf(' ');return i<0?[s,'1']:[s.slice(0,i),s.slice(i+1).trim().replace(/^'|'$/g,'')]
}))
const num=(k,d)=>arg[k]===undefined?d:Number(arg[k])
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const dist=resolve(arg.dist||fileURLToPath(new URL('../dist',import.meta.url)))
const [ancho,alto]=(arg.win||'393,851').split(',').map(Number),dpr=num('dpr',2.75)
const real=!!arg.adb
const tarjeta=real?null:arg.tarjeta||'Adreno (TM) 610',memoria=real?0:num('memoria',4)
const UA='Mozilla/5.0 (Linux; Android 13; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36'

const TIPOS={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.ico':'image/x-icon','.txt':'text/plain','.xml':'text/xml','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wasm':'application/wasm'}
const servidor=createServer(async(pide,da)=>{
 try{
  let ruta=normalize(decodeURIComponent(new URL(pide.url,'http://x').pathname));if(ruta.endsWith('/'))ruta+='index.html'
  const archivo=join(dist,ruta);if(!archivo.startsWith(dist))throw 0
  const cuerpo=await readFile(archivo)
  da.writeHead(200,{'content-type':TIPOS[extname(archivo)]||'application/octet-stream','cache-control':'no-store'});da.end(cuerpo)
 }catch{da.writeHead(404);da.end()}
})
await new Promise(r=>servidor.listen(0,'127.0.0.1',r))
const base=`http://127.0.0.1:${servidor.address().port}/`

// Corre antes que la página. Se hace pasar por el celular y lleva la cuenta de lo que se reserva en la GPU.
const sonda=`(()=>{
 const TARJETA=${JSON.stringify(tarjeta)},MEMORIA=${memoria}
 if(TARJETA)try{Object.defineProperty(Navigator.prototype,'deviceMemory',{get:()=>MEMORIA,configurable:true})}catch{}
 const P=WebGL2RenderingContext.prototype
 const M=window.__gpu={texturas:0,destinos:0,buferes:0,programas:0,llamadas:0,triangulos:0,cuadros:0,ms:[],js:[],entre:[],porCuadro:[],activo:false,listo:false,perdido:false,mayores:[]}
 addEventListener('juego-listo',()=>{M.listo=true})
 const pedir=P.getParameter
 if(TARJETA)P.getParameter=function(p){return p===0x9246?TARJETA:p===0x9245?'Qualcomm':pedir.call(this,p)}
 // Bytes por píxel de cada formato interno. Lo que no está aquí cuenta 4.
 const B={0x1903:1,0x8229:1,0x1906:1,0x1909:1,0x822D:2,0x822B:2,0x190A:2,0x8227:4,0x822F:4,0x822E:4,0x8230:8,
  0x881A:8,0x881B:8,0x8814:16,0x8815:16,0x81A5:2,0x81A6:4,0x8CAC:4,0x88F0:4,0x8CAD:8,0x1902:4,0x8D62:2,0x8C3A:4}
 const bpp=f=>B[f]??4
 const peso=new WeakMap()
 const cadena=(w,h,d,niveles,tres)=>{let n=0;for(let i=0;i<niveles;i++){n+=Math.max(1,w>>i)*Math.max(1,h>>i)*(tres?Math.max(1,d>>i):d)}return n}
 // Qué textura está puesta en cada unidad y destino.
 let unidad=0;const puesta=new Map()
 const act=P.activeTexture;P.activeTexture=function(u){unidad=u;return act.call(this,u)}
 const bt=P.bindTexture;P.bindTexture=function(t,x){puesta.set(unidad+':'+t,x);return bt.call(this,t,x)}
 const destinoDe=t=>t>=0x8515&&t<=0x851A?0x8513:t
 const tex=t=>puesta.get(unidad+':'+destinoDe(t))
 function anotar(o,clave,bytes,campo,nombre){
  if(!o)return
  let r=peso.get(o);if(!r)peso.set(o,r={campo,partes:new Map(),mips:false})
  const antes=r.partes.get(clave)||0;r.partes.set(clave,bytes);M[campo]+=(bytes-antes)*(r.mips&&campo==='texturas'?4/3:1)
  if(bytes>=1<<19)M.mayores.push([campo,nombre,Math.round(bytes/104857.6)/10])
 }
 function soltar(o){const r=o&&peso.get(o);if(!r)return;let n=0;for(const v of r.partes.values())n+=v;M[r.campo]-=n*(r.mips&&r.campo==='texturas'?4/3:1);peso.delete(o)}
 const lado=s=>[s?.videoWidth||s?.naturalWidth||s?.displayWidth||s?.width||0,s?.videoHeight||s?.naturalHeight||s?.displayHeight||s?.height||0]
 const ti2=P.texImage2D;P.texImage2D=function(t,nivel,f,a,b,c){
  const [w,h]=arguments.length>=9?[a,b]:lado(c)
  anotar(tex(t),t+':'+nivel,w*h*bpp(f),'texturas',w+'x'+h+' f'+f.toString(16));return ti2.apply(this,arguments)}
 const ti3=P.texImage3D;P.texImage3D=function(t,nivel,f,w,h,d){anotar(tex(t),t+':'+nivel,w*h*d*bpp(f),'texturas',w+'x'+h+'x'+d);return ti3.apply(this,arguments)}
 const ts2=P.texStorage2D;P.texStorage2D=function(t,niveles,f,w,h){anotar(tex(t),'s',cadena(w,h,1,niveles)*bpp(f)*(t===0x8513?6:1),'texturas',w+'x'+h+' f'+f.toString(16)+' n'+niveles);return ts2.apply(this,arguments)}
 const ts3=P.texStorage3D;P.texStorage3D=function(t,niveles,f,w,h,d){anotar(tex(t),'s',cadena(w,h,d,niveles,t===0x806F)*bpp(f),'texturas',w+'x'+h+'x'+d+' f'+f.toString(16));return ts3.apply(this,arguments)}
 const gm=P.generateMipmap;P.generateMipmap=function(t){
  const o=tex(t),r=o&&peso.get(o)
  if(r&&!r.mips&&!r.partes.has('s')){let n=0;for(const v of r.partes.values())n+=v;r.mips=true;M.texturas+=n/3}
  return gm.apply(this,arguments)}
 const dt=P.deleteTexture;P.deleteTexture=function(o){soltar(o);return dt.call(this,o)}
 let rb=null
 const brb=P.bindRenderbuffer;P.bindRenderbuffer=function(t,o){rb=o;return brb.call(this,t,o)}
 const rs=P.renderbufferStorage;P.renderbufferStorage=function(t,f,w,h){anotar(rb,'s',w*h*bpp(f),'destinos',w+'x'+h+' f'+f.toString(16));return rs.apply(this,arguments)}
 const rsm=P.renderbufferStorageMultisample;P.renderbufferStorageMultisample=function(t,n,f,w,h){anotar(rb,'s',w*h*bpp(f)*Math.max(1,n),'destinos',w+'x'+h+' f'+f.toString(16)+' x'+n);return rsm.apply(this,arguments)}
 const drb=P.deleteRenderbuffer;P.deleteRenderbuffer=function(o){soltar(o);return drb.call(this,o)}
 const bufer=new Map()
 const bb=P.bindBuffer;P.bindBuffer=function(t,o){bufer.set(t,o);return bb.call(this,t,o)}
 const bd=P.bufferData;P.bufferData=function(t,dato){
  const n=typeof dato==='number'?dato:arguments.length>3?(arguments[4]||dato.length-arguments[3])*(dato.BYTES_PER_ELEMENT||1):dato?.byteLength||0
  anotar(bufer.get(t),'s',n,'buferes','bufer');return bd.apply(this,arguments)}
 const db=P.deleteBuffer;P.deleteBuffer=function(o){soltar(o);return db.call(this,o)}
 const X=window.__exp={};let vw=0
 const lp=P.linkProgram;P.linkProgram=function(){M.programas++;return lp.apply(this,arguments)}
 for(const k of ['drawElements','drawElementsInstanced','drawArrays','drawArraysInstanced','drawRangeElements']){
  const f=P[k],indice=k==='drawArrays'||k==='drawArraysInstanced'?2:k==='drawRangeElements'?3:1,copias=/Instanced/.test(k)
  P[k]=function(){
   M.llamadas++;M.triangulos+=arguments[indice]/3*(copias?arguments[arguments.length-1]:1)
   // --ablar: se anulan los dibujos de la vista principal (el viewport mide lo del lienzo) o los de las demás pasadas.
   const principal=vw===this.drawingBufferWidth
   if(X.sinDibujo||X.sinPrincipal&&principal||X.sinSecundarios&&!principal)return
   // sinPixeles: la vista principal se recorta a un píxel. Los vértices se procesan igual y casi nada se pinta.
   if(X.sinPixeles&&principal){
    if(!recorte)en.call(this,0x0C11)
    sc.call(this,0,0,1,1)
    try{return f.apply(this,arguments)}finally{sc.call(this,caja[0],caja[1],caja[2],caja[3]);if(!recorte)dis.call(this,0x0C11)}
   }
   return f.apply(this,arguments)}
 }
 // El recorte que dejó puesto el juego, para devolverlo sin preguntarle a la GPU.
 let recorte=false;const caja=[0,0,1,1]
 const en=P.enable,dis=P.disable,sc=P.scissor
 P.enable=function(c){if(c===0x0C11)recorte=true;return en.call(this,c)}
 P.disable=function(c){if(c===0x0C11)recorte=false;return dis.call(this,c)}
 P.scissor=function(x,y,w,h){caja[0]=x;caja[1]=y;caja[2]=w;caja[3]=h;return sc.call(this,x,y,w,h)}
 const vp=P.viewport;P.viewport=function(x,y,w){vw=w;return vp.apply(this,arguments)}
 // Tras cada cuadro se lee un píxel: obliga a esperar a la GPU, así el tiempo incluye su trabajo.
 const px=new Uint8Array(4),raf=window.requestAnimationFrame.bind(window)
 let gl=null,ll=0,tr=0,antes=0
 window.requestAnimationFrame=fn=>raf(t=>{
  const t0=performance.now();ll=M.llamadas;tr=M.triangulos
  fn(t)
  if(!M.activo)return
  gl??=document.querySelector('#game')?.getContext('webgl2')
  if(gl&&M.llamadas>ll){M.js.push(performance.now()-t0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);const fin=performance.now();M.ms.push(fin-t0);if(antes)M.entre.push(fin-antes);antes=fin;M.porCuadro.push([M.llamadas-ll,M.triangulos-tr]);M.cuadros++}
 })
 addEventListener('webglcontextlost',()=>{M.perdido=true},true)
})()`

const puerto=9700+Math.floor(Math.random()*200),perfil=real?null:mkdtempSync(join(tmpdir(),'medir-celular-'))
const adb=(...a)=>new Promise((si,no)=>{const p=spawn('adb',a,{stdio:['ignore','pipe','pipe']});let o='';p.stdout.on('data',d=>o+=d);p.stderr.on('data',d=>o+=d);p.on('close',c=>c?no(Error('adb '+a.join(' ')+': '+o.trim())):si(o.trim()))})
let chrome=null
if(real){
 // El teléfono pide la página a su propio localhost y el cable la trae de este computador.
 const p=servidor.address().port
 await adb('reverse','tcp:'+p,'tcp:'+p)
 await adb('shell','svc','power','stayon','usb')
 await adb('shell','input','keyevent','KEYCODE_WAKEUP')
 await adb('shell','am','start','-n','com.android.chrome/com.google.android.apps.chrome.Main','-d','about:blank')
 await sleep(2500)
 await adb('forward','tcp:'+puerto,'localabstract:chrome_devtools_remote')
}else chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+puerto,'--user-data-dir='+perfil,
 '--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist',`--window-size=${ancho},${alto}`,'--disable-gpu-vsync','--disable-frame-rate-limit','--no-first-run',
 '--disable-background-timer-throttling','--disable-renderer-backgrounding','--autoplay-policy=no-user-gesture-required','about:blank'],{stdio:'ignore'})
const med=v=>{const s=v.slice().sort((a,b)=>a-b);return s.length?s[s.length>>1]:NaN}
const pct=(v,q)=>{const s=v.slice().sort((a,b)=>a-b);return s.length?Math.round(s[Math.min(s.length-1,Math.ceil(s.length*q)-1)]*10)/10:NaN}
const media=v=>v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):NaN
const mb=n=>Math.round(n/1048576*10)/10
let salida=1
try{
 let info
 for(let i=0;i<60;i++){await sleep(500);try{info=await (await fetch(`http://127.0.0.1:${puerto}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
 // En el teléfono, la pestaña en blanco que se acaba de abrir: las que ya tenía no se tocan.
 const pagina=info.find(t=>t.type==='page'&&(!real||t.url==='about:blank'))??info.find(t=>t.type==='page')
 const ws=new WebSocket(pagina.webSocketDebuggerUrl)
 await new Promise(r=>ws.onopen=r)
 let id=0;const espera=new Map(),errores=[]
 ws.onmessage=e=>{
  const m=JSON.parse(e.data)
  if(m.id&&espera.has(m.id)){espera.get(m.id)(m);espera.delete(m.id)}
  if(m.method==='Runtime.exceptionThrown')errores.push(String(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text).slice(0,240))
  if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errores.push(m.params.args.map(a=>a.value||a.description).join(' ').slice(0,240))
 }
 const enviar=(method,params={})=>new Promise(r=>{const i=++id;espera.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
 const ev=async expr=>{const r=await enviar('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)throw Error(JSON.stringify(r.result.exceptionDetails).slice(0,400));return r.result?.result?.value}
 await enviar('Page.enable');await enviar('Runtime.enable')
 if(!real){
  await enviar('Emulation.setDeviceMetricsOverride',{width:ancho,height:alto,deviceScaleFactor:dpr,mobile:true,screenWidth:ancho,screenHeight:alto})
  await enviar('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5})
  await enviar('Emulation.setUserAgentOverride',{userAgent:UA,platform:'Linux armv8l',userAgentMetadata:{platform:'Android',platformVersion:'13.0.0',architecture:'',model:'M2003J15SC',mobile:true,brands:[{brand:'Chromium',version:'131'},{brand:'Google Chrome',version:'131'}]}})
 }
 await enviar('Page.addScriptToEvaluateOnNewDocument',{source:sonda})
 if(!real&&num('freno',1)>1)await enviar('Emulation.setCPUThrottlingRate',{rate:num('freno',1)})
 const t0=Date.now()
 await enviar('Page.navigate',{url:base+(arg.consulta?'?'+arg.consulta:'')})
 let listo=false
 for(let i=0;i<240&&!listo;i++){await sleep(1000);listo=await ev('!!window.__gpu?.listo').catch(()=>false)}
 const carga=Date.now()-t0
 const alAbrir=listo?JSON.parse(await ev('JSON.stringify({t:__gpu.texturas,d:__gpu.destinos,b:__gpu.buferes})')):null
 await sleep(num('quieto',12000))
 await ev('__gpu.ms.length=0;__gpu.js.length=0;__gpu.porCuadro.length=0;__gpu.cuadros=0;__gpu.activo=true')
 const quiere=num('cuadros',240)
 for(let i=0;i<300;i++){await sleep(100);if(await ev('__gpu.cuadros')>=quiere)break}
 const quieto=JSON.parse(await ev('JSON.stringify({ms:__gpu.ms,js:__gpu.js,porCuadro:__gpu.porCuadro})'))
 // Qué parte del cuadro es cada cosa: se anulan dibujos por turnos y se mide la mediana de cada turno.
 let ablacion=null
 if(arg.ablar){
  ablacion={}
  // Varias vueltas alternando: el teléfono se calienta y la escena cambia, y así cada turno carga con lo mismo.
  const turnos=['nada','sinPixeles','sinPrincipal','sinSecundarios','sinDibujo'],junta=Object.fromEntries(turnos.map(k=>[k,{ms:[],js:[]}]))
  for(let v=0;v<num('vueltas',3);v++)for(const k of turnos){
   await ev(`for(const k in __exp)__exp[k]=false;${k==='nada'?'':`__exp.${k}=true;`}__gpu.ms.length=0;__gpu.js.length=0;__gpu.cuadros=0`)
   const n=num('turno',20)
   for(let i=0;i<300;i++){await sleep(100);if(await ev('__gpu.cuadros')>=n+6)break}
   const t=JSON.parse(await ev('JSON.stringify({ms:__gpu.ms.slice(6),js:__gpu.js.slice(6)})'))
   junta[k].ms.push(...t.ms);junta[k].js.push(...t.js)
  }
  for(const k of turnos)ablacion[k]=[Math.round(med(junta[k].ms)*10)/10,Math.round(med(junta[k].js)*10)/10]
  await ev('for(const k in __exp)__exp[k]=false')
 }
 // --evaluar archivo.js: código que corre en la página ya abierta; lo que devuelve sale en el informe.
 const extra=arg.evaluar?await ev(await readFile(arg.evaluar,'utf8')):null
 // --perfil 8: muestrea el procesador esos segundos, quieto, y da las funciones que más tiempo propio gastan.
 let perfil=null
 if(arg.perfil){
  await enviar('Profiler.enable');await enviar('Profiler.setSamplingInterval',{interval:500});await enviar('Profiler.start')
  const c0=await ev('__gpu.cuadros');await sleep(num('perfil',8)*1000)
  const c1=await ev('__gpu.cuadros'),{profile}=(await enviar('Profiler.stop')).result
  const propio=new Map(),porArchivo=new Map(),dt=profile.timeDeltas,nodo=new Map(profile.nodes.map(n=>[n.id,n]))
  profile.samples.forEach((id,i)=>{
   const f=nodo.get(id).callFrame,archivo=f.url.split('/').pop().split('?')[0]||'(motor)',k=(f.functionName||'(anónima)')+' '+archivo+':'+(f.lineNumber+1)
   propio.set(k,(propio.get(k)||0)+dt[i]);porArchivo.set(archivo,(porArchivo.get(archivo)||0)+dt[i])
  })
  const n=Math.max(1,c1-c0),fila=m=>[...m].sort((a,b)=>b[1]-a[1]).slice(0,num('lista',14)).map(([k,v])=>(v/1000/n).toFixed(1)+' ms  '+k)
  perfil={cuadros:n,funciones:fila(propio),archivos:fila(porArchivo)}
 }
 // A correr: las cuadras nuevas se piden, se arman y suben mientras se mide.
 const recorrido=num('recorrido',30)
 let andando=null
 if(recorrido>0){
  await ev(`__gpu.entre.length=0;__gpu.porCuadro.length=0;for(const code of ['KeyW','ShiftLeft'])dispatchEvent(new KeyboardEvent('keydown',{code,bubbles:true}))`)
  await sleep(recorrido*1000)
  andando=JSON.parse(await ev(`(()=>{for(const code of ['KeyW','ShiftLeft'])dispatchEvent(new KeyboardEvent('keyup',{code,bubbles:true}));return JSON.stringify({entre:__gpu.entre,porCuadro:__gpu.porCuadro})})()`))
 }
 const r=JSON.parse(await ev(`JSON.stringify({...__gpu,ms:0,js:0,entre:0,porCuadro:0,mayores:__gpu.mayores.slice(0,4000),tactil:matchMedia('(pointer:coarse)').matches,tarjetaReal:(g=>{const d=g?.getExtension('WEBGL_debug_renderer_info');return g?String(g.getParameter(d?d.UNMASKED_RENDERER_WEBGL:g.RENDERER)):''})(document.querySelector('#game')?.getContext('webgl2')),memoriaReal:navigator.deviceMemory||0,ua:navigator.userAgent,lienzo:[document.querySelector('#game').width,document.querySelector('#game').height],js:performance.memory?.usedJSHeapSize||0,niveles:globalThis.__nivel||null})`))
 if(arg.foto){const f=await enviar('Page.captureScreenshot',{format:'png'});await writeFile(arg.foto,Buffer.from(f.result.data,'base64'))}
 const total=r.texturas+r.destinos+r.buferes
 const mayores=new Map();for(const [campo,nombre,n] of r.mayores){const k=campo+' '+nombre;mayores.set(k,[n,(mayores.get(k)?.[1]||0)+1])}
 const informe={tarjeta:r.tarjetaReal,memoria:r.memoriaReal,real,tactil:r.tactil,abrio:listo,perdido:r.perdido,carga_s:Math.round(carga/100)/10,lienzo:r.lienzo.join('x'),
  gpu_mb:mb(total),texturas_mb:mb(r.texturas),destinos_mb:mb(r.destinos),buferes_mb:mb(r.buferes),gpu_al_abrir_mb:alAbrir?mb(alAbrir.t+alAbrir.d+alAbrir.b):null,js_mb:mb(r.js),
  programas:r.programas,cuadros:quieto.ms.length,ms_cuadro:Math.round(med(quieto.ms)*100)/100,ms_js:Math.round(med(quieto.js)*100)/100,llamadas:med(quieto.porCuadro.map(q=>q[0])),triangulos:media(quieto.porCuadro.map(q=>q[1])),
  ...andando?{andando_cuadros:andando.entre.length,andando_p50:pct(andando.entre,.5),andando_p95:pct(andando.entre,.95),andando_p99:pct(andando.entre,.99),andando_max:pct(andando.entre,1),andando_cortes50:andando.entre.filter(v=>v>=50).length,andando_llamadas:med(andando.porCuadro.map(q=>q[0])),andando_triangulos:media(andando.porCuadro.map(q=>q[1]))}:{},
  ...ablacion?{ablacion}:{},...extra?{extra}:{},...perfil?{perfil}:{},
  mayores:[...mayores].sort((a,b)=>b[1][0]*b[1][1]-a[1][0]*a[1][1]).slice(0,num("lista",14)).map(([k,[n,c]])=>`${k}: ${n} MB × ${c}`),errores:[...new Set(errores)].slice(0,8)}
 console.log(JSON.stringify(informe,null,1))
 if(arg.salida)await writeFile(arg.salida,JSON.stringify(informe))
 salida=listo&&!r.perdido&&r.tactil?0:1
 ws.close()
}finally{
 if(real){for(const a of [['forward','--remove','tcp:'+puerto],['reverse','--remove','tcp:'+servidor.address().port],['shell','svc','power','stayon','false']])await adb(...a).catch(()=>{})}
 else{chrome.kill();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}}
 servidor.close()
}
process.exit(salida)
