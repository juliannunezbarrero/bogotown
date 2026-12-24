// Secuencias de enemigos, policías y otro jugador en el juego real, con reloj
// manual (60 cuadros por segundo exactos) y una cámara propia por toma.
// Uso: node source/personas/secuencia_enemigos.mjs <carpeta> <sufijo> [partes]
//  partes: enemigos,caida,policia,jugador (por defecto todas)
// Guarda <carpeta>/<toma>-<sufijo>-NN.png y una tira <toma>-<sufijo>.png.
// Imprime por enemigo la persona, las medidas y, al caer, la penetración en el
// piso y en el carro más cercano.
// Variables: ESPERA (ms tras cargar), WIN (ancho,alto).
import {spawn,execFileSync} from 'node:child_process'
import {rmSync,writeFileSync,mkdtempSync,mkdirSync,readFileSync,readdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
const [carpeta,sufijo='antes',partesArg='enemigos,caida,policia,jugador']=process.argv.slice(2)
const partes=new Set(partesArg.split(','))
mkdirSync(carpeta,{recursive:true})
const [ancho,alto]=(process.env.WIN||'960,640').split(',').map(Number)
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const url='http://127.0.0.1:8771/dist/?calidad=maxima&camara=3&calle=-8.9,-150,0,.1'

// Antes de cargar: gancho de three.js, reloj manual y un WebSocket falso para
// simular a otro jugador de la sala.
const previo=`
window.__THREE_DEVTOOLS__=new EventTarget();window.__obs=[]
__THREE_DEVTOOLS__.addEventListener('observe',e=>__obs.push(e.detail))
;(()=>{const pn=performance.now.bind(performance),raf=requestAnimationFrame.bind(window)
 let manual=false,virt=0,cola=[]
 performance.now=()=>manual?virt:pn()
 window.requestAnimationFrame=cb=>{if(manual){cola.push(cb);return cola.length}return raf(cb)}
 window.__manual=()=>{virt=pn()+1000;manual=true}
 window.__avanzar=n=>{for(let i=0;i<n;i++){virt+=1000/60;const c=cola;cola=[];for(const f of c)f(virt)}}
})()
const WS=window.WebSocket
window.WebSocket=function(u){
 if(!String(u).includes('/sala/'))return new WS(u)
 const w={readyState:1,send(){},close(){}}
 window.__wsFalso=w
 setTimeout(()=>w.onmessage?.({data:JSON.stringify({t:'hola',id:'yo',jugadores:[]})}),30)
 return w
}`

// Herramientas en la página. Cámara: __vista=()=>({pos,mira,fov}) en mundo.
const preparar=`(async()=>{
 const r=__obs.find(o=>o.isWebGLRenderer),escena=__obs.find(o=>o.isScene&&o.getObjectByName('Protagonista'))
 const camara=escena.getObjectByName('Equipo en primera persona').parent
 const [T,{actor,blocked},{altura},{enemigos},{policia},{cars},{sueloDePie},{patrullas}]=await Promise.all(['./three.module.min.js','./control.js','./relieve.js','./enemigos.js','./policia.js','./cars.js','./personajes.js','./espacio.js'].map(m=>import(m)))
 const render=r.render.bind(r),pos=new T.Vector3(),giro=new T.Quaternion()
 window.__vista=null
 r.render=(s,c)=>{
  if(c!==camara||!__vista)return render(s,c)
  const v=__vista()
  pos.copy(c.position);giro.copy(c.quaternion);const fov=c.fov,near=c.near
  c.position.set(...v.pos);c.fov=v.fov||40;c.near=v.near||.1;c.updateProjectionMatrix();c.lookAt(...v.mira);c.updateMatrixWorld(true)
  render(s,c)
  c.position.copy(pos);c.quaternion.copy(giro);c.fov=fov;c.near=near;c.updateProjectionMatrix();c.updateMatrixWorld(true)
 }
 const salud={muerto:false,dañar(){}}
 const E=enemigos({T,scene:escena,p:actor,altura,salud,alDisparar(){}})
 // Bucle propio: el juego no conoce esta instancia de enemigos ni de policía.
 let ley=null
 ;(function f(){E.actualizar(1/60);ley?.actualizar(1/60,false);requestAnimationFrame(f)})()
 const hud=document.createElement('div');document.body.appendChild(hud)
 // Punto libre cerca de (x,z), a pie.
 const libre=(x,z)=>{for(let d=0;d<6;d+=.4)for(let k=0;k<12;k++){const X=x+d*Math.sin(k*Math.PI/6),Z=z+d*Math.cos(k*Math.PI/6);if(!blocked(X,Z,.35,null,true))return [X,Z]}return [x,z]}
 // Cámara al costado de un objeto (ángulo b respecto a su frente), a d m y h de alto.
 const costado=(o,b=Math.PI/2,d=4,h=1,fov=40,dy=.9)=>()=>{const p=o.getWorldPosition(new T.Vector3()),a=Math.PI-(o.userData.a??o.rotation.y)
  return {pos:[p.x+Math.sin(o.rotation.y+b)*d,p.y+h,p.z+Math.cos(o.rotation.y+b)*d],mira:[p.x,p.y+dy,p.z],fov}}
 const fija=(x,y,z,mx,my,mz,fov=40)=>()=>({pos:[x,y,z],mira:[mx,my,mz],fov})
 // Penetración: vértices (con piel, en CPU) bajo el piso o dentro de un carro.
 function penetra(e){
  const v=new T.Vector3(),cajas=[]
  for(const c of cars){if(!c.obj?.visible)continue;if(Math.hypot(c.x-e.x,c.z-e.z)<6){c.obj.updateMatrixWorld(true);const b=new T.Box3();c.obj.traverse(m=>{if(m.isMesh&&m.name==='chapa')b.expandByObject(m)});if(!b.isEmpty())cajas.push(b.expandByScalar(-.05))}}
  let bajo=0,dentro=0,n=0,min=Infinity
  e.av.raiz.updateMatrixWorld(true)
  e.av.raiz.traverse(o=>{if(!o.isSkinnedMesh)return
   const p=o.geometry.attributes.position
   for(let i=0;i<p.count;i+=2){o.getVertexPosition(i,v);v.applyMatrix4(o.matrixWorld);n++
    const piso=sueloDePie(altura,v.x,v.z);min=Math.min(min,v.y-piso)
    if(v.y<piso-.03)bajo++
    if(cajas.some(b=>b.containsPoint(v)))dentro++}})
  return {bajo,dentro,n,minSobrePiso:+min.toFixed(3),carros:cajas.length}
 }
 const info=e=>({nombre:e.nombre,persona:e.persona??null,medidas:Object.fromEntries(Object.entries(e.av.medidas||{}).filter(([k,v])=>typeof v==='number').map(([k,v])=>[k,+v.toFixed(3)])),suelo:+(e.suelo-altura(e.x,e.z)).toFixed(3)})
 window.__h={T,escena,actor,altura,blocked,E,cars,sueloDePie,patrullas,libre,costado,fija,penetra,info,salud,hud,
  nuevaLey(armado){ley=policia({T,scene:escena,p:actor,altura,say:t=>console.log('dice',t),hud,salud,enemigos:E,
   ruidos:{sirena:()=>({mover(){},parar(){}})},armado:()=>armado});window.__h.ley=ley;return ley}}
 return 'listo'
})()`

// Cada parte: lista de pasos {js} (evaluado en la página, se imprime), {run:n}
// cuadros de 1/60 s, {espera:ms} en tiempo real, {shot:[nombre,n,cada]}.
const P={}
P.enemigos=[
 {js:`const {actor,E,libre}=__h;actor.x=-8.9;actor.z=-152;actor.a=Math.PI;actor.pitch=0
  const pos=[[-8.9,-164.5,'Cobrador','glock17'],[-5.2,-163.5,'Cobrador','model10'],[-12.2,-165.5,'Escolta','mp5']]
  window.__g=pos.map(([x,z,nombre,arma])=>{const [X,Z]=libre(x,z);const e=E.crear({nombre,x:X,z:Z,arma,vida:999});E.activar(e,true);return e})
  return __g.length`},
 {run:240},
 {js:`return JSON.stringify(__g.map(__h.info))`},
 {js:`const e=__g[0];__vista=__h.costado(e.av.raiz,Math.PI*.3,3.4,.6,38,1);return 1`},
 {shot:['apuntar-a',12,10]},
 {js:`const e=__g[1];__vista=__h.costado(e.av.raiz,-Math.PI*.35,3.4,.6,38,1);return 1`},
 {shot:['apuntar-b',12,10]},
 {js:`const e=__g[2];__vista=__h.costado(e.av.raiz,Math.PI*.25,3.4,.6,38,1);return 1`},
 {shot:['apuntar-c',12,10]},
 {js:`const [a,b,c]=__g;const x=(a.x+b.x+c.x)/3,z=(a.z+b.z+c.z)/3;__vista=__h.fija(x-7,2.6+__h.altura(x,z),z+4,x,1+__h.altura(x,z),z,45);return 1`},
 {shot:['grupo',6,20]},
 // Giro en el sitio: el jugador rodea al enemigo a 8 m en 1,6 s. Se mide
 // cuánto resbala cada pie mientras está apoyado (a menos de 2 cm de su
 // altura de reposo sobre el piso).
 {js:`const e=__g[0];window.__giro={e,r:8,b:Math.atan2(__h.actor.x-e.x,__h.actor.z-e.z)};const s=__h.sueloDePie(__h.altura,e.x,e.z);__vista=__h.fija(e.x+3.2,s+1.1,e.z+3.2,e.x,s+.85,e.z,42)
  window.__orbita=n=>{const {e,r}=__giro;__giro.b+=n;__h.actor.x=e.x+r*Math.sin(__giro.b);__h.actor.z=e.z+r*Math.cos(__giro.b)}
  const V=__h.T.Vector3,pies=['Foot_L','Foot_R'].map(n=>e.av.raiz.getObjectByName(n)),prev=[null,null]
  window.__resbalo=[0,0];window.__pasos=[0,0]
  window.__medirPies=()=>{const s=__h.sueloDePie(__h.altura,e.x,e.z);pies.forEach((f,i)=>{const p=f.getWorldPosition(new V()),apoyado=p.y-s<(e.av.medidas.tobillo||.09)+.02
   if(apoyado&&prev[i])__resbalo[i]+=Math.hypot(p.x-prev[i].x,p.z-prev[i].z);if(!apoyado&&prev[i])__pasos[i]++;prev[i]=apoyado?p:null})}
  return 1`},
 ...Array.from({length:24},()=>[{js:`for(let i=0;i<4;i++){__orbita(.027);__avanzar(1);__medirPies()}return ''`},{shot:['giro',1,0]}]).flat(),
 {js:`for(let i=0;i<60;i++){__avanzar(1);__medirPies()}return JSON.stringify({resbalo_m:__resbalo.map(v=>+v.toFixed(3)),cuadrosEnElAire:__pasos,giro_rad:+(24*4*.027).toFixed(2)})`},
 // Persecución: un enemigo a 45 m camina, corre y frena cerca del jugador.
 {js:`return (async()=>{const {actor,E,libre}=__h;for(const e of __g)E.activar(e,false)
  // A lo largo de la calle, 42 m detrás, para verlo correr, bajar a trote y frenar.
  const {calleCercana}=await import('./espacio.js'),[,,a]=calleCercana(-4.7,-163.5);actor.x=-4.7;actor.z=-163.5
  const [X,Z]=libre(-4.7+Math.sin(a)*42,-163.5-Math.cos(a)*42);const e=E.crear({nombre:'Escolta',x:X,z:Z,arma:'uzi',vida:999});e.persigue=true;e.dispara=()=>false;E.activar(e,true);window.__c=e
  return JSON.stringify([X,Z,a])})()`},
 {run:2},
 {js:`__vista=__h.costado(__c.av.raiz,Math.PI/2,6,.8,40,.9);window.__vel=[];return 1`},
 ...Array.from({length:36},()=>[{js:`__vel.push([+(__c.vel||0).toFixed(2),+Math.hypot(__c.x-__h.actor.x,__c.z-__h.actor.z).toFixed(1)]);return ''`},{shot:['persigue',1,10]}]).flat(),
 {js:`return JSON.stringify({vel:__vel,d:+Math.hypot(__c.x-__h.actor.x,__c.z-__h.actor.z).toFixed(2)})`},
 {js:`__h.E.quitar(__c);for(const e of __g)__h.E.quitar(e);__vista=null;return __h.E.lista.length`},
]
P.caida=[
 // Un enemigo en el andén y otro de espaldas a un carro estacionado.
 {js:`const {actor,E,libre,cars}=__h;actor.x=-8.9;actor.z=-152;actor.a=Math.PI
  const [X,Z]=libre(-8.9,-164.5);const a=E.crear({nombre:'Cobrador',x:X,z:Z,arma:'glock17',vida:50});E.activar(a,true)
  let c=null,d=Infinity;for(const q of cars){if(!q.obj?.visible||q.v>.1)continue;const k=Math.hypot(q.x+5,q.z+165);if(k<d){d=k;c=q}}
  const u=Math.cos(c.a),w=Math.sin(c.a),lado=Math.sign((-8.9-c.x)*u+(-152-c.z)*w)||1
  const b=E.crear({nombre:'Escolta',x:c.x+u*lado*1.45,z:c.z+w*lado*1.45,arma:'mp5',vida:50});E.activar(b,true)
  window.__g=[a,b];window.__carro=c
  return JSON.stringify({carro:[c.x.toFixed(1),c.z.toFixed(1),c.a.toFixed(2)],b:[b.x.toFixed(1),b.z.toFixed(1)]})`},
 {run:200},
 // El jugador se pone del lado opuesto al carro, de frente al enemigo b.
 {js:`const [a,b]=__g,c=__carro,{actor}=__h;const ux=b.x-c.x,uz=b.z-c.z,l=Math.hypot(ux,uz);actor.x=b.x+ux/l*9;actor.z=b.z+uz/l*9;return 1`},
 {run:90},
 {js:`const [a,b]=__g;__vista=__h.costado(a.av.raiz,Math.PI/2,4.2,.7,40,.6);for(const e of __g)__h.E.tocar(e.x-5,__h.sueloDePie(__h.altura,e.x,e.z)+1.2,e.z,e.x+5,__h.sueloDePie(__h.altura,e.x,e.z)+1.2,e.z)?.golpe(999);return JSON.stringify(__g.map(e=>e.vida))`},
 {shot:['caida-a',24,4]},
 {run:60},
 {js:`return JSON.stringify(__h.penetra(__g[0]))`},
 // Repetir con b, que cae hacia el carro.
 {js:`const [a,b]=__g;for(const e of __g)__h.E.activar(e,true);for(const e of __g){e.vida=50}return 1`},
 {run:120},
 {js:`const [a,b]=__g;__vista=__h.costado(b.av.raiz,Math.PI/2,4.6,.9,42,.6);__h.E.tocar(b.x-5,b.suelo+1.2,b.z,b.x+5,b.suelo+1.2,b.z)?.golpe(999);return b.vida`},
 {shot:['caida-carro',24,4]},
 {run:60},
 {js:`return JSON.stringify(__h.penetra(__g[1]))`},
 {js:`for(const e of __g)__h.E.quitar(e);__vista=null;return 1`},
]
P.policia=[
 {js:`const {actor}=__h;actor.x=-4.7;actor.z=-163.5;actor.a=Math.PI;const ley=__h.nuevaLey(false);ley.crimen('robo');return ley.estrellas`},
 // Esperar a que aparezca la patrulla y filmarla desde arriba.
 ...Array.from({length:60},()=>({js:`if(__h.patrullas.length)return 'patrulla';__avanzar(10);return ''`})),
 {js:`return (async()=>{const q=__h.patrullas[0];if(!q)return 'sin patrulla';window.__q=q
  const {calleCercana,cabeAuto}=await import('./espacio.js'),{actor}=__h,f=q.fin
  // Por qué pudo o no llegar andando: muestras del camino en los dos sentidos.
  const camino=[q.a,q.a+Math.PI].map(a=>[4,8,12,16,20,24,28].map(s=>{const x=f.x-Math.sin(a)*s,z=f.z+Math.cos(a)*s;return [+calleCercana(x,z)[0].toFixed(2),cabeAuto(x,z,a,null,0),+Math.hypot(x-actor.x,z-actor.z).toFixed(1)]}))
  // Cámara fija: a un costado del punto de parada, viendo el tramo de llegada.
  const fx=Math.sin(q.a),fz=-Math.cos(q.a),rx=Math.cos(q.a),rz=Math.sin(q.a),y=__h.altura(f.x,f.z)
  __vista=__h.fija(f.x+rx*9-fx*2,y+3.5,f.z+rz*9-fz*2,f.x-fx*7,y+.6,f.z-fz*7,55)
  return JSON.stringify({llegada:q.llegada,llega:q.llega,x:+q.x.toFixed(1),z:+q.z.toFixed(1),fin:[+f.x.toFixed(1),+f.z.toFixed(1)],d:+Math.hypot(actor.x-f.x,actor.z-f.z).toFixed(1),camino,agentes:q.agentes.map(__h.info)})})()`},
 {shot:['patrulla-llega',24,12]},
 {js:`const e=__q.agentes[0];__vista=__h.costado(e.av.raiz,Math.PI/2,5,.9,42,.9);return 1`},
 {shot:['policia-persigue',16,8]},
 // Cámara alta detrás del jugador, mirando hacia donde vienen los policías.
 {js:`const e=__q.agentes[0],{actor}=__h,s=__h.sueloDePie(__h.altura,actor.x,actor.z),dx=e.x-actor.x,dz=e.z-actor.z,l=Math.hypot(dx,dz)||1
  const pos=[actor.x-dx/l*3,s+6.5,actor.z-dz/l*3];__vista=()=>({pos,mira:[actor.x+dx/l*5,s,actor.z+dz/l*5],fov:60});return 1`},
 {shot:['policia-llega',24,16]},
 // Tres estrellas: más patrullas y disparan.
 {js:`__h.ley.crimen('policia');__h.ley.crimen('policia');return __h.ley.estrellas`},
 ...Array.from({length:60},()=>({js:`if(__h.patrullas.length>1&&__h.patrullas.at(-1).bajaron)return 'dos patrullas';__avanzar(10);return ''`})),
 {run:30},
 {js:`const q=__h.patrullas.at(-1);window.__q2=q;const e=q.agentes[1];__vista=__h.costado(e.av.raiz,Math.PI/2,5,.9,42,.9);return JSON.stringify(__h.patrullas.map(q=>q.agentes.map(e=>e.persona??'')))`},
 {shot:['policias-3estrellas',20,8]},
 {js:`const {actor}=__h,s=__h.sueloDePie(__h.altura,actor.x,actor.z);__vista=()=>({pos:[actor.x+6,s+3.2,actor.z+6],mira:[actor.x,s+.9,actor.z],fov:60});return 1`},
 {shot:['policias-rodean',8,20]},
 {js:`__h.ley.limpiar();__vista=null;return __h.patrullas.length`},
]
P.jugador=[
 {js:`document.querySelector('#enLinea .entrar')?.click();return !!__wsFalso`},
 {run:30},
 {js:`const {actor}=__h;actor.x=-8.9;actor.z=-152;actor.a=Math.PI
  window.__ana={x:-8.9,z:-160,a:0,v:0}
  const msg=m=>__wsFalso.onmessage({data:JSON.stringify(m)})
  window.__msg=msg
  msg({t:'entrar',de:'ana-7',nombre:'Ana'});msg({t:'entrar',de:'beto-3',nombre:'Beto'})
  window.__pos=(id,o)=>msg({t:'pos',de:id,x:o.x,z:o.z,n:0,a:o.a,v:o.v,s:0,b:0,m:o.m||0,ap:o.ap?1:0,pi:0,sa:0})
  __pos('ana-7',__ana);__pos('beto-3',{x:-6,z:-158,a:.5,v:0,m:2,ap:1})
  return 1`},
 // Los modelos cargan en tiempo real, no con el reloj manual.
 {espera:8000},
 {run:240},
 {js:`const e=__h.escena.getObjectsByProperty('name','Protagonista').filter(r=>r.visible&&Math.hypot(r.position.x-__ana.x,r.position.z-__ana.z)<1.5)[0];window.__anaRaiz=e;__vista=__h.costado(e,Math.PI/2,4,.7,40,.9);return !!e`},
 // Ana camina y luego corre hacia -z
 ...Array.from({length:24},(_,i)=>[{js:`__ana.v=${i<12?1.5:4.5};__ana.a=0;__ana.z-=__ana.v*8/60;__pos('ana-7',__ana);return ''`},{run:8},{shot:['jugador-ana',1,0]}]).flat(),
 {js:`const e=__h.escena.getObjectsByProperty('name','Protagonista').filter(r=>r.visible&&Math.hypot(r.position.x+6,r.position.z+158)<1.5)[0];console.log('dice personas',JSON.stringify([...document.querySelectorAll('#enLinea li')].map(l=>l.textContent)));__vista=__h.costado(e,Math.PI*.3,3.5,.6,40,1);__msg({t:'tiro',de:'beto-3',x:-6,y:1.5,z:-158,tx:-8.9,ty:1.2,tz:-152});return !!e`},
 {shot:['jugador-beto',6,8]},
 {js:`__msg({t:'cae',de:'beto-3'});return 1`},
 {shot:['jugador-cae',16,5]},
]

const perfil=mkdtempSync(tmpdir()+'/secuencia-')
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port=0','--user-data-dir='+perfil,'--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+ancho+','+alto,'--no-first-run','about:blank'],{stdio:'ignore'})
try{
 let info,port
 for(let i=0;i<240&&!info?.find?.(t=>t.type==='page');i++){
  await sleep(500)
  try{port=+readFileSync(perfil+'/DevToolsActivePort','utf8').split('\n')[0];info=await (await fetch(`http://127.0.0.1:${port}/json`)).json()}catch{}
 }
 const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0;const wait=new Map(),errores=[]
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&wait.has(m.id)){wait.get(m.id)(m);wait.delete(m.id)}
  if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,400))
  if(m.method==='Runtime.consoleAPICalled'&&(m.params.type==='error'||m.params.type==='warning'))errores.push(m.params.args.map(a=>a.value||a.description).join(' ').slice(0,400))
  if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='log'&&String(m.params.args[0]?.value).startsWith('dice'))console.log(m.params.args.map(a=>a.value).join(' '))}
 const send=(method,params={})=>new Promise(r=>{const i=++id;wait.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
 const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)return 'EXCEPCION '+JSON.stringify(r.result.exceptionDetails).slice(0,700);return r.result?.result?.value}
 await send('Page.enable');await send('Runtime.enable')
 await send('Page.addScriptToEvaluateOnNewDocument',{source:previo})
 await send('Page.navigate',{url})
 for(let i=0;i<240;i++){await sleep(1000);if(await ev(`document.querySelector('#loading')?.hidden===true`))break}
 await sleep(+process.env.ESPERA||8000)
 await ev(`for(const e of document.body.children)if(e.id!=='game'&&e.tagName!=='CANVAS')e.style.visibility='hidden'`)
 console.log(await ev(preparar))
 await ev('__manual()')
 for(const parte of ['enemigos','caida','policia','jugador']){
  if(!partes.has(parte))continue
  console.log('== '+parte)
  for(const paso of P[parte]){
   if(paso.espera)await sleep(paso.espera)
   else if(paso.run)await ev(`__avanzar(${paso.run})`)
   else if(paso.js){const r=await ev(`(()=>{${paso.js}})()`);if(r!=='')console.log(r)}
   else if(paso.shot){
    const [nombre,n,cada]=paso.shot
    const previos=readdirSync(carpeta).filter(f=>f.startsWith(nombre+'-'+sufijo+'-')).length
    for(let i=0;i<n;i++){
     if(cada)await ev(`__avanzar(${cada})`)
     await sleep(50)
     const r=await send('Page.captureScreenshot',{format:'png'})
     writeFileSync(`${carpeta}/${nombre}-${sufijo}-${String(previos+i).padStart(2,'0')}.png`,Buffer.from(r.result.data,'base64'))
    }
   }
  }
 }
 // Tiras de 6 por fila de cada toma.
 const tomas=new Set(readdirSync(carpeta).filter(f=>f.includes('-'+sufijo+'-')).map(f=>f.slice(0,f.lastIndexOf('-'))))
 for(const t of tomas){
  const n=readdirSync(carpeta).filter(f=>f.startsWith(t+'-')).length
  try{execFileSync('ffmpeg',['-y','-loglevel','error','-pattern_type','glob','-i',`${carpeta}/${t}-*.png`,'-vf',`scale=${ancho/2}:-1,tile=6x${Math.ceil(n/6)}`,`${carpeta}/${t}.png`])}catch(e){console.log('ffmpeg',e.message)}
 }
 console.log('errores:',JSON.stringify([...new Set(errores)].slice(0,10)))
 ws.close()
}finally{chrome.kill();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}}
