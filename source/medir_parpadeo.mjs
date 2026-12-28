// Mide el parpadeo de las fachadas: sigue puntos fijos del mundo (no píxeles)
// mientras la cámara avanza con reloj propio y anota cuánto salta su luz.
//
//   node source/medir_parpadeo.mjs plan.json carpeta [--dist dist] [--win 1512,860] [--dpr 2] [--consulta 'hora=16'] [--calidad reconstruida] [--real 8 --nombre antes]
//
// plan.json: {"tramos":[{"nombre","desde":[x,z],"hasta":[x,z],"vel":4,"cuadros":90,"previos":45,"alMover":"js con p, s, i","ver":6,"soloVer":true}],
//             "variantes":[{"nombre":"base"},{"nombre":"sinEspejos","js":"js con R (render.js) antes de rodar","quitar":"js para volver atrás"}]}
// `ver` guarda una imagen cada tantos cuadros; `soloVer` sólo guarda imágenes, para video.
// Un vidrio que sólo se mueve cambia poco a poco. Por punto se anota:
//   vaivén: lo que sube y se devuelve al cuadro siguiente (niveles de 0 a 255);
//   saltos: cambios de más de 12 niveles y 20 % en un cuadro, por punto y segundo;
//   feos: parte de los puntos que alguna vez cambian más de 25 niveles de golpe.
// La tabla imprime vaivén/saltos/feos por distancia y por tipo de superficie.
import {spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {extname,join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
const [archivo,carpeta,...resto]=process.argv.slice(2),op=(k,d)=>{const i=resto.indexOf('--'+k);return i<0?d:resto[i+1]}
const plan=JSON.parse(await readFile(archivo,'utf8')),dist=resolve(op('dist',fileURLToPath(new URL('../dist',import.meta.url))))
await mkdir(carpeta,{recursive:true})
let juego=await readFile(join(dist,'juego.js'),'utf8');const marca='function tick(now){'
if(juego.split(marca).length!==2)throw Error('No se reconoce el bucle')
juego=juego.replace(marca,marca+'\n if(cargaInicial.hidden)globalThis.__mover?.(p,now)')
const tipos={'.js':'text/javascript','.json':'application/json','.html':'text/html','.css':'text/css','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.wasm':'application/wasm','.mp3':'audio/mpeg','.svg':'image/svg+xml'}
const servidor=createServer(async(q,r)=>{try{let u=decodeURIComponent(new URL(q.url,'http://x').pathname);if(u.endsWith('/'))u+='index.html';const f=join(dist,u);if(!f.startsWith(dist))throw 0
 const d=u==='/juego.js'?Buffer.from(juego):await readFile(f);r.writeHead(200,{'content-type':tipos[extname(f)]||'application/octet-stream'});r.end(d)}catch{r.writeHead(404);r.end()}}).listen(0,'127.0.0.1')
await new Promise((b,m)=>{servidor.once('listening',b);servidor.once('error',m)})
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),cdp=20000+Math.floor(Math.random()*20000),perfil=mkdtempSync(tmpdir()+'/parpadeo-')
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+cdp,'--user-data-dir='+perfil,'--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+op('win','1512,860'),'--force-device-scale-factor='+op('dpr','2'),'--no-first-run','--mute-audio','about:blank'],{stdio:'ignore'})
const salir=()=>{chrome.kill();try{rmSync(perfil,{recursive:true,force:true,maxRetries:10,retryDelay:100})}catch{}}
process.on('exit',salir);process.on('SIGTERM',()=>process.exit(1));process.on('SIGINT',()=>process.exit(1))
const reloj=`(()=>{const real=performance.now.bind(performance),raf=window.requestAnimationFrame.bind(window);let v=null,cola=[]
 performance.now=()=>v===null?real():v
 window.requestAnimationFrame=f=>v===null?raf(t=>v===null?f(t):cola.push(f)):cola.push(f)
 window.__congelar=()=>{if(v===null)v=real()};window.__soltar=()=>{v=null;const c=cola;cola=[];for(const f of c)raf(f)}
 window.__paso=(ms=1000/60)=>{v+=ms;const c=cola;cola=[];for(const f of c)f(v)}})()`
let info;for(let i=0;i<120;i++){await sleep(250);try{info=await (await fetch(`http://127.0.0.1:${cdp}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
let id=0;const espera=new Map(),errores=[]
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){espera.get(m.id)?.(m);espera.delete(m.id)}if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,300))}
const send=(method,params={})=>new Promise(r=>{espera.set(++id,r);ws.send(JSON.stringify({id,method,params}))})
const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)errores.push(r.result.exceptionDetails.exception?.description?.slice(0,400));return r.result?.result?.value}
await send('Page.enable');await send('Runtime.enable');await send('Page.addScriptToEvaluateOnNewDocument',{source:reloj})
const variantes=plan.variantes??[{nombre:'base'}],resumen=[]
for(const [n,t] of plan.tramos.entries()){
 const a=t.a??Math.atan2(t.hasta[0]-t.desde[0],-(t.hasta[1]-t.desde[1])),L=Math.hypot(t.hasta[0]-t.desde[0],t.hasta[1]-t.desde[1])||1,vel=t.vel??4,cuadros=t.cuadros??90,previos=t.previos??45
 await send('Page.navigate',{url:`http://127.0.0.1:${servidor.address().port}/?calidad=${op('calidad','reconstruida')}&puerta=0&${op('consulta','hora=16')}&tramo=${n}&calle=${t.desde.join(',')},${a},.03`})
 let lista=false;for(let i=0;i<700&&!lista;i++){await sleep(400);lista=await ev(`document.querySelector('#loading')?.hidden===true`)}
 if(!lista){console.log(t.nombre,'no cargó:',[...new Set(errores)].slice(0,4).join('\n'),await ev(`document.querySelector('#loading')?.innerText`));process.exit(1)}
 await ev(`globalThis.__s=0;globalThis.__i=0;globalThis.__mover=p=>{const s=__s,i=__i,u=s/${L};p.x=${t.desde[0]}+(${t.hasta[0]-t.desde[0]})*u;p.z=${t.desde[1]}+(${t.hasta[1]-t.desde[1]})*u;p.a=${a};p.pitch=${t.pitch??.06};${t.altura?`p.height=${t.altura};`:''}${t.alMover||''}}`)
 await sleep(t.espera??6000)
 // --real segundos: graba el juego corriendo solo, con lo que tarde cada cuadro. El
 // reloj propio deja que todo alcance a cargar y muestra el juego mejor de lo que es.
 if(op('real')){
  const n=op('nombre','real'),seg=+op('real')
  await ev(`globalThis.__s=0;globalThis.__t0=performance.now();globalThis.__cu=0;const q=globalThis.__mover;globalThis.__mover=(p,now)=>{__s=Math.min(${L},Math.max(0,(performance.now()-__t0)/1000-1)*${vel});__cu++;q(p,now)}`)
  await sleep(300)
  const video=await ev(`(async()=>{__t0=performance.now();__cu=0;const c=document.querySelector('#game'),g=new MediaRecorder(c.captureStream(60),{mimeType:'video/webm;codecs=vp9',videoBitsPerSecond:45e6}),P=[];g.ondataavailable=e=>P.push(e.data);const fin=new Promise(r=>g.onstop=r);g.start();await new Promise(r=>setTimeout(r,${seg*1000}));const cuadros=__cu/((performance.now()-__t0)/1000);g.stop();await fin
   const b=new Uint8Array(await new Blob(P).arrayBuffer());let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode(...b.subarray(i,i+32768));return {v:btoa(s),cuadros,lienzo:c.width+'x'+c.height}})()`)
  const nota=await ev('globalThis.__nota?.()');if(nota)console.log(t.nombre,n,nota)
  if(!video){console.log(t.nombre,'sin video',errores.slice(0,3).join(' '));continue}
  await writeFile(join(carpeta,`${t.nombre}_${n}.webm`),Buffer.from(video.v,'base64'))
  console.log(t.nombre,n,'cuadros por segundo',video.cuadros.toFixed(1),video.lienzo);continue
 }
 await ev(`import('./render.js').then(R=>{globalThis.R=R;__congelar()
  const {T,camera,scene,renderer}=R,nombres=new Map(Object.entries(R.mats).filter(([,m])=>m?.isMaterial).map(([k,m])=>[m,k]))
  // El destino de la escena, para leer su profundidad.
  let escena=null;const poner=renderer.setRenderTarget.bind(renderer);renderer.setRenderTarget=(q,...r)=>{if(q?.depthTexture&&q.width>700&&q.width>q.height*1.2)escena=q;return poner(q,...r)}
  window.__correr=async k=>{for(let i=0;i<k;i++){__s+=${vel/60};__i++;__paso();if(i%4===3)await new Promise(r=>setTimeout(r,12))}}
  const NX=${t.columnas??64},NY=${t.filas??40},salida=new T.WebGLRenderTarget(NX,NY,{type:T.FloatType,format:T.RGBAFormat,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
  const lente=new T.OrthographicCamera(-1,1,1,-1,0,1),cuadro=new T.Scene(),lugares=new T.DataTexture(new Float32Array(NX*NY*4),NX,NY,T.RGBAFormat,T.FloatType)
  const mat=new T.ShaderMaterial({uniforms:{d:{value:null},l:{value:lugares},e:{value:new T.Vector2()}},vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:'uniform highp sampler2D d,l;uniform vec2 e;void main(){vec4 q=texelFetch(l,ivec2(gl_FragCoord.xy),0);gl_FragColor=vec4(texelFetch(d,ivec2(q.xy*e),0).r,0.,0.,1.);}',depthTest:false,depthWrite:false})
  cuadro.add(new T.Mesh(new T.PlaneGeometry(2,2),mat));cuadro.children[0].frustumCulled=false
  // Profundidad en metros de una lista de lugares de pantalla (0 a 1, y hacia arriba).
  const profundidad=P=>{const D=lugares.image.data;D.fill(0);P.forEach((q,i)=>{D[4*i]=q[0];D[4*i+1]=q[1]});lugares.needsUpdate=true
   mat.uniforms.d.value=escena.depthTexture;mat.uniforms.e.value.set(escena.viewport.z,escena.viewport.w)
   const antes=renderer.getRenderTarget();poner(salida);renderer.render(cuadro,lente);const r=new Float32Array(NX*NY*4);renderer.readRenderTargetPixels(salida,0,0,NX,NY,r);poner(antes)
   // Coma flotante: la profundidad va invertida (dist/profundidad.js).
   const [n,f]=escena.depthTexture.type===T.FloatType?[camera.far,camera.near]:[camera.near,camera.far];return P.map((q,i)=>n*f/(f-r[4*i]*(f-n)))}
  const mallas=()=>{const f=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)),l=[]
   scene.traverseVisible(o=>{if(!o.isMesh||o.isInstancedMesh||o.isBatchedMesh||o.isSkinnedMesh||o.geometry.isInstancedBufferGeometry||!o.geometry.attributes.position||Array.isArray(o.material))return
    if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const e=o.geometry.boundingSphere.clone().applyMatrix4(o.matrixWorld);if(e.radius<2000&&f.intersectsSphere(e))l.push(o)});return l}
  const rayo=new T.Raycaster();rayo.camera=camera
  // Un punto por celda, de la profundidad dibujada: así entran también los edificios
  // lejanos, que no tienen malla propia. De cerca se busca además su material.
  window.__puntos=()=>{const L=[];for(let j=0;j<NY;j++)for(let i=0;i<NX;i++)L.push([(i+.37)/NX,.36+.62*(j+.41)/NY])
   const Z=profundidad(L),M=mallas(),o=new T.Vector3(),mira=new T.Vector3(0,0,-1).transformDirection(camera.matrixWorld);camera.getWorldPosition(o);window.__P=[]
   L.forEach(([x,y],i)=>{const z=Z[i];if(!(z>2&&z<${t.lejos??4000}))return
    const d=new T.Vector3(x*2-1,y*2-1,.5).unproject(camera).sub(o).normalize(),l=z/d.dot(mira),p=o.clone().addScaledVector(d,l)
    let m=l>250?'lejano':'otro',espejo=false,suelo=false
    if(l<60&&i%2)return
    if(l<=250){rayo.set(o,d);rayo.far=l+2;const h=rayo.intersectObjects(M,false)[0];if(h&&Math.abs(h.distance-l)<.3+.01*l){m=nombres.get(h.object.material)??(h.object.material.name||'otro');espejo=!!h.object.material.userData?.espejo;suelo=Math.abs(h.face.normal.y)>.6}}
    if(!suelo)__P.push({p,m,espejo,d:+l.toFixed(1)})});return __P.length}
  window.__siguen=()=>{const o=new T.Vector3(),mira=new T.Vector3(0,0,-1).transformDirection(camera.matrixWorld);camera.getWorldPosition(o)
   const V=__P.map(q=>q.p.clone().project(camera)),Z=profundidad(V.map(v=>[Math.min(.999,Math.max(0,v.x*.5+.5)),Math.min(.999,Math.max(0,v.y*.5+.5))]))
   __P=__P.filter((q,i)=>{const z=q.p.clone().sub(o).dot(mira),v=V[i];return Math.abs(v.x)<.97&&Math.abs(v.y)<.95&&v.z<1&&Math.abs(Z[i]-z)<.35+.02*z});return __P.length}
  const c=renderer.domElement,o=document.createElement('canvas');o.width=c.width;o.height=c.height;const g=o.getContext('2d',{willReadFrequently:true}),v=new T.Vector3()
  // Se lee entre píxeles, con una campana de 1,2 píxeles: redondear al píxel
  // entero inventaba saltos en cada borde.
  window.__medir=ver=>{if(${!!t.soloVer}){const m=document.createElement('canvas');m.width=1512;m.height=Math.round(1512*c.height/c.width);m.getContext('2d').drawImage(c,0,0,m.width,m.height);return {r:[],img:m.toDataURL('image/jpeg',.9)}}
   g.drawImage(c,0,0);const w=o.width,H=o.height,D=g.getImageData(0,0,w,H).data,r=new Array(__P.length)
   for(let k=0;k<__P.length;k++){v.copy(__P[k].p).project(camera);const x=(v.x*.5+.5)*w-.5,y=(.5-v.y*.5)*H-.5,X=Math.round(x),Y=Math.round(y);let s=0,n=0
    if(X>4&&Y>4&&X<w-5&&Y<H-5&&v.z<1)for(let b=-4;b<5;b++)for(let a=-4;a<5;a++){const q=4*((Y+b)*w+X+a),e=Math.exp(-((X+a-x)**2+(Y+b-y)**2)/2.88);s+=e*(.2126*D[q]+.7152*D[q+1]+.0722*D[q+2]);n+=e}
    r[k]=n?+(s/n).toFixed(2):null}
   // Una rama, un poste o alguien que cruza por delante no es parpadeo.
   const o3=new T.Vector3(),mira=new T.Vector3(0,0,-1).transformDirection(camera.matrixWorld);camera.getWorldPosition(o3)
   const Z=profundidad(__P.map(q=>{v.copy(q.p).project(camera);return [Math.min(.999,Math.max(0,v.x*.5+.5)),Math.min(.999,Math.max(0,v.y*.5+.5))]}))
   __P.forEach((q,k)=>{const z=v.copy(q.p).sub(o3).dot(mira);if(Math.abs(Z[k]-z)>.35+.02*z)r[k]=null})
   let img=null;if(ver){const m=document.createElement('canvas');m.width=1512;m.height=Math.round(1512*H/w);m.getContext('2d').drawImage(c,0,0,m.width,m.height);img=m.toDataURL('image/jpeg',.88)}
   return {r,img}}
 })`)
 // Elegir puntos que se ven al empezar y al terminar el tramo medido.
 const ir=k=>ev(`(async()=>{__s=${(previos+k)*vel/60}-${12*vel/60};__i=${previos+k-12};await __correr(12)})()`)
 await ir(0);const antes=await ev('__puntos()');await ir(cuadros);const quedan=await ev('__siguen()')
 if(antes===undefined){console.log(t.nombre,'falló:',[...new Set(errores)].slice(0,4).join('\n'));process.exit(1)}
 console.log(t.nombre,'puntos',antes,'visibles todo el tramo',quedan)
 const clases=JSON.parse(await ev('JSON.stringify(__P.map(q=>[q.m,q.espejo,q.d]))'))
 for(const w of variantes){
  if(w.js)await ev(`(()=>{${w.js}})()`)
  await ev(`(async()=>{__s=0;__i=0;await __correr(${previos})})()`)
  const S=[]
  for(let i=0;i<cuadros;i++){
   const r=await ev(`(()=>{__s+=${vel/60};__i++;__paso();return __medir(${!!t.ver&&i%t.ver===0})})()`);if(!r)break
   if(r.img)await writeFile(join(carpeta,`${t.nombre}_${w.nombre}_${String(i).padStart(3,'0')}.jpg`),Buffer.from(r.img.split(',')[1],'base64'))
   S.push(r.r)
  }
  if(w.quitar)await ev(`(()=>{${w.quitar}})()`)
  const G={}
  clases.forEach(([m,e,d],k)=>{let vai=0,sal=0,n=0,peor=0
   for(let i=2;i<S.length;i++){const a=S[i-2][k],b=S[i-1][k],c=S[i][k];if(a===null||b===null||c===null)continue
    const u=b-a,v=c-b;n++;if(u*v<0)vai+=Math.min(Math.abs(u),Math.abs(v));if(Math.abs(v)>12&&Math.abs(v)>.2*Math.max(b,c))sal++;peor=Math.max(peor,Math.abs(v))}
   const D=d<40?'0-40':d<115?'40-115':d<250?'115-250':d<600?'250-600':d<1500?'600-1500':'1500+'
   for(const q of ['TODO',D,...(d<250?[e?'vidrio':'opaco',m+' '+D]:[])]){const g=G[q]??={n:0,vai:0,sal:0,puntos:0,feos:0};g.n+=n;g.vai+=vai;g.sal+=sal;g.puntos++;if(peor>25)g.feos++}})
  const fila={tramo:t.nombre,variante:w.nombre};for(const [q,g] of Object.entries(G))if(g.puntos>=8)fila[q]={puntos:g.puntos,vaiven:+(g.vai/g.n).toFixed(2),saltos:+(60*g.sal/g.n).toFixed(2),feos:Math.round(100*g.feos/g.puntos)}
  resumen.push(fila);await writeFile(join(carpeta,`${t.nombre}_${w.nombre}.json`),JSON.stringify({clases,S}))
  console.log(' ',w.nombre.padEnd(16),['TODO','vidrio','opaco','0-40','40-115','115-250','250-600','600-1500','1500+'].filter(q=>fila[q]).map(q=>`${q}(${fila[q].puntos}) ${fila[q].vaiven}/${fila[q].saltos}/${fila[q].feos}%`).join('  '))
 }
}
await writeFile(join(carpeta,'resumen.json'),JSON.stringify(resumen,null,1))
console.log('errores:',errores.length?[...new Set(errores)].slice(0,5).join('\n'):'ninguno');ws.close();servidor.close();process.exit(0)
