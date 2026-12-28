// Varias fotos del juego en una sola carga de Chrome, viajando de una pose a otra.
//   lockf -t 900 -k /tmp/chrome.lock node source/fotos.mjs <carpeta de salida> [--copia ~/bogotown-x] [--consulta calidad=maxima] [--espera 6000] nombre:x,z,a,inclinación[,alto[,nivel]] ...
// alto: ojos sobre el piso (1.955 a pie; 40 desde el aire). nivel: metros del tablero sobre el terreno, para pararse encima de un puente.
// --extra archivo.json: {"<nombre>":{"recargar":true,"suelto":true,"js":"expresión","tras":1000}}. recargar abre la pose con ?calle=; suelto no clava al jugador
// (para ir a bordo de algo); js corre 'tras' milisegundos después de llegar. Cierra Chrome y su servidor al terminar, con error o con una señal, y a los 6 minutos pase lo que pase.
import {spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {extname,join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
const arg=process.argv.slice(2),opcion=(k,d)=>{const i=arg.indexOf('--'+k);return i<0?d:arg.splice(i,2)[1]}
const copia=resolve(opcion('copia',fileURLToPath(new URL('..',import.meta.url)))),consulta=opcion('consulta','calidad=maxima'),espera=+opcion('espera',6000),win=opcion('win','1280,720')
const extra=JSON.parse(await readFile(opcion('extra','/dev/null'),'utf8').catch(()=>'')||'{}')
const carpeta=resolve(arg.shift()),tomas=arg.map(t=>{const i=t.indexOf(':'),[x,z,a=0,pitch=0,alto=1.955,nivel=0]=t.slice(i+1).split(',').map(Number);return {nombre:t.slice(0,i),x,z,a,pitch,alto,nivel}})
await mkdir(carpeta,{recursive:true})
const dist=join(copia,'dist');let juego=await readFile(join(dist,'juego.js'),'utf8')
for(const [de,a] of [['function tick(now){','function tick(now){\n if(cargaInicial.hidden)globalThis.__mover?.(p,now)'],['async function viajar(','globalThis.__viajar=(...q)=>viajar(...q)\nasync function viajar(']]){
 if(juego.split(de).length!==2)throw Error('No se reconoce juego.js: '+de);juego=juego.replace(de,a)
}
const tipos={'.js':'text/javascript','.json':'application/json','.html':'text/html','.css':'text/css','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.wasm':'application/wasm','.mp3':'audio/mpeg','.svg':'image/svg+xml'}
const servidor=createServer(async(req,res)=>{try{
 let ruta=decodeURIComponent(new URL(req.url,'http://x').pathname);if(ruta.endsWith('/'))ruta+='index.html'
 const f=join(dist,ruta);if(!f.startsWith(dist))throw 0
 const datos=ruta==='/juego.js'?Buffer.from(juego):await readFile(f);res.writeHead(200,{'content-type':tipos[extname(f)]||'application/octet-stream'});res.end(datos)
}catch{res.writeHead(404);res.end()}})
await new Promise(r=>servidor.listen(0,'127.0.0.1',r))
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),cdp=20000+Math.floor(Math.random()*20000),perfil=mkdtempSync(tmpdir()+'/fotos-')
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+cdp,'--user-data-dir='+perfil,'--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+win,'--no-first-run','about:blank'],{stdio:'ignore'})
const cerrar=()=>{chrome.kill();servidor.close();servidor.closeAllConnections?.();try{rmSync(perfil,{recursive:true,force:true})}catch{}}
for(const s of ['SIGTERM','SIGINT','SIGHUP','SIGALRM'])process.on(s,()=>{cerrar();process.exit(1)})
setTimeout(()=>{console.error('Tope de 6 minutos');cerrar();process.exit(2)},360000).unref()
try{
 let info;for(let i=0;i<60;i++){await sleep(500);try{info=(await (await fetch(`http://127.0.0.1:${cdp}/json`)).json()).find(t=>t.type==='page');if(info)break}catch{}}
 const ws=new WebSocket(info.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0,errores=[];const cola=new Map()
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(cola.has(m.id)){cola.get(m.id)(m);cola.delete(m.id)}
  if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,300))
  if(m.method==='Runtime.consoleAPICalled'&&/error|warning/.test(m.params.type))errores.push(m.params.args.map(a=>a.value||a.description).join(' ').slice(0,300))}
 const send=(method,params={})=>new Promise(r=>{const i=++id;cola.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
 const ev=async e=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result?.result?.value
 await send('Page.enable');await send('Runtime.enable')
 const listo=async()=>{for(let i=0;i<120;i++){await sleep(500);if(await ev(`document.querySelector('#loading')?.hidden===true`))return}throw Error('No terminó de cargar')}
 const abrir=async t=>{await send('Page.navigate',{url:'about:blank'});await send('Page.navigate',{url:`http://127.0.0.1:${servidor.address().port}/?${consulta}&calle=${t.x},${t.z},${t.a},${t.pitch}`});await listo()
 await ev(`{const s=document.createElement('style');s.textContent='body>*:not(#game):not(canvas){visibility:hidden!important}';document.head.append(s)}`)}
 for(const [n,t] of tomas.entries()){
  errores=[];const q=extra[t.nombre]??{}
  if(!n||q.recargar)await abrir(t)
  if(!q.recargar&&(n||t.nivel)){await ev(`window.__mover=null;__viajar(${t.x},${t.z},${t.a},${t.pitch},'foto',false,${t.nivel})`);await listo()}
  if(!q.suelto)await ev(`window.__mover=p=>{window.__p=p;p.x=${t.x};p.z=${t.z};p.a=${t.a};p.pitch=${t.pitch};p.height=${t.alto}}`)
  if(q.js){await sleep(q.tras??1000);const v=await ev(q.js);if(v!==undefined)console.log(t.nombre,'js:',JSON.stringify(v))}
  await sleep(q.espera??espera)
  const r=await send('Page.captureScreenshot',{format:'jpeg',quality:88});await writeFile(join(carpeta,t.nombre+'.jpg'),Buffer.from(r.result.data,'base64'))
  console.log(t.nombre,errores.length?'errores: '+JSON.stringify([...new Set(errores)].slice(0,4)):'sin errores')
 }
 ws.close()
}finally{cerrar()}
process.exit(0)
