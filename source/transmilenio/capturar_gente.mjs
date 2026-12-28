// Mira a los pasajeros dentro del juego real, en una sola carga.
//   lockf -k -t 1500 /tmp/chrome.lock node source/transmilenio/capturar_gente.mjs guion.mjs carpeta [--puerto 8943]
// guion.mjs exporta inicio=[x,z,a,inclinación] y default async({ev,foto,sleep}).
// En la página: __viajeros (pasajerosTM), __buses (transmilenio), __mover(p,now).
import {spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {extname,join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const [archivo,carpeta,...resto]=process.argv.slice(2)
const opcion=(k,d)=>{const i=resto.indexOf('--'+k);return i<0?d:resto[i+1]}
const puerto=Number(opcion('puerto',8943)),win=opcion('win','1280,720')
const plan=await import(resolve(archivo))
await mkdir(carpeta,{recursive:true})
const dist=resolve(fileURLToPath(new URL('../../dist',import.meta.url)))
let juego=await readFile(join(dist,'juego.js'),'utf8')
const marca='function tick(now){'
if(juego.split(marca).length!==2)throw Error('No se reconoce el bucle')
juego=juego.replace(marca,marca+'\n if(cargaInicial.hidden)globalThis.__mover?.(p,now)')
 .replace('const piso=infraestructura(T,scene,p,soloVista,mats)','const piso=infraestructura(T,scene,p,soloVista,mats);globalThis.__piso=piso')
const marcaPisos='abordo=viajeros&&ocupantesBus(viajeros)'
let pisos=await readFile(join(dist,'pisos.js'),'utf8');if(!pisos.includes(marcaPisos))throw Error('pisos.js cambió')
pisos=pisos.replace(marcaPisos,marcaPisos+';globalThis.__viajeros=viajeros;globalThis.__buses=buses')
const tipos={'.js':'text/javascript','.json':'application/json','.html':'text/html','.css':'text/css','.webp':'image/webp',
 '.png':'image/png','.jpg':'image/jpeg','.wasm':'application/wasm','.mp3':'audio/mpeg','.svg':'image/svg+xml'}
const servidor=createServer(async(req,res)=>{
 try{
  let ruta=decodeURIComponent(new URL(req.url,'http://x').pathname)
  if(ruta.endsWith('/'))ruta+='index.html'
  const f=join(dist,ruta)
  if(!f.startsWith(dist))throw 0
  const datos=ruta==='/juego.js'?Buffer.from(juego):ruta==='/pisos.js'?Buffer.from(pisos):await readFile(f)
  res.writeHead(200,{'content-type':tipos[extname(f)]||'application/octet-stream'});res.end(datos)
 }catch{res.writeHead(404);res.end()}
}).listen(puerto,'127.0.0.1')
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const cdp=20000+Math.floor(Math.random()*20000),perfil=mkdtempSync(tmpdir()+'/puente-')
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+cdp,'--user-data-dir='+perfil,
 '--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+win,'--no-first-run','about:blank'],{stdio:'ignore'})
try{
 let info
 for(let i=0;i<60;i++){await sleep(500);try{info=await (await fetch(`http://127.0.0.1:${cdp}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
 const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0;const espera=new Map(),errores=[]
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&espera.has(m.id)){espera.get(m.id)(m);espera.delete(m.id)}
  if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,300))}
 const send=(method,params={})=>new Promise(r=>{const i=++id;espera.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
 const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)console.log('ev:',r.result.exceptionDetails.exception?.description?.slice(0,300));return r.result?.result?.value}
 await send('Page.enable');await send('Runtime.enable')
 const [x,z,a,pitch]=plan.inicio
 await send('Page.navigate',{url:`http://127.0.0.1:${puerto}/?calidad=maxima&calle=${x},${z},${a},${pitch}`})
 for(let i=0;i<150;i++){await sleep(1000);if(await ev(`document.querySelector('#loading')?.hidden===true`))break}
 await ev(`for(const e of document.body.children)if(e.id!=='game'&&e.tagName!=='CANVAS')e.style.visibility='hidden'`)
 const foto=async nombre=>{const r=await send('Page.captureScreenshot',{format:'jpeg',quality:93});await writeFile(join(carpeta,nombre+'.jpg'),Buffer.from(r.result.data,'base64'))}
 await plan.default({ev,foto,sleep})
 console.log('errores:',JSON.stringify([...new Set(errores)].slice(0,6)))
 ws.close()
}finally{
 chrome.kill();servidor.close();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}
}
