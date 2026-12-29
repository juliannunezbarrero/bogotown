// node source/prueba_mando.mjs. Mando, teclado, ratón y páginas simulados, sin navegador.
import assert from 'node:assert/strict'
import {copyFileSync,mkdirSync,mkdtempSync,readFileSync,readdirSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {mando,mandoCarga,zonaMuerta} from '../dist/mando.js'
import {segun,doble,glifo} from '../dist/leyendas.js'
const cerca=(a,b,que)=>assert.ok(Math.abs(a-b)<1e-6,(que||'')+' '+a+' ≠ '+b)

// --- Página de mentira ----------------------------------------------------------------------
class Nodo extends EventTarget{
 constructor(doc,{id='',tag='button',type,clase='',dataset={},caja=[0,0,10,10],...otros}={}){
  super()
  Object.assign(this,{doc,id,tagName:tag.toUpperCase(),type:type??(tag==='input'?'text':undefined),dataset,hijos:[],padre:null,hidden:false,disabled:false,
   value:'',maxLength:-1,caja,clases:new Set(clase.split(' ').filter(Boolean)),atributos:{},clics:0,scroll:0,...otros})
  this.classList={add:c=>this.clases.add(c),remove:c=>this.clases.delete(c),contains:c=>this.clases.has(c),toggle:(c,v)=>v?this.clases.add(c):this.clases.delete(c)}
 }
 poner(...h){for(const n of h){n.padre=this;this.hijos.push(n)}return this}
 vaciar(){for(const n of this.hijos)n.padre=null;this.hijos=[]}
 get isConnected(){return this.padre?this.padre.isConnected:this.raiz===true}
 contains(n){return n===this||this.hijos.some(h=>h.contains(n))}
 descendientes(){return this.hijos.flatMap(h=>[h,...h.descendientes()])}
 checkVisibility(){return !this.hidden&&(this.padre?this.padre.checkVisibility():true)}
 getClientRects(){return this.checkVisibility()?[1]:[]}
 getAttribute(k){return k==='class'?[...this.clases].join(' '):this.atributos[k]??null}
 getBoundingClientRect(){const [left,top,w,h]=this.caja;return {left,top,right:left+w,bottom:top+h}}
 es(sel){
  if(sel.startsWith('.'))return this.clases.has(sel.slice(1))
  if(sel.startsWith('#'))return this.id===sel.slice(1)
  if(sel==='details[open]')return this.tagName==='DETAILS'&&this.open
  return this.tagName===sel.toUpperCase()
 }
 closest(sel){return sel.split(',').some(s=>this.es(s))?this:this.padre?.closest(sel)??null}
 querySelectorAll(sel){return this.descendientes().filter(n=>sel.split(',').some(s=>n.es(s.startsWith('a[')?'a':s)))}
 querySelector(sel){return this.querySelectorAll(sel)[0]??null}
 focus(){this.doc.activeElement=this}
 blur(){if(this.doc.activeElement===this)this.doc.activeElement=null}
 click(){this.clics++;this.alClic?.()}
 scrollBy(x,y){this.scroll+=y}
 stepUp(){this.value=String(Number(this.value)+1)}
 stepDown(){this.value=String(Number(this.value)-1)}
}
function pagina(userAgent=''){
 const doc=new EventTarget(),win=new EventTarget(),nodos=new Map(),registro={}
 const nodo=o=>new Nodo(doc,o)
 const clases=new Set()
 Object.assign(doc,{hidden:false,activeElement:null,enfocada:true,hasFocus:()=>doc.enfocada,defaultView:win,
  body:{classList:{toggle:(c,v)=>v?clases.add(c):clases.delete(c),contains:c=>clases.has(c)}},
  querySelector:s=>nodos.get(s)??null})
 const panel=(sel,o={})=>{const n=nodo({tag:'div',raiz:true,id:sel.slice(1),...o});n.hidden=true;nodos.set(sel,n);return n}
 const leyenda=panel('#leyenda'),creditos=panel('#creditos'),iframe=nodo({tag:'iframe'}),caja=panel('#tecladoMando')
 creditos.append=n=>creditos.poner(n);doc.createElement=()=>(registro.iframes=(registro.iframes||0)+1,iframe)
 // El teclado pinta con innerHTML: aquí basta con sacar de él sus teclas.
 Object.defineProperty(caja,'innerHTML',{set(h){
  caja.vaciar()
  for(const [i,m] of [...h.matchAll(/data-k="(.*?)"/g)].entries())caja.poner(nodo({dataset:{k:m[1]},caja:[(i%11)*20,Math.floor(i/11)*20,18,18]}))
  for(const b of caja.hijos)b.alClic=()=>caja.onclick({stopPropagation(){},target:b})
 }})
 let pads=[]
 const botones=Array.from({length:17},()=>({pressed:false,value:0})),ejes=[0,0,0,0]
 const g={connected:true,mapping:'standard',index:0,buttons:botones,axes:ejes}
 win.navigator={userAgent,getGamepads:()=>{registro.consultas=(registro.consultas||0)+1;return pads}};win.innerWidth=1280;win.innerHeight=720
 const p={seat:null}
 let clean=false,puede=true
 const contar=k=>()=>{registro[k]=(registro[k]||0)+1}
 const a={p,disponible:()=>puede,limpia:()=>clean,avisar:contar('avisar'),incompatible:contar('incompatible'),desconectado:contar('desconectado'),
  atacar:(x,y)=>{registro.ataca=x;registro.apunta=y},mirar:(x,y)=>{registro.mirar=[x,y]},enMapa:()=>'mapa',
  saltar:contar('saltar'),arma:contar('arma'),usar:contar('usar'),camara:contar('camara'),pausa:contar('pausa'),mapa:contar('mapa'),
  camello:contar('camello'),pito:contar('pito'),panorama:contar('panorama'),interfaz:contar('interfaz')}
 const s=mando(doc,a)
 const poner=(i,v=1)=>{botones[i]={pressed:v>.1,value:v}}
 return {
  doc,win,s,a,p,registro,nodos,nodo,panel,leyenda,creditos,iframe,caja,ejes,poner,clases,
  set pads(v){pads=v},g,
  conectar(){pads=[g];win.dispatchEvent(new Event('gamepadconnected'))},desconectar(){pads=[]},
  set limpia(v){clean=v},set puede(v){puede=v},
  leer(dt=1/60){s.leer(dt)},
  soltar(i){poner(i,0)},
  // Un toque: apretar, un cuadro, soltar, un cuadro.
  toque(i){poner(i);s.leer(1/60);poner(i,0);s.leer(1/60)},
  tecla(key='w'){const e=Object.assign(new Event('keydown'),{key,code:'Key'+key.toUpperCase()});doc.dispatchEvent(e)},
  raton(dx,t){const e=new Event('mousemove');Object.defineProperties(e,{movementX:{value:dx},movementY:{value:0},timeStamp:{value:t}});doc.dispatchEvent(e)}
 }
}
const [A,B,X,Y,LB,RB,LT,RT,VISTA,MENU,L3,R3,ARRIBA,ABAJO,IZQ,DER]=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]

// --- En cualquier equipo, y sólo cuando aparece un control ------------------------------------
{
 const dir=mkdtempSync(join(tmpdir(),'mando-')),quieto=()=>new Promise(r=>setTimeout(r,20))
 try{
  writeFileSync(join(dir,'package.json'),'{"type":"module"}')
  const probar=async(nombre,{ua,dedos=0,grueso=false,fino=true,ya=false,api=()=>ya?[{}]:[null,null],sinApi=false},baja)=>{
   const sitio=join(dir,nombre.replace(/\W/g,''));mkdirSync(sitio)
   for(const f of ['leyendas.js','telefono.js'])copyFileSync(new URL('../dist/'+f,import.meta.url),join(sitio,f))
   writeFileSync(join(sitio,'mando.js'),'globalThis.bajadas=(globalThis.bajadas||0)+1')
   const win=new EventTarget(),antes=Object.getOwnPropertyDescriptor(globalThis,'navigator')
   Object.defineProperty(globalThis,'navigator',{configurable:true,value:{userAgent:ua,maxTouchPoints:dedos,...!sinApi&&{getGamepads:api}}})
   Object.assign(globalThis,{bajadas:0,HTMLElement:class{},addEventListener:win.addEventListener.bind(win),matchMedia:q=>({matches:q==='(pointer:coarse)'?grueso:fino})})
   try{
    const {mandoListo}=await import(join(sitio,'leyendas.js'));let llego=false;mandoListo.then(()=>{llego=true})
    await quieto();assert.equal(bajadas,ya&&baja?1:0,nombre+': antes de que aparezca un control')
    win.dispatchEvent(new Event('gamepadconnected'));win.dispatchEvent(new Event('gamepadconnected'));await quieto()
    assert.equal(bajadas,baja?1:0,nombre);assert.equal(llego,baja,nombre)
   }finally{
    for(const k of ['bajadas','HTMLElement','addEventListener','matchMedia'])delete globalThis[k]
    Object.defineProperty(globalThis,'navigator',antes)
   }
  }
  const MAC='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',WIN='Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
  await probar('iPhone',{ua:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)',dedos:5,grueso:true,fino:false},true)
  await probar('iPhone con raton y control ya conectados',{ua:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)',dedos:5,grueso:true,fino:true,ya:true},true)
  await probar('iPad que dice ser Mac',{ua:MAC,dedos:5,grueso:true,fino:true},true)
  await probar('Android',{ua:'Mozilla/5.0 (Linux; Android 15; Pixel 9)',dedos:5,grueso:true,fino:false},true)
  await probar('Android con raton',{ua:'Mozilla/5.0 (Linux; Android 15; Pixel 9)',dedos:5,grueso:true,fino:true},true)
  await probar('tableta Android en modo escritorio',{ua:'Mozilla/5.0 (X11; Linux x86_64)',dedos:5,grueso:true,fino:false},true)
  await probar('portatil tactil',{ua:WIN,dedos:10,grueso:true,fino:true},true)
  await probar('Mac',{ua:MAC},true)
  await probar('Windows con control ya conectado',{ua:WIN,ya:true},true)
  await probar('sin Gamepad API',{ua:WIN,sinApi:true},true)
  await probar('Gamepad API que lanza error',{ua:WIN,api(){throw Error('bloqueada')}},true)
 }finally{rmSync(dir,{recursive:true,force:true})}
 // Nadie más puede pedir mando.js: un import fijo lo bajaría en todos.
 const dist=new URL('../dist/',import.meta.url)
 for(const f of readdirSync(dist).filter(f=>f.endsWith('.js')&&!f.endsWith('.min.js')||/^(index|en)\.html$/.test(f)))
  if(f!=='leyendas.js')assert.doesNotMatch(readFileSync(new URL(f,dist),'utf8'),/(?:from|import\()\s*['"]\.\/mando\.js/,f+' baja mando.js sin preguntar')
}

// --- Zona muerta radial, reescalada ---------------------------------------------------------
{
 const s={}
 zonaMuerta(.1,.1,s);assert.deepEqual(s,{x:0,y:0})
 zonaMuerta(.575,0,s);cerca(s.x,.5)
 zonaMuerta(1,0,s);cerca(s.x,1)
 zonaMuerta(1,1,s);cerca(Math.hypot(s.x,s.y),1,'la diagonal no corre más')
}

// --- A pie, al volante y en avioneta --------------------------------------------------------
{
 const m=pagina(),{s,p,registro:r,ejes,poner}=m
 m.leer();assert.equal(r.avisar,undefined,'sin mando no pasa nada')
 m.conectar();m.leer();assert.equal(r.avisar,1)
 // Flancos: mantenido cuenta una vez. El primer botón ya actúa.
 poner(X);m.leer();m.leer();assert.equal(r.saltar,1)
 m.soltar(X);m.leer();m.toque(X);assert.equal(r.saltar,2)
 for(const [boton,accion] of [[Y,'usar'],[DER,'usar'],[VISTA,'camara'],[MENU,'pausa'],[ARRIBA,'mapa'],[ABAJO,'camello'],[R3,'panorama'],[IZQ,'interfaz'],[LB,'arma']]){
  const antes=r[accion]||0;m.toque(boton);assert.equal(r[accion],antes+1,accion)
 }
 // Analógico, y la palanca a fondo no corre sin A.
 ejes[1]=-1;m.leer();cerca(s.f,1);assert.equal(s.correr,false)
 ejes[1]=-.575;m.leer();cerca(s.f,.5);ejes[0]=1;ejes[1]=0;m.leer();cerca(s.side,1)
 poner(A);m.leer();assert.equal(s.correr,true);m.soltar(A);m.leer();assert.equal(s.correr,false)
 ejes[0]=0
 // Cámara proporcional al tiempo; apuntando, al 40 %.
 ejes[2]=1;m.leer(.1);cerca(r.mirar[0],130);poner(LT);m.leer(.1);cerca(r.mirar[0],52);assert.equal(r.apunta,true);m.soltar(LT);ejes[2]=0
 poner(RT);m.leer();assert.equal(r.ataca,true);m.soltar(RT);m.leer();assert.equal(r.ataca,false)
 poner(B);m.leer();assert.equal(r.ataca,true);m.soltar(B);m.leer()
 // Al volante: gatillos analógicos, freno de mano y pito; ni ataca ni salta.
 p.seat={};m.leer()
 poner(RT,.55);m.leer();cerca(s.f,.5);assert.equal(r.ataca,false)
 poner(LT,1);m.leer();cerca(s.f,-.5);m.soltar(LT)
 poner(RB);m.leer();assert.equal(s.freno,true);m.soltar(RB)
 const saltos=r.saltar;m.toque(X);assert.equal(r.saltar,saltos);m.toque(L3);assert.equal(r.pito,1)
 // Al bajarse con el gatillo hundido no dispara hasta soltarlo.
 poner(RT);m.leer();p.seat=null;m.leer();assert.equal(r.ataca,false)
 m.soltar(RT);m.leer();poner(RT);m.leer();assert.equal(r.ataca,true);m.soltar(RT);m.leer()
 // Avioneta: palanca atrás sube la nariz.
 p.seat={avion:true};ejes[0]=1;ejes[1]=1;poner(RT);poner(RB);m.leer()
 cerca(s.vuelo.gas,1);assert.ok(s.vuelo.cabeceo>0&&s.vuelo.alabeo>0);assert.equal(s.vuelo.timon,1);assert.equal(s.vuelo.freno,false);assert.equal(s.f,0)
 m.soltar(RT);m.soltar(RB);poner(LT);poner(LB);m.leer();cerca(s.vuelo.gas,-1);assert.equal(s.vuelo.timon,-1);assert.equal(s.vuelo.freno,true)
 m.soltar(LT);m.soltar(LB);ejes[0]=ejes[1]=0;p.seat=null;m.leer()
 // La interfaz oculta vuelve con B, sin golpear.
 m.limpia=true;r.ataca=false;const veces=r.interfaz;poner(B);m.leer();assert.equal(r.interfaz,veces+1);assert.equal(r.ataca,false);m.soltar(B);m.limpia=false
 // Cargando, viajando o sin foco no actúa; lo que quede hundido no vale al volver.
 poner(A);ejes[1]=-1;m.leer();m.puede=false;m.leer();assert.equal(s.f,0);assert.equal(s.correr,false)
 m.puede=true;m.leer();assert.equal(s.correr,false);m.soltar(A);m.leer()
 m.doc.enfocada=false;poner(X);const n=r.saltar;m.leer();assert.equal(r.saltar,n);assert.equal(s.f,0);m.doc.enfocada=true;m.soltar(X);ejes[1]=0;m.leer()
 // Pausa (stop() llama a soltar) y desconexión sueltan todo.
 poner(RT);ejes[1]=-1;m.leer();s.soltar();assert.equal(s.f,0);assert.equal(r.ataca,false)
 m.leer();assert.equal(r.ataca,false,'sigue hundido: no vuelve a disparar')
 m.desconectar();m.leer();assert.equal(s.f,0);assert.equal(r.desconectado,1,'jugando con mando: avisa y pausa');assert.ok(!m.clases.has('mando'))
 m.conectar();m.soltar(RT);ejes[1]=0;m.leer();m.toque(X);assert.equal(r.saltar,n+1)
}

// --- Cruceta izquierda: la rueda de la radio -------------------------------------------------
{
 const m=pagina(),{s,p,registro:r,ejes,poner,soltar}=m
 const radio={abierta:false,abre:0,cierra:0,confirma:0,salta:0,donde:null,hay:()=>!!p.seat&&p.seat.tipo!=='bike',
  siguiente(){this.salta++},
  abrir(){this.abre++;return this.abierta=true},palanca(x,y,dt){this.donde=[x,y];this.dt=dt},
  confirmar(){this.confirma++;this.abierta=false},cerrar(){this.cierra++;this.abierta=false}}
 m.a.radio=radio
 const veces=()=>r.interfaz||0
 m.conectar();m.leer()
 // A pie y sin radio, como siempre: al hundir.
 for(const seat of [null,{tipo:'bike'}]){
  p.seat=seat;m.leer();const n=veces();poner(IZQ);m.leer();assert.equal(veces(),n+1);m.leer(1);soltar(IZQ);m.leer();assert.equal(veces(),n+1)
 }
 assert.equal(radio.abre,0);assert.equal(radio.salta,0)
 p.seat={};m.leer()
 // Toque corto: la siguiente emisora, al soltar. La interfaz no se toca, ni oculta.
 let n=veces()
 for(const oculta of [false,true]){
  m.limpia=oculta;const k=radio.salta;poner(IZQ);m.leer(.1);assert.equal(radio.salta,k);soltar(IZQ);m.leer();assert.equal(radio.salta,k+1)
 }
 m.limpia=false;assert.equal(veces(),n);assert.equal(radio.abre,0)
 // Sostenida: abre una vez, el stick derecho elige sin mover la cámara y los gatillos y la dirección siguen.
 n=veces();poner(IZQ);m.leer(.1);m.leer(.1);assert.equal(radio.abre,0);m.leer(.1);assert.equal(radio.abre,1);m.leer(1);assert.equal(radio.abre,1)
 delete r.mirar;ejes[2]=1;ejes[0]=1;poner(RT);m.leer(.016)
 assert.deepEqual(radio.donde,[1,0]);assert.equal(radio.dt,.016,'camina con el reloj del juego');assert.equal(r.mirar,undefined);cerca(s.f,1);cerca(s.side,1)
 ejes[2]=0;m.leer();assert.deepEqual(radio.donde,[0,0],'suelto también se le avisa: la rueda decide')
 soltar(IZQ);soltar(RT);ejes[0]=0;m.leer();assert.equal(radio.confirma,1);assert.equal(veces(),n,'sostener no toca la interfaz')
 ejes[2]=1;m.leer();assert.ok(r.mirar,'cerrada, la cámara vuelve');ejes[2]=0;m.leer()
 // Bajarse, pausar o desconectar el mando: se cierra sin confirmar.
 const abrir=()=>{p.seat={};m.leer();poner(IZQ);m.leer(.1);m.leer(.2);assert.ok(radio.abierta)}
 for(const fuera of [()=>{p.seat=null;m.leer()},()=>s.soltar(),()=>{m.puede=false;m.leer();m.puede=true},()=>{m.desconectar();m.leer();m.conectar()}]){
  abrir();const c=radio.confirma,i=veces();fuera();assert.ok(!radio.abierta);soltar(IZQ);m.leer();assert.equal(radio.confirma,c);assert.equal(veces(),i)
 }
 // En la avioneta igual, y con la rueda abierta se sigue volando: la derecha elige, lo demás manda el avión.
 p.seat={avion:true};m.leer();const [a0,sal]=[radio.abre,radio.salta]
 poner(IZQ);m.leer(.1);soltar(IZQ);m.leer();assert.equal(radio.salta,sal+1)
 poner(IZQ);m.leer(.1);m.leer(.2);assert.equal(radio.abre,a0+1)
 delete r.mirar;Object.assign(ejes,[1,-1,1,0]);poner(RT);poner(RB);m.leer()
 assert.deepEqual(radio.donde,[1,0]);assert.equal(r.mirar,undefined)
 cerca(s.vuelo.gas,1);assert.ok(s.vuelo.cabeceo&&s.vuelo.alabeo);assert.equal(s.vuelo.timon,1)
 Object.assign(ejes,[0,0,0,0]);soltar(RT);soltar(RB);soltar(IZQ);m.leer();assert.equal(veces(),n)
 // La cerró el dedo: soltar no confirma.
 abrir();radio.abierta=false;const c=radio.confirma;m.leer();soltar(IZQ);m.leer();assert.equal(radio.confirma,c)
 // La que se abrió sin el mando no la cierra el mando.
 radio.abierta=true;const k=radio.cierra;m.leer();s.soltar();assert.ok(radio.abierta);assert.equal(radio.cierra,k);assert.equal(radio.confirma,c)
}

// --- Sin Gamepad API, o bloqueada -------------------------------------------------------------
for(const api of [undefined,()=>{throw Error('bloqueada')}]){
 const m=pagina();m.win.navigator={getGamepads:api}
 m.leer();m.win.dispatchEvent(new Event('gamepadconnected'));m.leer()
 assert.equal(m.s.f,0);assert.equal(m.registro.avisar,undefined)
}

// --- Dos mandos: uno quieto no tapa al que se usa ----------------------------------------------
{
 const m=pagina(),{s,registro:r,g}=m
 const otro={connected:true,mapping:'standard',index:1,axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))}
 const poner=(i,v)=>{otro.buttons[i]={pressed:!!v,value:v}}
 m.conectar();m.pads=[g,otro];m.leer()
 poner(X,1);m.leer();assert.equal(r.saltar,1,'el segundo mando responde al primer botón');poner(X,0);m.leer()
 otro.axes[1]=-1;m.leer();cerca(s.f,1)
 // Se va el quieto: nada cambia. Se va el que se usa: suelta y pausa aunque quede otro, y ese otro sirve.
 m.pads=[null,otro];m.leer();cerca(s.f,1);assert.equal(r.desconectado,undefined)
 m.pads=[g,otro];m.leer();cerca(s.f,1);m.pads=[g];m.leer();assert.equal(s.f,0);assert.equal(r.desconectado,1)
 m.leer();m.toque(X);assert.equal(r.saltar,2)
 // El mismo mando visto dos veces no repite la pulsación.
 otro.axes[1]=0;m.pads=[g,otro];m.leer();m.poner(X);poner(X,1);m.leer();m.leer();m.leer();assert.equal(r.saltar,3)
 // Mientras el que manda tenga algo hundido, el otro no se mete.
 m.soltar(X);poner(X,0);m.leer();poner(RT,1);m.leer();m.poner(Y);m.leer();assert.equal(r.usar,undefined);assert.equal(r.ataca,true)
 poner(RT,0);m.leer();assert.equal(r.usar,1)
}

// --- Mando que el navegador no reconoce ---------------------------------------------------------
{
 const m=pagina(),{registro:r,g}=m
 g.mapping='';m.puede=false;m.conectar();m.leer();assert.equal(r.incompatible,undefined,'cargando no se vería el aviso')
 m.puede=true;m.poner(X);m.ejes[1]=-1;m.leer();m.leer();assert.equal(r.incompatible,1);assert.equal(r.saltar,undefined);assert.equal(m.s.f,0)
 assert.equal(r.consultas,1,'no se busca en cada cuadro')
 m.conectar();m.leer();assert.equal(r.incompatible,1,'se avisa una sola vez')
 g.mapping='standard';m.conectar();m.leer();assert.equal(r.avisar,1)
}

// --- Mando genérico: Chrome en Android ya lo ordena, aunque diga mapping '' -----------------------
{
 const CHROME='Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'
 const generico=(ua,botones=16,ejes=4)=>{
  const m=pagina(ua);m.g.mapping='';m.g.buttons=m.g.buttons.slice(0,botones);m.g.axes=m.g.axes.slice(0,ejes)
  m.conectar();m.leer();return m
 }
 const m=generico(CHROME),{registro:r}=m
 assert.equal(r.avisar,1);assert.equal(r.incompatible,undefined)
 m.g.buttons[X]={pressed:true,value:1};m.leer();assert.equal(r.saltar,1);assert.ok(m.clases.has('mando'))
 m.g.axes[1]=-1;m.leer();cerca(m.s.f,1)
 for(const [que,q] of [['Firefox en Android',generico('Mozilla/5.0 (Android 15; Mobile; rv:150.0) Gecko/150.0 Firefox/150.0')],
  ['Chrome en computador',generico('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36')],
  ['faltan botones',generico(CHROME,10)],['falta una palanca',generico(CHROME,16,2)]]){
  assert.equal(q.registro.avisar,undefined,que);assert.equal(q.registro.incompatible,1,que)
 }
}

// --- Alternar entre mando, teclado y ratón --------------------------------------------------
{
 const m=pagina(),{s,registro:r,ejes,poner,clases}=m
 // El modo es de la página entera: aquí se arranca como al usar el teclado.
 m.tecla();m.conectar();m.leer();assert.ok(!clases.has('mando'))
 assert.equal(segun('tecla','botón'),'tecla')
 // La deriva no cambia de modo ni mueve nada.
 ejes[0]=.3;ejes[2]=-.28;m.leer();m.leer();assert.ok(!clases.has('mando'));assert.equal(s.side,0);assert.equal(r.mirar,undefined)
 ejes[0]=ejes[2]=0;m.leer()
 ejes[1]=-.8;m.leer();assert.ok(clases.has('mando'));assert.ok(s.f>0);assert.equal(segun('tecla','botón'),'botón')
 // Una tecla devuelve el modo aunque la palanca siga sostenida, y lo sostenido sigue.
 m.tecla();m.leer();m.leer();assert.ok(!clases.has('mando'));assert.ok(s.f>0)
 ejes[1]=0;m.leer();assert.equal(s.f,0)
 // Un gatillo sostenido no le quita el turno al teclado y termina al soltarlo.
 m.p.seat={};poner(RT);m.leer();assert.ok(clases.has('mando'));m.tecla();m.leer();assert.ok(!clases.has('mando'));cerca(s.f,1)
 m.soltar(RT);m.leer();assert.equal(s.f,0);assert.ok(!clases.has('mando'));m.p.seat=null
 // Ratón: un roce no saca del modo mando; moverlo sí. El clic cambia al soltar.
 poner(A);m.leer();m.soltar(A);m.leer()
 m.raton(3,1000);m.raton(3,2000);m.raton(3,3000);assert.ok(clases.has('mando'))
 m.raton(5,4000);m.raton(5,4050);assert.ok(!clases.has('mando'))
 m.toque(B);m.doc.dispatchEvent(new Event('pointerdown'));assert.ok(clases.has('mando'))
 m.doc.dispatchEvent(new Event('pointerup'));assert.ok(!clases.has('mando'))
 // Desconectar mientras se juega con teclado no pausa.
 m.toque(X);m.tecla();m.desconectar();m.leer();assert.equal(r.desconectado,undefined)
}

// --- Menús: un solo foco --------------------------------------------------------------------
{
 const m=pagina(),{registro:r,ejes,nodo,leyenda}=m
 m.conectar();m.leer()
 // Pausa: continuar, hora y dos secciones.
 const ayuda=m.panel('#help'),cerrar=nodo({id:'close',caja:[0,0,300,30]}),hora=nodo({tag:'input',type:'range',caja:[0,40,300,20]})
 const resumen=nodo({tag:'summary',caja:[0,70,300,20]}),dentro=nodo({tag:'button',caja:[0,95,300,20]}),detalle=nodo({tag:'details',open:false}),otro=nodo({tag:'summary',caja:[0,130,300,20]})
 detalle.poner(resumen,dentro);ayuda.poner(cerrar,hora,detalle,otro);m.nodos.set('#close',cerrar)
 cerrar.alClic=()=>{ayuda.hidden=true}
 resumen.alClic=()=>{detalle.open=!detalle.open}
 ayuda.hidden=false;cerrar.focus()
 // El primer botón hace su acción: baja desde el foco inicial.
 m.toque(ABAJO);assert.equal(m.doc.activeElement,hora);assert.ok(!cerrar.clases.has('foco-mando')&&hora.clases.has('foco-mando'))
 assert.match(leyenda.innerHTML,/Desplazar/);assert.ok(!leyenda.hidden)
 let cambios=0;hora.value='5';hora.addEventListener('change',()=>cambios++)
 m.toque(DER);assert.equal(hora.value,'6');m.toque(IZQ);m.toque(IZQ);assert.equal(hora.value,'4');assert.equal(cambios,3)
 // Mantenido repite a los 350 ms y luego cada 90.
 m.poner(DER);m.leer(.1);const uno=Number(hora.value);m.leer(.2);assert.equal(Number(hora.value),uno);m.leer(.2);assert.equal(Number(hora.value),uno+1);m.leer(.1);assert.equal(Number(hora.value),uno+2);m.soltar(DER);m.leer()
 m.toque(ABAJO);assert.equal(m.doc.activeElement,resumen);m.toque(A);assert.ok(detalle.open)
 ejes[1]=1;m.leer();assert.equal(m.doc.activeElement,dentro,'la palanca también mueve');ejes[1]=0;m.leer()
 ejes[3]=1;m.leer(.1);assert.ok(ayuda.scroll>0,'la palanca derecha desplaza');ejes[3]=0
 // B por niveles: primero cierra la sección y luego la pausa.
 m.toque(B);assert.ok(!detalle.open);assert.equal(m.doc.activeElement,resumen);assert.ok(!ayuda.hidden)
 m.poner(B);m.leer();assert.ok(ayuda.hidden)
 // La pulsación que cierra no se filtra al juego.
 r.ataca=false;m.leer();m.leer();assert.equal(r.ataca,false);assert.equal(leyenda.hidden,true);m.soltar(B);m.leer()
 // Radio: dentro del grupo mover elige; al entrar va a la marcada sin cambiarla.
 ayuda.vaciar();ayuda.hidden=false
 const radio=(name,x,y,checked)=>{const n=nodo({tag:'input',type:'radio',name,checked,caja:[x,y,20,20]});n.alClic=()=>{for(const o of ayuda.hijos)if(o.name===name)o.checked=o===n};return n}
 const [q1,q2,b1,b2]=[radio('q',0,40,true),radio('q',40,40),radio('b',0,80),radio('b',40,80,true)]
 ayuda.poner(cerrar,q1,q2,b1,b2);cerrar.focus()
 m.toque(ABAJO);assert.equal(m.doc.activeElement,q1);assert.equal(q1.clics,0)
 m.toque(DER);assert.ok(q2.checked)
 m.toque(ABAJO);assert.equal(m.doc.activeElement,b2);assert.ok(b2.checked&&!b1.checked)
 ayuda.hidden=true;m.leer()
 // Tienda: foco en el primer artículo, no en Salir, y se conserva al repintar.
 const tienda=m.panel('#tienda')
 const pintar=(agotada)=>{
  tienda.vaciar()
  tienda.poner(nodo({clase:'salir',caja:[200,0,50,20]}),nodo({dataset:{arma:'a'},caja:[200,40,50,20]}),
   nodo({dataset:{arma:'b'},caja:[200,70,50,20],disabled:agotada}),nodo({dataset:{arma:'c'},caja:[200,100,50,20]}))
 }
 pintar();tienda.hidden=false;const [salir,a1,a2]=tienda.hijos
 m.nodos.set('#tienda .salir',salir)
 a2.alClic=()=>{}
 m.toque(Y);assert.equal(r.usar,undefined,'con un diálogo abierto los botones de juego no actúan')
 assert.equal(m.doc.activeElement,a1)
 m.toque(ABAJO);assert.equal(m.doc.activeElement,a2)
 pintar();m.leer();assert.equal(m.doc.activeElement.dataset.arma,'b','mismo control tras repintar')
 assert.equal(m.doc.activeElement,tienda.hijos[2])
 pintar(true);m.leer();assert.ok(['a','c'].includes(m.doc.activeElement.dataset.arma),'el más cercano si ya no sirve')
 // Mando → ratón → mando sin cerrar ni perder el sitio.
 const antes=m.doc.activeElement;m.raton(20,9000);m.leer();assert.ok(!m.clases.has('mando')&&!tienda.hidden)
 const c=antes.clics;m.toque(A);assert.ok(m.clases.has('mando'));assert.equal(antes.clics,c+1)
 tienda.hidden=true;m.leer();assert.ok(!antes.clases.has('foco-mando'))
}

// --- Teclado en pantalla --------------------------------------------------------------------
{
 const m=pagina(),{nodo,caja,leyenda}=m
 m.conectar();m.leer()
 const sala=m.panel('#enLinea'),campo=nodo({tag:'input',maxLength:5,caja:[900,100,200,30]}),entrar=nodo({clase:'entrar',caja:[900,140,200,30]})
 sala.poner(campo,entrar);sala.hidden=false
 let entradas=0,aceptado=0
 campo.addEventListener('input',()=>entradas++);campo.addEventListener('mando-aceptar',()=>aceptado++)
 m.toque(ARRIBA);assert.equal(m.doc.activeElement,campo)
 m.toque(A);assert.ok(!caja.hidden);assert.ok(!caja.clases.has('derecha'),'campo a la derecha: teclado a la izquierda')
 assert.equal(campo.value,'','la pulsación que abre no escribe')
 m.leer();assert.match(leyenda.innerHTML,/Borrar/)
 const tecla=k=>caja.hijos.find(b=>b.dataset.k===k)
 tecla('ñ').click();tecla('á').click();tecla('mayus').click();tecla('é').click();tecla('mayus').click()
 assert.equal(campo.value,'ñáÉ');assert.equal(entradas,3)
 m.toque(Y);assert.equal(campo.value,'ñáÉ ')
 tecla('a').click();tecla('b').click();assert.equal(campo.value,'ñáÉ a','respeta maxlength')
 m.toque(X);assert.equal(campo.value,'ñáÉ ')
 m.toque(A);assert.equal(campo.value.length,5,'A escribe la tecla enfocada')
 m.toque(B);assert.ok(caja.hidden);assert.equal(campo.value.length,5);assert.equal(m.doc.activeElement,campo)
 assert.equal(sala.hidden,false,'B sólo cerró el teclado')
 m.leer();assert.equal(m.doc.activeElement,campo,'el foco vuelve al campo')
 m.toque(A);m.toque(MENU);assert.ok(caja.hidden);assert.equal(aceptado,1);assert.equal(m.registro.pausa,undefined)
 // Con el teclado de verdad se cierra, el texto queda y la tecla llega al campo.
 m.toque(A);assert.ok(!caja.hidden)
 let llego='';campo.addEventListener('keydown',e=>{llego+=e.key})
 class Tecla extends Event{constructor(t,o){super(t);this.key=o.key;this.code=o.code}}
 m.doc.dispatchEvent(new Tecla('keydown',{key:'z',code:'KeyZ'}))
 assert.ok(caja.hidden);assert.equal(llego,'z');assert.equal(campo.value.length,5);assert.equal(m.doc.activeElement,campo);assert.ok(!m.clases.has('mando'))
}

// --- Créditos dentro del juego --------------------------------------------------------------
{
 const m=pagina(),{creditos,iframe,nodo}=m
 m.conectar();m.leer()
 const cerrar=nodo({clase:'cerrar'});creditos.poner(cerrar);m.nodos.set('#creditos .cerrar',cerrar)
 cerrar.alClic=()=>{creditos.hidden=true}
 const enlace={closest:()=>({getAttribute:()=>'datos.html'})}
 const clic=()=>{const e=new Event('click',{cancelable:true});Object.defineProperty(e,'target',{value:enlace});m.doc.dispatchEvent(e);return e}
 assert.equal(clic().defaultPrevented,false,'con ratón el enlace sigue como siempre')
 m.toque(X);assert.equal(clic().defaultPrevented,true);assert.equal(creditos.hidden,false);assert.equal(iframe.src,'datos.html')
 let bajo=0;iframe.contentWindow={scrollBy:(x,y)=>bajo+=y}
 m.ejes[3]=1;m.leer(.1);assert.ok(bajo>0);m.ejes[3]=0
 m.toque(B);assert.equal(creditos.hidden,true)
}

// --- La carga y el juego, cada uno con su mando() en la misma página ---------------------------
{
 const m=pagina(),{doc,win,nodo,creditos,iframe,registro:r}=m,cuadros=[]
 let avisar;globalThis.MutationObserver=class{constructor(f){avisar=f}observe(){}}
 win.requestAnimationFrame=f=>cuadros.push(f)
 const cuadro=()=>{for(const f of cuadros.splice(0))f()}
 const carga=m.panel('#loading'),estado=m.panel('#status'),idioma=nodo({});carga.poner(idioma);carga.hidden=false
 m.conectar();mandoCarga(doc);cuadro();assert.equal(cuadros.length,1)
 m.poner(A);cuadro();m.soltar(A);cuadro();assert.equal(doc.activeElement,idioma);assert.equal(idioma.clics,1,'la portada se maneja con el mando')
 // Con la portada cerrada no queda pidiendo cuadros; si vuelve a salir por una falla, atiende el enlace.
 carga.hidden=true;avisar();cuadro();cuadro();assert.equal(cuadros.length,0,'jugando no gasta cuadros')
 carga.hidden=false;const otra=nodo({tag:'a'});carga.poner(otra);estado.poner(otra);avisar();assert.equal(cuadros.length,1)
 carga.hidden=true;cuadro();assert.equal(cuadros.length,0)
 // Créditos: se abren una vez y el foco vuelve al enlace, los cierre quien los cierre.
 const enlace=nodo({tag:'a',raiz:true}),cerrar=nodo({clase:'cerrar'});enlace.atributos.href='datos.html'
 let cargas=0;Object.defineProperty(iframe,'src',{set(){cargas++}})
 enlace.closest=()=>enlace;enlace.focus();m.toque(X)
 const e=new Event('click',{cancelable:true});Object.defineProperty(e,'target',{value:enlace});doc.dispatchEvent(e)
 assert.equal(creditos.hidden,false);assert.equal(cargas,1)
 cerrar.focus();creditos.onclick({target:{closest:()=>cerrar}})
 assert.equal(creditos.hidden,true);assert.equal(doc.activeElement,enlace,'el foco vuelve al enlace')
 delete globalThis.MutationObserver
}

// --- Cursor del mapa: el código real de mapa.js ---------------------------------------------
{
 const nodos=new Map()
 const lienzo=new Proxy({},{get:(o,k)=>k==='measureText'?()=>({width:10}):k in o?o[k]:()=>{}})
 const crearEl=()=>{
  const clases=new Set(),hijos=[]
  const el={hidden:false,style:{setProperty(){}},dataset:{},hijos,clientWidth:400,clientHeight:400,scrollHeight:0,value:'',
   classList:{add:c=>clases.add(c),remove:c=>clases.delete(c),toggle:(c,v)=>v?clases.add(c):clases.delete(c),contains:c=>clases.has(c)},
   setAttribute(){},append:(...h)=>hijos.push(...h),prepend:(...h)=>hijos.unshift(...h),before(){},after(){},replaceChildren(){hijos.length=0},
   addEventListener(){},getContext:()=>lienzo,focus(){},blur(){},scrollIntoView(){},querySelector:()=>null}
  return el
 }
 const $=s=>nodos.get(s)??nodos.set(s,crearEl()).get(s)
 const cuadros=[],doc={createElement:crearEl}
 const fuente=readFileSync(new URL('../dist/mapa.js',import.meta.url),'utf8').replace(/^import .*$/gm,'').replace(/^export /gm,'')
 const nada=()=>{}
 const mapa=new Function('$','document','window','ResizeObserver','requestAnimationFrame','devicePixelRatio','fetch','console','tr','doble','glifo','segun','tactil','horaLocal','lighting','rotular',
  fuente+'\nreturn mapa')($,doc,{addEventListener:nada},class{observe(){}},f=>cuadros.push(f),1,()=>Promise.reject(Error('sin red')),{warn:nada},
  t=>t,doble,glifo,(a)=>a,false,12,nada,nada)
 const p={x:0,z:0,a:0}
 const api=mapa(p,nada,nada,[['Parque','Calle 93',30,40,0,0]])
 $('#barrio').hidden=true;$('#loading').classList.add('visto')
 $('#mini').onclick()
 const e={lx:0,ly:0,rx:0,ry:0,zoom:0,dx:0,dy:0,escribir:nada}
 const pintar=()=>{for(const f of cuadros.splice(0))f()}
 const cursor=$('#vistaMapa').hijos.find(n=>n.hidden===false&&n.style&&n!==$('#aqui')&&n.classList)
 const paso=(cambios,dt=.1)=>{const que=api.mando(dt,{...e,...cambios});pintar();return que}
 assert.equal(paso({}),'mapa')
 const mira=()=>{const q=$('#vistaMapa').hijos.filter(n=>n.style.left).at(-1);return [parseFloat(q.style.left),parseFloat(q.style.top)]}
 const aqui=()=>[parseFloat($('#aqui').style.left),parseFloat($('#aqui').style.top)]
 assert.deepEqual(mira(),[200,200],'al abrir el cursor está sobre el jugador')
 for(let i=0;i<4;i++)paso({lx:1})
 assert.deepEqual(mira(),[328,200]);assert.deepEqual(aqui(),[200,200],'lejos del borde el mapa no se mueve')
 for(let i=0;i<4;i++)paso({lx:1})
 cerca(mira()[0],340,'el cursor se queda al 85 %');assert.ok(aqui()[0]<200,'y el mapa corre debajo')
 // Zoom anclado en el cursor: lo que está debajo no se mueve.
 const [mx]=mira(),dist=aqui()[0]-mx
 paso({zoom:1})
 cerca(mira()[0],mx);cerca(aqui()[0]-mx,dist*Math.exp(.18),'zoom anclado')
}

// --- Ningún texto con tecla se queda sin versión de mando -----------------------------------
{
 const dist=new URL('../dist/',import.meta.url)
 const TECLA=/\((?:E|K|G|Enter)\)|\(E junto|\bEspacio\b|\bTeclas?\b|\btecla\b|[↓↑←→]|con A o D|Mantén W|\bG para\b|\bK para\b|· G\b|presiona Enter|Chat \(Enter\)/
 const sueltos=[]
 for(const f of readdirSync(dist).filter(f=>f.endsWith('.js')&&!/\.min\.js$|^ingles|^mando|^panelGrafico/.test(f))){
  for(const linea of readFileSync(new URL(f,dist),'utf8').split('\n')){
   const textos=[...linea.matchAll(/(?:\btr\(|\?|:|textContent=|innerHTML=)\s*'((?:\\.|[^'\\])*)'/g)].map(m=>m[1])
   // «Espacio» suelto es el nombre de la tecla dentro de la ayuda de teclado.
   if(textos.some(t=>t!=='Espacio'&&/\p{L}{2}/u.test(t)&&TECLA.test(t))&&!/\b(segun|doble)\(/.test(linea))sueltos.push(f+': '+linea.trim().slice(0,120))
  }
 }
 assert.deepEqual(sueltos,[],'textos con tecla sin versión de mando')
 const pagina=readFileSync(new URL('index.html',dist),'utf8')
 const cuerpo=pagina.slice(pagina.indexOf('<body')).replace(/<section class="solo-teclas">[\s\S]*?<\/section>/g,'')
 for(const k of cuerpo.match(/<kbd[^>]*>/g))assert.ok(/data-b=|solo-teclas|<kbd>Esc/.test(k),'tecla sin versión de mando: '+k)
}
console.log('mando: juego, alternancia, menús, teclado en pantalla, créditos, cursor del mapa y textos')
