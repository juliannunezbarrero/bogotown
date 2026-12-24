// Captura una página local con fondo transparente. Uso: node captura_atlas.mjs <html> <png> <ancho> <alto>
import {spawn} from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
const [,,h,p,W,H]=process.argv,d=fs.mkdtempSync(os.tmpdir()+'/atlas-'),sl=ms=>new Promise(r=>setTimeout(r,ms))
const c=spawn(process.env.CHROME_BIN||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port=0','--user-data-dir='+d,'--no-first-run','about:blank'],{stdio:'ignore'})
// Al salir, también si algo falla, cierra Chrome y borra su perfil: pesa unos 8 MB por captura.
process.on('exit',()=>{c.kill('SIGKILL');try{fs.rmSync(d,{recursive:true,force:true,maxRetries:20,retryDelay:100})}catch{}})
let t;for(let i=0;i<300&&!t;i++){await sl(300);try{const q=fs.readFileSync(d+'/DevToolsActivePort','utf8').split('\n')[0];t=(await(await fetch(`http://127.0.0.1:${q}/json`)).json()).find(t=>t.type==='page')}catch{}}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const m=new Map();ws.onmessage=e=>{const x=JSON.parse(e.data);m.get(x.id)?.(x)}
const s=(method,params={})=>new Promise(r=>{m.set(++n,r);ws.send(JSON.stringify({id:n,method,params}))})
await s('Emulation.setDeviceMetricsOverride',{width:+W,height:+H,deviceScaleFactor:1,mobile:false});await s('Emulation.setDefaultBackgroundColorOverride',{color:{r:0,g:0,b:0,a:0}})
const html=fs.readFileSync(h,'utf8')
const frame=(await s('Page.getFrameTree')).result.frameTree.frame.id
await s('Page.setDocumentContent',{frameId:frame,html})
const listo=await s('Runtime.evaluate',{expression:'document.fonts.ready.then(()=>document.querySelectorAll("body > svg").length)',awaitPromise:true,returnByValue:true})
if(!listo.result?.result?.value)throw Error('No se cargaron los letreros del atlas')
fs.writeFileSync(p,Buffer.from((await s('Page.captureScreenshot',{format:'png'})).result.data,'base64'));const cerrado=new Promise(r=>c.once('exit',r));c.kill();await Promise.race([cerrado,sl(5000)]);process.exit(0)
