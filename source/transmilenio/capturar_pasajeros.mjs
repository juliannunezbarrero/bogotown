// Capturas de una página del repo con Chrome sin ventana. Sirve la raíz en el
// puerto dado y espera a que la página ponga su título en "listo".
//   lockf -k -t 1500 /tmp/chrome.lock node source/transmilenio/capturar_pasajeros.mjs \
//     carpeta nombre=/source/transmilenio/visor_pasajeros.html?... [nombre=...]
import {spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {mkdtempSync,readFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {extname,join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
const [carpeta,...tomas]=process.argv.slice(2),puerto=8943,W=1280,H=720
await mkdir(carpeta,{recursive:true})
const raiz=resolve(fileURLToPath(new URL('../..',import.meta.url)))
const tipos={'.js':'text/javascript','.mjs':'text/javascript','.html':'text/html','.json':'application/json','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg'}
const servidor=createServer(async(q,r)=>{
 try{
  const f=join(raiz,decodeURIComponent(new URL(q.url,'http://x').pathname))
  if(!f.startsWith(raiz))throw 0
  const d=await readFile(f)
  r.writeHead(200,{'content-type':tipos[extname(f)]||'application/octet-stream'});r.end(d)
 }catch{r.writeHead(404);r.end()}
}).listen(puerto,'127.0.0.1')
const perfil=mkdtempSync(tmpdir()+'/pasajeros-'),sleep=ms=>new Promise(r=>setTimeout(r,ms))
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port=0','--user-data-dir='+perfil,
 '--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--hide-scrollbars',`--window-size=${W},${H}`,'--no-first-run','about:blank'],{stdio:'ignore'})
let fallas=0
try{
 let info
 for(let i=0;i<240&&!info?.find?.(t=>t.type==='page');i++){
  await sleep(500)
  try{info=await (await fetch(`http://127.0.0.1:${+readFileSync(join(perfil,'DevToolsActivePort'),'utf8').split('\n')[0]}/json`)).json()}catch{}
 }
 const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0;const espera=new Map(),errores=[]
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&espera.has(m.id)){espera.get(m.id)(m);espera.delete(m.id)}
  if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,600))
  if(m.method==='Runtime.consoleAPICalled')errores.push(m.params.type+': '+m.params.args.map(a=>a.value??a.description).join(' ').slice(0,1500))}
 const send=(method,params={})=>new Promise(r=>{const i=++id;espera.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
 const ev=async e=>(await send('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true})).result?.result?.value
 await send('Page.enable');await send('Runtime.enable')
 await send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1,mobile:false})
 for(const t of tomas){
  const k=t.indexOf('='),nombre=t.slice(0,k);errores.length=0
  await send('Page.navigate',{url:`http://127.0.0.1:${puerto}${t.slice(k+1)}`})
  let listo=false
  for(let i=0;i<360&&!listo;i++){await sleep(250);listo=await ev('document.title')==='listo'}
  if(!listo)fallas++
  const r=await send('Page.captureScreenshot',{format:'jpeg',quality:92})
  await writeFile(join(carpeta,nombre+'.jpg'),Buffer.from(r.result.data,'base64'))
  console.log(listo?'ok':'FALLA',nombre,JSON.stringify(await ev('window.informe??null')),errores.slice(0,6).join('\n'))
 }
 ws.close()
}finally{chrome.kill();servidor.close();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}}
process.exit(fallas?1:0)
