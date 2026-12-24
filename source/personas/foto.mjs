// Capturas del visor de personas en Chrome sin ventana. Espera a que el visor
// termine de dibujar (título "listo") en vez de un tiempo fijo, así sirve con
// la máquina cargada. Uso: node source/personas/foto.mjs <claves> [vistas]
//   node source/personas/foto.mjs mujer07,hombre20 cuerpo,cara,fila
// Deja source/personas/capturas/<primera clave>-<vista>.png. Necesita el
// servidor de la raíz del repo en el puerto 8771.
import {spawn} from 'node:child_process'
import {rmSync,writeFileSync,readFileSync,mkdtempSync,mkdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
const [claves='hombre20',vistas='cuerpo,cara,fila']=process.argv.slice(2)
const aqui=dirname(fileURLToPath(import.meta.url)),destino=join(aqui,'capturas');mkdirSync(destino,{recursive:true})
const perfil=mkdtempSync(tmpdir()+'/persona-')
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port=0','--user-data-dir='+perfil,'--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--hide-scrollbars','--window-size=1800,1100','--no-first-run','about:blank'],{stdio:'ignore'})
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
let fallas=0
try{
 // Chrome escoge un puerto libre y lo escribe en su perfil: así dos corridas
 // simultáneas nunca terminan manejando la pestaña de la otra.
 let info,port
 for(let i=0;i<240&&!info?.find?.(t=>t.type==='page');i++){
  await sleep(500)
  try{port=+readFileSync(join(perfil,'DevToolsActivePort'),'utf8').split('\n')[0];info=await (await fetch(`http://127.0.0.1:${port}/json`)).json()}catch{}
 }
 const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0;const wait=new Map(),errores=[]
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&wait.has(m.id)){wait.get(m.id)(m);wait.delete(m.id)}
  if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,300))
  if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errores.push(m.params.args.map(a=>a.value||a.description).join(' ').slice(0,300))}
 const send=(method,params={})=>new Promise(r=>{const i=++id;wait.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
 await send('Page.enable');await send('Runtime.enable')
 await send('Emulation.setDeviceMetricsOverride',{width:1800,height:1100,deviceScaleFactor:1,mobile:false})
 for(const v of vistas.split(',')){
  errores.length=0
  await send('Page.navigate',{url:`http://127.0.0.1:8771/source/personas/visor.html?m=${claves}&vista=${v}&w=1800&h=1100`})
  let listo=false
  for(let i=0;i<240&&!listo;i++){await sleep(500);listo=(await send('Runtime.evaluate',{expression:'document.title',returnByValue:true})).result?.result?.value==='listo'}
  await sleep(400)
  const png=join(destino,claves.split(',')[0]+'-'+v+'.png')
  if(listo){const r=await send('Page.captureScreenshot',{format:'png'});writeFileSync(png,Buffer.from(r.result.data,'base64'));console.log('ok',png)}
  else{fallas++;console.log('FALLA',v,'el visor no terminó:',JSON.stringify(errores.slice(0,4)))}
 }
 ws.close()
}finally{chrome.kill();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}}
process.exit(fallas?1:0)
