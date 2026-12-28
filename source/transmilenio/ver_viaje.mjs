// Recorre en el juego, con las teclas y los choques reales, el viaje de un
// pasajero: espera un bus, entra por la puerta, viaja y baja en otra estación.
// Con --sonido graba además la mezcla del juego en sonido.webm y deja ver el tablero.
//   node source/transmilenio/ver_viaje.mjs plan.json carpeta [--puerto 8816]   plan: {"inicio":[x,z,a,inclinación]}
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
const sonido=resto.includes('--sonido'),plan=JSON.parse(await readFile(archivo,'utf8'))
await mkdir(carpeta,{recursive:true})
const dist=resolve(opcion('dist',fileURLToPath(new URL('../../dist',import.meta.url))))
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
 '--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+win,'--no-first-run','--autoplay-policy=no-user-gesture-required','--mute-audio','about:blank'],{stdio:'ignore'})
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
 if(sonido)await send('Page.addScriptToEvaluateOnNewDocument',{source:`(()=>{const conectar=AudioNode.prototype.connect
  AudioNode.prototype.connect=function(d,...r){
   if(d instanceof AudioDestinationNode&&d.context instanceof AudioContext){
    const c=d.context
    if(!c.__cinta){c.__cinta=c.createMediaStreamDestination();const g=window.__cinta={trozos:[]};g.m=new MediaRecorder(c.__cinta.stream,{audioBitsPerSecond:96000});g.m.ondataavailable=e=>g.trozos.push(e.data);g.m.start(1000)}
    conectar.call(this,c.__cinta)
   }
   return conectar.call(this,d,...r)
  }})()`})
 const [x,z,a,pitch]=plan.inicio
 await send('Page.navigate',{url:`http://127.0.0.1:${puerto}/?calidad=maxima&calle=${x},${z},${a},${pitch}`})
 for(let i=0;i<150;i++){await sleep(1000);if(await ev(`document.querySelector('#loading')?.hidden===true`))break}
 await sleep(4000)
 if(!sonido)await ev(`for(const e of document.body.children)if(e.id!=='game'&&e.tagName!=='CANVAS')e.style.visibility='hidden'`)
 const foto=async n=>{const r=await send('Page.captureScreenshot',{format:'jpeg',quality:88});await writeFile(join(carpeta,n+'.jpg'),Buffer.from(r.result.data,'base64'))}
 const tecla=(tipo,code)=>send('Input.dispatchKeyEvent',{type:tipo,code,key:code.slice(3).toLowerCase(),windowsVirtualKeyCode:code.charCodeAt(3)})
 const estado=()=>ev(`(()=>{const P=globalThis.__piso,b=P.enBus;return JSON.stringify({bus:b&&{turno:b.turno,p:+b.p.toFixed(1),v:+b.v.toFixed(1),indice:b.indice},rotulo:b?P.letreroBus:P.estacion?.nombre??null,cota:+P.offset.toFixed(2),viajeros:P.viajeros?.estado?.()})})()`)
 await foto('0_andar');console.log('inicio',await estado())
 // Guía: apunta al jugador a un punto; los pasos y los choques son los del juego.
 await ev(`(()=>{const g=window.__guia={fase:'buscar'},{abs,atan2,cos,hypot,sin}=Math,Z=[-6.69,-4.35,-1.76,2.98,5.78]
  const M=(q,x,z)=>{const a=z>0?q.b:q.a;return [q.x+x*cos(a)-z*sin(a),q.z+x*sin(a)+z*cos(a)]}
  window.__mover=p=>{const P=globalThis.__piso;g.pos=[p.x,p.z]
   const ir=([x,z])=>{p.a=atan2(x-p.x,p.z-z);return hypot(x-p.x,z-p.z)}
   if(g.fase==='buscar'){
    let mejor=1e9
    for(const q of P.buses)if(q.p>5&&q.apertura>.9)for(const z of Z){const [x,y]=M(q,-1.75,z),d=hypot(x-p.x,y-p.z);if(d<mejor&&d<16){mejor=d;g.q=q;g.z=z}}
    if(mejor<16)g.fase='puerta'
   }else if(g.fase==='puerta'){if(ir(M(g.q,-1.95,g.z))<.22)g.fase='entrar';if(g.q.p<=.8)g.fase='buscar'}
   else if(g.fase==='entrar'){if(ir(M(g.q,.05,g.z))<.25){g.fase='adentro';p.a=(g.z>0?g.q.b:g.q.a)+(g.mira??0)}if(!P.enBus&&g.q.p<=.6)g.fase='buscar'}
   else if(g.fase==='adentro'){}
   else if(g.fase==='salir'){if(ir(M(g.q,-2.1,g.z))<.2||!P.enBus){g.fase='fin'}}
  }})()`)
 const fase=()=>ev('window.__guia.fase')
 let andando=false;const andar=async s=>{if(s!==andando){andando=s;await tecla(s?'keyDown':'keyUp','KeyW')}}
 const hasta=async(f,tope,cada)=>{const t=Date.now();for(;;){const a=await fase();await andar(['puerta','entrar','salir'].includes(a));if(f.includes(a))return true;if(Date.now()-t>tope)return false;await cada?.(a);await sleep(60)}}
 let n=0
 const ok=await hasta(['adentro'],150000,async a=>{if(a==='puerta'&&n<3){await foto('1_puerta'+n++);await sleep(500)}})
 await andar(false);console.log('abordó',ok,await estado());await foto('2_adentro')
 if(ok){
  const inicial=JSON.parse(await estado()).bus.indice
  for(let i=0;i<4;i++){await sleep(6000);await foto('3_viaje'+i);console.log('viaje',await estado())}
  await ev('window.__guia.mira=1.57')
  // Bajar en una parada posterior.
  let bajo=false
  for(let i=0;i<1500&&!bajo;i++){const e=JSON.parse(await estado());if(!e.bus)break;if(e.bus.p>4&&e.bus.indice>inicial&&await ev('window.__guia.q.apertura>.95')){await foto('4_llega');await ev(`window.__guia.fase='salir'`);bajo=await hasta(['fin'],9000)}else await sleep(200)}
  await andar(false);await sleep(1200);console.log('bajó',bajo,await estado());await foto('5_afuera')
 }
 if(sonido){
  const b=await ev(`(async()=>{const g=window.__cinta;if(!g)return '';g.m.stop();await new Promise(r=>setTimeout(r,400));const f=new FileReader();return new Promise(r=>{f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(new Blob(g.trozos))})})()`)
  if(b)await writeFile(join(carpeta,'sonido.webm'),Buffer.from(b,'base64'));else console.log('sin sonido')
 }
 console.log('errores:',JSON.stringify([...new Set(errores)].slice(0,6)))
 ws.close()
}finally{
 chrome.kill();servidor.close();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}
 await writeFile(join(carpeta,'registro.json'),JSON.stringify(registro))
}
