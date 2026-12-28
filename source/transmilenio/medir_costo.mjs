// Costo por cuadro en poses fijas: intervalo sin tope de pantalla, llamadas y
// triángulos de todos los pases (se cuentan en WebGL, no en renderer.info).
//   node source/transmilenio/medir_costo.mjs tomas.json carpeta [--dist otra/dist] [--puerto 8815]
import {spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {extname,join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const [archivo,carpeta,...resto]=process.argv.slice(2)
const opcion=(k,d)=>{const i=resto.indexOf('--'+k);return i<0?d:resto[i+1]}
const puerto=Number(opcion('puerto',8814)),win=opcion('win','1280,720')
const plan=JSON.parse(await readFile(archivo,'utf8'))
await mkdir(carpeta,{recursive:true})
const dist=resolve(opcion('dist',fileURLToPath(new URL('../../dist',import.meta.url))))
let juego=await readFile(join(dist,'juego.js'),'utf8')
const marca='function tick(now){'
if(juego.split(marca).length!==2)throw Error('No se reconoce el bucle')
juego=juego.replace(marca,marca+'\n if(cargaInicial.hidden)globalThis.__mover?.(p,now);globalThis.__costo={...globalThis.__info}\n for(const k in globalThis.__info)globalThis.__info[k]=0')
 .replace('const piso=infraestructura(T,scene,p,soloVista,mats)','const piso=infraestructura(T,scene,p,soloVista,mats);globalThis.__piso=piso')
const tipos={'.js':'text/javascript','.json':'application/json','.html':'text/html','.css':'text/css','.webp':'image/webp',
 '.png':'image/png','.jpg':'image/jpeg','.wasm':'application/wasm','.mp3':'audio/mpeg','.svg':'image/svg+xml'}
const servidor=createServer(async(req,res)=>{
 try{
  let ruta=decodeURIComponent(new URL(req.url,'http://x').pathname)
  if(ruta.endsWith('/'))ruta+='index.html'
  const f=join(dist,ruta)
  if(!f.startsWith(dist))throw 0
  const datos=ruta==='/juego.js'?Buffer.from(juego):await readFile(f)
  res.writeHead(200,{'content-type':tipos[extname(f)]||'application/octet-stream'});res.end(datos)
 }catch{res.writeHead(404);res.end()}
}).listen(puerto,'127.0.0.1')
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const cdp=20000+Math.floor(Math.random()*20000),perfil=mkdtempSync(tmpdir()+'/puente-')
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+cdp,'--user-data-dir='+perfil,
 '--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+win,'--disable-frame-rate-limit','--disable-gpu-vsync','--no-first-run','about:blank'],{stdio:'ignore'})
const registro=[]
try{
 let info
 for(let i=0;i<60;i++){await sleep(500);try{info=await (await fetch(`http://127.0.0.1:${cdp}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
 const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0;const espera=new Map(),errores=[]
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&espera.has(m.id)){espera.get(m.id)(m);espera.delete(m.id)}
  if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,300))}
 const send=(method,params={})=>new Promise(r=>{const i=++id;espera.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
 const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});return r.result?.result?.value}
 await send('Page.enable');await send('Runtime.enable')
 const [x,z,a,pitch]=plan.inicio
 await send('Page.addScriptToEvaluateOnNewDocument',{source:`(()=>{const I=window.__info={calls:0,triangles:0},P=WebGL2RenderingContext.prototype
  const t=(m,n)=>m===4?n/3:m===5||m===6?n-2:0
  for(const [k,f] of Object.entries({drawArrays:a=>t(a[0],a[2]),drawElements:a=>t(a[0],a[1]),drawArraysInstanced:a=>t(a[0],a[2])*a[3],drawElementsInstanced:a=>t(a[0],a[1])*a[4]})){const o=P[k];P[k]=function(...a){I.calls++;I.triangles+=f(a);return o.apply(this,a)}}
  const g=P.getExtension;P.getExtension=function(n){const e=g.call(this,n);if(e&&n==='WEBGL_multi_draw'&&!e.__m){e.__m=1;for(const k of ['multiDrawElementsWEBGL','multiDrawArraysWEBGL']){const o=e[k];e[k]=function(...a){I.calls++;const c=k[9]==='E'?a[1]:a[3],q=k[9]==='E'?a[2]:a[4];for(let i=0;i<a.at(-1);i++)I.triangles+=t(a[0],c[q+i]);return o.apply(this,a)}}}return e}})()`})
 await send('Page.navigate',{url:`http://127.0.0.1:${puerto}/?calidad=maxima&calle=${x},${z},${a},${pitch}`})
 for(let i=0;i<150;i++){await sleep(1000);if(await ev(`document.querySelector('#loading')?.hidden===true`))break}
 await sleep(4000)
 await ev(`for(const e of document.body.children)if(e.id!=='game'&&e.tagName!=='CANVAS')e.style.visibility='hidden'`)
 for(const toma of plan.tomas){
  const [x,z]=toma.ruta[0]
  await ev(`(()=>{const m=${JSON.stringify({x,z,a:toma.a,pitch:toma.pitchCosto??-.02,altura:toma.alturaCosto??1.955})};window.__mover=p=>{p.x=m.x;p.z=m.z;p.a=m.a;p.pitch=m.pitch;p.height=m.altura}})()`)
  await sleep(toma.espera||9000)
  const r=await ev(`new Promise(fin=>{const d=[],c=[],t=[];let a=performance.now(),n=0;function f(){const b=performance.now();d.push(b-a);a=b;const i=globalThis.__costo;c.push(i.calls);t.push(i.triangles);if(++n<240)requestAnimationFrame(f);else{const m=(l,q)=>l.sort((a,b)=>a-b)[Math.floor(l.length*q)];fin({p50:+m(d.slice(10),.5).toFixed(2),p20:+m(d.slice(10),.2).toFixed(2),p95:+m(d.slice(10),.95).toFixed(2),llamadas:m(c,.5),triangulos:m(t,.5)})}}requestAnimationFrame(f)})`)
  registro.push({toma:toma.nombre,...r});console.log(toma.nombre,JSON.stringify(r))
 }
 console.log('errores:',JSON.stringify([...new Set(errores)].slice(0,6)))
 ws.close()
}finally{
 chrome.kill();servidor.close();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}
 await writeFile(join(carpeta,'registro.json'),JSON.stringify(registro))
}
