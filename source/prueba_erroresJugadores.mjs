// Errores que dejaban por fuera a jugadores reales, 27-dic-2026. node source/prueba_erroresJugadores.mjs
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
const leer=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8')

// Navegadores viejos: lo que pone index.html antes de los módulos hace lo mismo que lo del navegador.
{
 // Lo primero que corre, y sin descargar nada aparte: un archivo que no llegue dejaba la carga quieta para siempre.
 const [compatible,copia]=['index.html','en.html'].map(p=>{
  const guiones=[...leer(p).matchAll(/<script(?![^>]*json)(?![^>]*importmap)([^>]*)>([\s\S]*?)<\/script>/g)]
  // El primero saca el juego de las páginas ajenas (prueba_fuera.mjs).
  assert(/fuera\.html/.test(guiones[0][2])&&!/import/.test(guiones.shift()[2]),p)
  // El del encabezado sólo pide desde ya las texturas del suelo (texturasCelular.js).
  assert.deepEqual(guiones.map(g=>g[1].split(' onerror')[0]),['','','',' type="module"'],p);assert(/rel='preload'/.test(guiones[0][2]),p)
  assert(!/import/.test(guiones[0][2]+guiones[1][2]),p);return guiones[1][2]
 })
 assert.equal(copia,compatible)
 const nuevas=['findLast','findLastIndex','toReversed','toSorted','toSpliced']
 const viejo=runInNewContext(`for(const n of ${JSON.stringify(nuevas)})delete Array.prototype[n]
  ;({Array,AbortSignal:class{},AbortController,DOMException,setTimeout})`,{AbortController,DOMException,setTimeout})
 assert(nuevas.every(n=>!viejo.Array.prototype[n]))
 Function('Array','AbortSignal','AbortController','DOMException','setTimeout',compatible)(viejo.Array,viejo.AbortSignal,AbortController,DOMException,setTimeout)
 const casos=[['findLast',v=>v<3],['findLastIndex',v=>v<3],['findLast',v=>v>9],['findLastIndex',v=>v>9],['toReversed'],['toSorted'],['toSorted',(a,b)=>b-a],['toSpliced',1,2,7,8]]
 for(const [n,...a] of casos){
  const l=[3,1,2,5],q=viejo.Array.from(l),r=viejo.Array.prototype[n].call(q,...a)
  assert.equal(JSON.stringify(r),JSON.stringify(l[n](...a)),n)
  assert.equal(JSON.stringify(q),JSON.stringify(l),n+' cambió la lista original')
 }
 assert.deepEqual(Object.keys(viejo.Array.prototype),[],'no salen al recorrer con for…in')
 const s=viejo.AbortSignal.timeout(5);await new Promise(r=>setTimeout(r,30))
 assert(s.aborted&&s.reason.name==='TimeoutError')

 // Los obreros no pasan por index.html: no pueden usar estas funciones.
 const usa=/\.(?:findLast|findLastIndex|toReversed|toSorted|toSpliced)\(|AbortSignal\.timeout/
 const vistos=new Set(),obrero=f=>{
  if(vistos.has(f))return;vistos.add(f)
  const t=leer(f);assert(!usa.test(t),f+' corre en un obrero y usa funciones que faltan en navegadores viejos')
  for(const [,m] of t.matchAll(/^import[^'"]*['"]\.\/([\w.]+)/gm))if(!m.startsWith('three'))obrero(m)
 }
 obrero('obrero.js');obrero('coupe.js')
 // Otras aún más nuevas, sin respaldo.
 for(const f of readdirSync(new URL('../dist/',import.meta.url)))if(f.endsWith('.js')&&!f.startsWith('three'))
  assert(!/Object\.groupBy|Map\.groupBy|Array\.fromAsync|Promise\.(?:withResolvers|try)\(|AbortSignal\.any\(|Iterator\.from\(/.test(leer(f)),f+': falta respaldo en index.html')
}

// Con el ratón capturado el navegador no deja seguir el dedo: el botón igual responde y se suelta.
{
 const oyentes={},g=globalThis,antes=[g.addEventListener,g.removeEventListener]
 g.addEventListener=(t,f)=>(oyentes[t]??=new Set()).add(f);g.removeEventListener=(t,f)=>oyentes[t]?.delete(f)
 const {seguirDedo}=await import('../dist/dedo.js')
 let suelto=0,quien;const total=()=>Object.values(oyentes).reduce((s,q)=>s+q.size,0)
 // Safari de iPhone: si el sistema cancela el toque apenas empieza, manda pointercancel pero nunca lostpointercapture. El gas
 // se quedaba hundido y no dejaba frenar.
 for(const fin of ['pointercancel','pointerup']){
  const j=leer('juego.js'),i=j.indexOf("for(let [id,code] of [['go'"),pedal=j.slice(i,j.indexOf('\n}\n',i)+3)
  const botones={},$=s=>botones[s]??={clases:new Set(),classList:{add(c){botones[s].clases.add(c)},remove(c){botones[s].clases.delete(c)}},setPointerCapture(){}}
  const keys=Function('$','seguirDedo','const keys={};'+pedal+';return keys')($,seguirDedo)
  for(let n=1;n<=5;n++){
   botones['#go'].onpointerdown({pointerId:n});assert.equal(keys.KeyW,true);assert(botones['#go'].clases.has('held'))
   for(const f of [...oyentes[fin]??[]])f({type:fin,pointerId:n})
   assert.equal(keys.KeyW,false,'el gas quedó pegado con '+fin);assert(!botones['#go'].clases.has('held'))
  }
  botones['#back'].onpointerdown({pointerId:9});assert(keys.KeyS&&!keys.KeyW,'frena sin tener que tocar el gas')
  for(const f of [...oyentes[fin]])f({type:fin,pointerId:9})
  assert.equal(total(),0,'no quedan oyentes')
 }
 seguirDedo({setPointerCapture(){throw new DOMException('','InvalidStateError')}},7,e=>{suelto++;quien=e.pointerId})
 for(const f of [...oyentes.pointerup])f({pointerId:3});assert.equal(suelto,0,'otro dedo no lo suelta')
 for(const f of [...oyentes.pointerup])f({pointerId:7});assert.equal(suelto,1);assert.equal(quien,7);assert.equal(total(),0)
 ;[g.addEventListener,g.removeEventListener]=antes
 for(const f of ['juego.js','accion.js','mirada.js','mapa.js'])assert(!leer(f).includes('.setPointerCapture('),f)

 // Dos dedos en la palanca, con el seguimiento del navegador y sin él: manda el último, y soltar el primero no lo frena.
 const j=leer('juego.js'),trozo=j.slice(j.indexOf("const pad=$('#pad')"),j.indexOf("for(let [id,code] of [['go'"))
 for(const niega of [false,true]){
  const sueltan=[],pad={getBoundingClientRect:()=>({x:0,y:0,width:100,height:100})}
  const estado=Function('$','seguirDedo','addEventListener','max','hypot','let stick=null,fwd=0,right=0\n'+trozo+'\nreturn ()=>[stick,fwd,right]')(
   s=>s==='#pad'?pad:{style:{}},(el,id,soltar)=>{if(niega)sueltan.push([id,soltar])},()=>{},Math.max,Math.hypot)
  const soltar=id=>niega?sueltan.find(q=>q[0]===id)[1]({pointerId:id}):pad.onlostpointercapture({pointerId:id})
  pad.onpointerdown({pointerId:1,clientX:50,clientY:0});pad.onpointerdown({pointerId:2,clientX:50,clientY:0})
  assert.deepEqual(estado(),[2,1,0]);soltar(1);assert.deepEqual(estado(),[2,1,0],'el primer dedo frenó al segundo')
  soltar(2);assert.deepEqual(estado().map(v=>v&&Math.abs(v)),[null,0,0])
 }
}

// Con el almacenamiento bloqueado, el juego abre.
{
 const llaves=['localStorage','sessionStorage'],antes=llaves.map(k=>Object.getOwnPropertyDescriptor(globalThis,k))
 for(const k of llaves)Object.defineProperty(globalThis,k,{configurable:true,get(){throw new DOMException('Access is denied','SecurityError')}})
 try{
  const {ritmo}=await import('../dist/nivelGrafico.js'),{otraVez}=await import('../dist/graficos.js')
  assert.equal(ritmo().paso,0);assert.equal(otraVez(),false,'sin dónde anotar no se recarga')
 }finally{llaves.forEach((k,i)=>antes[i]?Object.defineProperty(globalThis,k,antes[i]):delete globalThis[k])}
}

// Tras una caída de los gráficos se esperan los dos minutos que Chrome los niega, una sola vez, y después toca al jugador.
{
 const g=globalThis,llaves=['localStorage','sessionStorage','location','navigator','addEventListener','setTimeout'],antes=llaves.map(k=>Object.getOwnPropertyDescriptor(g,k)),reloj=Date.now
 const {anotarCaida,esperarGraficos}=await import('../dist/graficos.js')
 let ahora=1e12,cola=[],recargas=0,linea=true,oyentes=[],dicho=[]
 const caja=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem(k,v){m.set(k,String(v))}}}
 const poner=(k,value)=>Object.defineProperty(g,k,{configurable:true,writable:true,value})
 const avisar=s=>dicho.push(s),nueva=()=>{poner('sessionStorage',caja());dicho=[];recargas=0;cola=[];oyentes=[]}
 const correr=seg=>{for(let i=0;i<seg;i++){ahora+=1000;const q=cola;cola=[];q.forEach(f=>f())}}
 try{
  poner('localStorage',caja());poner('location',{reload(){recargas++}});poner('navigator',{get onLine(){return linea}})
  poner('addEventListener',(t,f)=>{assert.equal(t,'online');oyentes.push(f)});poner('setTimeout',f=>cola.push(f));Date.now=()=>ahora
  nueva();assert.equal(esperarGraficos(avisar),false,'sin caída, el aviso de siempre')
  anotarCaida();ahora+=1500;assert.equal(esperarGraficos(avisar),true);assert.equal(dicho[0],129)
  // Otra pestaña se cae a mitad de la cuenta: el plazo no se mueve.
  correr(100);anotarCaida();correr(27);assert.deepEqual([dicho.at(-1),recargas],[2,0]);correr(2);assert.equal(recargas,1);assert.equal(cola.length,0)
  assert(dicho.every((s,i)=>!i||s<dicho[i-1]),'la cuenta sólo baja')
  // Se vuelve a caer, o se los siguen negando: ya no espera más, y no se recarga sola.
  dicho=[];anotarCaida();assert.equal(esperarGraficos(avisar),true);assert.deepEqual([dicho,cola.length,recargas],[[0],0,1])
  nueva();ahora+=140000;assert.equal(esperarGraficos(avisar),true);assert.deepEqual([dicho,cola.length],[[0],0],'pasados los dos minutos')
  ahora+=1800000;assert.equal(esperarGraficos(avisar),false,'una caída vieja no cuenta')
  anotarCaida();ahora-=9;assert.equal(esperarGraficos(avisar),false,'un reloj atrasado no deja esperando');ahora+=9
  // Sin internet no recarga: espera a que vuelva.
  nueva();linea=false;esperarGraficos(avisar);correr(131);assert.deepEqual([recargas,dicho.at(-1),oyentes.length],[0,0,1]);linea=true;oyentes[0]();assert.equal(recargas,1)
  // Sin dónde anotar la espera no se recarga.
  poner('sessionStorage',undefined);dicho=[];cola=[];assert.equal(esperarGraficos(avisar),true);assert.deepEqual([dicho,cola.length],[[0],0])
  poner('localStorage',undefined);assert.equal(esperarGraficos(avisar),false)
 }finally{Date.now=reloj;llaves.forEach((k,i)=>antes[i]?Object.defineProperty(g,k,antes[i]):delete g[k])}
 for(const p of ['index.html','en.html'])assert.match(leer(p),/else conAviso\('',tr\('El navegador todavía/,p+': termina con el enlace de reintentar')
}

// Al publicar llegan módulos de dos versiones que no encajan: se vuelve a pedir la página cuatro veces, cada vez más tarde, aunque el que
// llegue cruzado sea de los primeros.
for(const p of ['index.html','en.html']){
 const t=leer(p),i=t.indexOf('globalThis.cruce='),codigo=t.slice(i,t.indexOf('</script>',i)).replace('globalThis.cruce=','const cruce=')
 const abrir=(caja,{linea=true,red=true}={})=>{
  const m={recargas:0,citas:[],oyente:null,letrero:{}},poner=(f,ms)=>m.citas.push([f,ms])
  m.cruce=Function('sessionStorage','location','navigator','fetch','setTimeout','addEventListener','document',codigo+'\nreturn cruce')(caja,{reload(){m.recargas++}},{onLine:linea,language:'es-CO'},
   ()=>({then:(bien,mal)=>red?bien():mal()}),poner,(que,f)=>{if(que==='error')m.oyente=f},{querySelector:()=>m.letrero})
  return m
 }
 const caja=(m=new Map())=>({getItem:k=>m.get(k)??null,setItem(k,v){m.set(k,String(v))}}),nada=()=>{}
 const cruces=["The requested module './a.js' does not provide an export named 'b'","The requested module './a.js' doesn't provide an export named: 'b'","Importing binding name 'b' is not found.",'Importing a module script failed.','Failed to fetch dynamically imported module: http://x/a.js','error loading dynamically imported module: http://x/a.js']
 const guardado=caja(),esperas=[]
 for(let k=0;k<4;k++){const m=abrir(guardado);assert.equal(m.cruce.volver(Error(cruces[k]),nada),true);esperas.push(m.citas[0][1]);m.citas[0][0]();assert.equal(m.recargas,1)}
 assert.ok(esperas.every((x,k)=>!k||x>esperas[k-1])&&esperas.reduce((a,b)=>a+b)>=50000,'las esperas pasan del minuto que tarda en publicarse, con lo que tarda cada carga')
 // Agotados los cuatro, avisa y no recarga, aunque cada carga haya tardado minutos; tras diez y pico sin intentar, la cuenta empieza de nuevo.
 {const m=abrir(guardado);let fin=0;assert.equal(m.cruce.volver(Error(cruces[0]),nada,()=>fin++),true);assert.deepEqual([fin,m.citas.length],[1,0],'no da vueltas sin fin')}
 {
  const reloj=Date.now,lento=caja();let ahora=1e12,veces=0,fin=0;Date.now=()=>ahora
  try{
   for(let k=0;k<7;k++){const m=abrir(lento);m.cruce.volver(Error(cruces[0]),nada,()=>fin++);veces+=m.citas.length;ahora+=200000}
   assert.deepEqual([veces,fin],[4,3],'con cargas lentas también para');ahora+=2e6
   const m=abrir(lento);m.cruce.volver(Error(cruces[0]),nada);assert.equal(m.citas.length,1)
  }finally{Date.now=reloj}
 }
 for(const c of cruces)assert.equal(abrir(caja()).cruce.volver(Error(c),nada),true,c)
 for(const c of ['x is not a function','Se perdieron los gráficos'])assert.equal(abrir(caja()).cruce.volver(Error(c),nada),false,c)
 assert.equal(abrir(caja(),{linea:false}).cruce.volver(Error(cruces[0]),nada),false);assert.equal(abrir(undefined).cruce.volver(Error(cruces[0]),nada),false,'sin dónde anotar')
 {const m=abrir(caja(),{red:false});let fin=0;m.cruce.volver(Error(cruces[0]),nada,()=>fin++);m.citas[0][0]();assert.deepEqual([m.recargas,fin],[0,1],'sin servidor no recarga')}
 // Si ni el primer módulo corre, lo atiende la página; cuando ya arrancó, no.
 {const m=abrir(caja());m.oyente({message:'Uncaught SyntaxError: '+cruces[0]});assert.match(m.letrero.textContent,/Intentando otra vez/);assert.equal(m.citas.length,1);m.cruce.antes('module script');assert.equal(m.citas.length,1)}
 {const m=abrir(caja());m.cruce.arranco=true;m.oyente({message:cruces[0]});assert.equal(m.citas.length,0)}
 assert.match(t,/<script type="module" onerror="cruce\.antes/);assert.match(t,/cruce\.arranco=true/)
}

// Un corte corto de la red no tumba la carga de una persona; un 404 no se repite.
{
 const f=globalThis.fetch,espera=globalThis.setTimeout;let veces=0
 const codigo=leer('modelosPersonas.js'),i=codigo.indexOf('async function descargar('),descargar=(await import('../dist/turnos.js').then(({insistir})=>
  Function('insistir',codigo.slice(i,codigo.indexOf('\n}\n',i)+2).replaceAll('import.meta.url','"http://x/"')+';return descargar')(insistir)))
 globalThis.setTimeout=(g,ms,...a)=>espera(g,0,...a)
 try{
  globalThis.fetch=async()=>{if(++veces<3)throw TypeError('Failed to fetch');return new Response(new Uint8Array([4,2]))}
  assert.equal((await descargar('a','auto')).byteLength,2);assert.equal(veces,3)
  veces=0;globalThis.fetch=async()=>{veces++;return new Response('',{status:404})}
  await assert.rejects(descargar('a','auto'),/a 404/);assert.equal(veces,1)
  // Sin red, anticipar a alguien es un solo intento; quien insiste es el que lo necesita, y una sola ronda.
  const pedidos=[];globalThis.fetch=async(u,o)=>{pedidos.push(o.priority);throw TypeError('Failed to fetch')}
  const {anticiparPersona,modeloPersona}=await import('../dist/modelosPersonas.js')
  anticiparPersona('nadie');await assert.rejects(modeloPersona('nadie'),/Failed to fetch/)
  assert.deepEqual(pedidos,['low',...Array(5).fill('auto')])
 }finally{globalThis.fetch=f;globalThis.setTimeout=espera}
}

// Llegar por el mapa cancela la misión; volver a la casa con R o el botón, morir, ir donde un amigo o arrancar, no.
{
 const j=leer('juego.js'),tomar=(de,a)=>{const i=j.indexOf(de);assert(i>=0,de);return j.slice(i,j.indexOf(a,i)+a.length)}
 const codigo=tomar('async function viajar(','\n}\n')+tomar('const volver=()=>{','\n}\n')+'const porMapa='+tomar('(x,z,a,pitch,nombre,reinicio,tablero)=>{','tablero,true)}')
 const nada=()=>{},mudo=new Proxy(function(){},{get:(o,k)=>k===Symbol.toPrimitive?()=>0:k==='then'?undefined:mudo,apply:()=>mudo,set:()=>true})
 function partida(casa,llega=true){
  const r={mision:0,turno:0,dicho:[]},valores={
   mision:{fallar(){r.mision++}},camello:{fallar(){r.turno++}},say:t=>r.dicho.push(t),tr:t=>t,p:{x:0,z:0},traffic:[],blocked:()=>!llega,sin:Math.sin,cos:Math.cos,PI:Math.PI,console:{warn:nada},
   hogar:{cancelar:nada,llegada:()=>casa?{x:5,z:5,a:0,nombre:'Tu casa'}:null},zonaAlAzar:()=>({nombre:'Chicó'}),puntoEn:()=>[0,0],ciudad:{centrar:async()=>{}},piso:{preparar:async()=>{},instalar:nada,reiniciar:nada},traerAvioneta:nada,traerCupe:nada}
  const mundo=new Proxy(valores,{has:(o,k)=>k!=='Promise'&&k!=='Error'&&k!=='Object',get:(o,k)=>k===Symbol.unscopables?undefined:k in o?o[k]:mudo})
  return {r,...Function('mundo','with(mundo){let viajando=false,hood,uiTime,ultimoAuto;'+codigo+';return {viajar,volver,porMapa}}')(mundo)}
 }
 for(const casa of [true,false]){const q=partida(casa);await q.volver();assert.deepEqual([q.r.mision,q.r.turno],[0,1],casa?'R con casa canceló la misión':'R sin casa')}
 {const q=partida(true);await q.viajar(3,3,0,.13,'Amigo');assert.deepEqual([q.r.mision,q.r.turno],[0,1])}
 {const q=partida(true);await q.porMapa(3,3,0,.13,'Usaquén',false);assert.deepEqual([q.r.mision,q.r.turno],[1,1],'el mapa cancela')}
 {const q=partida(true,false);await q.porMapa(3,3,0,.13,'Usaquén',false);assert.equal(q.r.mision,0,'si no se pudo llegar, la misión sigue')}
 assert.equal(j.match(/reinicio,tablero,true\)/g).length,1,'sólo el mapa cancela')
 const v=tomar('async function viajar(','\n}\n');assert(v.indexOf('mision.fallar(')>v.indexOf('say(tr(nombre))'),'el aviso queda después del nombre del sitio')
}
console.log('Errores de jugadores: navegadores viejos, botones, almacenamiento, red y encargos, bien')
