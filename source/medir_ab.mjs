// Comparación A/B del coste por cuadro en Chrome sin ventana, con la GPU real.
// Uso: node source/medir_ab.mjs <url> <clave> [ciclos] [carpeta de capturas]
//      node source/medir_ab.mjs <urlA> --contra <urlB> [rondas] [carpeta]
// La primera forma alterna globalThis.__exp[clave] cada 50 cuadros en la misma
// página. La segunda alterna dos páginas completas. Tras cada cuadro se lee un
// píxel para esperar a la GPU, así el tiempo no depende del refresco vertical.
import {spawn} from 'node:child_process'
import {writeFileSync,mkdirSync,rmSync,readFileSync} from 'node:fs'
const [urlA,segundo,tercero,cuarto,quinto]=process.argv.slice(2)
const contra=segundo==='--contra',urlB=contra?tercero:null,clave=contra?null:segundo
const ciclos=+(contra?cuarto:tercero)||(contra?2:12),carpeta=(contra?quinto:cuarto)||''
const port=9400+Math.floor(Math.random()*300),perfil=`${process.env.TMPDIR||'/tmp'}/medir-ab-${port}`
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+perfil,'--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+(process.env.WIN||'1728,941'),'--force-device-scale-factor='+(process.env.DSF||'2'),...(process.env.VSYNC?[]:['--disable-gpu-vsync','--disable-frame-rate-limit']),'--no-first-run','--disable-background-timer-throttling','--disable-renderer-backgrounding','about:blank'],{stdio:'ignore'})
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const instalar=`(()=>{
 const gl=document.querySelector('#game').getContext('webgl2'),px=new Uint8Array(4)
 const M=window.__m={js:[],total:[],omitir:0,activo:false,cuadros:0}
 // globalThis.__exp.sinDibujo anula las llamadas de dibujo para medir lo que
 // queda del cuadro sin trabajo de rasterización ni de vértices.
 const P=WebGL2RenderingContext.prototype,X=globalThis.__exp??={}
 // sinSecundarios anula los pases cuyo viewport no mide lo del lienzo (cubo,
 // espejos, sombras). sinPrincipal anula los que sí (vista y posproceso).
 let vw=0;const vpf=P.viewport;P.viewport=function(x,y,w){vw=w;return vpf.apply(this,arguments)}
 const omitir=()=>X.sinDibujo||(X.sinSecundarios&&vw!==gl.drawingBufferWidth)||(X.sinPrincipal&&vw===gl.drawingBufferWidth)
 // sinGrandes anula en la vista principal los dibujos de 2000 triángulos o
 // más (pocas llamadas, casi todos los triángulos). sinChicos, los menores.
 const T6=6000,st=X.st={llamadas:0,tris:0,omLl:0,omTr:0}
 const sel=(c)=>vw===gl.drawingBufferWidth&&((X.sinGrandes&&c>=T6)||(X.sinChicos&&c<T6))
 for(const k of ['drawElements','drawElementsInstanced']){const f=P[k];P[k]=function(m,c){if(vw===gl.drawingBufferWidth){st.llamadas++;st.tris+=c/3;if(sel(c)){st.omLl++;st.omTr+=c/3}}if(omitir()||sel(c))return;return f.apply(this,arguments)}}
 for(const k of ['drawArrays','drawArraysInstanced','drawRangeElements']){const f=P[k];if(f)P[k]=function(){if(!omitir())return f.apply(this,arguments)}}
 const md=gl.getExtension('WEBGL_multi_draw');if(md)for(const k of ['multiDrawElementsWEBGL','multiDrawArraysWEBGL','multiDrawElementsInstancedWEBGL','multiDrawArraysInstancedWEBGL']){const f=md[k];if(f)md[k]=function(){if(!omitir())return f.apply(this,arguments)}}
 const raf=window.requestAnimationFrame
 window.requestAnimationFrame=cb=>raf.call(window,t=>{
  const a=performance.now();cb(t);const b=performance.now()
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)
  const c=performance.now();M.cuadros++
  if(M.omitir>0){M.omitir--;return}
  if(M.activo){M.js.push(b-a);M.total.push(c-a)}
 })
 const d=gl.getExtension('WEBGL_debug_renderer_info')
 return gl.getParameter(d.UNMASKED_RENDERER_WEBGL)+' · '+gl.canvas.width+'×'+gl.canvas.height
})()`
const q=(a,p)=>a.length?a.slice().sort((x,y)=>x-y)[Math.min(a.length-1,Math.floor(a.length*p))]:NaN
const resumen=m=>({n:m.js.length,js_p20:+q(m.js,.2).toFixed(2),js_med:+q(m.js,.5).toFixed(2),total_p20:+q(m.total,.2).toFixed(2),total_med:+q(m.total,.5).toFixed(2)})
try{
 let info
 for(let i=0;i<60;i++){await sleep(500);try{info=await (await fetch(`http://127.0.0.1:${port}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
 const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl)
 await new Promise(r=>ws.onopen=r)
 let id=0;const wait=new Map()
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&wait.has(m.id)){wait.get(m.id)(m);wait.delete(m.id)}}
 const send=(method,params={})=>new Promise(r=>{const i=++id;wait.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
 const ev=async expr=>{const r=await send('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)throw Error(JSON.stringify(r.result.exceptionDetails).slice(0,400));return r.result?.result?.value}
 await send('Page.enable');await send('Runtime.enable')
 const errores=[]
 const previo=ws.onmessage
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,300));if(m.method==='Runtime.consoleAPICalled'&&(m.params.type==='error'||m.params.type==='warning'))errores.push(m.params.args.map(a=>a.value||a.description).join(' ').slice(0,300));previo(e)}
 async function abrir(url){
  await send('Page.navigate',{url})
  for(let i=0;i<150;i++){await sleep(1000);if(await ev(`document.querySelector('#loading')?.hidden===true`))break}
  await sleep(+process.env.ESPERA||9000)
  return ev(instalar)
 }
 async function foto(nombre){
  if(!carpeta)return
  mkdirSync(carpeta,{recursive:true})
  const r=await send('Page.captureScreenshot',{format:'png'})
  writeFileSync(`${carpeta}/${nombre}.png`,Buffer.from(r.result.data,'base64'))
 }
 const esperar=async n=>{const c=await ev('window.__m.cuadros');for(let i=0;i<600;i++){await sleep(100);if(await ev('window.__m.cuadros')-c>=n)return}}
 const datos={A:{js:[],total:[]},B:{js:[],total:[]}}
 const juntar=async k=>{const m=await ev('(()=>{const m=window.__m,r={js:m.js,total:m.total};m.js=[];m.total=[];return r})()');datos[k].js.push(...m.js);datos[k].total.push(...m.total)}
 let gpu
 if(contra){
  for(let i=0;i<ciclos;i++)for(const [k,u] of [['A',urlA],['B',urlB]]){
   gpu=await abrir(u)
   await ev('window.__m.activo=true');await esperar(+process.env.CUADROS||400);await juntar(k)
   if(!i)await foto(k)
  }
 }else{
  gpu=await abrir(urlA)
  if(process.env.PRE)console.log('PRE:',await ev(readFileSync(process.env.PRE,'utf8')))
  await ev('globalThis.__exp??={};window.__m.activo=true')
  for(let i=0;i<ciclos;i++)for(const k of ['A','B']){
   await ev(`globalThis.__exp[${JSON.stringify(clave)}]=${k==='B'};window.__m.omitir=${+process.env.OMITIR||12};window.__m.js=[];window.__m.total=[]`)
   await esperar((+process.env.BLOQUE||50)+(+process.env.OMITIR||12));await juntar(k)
   if(i===ciclos-1)await foto(k)
  }
 }
 const a=resumen(datos.A),b=resumen(datos.B)
 const st=await ev('JSON.stringify(globalThis.__exp?.st||null)').then(x=>x&&JSON.parse(x)).catch(()=>null)
 const s2=await ev('JSON.stringify(globalThis.__exp?.st2?{usos:globalThis.__exp.st2.usos,frames:globalThis.__exp.st2.frames,progs:globalThis.__exp.st2.diff.size}:null)').then(x=>x&&JSON.parse(x)).catch(()=>null)
 if(s2)console.log('useProgram por cuadro (última variante):',(s2.usos/Math.max(1,s2.frames)).toFixed(0),'programas distintos:',s2.progs)
 const inf=await ev('typeof globalThis.__exp?.informe==="function"?JSON.stringify(globalThis.__exp.informe()):null').catch(()=>null)
 if(inf){const r=JSON.parse(inf);console.log('informe: cuadros',r.cuadros.join(' / '),'\n'+r.columnas);for(const f of r.filas)console.log(f.join(' | '))}
 if(st&&st.llamadas)console.log('vista principal (acumulado): llamadas',st.llamadas,'tris',Math.round(st.tris),'| omitidas llamadas',(100*st.omLl/st.llamadas).toFixed(0)+'%','tris',(100*st.omTr/st.tris).toFixed(0)+'%')
 console.log(JSON.stringify({gpu,A:a,B:b,cambio_js:((b.js_med/a.js_med-1)*100).toFixed(1)+'%',cambio_total:((b.total_med/a.total_med-1)*100).toFixed(1)+'%',cambio_total_p20:((b.total_p20/a.total_p20-1)*100).toFixed(1)+'%',errores:[...new Set(errores)].slice(0,6)},null,1))
 ws.close()
}finally{chrome.kill();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}}
