// Capturas de los personajes de misión en el juego real, en un solo Chrome sin
// ventana por zona. Uso:
//  node source/personas/secuencia_personajes.mjs <plan.json> <carpeta> <sufijo>
// plan.json: [{zona:[x,z],tomas:[{nombre,x,z,dist?,alto?,lado?,cuadros?,cada?}]}]
// Por cada toma pone al jugador a `dist` m del personaje, lo mira (alto =
// inclinación) y guarda <carpeta>/<nombre>-<sufijo>[-n].png. Imprime la altura
// del piso usada, la del terreno y la de la superficie real (rayo hacia abajo).
// Variables: ESPERA (ms tras cargar), PAUSA (ms tras mover), WIN, ENEMIGO=1
// agrega un enemigo de prueba junto a cada personaje.
import {spawn} from 'node:child_process'
import {rmSync,writeFileSync,mkdtempSync,readFileSync,mkdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
const [planRuta,carpeta,sufijo='antes']=process.argv.slice(2)
const plan=JSON.parse(readFileSync(planRuta,'utf8'))
mkdirSync(carpeta,{recursive:true})
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const base='http://127.0.0.1:8771/dist/?'+(process.env.URL_EXTRA||'')+'calidad=maxima&calle='

async function zona({zona:[zx,zz],tomas}){
 const port=9850+Math.floor(Math.random()*90),perfil=mkdtempSync(tmpdir()+'/juego-')
 const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+perfil,'--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+(process.env.WIN||'1200,900'),'--no-first-run','about:blank'],{stdio:'ignore'})
 try{
  let info
  for(let i=0;i<60;i++){await sleep(500);try{info=await (await fetch(`http://127.0.0.1:${port}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
  const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
  let id=0;const wait=new Map(),errores=[]
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&wait.has(m.id)){wait.get(m.id)(m);wait.delete(m.id)}
   if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,400))
   if(m.method==='Runtime.consoleAPICalled'&&(m.params.type==='error'||m.params.type==='warning'))errores.push(m.params.args.map(a=>a.value||a.description).join(' ').slice(0,400))}
  const send=(method,params={})=>new Promise(r=>{const i=++id;wait.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
  const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)return 'EXCEPCION '+JSON.stringify(r.result.exceptionDetails).slice(0,600);return r.result?.result?.value}
  await send('Page.enable');await send('Runtime.enable')
  await send('Page.navigate',{url:base+zx+','+zz+',0,.2'})
  for(let i=0;i<150;i++){await sleep(1000);if(await ev(`document.querySelector('#loading')?.hidden===true`))break}
  await sleep(+process.env.ESPERA||6000)
  await ev(`for(const e of document.body.children)if(e.id!=='game'&&e.tagName!=='CANVAS')e.style.visibility='hidden';1`)
  // Herramientas en la página: los mismos módulos que usa el juego (import map).
  await ev(`(async()=>{
   const [T,{actor,blocked},{lista},{altura}]=await Promise.all([import('./three.module.min.js'),import('./control.js'),import('./personajes.js'),import('./relieve.js')])
   const rayo=new T.Raycaster()
   window.__p={T,actor,blocked,lista,altura,rayo}
   return lista.length})()`)
  for(const t of tomas){
   const r=await ev(`(()=>{
    const {actor,blocked,lista,altura}=window.__p,t=${JSON.stringify(t)}
    const qs=lista.filter(q=>Math.hypot(q.x-t.x,q.z-t.z)<.05)
    // Solo uno visible en el mismo punto: el primero que no sea el del ajiaco
    qs.forEach((q,i)=>{q.activo=()=>i===(t.indice??0)})
    for(const q of lista)if(!qs.includes(q)&&Math.hypot(q.x-t.x,q.z-t.z)<8)q.activo=()=>false
    const d=t.dist??3.2
    let mejor=null
    for(let k=0;k<16;k++){
     const th=(t.lado??0)+Math.PI/8*Math.ceil(k/2)*(k%2?1:-1)
     const x=t.x+Math.sin(th)*d,z=t.z-Math.cos(th)*d
     let libre=!blocked(x,z,.3,null,false)
     for(let f=.2;f<.9&&libre;f+=.1)if(blocked(t.x+(x-t.x)*f,t.z+(z-t.z)*f,.05,null,false))libre=false
     if(libre){mejor={x,z};break}
    }
    mejor??={x:t.x+Math.sin(t.lado??0)*d,z:t.z-Math.cos(t.lado??0)*d}
    actor.x=mejor.x;actor.z=mejor.z;actor.a=Math.atan2(t.x-mejor.x,-(t.z-mejor.z));actor.pitch=t.alto??-.4
    return JSON.stringify(mejor)})()`)
   await sleep(+process.env.PAUSA||5000)
   const medida=await ev(`(()=>{
    const {T,lista,altura,rayo,actor}=window.__p,t=${JSON.stringify(t)}
    actor.a=Math.atan2(t.x-actor.x,-(t.z-actor.z))
    const q=lista.filter(q=>Math.hypot(q.x-t.x,q.z-t.z)<.05)[t.indice??0]
    if(!q)return 'sin personaje'
    const escena=q.g.parent,y0=altura(q.x,q.z)
    const salida={nombre:q.nombre,modelo:q.modelo,terreno:+y0.toFixed(3),usado:+(q.g.position.y-y0).toFixed(3),cargado:!!q.cuerpo}
    // Superficie real: rayos hacia abajo alrededor de los pies, sin personas ni marcas.
    const mallas=[],caja=new T.Box3(),punto=new T.Vector3(q.x,y0,q.z)
    escena.traverseVisible(o=>{
     if(!o.isMesh||o.isSkinnedMesh||o.material?.transparent||q.g.getObjectById(o.id))return
     if(!o.geometry.boundingBox)o.geometry.computeBoundingBox()
     caja.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld)
     if(caja.min.x<q.x+.5&&caja.max.x>q.x-.5&&caja.min.z<q.z+.5&&caja.max.z>q.z-.5&&caja.min.y<y0+2.5)mallas.push(o)
    })
    const alturas=[]
    for(const [dx,dz] of [[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]]){
     rayo.set(new T.Vector3(q.x+dx,y0+2.5,q.z+dz),new T.Vector3(0,-1,0));rayo.far=4
     let mejor=null
     for(const o of mallas){try{for(const h of rayo.intersectObject(o,false))if(!mejor||h.distance<mejor.distance)mejor=h}catch{}}
     alturas.push(mejor?+(mejor.point.y-y0).toFixed(3)+':'+(mejor.object.name||mejor.object.material?.name||'?').slice(0,14):null)
    }
    salida.superficie=alturas
    if(q.cuerpo){
     q.cuerpo.updateMatrixWorld(true)
     let min=Infinity
     const v=new T.Vector3()
     q.cuerpo.traverse(o=>{if(!o.isSkinnedMesh)return
      const pos=o.geometry.attributes.position
      for(let i=0;i<pos.count;i+=3){o.getVertexPosition(i,v);v.applyMatrix4(o.matrixWorld);min=Math.min(min,v.y)}})
     salida.suela=+(min-y0).toFixed(3)
     let max=-Infinity
     q.cuerpo.traverse(o=>{if(!o.isSkinnedMesh)return
      const pos=o.geometry.attributes.position
      for(let i=0;i<pos.count;i+=3){o.getVertexPosition(i,v);v.applyMatrix4(o.matrixWorld);max=Math.max(max,v.y)}})
     salida.estatura=+(max-min).toFixed(3)
    }
    return JSON.stringify(salida)})()`)
   console.log(t.nombre,r,medida)
   // js: código con q a mano (p. ej. forzar el párpado). orbita: radianes que
   // el jugador rodea al personaje entre cuadros, mirándolo.
   if(t.js)console.log(await ev(`(()=>{const {lista}=window.__p,t=${JSON.stringify(t)},q=lista.filter(q=>Math.hypot(q.x-t.x,q.z-t.z)<.05)[t.indice??0];${t.js}})()`))
   const n=t.cuadros||1
   for(let i=0;i<n;i++){
    if(i)await sleep(t.cada||400)
    // enCuadro: {"n":"código"} corre antes del cuadro n (con q a mano).
    if(t.enCuadro?.[i])console.log(await ev(`(()=>{const {lista}=window.__p,t=${JSON.stringify(t)},q=lista.filter(q=>Math.hypot(q.x-t.x,q.z-t.z)<.05)[t.indice??0];${t.enCuadro[i]}})()`))
    if(t.orbita&&i)await ev(`(()=>{const {actor}=window.__p,t=${JSON.stringify(t)}
     const dx=actor.x-t.x,dz=actor.z-t.z,r=Math.hypot(dx,dz),b=Math.atan2(dx,dz)+t.orbita
     actor.x=t.x+r*Math.sin(b);actor.z=t.z+r*Math.cos(b);actor.a=Math.atan2(t.x-actor.x,-(t.z-actor.z))})()`)
    const s=await send('Page.captureScreenshot',{format:'png'})
    writeFileSync(`${carpeta}/${t.nombre}-${sufijo}${n>1?'-'+String(i).padStart(2,'0'):''}.png`,Buffer.from(s.result.data,'base64'))
   }
  }
  console.log('errores:',JSON.stringify([...new Set(errores)].slice(0,8)))
  ws.close()
 }finally{chrome.kill();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}}
}
for(const z of plan)await zona(z)
