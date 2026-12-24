// Secuencia y cinemática de un peatón en el juego real, con tiempo virtual.
// Uso: node source/personas/secuencia_peaton.mjs <salida> [calle] [modo]
//   salida: carpeta; deja costado-NN.png, frente-NN.png, tiras y medidas.json
//   calle: x,z,ángulo,inclinación del jugador (por omisión el andén de la 16)
//   modo: caminar (por omisión) o parado
// Variables: CUADROS=16, LADO=1|-1 (lado de la vista de costado), DIST=5.2 y FOV=24 de la cámara, VIEJAS=1 (?personas=viejas), CUAL=realista|viejo|todos,
// URL=http://127.0.0.1:8771/dist/, SIN_FOTOS=1 sólo mide.
// El requestAnimationFrame de la página queda retenido: cada cuadro avanza un
// dt fijo y la foto se toma con una cámara propia que sigue al peatón.
import {spawn,execFileSync} from 'node:child_process'
import {rmSync,writeFileSync,mkdirSync,mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

// Mide un grupo de peatón. Se evalúa dentro de la página (toString).
export function medirPose(T,g){
 const h=n=>g.getObjectByName(n),w=o=>o.getWorldPosition(new T.Vector3())
 const ry=g.rotation.y,f=new T.Vector3(Math.sin(ry),0,Math.cos(ry)),r=new T.Vector3(Math.cos(ry),0,-Math.sin(ry)),Y=new T.Vector3(0,1,0)
 const s=g.scale.y,base=g.position.y,gr=180/Math.PI
 const sag=v=>Math.atan2(v.dot(f),-v.dot(Y))*gr
 const ang=(a,b)=>a.angleTo(b)*gr
 const P={}
 for(const n of ['Hips','Neck','Head','Chest'])P[n]=w(h(n))
 const lado={}
 for(const L of ['L','R']){
  const H=w(h('UpperLeg_'+L)),K=w(h('LowerLeg_'+L)),A=w(h('Foot_'+L))
  const S=w(h('UpperArm_'+L)),E=w(h('LowerArm_'+L)),M=w(h('Hand_'+L))
  const tib=h('LowerLeg_'+L).position,pie=h('Foot_'+L).position
  const reposoMuslo=Math.atan2(tib.z,-tib.y)*gr,reposoTibia=Math.atan2(pie.z,-pie.y)*gr
  const muslo=sag(K.clone().sub(H)),tibia=sag(A.clone().sub(K))
  // Pelvis: eje arriba del hueso Hips proyectado en el plano sagital.
  const q=h('Hips').getWorldQuaternion(new T.Quaternion()),arriba=new T.Vector3(0,1,0).applyQuaternion(q)
  const pelvis=Math.atan2(arriba.dot(f),arriba.dot(Y))*gr
  const qp=h('Foot_'+L).getWorldQuaternion(new T.Quaternion()),adelante=new T.Vector3(0,0,1).applyQuaternion(qp)
  const cabeceo=Math.atan2(adelante.dot(Y),adelante.dot(f))*gr
  lado[L]={H,K,A,S,E,M,
   // Cadera respecto de la pelvis; rodilla y tobillo descuentan el reposo del rig.
   cadera:muslo+pelvis,muslo,
   rodilla:muslo-tibia-(reposoMuslo-reposoTibia),
   tobillo:cabeceo-(tibia-reposoTibia),
   hombro:sag(E.clone().sub(S)),
   codo:ang(E.clone().sub(S),M.clone().sub(E)),
   tobilloY:A.y-base}
 }
 const dif=(a,b)=>a.clone().sub(b)
 const hombros=dif(lado.L.S,lado.R.S),caderas=dif(lado.L.H,lado.R.H)
 const tronco=dif(P.Neck,P.Hips)
 return {
  t:performance.now(),x:g.position.x,z:g.position.z,ry,suelo:base,escala:s,
  caderaY:P.Hips.y-base,cabezaY:P.Head.y-base,
  inclinacion:Math.atan2(tronco.dot(f),tronco.dot(Y))*gr,
  lateral:Math.atan2(tronco.dot(r),tronco.dot(Y))*gr,
  giroHombros:Math.atan2(hombros.dot(f),hombros.dot(r))*gr,
  giroPelvis:Math.atan2(caderas.dot(f),caderas.dot(r))*gr,
  caidaPelvis:Math.atan2(caderas.dot(Y),caderas.dot(r))*gr,
  pelvisX:P.Hips.clone().sub(g.position).dot(r),
  piernas:Object.fromEntries(['L','R'].map(L=>{
   const l=lado[L]
   return [L,{cadera:l.cadera,rodilla:l.rodilla,tobillo:l.tobillo,hombro:l.hombro,codo:l.codo,
    tobilloY:l.tobilloY,A:[l.A.x,l.A.y,l.A.z]}]
  })),
  // Talón y punta en mundo: pivotes del IK de peatón (-.076 / .195) a la altura de la suela.
  apoyos:['L','R'].map(L=>{
   const pie=h('Foot_'+L),alto=g.userData.suelaPie??.0865
   return [[0,-alto,-.076],[0,-alto,.195]].map(([x,y,z])=>{const p=pie.localToWorld(new T.Vector3(x,y,z));return [p.x,p.y-base,p.z]})
  })
 }
}

// Resume la serie: ciclo por apoyos de talón, rangos por ciclo y patinaje.
export function resumir(serie){
 const n=serie.length,dt=(serie[n-1].t-serie[0].t)/(n-1)/1000
 const res={cuadros:n,dt}
 const media=a=>a.reduce((s,v)=>s+v,0)/a.length
 const avance=Math.hypot(serie[n-1].x-serie[0].x,serie[n-1].z-serie[0].z)
 res.velocidad=avance/((n-1)*dt)
 // Apoyo: el punto más bajo del pie a menos de 4 mm de su mínimo.
 const apoyo=(c,i)=>Math.min(c.apoyos[i][0][1],c.apoyos[i][1][1])
 const bajo=i=>Math.min(...serie.map(c=>apoyo(c,i)))
 const golpes=[]
 for(const i of [0,1]){
  const m=bajo(i),en=serie.map(c=>apoyo(c,i)<m+.004)
  for(let k=1;k<n;k++)if(en[k]&&!en[k-1])golpes.push({i,k})
  res['apoyo'+'LR'[i]]=en.filter(Boolean).length/n
  // Patinaje: desplazamiento horizontal del punto de apoyo más quieto.
  let total=0,tramos=0,peor=0,acum=0
  for(let k=1;k<n;k++){
   if(!(en[k]&&en[k-1])){if(acum){peor=Math.max(peor,acum);tramos++;total+=acum;acum=0}continue}
   let d=Infinity
   for(const j of [0,1]){
    const a=serie[k-1].apoyos[i][j],b=serie[k].apoyos[i][j]
    if(b[1]<m+.004)d=Math.min(d,Math.hypot(b[0]-a[0],b[2]-a[2]))
   }
   if(d<Infinity)acum+=d
  }
  if(acum){peor=Math.max(peor,acum);tramos++;total+=acum}
  res['patinaje'+'LR'[i]]={mediaCm:tramos?100*total/tramos:0,peorCm:100*peor}
 }
 const izq=golpes.filter(g=>g.i===0).map(g=>g.k)
 if(izq.length>=2){
  const periodos=izq.slice(1).map((k,j)=>(k-izq[j])*dt)
  res.periodo=media(periodos)
  res.cadencia=120/res.periodo
  res.zancada=res.velocidad*res.periodo
  res.paso=res.zancada/2
  const a=izq[0],b=izq.at(-1),ciclo=serie.slice(a,b+1)
  const rango=(k,fn)=>{const v=ciclo.map(fn);return [Math.min(...v),Math.max(...v)]}
  for(const L of ['L','R'])for(const k of ['cadera','rodilla','tobillo','hombro','codo'])
   res[k+L]=rango(k,c=>c.piernas[L][k])
  for(const k of ['caderaY','cabezaY','inclinacion','giroHombros','giroPelvis','caidaPelvis','lateral'])res[k]=rango(k,c=>c[k])
  // Rodilla en la respuesta a la carga: máximo en el 20 % que sigue al apoyo.
  const carga=Math.round(.2*res.periodo/dt)
  res.rodillaCarga=media(izq.slice(0,-1).map(k=>Math.max(...serie.slice(k,k+carga).map(c=>c.piernas.L.rodilla))))
 }
 return res
}

const principal=import.meta.url===`file://${process.argv[1]}`
if(principal){
 const [salida,calle='5.6,-178,0,0.02',modo='caminar']=process.argv.slice(2)
 mkdirSync(salida,{recursive:true})
 const cuadros=+process.env.CUADROS||16
 const url=(process.env.URL||'http://127.0.0.1:8771/dist/')+`?calidad=maxima&calle=${calle}`+(process.env.VIEJAS?'&personas=viejas':'')
 const port=9850+Math.floor(Math.random()*90),perfil=mkdtempSync(tmpdir()+'/secuencia-')
 const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+perfil,'--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--window-size='+(process.env.WIN||'720,900'),'--no-first-run','about:blank'],{stdio:'ignore'})
 const sleep=ms=>new Promise(r=>setTimeout(r,ms))
 try{
  let info
  for(let i=0;i<60;i++){await sleep(500);try{info=await (await fetch(`http://127.0.0.1:${port}/json`)).json();if(info.find(t=>t.type==='page'))break}catch{}}
  const ws=new WebSocket(info.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
  let id=0;const wait=new Map(),errores=[]
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&wait.has(m.id)){wait.get(m.id)(m);wait.delete(m.id)}
   if(m.method==='Runtime.exceptionThrown')errores.push(m.params.exceptionDetails.exception?.description?.slice(0,400))
   if(m.method==='Runtime.consoleAPICalled'&&(m.params.type==='error'||m.params.type==='warning'))errores.push(m.params.args.map(a=>a.value||a.description).join(' ').slice(0,400))}
  const send=(method,params={})=>new Promise(r=>{const i=++id;wait.set(i,r);ws.send(JSON.stringify({id:i,method,params}))})
  const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.result?.exceptionDetails)throw Error(JSON.stringify(r.result.exceptionDetails).slice(0,800));return r.result?.result?.value}
  await send('Page.enable');await send('Runtime.enable')
  // Reloj retenido: congelar() guarda los callbacks; avanzar(dt) los corre con t+dt.
  await send('Page.addScriptToEvaluateOnNewDocument',{source:`(()=>{
   const raf=window.requestAnimationFrame.bind(window);let cola=[],retenido=false,ultimo=0
   window.requestAnimationFrame=cb=>{if(retenido){cola.push(cb);return 0}return raf(t=>{ultimo=t;cb(t)})}
   window.__reloj={congelar(){retenido=true},async avanzar(dt){ultimo+=dt*1000;const c=cola;cola=[];for(const f of c)f(ultimo);await new Promise(r=>raf(()=>r()))},get t(){return ultimo}}
  })()`})
  await send('Page.navigate',{url})
  for(let i=0;i<150;i++){await sleep(1000);if(await ev(`document.querySelector('#loading')?.hidden===true`))break}
  await sleep(+process.env.ESPERA||9000)
  await ev(`for(const e of document.body.children)if(e.id!=='game'&&e.tagName!=='CANVAS')e.style.visibility='hidden'`)
  await ev(`(async()=>{
   const R=await import('./render.js'),T=R.T
   window.__medirPose=${medirPose.toString()}
   window.__R=R
   __reloj.congelar()
   return true})()`)
  // Elegir peatón: el más cercano que cumpla el modo y la clase pedida.
  const cual=process.env.CUAL||'realista'
  const elegido=await ev(`(async()=>{
   const R=__R,T=R.T,inicial=new Map()
   const grupos=()=>{const a=[];R.scene.traverse(o=>{if(o.userData?.peaton&&o.visible)a.push(o)});return a}
   for(const g of grupos())inicial.set(g,g.position.clone())
   for(let i=0;i<20;i++)await __reloj.avanzar(1/60)
   const cam=R.camera.position
   const lista=grupos().filter(g=>inicial.has(g)).map(g=>{
    const tib=g.getObjectByName('LowerLeg_L').position
    return {g,realista:tib.length()<.395,vel:g.position.distanceTo(inicial.get(g))/(20/60),d:g.position.distanceTo(cam)}
   }).filter(e=>('${modo}'==='parado'?e.vel<.05:e.vel>.6)&&('${cual}'==='todos'||('${cual}'==='realista')===e.realista)).sort((a,b)=>a.d-b.d)
   if(!lista.length)return null
   window.__g=lista[0].g
   return {n:lista.length,realista:lista[0].realista,vel:lista[0].vel,d:lista[0].d,x:__g.position.x,z:__g.position.z,escala:__g.scale.toArray()}
  })()`)
  console.log('elegido',JSON.stringify(elegido))
  if(!elegido)throw Error('sin peatón '+modo+' '+cual)
  // Altura del tobillo en reposo: la del IK (Hips+UpperLeg+LowerLeg+Foot).
  // Se lee de la matriz inversa de enlace, porque el clip mueve Hips.
  await ev(`(()=>{const g=__g,T=__R.T,piel=g.getObjectByProperty('isSkinnedMesh',true).skeleton
   const i=piel.bones.findIndex(b=>b.name==='Foot_L')
   g.userData.suelaPie=new T.Matrix4().copy(piel.boneInverses[i]).invert().elements[13]})()`)
  // Serie a 60 Hz para las medidas.
  const segundos=modo==='parado'?8:3.6
  const serie=await ev(`(async()=>{const s=[];for(let i=0;i<${Math.round(segundos*60)};i++){await __reloj.avanzar(1/60);__g.updateMatrixWorld(true);const m=__medirPose(__R.T,__g);m.t=__reloj.t;s.push(m)}return s})()`)
  const res=resumir(serie)
  if(modo==='parado'){
   const rango=k=>{const v=serie.map(c=>typeof k==='function'?k(c):c[k]);return [Math.min(...v),Math.max(...v)]}
   res.parado={caderaY:rango('caderaY'),cabezaY:rango('cabezaY'),pelvisX:rango('pelvisX'),caidaPelvis:rango('caidaPelvis'),
    inclinacion:rango('inclinacion'),giroHombros:rango('giroHombros'),
    rodillaL:rango(c=>c.piernas.L.rodilla),rodillaR:rango(c=>c.piernas.R.rodilla),
    tobilloL:rango(c=>c.piernas.L.tobilloY),
    pieL_cm:100*Math.max(...serie.map(c=>Math.hypot(c.piernas.L.A[0]-serie[0].piernas.L.A[0],c.piernas.L.A[2]-serie[0].piernas.L.A[2]))),
    pieR_cm:100*Math.max(...serie.map(c=>Math.hypot(c.piernas.R.A[0]-serie[0].piernas.R.A[0],c.piernas.R.A[2]-serie[0].piernas.R.A[2]))),
    pieAlto_cm:100*Math.max(...serie.map(c=>Math.max(Math.abs(c.apoyos[0][0][1]),Math.abs(c.apoyos[1][0][1])))),
    hombroL:rango(c=>c.piernas.L.hombro),codoL:rango(c=>c.piernas.L.codo)}
  }
  writeFileSync(join(salida,'medidas.json'),JSON.stringify({elegido,resumen:res,serie},null,0))
  console.log(JSON.stringify(res,(k,v)=>typeof v==='number'?+v.toFixed(3):v,1))
  if(!process.env.SIN_FOTOS){
   const periodo=modo==='parado'?4:(res.periodo||1.15)
   const dt=periodo/cuadros
   for(let k=0;k<cuadros;k++){
    await ev(`__reloj.avanzar(${dt})`)
    for(const [vista,nombre] of [['costado','costado'],['frente','frente']]){
     await ev(`(()=>{const R=__R,T=R.T,c=R.camera,g=__g
      const ry=g.rotation.y,f=new T.Vector3(Math.sin(ry),0,Math.cos(ry)),r=new T.Vector3(Math.cos(ry),0,-Math.sin(ry))
      const centro=g.position.clone().add(new T.Vector3(0,.9*g.scale.y,0))
      const guardado={p:c.position.clone(),q:c.quaternion.clone(),fov:c.fov}
      // De costado, del lado de la cámara del juego (la calle); de frente, delante del peatón.
      const lado=${+process.env.LADO||0}||Math.sign(guardado.p.clone().sub(g.position).dot(r))||1
      c.position.copy(centro).addScaledVector('${vista}'==='costado'?r:f,('${vista}'==='costado'?lado:1)*${+process.env.DIST||5.2})
      c.fov=${+process.env.FOV||24};c.updateProjectionMatrix();c.lookAt(centro);c.updateMatrixWorld()
      R.draw();R.draw()
      c.position.copy(guardado.p);c.quaternion.copy(guardado.q);c.fov=guardado.fov;c.updateProjectionMatrix()
     })()`)
     await sleep(120)
     const r=await send('Page.captureScreenshot',{format:'png'})
     writeFileSync(join(salida,`${nombre}-${String(k).padStart(2,'0')}.png`),Buffer.from(r.result.data,'base64'))
    }
   }
   // Tiras: recorte central y mosaico en una fila por vista.
   for(const vista of ['costado','frente']){
    try{execFileSync('/opt/homebrew/bin/ffmpeg',['-y','-loglevel','error','-framerate','1','-i',join(salida,vista+'-%02d.png'),
     '-vf',`crop=iw*0.5:ih*0.92:iw*0.25:ih*0.04,scale=-2:420,tile=${cuadros}x1`,'-frames:v','1',join(salida,'tira-'+vista+'.png')])}catch(e){console.warn('ffmpeg',e.message)}
   }
  }
  console.log('errores:',JSON.stringify([...new Set(errores)].slice(0,8)))
  ws.close()
 }finally{chrome.kill();await sleep(300);try{rmSync(perfil,{recursive:true,force:true})}catch{}}
}
