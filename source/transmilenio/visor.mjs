// Capturas del visor en una sola sesión de Chrome.
//   lockf -k /tmp/chrome.lock node source/transmilenio/visor.mjs plan.json carpeta [--puerto 8941]
// plan.json: [["nombre","id=2104&cam=-30,14,1.7&mira=0,0,2"],...]
import {spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {extname,join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
const [plan,carpeta,...r]=process.argv.slice(2),puerto=Number(r[r.indexOf('--puerto')+1]||8941)
const raiz=resolve(fileURLToPath(new URL('../..',import.meta.url))),tipos={'.js':'text/javascript','.html':'text/html','.webp':'image/webp','.png':'image/png'}
await mkdir(carpeta,{recursive:true})
const servidor=createServer(async(q,s)=>{
 try{const f=join(raiz,decodeURIComponent(new URL(q.url,'http://x').pathname));if(!f.startsWith(raiz))throw 0
  const d=await readFile(f);s.writeHead(200,{'content-type':tipos[extname(f)]||'application/octet-stream'});s.end(d)}catch{s.writeHead(404);s.end()}
}).listen(puerto,'127.0.0.1')
const pausa=ms=>new Promise(r=>setTimeout(r,ms)),cdp=20000+Math.floor(Math.random()*20000),perfil=mkdtempSync(tmpdir()+'/visor-')
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+cdp,'--user-data-dir='+perfil,'--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size=1280,720','--hide-scrollbars','--no-first-run','about:blank'],{stdio:'ignore'})
try{
 let info;for(let i=0;i<80;i++){await pausa(400);try{info=await(await fetch(`http://127.0.0.1:${cdp}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
 const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0;const espera=new Map()
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){espera.get(m.id)?.(m);espera.delete(m.id)}else if(m.method==='Runtime.exceptionThrown')console.log('ERROR',m.params.exceptionDetails.exception?.description?.slice(0,400))
  else if(m.method==='Runtime.consoleAPICalled'&&/error|warning/.test(m.params.type))console.log(m.params.type,m.params.args.map(a=>a.value).join(' ').slice(0,300))}
 const pide=(method,params={})=>new Promise(r=>{const i=++id;espera.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
 await pide('Page.enable');await pide('Runtime.enable')
 for(const [nombre,url] of JSON.parse(await readFile(plan,'utf8'))){
  await pide('Page.navigate',{url:`http://127.0.0.1:${puerto}/source/transmilenio/visor.html?${url}`})
  let ok=false;for(let i=0;i<100&&!ok;i++){await pausa(200);ok=(await pide('Runtime.evaluate',{expression:'window.__listo===true'})).result?.result?.value}
  const t=await pide('Runtime.evaluate',{expression:'document.querySelector("#t")?.textContent'})
  console.log(nombre,ok?'':'SIN TERMINAR',t.result?.result?.value)
  const c=await pide('Page.captureScreenshot',{format:'png'});await writeFile(join(carpeta,nombre+'.png'),Buffer.from(c.result.data,'base64'))
 }
 ws.close()
}finally{chrome.kill();servidor.close();await pausa(500);rmSync(perfil,{recursive:true,force:true})}
process.exit(0)
