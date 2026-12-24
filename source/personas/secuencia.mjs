// Secuencia de cuadros del protagonista dentro del juego, con reloj virtual:
// cada cuadro avanza 1/60 s exacto aunque el Mac vaya lento, así que las
// capturas caen en fases repetibles del ciclo. Copia ampliada de juego.mjs.
// Uso: node source/personas/secuencia.mjs <url> <carpeta/prefijo> <guion>
//  url: http://127.0.0.1:8771/dist/?calidad=maxima&calle=5.6,-178,0,0.02&camara=3
//  guion, pasos separados por comas:
//   down:KeyW  up:KeyW  down:ShiftLeft   mantener o soltar una tecla (code DOM)
//   tap:Space                            pulsar y soltar
//   run:120                              avanzar 120 cuadros de 1/60 s
//   vista:lado|frente|juego              cámara fija al costado derecho, de frente o la del juego
//   shot:20x2                            20 capturas, una cada 2 cuadros
//   nombre:correr-lado                   prefijo de las capturas siguientes
// Guarda <prefijo>-<nombre>-NN.png, una tira <prefijo>-<nombre>.png (ffmpeg,
// 10 por fila) y <prefijo>.json con los ángulos de cada captura.
import {spawn,execFileSync} from 'node:child_process'
import {rmSync,writeFileSync,mkdtempSync,mkdirSync,readFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname} from 'node:path'
const [url,prefijo,guion]=process.argv.slice(2)
mkdirSync(dirname(prefijo),{recursive:true})
const port=9850+Math.floor(Math.random()*90),perfil=mkdtempSync(tmpdir()+'/secuencia-')
const ancho=480,alto=760
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+perfil,'--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+ancho+','+alto,'--no-first-run','about:blank'],{stdio:'ignore'})
const sleep=ms=>new Promise(r=>setTimeout(r,ms))

// Antes de cargar el juego: capturar escena y renderizador con el gancho de
// three.js para herramientas, y cambiar el reloj por uno manual.
const previo=`
window.__THREE_DEVTOOLS__=new EventTarget();window.__obs=[]
__THREE_DEVTOOLS__.addEventListener('observe',e=>__obs.push(e.detail))
;(()=>{const pn=performance.now.bind(performance),raf=requestAnimationFrame.bind(window)
 let manual=false,virt=0,cola=[]
 performance.now=()=>manual?virt:pn()
 window.requestAnimationFrame=cb=>{if(manual){cola.push(cb);return cola.length}return raf(cb)}
 window.__manual=()=>{virt=pn()+1000;manual=true}
 window.__avanzar=n=>{for(let i=0;i<n;i++){virt+=1000/60;const c=cola;cola=[];for(const f of c)f(virt)}}
})()`

// Ángulos en el mundo, misma convención que medir_carrera.mjs pero con el
// rumbo del protagonista: delante = frente de la raíz.
const preparar=`(()=>{
 const T={}
 const r=__obs.find(o=>o.isWebGLRenderer),escena=__obs.find(o=>o.isScene&&o.getObjectByName('Protagonista'))
 // Enemigos, policías y otros jugadores también son 'Protagonista': tomar
 // el visible más cercano a la cámara del juego.
 const camara=escena.getObjectByName('Equipo en primera persona').parent
 const todos=escena.getObjectsByProperty('name','Protagonista')
 let raiz=todos[0]
 window.__elegir=()=>{const c=camara.position;let d=Infinity;for(const r of todos){const e=r.visible?r.position.distanceTo(c):Infinity;if(e<d){d=e;raiz=r}}return todos.length}
 const V=camara.position.constructor,Q=camara.quaternion.constructor
 const render=r.render.bind(r)
 window.__vista='juego'
 const pos=new V(),giro=new Q()
 r.render=(s,c)=>{
  if(c!==camara||__vista==='juego')return render(s,c)
  __elegir()
  pos.copy(c.position);giro.copy(c.quaternion);const fov=c.fov,aspecto=c.aspect
  const p=raiz.getWorldPosition(new V()),f=new V(0,0,1).applyQuaternion(raiz.getWorldQuaternion(new Q())).setY(0).normalize()
  const lado=new V(f.z,0,-f.x) // costado izquierdo del personaje
  const d=__vista==='frente'?f:lado
  c.position.copy(p).addScaledVector(d,5.2).add(new V(0,.95,0));c.fov=24;c.aspect=${ancho}/${alto}
  // El plano cercano a 4.4 m recorta árboles y carros entre la cámara y el personaje.
  const cerca=c.near;c.near=4.4
  c.updateProjectionMatrix();c.lookAt(p.x,p.y+.92,p.z);c.updateMatrixWorld(true)
  render(s,c)
  c.position.copy(pos);c.quaternion.copy(giro);c.fov=fov;c.aspect=aspecto;c.near=cerca;c.updateProjectionMatrix();c.updateMatrixWorld(true)
 }
 const H=n=>raiz.getObjectByName(n),P=n=>H(n).getWorldPosition(new V())
 const g=180/Math.PI
 window.__angulos=()=>{
  __elegir();raiz.updateMatrixWorld(true)
  const inv=raiz.getWorldQuaternion(new Q()).invert(),L=v=>v.applyQuaternion(inv)
  // En el espacio de la raíz el frente es +Z.
  const sag=v=>Math.atan2(v.z,-v.y)*g,entre=(a,b)=>Math.acos(Math.max(-1,Math.min(1,a.clone().normalize().dot(b.clone().normalize()))))*g
  const c=P('Hips'),o={x:raiz.position.x,z:raiz.position.z,cadera:c.y-raiz.position.y}
  const t=L(P('Neck').sub(c));o.tronco=Math.atan2(t.z,t.y)*g
  for(const s of ['L','R']){
   const m=P('UpperLeg_'+s),k=P('LowerLeg_'+s),f=P('Foot_'+s),h=P('UpperArm_'+s),e=P('LowerArm_'+s),w=P('Hand_'+s)
   const muslo=L(k.clone().sub(m)),canilla=L(f.clone().sub(k)),humero=L(e.clone().sub(h)),ante=L(w.clone().sub(e))
   const frente=L(new V(0,0,1).applyQuaternion(H('Foot_'+s).getWorldQuaternion(new Q())))
   o['muslo'+s]=sag(muslo);o['rodilla'+s]=entre(muslo,canilla)
   o['tobillo'+s]=Math.asin(Math.max(-1,Math.min(1,frente.dot(canilla.clone().normalize().negate()))))*g
   o['hombro'+s]=sag(humero);o['codo'+s]=entre(humero,ante);o['tobilloY'+s]=f.y-raiz.position.y
  }
  for(const k in o)o[k]=Math.round(o[k]*(k==='cadera'||k.startsWith('tobilloY')||k==='x'||k==='z'?1000:10))/(k==='cadera'||k.startsWith('tobilloY')||k==='x'||k==='z'?1000:10)
  return o
 }
 return 'listo'
})()`

try{
 let info
 for(let i=0;i<60;i++){await sleep(500);try{info=await (await fetch(`http://127.0.0.1:${port}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
 const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0;const wait=new Map(),errores=[]
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&wait.has(m.id)){wait.get(m.id)(m);wait.delete(m.id)}
  if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,400))
  if(m.method==='Runtime.consoleAPICalled'&&(m.params.type==='error'||m.params.type==='warning'))errores.push(m.params.args.map(a=>a.value||a.description).join(' ').slice(0,400))}
 const send=(method,params={})=>new Promise(r=>{const i=++id;wait.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
 const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)throw Error(JSON.stringify(r.result.exceptionDetails).slice(0,600));return r.result?.result?.value}
 await send('Page.enable');await send('Runtime.enable')
 await send('Page.addScriptToEvaluateOnNewDocument',{source:previo})
 // ANTES=carpeta sirve carrera.js y protagonista.js desde esa carpeta (por
 // ejemplo los de git HEAD) para comparar en la misma escena.
 if(process.env.ANTES){
  await send('Fetch.enable',{patterns:['carrera.js','protagonista.js'].map(f=>({urlPattern:'*/dist/'+f+'*'}))})
  ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.method!=='Fetch.requestPaused')return
   const f=new URL(m.params.request.url).pathname.split('/').pop()
   send('Fetch.fulfillRequest',{requestId:m.params.requestId,responseCode:200,responseHeaders:[{name:'Content-Type',value:'text/javascript'}],body:readFileSync(process.env.ANTES+'/'+f).toString('base64')})})
 }
 await send('Page.navigate',{url})
 for(let i=0;i<240;i++){await sleep(1000);if(await ev(`document.querySelector('#loading')?.hidden===true`).catch(()=>false))break}
 await sleep(+process.env.ESPERA||6000)
 await ev(`for(const e of document.body.children)if(e.id!=='game'&&e.tagName!=='CANVAS')e.style.visibility='hidden'`)
 console.log(await ev(preparar))
 await ev('__manual()')
 const codigos={ShiftLeft:['Shift',16],Space:[' ',32]}
 const tecla=async(tipo,code)=>{
  const [key,vk]=codigos[code]||[code.replace('Key','').toLowerCase(),code.replace('Key','').charCodeAt(0)]
  // Evento DOM directo: el Shift por CDP no llegaba a keys.ShiftLeft.
  await ev(`dispatchEvent(new KeyboardEvent('${tipo==='keyDown'?'keydown':'keyup'}',{code:'${code}',key:'${key}',bubbles:true}))`)
 }
 const registro=[];let nombre='cuadro',n=0
 for(const paso of guion.split(',')){
  const [op,arg]=paso.split(':')
  if(op==='down')await tecla('keyDown',arg)
  else if(op==='up')await tecla('keyUp',arg)
  else if(op==='tap'){await tecla('keyDown',arg);await ev('__avanzar(2)');await tecla('keyUp',arg)}
  else if(op==='run')await ev(`__avanzar(${arg})`)
  else if(op==='vista')await ev(`__vista='${arg}'`)
  else if(op==='nombre'){nombre=arg;n=0}
  else if(op==='log')console.log(JSON.stringify(await ev(`(()=>{const e=__obs.find(o=>o.isScene&&o.getObjectByName('Protagonista')),c=e.getObjectByName('Equipo en primera persona').parent;const n=__elegir(),r=e.getObjectsByProperty('name','Protagonista').filter(o=>o.visible);return {n,visibles:r.length,raiz:r[0]?.position.toArray(),camara:c.position.toArray(),padre:c.parent?.type,fov:c.fov,escenas:__obs.filter(o=>o.isScene).length,ang:__angulos()}})()`)))
  else if(op==='shot'){
   const [cuantas,cada]=arg.split('x').map(Number),archivos=[]
   for(let i=0;i<cuantas;i++){
    await ev(`__avanzar(${cada})`)
    const a=await ev('__angulos()')
    await sleep(60)
    const r=await send('Page.captureScreenshot',{format:'png'})
    const archivo=`${prefijo}-${nombre}-${String(n++).padStart(2,'0')}.png`
    writeFileSync(archivo,Buffer.from(r.result.data,'base64'));archivos.push(archivo)
    registro.push({nombre,i,...a})
   }
   try{execFileSync('ffmpeg',['-y','-loglevel','error','-pattern_type','glob','-i',`${prefijo}-${nombre}-*.png`,'-vf',`scale=${ancho/2}:-1,tile=10x${Math.ceil(cuantas/10)}`,`${prefijo}-${nombre}.png`])}catch(e){console.log('ffmpeg',e.message)}
  }
 }
 writeFileSync(prefijo+'.json',JSON.stringify(registro,null,0).replace(/\},\{/g,'},\n{'))
 console.log('errores:',JSON.stringify([...new Set(errores)].slice(0,8)))
 ws.close()
}finally{chrome.kill();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}}
