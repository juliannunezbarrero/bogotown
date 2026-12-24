// Recorre una ruta a pie o en carro con el juego real (Chrome sin ventana) y
// registra la rasante cuadro a cuadro: posición, cota del terreno, nivel que
// resuelve el juego, cota de los pies o de las ruedas, cabeceo y balanceo del
// carro y de la cámara, y la distancia al suelo dibujado (un rayo vertical
// contra las mallas visibles). No cambia el juego: sirve dist con un gancho
// en memoria dentro de tick (como medir_tirones.mjs) que maneja con las
// mismas entradas del jugador (W, Shift, palanca), no teletransporta.
//
//   node source/medir_rasante.mjs --puntos '-1,-879;156,-1123' --modo carro --vel 12 \
//     --salida /tmp/novena.json [--fotos '60,120'] [--carpeta dir] [--esperado deprimido]
//   node source/medir_rasante.mjs --ruta novena_bajo_carro --carpeta dir   (rutas en source/rutas_rasante.json;
//     guarda dir/<ruta>.json y las fotos)
//   node source/medir_rasante.mjs --analizar /tmp/novena.json
//
// --modo pie|carro  --vel m/s (pie: >2 corre a 5,25 m/s, si no camina a 1,7)
// --esperado superficie|deprimido|tablero|libre: nivel que debe tener el
//   centro de la ruta; todo cambio de nivel se lista y los que contradicen
//   lo esperado se marcan como inesperados.
// --fotos 'd1,d2': capturas a esas distancias del recorrido (m) en --carpeta.
// --limite 60: segundos máximos de recorrido.  --win 1280,720
import {spawn} from 'node:child_process'
import {createServer} from 'node:http'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {extname,join,resolve} from 'node:path'

const arg=Object.fromEntries(process.argv.slice(2).join(' ').split(/\s*--/).filter(Boolean).map(s=>{
 const i=s.indexOf(' ');return i<0?[s,'1']:[s.slice(0,i),s.slice(i+1).trim().replace(/^'|'$/g,'')]
}))
const num=(k,d)=>arg[k]===undefined?d:Number(arg[k])
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const r2=x=>Math.round(x*100)/100,r3=x=>Math.round(x*1000)/1000

if(arg.analizar){console.log(JSON.stringify(analizar(JSON.parse(await readFile(arg.analizar,'utf8'))),null,1));process.exit(0)}

// --ruta nombre toma la ruta y sus opciones de source/rutas_rasante.json.
if(arg.ruta){
 const r=JSON.parse(await readFile(resolve('source/rutas_rasante.json'),'utf8'))[arg.ruta]
 if(!r)throw new Error('Ruta desconocida: '+arg.ruta)
 for(const [k,v] of Object.entries(r))if(arg[k]===undefined)arg[k]=String(v)
 arg.etiqueta??=arg.ruta
}
const dist=resolve(arg.dist||'dist')
const ruta=(arg.puntos||'').split(';').filter(Boolean).map(q=>q.split(',').map(Number))
if(ruta.length<2)throw new Error('Falta --puntos x,z;x,z')
const modo=arg.modo==='carro'?'carro':'pie',vel=num('vel',modo==='carro'?12:5.25)
const espera=num('espera',6000),limite=num('limite',60)
const fotos=(arg.fotos||'').split(',').filter(Boolean).map(Number)
const carpeta=arg.carpeta?resolve(arg.carpeta):null

const tipos={'.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.html':'text/html',
 '.css':'text/css','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml',
 '.wasm':'application/wasm','.mp3':'audio/mpeg','.ogg':'audio/ogg','.glb':'model/gltf-binary','.ico':'image/x-icon'}
async function servir(){
 const juego=await readFile(join(dist,'juego.js'),'utf8'),marca=' if(!paused&&!viajando){'
 // Dentro de tick, después del salto de cuadros del ahorro de batería.
 if(juego.split(marca).length!==2||juego.indexOf(marca)<juego.indexOf('function tick(now){'))throw new Error('No se reconoce el bucle del juego')
 // El gancho recibe las entradas del jugador y lo que hace falta para medir.
 const gancho=`\n if(cargaInicial.hidden&&globalThis.__mover){const m=globalThis.__mover(p,now,{keys,piso,cars,traffic,altura,scene,T,camera,jugador});if(m){fwd=m.fwd;right=m.right}}`
 const tocado=Buffer.from(juego.replace(marca,marca+gancho))
 const servidor=createServer(async(req,res)=>{
  try{
   let r=decodeURIComponent(new URL(req.url,'http://x').pathname)
   if(r.endsWith('/'))r+='index.html'
   const archivo=join(dist,r)
   if(!archivo.startsWith(dist))throw 0
   const datos=r==='/juego.js'?tocado:await readFile(archivo)
   res.writeHead(200,{'Content-Type':tipos[extname(archivo)]||'application/octet-stream','Content-Length':datos.length});res.end(datos)
  }catch{res.writeHead(404);res.end()}
 })
 await new Promise(r=>servidor.listen(0,'127.0.0.1',r))
 return servidor
}

// Corre dentro de la página antes que el juego.
function sonda(RUTA,MODO,VEL,ESPERA,LIMITE){
 const R=window.__reg={muestras:[],eventos:[],otros:[],personas:[],fin:false,listo:false,fotos:0}
 const acum=[0]
 for(let i=1;i<RUTA.length;i++)acum.push(acum[i-1]+Math.hypot(RUTA[i][0]-RUTA[i-1][0],RUTA[i][1]-RUTA[i-1][1]))
 const LARGO=acum.at(-1)
 // Proyección sobre la ruta: distancia recorrida y punto adelantado.
 function proyectar(x,z,desde){
  let mejor=Infinity,s=0
  for(let i=Math.max(1,desde);i<RUTA.length;i++){
   const [a,b]=RUTA[i-1],[c,d]=RUTA[i],u=c-a,v=d-b,L=Math.hypot(u,v)
   const t=Math.max(0,Math.min(L,((x-a)*u+(z-b)*v)/L)),e=Math.hypot(x-a-u*t/L,z-b-v*t/L)
   if(e<mejor){mejor=e;s=acum[i-1]+t}
  }
  return [s,mejor]
 }
 function punto(s){
  s=Math.min(LARGO,Math.max(0,s))
  let i=1;while(i<RUTA.length-1&&acum[i]<s)i++
  const u=(s-acum[i-1])/(acum[i]-acum[i-1]||1)
  return [RUTA[i-1][0]+(RUTA[i][0]-RUTA[i-1][0])*u,RUTA[i-1][1]+(RUTA[i][1]-RUTA[i-1][1])*u]
 }
 let mod=null,t0=0,carro=null,cuadro=0,sPrev=0,quieto=0,candidatos=[],ultimaLista=-1e9
 import('/desniveles.js').then(m=>mod=m)
 const visible=o=>{for(let q=o;q;q=q.parent)if(!q.visible)return false;return true}
 // Mallas visibles cerca del jugador (sin instancias, esqueletos ni lotes).
 function listar(ctx,x,z){
  const {scene,T}=ctx,lista=[],esfera=new T.Sphere()
  scene.traverseVisible(o=>{
   if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.isBatchedMesh||!o.geometry?.attributes?.position)return
   if(carro&&esDe(o,carro.obj))return
   const g=o.geometry
   if(!g.boundingSphere)g.computeBoundingSphere()
   esfera.copy(g.boundingSphere).applyMatrix4(o.matrixWorld)
   if(Math.hypot(esfera.center.x-x,esfera.center.z-z)>esfera.radius+30)return
   lista.push(o)
  })
  return lista
 }
 const esDe=(o,raiz)=>{for(let q=o;q;q=q.parent)if(q===raiz)return true;return false}
 // Índice en planta de los triángulos de cada malla (coordenadas del mundo,
 // casillas de 4 m). Un rayo vertical es un punto en triángulo en XZ.
 const indices=new WeakMap()
 function indice(o){
  const pos0=o.geometry?.attributes?.position
  if(!pos0)return null
  const firma=o.matrixWorld.elements.join(',')
  let I=indices.get(o)
  if(I&&I.firma===firma&&I.version===o.geometry.attributes.position.version)return I
  const g=o.geometry,pos=g.attributes.position,ix=g.index,e=o.matrixWorld.elements
  const n=ix?ix.count:pos.count,tri=new Float32Array(n*3),celdas=new Map()
  for(let i=0;i<n;i++){
   const k=ix?ix.getX(i):i,x=pos.getX(k),y=pos.getY(k),z=pos.getZ(k)
   tri[i*3]=e[0]*x+e[4]*y+e[8]*z+e[12];tri[i*3+1]=e[1]*x+e[5]*y+e[9]*z+e[13];tri[i*3+2]=e[2]*x+e[6]*y+e[10]*z+e[14]
  }
  for(let t=0;t+8<tri.length;t+=9){
   const x0=Math.min(tri[t],tri[t+3],tri[t+6]),x1=Math.max(tri[t],tri[t+3],tri[t+6])
   const z0=Math.min(tri[t+2],tri[t+5],tri[t+8]),z1=Math.max(tri[t+2],tri[t+5],tri[t+8])
   if(x1-x0>400||z1-z0>400)continue
   for(let i=Math.floor(x0/4);i<=Math.floor(x1/4);i++)for(let j=Math.floor(z0/4);j<=Math.floor(z1/4);j++){
    const c=i*100000+j;let l=celdas.get(c);if(!l)celdas.set(c,l=[]);l.push(t)
   }
  }
  I={firma,version:pos.version,tri,celdas};indices.set(o,I)
  return I
 }
 // Suelo dibujado más cercano a la cota y (de arriba o de abajo) en x,z:
 // sólo caras casi horizontales (pisos), no muros.
 // La excavación se recorta en el fragment shader. El triángulo de
 // superficie puede seguir existiendo en memoria sobre la boca abierta.
 // Reproducir el muestreo Nearest de la máscara vial en coordenadas locales.
 function recortado(ctx,o,x,h,z){
  const cortes=o.material?.userData?.recortes
  if(!cortes)return false
  for(const {tipo,textura,mapa} of cortes){
   if(tipo!=='vial')continue
   const p=o.worldToLocal(new ctx.T.Vector3(x,h,z))
   const u=(p.x-mapa.x)*mapa.z,v=(p.z-mapa.y)*mapa.w
   if(u<0||u>1||v<0||v>1)continue
   const {data,width,height}=textura.image
   const i=Math.min(width-1,Math.floor(u*width)),j=Math.min(height-1,Math.floor(v*height))
   if(data[j*width+i]>127)return true
  }
  return false
 }
 let debajo=null,encima=null
 function suelo(ctx,x,z,y,excluir){
  let mejor=null;debajo=encima=null
  const c=Math.floor(x/4)*100000+Math.floor(z/4)
  for(const o of candidatos){
   if(excluir&&esDe(o,excluir))continue
   const I=indice(o),l=I?.celdas.get(c)
   if(!l)continue
   const T=I.tri
   for(const t of l){
    const ax=T[t],ay=T[t+1],az=T[t+2],bx=T[t+3],by=T[t+4],bz=T[t+5],cx=T[t+6],cy=T[t+7],cz=T[t+8]
    const d=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz)
    if(Math.abs(d)<1e-9)continue
    const u=((bz-cz)*(x-cx)+(cx-bx)*(z-cz))/d,v=((cz-az)*(x-cx)+(ax-cx)*(z-cz))/d,w=1-u-v
    if(u<-1e-6||v<-1e-6||w<-1e-6)continue
    // Normal: descartar caras inclinadas más de 60°.
    const ux=bx-ax,uy=by-ay,uz=bz-az,vx=cx-ax,vy=cy-ay,vz=cz-az
    const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
    if(Math.abs(ny)<.5*Math.hypot(nx,ny,nz))continue
    const h=u*ay+v*by+w*cy,dy=h-y
    if(Math.abs(dy)>12||recortado(ctx,o,x,h,z))continue
    if(dy<=0&&(debajo==null||dy>debajo))debajo=dy
    if(dy>0&&(encima==null||dy<encima))encima=dy
    if(!mejor||Math.abs(dy)<Math.abs(mejor.d))mejor={d:dy,o}
   }
  }
  if(mejor){const o=mejor.o;mejor.nombre=(o.name||o.material?.name||o.type)+(o.parent?.name?' < '+o.parent.name:'')}
  return mejor
 }
 window.__mover=(p,now,ctx)=>{
  if(R.fin)return {fwd:0,right:0}
  const {keys,piso,cars,altura,camera}=ctx
  if(!t0){t0=now;R.t0=now}
  if(MODO==='carro'&&!carro&&mod){
   // Tomar un carro del jugador que tenga malla propia y llevarlo al inicio.
   carro=cars.find(c=>!c.pool&&!c.sport&&c.obj)
   import('/espacio.js').then(e=>{
    Object.assign(carro,{bahia:false,contacto:0,desplazado:true,salud:100})
    carro.obj.visible=true
    e.ubicarAuto(carro,p.x,p.z,p.a)
    Object.assign(p,{seat:carro,v:0,steer:0,aim:0,pitch:0})
    e.ubicarAuto(carro,p.x,p.z,p.a)
   })
  }
  if(now-t0<ESPERA||(MODO==='carro'&&p.seat!==carro)){keys.KeyW=false;return {fwd:0,right:0}}
  R.listo=true
  cuadro++
  // Rumbo hacia un punto adelantado (persecución pura).
  const [s,err]=proyectar(p.x,p.z,1)
  if(s>=LARGO-1.5||now-t0-ESPERA>LIMITE*1000){R.fin=true;keys.KeyW=keys.KeyS=keys.ShiftLeft=false;return {fwd:0,right:0}}
  const [tx,tz]=punto(s+(MODO==='carro'?Math.max(7,Math.abs(p.v)*.9):2.5))
  const deseado=Math.atan2(tx-p.x,-(tz-p.z))
  let e=deseado-p.a;e=Math.atan2(Math.sin(e),Math.cos(e))
  let fwd=0,right=0
  if(MODO==='carro'){
   keys.KeyW=p.v<VEL-.3;keys.KeyS=p.v>VEL+2.5
   right=Math.max(-1,Math.min(1,e*2.2))
  }else{
   p.a+=e*.25;fwd=1;keys.ShiftLeft=VEL>2
  }
  // Atascado: avanzar 4 m por la ruta y anotarlo.
  if(Math.abs(s-sPrev)<.002*Math.max(1,VEL)){if(++quieto>90){
   const [nx,nz]=punto(s+4)
   R.eventos.push({tipo:'atascado',s:Math.round(s*10)/10,x:Math.round(p.x*10)/10,z:Math.round(p.z*10)/10})
   p.x=nx;p.z=nz;quieto=0
   if(carro)import('/espacio.js').then(m=>m.ubicarAuto(carro,nx,nz,p.a))
  }}else quieto=0
  sPrev=s
  // Registro del estado que dejó el cuadro anterior.
  const nivel=piso.offset,terreno=altura(p.x,p.z)
  const m={t:Math.round(now-t0-ESPERA),s:Math.round(s*1000)/1000,err:Math.round(err*100)/100,x:Math.round(p.x*1000)/1000,z:Math.round(p.z*1000)/1000,
   a:Math.round(p.a*1000)/1000,terreno:Math.round(terreno*1000)/1000,nivel:Math.round(nivel*1000)/1000,v:Math.round((p.seat?p.v:p.velocidad||0)*100)/100}
  m.paso=mod?.nombrePaso(p.x,p.z)||''
  const dir=new ctx.T.Vector3();camera.getWorldDirection(dir)
  m.camY=Math.round(camera.position.y*1000)/1000
  m.camCab=Math.round(Math.asin(Math.max(-1,Math.min(1,dir.y)))*180/Math.PI*100)/100
  if(p.seat){
   const o=p.seat.obj
   m.y=Math.round(o.position.y*1000)/1000
   m.cab=Math.round(o.rotation.x*180/Math.PI*100)/100
   m.bal=Math.round(o.rotation.z*180/Math.PI*100)/100
   m.cabVial=Math.round((p.seat.inclinacionVial??0)*180/Math.PI*100)/100
  }else{m.apoyo=Math.round(piso.apoyo()*1000)/1000;m.y=Math.round((terreno+nivel+m.apoyo)*1000)/1000}
  // Suelo dibujado: lista de mallas cada 2 s, rayo cada 3 cuadros.
  if(now-ultimaLista>2000){candidatos=listar(ctx,p.x,p.z);ultimaLista=now}
  if(cuadro%2===0){
   const t=performance.now(),q=suelo(ctx,p.x,p.z,m.y,p.seat?.obj)
   m.rayoMs=Math.round((performance.now()-t)*10)/10
   if(q){m.desfase=Math.round(-q.d*1000)/1000;m.bajo=q.nombre}else m.desfase=null
   // Cámara: superficie más alta por debajo y más baja por encima.
   const cx=camera.position.x,cz=camera.position.z
   suelo(ctx,cx,cz,camera.position.y,p.seat?.obj)
   m.camBajo=debajo==null?null:Math.round(-debajo*100)/100;m.camArriba=encima==null?null:Math.round(encima*100)/100
  }
  // Tráfico cercano: su cota contra el suelo dibujado (cada 30 cuadros).
  if(cuadro%30===0)for(const c of ctx.traffic){
   if(!c.obj||!c.obj.visible||Math.hypot(c.x-p.x,c.z-p.z)>45)continue
   const y=c.obj.position.y,q=suelo(ctx,c.x,c.z,y,c.obj)
   R.otros.push({t:m.t,x:Math.round(c.x*10)/10,z:Math.round(c.z*10)/10,nivel:Math.round((c.nivel||0)*100)/100,y:Math.round(y*100)/100,
    desfase:q?Math.round(-q.d*100)/100:null,bajo:q?.nombre||''})
  }
  // Peatones y figuras animadas cercanas (vida.js y demás): la raíz de cada
  // malla con esqueleto bajo un contenedor en el origen es su pie.
  if(cuadro%30===15){
   const vistos=new Set()
   ctx.scene.traverseVisible(o=>{
    if(!o.isSkinnedMesh)return
    let g=o
    while(g.parent&&g.parent!==ctx.scene&&(g.parent.position.x||g.parent.position.y||g.parent.position.z))g=g.parent
    if(vistos.has(g))return
    vistos.add(g)
    const w=g.getWorldPosition(new ctx.T.Vector3())
    if(Math.hypot(w.x-p.x,w.z-p.z)>45||Math.hypot(w.x-p.x,w.z-p.z)<1.2)return
    const q=suelo(ctx,w.x,w.z,w.y,g)
    R.personas.push({t:m.t,x:Math.round(w.x*10)/10,z:Math.round(w.z*10)/10,y:Math.round(w.y*100)/100,desfase:q?Math.round(-q.d*100)/100:null,bajo:q?.nombre||''})
   })
  }
  R.muestras.push(m)
  return {fwd,right}
 }
}

const servidor=await servir(),puerto=servidor.address().port
const a0=Math.atan2(ruta[1][0]-ruta[0][0],-(ruta[1][1]-ruta[0][1]))
const url=`http://127.0.0.1:${puerto}/?${arg.consulta||'calidad=maxima'}&calle=${ruta[0][0].toFixed(2)},${ruta[0][1].toFixed(2)},${a0.toFixed(3)},0.02`
const depurador=20000+Math.floor(Math.random()*20000),perfil=mkdtempSync(tmpdir()+'/rasante-')
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+depurador,'--user-data-dir='+perfil,
 '--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+(arg.win||'1280,720'),'--no-first-run','--no-default-browser-check',
 '--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows','about:blank'],{stdio:'ignore'})
const guardian=setTimeout(()=>{console.error('GUARDIÁN: se pasó del tiempo');try{chrome.kill()}catch{};process.exit(3)},(limite+180)*1000)
guardian.unref()
let salida
try{
 let info
 for(let i=0;i<60;i++){await sleep(500);try{info=await (await fetch(`http://127.0.0.1:${depurador}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
 const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
 let id=0;const pendientes=new Map(),errores=[]
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pendientes.has(m.id)){pendientes.get(m.id)(m);pendientes.delete(m.id)}
  if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,300))
  if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errores.push(m.params.args.map(a=>a.value||a.description).join(' ').slice(0,300))}
 const enviar=(method,params={})=>new Promise(r=>{const i=++id;pendientes.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
 const ev=async e=>(await enviar('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true})).result?.result?.value
 await enviar('Page.enable');await enviar('Runtime.enable')
 await enviar('Page.addScriptToEvaluateOnNewDocument',{source:`(${sonda})(${JSON.stringify(ruta)},${JSON.stringify(modo)},${vel},${espera},${limite})`})
 await enviar('Page.navigate',{url})
 for(let i=0;i<240;i++){await sleep(500);if(await ev('!!window.__reg?.listo'))break}
 if(!await ev('!!window.__reg?.listo'))throw new Error('El juego no arrancó: '+JSON.stringify(errores.slice(0,5)))
 const pendientesFoto=[...fotos].sort((a,b)=>a-b)
 if(carpeta)await mkdir(carpeta,{recursive:true})
 for(let i=0;i<(limite+20)*5;i++){
  await sleep(200)
  const [fin,s]=await ev('[window.__reg.fin,window.__reg.muestras.at(-1)?.s||0]')
  while(carpeta&&pendientesFoto.length&&s>=pendientesFoto[0]){
   const d=pendientesFoto.shift()
   await ev(`for(const e of document.body.children)if(e.id!=='game'&&e.tagName!=='CANVAS')e.style.visibility='hidden'`)
   const r=await enviar('Page.captureScreenshot',{format:'png'})
   const nombre=join(carpeta,`${arg.etiqueta||'ruta'}_${Math.round(d)}m.png`)
   await writeFile(nombre,Buffer.from(r.result.data,'base64'));console.error('foto',nombre)
   await ev(`for(const e of document.body.children)e.style.visibility=''`)
  }
  if(fin)break
 }
 const reg=JSON.parse(await ev('JSON.stringify(window.__reg)'))
 ws.close()
 salida={url:url.replace(/127\.0\.0\.1:\d+/,'local'),modo,vel,ruta,esperado:arg.esperado||'libre',etiqueta:arg.etiqueta||'',errores:[...new Set(errores)].slice(0,8),reg}
}finally{chrome.kill();servidor.close();clearTimeout(guardian);await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}}
const destino=arg.salida||(carpeta&&join(carpeta,(arg.etiqueta||'ruta')+'.json'))
if(destino)await writeFile(destino,JSON.stringify(salida))
console.log(JSON.stringify(analizar(salida),null,1))
process.exit(0)

// Resumen: saltos entre cuadros, pendiente y quiebres sobre la distancia,
// desfase con el suelo dibujado y cambios de nivel.
function analizar(d){
 const M=d.reg.muestras,clase=n=>n<-.3?'deprimido':n>.3?'tablero':'superficie'
 const res={etiqueta:d.etiqueta,modo:d.modo,cuadros:M.length,largo:r2(M.at(-1)?.s||0),errores:d.errores,eventos:d.reg.eventos}
 if(M.length<5)return res
 // Perfil sobre la distancia cada 0,25 m (media por casilla).
 const paso=.25,casillas=new Map()
 for(const m of M){const k=Math.round(m.s/paso);const c=casillas.get(k)||{y:0,n:0,x:m.x,z:m.z};c.y+=m.y;c.n++;casillas.set(k,c)}
 const perfil=[...casillas].sort((a,b)=>a[0]-b[0]).map(([k,c])=>({s:k*paso,y:c.y/c.n,x:c.x,z:c.z}))
 const cota=s=>{let i=perfil.findIndex(q=>q.s>=s);if(i<=0)return i===0?perfil[0].y:perfil.at(-1).y;const a=perfil[i-1],b=perfil[i];return a.y+(b.y-a.y)*(s-a.s)/(b.s-a.s||1)}
 const pendienteEn=s=>(cota(s+1)-cota(s-1))/2
 // Saltos de cota entre cuadros consecutivos (pies o ruedas), del nivel y de la cámara.
 let salto={v:0},saltoNivel={v:0},saltoCam={v:0},saltoCab={v:0},saltoCamCab={v:0},dtMax=0
 for(let i=1;i<M.length;i++){
  const a=M[i-1],b=M[i],dt=b.t-a.t
  dtMax=Math.max(dtMax,dt)
  const f=(k,obj,val)=>{if(Math.abs(val)>Math.abs(obj.v))Object.assign(obj,{v:r3(val),s:r2(b.s),x:r2(b.x),z:r2(b.z),dt})}
  // Lo que la pendiente local (2 m alrededor) no explica es salto.
  const ds=b.s-a.s,g=pendienteEn(b.s)
  f('y',salto,b.y-a.y-g*ds);f('n',saltoNivel,b.nivel-a.nivel);f('c',saltoCam,b.camY-a.camY-g*ds)
  if(b.cab!=null)f('cab',saltoCab,b.cab-a.cab)
  f('cc',saltoCamCab,b.camCab-a.camCab)
 }
 let pend={v:0},quiebre={v:0}
 const s0=perfil[0].s,s1=perfil.at(-1).s
 for(let s=s0+1;s<=s1-1;s+=.25){
  const g1=(cota(s)-cota(s-1)),g2=(cota(s+1)-cota(s))
  const g=(cota(s+.5)-cota(s-.5))
  if(Math.abs(g)>Math.abs(pend.v)){const q=perfil.find(q=>q.s>=s);Object.assign(pend,{v:r3(g),s:r2(s),x:r2(q.x),z:r2(q.z)})}
  if(Math.abs(g2-g1)>Math.abs(quiebre.v)){const q=perfil.find(q=>q.s>=s);Object.assign(quiebre,{v:r3(g2-g1),s:r2(s),x:r2(q.x),z:r2(q.z),antes:r3(g1),despues:r3(g2)})}
 }
 // Pendiente sostenida (10 m), para comparar con 5–8 %.
 let pend10={v:0}
 for(let s=s0+5;s<=s1-5;s+=1){const g=(cota(s+5)-cota(s-5))/10;if(Math.abs(g)>Math.abs(pend10.v))pend10={v:r3(g),s:r2(s)}}
 // Desfase con el suelo dibujado (positivo: por encima, negativo: enterrado).
 const tramos=[];let actual=null
 for(const m of M){
  if(m.desfase==null&&m.desfase!==null)continue
  const malo=m.desfase===null?'sin suelo':m.desfase>.12?'flota':m.desfase<-.12?'enterrado':''
  if(malo&&actual?.tipo===malo){actual.hasta=r2(m.s);actual.max=Math.abs(m.desfase??0)>Math.abs(actual.max)?r3(m.desfase??0):actual.max}
  else if(malo){actual={tipo:malo,desde:r2(m.s),hasta:r2(m.s),x:r2(m.x),z:r2(m.z),max:r3(m.desfase??0),bajo:m.bajo||''};tramos.push(actual)}
  else if(m.desfase!=null)actual=null
 }
 const desfases=M.filter(m=>m.desfase!=null).map(m=>Math.abs(m.desfase)).sort((a,b)=>a-b)
 // Cambios de clase de nivel.
 const cambios=[];let previa=clase(M[0].nivel)
 // Un cambio justo después de un salto por atasco lo causó el medidor, no el juego.
 const saltos=(d.reg.eventos||[]).map(e=>e.s)
 for(const m of M){const c=clase(m.nivel);if(c!==previa){cambios.push({de:previa,a:c,s:r2(m.s),x:r2(m.x),z:r2(m.z),nivel:m.nivel,
  ...(saltos.some(q=>m.s>=q&&m.s-q<5)?{trasAtasco:true}:{})});previa=c}}
 const esperado=d.esperado||'libre'
 const propios=cambios.filter(c=>!c.trasAtasco)
 const inesperados=esperado==='libre'?[]:esperado==='superficie'?propios.filter(c=>c.a!=='superficie'):propios.filter(c=>c.a!=='superficie'&&c.a!==esperado)
 // Cámara metida en el suelo: superficie a menos de 0,2 m por debajo, o
 // una por encima a menos de 0,8 m sin piso debajo en 1,2 m (bajo la rampa).
 const camMal=M.filter(m=>m.camBajo!==undefined&&(m.camBajo!=null&&m.camBajo<.2||m.camArriba!=null&&m.camArriba<.8&&(m.camBajo==null||m.camBajo>1.2)))
 res.camaraEnSuelo=camMal.length;res.camaraEnSueloEj=camMal.slice(0,4).map(m=>({s:m.s,x:m.x,z:m.z,camBajo:m.camBajo,camArriba:m.camArriba,nivel:m.nivel}))
 const cb=M.filter(m=>m.camBajo!=null).map(m=>m.camBajo);res.camBajoMin=cb.length?Math.min(...cb):null
 // Tráfico fuera de su suelo.
 const otrosMal=(d.reg.otros||[]).filter(o=>o.desfase===null||Math.abs(o.desfase)>.25)
 const personasMal=(d.reg.personas||[]).filter(o=>o.desfase===null||Math.abs(o.desfase)>.15)
 res.personasMuestras=(d.reg.personas||[]).length;res.nPersonasFuera=personasMal.length;res.personasFueraDelSuelo=personasMal.slice(0,10)
 const nivelMin=Math.min(...M.map(m=>m.nivel)),nivelMax=Math.max(...M.map(m=>m.nivel))
 Object.assign(res,{
  dtMax,nivelMin:r3(nivelMin),nivelMax:r3(nivelMax),
  saltoCota:salto,saltoNivel,saltoCamara:saltoCam,saltoCabeceo:saltoCab.v?saltoCab:undefined,saltoCabeceoCamara:saltoCamCab,
  pendienteMax1m:pend,pendienteMax10m:pend10,quiebreMax:quiebre,
  cabeceoMax:M[0].cab!=null?r2(Math.max(...M.map(m=>Math.abs(m.cab)))):undefined,
  balanceoMax:M[0].bal!=null?r2(Math.max(...M.map(m=>Math.abs(m.bal)))):undefined,
  desfaseP50:r3(desfases[desfases.length>>1]??0),desfaseP95:r3(desfases[Math.floor(desfases.length*.95)]??0),
  tramosFueraDelSuelo:tramos.slice(0,12),nTramosFuera:tramos.length,
  cambiosNivel:cambios,inesperados,
  traficoMuestras:(d.reg.otros||[]).length,traficoFueraDelSuelo:otrosMal.slice(0,10),nTraficoFuera:otrosMal.length,
  rayoMsMax:Math.max(0,...M.map(m=>m.rayoMs||0)),
 })
 // Perfil cada 5 m: distancia, cota, nivel y terreno.
 let sig=0;res.perfil5=[]
 for(const m of M)if(m.s>=sig){res.perfil5.push([r2(m.s),r2(m.y),r2(m.nivel),r2(m.terreno)]);sig+=5}
 return res
}
