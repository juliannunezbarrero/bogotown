// Renderiza el ambiente de la terminal con el código del juego en Chrome sin ventana
// y mide su sonoridad con ffmpeg.
//   node source/eldorado/medir_ambiente.mjs carpeta [escena …]
import {spawn,spawnSync} from 'node:child_process'
import {createServer} from 'node:http'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {extname,join,resolve,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
const [carpeta,...cuales]=process.argv.slice(2),raiz=resolve(dirname(fileURLToPath(import.meta.url)),'../..')
await mkdir(carpeta,{recursive:true})
const F1=-1,F2=5.18,F3=9.9,SIN='aviso\\d'
const S=[[0,96,-51.5,F2],[14,112,-51.5,F2],[24,112,-51.5,F2],[42,134,-55,F2]],L=[[0,150,-37,F1],[14,139,-38.5,F1],[30,139,-38.5,F1],[42,126,-37,F1]],T=[[0,-30,58.5,F3],[12,-42,59.5,F3],[42,-42.1,59.5,F3]]
const escenas=[
 {nombre:'calle',dura:20,camino:[[0,100,-8,F1],[20,100.1,-8,F1]],autos:true},
 {nombre:'salidas',dura:42,camino:S,veta:SIN},{nombre:'llegadas',dura:42,camino:L,veta:SIN,mira:[-1,-.2]},{nombre:'terraza',dura:42,camino:T,veta:SIN,mira:[0,1]},
 {nombre:'escalera',dura:24,camino:[[0,160,-36.5,F1],[8,167,-37.4,F1],[24,178,-37.4,F2]],veta:SIN},
 {nombre:'cafe',dura:24,camino:[[0,42,-52,F2],[24,43,-52,F2]],veta:SIN,mira:[0,1]},
 {nombre:'aviso_salidas',dura:46,camino:S,semilla:21},{nombre:'aviso_solo',dura:46,camino:S,semilla:21,veta:'sala_'},
 {nombre:'panico',dura:46,camino:S,panico:14,veta:SIN},{nombre:'sale',dura:16,camino:S,veta:SIN,sale:9},{nombre:'corta',dura:16,camino:S,veta:SIN,sale:9,corta:9},
 {nombre:'movil',dura:30,camino:S,veta:SIN,mobile:true}
].filter(e=>!cuales.length||cuales.includes(e.nombre))
const tipos={'.js':'text/javascript','.html':'text/html','.mp3':'audio/mpeg'}
const servidor=createServer(async(q,r)=>{
 const ruta=decodeURIComponent(new URL(q.url,'http://x').pathname)
 try{
  if(q.method==='POST'){const t=[];for await(const c of q)t.push(c);await writeFile(join(carpeta,ruta.split('/').at(-1)),Buffer.concat(t));r.end('ok');return}
  const f=join(raiz,ruta);if(!f.startsWith(raiz))throw 0
  const b=await readFile(f);r.writeHead(200,{'content-type':tipos[extname(f)]||'application/octet-stream'});r.end(b)
 }catch{r.writeHead(404);r.end()}
}).listen(0,'127.0.0.1')
await new Promise(r=>servidor.once('listening',r))
const puerto=servidor.address().port,cdp=20000+Math.floor(Math.random()*20000),perfil=mkdtempSync(tmpdir()+'/ambiente-'),dormir=n=>new Promise(r=>setTimeout(r,n))
const chrome=spawn(process.env.CHROME_BIN||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--disable-gpu','--mute-audio','--remote-debugging-port='+cdp,'--user-data-dir='+perfil,'--no-first-run','about:blank'],{stdio:'ignore'})
const medir=(f,desde=0,hasta=999)=>{
 const s=spawnSync('ffmpeg',['-hide_banner','-nostats','-ss',desde,'-to',hasta,'-i',f,'-af','ebur128=framelog=quiet','-f','null','-'],{encoding:'utf8'}).stderr
 return +(s.split('I:').at(-1).split('LUFS')[0])
}
try{
 let info;for(let i=0;i<300&&!info;i++){await dormir(400);try{info=(await (await fetch(`http://127.0.0.1:${cdp}/json`)).json()).find(t=>t.type==='page')}catch{}}
 const ws=new WebSocket(info.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0;const espera=new Map()
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){espera.get(m.id)?.(m);espera.delete(m.id)}
  if(m.method==='Runtime.exceptionThrown')console.log('EXCEPCIÓN',m.params.exceptionDetails.exception?.description?.slice(0,500))
  if(m.method==='Runtime.consoleAPICalled'&&!/vetado/.test(m.params.args[0]?.description))console.log('consola',m.params.args.map(a=>a.value??a.description).join(' ').slice(0,300))}
 const send=(method,params={})=>new Promise(r=>{const i=++id;espera.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
 const ev=async x=>{const r=await send('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)throw Error(JSON.stringify(r.result.exceptionDetails.exception?.description??r.result.exceptionDetails));return r.result?.result?.value}
 await send('Runtime.enable');await send('Page.enable');await send('Page.navigate',{url:`http://127.0.0.1:${puerto}/source/eldorado/prueba_ambiente.html`})
 for(let i=0;i<300&&!(await ev('window.listo'));i++)await dormir(300)
 for(const e of escenas){
  const r=await ev(`rendir(${JSON.stringify(e)})`),f=join(carpeta,e.nombre+'.wav')
  console.log(JSON.stringify({...r,LUFS:medir(f,Math.min(6,e.dura/4))}))
 }
}finally{chrome.kill();servidor.close();await dormir(800);try{rmSync(perfil,{recursive:true,force:true})}catch{}}
process.exit(0)
