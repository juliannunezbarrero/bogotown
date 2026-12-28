// Capturas de un puente desde varias poses en una sola carga del juego.
//
//   node source/capturar_puente.mjs tomas.json carpeta [--puerto 8814] [--win 1280,720] [--consulta 'rendimiento=1']
//
// tomas.json: {"inicio":[x,z,a,inclinación],"tomas":[{"nombre":"acceso",
//   "ruta":[[x,z],...],"vel":8,"a":0,"pitch":.05,"altura":1.955,"espera":2500}]}
// Cada toma recorre su ruta a la velocidad indicada (el piso sigue la cota
// del tablero cuadro a cuadro, como al caminar) y, al llegar, fija rumbo,
// inclinación y altura de los ojos sobre el piso (altura 30 = vista alta).
// Sirve dist con dos ganchos en memoria en juego.js: mover al jugador dentro
// de tick y exponer el piso para leer la cota (offset) del jugador.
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
const dist=resolve(fileURLToPath(new URL('../dist',import.meta.url)))
let juego=await readFile(join(dist,'juego.js'),'utf8')
const marca='function tick(now){'
if(juego.split(marca).length!==2)throw Error('No se reconoce el bucle')
juego=juego.replace(marca,marca+'\n if(cargaInicial.hidden)globalThis.__mover?.(p,now)')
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
 '--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+win,'--no-first-run','about:blank'],{stdio:'ignore'})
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
 await send('Page.navigate',{url:`http://127.0.0.1:${puerto}/?calidad=maxima${opcion('consulta','')&&'&'+opcion('consulta','')}&calle=${x},${z},${a},${pitch}`})
 for(let i=0;i<150;i++){await sleep(1000);if(await ev(`document.querySelector('#loading')?.hidden===true`))break}
 await sleep(4000)
 await ev(`for(const e of document.body.children)if(e.id!=='game'&&e.tagName!=='CANVAS')e.style.visibility='hidden'`)
 for(const toma of plan.tomas){
  // Recorrido: avanza por la ruta y registra la cota del piso cada cuadro.
  await ev(`(()=>{const ruta=${JSON.stringify(toma.ruta||[])},vel=${toma.vel||8},acum=[0]
   for(let i=1;i<ruta.length;i++)acum.push(acum[i-1]+Math.hypot(ruta[i][0]-ruta[i-1][0],ruta[i][1]-ruta[i-1][1]))
   const R=window.__R={fin:!ruta.length,cotas:[]};let t0=null,tramo=1
   if(ruta.length===1){R.fin=false}
   window.__mover=(p,now)=>{
    if(R.fin)return
    t0??=now
    if(ruta.length===1){p.x=ruta[0][0];p.z=ruta[0][1];R.fin=true;return}
    const s=Math.min(acum.at(-1),(now-t0)/1000*vel)
    while(tramo<ruta.length-1&&acum[tramo]<s)tramo++
    const A=ruta[tramo-1],B=ruta[tramo],u=(s-acum[tramo-1])/((acum[tramo]-acum[tramo-1])||1)
    p.x=A[0]+(B[0]-A[0])*u;p.z=A[1]+(B[1]-A[1])*u;p.a=Math.atan2(B[0]-A[0],-(B[1]-A[1]));p.pitch=.02
    R.cotas.push([+s.toFixed(2),+p.x.toFixed(2),+p.z.toFixed(2),+(globalThis.__piso?.offset??NaN).toFixed(3)])
    if(s>=acum.at(-1))R.fin=true
   }})()`)
  for(let i=0;i<120&&!(await ev('window.__R.fin'));i++)await sleep(250)
  await ev(`(()=>{window.__mover=null;const m=window.__fijar=${JSON.stringify({a:toma.a,pitch:toma.pitch,altura:toma.altura??1.955})}
   window.__mover=p=>{if(m.a!=null)p.a=m.a;if(m.pitch!=null)p.pitch=m.pitch;p.height=m.altura}})()`)
  await sleep(toma.espera||2500)
  const cota=await ev('globalThis.__piso?.offset')
  const r=await send('Page.captureScreenshot',{format:'png'})
  const salida=join(carpeta,toma.nombre+'.png')
  await writeFile(salida,Buffer.from(r.result.data,'base64'))
  const cotas=await ev('window.__R.cotas')
  registro.push({toma:toma.nombre,cotaFinal:cota,cuadros:cotas?.length,saltoMax:cotas?.reduce((m,c,i)=>i?Math.max(m,Math.abs(c[3]-cotas[i-1][3])):0,0),cotas})
  console.log(toma.nombre,'cota',cota,'cuadros',cotas?.length,'salto máximo entre cuadros',registro.at(-1).saltoMax)
 }
 console.log('errores:',JSON.stringify([...new Set(errores)].slice(0,6)))
 ws.close()
}finally{
 chrome.kill();servidor.close();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}
 await writeFile(join(carpeta,'registro.json'),JSON.stringify(registro))
}
