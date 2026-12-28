// Laboratorio de luz: una sola carga del juego y muchas variantes por toma.
//
//   node source/laboratorio_luz.mjs tomas.json carpeta [--variantes v.json] [--puerto 8970]
//        [--win 1600,900] [--escala 1] [--consulta 'hora=16']
//
// tomas.json: {"inicio":[x,z,a,inclinación],"tomas":[{"nombre","x","z","a","pitch","altura","hora","espera"}]}
// v.json: [{"nombre":"base","js":""},{"nombre":"sol","js":"R.scene; ..."}]. El js corre en la
// página con R = módulo render.js (scene, camera, renderer, mats, lighting...) y se
// queda aplicado: cada variante debe fijar todo lo que cambia. Sale una imagen por
// toma y variante en carpeta/<variante>/<toma>.png (--formato jpg para pesar menos).
import {spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {extname,join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const [archivo,carpeta,...resto]=process.argv.slice(2)
const opcion=(k,d)=>{const i=resto.indexOf('--'+k);return i<0?d:resto[i+1]}
const puerto=Number(opcion('puerto',8970)),win=opcion('win','1600,900'),formato=opcion('formato','png')
const plan=JSON.parse(await readFile(archivo,'utf8'))
const variantes=opcion('variantes')?JSON.parse(await readFile(opcion('variantes'),'utf8')):[{nombre:'.',js:''}]
const dist=resolve(opcion('dist',fileURLToPath(new URL('../dist',import.meta.url))))
let juego=await readFile(join(dist,'juego.js'),'utf8')
const marca='function tick(now){'
if(juego.split(marca).length!==2)throw Error('No se reconoce el bucle')
juego=juego.replace(marca,marca+'\n if(cargaInicial.hidden)globalThis.__mover?.(p,now)')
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
await new Promise((bien,mal)=>{servidor.once('listening',bien);servidor.once('error',mal)})
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const cdp=20000+Math.floor(Math.random()*20000),perfil=mkdtempSync(tmpdir()+'/luz-')
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+cdp,'--user-data-dir='+perfil,
 '--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+win,'--force-device-scale-factor='+opcion('escala',1),'--no-first-run','about:blank'],{stdio:'ignore'})
const t0=Date.now()
try{
 let info
 for(let i=0;i<120;i++){await sleep(250);try{info=await (await fetch(`http://127.0.0.1:${cdp}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
 const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0;const espera=new Map(),errores=[]
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&espera.has(m.id)){espera.get(m.id)(m);espera.delete(m.id)}
  if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,600))
  if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errores.push(m.params.args.map(a=>a.value??a.description).join(' ').slice(0,1500))}
 const send=(method,params={})=>new Promise(r=>{const i=++id;espera.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
 const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})
  if(r.result?.exceptionDetails)errores.push('js: '+r.result.exceptionDetails.exception?.description?.slice(0,300));return r.result?.result?.value}
 await send('Page.enable');await send('Runtime.enable')
 const consulta=opcion('consulta','')
 await send('Page.navigate',{url:`http://127.0.0.1:${puerto}/?calidad=maxima${consulta&&'&'+consulta}&calle=${plan.inicio.join(',')}`})
 for(let i=0;i<300;i++){await sleep(400);if(await ev(`document.querySelector('#loading')?.hidden===true`))break}
 await ev(`Promise.all(['./render.js','./respuestaCamara.js'].map(f=>import(f))).then(([m,c])=>{globalThis.R=m;globalThis.A=c.ajuste?.value})`)
 await ev(`for(const e of document.body.children)if(e.id!=='game'&&e.tagName!=='CANVAS')e.style.visibility='hidden'`)
 console.log('carga',((Date.now()-t0)/1000).toFixed(1),'s')
 for(const t of plan.tomas){
  await ev(`(()=>{const m=${JSON.stringify(t)};globalThis.__mover=p=>{p.x=m.x;p.z=m.z;p.a=m.a;p.pitch=m.pitch||0;p.height=m.altura??1.955}
   ;if(m.hora!=null)R.lighting(m.hora)})()`)
  await sleep(t.espera??4000)
  for(const v of variantes){
   const extra=v.js?await ev(`(()=>{${v.js}})()`):undefined
   await sleep(v.espera??500)
   const r=await send('Page.captureScreenshot',formato==='jpg'?{format:'jpeg',quality:90}:{format:'png'})
   await mkdir(join(carpeta,v.nombre),{recursive:true})
   await writeFile(join(carpeta,v.nombre,t.nombre+'.'+formato),Buffer.from(r.result.data,'base64'))
   if(extra!==undefined)console.log(t.nombre,v.nombre,JSON.stringify(extra))
  }
 }
 console.log('listo',((Date.now()-t0)/1000).toFixed(1),'s; errores:',errores.length?[...new Set(errores)].slice(0,6).join('\n'):'ninguno')
 ws.close()
}finally{chrome.kill();servidor.close();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}}
