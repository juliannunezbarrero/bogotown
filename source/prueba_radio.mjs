// node source/prueba_radio.mjs. Radio al volante con <audio>, página y reloj simulados, sin red.
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {mock} from 'node:test'
import {radioAlVolante,EMISORAS,casilla,tieneRadio,GUSTOS,sortear,ruidoDeRadio,leerCancion,tinta,volumenDe} from '../dist/radio.js'
const N=EMISORAS.length,OFF=N
mock.timers.enable({apis:['setTimeout']})
const pasar=ms=>mock.timers.tick(ms),respuestas=()=>new Promise(r=>setImmediate(r))
let guardado={}
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:k=>guardado[k]??null,setItem:(k,v)=>{guardado[k]=String(v)}}})

// AudioContext de mentira: cuenta lo que queda sonando.
function contextoFalso(){
 const ac={currentTime:0,sampleRate:8000,destination:{},buffers:0,fuentes:[],
  createBuffer(c,n,hz){this.buffers++;const d=new Float32Array(n);return {duration:n/hz,getChannelData:()=>d}},
  createBufferSource(){const f={loop:false,buffer:null,parada:false,playbackRate:{value:1},connect(g){this.g=g},start(cuando,punto){this.punto=punto},stop(cuando){this.parada=true;this.hasta=cuando}};this.fuentes.push(f);return f},
  createGain(){const gain={value:0,tope:0,rampas:[],setValueAtTime(){},cancelScheduledValues(){},linearRampToValueAtTime(v,t){this.rampas.push([v,t]);this.tope=Math.max(this.tope,v);this.value=v}};return {gain,connect(){}}}}
 return ac
}

// La red de mentira: «respuesta» es el texto que llega, un Error, o null para un pedido que no contesta.
function redFalsa(){
 const red={pedidos:[],horas:0,desfase:0,respuesta:null}
 red.pedir=(url,op)=>{
  if(op.method==='HEAD'){red.horas++;return Promise.resolve({headers:{get:()=>new Date(Date.now()+red.desfase).toUTCString()}})}
  red.pedidos.push({url,op})
  const r=red.respuesta
  if(r===null)return new Promise((_,no)=>op.signal.addEventListener('abort',()=>no(Error('cortado'))))
  return r instanceof Error?Promise.reject(r):Promise.resolve({ok:true,text:()=>Promise.resolve(r)})
 }
 return red
}
// De DOMParser, lo justo para la respuesta de Triton.
globalThis.DOMParser=class{parseFromString(t){
 const n=t.match(/<nowplaying-info [^>]*timestamp="(\d+)"[^>]*>(.*?)<\/nowplaying-info>/s)
 const de=[...(n?.[2]??'').matchAll(/<property name="(\w+)"><!\[CDATA\[(.*?)\]\]><\/property>/gs)].map(([,k,v])=>({getAttribute:()=>k,textContent:v}))
 return {querySelector:()=>n&&{getAttribute:k=>n[0].match(new RegExp(' '+k+'="([^"]*)"'))?.[1]??null,querySelectorAll:()=>de}}
}}

// --- Página de mentira ----------------------------------------------------------------------
class Nodo extends EventTarget{
 constructor(tag){
  super()
  const clases=new Set(),estilo={}
  Object.assign(this,{tag,hijos:[],atributos:{},hidden:false,estilo,style:{setProperty:(k,v)=>{estilo[k]=v}},
   classList:{add:c=>clases.add(c),remove:c=>clases.delete(c),contains:c=>clases.has(c)}})
 }
 setAttribute(k,v){this.atributos[k]=v}
 removeAttribute(k){delete this.atributos[k]}
 getAttribute(k){return this.atributos[k]??null}
 append(...h){for(const n of h){if(typeof n==='object')n.padre=this;this.hijos.push(n)}}
 remove(){this.padre.hijos.splice(this.padre.hijos.indexOf(this),1)}
 focus(){this.enfocado=true}
 // Para lo que gira: medidas que pone la prueba y animaciones que sólo se anotan. «scrollWidth» es un número fijo.
 animate(cuadros,opciones){const a={cuadros,opciones,estado:'corre',cancel(){a.estado='quitada'},pause(){a.estado='quieta'}};(this.animaciones??=[]).push(a);return a}
 getBoundingClientRect(){return {width:this.ancho??0}}
 get vivas(){return (this.animaciones??[]).filter(a=>a.estado!=='quitada')}
}
// El texto de un rótulo está en el primer nieto de su caja.
const hondo=n=>n.hijos[0]?hondo(n.hijos[0]):n.textContent
function pagina({movil=false,puede=()=>true,hlsNativo=false,sinHls=false,play,sinAudio=false,azar,memoria,reducido=false}={}){
 const ac=sinAudio?undefined:contextoFalso()
 const audio={src:'',cargas:0,pausas:0,tocadas:[],canPlayType:()=>hlsNativo?'maybe':'',
  removeAttribute(){this.src=''},load(){this.cargas++},pause(){this.pausas++},
  alTocar:[],play(){this.tocadas.push(this.src);this.alTocar.push(this.volume);return play?play():Promise.resolve()}}
 const doc=new EventTarget(),p={seat:null},dichos=[],hls={pedidas:0,vivas:[]}
 doc.createElement=tag=>tag==='audio'?audio:new Nodo(tag)
 doc.body=new Nodo('body')
 let alCambiar
 doc.defaultView={innerWidth:1280,innerHeight:720,matchMedia:()=>({matches:reducido}),addEventListener:(e,f)=>{alCambiar=f}}
 class Hls{
  static isSupported(){return !sinHls}
  static Events={ERROR:'error'}
  constructor(){hls.vivas.push(this)}
  on(e,f){this.fallar=f}
  loadSource(u){this.url=u}
  attachMedia(){}
  destroy(){this.destruida=true}
 }
 const estado={puede:true},red=redFalsa()
 const radio=radioAlVolante(doc,{p,puede:()=>estado.puede&&puede(),say:t=>dichos.push(t),movil,azar,memoria,contexto:()=>ac,pedir:red.pedir,cargarHls:()=>{hls.pedidas++;return Promise.resolve(Hls)}})
 const rueda=doc.body.hijos[0],botones=rueda.hijos.filter(n=>n.tag==='button'),centro=rueda.hijos.find(n=>n.tag==='output')
 return {
  radio,audio,doc,p,dichos,hls,estado,rueda,botones,centro,ac,red,redimensionar:()=>alCambiar(),
  // Las cajas que giran: canción y artista, en la rueda y en el aviso.
  get cajas(){return {rueda:centro.hijos[1].hijos,aviso:radio.aviso.hijos[2].hijos.slice(1)}},
  // En el centro de la rueda: el nombre grande y, debajo, la canción.
  get nombre(){return centro.hijos[0].hijos.map(n=>n.textContent??n).join('').trim()},
  get cancion(){return centro.hijos[1].hijos.map(hondo).filter(Boolean).join(' · ')},
  // Estáticas sonando, y lo que dice el aviso: '' si no se ve.
  get estaticas(){return ac.fuentes.filter(f=>!f.parada).length},
  get aviso(){const a=radio.aviso,[,,t]=a.hijos;return a.classList.contains('visible')?t.hijos.map(hondo).filter(Boolean).join(' · '):''},
  // El soplo se hace por partes, una por turno del reloj.
  // Por defecto el del garaje, que usa la última elegida.
  subir(c={garaje:{}}){p.seat=c;radio.sincronizar();for(let i=0;i<30;i++)pasar(1)},
  bajar(){p.seat=null;radio.sincronizar()},
  raton(x,y){const e=new Event('mousemove');Object.assign(e,{movementX:x,movementY:y});doc.dispatchEvent(e)},
  // La emisora puesta en el <audio>, o -1.
  get suena(){return EMISORAS.findIndex(e=>e[2]===audio.src)}
 }
}
const elegida=nombre=>{guardado={'bogotown.radio':nombre}}

// --- Las emisoras y la rueda ----------------------------------------------------------------
assert.deepEqual(EMISORAS.map(e=>e[0]),['Radioacktiva 97.9','La X 103.9','Caracol Estéreo 99.9','LOS40 100.4','Vibra 104.9',
 'La Mega 90.9','La FM 94.9','Caracol Radio 100.9','Blu Radio 89.9','Radio Uno 88.9','La Kalle 96.9','Candela 101.9',
 'Olímpica 105.9','Tropicana 102.9','El Sol 105.4','Colombia Estéreo 93.4','Radio Nacional 95.9','Radio UNAL 98.5','LAUD 90.4','Radiónica 99.1'])
// Un color por emisora, salvo que se repitan lejos: nunca dos vecinas iguales en la rueda.
for(const [i,[nombre,color]] of EMISORAS.entries())assert.notEqual(color,EMISORAS[(i+1)%N][1],'vecinas iguales: '+nombre)
for(const [nombre,,url,logo] of EMISORAS){
 assert.match(url,/^https:\/\//,nombre)
 assert.ok(existsSync(new URL('../dist/emisoras/'+logo+'.webp',import.meta.url)),'falta el logo de '+nombre)
}
// Todas a la misma sonoridad: la medida de cada una más su corrección da lo mismo, sin topar en 1.
for(const [i,[nombre,,,,lufs]] of EMISORAS.entries()){
 assert.ok(lufs<-5&&lufs>-30,'falta la medida de '+nombre)
 const v=volumenDe(i)
 assert.ok(v>0&&v<1,'topa: '+nombre)
 assert.ok(Math.abs(lufs+20*Math.log10(v/.35)+13)<1e-9,'suena distinto: '+nombre)
}
{
 // El volumen ya está puesto cuando la nueva empieza, también en las de HLS.
 elegida('La X 103.9')
 const m=pagina();m.subir()
 for(let i=1;i<N;i++){assert.equal(m.audio.volume,volumenDe(i),EMISORAS[i][0]);m.radio.siguiente();await respuestas()}
 assert.deepEqual(m.audio.alTocar,m.audio.tocadas.map((_,j)=>volumenDe((j+1)%N)))
}
// Desde arriba y como el reloj: el centro de cada casilla cae en la suya.
for(let i=0;i<=N;i++){const a=i*2*Math.PI/(N+1);assert.equal(casilla(Math.sin(a),-Math.cos(a)),i,'casilla '+i)}
assert.equal(casilla(-.3,-1),OFF);assert.equal(casilla(.1,-1),0)
for(const c of [{},{tipo:'moto',ride:true},{bus:{}},{tm:true},{avion:true}])assert.ok(tieneRadio(c))
for(const c of [null,{avion:true,averiada:true},{tipo:'bike',ride:true},{tipo:'ebike',ride:true}])assert.ok(!tieneRadio(c))

// --- La primera vez -------------------------------------------------------------------------
{
 guardado={}
 const m=pagina();m.subir();await respuestas()
 // Las de HLS salen por hls.js: no dejan dirección en el audio.
 assert.ok(m.suena>=0||m.hls.vivas.length===1,'en el computador suena una al azar');assert.equal(guardado['bogotown.radio'],undefined,'lo sorteado no se guarda')
 guardado={}
 const c=pagina({movil:true});c.subir()
 assert.equal(c.audio.tocadas.length,0,'en el celular arranca apagada')
 guardado={}
 Object.defineProperty(globalThis,'localStorage',{configurable:true,get(){throw Error('bloqueado')}})
 assert.doesNotThrow(()=>pagina().subir(),'sin almacenamiento también funciona')
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:k=>guardado[k]??null,setItem:(k,v)=>{guardado[k]=String(v)}}})
}

{
 // Guardada una que ya no está: como si no hubiera elegido.
 elegida('W Radio')
 const m=pagina({azar:()=>.01});m.subir();assert.equal(m.suena,0)
 const c=pagina({movil:true,azar:()=>.01});c.subir();assert.equal(c.audio.tocadas.length,0)
}

// Guardada sin dial, de cuando no lo llevaba: sigue siendo la misma.
for(const [antes,ahora] of [['LOS40',3],['Radio Nacional',16],['Radiónica',19]]){
 elegida(antes)
 const m=pagina({movil:true,hlsNativo:true,sinHls:true});m.subir();await respuestas();assert.equal(m.suena,ahora,antes)
}

// --- Suena arriba, se corta al bajarse, en pausa y sin sonido -------------------------------
{
 elegida('LOS40')
 const m=pagina()
 m.radio.sincronizar();assert.equal(m.audio.tocadas.length,0,'a pie no suena')
 assert.ok(m.radio.boton.hidden,'a pie no hay botón')
 m.subir();assert.equal(m.suena,3);assert.equal(m.audio.volume,volumenDe(3));assert.equal(m.radio.boton.hidden,false)
 m.radio.sincronizar();assert.equal(m.audio.tocadas.length,1,'cada cuadro no vuelve a cargar')
 const cargas=m.audio.cargas
 m.bajar();assert.equal(m.audio.src,'','sin dirección: deja de descargar');assert.equal(m.audio.cargas,cargas+1);assert.ok(m.radio.boton.hidden)
 m.subir();assert.equal(m.suena,3)
 m.estado.puede=false;m.radio.sincronizar();assert.equal(m.audio.src,'','pausa')
 m.estado.puede=true;m.radio.sincronizar();assert.equal(m.suena,3,'retoma en vivo')
 for(const c of [{avion:true,averiada:true},{tipo:'bike'},{tipo:'ebike'}]){m.subir(c);assert.equal(m.audio.src,'');assert.ok(m.radio.boton.hidden)}
}

// --- Q: toque o sostenida -------------------------------------------------------------------
{
 elegida('LOS40')
 const m=pagina()
 m.radio.tecla();pasar(300);assert.ok(!m.radio.abierta,'a pie Q no es de la radio')
 m.subir()
 m.radio.tecla();pasar(100);m.radio.soltarTecla()
 assert.equal(m.suena,4,'toque: la siguiente');assert.equal(m.aviso,'Vibra 104.9 · Sintonizando…');assert.equal(guardado['bogotown.radio'],'Vibra 104.9')
 pasar(500);assert.ok(!m.radio.abierta)
 m.radio.tecla();pasar(250);assert.ok(m.radio.abierta&&!m.rueda.hidden)
 assert.equal(m.botones.length,N+1);assert.equal(m.botones[4].atributos['aria-pressed'],'true');assert.equal(m.botones[OFF].atributos['aria-label'],'Radio apagada')
 m.raton(3,3);assert.equal(m.nombre,'Vibra 104.9','un roce no elige')
 m.raton(200,0);assert.equal(m.nombre,EMISORAS[casilla(1,0)][0])
 assert.equal(m.suena,4,'hasta soltar no cambia')
 m.radio.soltarTecla();assert.equal(m.suena,casilla(1,0));assert.ok(m.rueda.hidden&&!m.radio.abierta)
 // Abrir y soltar sin mover no cambia nada.
 const veces=m.audio.tocadas.length
 m.radio.tecla();pasar(250);m.radio.soltarTecla();assert.equal(m.audio.tocadas.length,veces)
 // Pausa o perder el foco (cerrar) y bajarse: no cambia nada.
 for(const fuera of [()=>m.radio.cerrar(),()=>m.bajar()]){
  m.subir();const antes=guardado['bogotown.radio']
  m.radio.tecla();pasar(250);m.raton(0,200);fuera();assert.ok(m.rueda.hidden);m.radio.soltarTecla()
  assert.equal(guardado['bogotown.radio'],antes)
 }
 // Con la última, el toque da la vuelta.
 elegida('Radiónica');const v=pagina({hlsNativo:true});v.subir();v.radio.tecla();v.radio.soltarTecla();assert.equal(v.suena,0)
}

// --- Elegir en la rueda, como en GTA V ------------------------------------------------------
{
 elegida('LOS40 100.4')
 const m=pagina();m.subir();m.radio.abrir()
 const marcada=()=>m.botones.findIndex(b=>b.atributos['aria-pressed']==='true')
 const hacia=(i,grados=0,r=1)=>{const a=i*2*Math.PI/(N+1)+grados*Math.PI/180;return [r*Math.sin(a),-r*Math.cos(a)]}
 const inclinar=(i,segundos,grados,r)=>{for(let t=0;t<segundos-1e-9;t+=1/60)m.radio.palanca(...hacia(i,grados,r),1/60)}
 const soltar=()=>inclinar(marcada(),.5,0,0)
 // Temblor de 8 grados, con palanca y con ratón: ni se mueve.
 for(const g of [8,-8,8,-8]){inclinar(3,.3,g);m.radio.apuntar(...hacia(3,g));assert.equal(marcada(),3,'temblor '+g)}
 // Soltar no la cambia, ni de vuelta al centro pasando por otro lado.
 soltar();assert.equal(marcada(),3)
 m.radio.palanca(...hacia(3,0,1),1/60)
 for(const r of [.86,.72,.55,.3,0]){m.radio.palanca(...hacia(12,0,r),1/60);assert.equal(marcada(),3,'de vuelta, '+r)}
 // Poco inclinada no cuenta.
 inclinar(9,1,0,.6);assert.equal(marcada(),3)
 // Camina por el lado corto, sin saltar, y llega a cada una de las 21 y ahí se queda.
 for(let i=0;i<=N;i++){
  soltar();inclinar(i,1.2);assert.equal(marcada(),i,'llega a '+i)
  soltar();assert.equal(marcada(),i,'y ahí para: '+i)
 }
 // Media rueda en menos de medio segundo, de a una por cuadro como mucho.
 soltar();inclinar(0,1.2);soltar()
 let t=0,antes=marcada()
 while(marcada()!==10&&t<2){
  m.radio.palanca(...hacia(10),1/60);t+=1/60
  assert.ok((marcada()-antes+N+1)%(N+1)<=1,'de a una y por el lado corto');antes=marcada()
 }
 assert.ok(t<.5,'media rueda en '+t.toFixed(2)+' s')
 // La última vecina espera más: da tiempo a soltar.
 soltar();inclinar(11,.1);assert.equal(marcada(),10);inclinar(11,.06);assert.equal(marcada(),11)
 // La rueda del ratón: de a una, sin que el evento siga.
 const girar=(deltaY,deltaMode=0)=>{const e=new Event('wheel',{cancelable:true});Object.assign(e,{deltaY,deltaMode});m.doc.dispatchEvent(e);return e}
 assert.ok(girar(100).defaultPrevented);assert.equal(marcada(),12);girar(100);assert.equal(marcada(),13)
 girar(-100);assert.equal(marcada(),12);girar(3,1);assert.equal(marcada(),13,'en líneas');girar(400);assert.equal(marcada(),14)
 girar(20);girar(20);assert.equal(marcada(),14);girar(20);assert.equal(marcada(),15,'panel táctil: juntando')
 m.radio.confirmar();assert.equal(m.suena,15)
 assert.ok(!girar(100).defaultPrevented,'cerrada no la toca')
}

// --- Táctil: manteniendo el botón, la rueda --------------------------------------------------
const tocar=b=>{b.onpointerdown();b.onpointerup({});b.onclick()}
// Como el navegador: al soltar el dedo, si nadie canceló el «touchend», el clic cae en lo que haya quedado debajo.
const soltar=(boton,debajo)=>{
 let cancelado=false
 boton.onpointerup({isPrimary:true});boton.ontouchend?.({preventDefault:()=>{cancelado=true}})
 if(!cancelado)debajo.onclick({target:debajo})
}
{
 elegida('apagada')
 const m=pagina({movil:true});m.subir()
 const {boton,aviso}=m.radio
 const mantener=(debajo=m.rueda)=>{boton.onpointerdown();pasar(400);soltar(boton,debajo)}
 boton.onpointerdown();pasar(399);assert.ok(!m.radio.abierta);pasar(1);assert.ok(m.radio.abierta);assert.ok(m.botones[OFF].enfocado)
 // Al soltar, ni toque corto ni elegir la ficha que quedó bajo el dedo.
 soltar(boton,m.botones[6]);assert.ok(m.radio.abierta,'la ficha bajo el dedo no se elige');assert.equal(guardado['bogotown.radio'],'apagada');assert.ok(!aviso.classList.contains('selector'))
 let menu=false;boton.oncontextmenu({preventDefault:()=>{menu=true}});assert.ok(menu,'sin menú contextual')
 m.botones[2].onclick();assert.equal(m.suena,2);assert.ok(m.rueda.hidden)
 mantener();assert.ok(!m.rueda.hidden,'el clic de soltar el toque largo no la cierra')
 m.rueda.onclick({target:m.rueda});assert.ok(m.rueda.hidden);assert.equal(m.suena,2,'tocar fuera sólo cierra')
 mantener();m.rueda.onclick({target:m.botones[0]});assert.ok(!m.rueda.hidden)
 // Segundo dedo (el otro va en el gas): no produce clic.
 m.botones[1].onpointerup({isPrimary:false});assert.equal(m.suena,1);assert.ok(m.rueda.hidden)
 mantener();m.botones[OFF].onclick();assert.equal(m.audio.src,'');assert.equal(guardado['bogotown.radio'],'apagada')
 assert.equal(m.dichos.at(-1),'Radio apagada')
 // Después del toque largo, el clic del lector de pantalla en el botón sigue valiendo.
 mantener();m.rueda.onclick({target:m.rueda});boton.onclick();assert.ok(aviso.classList.contains('selector'))
}

// --- Táctil: el selector de flechas ----------------------------------------------------------
{
 elegida('LOS40')
 const m=pagina({movil:true});m.subir();m.audio.onplaying();pasar(3000)
 const {aviso,boton}=m.radio,[anterior,,,posterior,poder]=aviso.hijos
 const abierto=()=>aviso.classList.contains('selector')&&aviso.classList.contains('visible')
 // Un toque lo abre y otro lo cierra, sin abrir la rueda.
 tocar(boton);assert.ok(abierto());assert.ok(!m.radio.abierta);assert.equal(m.aviso,'LOS40 100.4')
 tocar(boton);assert.equal(m.aviso,'')
 // Se esconde solo a los 5 s; tocarlo vuelve a contar.
 tocar(boton);pasar(4900);aviso.onpointerdown({target:aviso,clientX:0});aviso.onpointerup({clientX:0});pasar(4900);assert.ok(abierto());pasar(100);assert.equal(m.aviso,'')
 // Toques seguidos: el nombre cambia ya, suena la estática y sólo se conecta la última.
 tocar(boton)
 const antes=m.audio.tocadas.length
 posterior.onclick();assert.equal(m.aviso,'Vibra 104.9 · Sintonizando…');assert.equal(m.audio.src,'');assert.equal(m.estaticas,1)
 pasar(200);m.radio.sincronizar();posterior.onclick();pasar(200);posterior.onpointerup({isPrimary:false});assert.equal(m.aviso,'La FM 94.9 · Sintonizando…')
 pasar(399);m.radio.sincronizar();assert.equal(m.audio.tocadas.length,antes,'todavía ninguna')
 pasar(1);assert.equal(m.audio.tocadas.length,antes+1);assert.equal(m.suena,6);assert.equal(guardado['bogotown.radio'],'La FM 94.9')
 m.audio.onplaying();pasar(3000);assert.equal(m.aviso,'La FM 94.9','abierto, no se va con la canción');assert.equal(m.estaticas,0)
 // Deslizar: a la izquierda, la siguiente; a la derecha, la anterior. Un roce no.
 const desliza=dx=>{aviso.onpointerdown({target:aviso,clientX:100});aviso.onpointerup({clientX:100+dx})}
 desliza(-60);assert.equal(m.aviso,'Caracol Radio 100.9 · Sintonizando…');desliza(60);desliza(60);desliza(20)
 pasar(400);assert.equal(m.suena,5)
 // El botón de apagar: calla y corta, y al prender vuelve a la última.
 const dichos=m.dichos.length
 poder.onclick();assert.equal(m.dichos.length,dichos,'la pastilla ya lo dice');assert.equal(m.audio.src,'');assert.equal(guardado['bogotown.radio'],'apagada');assert.equal(m.estaticas,0)
 m.radio.sincronizar();assert.ok(abierto());assert.equal(m.aviso,'Radio apagada');assert.equal(poder.atributos['aria-label'],'Prender la radio')
 poder.onclick();assert.equal(m.suena,5);assert.equal(poder.atributos['aria-label'],'Apagar la radio')
 // Apagada, las flechas la prenden.
 poder.onclick();posterior.onclick();pasar(400);assert.equal(m.suena,6)
 // En pausa no conecta, y el selector se cierra.
 posterior.onclick();m.estado.puede=false;m.radio.cerrar();m.radio.sincronizar();assert.equal(m.aviso,'');assert.equal(m.estaticas,0)
 pasar(1000);assert.equal(m.audio.src,'')
 m.estado.puede=true;m.radio.sincronizar();assert.equal(m.suena,7)
 // Dan la vuelta sin pasar por «apagada».
 tocar(boton)
 for(let i=0;i<N-7;i++)posterior.onclick()
 assert.equal(m.aviso,'Radioacktiva 97.9 · Sintonizando…');anterior.onclick();assert.equal(m.aviso,'Radiónica 99.1 · Sintonizando…')
}

// La primera vez conecta dentro del mismo toque: el iPhone exige el gesto para empezar a sonar.
{
 elegida('apagada')
 const m=pagina({movil:true});m.subir();tocar(m.radio.boton)
 const [,,,posterior]=m.radio.aviso.hijos
 posterior.onclick();assert.equal(m.suena,0)
 posterior.onclick();assert.equal(m.audio.src,'','las siguientes ya esperan');pasar(400);assert.equal(m.suena,1)
}

// --- Logos: no se piden al arrancar ---------------------------------------------------------
{
 elegida('apagada')
 const m=pagina(),imagenes=()=>m.botones.flatMap(b=>b.hijos)
 m.radio.sincronizar();assert.equal(imagenes().length,0)
 m.subir();assert.equal(imagenes().length,N);m.bajar();m.subir();assert.equal(imagenes().length,N,'una sola vez')
 const [bien,mal]=imagenes();assert.equal(bien.alt,'');assert.equal(bien.src,'emisoras/radioacktiva.webp')
 bien.onload();assert.ok(m.botones[0].classList.contains('conLogo'))
 mal.onerror();assert.equal(m.botones[1].hijos.length,0);assert.ok(!m.botones[1].classList.contains('conLogo'),'sin logo queda el nombre')
 assert.match(m.botones[1].innerHTML,/La X/)
}

// --- Mientras no suena: «Sintonizando…» y estática ------------------------------------------
{
 elegida('LOS40')
 const m=pagina({hlsNativo:true});assert.equal(m.radio.aviso.atributos.role,'status');assert.equal(m.aviso,'')
 m.subir();assert.equal(m.aviso,'LOS40 100.4 · Sintonizando…');assert.equal(m.estaticas,1)
 const [corta]=m.ac.fuentes,f=m.ac.fuentes.at(-1);assert.ok(f.loop);assert.ok(f.g.gain.tope<m.audio.volume/3,'bien por debajo de la emisora')
 assert.deepEqual(corta.g.gain.rampas[0],[f.g.gain.tope,.04],'entra en 40 ms')
 const d=f.buffer.getChannelData(),salto=i=>Math.abs(d[i]-d[(i+d.length-1)%d.length])
 let mayor=0;for(let i=1;i<d.length;i++)mayor=Math.max(mayor,salto(i))
 assert.ok(d.every(v=>Math.abs(v)<3)&&d.some(v=>v),'hay ruido y no revienta')
 assert.ok(f.buffer.duration>=6&&f.buffer.duration<=8);assert.ok(salto(0)<=mayor,'el empalme no salta')
 assert.ok(f.punto>=0&&f.punto<f.buffer.duration);assert.ok(f.buffer.entradas.includes(Math.round(f.punto*16000))||f.punto===0);assert.ok(Math.abs(f.playbackRate.value-1)<=.06)
 // El primero fue el corto; el completo ya lo reemplazó.
 const g=m.ac.fuentes.at(-1)
 m.audio.onplaying();assert.equal(m.estaticas,0);assert.equal(g.hasta,.4,'se queda un cuarto de segundo y sale en 0,15');assert.equal(m.aviso,'LOS40 100.4');pasar(2310);assert.equal(m.aviso,'')
 // Se corta a mitad.
 m.audio.readyState=4;m.audio.onstalled();assert.equal(m.aviso,'','stalled con audio guardado no avisa');assert.equal(m.estaticas,0)
 m.audio.onwaiting();m.audio.onwaiting();assert.equal(m.aviso,'LOS40 100.4 · Sintonizando…');assert.equal(m.estaticas,1)
 m.audio.onplaying();assert.equal(m.estaticas,0)
 m.audio.readyState=2;m.audio.onstalled();assert.equal(m.estaticas,1);m.audio.onplaying()
 assert.equal(m.ac.buffers,2,'el corto y el completo, reutilizados')
 // Una caída salta a la siguiente sin cortar la estática.
 m.radio.tecla();m.radio.soltarTecla();const viejo=m.audio.onplaying,sonando=m.ac.fuentes.at(-1)
 m.radio.tecla();m.radio.soltarTecla();viejo();assert.equal(m.aviso,'La Mega 90.9 · Sintonizando…','la anterior no apaga la actual');assert.ok(!sonando.parada)
 m.audio.onerror();assert.equal(m.aviso,'La FM 94.9 · Sintonizando…');assert.equal(m.ac.fuentes.at(-1),sonando);assert.ok(!sonando.parada)
 // Para siempre que deja de sonar.
 const sigue=()=>{assert.equal(m.estaticas,1);assert.match(m.aviso,/Sintonizando/)}
 const calla=()=>{assert.equal(m.estaticas,0);assert.equal(m.aviso,'')}
 sigue();m.bajar();calla();m.subir();sigue()
 m.estado.puede=false;m.radio.sincronizar();calla();m.estado.puede=true;m.radio.sincronizar();sigue()
 m.radio.abrir();m.radio.apuntar(Math.sin(N*2*Math.PI/(N+1)),-Math.cos(N*2*Math.PI/(N+1)));m.radio.confirmar();calla()
 assert.equal(m.dichos.at(-1),'Radio apagada')
 m.radio.tecla();m.radio.soltarTecla();sigue()
 for(let i=0;i<N;i++)pasar(1e4)
 assert.match(m.dichos.at(-1),/Ninguna/);calla()
}
{
 elegida('LOS40')
 const m=pagina({play:()=>Promise.reject(Object.assign(Error(),{name:'NotAllowedError'}))})
 m.subir();await respuestas();assert.equal(m.estaticas,0);assert.equal(m.aviso,'','sin gesto no queda pegado')
 for(let i=0;i<3;i++)m.radio.sincronizar()
 assert.equal(m.estaticas,0)
 const s=pagina({sinAudio:true});s.subir();assert.equal(s.aviso,'LOS40 100.4 · Sintonizando…','sin AudioContext sólo el aviso')
 s.audio.onplaying();assert.equal(s.aviso,'LOS40 100.4');s.bajar();assert.equal(s.aviso,'')
}

// --- Si falla pasa a la siguiente; si fallan todas se apaga ---------------------------------
{
 elegida('LOS40')
 const m=pagina({hlsNativo:true});m.subir()
 m.audio.onerror();assert.equal(m.suena,4);assert.match(m.dichos.at(-1),/LOS40 100\.4 no responde.*Vibra/)
 pasar(9999);assert.equal(m.suena,4);pasar(1);assert.equal(m.suena,5,'a los 10 s sin arrancar')
 m.audio.onplaying();pasar(60000);assert.equal(m.suena,5,'sonando no hay plazo')
 m.audio.onwaiting();pasar(5000);m.audio.onwaiting();pasar(5000);assert.equal(m.suena,6,'trabada 10 s')
 assert.equal(guardado['bogotown.radio'],'LOS40','el salto no cambia lo que eligió el jugador')
 m.audio.onplaying()
 m.audio.onended();assert.equal(m.suena,7)
 for(let i=0;i<N-1;i++)m.audio.onerror?.()
 assert.equal(m.audio.src,'');assert.match(m.dichos.at(-1),/Ninguna/)
 const veces=m.audio.tocadas.length
 for(let i=0;i<20;i++){m.radio.sincronizar();pasar(20000)}
 assert.equal(m.audio.tocadas.length,veces,'apagada, sin bucle')
 m.radio.tecla();m.radio.soltarTecla();assert.equal(m.suena,0,'el jugador puede volver a prender')
}

// --- Respuestas tardías ---------------------------------------------------------------------
{
 elegida('LOS40')
 const pendientes=[]
 const m=pagina({play:()=>new Promise((bien,mal)=>pendientes.push(mal))});m.subir()
 const viejoError=m.audio.onerror,viejaEspera=m.audio.onwaiting
 m.radio.tecla();m.radio.soltarTecla();assert.equal(m.suena,4)
 pendientes[0](Object.assign(Error(),{name:'NotSupportedError'}));await respuestas()
 viejoError();viejaEspera();assert.equal(m.suena,4,'lo de la emisora anterior no toca la actual')
 assert.equal(m.dichos.filter(t=>/no responde/.test(t)).length,0)
 // Falta un gesto: no es una emisora caída.
 pendientes[1](Object.assign(Error(),{name:'NotAllowedError'}));await respuestas()
 assert.equal(m.audio.src,'');pasar(30000);m.radio.sincronizar();assert.equal(m.audio.tocadas.length,2,'espera el gesto')
 m.radio.gesto();assert.equal(m.suena,4)
 assert.equal(m.dichos.filter(t=>/no responde/.test(t)).length,0)
 // Un rechazo de verdad sí salta.
 pendientes[2](Object.assign(Error(),{name:'NotSupportedError'}));await respuestas()
 assert.equal(m.suena,5)
}

// --- HLS: hls.js primero, y sólo al sintonizarlas --------------------------------------------
{
 elegida('Radio Nacional')
 const n=pagina({hlsNativo:true});n.subir();await respuestas()
 assert.equal(n.hls.vivas.length,1,'aunque diga «maybe», va por hls.js');assert.equal(n.audio.src,'')
 // Sin hls.js (iPhone sin MediaSource): el nativo; y si tampoco hay, a la siguiente.
 const i=pagina({hlsNativo:true,sinHls:true});i.subir();await respuestas()
 assert.equal(i.hls.vivas.length,0);assert.equal(i.suena,16)
 const s=pagina({sinHls:true});s.subir();await respuestas();assert.equal(s.suena,17)
 elegida('LOS40')
 const m=pagina();m.subir();await respuestas();assert.equal(m.hls.pedidas,0,'las directas no la piden')
 elegida('Radiónica')
 const h=pagina();h.subir();await respuestas()
 assert.equal(h.hls.pedidas,1);assert.equal(h.hls.vivas[0].url,EMISORAS[19][2]);assert.equal(h.audio.tocadas.length,1)
 h.botones[16].onclick();assert.ok(h.hls.vivas[0].destruida);await respuestas()
 assert.equal(h.hls.vivas.length,2)
 h.hls.vivas[1].fallar(null,{fatal:false});assert.equal(h.hls.vivas.length,2,'un tropiezo no salta')
 h.hls.vivas[1].fallar(null,{fatal:true});assert.ok(h.hls.vivas[1].destruida);assert.equal(h.suena,17)
 // Se baja antes de que llegue la librería: no se crea nada.
 elegida('Radiónica')
 const t=pagina();t.subir();t.bajar();await respuestas();assert.equal(t.hls.vivas.length,0)
}
// --- La estática no se hace esperar ----------------------------------------------------------
{
 elegida('LOS40')
 // Se va haciendo a pie, apenas hay contexto: al subirse ya está la completa, sin relojes de por medio.
 const m=pagina()
 m.radio.sincronizar();for(let i=0;i<30;i++)pasar(1)
 assert.equal(m.ac.buffers,1);assert.equal(m.ac.fuentes.length,0,'a pie no suena')
 m.p.seat={garaje:{}};m.radio.sincronizar()
 assert.equal(m.estaticas,1);assert.equal(m.ac.fuentes[0].buffer.duration,7);assert.equal(m.aviso,'LOS40 100.4 · Sintonizando…')
 assert.equal(m.ac.buffers,1)
 // Si el primer gesto es el de subirse, suena en el mismo turno una corta, y luego se cruza con la completa.
 const s=pagina();s.p.seat={garaje:{}};s.radio.sincronizar()
 assert.equal(s.estaticas,1);const [corta]=s.ac.fuentes;assert.equal(corta.buffer.duration,.5);assert.equal(corta.punto,0)
 assert.equal(s.aviso,'LOS40 100.4 · Sintonizando…')
 for(let i=0;i<30;i++)pasar(1)
 assert.equal(s.estaticas,1);assert.ok(corta.parada);assert.equal(s.ac.fuentes.at(-1).buffer.duration,7)
 assert.equal(s.ac.fuentes.at(-1).g.gain.rampas[0][1],.15,'cruzadas, sin salto')
 // Sin logo todavía, el nombre solo; aparece de golpe y al irse se desvanece.
 const [,logo]=s.radio.aviso.hijos;assert.ok(logo.hidden);logo.onload();assert.ok(!logo.hidden)
 assert.equal(s.radio.aviso.style.transition,'none')
 s.audio.onplaying();pasar(2310);assert.equal(s.radio.aviso.style.transition,'')
}
{
 // Nunca entra en un bajón: el arranque de cada entrada suena al menos a media fuerza del promedio.
 const ac={createBuffer:(c,n)=>{const d=new Float32Array(n);return {getChannelData:()=>d}}}
 const fuerza=(d,a,n)=>{let e=0;for(let i=0;i<n;i++)e+=d[(a+i)%d.length]**2;return Math.sqrt(e/n)}
 for(let vuelta=0;vuelta<5;vuelta++){
  const g=ruidoDeRadio(ac);let r;do r=g.next();while(!r.done)
  const d=r.value.getChannelData(),media=fuerza(d,0,d.length)
  assert.ok(r.value.entradas.length>0)
  for(const e of r.value.entradas)assert.ok(fuerza(d,e,1600)>media*.4,'entrada casi muda en '+e)
 }
}

// --- La emisora de cada carro ----------------------------------------------------------------
{
 const control=readFileSync(new URL('../dist/control.js',import.meta.url),'utf8')
 const modelos=[...control.match(/const POR_MODELO=\{([^}]*)\}/)[1].matchAll(/(\w+):\[/g)].map(m=>m[1])
 assert.ok(modelos.length>30)
 for(const k of [...modelos,'taxi','moto','bus','deportivo','avioneta'])assert.ok(GUSTOS[k],'sin grupo: '+k)
 for(const [clave,gusto] of Object.entries(GUSTOS)){
  assert.ok(gusto.length>=2&&gusto.length<=6,'entre 2 y 6: '+clave)
  for(const i of gusto)assert.ok(EMISORAS[i],'emisora mal escrita en '+clave)
 }
 const oye=clave=>GUSTOS[clave].map(i=>EMISORAS[i][3])
 assert.deepEqual(oye('taxi'),['olimpica','candela','caracolradio','lakalle','radiouno','elsol'])
 assert.deepEqual(oye('mazda3'),['lax','radioacktiva','caracolestereo']);assert.deepEqual(oye('fortuner'),['caracolradio','lax','caracolestereo','bluradio','lafm'])
 assert.ok(oye('modely').includes('laud')&&oye('ranger').includes('colombiaestereo')&&!oye('h1').includes('colombiaestereo'))
 // Con el azar repartido por igual: 90 de cada 100 salen del grupo y 10 de cualquiera.
 const dados=(...v)=>()=>v.shift()
 let delGrupo=0
 for(let i=0;i<100;i++)if(GUSTOS.picanto3.includes(sortear({real:'picanto3'},dados((i+.5)/100,.5,.99))))delGrupo++
 assert.equal(delGrupo,90)
 assert.equal(sortear({real:'picanto3'},dados(.95,0)),0,'la décima: cualquiera')
 assert.equal(sortear({real:'otro'},dados(.99)),N-1,'sin grupo, cualquiera')
 // La clase manda sobre el modelo.
 for(const [c,clave] of [[{sport:true},'deportivo'],[{taxi:true,real:'picanto3'},'taxi'],[{ride:true,tipo:'moto'},'moto'],[{bus:{},real:'h1'},'bus']])
  assert.equal(sortear(c,dados(0,0)),GUSTOS[clave][0],clave)
}
// Un WeakMap que cuenta anotaciones nuevas, y un azar que se deja fijar y contar.
function escena(opciones={}){
 const memoria=new WeakMap(),poner=memoria.set.bind(memoria),dado={veces:0,valor:0,anotados:0,m:null,memoria}
 memoria.set=(k,v)=>{dado.anotados++;return poner(k,v)}
 // Con 0 sale la primera del grupo.
 dado.m=pagina({memoria,azar:()=>{dado.veces++;return dado.valor},...opciones})
 return dado
}
const toque=m=>{m.radio.tecla();m.radio.soltarTecla()}
const apagar=m=>{m.radio.abrir();m.radio.apuntar(Math.sin(N*2*Math.PI/(N+1)),-Math.cos(N*2*Math.PI/(N+1)));m.radio.confirmar()}
{
 // Robado, repetido, parqueado y garaje.
 elegida('Vibra 104.9')
 const e=escena(),{m}=e,a={real:'picanto3',num:'ABC123',tomado:true},b={real:'mazda3',num:'DEF456'},moto={ride:true,tipo:'moto'}
 const subir=c=>{m.bajar();m.subir(c);return m.suena}
 assert.equal(subir(a),3,'con conductor: la de su dueño');assert.equal(guardado['bogotown.radio'],'Vibra 104.9','sorteada: no se guarda')
 assert.equal(subir(b),1,'parqueado: también');assert.equal(subir({garaje:{},real:'mazda3',num:'G1'}),4,'el del garaje, la elegida')
 assert.equal(subir(a),3);toque(m);assert.equal(m.suena,4);assert.equal(guardado['bogotown.radio'],'Vibra 104.9')
 assert.equal(subir(b),1,'cada uno la suya');assert.equal(subir(a),4,'la que dejó')
 assert.equal(subir({garaje:{},num:'G2'}),4,'y el garaje, la última elegida')
 const veces=e.veces
 m.estado.puede=false;m.radio.sincronizar();m.estado.puede=true;m.radio.sincronizar();assert.equal(m.suena,4)
 assert.equal(subir(a),4,'bajarse y volver');assert.equal(e.veces,veces,'nada vuelve a sortear')
 // Apagada también se queda.
 apagar(m);assert.equal(m.suena,-1);subir(b);toque(m);assert.equal(subir(a),-1);assert.equal(e.veces,veces)
 // El mismo objeto con otra placa es otro carro; la moto sin placa se reconoce por objeto.
 a.num='XYZ999';assert.equal(subir(a),3)
 assert.equal(subir(moto),5);toque(m);assert.equal(subir(a),3);assert.equal(subir(moto),6)
 // Miles de subidas a los mismos carros no anotan nada nuevo, ni cada cuadro reescribe.
 const anotados=e.anotados,nota=e.memoria.get(a)
 for(let i=0;i<3000;i++){const c=[a,b,moto][i%3];m.bajar();m.p.seat=c;m.radio.sincronizar();m.radio.sincronizar()}
 assert.equal(e.anotados,anotados);assert.equal(e.memoria.get(a),nota,'se sobrescribe la misma')
 assert.deepEqual(Object.keys(nota),['placa','emisora'])
 // TransMilenio: como siempre, sin sorteo ni anotación.
 const antes=e.veces;assert.equal(subir({tm:true,bus:{},num:'TM1'}),EMISORAS.findIndex(x=>x[0]===guardado['bogotown.radio']))
 assert.equal(e.veces,antes);assert.equal(e.anotados,anotados)
}
{
 // La ambulancia lleva radio, oye lo del taxi y la radio sólo calla lo suyo: la sirena usa el mismo AudioContext.
 const c={real:'ambulancia'}
 assert.ok(tieneRadio(c));assert.equal(GUSTOS.ambulancia,GUSTOS.taxi)
 elegida('apagada')
 const {m}=escena(),sirena=m.ac.createBufferSource();sirena.start()
 m.subir(c);assert.equal(m.suena,GUSTOS.taxi[0]);assert.equal(m.estaticas,2,'la estática suena con la sirena')
 m.audio.onplaying();toque(m);assert.equal(m.estaticas,2);m.bajar();assert.equal(sirena.parada,false);assert.equal(m.estaticas,1,'queda la sirena')
}
{
 // La avioneta: oye lo suyo, se anota una sola vez sin placa y estrellada calla y cierra la rueda.
 assert.deepEqual(GUSTOS.avioneta.map(i=>EMISORAS[i][3]),['caracolradio','nacional','lax'])
 elegida('LOS40')
 const e=escena(),{m}=e,c={avion:true,ride:false,tipo:'avioneta'}
 m.subir(c);assert.equal(m.suena,GUSTOS.avioneta[0]);assert.equal(m.radio.boton.hidden,false);assert.ok(m.radio.hay())
 toque(m);const dejada=m.suena;assert.equal(dejada,GUSTOS.avioneta[0]+1)
 m.bajar();assert.equal(m.audio.src,'');m.subir(c);assert.equal(m.suena,dejada);assert.equal(e.anotados,1)
 assert.ok(m.radio.abrir());c.averiada=true;m.radio.sincronizar()
 assert.equal(m.audio.src,'');assert.ok(!m.radio.abierta&&!m.radio.hay());toque(m);assert.equal(m.audio.src,'')
 c.averiada=false;m.radio.sincronizar();assert.equal(m.suena,dejada,'repuesta, vuelve la misma')
}
{
 // Apagada: el computador la prende al robar; el celular no.
 for(const movil of [false,true]){
  guardado={'bogotown.radio':'apagada'}
  const {m}=escena({movil})
  m.subir({real:'picanto3',num:'A'});assert.equal(m.suena,movil?-1:3);assert.equal(guardado['bogotown.radio'],'apagada')
  elegida('LOS40');const e=escena({movil});e.m.subir({real:'mazda3',num:'B'});assert.equal(e.m.suena,1,'prendida: sí aplica')
 }
}
{
 // Un salto por emisora caída queda en el carro, pero no es una elección.
 elegida('La X 103.9')
 const {m}=escena(),a={real:'picanto3',num:'A'}
 m.subir(a);assert.equal(m.suena,3);m.audio.onerror();assert.equal(m.suena,4)
 assert.equal(guardado['bogotown.radio'],'La X 103.9')
 m.bajar();m.subir();assert.equal(m.suena,1);m.bajar();m.subir(a);assert.equal(m.suena,4)
}

// --- Artista y canción ----------------------------------------------------------------------
const segundos=()=>Math.floor(Date.now()/1000)
const triton=(titulo,artista,hace=0)=>'<?xml version="1.0"?><nowplaying-info-list><nowplaying-info mountName="X" timestamp="'+(segundos()-hace)+'" type="track">'+
 '<property name="cue_time_duration"><![CDATA[60]]></property><property name="cue_title"><![CDATA['+titulo+']]></property>'+
 (artista===undefined?'':'<property name="track_artist_name"><![CDATA['+artista+']]></property>')+'</nowplaying-info></nowplaying-info-list>'
const radioco=(titulo,hace=0,artista)=>JSON.stringify({data:{title:titulo,track_artist:artista,start_time:new Date(Date.now()-hace*1000).toISOString()}})
const responder=async()=>{await respuestas();await respuestas()}
{
 const lee=(t,e='LOS40')=>{const c=leerCancion(t,e,Date.now());return c?[c.titulo,c.artista].filter(Boolean).join(' · '):''}
 assert.equal(lee(triton('We built this city','Starship')),'We built this city · Starship')
 assert.equal(lee(radioco('Kris Kross - Jump'),'La X 103.9'),'Kris Kross - Jump','sin artista aparte, como llega')
 assert.equal(lee(radioco('Kris Kross - Jump',0,'Kris Kross'),'La X 103.9'),'Jump · Kris Kross')
 assert.equal(lee(triton('Anaranjado','Jowell & Randy,J Balvin')),'Anaranjado · Jowell & Randy, J Balvin')
 assert.equal(lee(triton('Because the Night','10,000 Maniacs')),'Because the Night · 10,000 Maniacs')
 assert.equal(lee('<?xml version="1.0"?><nowplaying-info-list></nowplaying-info-list>'),'')
 assert.equal(lee('{"data":null}'),'');assert.equal(lee(radioco('')),'')
 assert.equal(lee(triton('Start me up','The Rolling Stones',7200)),'','de hace dos horas')
 assert.equal(lee(radioco('Vieja - Canción',660)),'');assert.notEqual(lee(radioco('Nueva - Canción',540)),'')
 assert.equal(lee(triton('Del futuro','Alguien',-660)),'')
 assert.equal(lee(triton('Olimpica',''),'Olímpica 105.9'),'','el nombre de la emisora')
 assert.equal(lee(triton('Tormentos- rodolfo aicardi','rodolfo aicardi'),'Olímpica 105.9'),'Tormentos · rodolfo aicardi')
 assert.equal(lee(triton('Rafa Perez - Si No','Rafa Perez')),'Si No · Rafa Perez')
 assert.equal(lee(triton('Soy Rafa Perez','Rafa Perez')),'Soy Rafa Perez · Rafa Perez','sin guion no se toca')
 assert.equal(lee(triton('Sin artista')),'Sin artista')
 assert.equal(lee(triton('Pausa','Cuña').replace('type="track"','type="ad"'),'Caracol Radio 100.9'),'','una pausa comercial no es canción')
 assert.equal(lee(triton('x'.repeat(200),'y'.repeat(200))).length,160+3+160)
}
{
 elegida('LOS40')
 const m=pagina(),html='<img src=x onerror=alert(1)>'
 const otra=async()=>{pasar(25e3);await responder()}
 m.red.respuesta=triton('We built this city','Starship')
 m.subir();assert.equal(m.red.pedidos.length,0,'mientras no suena no se pregunta')
 m.audio.onplaying();await responder()
 assert.equal(m.red.pedidos.length,1);assert.equal(m.red.horas,1)
 const {url,op}=m.red.pedidos[0]
 assert.match(url,/mountName=LOS40_COLOMBIA&/);assert.equal(op.credentials,'omit');assert.equal(op.referrerPolicy,'no-referrer');assert.ok(op.signal)
 assert.equal(m.aviso,'LOS40 100.4 · We built this city · Starship');pasar(4e3);assert.equal(m.aviso,'')
 // En la rueda, sólo bajo la que suena.
 m.radio.abrir();assert.equal(m.nombre,'LOS40 100.4');assert.equal(m.cancion,'We built this city · Starship')
 m.radio.apuntar(-1,0);assert.notEqual(m.nombre,'LOS40 100.4');assert.equal(m.cancion,'');assert.equal(m.red.pedidos.length,1,'las demás no se preguntan')
 const a=3*2*Math.PI/(N+1);m.radio.apuntar(Math.sin(a),-Math.cos(a));assert.equal(m.cancion,'We built this city · Starship')
 // Un solo reloj: aunque «playing» se repita, a los 25 s hay un solo pedido más.
 m.audio.onplaying();m.audio.onplaying();pasar(21e3);await responder();assert.equal(m.red.pedidos.length,2)
 assert.equal(m.aviso,'','la misma canción no se anuncia otra vez')
 m.red.respuesta=triton(html,'Otro');await otra()
 assert.equal(m.red.pedidos.length,3);assert.equal(m.cancion,html+' · Otro','con la rueda abierta se actualiza, como texto')
 assert.equal(m.aviso,'LOS40 100.4 · '+html+' · Otro');assert.equal(m.red.horas,1,'la hora, una sola vez')
 m.radio.cerrar()
 // Vieja o vacía: sólo el nombre.
 m.red.respuesta=triton('Vieja','Alguien',900);await otra();m.radio.abrir();assert.equal(m.cancion,'');m.radio.cerrar()
 // Pausar corta el pedido en vuelo y no queda nada preguntando.
 m.red.respuesta=null;await otra();const vuelo=m.red.pedidos.at(-1).op.signal;assert.ok(!vuelo.aborted)
 m.estado.puede=false;m.radio.sincronizar();assert.ok(vuelo.aborted);await responder()
 const van=m.red.pedidos.length;for(let i=0;i<4;i++)await otra();assert.equal(m.red.pedidos.length,van)
 // A los 5 s sin respuesta se corta solo.
 m.estado.puede=true;m.radio.sincronizar();m.audio.onplaying();const lento=m.red.pedidos.at(-1).op.signal
 pasar(4999);assert.ok(!lento.aborted);pasar(1);assert.ok(lento.aborted);await responder()
}
{
 // La respuesta que llega tarde, de la emisora anterior, se ignora.
 elegida('LOS40')
 const m=pagina()
 m.red.respuesta=triton('Tarde','Vieja');m.subir();m.audio.onplaying()
 m.radio.tecla();m.radio.soltarTecla();await responder()
 assert.equal(m.suena,4);assert.equal(m.aviso,'Vibra 104.9 · Sintonizando…');m.radio.abrir();assert.equal(m.cancion,'')
}
{
 // Tres fallos seguidos y se deja de preguntar, sin tocar el audio; al cambiar de emisora, otra vez.
 elegida('LOS40')
 const m=pagina()
 m.red.respuesta=Error('sin red');m.subir();m.audio.onplaying();await responder()
 for(let i=0;i<5;i++){pasar(25e3);await responder()}
 assert.equal(m.red.pedidos.length,3);assert.equal(m.suena,3);assert.deepEqual(m.dichos,[])
 m.estado.puede=false;m.radio.sincronizar();m.estado.puede=true;m.radio.sincronizar();m.audio.onplaying()
 assert.equal(m.red.pedidos.length,3,'pausar no es cambiar de emisora')
 m.radio.tecla();m.radio.soltarTecla();m.audio.onplaying();assert.equal(m.red.pedidos.length,4)
}
{
 // Las que no publican la canción no se preguntan; La X va por Radio.co y con el reloj del equipo atrasado.
 elegida('La Mega 90.9')
 const m=pagina();m.subir();m.audio.onplaying();assert.equal(m.red.pedidos.length,0);assert.equal(m.red.horas,0)
 elegida('La X 103.9')
 const x=pagina();x.red.desfase=36e5;x.red.respuesta=radioco('Kris Kross - Jump',-3600)
 x.subir();x.audio.onplaying();await responder()
 assert.equal(x.aviso,'La X 103.9 · Kris Kross - Jump','manda la hora del servidor')
 assert.ok(x.radio.aviso.classList.contains('conCancion'))
}
// --- Lo que no cabe, gira --------------------------------------------------------------------
{
 // Una caja que se desborda: el texto pide «pide» px y sólo hay «hay»; la copia mide «paso».
 // Como en el navegador, la caja escondida no mide nada.
 const mide=(caja,medidas)=>{for(const [k,v] of Object.entries(medidas))Object.defineProperty(caja,k,{configurable:true,get:()=>caja.hidden?0:v})}
 const estrecha=(caja,pide,hay,paso)=>{mide(caja,{scrollWidth:pide,clientWidth:hay});caja.hijos[0].hijos[1].ancho=paso}
 const vivas=cajas=>cajas.flatMap(c=>[...c.vivas,...c.hijos[0].vivas])
 elegida('LOS40')
 const m=pagina(),artista='Celia Cruz, Los Fabulosos Cadillacs'
 m.red.respuesta=triton('Vasos vacíos',artista)
 m.subir()
 const {rueda:[titulo,autor],aviso:[tituloA,autorA]}=m.cajas
 m.audio.onplaying();await responder()
 assert.equal(vivas([tituloA,autorA]).length,0,'lo que cabe no se mueve');pasar(4e3);assert.equal(m.aviso,'')
 // En la rueda: sólo el artista se desborda; la copia va oculta al lector y el texto se lee una vez.
 estrecha(autor,400,200,450)
 m.radio.abrir()
 assert.equal(vivas([titulo]).length,0);assert.equal(vivas([autor]).length,2,'la cinta y el desvanecido')
 const [cinta]=autor.hijos,[texto,copia]=cinta.hijos,[mueve]=cinta.vivas
 assert.equal(texto.textContent,artista);assert.equal(copia.textContent,'  •  '+artista);assert.equal(copia.getAttribute('aria-hidden'),'true')
 assert.equal(m.cancion,'Vasos vacíos · '+artista)
 assert.equal(mueve.opciones.duration,1300+450/45*1e3,'pausa y 45 px/s en 720p')
 assert.equal(mueve.opciones.iterations,Infinity)
 assert.equal(mueve.cuadros[1].offset,1300/mueve.opciones.duration,'quieto durante la pausa')
 assert.equal(mueve.cuadros.at(-1).transform,'translateX(-450px)')
 // Cerrada, no queda nada vivo.
 m.radio.cerrar();assert.equal(vivas([titulo,autor]).length,0);assert.equal(copia.textContent,'')
 // El título va en dos líneas: sólo gira si no cabe en ellas. Los dos largos arrancan juntos y duran lo mismo.
 mide(titulo,{scrollWidth:900,clientWidth:300,scrollHeight:40,clientHeight:40})
 m.radio.abrir();assert.equal(vivas([titulo]).length,0,'cabe en dos líneas');m.radio.cerrar()
 mide(titulo,{scrollHeight:90});titulo.hijos[0].hijos[1].ancho=900
 m.radio.abrir()
 const a=titulo.hijos[0].vivas[0],b=autor.hijos[0].vivas[0]
 assert.equal(a.opciones.duration,b.opciones.duration);assert.equal(a.opciones.duration,1300+900/45*1e3)
 assert.ok(b.cuadros[2].offset<a.cuadros[2].offset,'misma velocidad: el corto llega antes y espera')
 assert.equal(a.cuadros[1].offset,b.cuadros[1].offset)
 // Cambiar de tamaño vuelve a medir, sin acumular.
 m.redimensionar();assert.equal(vivas([titulo,autor]).length,4)
 // Otra emisora marcada: nada gira.
 m.radio.apuntar(-1,0);assert.equal(vivas([titulo,autor]).length,0);m.radio.cerrar()
 // El aviso: dura una vuelta, con tope; al irse se queda quieto y luego se quita.
 for(const [paso,dura] of [[180,1300+4e3+500],[2000,12e3],[45,4e3]]){
  estrecha(autorA,400,200,paso)
  m.red.respuesta=triton('Otra '+paso,artista);pasar(25e3);await responder()
  assert.equal(vivas([autorA]).length,2,'paso '+paso)
  pasar(dura-1);assert.notEqual(m.aviso,'');pasar(1);assert.equal(m.aviso,'','dura '+dura)
  assert.ok(vivas([autorA]).every(x=>x.estado==='quieta'))
  m.radio.aviso.ontransitionend();assert.equal(vivas([autorA]).length,0)
 }
 // Con la rueda abierta el aviso no se ve, y no gira.
 estrecha(autorA,400,200,2000);m.red.respuesta=triton('Con rueda',artista);pasar(25e3);await responder()
 m.radio.abrir();assert.equal(vivas([autorA]).length,0);m.radio.cerrar();assert.equal(vivas([autorA]).length,2)
}
{
 // Con «reducir movimiento» no gira nada: quedan los puntos suspensivos.
 elegida('LOS40')
 const m=pagina({reducido:true});m.red.respuesta=triton('Vasos vacíos','Celia Cruz');m.subir()
 const {rueda:[,autor]}=m.cajas
 Object.assign(autor,{scrollWidth:400,clientWidth:200})
 m.audio.onplaying();await responder();m.radio.abrir()
 assert.equal(autor.vivas.length+autor.hijos[0].vivas.length,0)
}

// El texto en el color de la emisora se lee sobre el fondo oscurecido, hasta con el cielo detrás: 4,5 a 1.
{
 const luz=c=>[.2126,.7152,.0722].reduce((s,k,i)=>{const v=c[i]/255;return s+k*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)},0)
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),fondo=luz([44,53,55])
 for(const [nombre,color] of [...EMISORAS,['Radio apagada','#b0b8ba']]){
  const t=tinta(color),mezcla=t.match(/^color-mix\(in srgb,(#\w+),#fff 40%\)$/)
  const c=mezcla?rgb(mezcla[1]).map(v=>v*.6+255*.4):rgb(t)
  assert.ok((luz(c)+.05)/(fondo+.05)>=4.5,'no se lee: '+nombre)
 }
 assert.equal(tinta('#ffffff'),'#ffffff','las claras quedan como son')
 assert.match(tinta('#ee1f2a'),/^color-mix/)
}
assert.deepEqual(EMISORAS.filter(e=>!e[5]).map(e=>e[3]),['lamega','lafm','bluradio','radiouno','lakalle','elsol','colombiaestereo','nacional','unal','laud','radionica'])

console.log('radio: rueda, teclado y toque, corte, aviso y estática, fallos, respuestas tardías, HLS, logos, emisora de cada carro, canción y giro')
