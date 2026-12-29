// node source/prueba_telefono.mjs
// Los recortes de memoria y la carga nueva son sólo para iPhone, iPad y Android. El computador, también con pantalla táctil, sigue
// el camino de siempre.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
const deFabrica=globalThis.fetch
import {esTelefono,telefono} from '../dist/telefono.js'
import {turnos,repartirDescargas,abrirAparte,insistir} from '../dist/turnos.js'
import {actualizar,otraVez} from '../dist/graficos.js'
import {empacar,soltarMalla} from '../dist/soltar.js'
const leer=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8'),W='Mozilla/5.0 '
for(const [ua,dedos,si] of [
 ['(iPhone; CPU iPhone OS 18_7 like Mac OS X) CriOS/159',5,true],['(iPad; CPU OS 17_0 like Mac OS X)',5,true],['(Macintosh; Intel Mac OS X 10_15_7) Version/27 Safari',5,true],['(Linux; Android 14; SM-S918B) Chrome/159 Mobile',5,true],
 ['(Windows NT 10.0; Win64; x64) Chrome/159',10,false],['(Windows NT 10.0; Win64; x64) Firefox/152',10,false],['(Macintosh; Intel Mac OS X 10_15_7) Chrome/159',0,false],['(X11; Linux x86_64) Chrome/159',0,false],['(X11; CrOS x86_64 15000) Chrome/159',10,false],
])assert.equal(esTelefono({userAgent:W+ua,maxTouchPoints:dedos}),si,ua)
assert.equal(telefono,false,'las pruebas corren como computador')
assert.equal(globalThis.fetch,deFabrica,'en computador nadie toca fetch')
// La carga de cerca a lejos es de todos. Los recortes de memoria van detrás de `telefono`: no pueden llegar al computador.
{
 const guardada=(archivo,trozo,margen=0)=>{
  const lineas=leer(archivo).split('\n'),donde=lineas.flatMap((l,i)=>l.includes(trozo)?[i]:[])
  assert.ok(donde.length,'falta '+trozo)
  for(const i of donde)assert.ok(lineas.slice(Math.max(0,i-margen),i+1).some(l=>/(telefono|movil)(\)|\?|&&)/.test(l)),trozo+' sin `telefono`: '+lineas[i].trim())
 }
 guardada('juego.js','setInterval(()=>precompilar');guardada('ciudad.js','empacar(T,o,4096,propia)',2);guardada('subidas.js','entregarGeometria=');guardada('render.js','soltarLienzos(T)');guardada('edificiosFoto.js',"'telefono/'");guardada('casasPopulares.js',"'casas/telefono/'");guardada('render.js','onUpdate=soltarImagen');guardada('modelosPersonas.js','onUpdate=soltarImagen')
 assert.ok(leer('juego.js').includes('cercaInicial=telefono?265:530'),'el computador espera más ciudad antes de entrar')
 assert.ok(!leer('index.html').includes('data-auto'))
}
// centrar(): nadie se rinde mientras siga llegando o armándose algo; sin nada en 40 s, sí. Un tropiezo no tumba la carga, y el
// tiempo con la pestaña oculta no cuenta: ahí no corre ningún cuadro, pero el reloj sigue.
{
 const fuente=leer('ciudad.js')
 const crear=(telefono,llegada,reloj)=>Function('performance','telefono','llegada','requestAnimationFrame','pedidos','pasos',`
  const {min,max,hypot,floor,abs}=Math,mobile=false,R={cargar:300,medio:300,fino:200,armado:1}
  const sectorUrbano=()=>true,sectoresNorte=new Set(),T={Group:class{userData={}}},requestIdleCallback=undefined,globalThis={}
  const pausa=()=>new Promise(requestAnimationFrame) // turnos.js: a la vista es el cuadro siguiente
  const scene={userData:{},add(){}},renderer={shadowMap:{}},liberar=()=>{},retirar=()=>{},construir=pasos??function*(){},registrar=()=>{}
  ${fuente.slice(fuente.indexOf('const radio=mobile?')).replace('export function sectores','function sectores').replace(' function pedir(t){',' function pedir(t){pedidos(t,fallos,tropezar,id=>cache.set(id,[]));return;')}
  return sectores()`)({now:()=>reloj.t},telefono,llegada,r=>{reloj.t+=100;reloj.paso?.();setImmediate(r)},reloj.pedido??(()=>{}),reloj.pasos)
 const dura=async(tel,llegando,pedido)=>{const reloj={t:0,pedido},ll={cuando:0};reloj.paso=()=>{if(reloj.t<llegando)ll.cuando=reloj.t};await assert.rejects(crear(tel,ll,reloj).centrar(40,-60));return reloj.t}
 for(const tel of [false,true]){const sigue=await dura(tel,50000),quieto=await dura(tel,0);assert.ok(sigue>=89000&&sigue<91000,'llegando '+sigue);assert.ok(quieto>=40000&&quieto<40400,'sin red '+quieto)}
 const falla=(t,fallos,tropezar)=>{if(t.d===0){fallos.set(t.id,Infinity);tropezar(t.id)}}
 for(const tel of [false,true])assert.ok(await dura(tel,0,falla)>=40000,'un tropiezo no tumba la carga')
 // Tres fallas seguidas de la cuadra propia en menos de 30 s son un corte corto de la red; si siguen, no hay más que esperar.
 {const insiste=(t,fallos,tropezar)=>{if(t.d===0)tropezar(t.id)};const d=await dura(false,0,insiste);assert.ok(d>30000&&d<31000,'cuadra propia '+d)}
 // Oculta cinco minutos a los 5 s de carga: al volver sigue teniendo casi todo su tiempo.
 {
  const reloj={t:0},ll={cuando:0};let oculta=false;reloj.paso=()=>{if(!oculta&&reloj.t>=5000){oculta=true;reloj.t+=300000}}
  await assert.rejects(crear(true,ll,reloj).centrar(40,-60));assert.ok(reloj.t>=338000&&reloj.t<341000,'oculta '+reloj.t)
 }
 // Un equipo lento que arma una cuadra durante tres minutos, sin que llegue nada, está avanzando.
 {
  const reloj={t:0,armados:0,pedido:(t,fallos,tropezar,llego)=>llego(t.id)};reloj.pasos=function*(){for(let k=0;k<1800;k++){reloj.t+=100;reloj.armados++;yield}}
  await crear(false,{cuando:0},reloj).centrar(40,-60);assert.ok(reloj.armados>=1800&&reloj.t>=180000,'armó '+reloj.armados)
 }
}
// Las imágenes se abren y se reducen en un ayudante; si no puede con una, o se cae, se abren aquí.
{
 const aqui=[],hilos=[],g={createImageBitmap:async(a,...o)=>{aqui.push([a,...o]);return {de:'aquí'}},Worker:class{constructor(){hilos.push(this);this.cola=[]}postMessage(m){this.cola.push(m)}terminate(){this.fin=true}}}
 abrirAparte(g);assert.equal(hilos.length,1)
 const h=hilos[0],foto=new Blob(['x']),o={resizeWidth:512},responder=i=>{const [k]=h.cola.shift();h.onmessage({data:[k,i]})}
 const a=g.createImageBitmap(foto,o),b=g.createImageBitmap(foto);assert.deepEqual(h.cola.map(m=>m.slice(1)),[[foto,o],[foto,undefined]])
 responder({de:'ayudante'});responder(null);assert.equal((await a).de,'ayudante');assert.equal((await b).de,'aquí');assert.equal(aqui.length,1)
 await g.createImageBitmap(foto,0,0,8,8);await g.createImageBitmap({lienzo:1});assert.deepEqual(aqui.slice(1),[[foto,0,0,8,8],[{lienzo:1}]],'sólo archivos enteros van al ayudante')
 const c=g.createImageBitmap(foto,o);h.onerror({});assert.equal((await c).de,'aquí');assert.ok(h.fin);await g.createImageBitmap(foto,o);assert.equal(aqui.length,5);assert.equal(h.cola.length,1)
 const sin={createImageBitmap:async()=>1,Worker:class{constructor(){throw Error('bloqueado')}}};abrirAparte(sin);assert.equal(await sin.createImageBitmap(foto),1)
 // Si ni siquiera se le puede entregar el pedido, se abre aquí de una vez.
 const mudo={createImageBitmap:async()=>({de:'aquí'}),Worker:class{postMessage(){throw Error('DataCloneError')}terminate(){}}};abrirAparte(mudo);assert.equal((await mudo.createImageBitmap(foto,o)).de,'aquí')
 // Un ayudante que recibe y no contesta: a los 10 s se cierra y lo pendiente se abre aquí. El que contesta a tiempo no se cierra.
 {
  const reales=[globalThis.setTimeout,globalThis.clearTimeout],citas=[],abiertas=[],hs=[]
  globalThis.setTimeout=(f,ms)=>{const c={f,ms};citas.push(c);return c};globalThis.clearTimeout=c=>{if(c)c.f=null}
  try{
   const g={createImageBitmap:async a=>{abiertas.push(a);return {de:'aquí'}},Worker:class{constructor(){hs.push(this)}postMessage(m){this.m=m}terminate(){this.fin=true}}};abrirAparte(g)
   const a=g.createImageBitmap(foto,o);hs[0].onmessage({data:[hs[0].m[0],{de:'ayudante'}]});assert.equal((await a).de,'ayudante');assert.equal(citas[0].f,null,'el reloj se quita al contestar')
   const b=g.createImageBitmap(foto,o),c=g.createImageBitmap(foto);assert.deepEqual(citas.slice(1).map(c=>c.ms),[10000,10000]);citas[1].f()
   assert.deepEqual([(await b).de,(await c).de,abiertas.length,hs[0].fin,citas[2].f],['aquí','aquí',2,true,null])
  }finally{[globalThis.setTimeout,globalThis.clearTimeout]=reales}
 }
 // El programa del ayudante contesta nulo si la imagen no abre o no se puede entregar; nunca se queda callado.
 {
  let texto;class Archivo extends Blob{constructor(p,q){super(p,q);if(q?.type==='text/javascript')texto=p[0]}}
  const previo=globalThis.Blob;globalThis.Blob=Archivo;try{abrirAparte({createImageBitmap:async()=>1,Worker:class{}})}finally{globalThis.Blob=previo}
  for(const [abre,entrega,llega] of [[true,true,'imagen'],[false,true,null],[true,false,null]]){
   const dichos=[],self={},decir=(m,t)=>{if(t&&!entrega)throw Error('DataCloneError');dichos.push(m)}
   Function('self','createImageBitmap','postMessage','self.'+texto)(self,async()=>{if(!abre)throw Error('dañada');return 'imagen'},decir)
   await self.onmessage({data:[7,foto,o]});assert.deepEqual(dichos,[[7,llega]])
  }
 }
 assert.match(leer('turnos.js'),/if\(\/Android\/\.test\(navigator\.userAgent\)\)abrirAparte/)
}
// Tantas a la vez como se diga, contando hasta el último byte; las urgentes primero.
{
 const abiertas=[],orden=[],g={fetch:async u=>{orden.push(u);let fin;const cuerpo=new ReadableStream({start(c){fin=()=>{c.enqueue(new Uint8Array(3));c.close()}}});abiertas.push(()=>fin());return new Response(cuerpo)}}
 repartirDescargas(g,2)
 const leidas=['a','b','c','d','e'].map((u,i)=>g.fetch(u,{priority:u==='e'?'high':u==='c'?'low':'auto'}).then(r=>i%2?r.arrayBuffer():new Response(r.body.pipeThrough(new TransformStream())).arrayBuffer()))
 const quieto=()=>new Promise(r=>setTimeout(r,5))
 await quieto();assert.deepEqual(orden,['a','b'],'esperan turno')
 for(let i=0;i<5;i++){abiertas[i]?.();await quieto()}
 assert.deepEqual(orden,['a','b','e','d','c']);for(const b of await Promise.all(leidas))assert.equal(b.byteLength,3)
 const una=turnos(1),x=await una();let y=false;una().then(()=>{y=true});x();x();await quieto();assert.ok(y)
}
// El plazo de una descarga cuenta desde que le toca el turno, y una conexión colgada suelta el suyo a los 20 s.
{
 const reales={setTimeout:globalThis.setTimeout,clearTimeout:globalThis.clearTimeout,timeout:AbortSignal.timeout},citas=[],plazos=[]
 const quieto=()=>new Promise(r=>reales.setTimeout(r,5))
 try{
  globalThis.setTimeout=(f,ms)=>{const c={f,ms};citas.push(c);return c};globalThis.clearTimeout=c=>{if(c)c.f=null};AbortSignal.timeout=ms=>{plazos.push(ms);return new AbortController().signal}
  const g={fetch:()=>new Promise(()=>{})},empezo=[];repartirDescargas(g,1)
  g.fetch('a',{plazo:8000,alEmpezar:()=>empezo.push('a')});g.fetch('b',{plazo:9000,alEmpezar:()=>empezo.push('b')});await quieto()
  assert.deepEqual([plazos,empezo],[[8000],['a']],'b todavía no gasta su plazo')
  const c=citas.find(c=>c.ms===20000&&c.f);c.f();await quieto()
  assert.deepEqual([plazos,empezo],[[8000,9000],['a','b']],'la colgada dejó pasar')
 }finally{Object.assign(globalThis,{setTimeout:reales.setTimeout,clearTimeout:reales.clearTimeout});AbortSignal.timeout=reales.timeout}
}
// Ninguna descarga con plazo propio se salta la regla en celular.
for(const f of ['edificiosFoto.js','iluminacion.js'])assert.ok(!/fetch\([^)]*AbortSignal\.timeout/.test(leer(f)),f)
// Un catálogo de fotos que falla se vuelve a pedir mientras la cuadra siga puesta, cada vez más espaciado; lo de cuadras que ya no
// están se suelta.
{
 const fuente=leer('ciudad.js'),trozo=fuente.slice(fuente.indexOf(' const espejada=new Map(),faltaFoto=new Map()'),fuente.indexOf(' let arriba=false\n let catalogoFoto'))
 let ahora=0;const pedidos=[],olvidados=[],activos=new Map([['1_1',{i:1,j:1}]]),cache=new Map(),modelosFoto=new Map([['9_9',{olvidarFotos:id=>olvidados.push(id)}],['1_1',{}],['2_2',{}]]);cache.set('2_2',[])
 const m=Function('performance','min','activos','cache','recibidos','peticiones','esperanModelo','modelosFoto','tarea','pedirModelos',trozo+'\nreturn {repetirFoto,cuidarFotos,faltaFoto}')({now:()=>ahora},Math.min,activos,cache,new Map(),new Map(),new Set(),modelosFoto,null,(id,i,j)=>{pedidos.push([ahora,id,i,j]);m.repetirFoto(id)})
 m.repetirFoto('1_1');m.repetirFoto('8_8')
 for(;ahora<200000;ahora+=1000)m.cuidarFotos()
 assert.deepEqual(pedidos.map(p=>p[0]),[5000,20000,65000,125000,185000]);assert.deepEqual(pedidos[0].slice(1),['1_1',1,1]);assert.ok(!m.faltaFoto.has('8_8'))
 assert.deepEqual([olvidados,[...modelosFoto.keys()]],[['9_9'],['1_1','2_2']])
 const {espera}=await import('../dist/edificiosFoto.js').catch(()=>({}))
 if(espera)assert.deepEqual([0,1,2,3,9].map(espera),[5000,15000,45000,60000,60000])
 assert.ok(leer('autosReales.js').includes('telefono?performance.now()+60000:Infinity'))
}
// Volver a una cuadra que perdió su copia para los espejos la rehace una vez, aunque no cambie de nivel; en computador, nunca.
{
 const fuente=leer('ciudad.js'),i=fuente.indexOf(' function siguiente(x,z,now'),trozo=fuente.slice(i,fuente.indexOf(' const listo=(r=165)',i))
 const veces=(telefono,marca)=>{
  const q={n:2,g:{userData:{sinEspejo:marca}},d:[]},hechas=[]
  const f=Function('telefono','activos','objetivos','construir','espejada','T','modelosFoto',`let pendientes=true,tarea=null,cargandoLocales=false,reintento=0,esperarHasta=0
   const locales={},cache=new Map(),recibidos=new Map(),esperanModelo=new Set(),R={fino:88},medir=null,prepararProgramas=null,cortar=null,calles=null
   function turno(){tarea=null}
   ${trozo};return now=>{pendientes=true;siguiente(0,0,now,8,null,null)}`)(telefono,new Map([['1_1',q]]),[{id:'1_1',n:2,d:40,delante:40,prioridad:3}],()=>hechas.push(1),new Map(),{Group:class{userData={}}},new Map())
  for(let now=1000;now<19000;now+=500)f(now)
  return hechas.length
 }
 assert.deepEqual([veces(true,true),veces(true,undefined),veces(false,true)],[1,0,0])
 const e=leer('entorno.js');assert.ok(e.includes('o.userData.sinCopias&&!lotes.has(o)&&!preparados.has(o))o.userData.sinEspejo=true'))
}
// Una cuadra que soltó sus copias no se copia vacía a los espejos.
{
 const e=leer('entorno.js'),i=e.indexOf('function activar('),j=e.indexOf('o.userData.sinCopias&&!preparados.has(o))return',i)
 assert.ok(i>0&&j>i&&j<e.indexOf('prepararLote(o)',i),'activar() mira sinCopias antes de copiar')
 const c=leer('ciudad.js');assert.ok(c.indexOf('prepararEspejo(g,d?')<c.indexOf('g.userData.sinCopias=true')&&c.indexOf('g.userData.sinCopias=true')<c.indexOf('soltarMalla(T,o,propia'))
}
// Dos recargas y ni una más hasta poder jugar, aunque cada carga tarde más de un minuto en caerse; sin dónde anotar, ninguna.
// En computador y cuando falla un módulo, una.
{
 const m=new Map(),g={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)}
 assert.deepEqual([otraVez(g,1e6),otraVez(g,1e6+1e5),otraVez(g,1e6+2e5),otraVez(g,1e6+3e5),otraVez(g,1e6+3e6)],[true,true,false,false,true])
 m.clear();assert.deepEqual([otraVez(g,1e6,1),otraVez(g,1e6+1e5,1)],[true,false])
 assert.equal(otraVez({getItem(){throw 1},setItem(){throw 1}},1),false)
 // Página de una versión anterior: se le pregunta al servidor y se recarga una vez por versión. Nunca sin red ni sin dónde anotarlo.
 m.clear();let n=0;const da=(v,ok=true)=>()=>Promise.resolve({ok,text:async()=>`export const VERSION='${v}'`}),pide=(v,r,d=()=>g)=>actualizar(v,r,d,()=>n++)
 assert.equal(await pide('V8.0.2',da('V8.0.2')),false);assert.equal(await pide(undefined,da('V8.0.2')),false)
 assert.equal(await pide('V8.0.2',da('V8.0.3',false)),false);assert.equal(await pide('V8.0.2',()=>Promise.reject(Error('sin red'))),false)
 assert.equal(await pide('V8.0.2',da('<!doctype html>')),false)
 for(const d of [()=>{throw 1},()=>({getItem:()=>null,setItem(){throw 1}})])assert.equal(await pide('V8.0.2',da('V8.0.3'),d),false)
 assert.equal(n,0);assert.deepEqual([await pide('V8.0.2',da('V8.0.3')),await pide('V8.0.2',da('V8.0.3'))],[true,false]);assert.equal(n,1)
 assert.match(leer('graficos.js'),/fetch\('\.\/version\.js',\{cache:'no-store'/)
}
// Lo indispensable se vuelve a pedir si se corta la red, y sólo entonces.
{
 let n=0;const hasta=k=>async()=>{if(++n<k)throw TypeError('Failed to fetch');return n}
 assert.equal(await insistir(hasta(1),[1,1]),1);n=0;assert.equal(await insistir(hasta(3),[1,1]),3);n=0
 await assert.rejects(insistir(hasta(9),[1,1]),/Failed to fetch/);assert.equal(n,3)
 // Un 404 no se repite: hay páginas de relieve que no existen.
 const real=globalThis.fetch,{binario}=await import('../dist/relieve.js');let pedidos=0
 try{globalThis.fetch=async()=>{pedidos++;return {ok:false,status:404}};await assert.rejects(binario('mdt/999_999'),/Falta/);assert.equal(pedidos,1)
  globalThis.fetch=async()=>{if(pedidos++<2)throw TypeError('Load failed');return new Response(new Uint8Array(4))};assert.equal((await binario('mdt/0_0')).byteLength,4)
 }finally{globalThis.fetch=real}
 assert.ok(leer('index.html').includes("insistir(()=>import('./juego.js')"),'un módulo que no bajó se pide otra vez')
 const j=leer('juego.js');assert.ok(/'barrio\.json','vias\.json','ciudad\/nucleo\.json'\]\.map\(f=>insistir\(/.test(j));assert.ok(leer('render.js').includes('insistir(()=>loader.loadAsync('))
}
// Con los gráficos perdidos no se dibuja: ese error detenía el juego aunque después volvieran.
{
 const r=leer('render.js'),trozo=r.slice(r.indexOf('export function draw('),r.indexOf('// Marcar a la gente')).replace('export ','')
 let perdido=true,dibujos=0
 const draw=Function('renderer','dibujarCuadro','let poseCuadro=0,enDibujo=false;'+trozo+'return draw')({getContext:()=>({isContextLost:()=>perdido})},()=>dibujos++)
 const j=leer('juego.js')
 assert.ok(j.includes('function prepararInicio(){\n exigirGraficos()')&&/canal\.port1\.close\(\)\n exigirGraficos\(\)/.test(j)&&/function comprobarInicio\(\)\{\n if\(renderer\.getContext\(\)\.isContextLost\(\)\)return false/.test(j),'sin gráficos no se quita la pantalla de carga')
 draw();assert.equal(dibujos,0);perdido=false;draw();assert.equal(dibujos,1)
}
// Empacar no cambia lo que se ve: misma dirección y mismo color, y al subir se sueltan las copias.
{
 const n=5000,p=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3),v=new T.Vector3()
 for(let i=0;i<n;i++){v.set(Math.sin(i),Math.cos(i*1.7),Math.sin(i*.3)+.01).normalize().toArray(nor,i*3);for(let k=0;k<3;k++)col[i*3+k]=(i*7+k*13)%100/99}
 for(const espejo of [false,true]){
  const g=new T.BufferGeometry(),pon=(k,a,l)=>g.setAttribute(k,new T.BufferAttribute(a,l))
  pon('position',p.slice(),3);pon('normal',nor.slice(),3);pon('color',col.slice(),3);pon('uv',new Float32Array(n*2),2);g.setIndex(new T.BufferAttribute(new Uint16Array(30),1))
  const o={geometry:g,material:{userData:{espejo}}};for(const _ of empacar(T,o)){}
  const N=g.attributes.normal,C=g.attributes.color,a=new T.Vector3(),b=new T.Vector3();assert.equal(C.itemSize,3);assert.equal(C.count,n)
  for(let i=0;i<n;i+=7){a.fromArray(nor,i*3);b.fromBufferAttribute(N,i).normalize();assert.ok(a.angleTo(b)<(espejo?1e-4:.008));assert.ok(Math.abs(C.getY(i)-col[i*3+1])<2e-5)}
  soltarMalla(T,o);for(const q of [N,C.data,g.attributes.position,g.attributes.uv,g.index])q.onUploadCallback()
  assert.equal(N.array.length+C.data.array.length,0);assert.equal(N.count,n);assert.equal(g.attributes.position.array.length,espejo?n*3:0);assert.equal(g.index.count,30)
 }
 // La posición de un vidrio espera a que se midan sus paños, haya subido antes o después.
 {
  const {vidrioMedido}=await import('../dist/soltar.js')
  for(const antes of [true,false]){
   const g=new T.BufferGeometry(),pos=p.slice();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setIndex(new T.BufferAttribute(new Uint32Array(6000),1))
   soltarMalla(T,{geometry:g,material:{userData:{espejo:true}}},true);const q=g.attributes.position
   if(antes)q.onUploadCallback();assert.equal(pos.length,n*3,'sin medir no se suelta')
   vidrioMedido(g);if(!antes){assert.equal(pos.length,n*3);q.onUploadCallback()}
   assert.deepEqual([pos.length,q.array.length,g.index.array.length],[0,0,6000])
  }
 }
 // De una malla propia los arreglos se devuelven ya; no el índice (encuadre.js lo recorta) ni el que leen las briznas.
 for(const enUso of [false,true]){
  const g=new T.BufferGeometry(),pos=p.slice(),normal=nor.slice(),color=col.slice(),indice=new Uint32Array(6000)
  for(const [k,a] of [['position',pos],['normal',normal],['color',color]])g.setAttribute(k,new T.BufferAttribute(a,3))
  g.setIndex(new T.BufferAttribute(indice,1));g.attributes.position.enUso=enUso
  const o={geometry:g,material:{userData:{}}};for(const _ of empacar(T,o,4096,true)){}
  assert.deepEqual([normal.length,color.length,pos.length],[0,0,n*3],'los decimales mueren al empacar')
  const N=g.attributes.normal,b=N.array;soltarMalla(T,o,true);assert.equal(b.length,n*4,'nada se suelta antes de subir')
  for(const q of [N,g.attributes.color.data,g.attributes.position,g.index])q.onUploadCallback()
  assert.deepEqual([b.length,pos.length,indice.length,g.attributes.position.array.length,g.index.array.length],[0,enUso?n*3:0,6000,0,0])
 }
}
// Un lienzo se vacía apenas sube la última textura que lo usa; el que se vuelve a pintar (`repinta`) queda como estaba.
{
 class Lienzo{constructor(w,h){this.width=w;this.height=h}}
 const previo=globalThis.HTMLCanvasElement;globalThis.HTMLCanvasElement=Lienzo
 const {soltarLienzos,vaciarLienzo}=await import('../dist/soltar.js'),de=o=>Object.getOwnPropertyDescriptor(o,'needsUpdate'),antes=de(T.CanvasTexture.prototype)
 try{
  soltarLienzos(T)
  const c=new Lienzo(64,32),a=new T.CanvasTexture(c),b=new T.CanvasTexture(c),sube=t=>t.onUpdate(t)
  assert.deepEqual([a.version,b.version],[1,1]);vaciarLienzo(c);assert.equal(c.width,64,'dos lo esperan')
  sube(a);assert.equal(c.width,64,'falta la otra');sube(b);assert.deepEqual([c.width,c.height,a.image.width,b.image.height],[0,0,64,32])
  const d=new Lienzo(8,8),e=new T.CanvasTexture(d);e.userData.repinta=true;sube(e);assert.deepEqual([d.width,e.image===d],[8,true])
  const f=new Lienzo(8,8);new T.CanvasTexture(f);vaciarLienzo(f);assert.equal(f.width,0)
 }finally{globalThis.HTMLCanvasElement=previo;delete T.Texture.prototype.onUpdate;if(antes)Object.defineProperty(T.CanvasTexture.prototype,'needsUpdate',antes);else delete T.CanvasTexture.prototype.needsUpdate}
 // Los corredores que repintan un aviso cuando llega su logo están anotados en calles.js; nadie más lo hace.
 const {readdirSync}=await import('node:fs'),repintan=readdirSync(new URL('../dist/',import.meta.url)).filter(f=>f.endsWith('.js')&&/CanvasTexture/.test(leer(f))&&/new Image\b/.test(leer(f))&&!f.startsWith('three'))
 assert.deepEqual(repintan.sort(),['calle100.js','calle116.js','calle94.js'],'anotar el corredor en REPINTAN (calles.js)')
 // Y quien marca su CanvasTexture para subir otra vez también se anota. La de una persona se marca al nacer, antes de subir.
 const vuelveAMarcar=s=>[...s.matchAll(/([\w$]+)\.needsUpdate/g)].some(m=>{const antes=[...s.slice(0,m.index).matchAll(/([\w$]+)=new [\w$]+\.(\w+)\(/g)].filter(x=>x[1]===m[1]).at(-1);return antes?.[2]==='CanvasTexture'})
 const otraVez=readdirSync(new URL('../dist/',import.meta.url)).filter(f=>f.endsWith('.js')&&!f.startsWith('three')&&/CanvasTexture\(/.test(leer(f))&&vuelveAMarcar(leer(f)))
 assert.deepEqual(otraVez.sort(),['cabinaSITP.js','cabinaTM.js','calle100.js','calle116.js','calle94.js','modeloAvioneta.js','modelosPersonas.js'],'lleva userData.repinta');assert.match(leer('modeloAvioneta.js'),/CanvasTexture\(vivo\.lienzo\)[^}]*mapa\.userData\.repinta=true/)
 for(const f of ['cabinaSITP.js','cabinaTM.js'])assert.match(leer(f),/for\(const s of \[ruta,estado,arriba\]\)s\.t\.userData\.repinta=true/)
 const {calles}=await import('../dist/calles.js');assert.deepEqual(['0_-3','0_-9','0_-1','0_4','0_9','0_1','99_99'].map(calles.repinta),[true,true,true,false,false,false,false])
}
console.log('Celulares aparte; el computador, como siempre.')
