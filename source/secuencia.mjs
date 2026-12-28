// Secuencia cuadro a cuadro con reloj propio: cada cuadro avanza 1/60 s de
// juego aunque la máquina esté cargada. Sirve para ver parpadeos y saltos.
//
//   node source/secuencia.mjs plan.json carpeta [--dist dist] [--puerto 9400] [--win 1600,900] [--consulta 'hora=16']
//
// plan.json: {"tramos":[{"nombre","desde":[x,z],"hasta":[x,z],"vel":14,"cuadros":60,"a":null,"giro":0,"pitch":.03,
//   "alListar":"js con R (render.js) y K (cars.js) antes de rodar","alMover":"js por cuadro con p",
//   "altura":null,"cada":1,"recorte":[x,y,w,h](0..1),"ancho":640,"previos":90}]}. `a` nulo mira hacia donde avanza; `giro` se le suma.
// Guarda carpeta/<tramo>_NNN.jpg y carpeta/<tramo>.json con el parpadeo por cuadro:
// la parte del cambio de luminancia que se devuelve al cuadro siguiente.
import {spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {extname,join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
const [archivo,carpeta,...resto]=process.argv.slice(2),op=(k,d)=>{const i=resto.indexOf('--'+k);return i<0?d:resto[i+1]}
const plan=JSON.parse(await readFile(archivo,'utf8')),puerto=+op('puerto',9400),dist=resolve(op('dist',fileURLToPath(new URL('../dist',import.meta.url))))
await mkdir(carpeta,{recursive:true})
let juego=await readFile(join(dist,'juego.js'),'utf8');const marca='function tick(now){'
if(juego.split(marca).length!==2)throw Error('No se reconoce el bucle')
juego=juego.replace(marca,marca+'\n if(cargaInicial.hidden)globalThis.__mover?.(p,now)')
const tipos={'.js':'text/javascript','.json':'application/json','.html':'text/html','.css':'text/css','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.wasm':'application/wasm','.mp3':'audio/mpeg','.svg':'image/svg+xml'}
const servidor=createServer(async(q,r)=>{try{let u=decodeURIComponent(new URL(q.url,'http://x').pathname);if(u.endsWith('/'))u+='index.html';const f=join(dist,u);if(!f.startsWith(dist))throw 0
 const d=u==='/juego.js'?Buffer.from(juego):await readFile(f);r.writeHead(200,{'content-type':tipos[extname(f)]||'application/octet-stream'});r.end(d)}catch{r.writeHead(404);r.end()}}).listen(puerto,'127.0.0.1')
await new Promise((b,m)=>{servidor.once('listening',b);servidor.once('error',m)})
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),cdp=20000+Math.floor(Math.random()*20000),perfil=mkdtempSync(tmpdir()+'/secuencia-')
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+cdp,'--user-data-dir='+perfil,'--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+op('win','1600,900'),'--force-device-scale-factor='+op('escala','1'),'--no-first-run','about:blank'],{stdio:'ignore'})
const reloj=`(()=>{const real=performance.now.bind(performance),raf=window.requestAnimationFrame.bind(window);let v=null,cola=[]
 performance.now=()=>v===null?real():v
 window.requestAnimationFrame=f=>v===null?raf(t=>v===null?f(t):cola.push(f)):cola.push(f)
 window.__congelar=()=>{v=real()}
 window.__paso=(ms=1000/60)=>{v+=ms;const c=cola;cola=[];for(const f of c)f(v)}
 window.__enCola=()=>cola.length})()`
try{
 let info;for(let i=0;i<120;i++){await sleep(250);try{info=await (await fetch(`http://127.0.0.1:${cdp}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
 const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0;const espera=new Map(),errores=[]
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){espera.get(m.id)?.(m);espera.delete(m.id)}if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,300))}
 const send=(method,params={})=>new Promise(r=>{espera.set(++id,r);ws.send(JSON.stringify({id,method,params}))})
 const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)errores.push(r.result.exceptionDetails.exception?.description?.slice(0,300));return r.result?.result?.value}
 await send('Page.enable');await send('Runtime.enable');await send('Page.addScriptToEvaluateOnNewDocument',{source:reloj})
 const t0=plan.tramos[0],rumbo=t=>t.a??Math.atan2(t.hasta[0]-t.desde[0],-(t.hasta[1]-t.desde[1]))
 await send('Page.navigate',{url:`http://127.0.0.1:${puerto}/?calidad=maxima&puerta=0&${op('consulta','hora=16')}&calle=${t0.desde.join(',')},${rumbo(t0)},.03`})
 for(let i=0;i<400;i++){await sleep(400);if(await ev(`document.querySelector('#loading')?.hidden===true`))break}
 for(const t of plan.tramos){
  const a=rumbo(t)+(t.giro||0),L=Math.hypot(t.hasta[0]-t.desde[0],t.hasta[1]-t.desde[1])
  await ev(`globalThis.__s=0;globalThis.__mover=p=>{const u=__s/${L};p.x=${t.desde[0]}+(${t.hasta[0]-t.desde[0]})*u;p.z=${t.desde[1]}+(${t.hasta[1]-t.desde[1]})*u;p.a=${a};p.pitch=${t.pitch??.03};${t.alMover||''};${t.altura?`p.height=${t.altura}`:''}}`)
  await sleep(t.espera??5000)
  if(t.alListar)await ev(`Promise.all(['./render.js','./cars.js'].map(f=>import(f))).then(([R,K])=>{globalThis.R=R;globalThis.K=K;${t.alListar}})`)
  await ev(`__congelar();new Promise(r=>setTimeout(r,120))`)
  await ev(`(async()=>{for(let i=0;i<${t.previos??30};i++){__s+=${(t.vel??14)/60};__paso();if(i%6===5)await new Promise(r=>setTimeout(r,8))}})()`)
  const [x,y,w,h]=t.recorte??[0,0,1,1],an=t.ancho??640
  await ev(`(()=>{const c=document.querySelector('#game'),o=document.createElement('canvas');o.width=${an};o.height=Math.round(${an}*${h}*c.height/(${w}*c.width));const g=o.getContext('2d',{willReadFrequently:true});let P=[]
   window.__foto=ver=>{g.drawImage(c,${x}*c.width,${y}*c.height,${w}*c.width,${h}*c.height,0,0,o.width,o.height)
    const d=g.getImageData(0,0,o.width,o.height).data,l=new Float32Array(d.length/4);for(let i=0;i<l.length;i++)l[i]=.2126*d[4*i]+.7152*d[4*i+1]+.0722*d[4*i+2]
    P.push(l);if(P.length>3)P.shift();let f=0,salto=0
    if(P.length===3){const [p,q,r]=P;for(let i=0;i<l.length;i++){const u=q[i]-p[i],v=r[i]-q[i];if(u*v<0)f+=Math.min(Math.abs(u),Math.abs(v));if(Math.abs(v)>18)salto++}f/=l.length;salto/=l.length}
    let m=0;for(const k of l)m+=k
    return {f,salto,media:m/l.length,img:ver?o.toDataURL('image/jpeg',.88):null}}})()`)
  const serie=[]
  for(let i=0;i<(t.cuadros??60);i++){
   const r=await ev(`(()=>{__s+=${(t.vel??14)/60};__paso();return __foto(${i%(t.cada??1)===0})})()`)
   if(!r){errores.push('sin cuadro '+i);break}
   if(r.img)await writeFile(join(carpeta,`${t.nombre}_${String(i).padStart(3,'0')}.jpg`),Buffer.from(r.img.split(',')[1],'base64'))
   serie.push({f:+r.f.toFixed(3),salto:+r.salto.toFixed(4),media:+r.media.toFixed(2)})
  }
  const s=serie.slice(2).map(q=>q.f).sort((a,b)=>a-b),j=serie.slice(2).map(q=>q.salto).sort((a,b)=>a-b)
  console.log(t.nombre,'parpadeo mediana',s[s.length>>1],'máx',s.at(-1),'· píxeles que saltan mediana',(100*j[j.length>>1]).toFixed(1)+'%','máx',(100*j.at(-1)).toFixed(1)+'%')
  await writeFile(join(carpeta,t.nombre+'.json'),JSON.stringify(serie))
  await ev(`location.reload?0:0`)
  if(t!==plan.tramos.at(-1)){await send('Page.reload');for(let i=0;i<400;i++){await sleep(400);if(await ev(`document.querySelector('#loading')?.hidden===true`))break}}
 }
 console.log('errores:',errores.length?[...new Set(errores)].slice(0,5).join('\n'):'ninguno');ws.close()
}finally{chrome.kill();servidor.close();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}}
