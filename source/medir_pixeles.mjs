// Descompone el costo de GPU del cuadro por pasada y por efecto en una pose
// fija de una vía, con la GPU real (Metal) y sin tope de pantalla.
//
//   node source/medir_pixeles.mjs --en 300 --win 1728,1117 --escala 2
//   node source/medir_pixeles.mjs --via 'Avenida Calle 92' --eje x --en 200
//   node source/medir_pixeles.mjs --en 300 --ablaciones cubo,espejos --dpr 2,1
//
// No cambia el juego: sirve dist con parches en memoria que exponen ganchos
// de ensayo (forzar el mapa del sol, variantes de la película) y envuelve
// renderer.render para anular pasadas o esconder grupos en la vista principal.
// La pose oscila ±10 cm por cuadro sobre el rumbo: el cubo, la película y los
// espejos trabajan como en marcha (en reposo el cubo se reutiliza).
// Cada ablación alterna bloques con la base para cancelar la deriva y la
// carga de la máquina; el resultado es la mediana del intervalo entre cuadros.
// --pre <archivo>: código que se evalúa en la página antes de medir (ensayos).
// --dist <carpeta>: otra copia de dist.
import {spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {readFile,readdir,writeFile} from 'node:fs/promises'
import {mkdtempSync,rmSync,mkdirSync,writeFileSync,readFileSync,statSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {extname,join,resolve} from 'node:path'
import {gunzipSync} from 'node:zlib'

const arg=Object.fromEntries(process.argv.slice(2).join(' ').split(/\s*--/).filter(Boolean).map(s=>{
 const i=s.indexOf(' ');return i<0?[s,'1']:[s.slice(0,i),s.slice(i+1).trim().replace(/^'|'$/g,'')]
}))
const num=(k,d)=>arg[k]===undefined?d:Number(arg[k])
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const med=v=>{const s=v.slice().sort((a,b)=>a-b);return s.length?s[s.length>>1]:NaN}
const pct=(v,q)=>{const s=v.slice().sort((a,b)=>a-b);return s.length?s[Math.min(s.length-1,Math.floor(q*s.length))]:NaN}
const r2=x=>Math.round(x*100)/100

const dist=resolve(arg.dist||'dist'),eje=arg.eje==='x'?0:1
const via=new RegExp('^('+(arg.via||'Avenida Carrera 7|Carrera 7')+')$')
const desde=num('desde',-800),en=num('en',300),hacia=num('hacia',1)
const ciclos=num('ciclos',3),bloque=num('bloque',80),calentar=num('calentar',20)
const asentar=num('asentar',12000)
const dprs=(arg.dpr||'nativa').split(',')
const todas='cubo,espejos,siluetas,rayosVidrio,vidrio,ssao,pelicula,presentar,principal,sinGrandes,sinChicos,plano,fragmentos,arboles,briznas,cielo,suelos,autos,giOff,solCadaCuadro,solForzado'
const ablaciones=(arg.ablaciones||todas).split(',').filter(Boolean)

// Eje de la vía como en medir_tirones: mediana de la otra coordenada cada 40 m.
async function trazar(){
 const cubos=new Map(),celdas=[]
 for(const carpeta of ['ciudad','ciudad/norte'])for(const f of await readdir(join(dist,carpeta)))if(/^-?\d+_-?\d+\.bin$/.test(f))celdas.push(join(dist,carpeta,f))
 for(const f of celdas){
  const [vias]=JSON.parse(gunzipSync(await readFile(f)))
  for(const v of vias){
   if(!via.test(v[2]))continue
   for(const q of v[3]){
    const u=q[eje]/10,w=q[1-eje]/10,k=Math.round(u/40)
    if(!cubos.has(k))cubos.set(k,[])
    cubos.get(k).push(w)
   }
  }
 }
 const ruta=[]
 for(const k of [...cubos.keys()].sort((a,b)=>hacia*(a-b))){
  const w=cubos.get(k).sort((a,b)=>a-b),m=w[w.length>>1]
  ruta.push(eje?[m,k*40]:[k*40,m])
 }
 for(let r=0;r<2;r++)for(let i=1;i<ruta.length-1;i++){
  const c=1-eje
  ruta[i][c]=(ruta[i-1][c]+2*ruta[i][c]+ruta[i+1][c])/4
 }
 return ruta
}
// Pose a la cota `en` sobre el eje (la misma coordenada que --desde en el medidor).
function pose(ruta){
 let i=ruta.findIndex(q=>hacia*(q[eje]-en)>=0)
 if(i<1)i=1
 const a=ruta[i-1],b=ruta[Math.min(ruta.length-1,i+1)]
 const u=(en-a[eje])/((ruta[i][eje]-a[eje])||1)
 const x=a[0]+(ruta[i][0]-a[0])*u,z=a[1]+(ruta[i][1]-a[1])*u
 return [x,z,Math.atan2(b[0]-a[0],-(b[1]-a[1]))]
}

// Ganchos de ensayo: sólo existen en lo que sirve este banco.
const parches={
 // __congelar: sólo dibujar, sin simular ni avanzar el reloj de la escena
 // (tráfico, viento y nubes quietos) para comparar capturas píxel a píxel.
 '/juego.js':[['function tick(now){','function tick(now){\n if(globalThis.__congelar){if(!(globalThis.__dibujar<=0)){globalThis.__dibujar--;if(globalThis.__ahoraCubo!==undefined)globalThis.__ahoraCubo+=8.3;draw()}requestAnimationFrame(tick);return}\n if(cargaInicial.hidden)globalThis.__mover?.(p,now)']],
 '/render.js':[['if(!alto&&last.distanceToSquared(focoSol)>64){','if(!alto&&(globalThis.__forzarSol||last.distanceToSquared(focoSol)>64)){'],
  ['const ahora=performance.now()\n seguirMontana','const ahora=globalThis.__ahora??performance.now()\n seguirMontana']],
 // El reloj del cubo avanza 8,3 ms por cuadro dibujado en las pruebas en marcha.
 '/reflejos.js':[['refrescar(camera.position,hour,ahora)','refrescar(camera.position,hour,globalThis.__ahoraCubo??ahora)']],
 '/film.js':[
  ['screen.add(quad)','screen.add(quad);globalThis.__film={target,quad,temporal,presentar,espacial,u,screen,eye}'],
  ['quad.material=rehace?reconstruir:temporal','quad.material=globalThis.__filmTemporal||(rehace?reconstruir:temporal)'],
  ['quad.material=presentar','quad.material=globalThis.__filmPresentar||presentar']]
}
const tipos={'.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.html':'text/html',
 '.css':'text/css','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml',
 '.wasm':'application/wasm','.mp3':'audio/mpeg','.ogg':'audio/ogg','.glb':'model/gltf-binary','.ico':'image/x-icon'}
async function servir(){
 const tocados=new Map()
 for(const [ruta,cambios] of Object.entries(parches)){
  let s=await readFile(join(dist,ruta),'utf8')
  for(const [a,b] of cambios){
   if(s.split(a).length!==2)throw new Error('No se reconoce '+a+' en '+ruta)
   s=s.replace(a,b)
  }
  tocados.set(ruta,Buffer.from(s))
 }
 const servidor=createServer(async(req,res)=>{
  try{
   let ruta=decodeURIComponent(new URL(req.url,'http://x').pathname)
   if(ruta.endsWith('/'))ruta+='index.html'
   const archivo=join(dist,ruta)
   if(!archivo.startsWith(dist))throw 0
   const datos=tocados.get(ruta)||await readFile(archivo)
   res.writeHead(200,{'Content-Type':tipos[extname(archivo)]||'application/octet-stream','Content-Length':datos.length})
   res.end(datos)
  }catch{res.writeHead(404);res.end()}
 })
 await new Promise(r=>servidor.listen(0,'127.0.0.1',r))
 return servidor
}

// Antes que cualquier código de la página: cronómetro de cuadros y pose.
function sonda(POSE,JITTER,SYNC){
 const M=window.__m={dt:[],hilo:[],total:[],activo:false,cuadros:0,listo:false}
 let gl=null;const px=new Uint8Array(4)
 const raf=window.requestAnimationFrame.bind(window)
 let previo=0,sello=-1
 window.requestAnimationFrame=cb=>raf(t=>{
  const a=performance.now()
  if(t!==sello){
   sello=t
   if(previo&&M.activo)M.dt.push(a-previo)
   previo=a;M.cuadros++
  }
  try{cb(t)}finally{
   const b=performance.now()
   if(SYNC&&M.listo){
    gl??=document.querySelector('#game')?.getContext('webgl2')
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)
   }
   if(M.activo){M.hilo.push(b-a);M.total.push(performance.now()-a)}
  }
 })
 let lado=1
 window.__mover=p=>{
  M.listo=true
  lado=-lado
  const d=window.__quieta?0:JITTER*lado
  p.x=POSE[0]+Math.sin(POSE[2])*d;p.z=POSE[1]-Math.cos(POSE[2])*d
  p.a=POSE[2];p.pitch=.06;p.v=0
 }
}

// Instalado tras la carga: interruptores por nombre.
const instalar=`(async()=>{
 const R=await import('./render.js'),{renderer,scene,camera,mats,T}=R
 const reflejosMod=await import('./reflejos.js'),cadencia=reflejosMod.cadenciaCubo
 // Cubo en marcha: N cuadros quietos en A hasta que el último pinte el
 // cubo, avanzar d metros y dibujar un solo cuadro (cubo fresco o reusado).
 window.__cuboEnMarcha=async(alterno,d)=>{
  const espera=n=>new Promise(r=>{globalThis.__dibujar=n;const f=()=>globalThis.__dibujar<=0?setTimeout(r,120):setTimeout(f,10);f()})
  window.__poseA??={p:camera.position.clone(),q:camera.quaternion.clone()}
  globalThis.__ahoraCubo??=performance.now()
  camera.position.copy(window.__poseA.p);camera.quaternion.copy(window.__poseA.q);camera.updateMatrixWorld()
  cadencia.alterno=alterno
  await espera(40)
  for(let i=0;i<4;i++){const c=reflejosMod.cubosPintados;await espera(1);if(reflejosMod.cubosPintados>c)break}
  const adelante=new T.Vector3(0,0,-1).applyQuaternion(camera.quaternion).setY(0).normalize()
  camera.position.addScaledVector(adelante,d);camera.updateMatrixWorld()
  await espera(1)
  cadencia.alterno=false
  return reflejosMod.cubosPintados
 }
 const X=window.__x={}
 const gl=renderer.getContext()
 const orig=renderer.render.bind(renderer)
 const nombres=/^(Fachada en vivo|Segundo frente|Tercer frente)$/
 const grupos={
  vidrio:m=>m?.userData?.espejo,
  arboles:m=>m===mats.oak||m===mats.ash||m===mats.follaje||m===mats.trunk,
  briznas:m=>m===mats.briznas,
  suelos:m=>[mats.road,mats.paving,mats.grass,mats.old,mats.pavers,mats.paint].includes(m)
 }
 let ocultos=[],cuenta=0
 function ocultar(){
  ocultos=[]
  scene.traverse(o=>{
   if(!o.visible)return
   const m=o.material
   let si=false
   if(X.cielo&&o===mats.nubes?.cielo)si=true
   if(X.autos&&(o.userData?.auto||o.userData?.peaton||o.userData?.ride))si=true
   for(const k in grupos)if(X[k]&&(Array.isArray(m)?m.some(grupos[k]):grupos[k](m)))si=true
   if(si)ocultos.push(o)
  })
 }
 const plano=new T.MeshLambertMaterial({color:0x8899aa})
 // Dentro de la vista principal: anular los dibujos de 6000 índices o más
 // (pocas llamadas, casi todos los triángulos) o los menores (muchas llamadas).
 let enPrincipal=false
 const P=WebGL2RenderingContext.prototype,est=window.__est={llamadas:0,indices:0,grandes:0,idxGrandes:0}
 const omitir=c=>{
  if(!enPrincipal)return false
  est.llamadas++;est.indices+=c;if(c>=6000){est.grandes++;est.idxGrandes+=c}
  return X.sinGrandes&&c>=6000||X.sinChicos&&c<6000
 }
 for(const k of ['drawElements','drawElementsInstanced']){const f=P[k];P[k]=function(m,c){if(omitir(c))return;return f.apply(this,arguments)}}
 renderer.render=function(s,c){
  const rt=renderer.getRenderTarget()
  if(s===scene&&c===camera){
   if(X.principal){renderer.clear();return}
   if(X.solCadaCuadro)renderer.shadowMap.needsUpdate=true
   const y=mats.sonda.trazado.value.y
   if(X.rayosVidrio)mats.sonda.trazado.value.y=0
   const esconder=X.vidrio||X.arboles||X.briznas||X.suelos||X.cielo||X.autos
   if(esconder){if(cuenta++%30===0)ocultar();for(const o of ocultos)o.visible=false}
   if(X.plano)scene.overrideMaterial=plano
   // Árboles fuera sólo del mapa del sol (siguen en la vista).
   const sinSombra=[]
   if(X.sombraSinArboles)scene.traverse(o=>{if(o.castShadow&&grupos.arboles(o.material)){o.castShadow=false;sinSombra.push(o)}})
   enPrincipal=true
   try{return orig(s,c)}finally{
    enPrincipal=false
    for(const o of sinSombra)o.castShadow=true
    mats.sonda.trazado.value.y=y
    if(esconder)for(const o of ocultos)o.visible=true
    if(X.plano)scene.overrideMaterial=null
   }
  }
  if(X.cubo&&rt?.isWebGLCubeRenderTarget&&rt.texture.name==='Entorno en vivo')return
  if(X.espejos&&rt&&nombres.test(rt.texture?.name))return
  if(X.siluetas&&rt?.texture?.name==='Siluetas en movimiento')return
  return orig(s,c)
 }
 // Variantes de la película. Mismos uniformes, otro cuerpo.
 const F=window.__film,base={vertexShader:F.temporal.vertexShader,depthWrite:false,depthTest:false}
 const sinSSAO=new T.ShaderMaterial({...base,uniforms:F.temporal.uniforms,defines:{AA_TEMPORAL:1},
  fragmentShader:F.temporal.fragmentShader.replace('if(p.z<58.)a=oclusionBruta(p,phase,curvatura);','')})
 const copia=new T.ShaderMaterial({...base,uniforms:{frameTex:F.u.frameTex},fragmentShader:'uniform sampler2D frameTex;void main(){gl_FragColor=texelFetch(frameTex,ivec2(gl_FragCoord.xy),0);}'})
 const mostrar=new T.ShaderMaterial({...base,uniforms:{imagen:F.presentar.uniforms.imagen},fragmentShader:'uniform sampler2D imagen;void main(){gl_FragColor=texelFetch(imagen,ivec2(gl_FragCoord.xy),0);}'})
 const luz=mats.iluminacion
 // Fragmentos planos: cada material visible termina en un color fijo. El
 // vértice, los varyings y los discard quedan; el sombreado desaparece.
 let fragPlano=false
 const tocados=new Set()
 function fragmentos(v){
  fragPlano=v
  scene.traverse(o=>{if(!o.isMesh&&!o.isPoints&&!o.isLine)return;for(const m of [].concat(o.material||[])){
   if(!tocados.has(m)){
    tocados.add(m)
    const ob=m.onBeforeCompile,ck=m.customProgramCacheKey
    m.onBeforeCompile=function(s,r){ob.call(this,s,r);if(fragPlano)s.fragmentShader=s.fragmentShader.replace(/\\}\\s*$/,'\\n gl_FragColor=vec4(.5,.5,.5,1.);\\n}')}
    m.customProgramCacheKey=function(){return ck.call(this)+(fragPlano?'|fragPlano':'')}
   }
   m.needsUpdate=true
  }})
 }
 // Variantes del trazado del vidrio: reemplazos en el código de los
 // materiales que llaman a primerImpacto (vidrio, fachadas, metal, locales).
 const trazos={
  pasos128:[['paso<256;','paso<128;']],
  pasos64:[['paso<256;','paso<64;']],
  limite120:[['primerImpacto(p,r,n,225.,','primerImpacto(p,r,n,120.,']],
  rt80:[['smoothstep(115.,165.,d)','smoothstep(55.,80.,d)']],
  // Sin descarte en los suelos: mide cuánto pierde la eliminación de caras
  // ocultas de la GPU (Apple) por el discard del borde de 525 m y del cerro.
  sueloSinDescarte:[['if(distSuelo>525.)discard;',''],['if(e>.1&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<e)discard;','']],
  // Verde: el fragmento leyó la pasada reducida. Rojo: tuvo que trazar.
  mapaRT:[
   ['vec3 reflejarCalle(','int estadoRT=0;\\nvec3 reflejarCalle('],
   ['if(modoRT>1.5){if(leerRT(t,luzRT))conLuz=t>0.;else t=-1.;}','if(modoRT>1.5){if(leerRT(t,luzRT)){conLuz=t>0.;estadoRT=1;}else{t=-1.;estadoRT=3;}}'],
   ['t=primerImpacto(p,r,n,225.,albedo,N,clase);','t=primerImpacto(p,r,n,225.,albedo,N,clase);if(modoRT>1.5)estadoRT=2;'],
   [/\\}\\s*$/,'\\n if(modoRT>1.5&&estadoRT>0)gl_FragColor=vec4(estadoRT==2?1.:0.,estadoRT==1?1.:0.,estadoRT==3?1.:0.,1.);\\n}']],
  lecturaFalsa:[['if(modoRT>1.5){if(leerRT(t,luzRT))conLuz=t>0.;else t=-1.;}','if(modoRT>1.5){t=20.;luzRT=vec3(.2);conLuz=true;}']],
  pasosLejos:[['for(int paso=0;paso<256;paso++){','int topeRT=int(mix(256.,64.,smoothstep(30.,100.,length(p-cameraPosition))));for(int paso=0;paso<256;paso++){if(paso>=topeRT)break;']],
  mapaPasos:[
   ['float primerImpacto(','int pasosRT=-1;bool cortoRT=false;\\nfloat primerImpacto('],
   ['for(int paso=0;paso<256;paso++){','for(int paso=0;paso<256;paso++){pasosRT=paso;'],
   [' if(k<fin)return -1.;',' if(k<fin){cortoRT=true;return -1.;}'],
   [/\\}\\s*$/,'\\n if(pasosRT>=0)gl_FragColor=vec4(cortoRT?1.:0.,float(pasosRT)/256.,pasosRT<0?1.:0.,1.);\\n}']]
 }
 const trazoActivo=new Set(),conTrazo=new Set()
 function trazar(k,v){
  if(v)trazoActivo.add(k);else trazoActivo.delete(k)
  const usaTrazo=m=>{
   const pr=renderer.properties.get(m).currentProgram?.program
   if(!pr)return false
   return gl.getAttachedShaders(pr).some(sh=>gl.getShaderParameter(sh,gl.SHADER_TYPE)===gl.FRAGMENT_SHADER&&/primerImpacto\\(|distSuelo/.test(gl.getShaderSource(sh)))
  }
  scene.traverse(o=>{for(const m of [].concat(o.material||[])){
   if(!conTrazo.has(m)){
    if(!usaTrazo(m))continue
    conTrazo.add(m)
    const ob=m.onBeforeCompile,ck=m.customProgramCacheKey
    m.onBeforeCompile=function(s,r){ob.call(this,s,r)
     const conRT=s.fragmentShader.includes('float primerImpacto(')
     if(!conRT&&!s.fragmentShader.includes('distSuelo'))return
     for(const t of trazoActivo)if(conRT||t==='sueloSinDescarte')for(const [a,b] of trazos[t])s.fragmentShader=s.fragmentShader.replace(a,b)}
    m.customProgramCacheKey=function(){return ck.call(this)+[...trazoActivo].join('|')}
   }
   m.needsUpdate=true
  }})
 }
 let previaGuardada=null
 window.__activar=(k,v)=>{
  if(k.includes('+')){for(const x of k.split('+'))window.__activar(x,v);return}
  if(trazos[k])trazar(k,v)
  else if(k==='fragmentos')fragmentos(v)
  else if(k==='trazoCompleto'){if(v){previaGuardada=R.suavizado.previa;R.suavizado.previa=null}else if(previaGuardada)R.suavizado.previa=previaGuardada}
  else if(k==='cuboAlterno')cadencia.alterno=v
  else if(k==='previaSinUso'||k==='previaSinRayos'){
   if(v){
    previaGuardada=R.suavizado.previa
    const orig=previaGuardada,rt=mats.sonda.rt,tz=mats.sonda.trazado.value
    R.suavizado.previa=(c,w,h)=>{
     const y=tz.y;if(k==='previaSinRayos')tz.y=0
     const fin=orig(c,w,h);tz.y=y
     rt.modo.value=0
     return fin
    }
   }else if(previaGuardada)R.suavizado.previa=previaGuardada
  }
  else if(k==='trazoMitad')R.suavizado.previa?.fraccion(v?.5:.25)
  else if(k==='trazoTercio')R.suavizado.previa?.fraccion(v?1/3:.25)
  else if(/^escala\\d+$/.test(k))R.suavizado.escala3d(v?Number(k.slice(6))/100:1)
  else if(k==='solForzado')globalThis.__forzarSol=v
  else if(k==='ssao'){const c=R.suavizado.consola;if(c)c.opciones.ao=v?0:1;else window.__filmTemporal=v?sinSSAO:null}
  else if(k==='pelicula'){window.__filmTemporal=v?copia:null;window.__filmPresentar=v?mostrar:null}
  else if(k==='presentar')window.__filmPresentar=v?mostrar:null
  else if(k==='giOff'){if(luz?.alternar&&!!X[k]!==v)luz.alternar();X[k]=v}
  else X[k]=v
  cuenta=0
 }
 window.__dpr=d=>{
  const n=d==='nativa'?devicePixelRatio:Number(d)
  renderer.setDrawingBufferSize(innerWidth,innerHeight,n)
  return renderer.domElement.width+'x'+renderer.domElement.height
 }
 const d=gl.getExtension('WEBGL_debug_renderer_info')
 return gl.getParameter(d.UNMASKED_RENDERER_WEBGL)+' · '+gl.canvas.width+'×'+gl.canvas.height
})()`

const turno=join(tmpdir(),'medir-tirones.turno')
async function tomarTurno(){
 for(let i=0;;i++){
  try{mkdirSync(turno);writeFileSync(join(turno,'pid'),String(process.pid));return}
  catch{
   // Sin pid todavía: el dueño acaba de crear la carpeta. Darlo por vivo.
   let vivo=true
   try{process.kill(Number(readFileSync(join(turno,'pid'),'utf8')),0)}
   catch(e){vivo=e.code==='ENOENT'&&Date.now()-statSync(turno).mtimeMs<10000}
   if(!vivo){try{rmSync(turno,{recursive:true,force:true})}catch{};continue}
   if(!i)console.error('esperando turno: otro medidor está corriendo')
   await sleep(700)
  }
 }
}
await tomarTurno()
process.on('exit',()=>{try{rmSync(turno,{recursive:true,force:true})}catch{}})
for(const s of ['SIGINT','SIGTERM'])process.on(s,()=>process.exit(1))
const ruta=await trazar(),[px,pz,pa]=pose(ruta)
const servidor=await servir(),puerto=servidor.address().port
const url=`http://127.0.0.1:${puerto}/?${arg.consulta||'calidad=maxima'}&calle=${px.toFixed(1)},${pz.toFixed(1)},${pa.toFixed(3)},0.06`
const depurador=20000+Math.floor(Math.random()*20000),perfilChrome=mkdtempSync(tmpdir()+'/pixeles-')
const banderas=['--headless=new','--disable-gpu-vsync','--disable-frame-rate-limit','--remote-debugging-port='+depurador,'--user-data-dir='+perfilChrome,
 '--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+(arg.win||'1728,1117'),'--force-device-scale-factor='+num('escala',2),
 '--no-first-run','--no-default-browser-check','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','about:blank']
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',banderas,{stdio:'ignore'})
process.on('exit',()=>{try{chrome.kill()}catch{}})
const filas=[]
try{
 for(let i=0;i<60;i++){await sleep(500);try{const l=await (await fetch(`http://127.0.0.1:${depurador}/json`)).json();if(l.find(t=>t.type==='page'))break}catch{}}
 const pestana=await (await fetch(`http://127.0.0.1:${depurador}/json/new?about:blank`,{method:'PUT'})).json()
 const ws=new WebSocket(pestana.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0;const pendientes=new Map(),errores=[]
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pendientes.has(m.id)){pendientes.get(m.id)(m);pendientes.delete(m.id)}
  if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,300))
  if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errores.push(m.params.args.map(a=>a.value||a.description).join(' ').slice(0,300))}
 const enviar=(method,params={})=>new Promise((r,f)=>{
  const i=++id,reloj=setTimeout(()=>f(new Error('Sin respuesta de Chrome: '+method)),180000)
  pendientes.set(i,m=>{clearTimeout(reloj);r(m)});ws.send(JSON.stringify({id:i,method,params}))
 })
 const ev=async e=>{const r=await enviar('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)throw Error(JSON.stringify(r.result.exceptionDetails).slice(0,500));return r.result?.result?.value}
 await enviar('Page.enable');await enviar('Runtime.enable')
 await enviar('Page.addScriptToEvaluateOnNewDocument',{source:`(${sonda})(${JSON.stringify([px,pz,pa])},${num('jitter',.1)},${num('sync',0)})`})
 await enviar('Page.navigate',{url})
 for(let i=0;i<300;i++){await sleep(500);if(await ev('!!window.__m?.listo'))break}
 if(!await ev('!!window.__m?.listo'))throw new Error('El juego no arrancó: '+JSON.stringify(errores.slice(0,5)))
 await sleep(asentar)
 const gpu=await ev(instalar)
 if(arg.pre)console.log('PRE:',await ev(await readFile(arg.pre,'utf8')))
 console.log('programas enlazados al empezar:',await ev(`import('./render.js').then(R=>R.renderer.info.programs.length)`))
 console.log(`${dist} · ${gpu}\n${url.replace(/127\.0\.0\.1:\d+/,'local')}  ·  pose (${Math.round(px)},${Math.round(pz)}) a ${en} m`)
 const esperar=async n=>{const c=await ev('window.__m.cuadros');for(let i=0;i<2000;i++){await sleep(40);if(await ev('window.__m.cuadros')-c>=n)return}}
 async function medir(){
  await ev('window.__m.activo=false');await esperar(calentar)
  await ev('window.__m.dt=[];window.__m.hilo=[];window.__m.total=[];window.__m.activo=true');await esperar(bloque)
  const r=await ev('(()=>{const m=window.__m;m.activo=false;return {dt:m.dt,hilo:m.hilo,total:m.total}})()')
  // Con --sync 1 la cifra es el cuadro serializado (hilo + espera a la GPU).
  if(num('sync',0))r.dt=r.total
  return r
 }
 // --capturas a,b --carpeta d: misma pose quieta, base, variante y base otra vez
 // (la segunda base da el ruido de fondo: tráfico, peatones, follaje).
 if(arg.capturas){
  const carpeta=arg.carpeta||'.';mkdirSync(carpeta,{recursive:true})
  await ev('window.__quieta=true');await esperar(10)
  await ev('globalThis.__ahora=performance.now();globalThis.__congelar=true')
  const foto=async nombre=>{
   await esperar(num('converger',90))
   const r=await enviar('Page.captureScreenshot',{format:'png'})
   writeFileSync(join(carpeta,nombre+'.png'),Buffer.from(r.result.data,'base64'))
  }
  for(const k of arg.capturas.split(',')){
   await foto(k+'-base')
   await ev(`window.__activar(${JSON.stringify(k)},true)`)
   await foto(k)
   await ev(`window.__activar(${JSON.stringify(k)},false)`)
   await foto(k+'-base2')
  }
  await ev('window.__quieta=false;globalThis.__congelar=false;globalThis.__ahora=undefined')
 }
 if(arg.cuboMovimiento){
  const carpeta=arg.carpeta||'.';mkdirSync(carpeta,{recursive:true})
  await ev('window.__quieta=true');await esperar(10)
  await ev('globalThis.__ahora=performance.now();globalThis.__dibujar=0;globalThis.__congelar=true')
  const d=Number(arg.cuboMovimiento)||.42
  for(const [nombre,alterno] of [['cubo-base',false],['cubo',true],['cubo-base2',false]]){
   await ev(`window.__cuboEnMarcha(${alterno},${d})`)
   const r=await enviar('Page.captureScreenshot',{format:'png'})
   writeFileSync(join(carpeta,nombre+'.png'),Buffer.from(r.result.data,'base64'))
  }
  await ev('window.__quieta=false;globalThis.__congelar=false;globalThis.__dibujar=undefined;globalThis.__ahora=undefined')
 }
 if(arg.captura){
  const r=await enviar('Page.captureScreenshot',{format:'png'})
  writeFileSync(arg.captura,Buffer.from(r.result.data,'base64'))
 }
 for(const d of (arg.capturas||arg.cuboMovimiento)&&!arg.ablaciones?[]:dprs){
  const lienzo=await ev(`window.__dpr(${JSON.stringify(d)})`)
  await esperar(30)
  const lista=['base',...ablaciones]
  const datos=Object.fromEntries(lista.map(k=>[k,{dt:[],hilo:[]}]))
  const basePorAbl=Object.fromEntries(lista.map(k=>[k,[]]))
  for(let c=0;c<ciclos;c++)for(const k of ablaciones){
   const b=await medir();datos.base.dt.push(...b.dt);datos.base.hilo.push(...b.hilo);basePorAbl[k].push(med(b.dt))
   await ev(`window.__activar(${JSON.stringify(k)},true)`)
   try{const a=await medir();datos[k].dt.push(...a.dt);datos[k].hilo.push(...a.hilo);basePorAbl[k].push(-med(a.dt))}
   finally{await ev(`window.__activar(${JSON.stringify(k)},false)`)}
  }
  if(!ablaciones.length){const b=await medir();datos.base.dt.push(...b.dt);datos.base.hilo.push(...b.hilo)}
  const B=med(datos.base.dt)
  console.log(`\nlienzo ${lienzo} (${r2(lienzo.split('x').reduce((a,b)=>a*b)/1e6)} Mpx) · base: intervalo p50 ${r2(B)} p95 ${r2(pct(datos.base.dt,.95))} · hilo p50 ${r2(med(datos.base.hilo))} · ${datos.base.dt.length} cuadros`)
  console.log('ablación'.padEnd(16)+'intervalo  ahorro   (pareado)   hilo')
  for(const k of ablaciones){
   const v=datos[k],m=med(v.dt)
   // Ahorro pareado: base del mismo ciclo menos la ablación.
   const pares=[];const l=basePorAbl[k];for(let i=0;i+1<l.length;i+=2)pares.push(l[i]+l[i+1])
   console.log(`${k.padEnd(16)}${String(r2(m)).padStart(8)}  ${String(r2(B-m)).padStart(6)}   ${String(r2(med(pares))).padStart(6)}   ${String(r2(med(v.hilo))).padStart(6)}`)
   filas.push({dpr:d,lienzo,ablacion:k,base:B,valor:m,ahorro:B-m,pareado:med(pares),hilo:med(v.hilo)})
  }
  filas.push({dpr:d,lienzo,ablacion:'base',base:B,valor:B,p95:pct(datos.base.dt,.95),hilo:med(datos.base.hilo)})
 }
 console.log('programas enlazados al terminar:',await ev(`import('./render.js').then(R=>R.renderer.info.programs.length)`))
 if(errores.length)console.log('ERRORES',[...new Set(errores)].slice(0,6))
 ws.close()
}finally{chrome.kill();servidor.close();await sleep(300);try{rmSync(perfilChrome,{recursive:true,force:true})}catch{}}
if(arg.salida)await writeFile(arg.salida,JSON.stringify({url,pose:[px,pz,pa],en,filas}))
