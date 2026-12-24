// Captura del juego en Chrome sin ventana, para revisar los vehículos en la
// escena real. Uso: node source/autos/juego.mjs <url> <salida.png> [expresión JS]
// La url suele llevar ?calidad=maxima&calle=x,z,a,inclinación (a=0 mira a -Z).
// Variables: OCULTAR=1 quita la interfaz, TECLAS=c pulsa teclas tras cargar
// (c cambia de cámara), ESPERA=ms, WIN=ancho,alto.
import {spawn} from 'node:child_process'
import {rmSync,writeFileSync,readFileSync,mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
const [url,png,expr]=process.argv.slice(2),perfil=mkdtempSync(tmpdir()+'/juego-')
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port=0','--user-data-dir='+perfil,'--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+(process.env.WIN||'1600,900'),'--no-first-run','about:blank'],{stdio:'ignore'})
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
try{
 // Puerto libre elegido por Chrome, leído de su perfil (sin choques entre corridas).
 let info,port
 for(let i=0;i<240&&!info?.find?.(t=>t.type==='page');i++){
  await sleep(500)
  try{port=+readFileSync(perfil+'/DevToolsActivePort','utf8').split('\n')[0];info=await (await fetch(`http://127.0.0.1:${port}/json`)).json()}catch{}
 }
 const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0;const wait=new Map(),errores=[]
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&wait.has(m.id)){wait.get(m.id)(m);wait.delete(m.id)}
  if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,400))
  if(m.method==='Runtime.consoleAPICalled'&&(m.params.type==='error'||m.params.type==='warning'))errores.push(m.params.args.map(a=>a.value||a.description).join(' ').slice(0,400))}
 const send=(method,params={})=>new Promise(r=>{const i=++id;wait.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
 const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)return 'EXCEPCION '+JSON.stringify(r.result.exceptionDetails).slice(0,500);return r.result?.result?.value}
 await send('Page.enable');await send('Runtime.enable');await send('Page.navigate',{url})
 for(let i=0;i<150;i++){await sleep(1000);if(await ev(`document.querySelector('#loading')?.hidden===true`))break}
 await sleep(+process.env.ESPERA||7000)
 for(const t of (process.env.TECLAS||'').split(',').filter(Boolean)){
  const k={type:'keyDown',key:t.toLowerCase(),code:'Key'+t.toUpperCase(),windowsVirtualKeyCode:t.toUpperCase().charCodeAt(0)}
  await send('Input.dispatchKeyEvent',k);await sleep(80);await send('Input.dispatchKeyEvent',{...k,type:'keyUp'});await sleep(900)
 }
 if(expr)console.log(await ev(expr))
 if(process.env.OCULTAR)await ev(`for(const e of document.body.children)if(e.id!=='game'&&e.tagName!=='CANVAS')e.style.visibility='hidden'`)
 await sleep(600)
 const r=await send('Page.captureScreenshot',{format:'png'});writeFileSync(png,Buffer.from(r.result.data,'base64'))
 console.log('errores:',JSON.stringify([...new Set(errores)].slice(0,8)))
 ws.close()
}finally{chrome.kill();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}}
