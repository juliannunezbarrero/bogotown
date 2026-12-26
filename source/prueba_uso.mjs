// node source/prueba_uso.mjs
// La medición de punta a punta y sin red: qué manda el juego (dist/uso.js), que sólo lo mande en bogo.town,
// y que el servicio (servidor-datos/) rechace lo ajeno, lo grande y lo inválido. La tabla es SQLite de verdad.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {ZONAS,permitido,familiaGPU,navegadorDe,megapixeles,nucleos,limpiar,medicion,modeloDe,tarjeta,origenDe,claseVehiculo,pilaDe} from '../dist/uso.js'
import {CAMPOS,validar} from '../servidor-datos/src/campos.js'
import servicio from '../servidor-datos/src/index.js'
const leer=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')

// ---- El juego ----
const CHROME='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36'
function navegador({host='bogo.town',search='',...nav}={}){
 const envios=[],tareas=[],unaVez=[],guardado=new Map(),w=new EventTarget(),d=new EventTarget(),lienzo=new EventTarget()
 lienzo.getContext=()=>({RENDERER:1,getExtension:()=>({UNMASKED_RENDERER_WEBGL:2}),getParameter:()=>'ANGLE (Apple, ANGLE Metal Renderer: Apple M1 Max, Unspecified Version)'})
 Object.assign(d,{hidden:false,documentElement:{dataset:{version:'V8.0.66'}},querySelector:()=>lienzo})
 const prohibido=n=>({get(){throw Error('No se debe tocar '+n)}})
 // Lo único que toca en el navegador es el número del jugador.
 const llave=k=>assert.equal(k,'bogotown.jugador')
 Object.defineProperties(w,{localStorage:{configurable:true,value:{getItem:k=>(llave(k),guardado.get(k)??null),setItem:(k,v)=>{llave(k);guardado.set(k,v)}}},sessionStorage:prohibido('sessionStorage')});Object.defineProperty(d,'cookie',prohibido('las cookies'))
 return Object.assign(w,{document:d,lienzo,envios,tareas,unaVez,guardado,location:{hostname:host,search},screen:{width:1728,height:1117},devicePixelRatio:2,matchMedia:()=>({matches:false}),performance:{now:()=>8421.7},crypto,
  setInterval:(f,ms)=>{assert.equal(ms,300000);tareas.push(f)},
  setTimeout:(f,ms)=>{assert.equal(ms,8000);unaVez.push(f)},
  navigator:{userAgent:CHROME,maxTouchPoints:0,hardwareConcurrency:10,deviceMemory:16,webdriver:false,sendBeacon:(url,t)=>{assert.equal(url,'https://datos.bogo.town/');envios.push(JSON.parse(t));return true},...nav}})
}
const ajustes=()=>({ancho:3456*.67,alto:2234*.67,calidad:'auto',ahorro:'auto',limitado:0,paso:0,bajadas:0})
const esconder=w=>{w.document.hidden=true;w.document.dispatchEvent(new Event('visibilitychange'));w.dispatchEvent(new Event('pagehide'));w.document.hidden=false;w.document.dispatchEvent(new Event('visibilitychange'))}

// Sólo en el sitio público, con una persona al mando y si no pidió lo contrario.
for(const [si,datos] of [[true,{}],[false,{host:'localhost'}],[false,{host:'127.0.0.1'}],[false,{host:'www.bogo.town'}],[false,{host:'bogo.town.otro.com'}],[false,{webdriver:true}],[false,{globalPrivacyControl:true}],
 [false,{userAgent:CHROME.replace('Chrome','HeadlessChrome')}],[false,{userAgent:'Googlebot/2.1'}],[false,{search:'?pruebas=1'}],[false,{search:'?sliders'}],[true,{search:'?idioma=en&sala=parche'}],[false,{sendBeacon:undefined}]]){
 const w=navegador(datos),m=medicion(w)
 assert.equal(permitido(w.location,w.navigator),si,JSON.stringify(datos))
 m.arrancar();m.cargado(ajustes);for(let t=1;t<9000;t+=16)m.cuadro(t,0,0);esconder(w);w.dispatchEvent(new Event('error'))
 assert.equal(w.envios.length>0,si,JSON.stringify(datos))
}
{
 const w=navegador(),m=medicion(w)
 m.arrancar();m.arrancar()
 assert.equal(w.envios.length,1);assert.equal(w.envios[0].cargo,0);assert.equal(w.envios[0].fps,undefined)
 m.cargado(ajustes)
 // Un minuto a 60 en el Chicó y otro a 25 en Kennedy, con una pausa larga, un corte y un rato en otra pestaña.
 let t=1000
 const correr=(s,ms,x,z)=>{for(let k=0;k<s*1000;k+=ms)m.cuadro(t+=ms,x,z)}
 correr(60,16.7,0,-100);m.pausa();t+=70000;correr(60,40,-7000,10900);m.cuadro(t+=180,-7000,10900)
 w.document.hidden=true;w.document.dispatchEvent(new Event('visibilitychange'));t+=8000;w.document.hidden=false;w.document.dispatchEvent(new Event('visibilitychange'))
 correr(1,16.7,0,-100)
 for(const c of [null,'moto','moto',null,'moto'])m.vehiculo(c);for(const d of [false,true,true,false])m.sala(d);m.viaje(-9500,13300);m.encargo('tinto')
 w.dispatchEvent(Object.assign(new Event('error'),{message:"Cannot read 'x' of null en https://bogo.town/juego.js?m=1 de ana@correo.com",filename:'https://bogo.town/juego.js?m=abc',lineno:640,error:{stack:'TypeError: x\n    at pintar (https://bogo.town/ciudad.js?m=1f:120:9)\n    at https://bogo.town/juego.js?m=abc:640:3'}}))
 w.dispatchEvent(Object.assign(new Event('unhandledrejection'),{reason:Error('otro')}))
 w.lienzo.dispatchEvent(new Event('webglcontextlost'))
 w.tareas[0]()
 const q=w.envios.at(-1)
 assert.equal(w.envios.length,4);assert.deepEqual(w.envios.map(e=>e.envio),[1,2,3,4]);assert.equal(new Set(w.envios.map(e=>e.id)).size,1)
 assert.deepEqual({cargo:q.cargo,carga_ms:q.carga_ms,jugado_s:q.jugado_s,cortes:q.cortes,zona:q.zona,errores:q.errores,webgl:q.webgl,en_linea:q.en_linea,cierre:q.cierre},
  {cargo:1,carga_ms:8422,jugado_s:121,cortes:1,zona:'Kennedy',errores:3,webgl:'perdido',en_linea:1,cierre:0})
 assert.deepEqual(q.eventos.map(e=>e.slice(1)),[['vehículo','moto'],['vehículo','moto'],['sala','entró'],['sala','salió'],['viaje','Bosa'],['encargo','tinto'],
  ['error',"juego.js:640 · Cannot read 'x' of null en … de … · ciudad.js:120 < juego.js:640"],['error',q.eventos[7][2]],['error','El equipo cerró los gráficos']]);assert.match(q.eventos[7][2],/^otro · prueba_uso\.mjs:\d+/);assert.ok(q.eventos.every(e=>e[0]===121))
 assert.equal(q.etapa,'listo');assert.equal(w.envios[0].etapa,'bajando el juego');assert.equal(q.zona_mas,'Kennedy');assert.equal(q.origen,'directo');assert.equal(q.tarjeta,'Apple M1 Max');assert.equal(q.modelo,null)
 assert.equal(q.jugador,w.guardado.get('bogotown.jugador'));assert.notEqual(q.jugador,q.id)
 assert.ok(Math.abs(q.fps-60)<1.5,q.fps);assert.ok(Math.abs(q.ms_p95-40)<1);assert.ok(Math.abs(q.zona_fps-25)<.5)
 assert.equal(q.error,"juego.js:640 · Cannot read 'x' of null en … de …")
 assert.equal(q.gpu,'Apple M1');assert.equal(q.tipo,'computador');assert.equal(q.sistema,'macOS');assert.equal(q.navegador_version,143);assert.equal(q.nucleos,'9 a 12');assert.equal(q.pantalla,'6 a 9');assert.equal(q.dibujo,'3 a 4')
 for(const e of w.envios){assert.ok(validar(e),'el servicio recibe lo que manda el juego');assert.deepEqual(Object.keys(e).filter(k=>!(k in CAMPOS)),[]);assert.ok(JSON.stringify(e).length<2000)}
 // Doce como mucho, y los dos últimos quedan para el cierre.
 for(let i=0;i<40;i++){correr(1,16,0,0);w.tareas[0]()}
 assert.equal(w.envios.length,10)
 for(let i=0;i<5;i++){correr(1,16,0,0);esconder(w)}
 assert.equal(w.envios.length,12);assert.equal(w.envios.at(-1).cierre,1);assert.equal(w.envios.at(-1).envio,12)
}
// El número se repite en la siguiente visita; si no hay dónde guardarlo o está dañado, no se cae nada.
{const w=navegador(),m=medicion(w);m.arrancar();const v=medicion(w);v.arrancar();assert.equal(w.envios[0].jugador,w.envios[1].jugador);assert.notEqual(w.envios[0].id,w.envios[1].id)
 w.guardado.set('bogotown.jugador','<b>ana</b>');medicion(w).arrancar();assert.match(w.envios[2].jugador,/^[0-9a-f-]{36}$/)
 Object.defineProperty(w,'localStorage',{get(){throw Error('bloqueado')}});medicion(w).arrancar();assert.equal(w.envios.length,4);assert.equal(w.envios[3].jugador,null);assert.ok(validar(w.envios[3]))}
// A los 8 segundos avisa en qué paso va; si ya abrió, no.
{const w=navegador(),m=medicion(w);m.arrancar();m.etapa('armando la cuadra');w.unaVez[0]();assert.deepEqual(w.envios.map(e=>[e.cargo,e.etapa]),[[0,'bajando el juego'],[0,'armando la cuadra']])
 m.cargado(ajustes);m.etapa('calles y tráfico');w.unaVez[0]();assert.equal(w.envios.length,3);assert.equal(w.envios[2].etapa,'listo')}
// Ni con la partida más movida se pasa del tamaño que recibe el servicio.
{const w=navegador(),m=medicion(w);m.arrancar();m.cargado(ajustes);for(let i=0;i<99;i++){m.viaje(-1109,12848);const e=Error('ñ'.repeat(200)+i);w.dispatchEvent(Object.assign(new Event('error'),{message:i+'ñ'.repeat(200),filename:'https://bogo.town/juego.js',lineno:i,error:e}))}
 esconder(w);const e=w.envios.at(-1);assert.equal(e.eventos.length,70);assert.equal(e.eventos.filter(q=>q[1]==='error').length,10);assert.equal(e.errores,99);assert.ok(validar(e));assert.ok(Buffer.byteLength(JSON.stringify(e))<8192)}
// Chrome y Edge dan el modelo aparte.
{const w=navegador({userAgentData:{getHighEntropyValues:async()=>({model:'SM-S911B',platformVersion:'15.0.0'})}}),m=medicion(w);m.arrancar();await 0;await 0;m.cargado(ajustes);assert.equal(w.envios[1].modelo,'SM-S911B');assert.equal(w.envios[1].sistema_version,15);assert.ok(validar(w.envios[1]))}
// Quien se va cargando, y el fallo que no deja abrir.
{const w=navegador(),m=medicion(w);m.arrancar();m.fallo(TypeError('Failed to fetch dynamically imported module: https://bogo.town/juego.js'));esconder(w);esconder(w)
 assert.deepEqual(w.envios.map(e=>[e.cargo,e.cierre]),[[0,0],[0,0],[0,1]]);assert.equal(w.envios[2].error,'Failed to fetch dynamically imported module: …')}
// Nada de esto puede tumbar el juego.
{const w=navegador({sendBeacon(){throw Error('bloqueado')}}),m=medicion(w);m.arrancar();m.cargado(ajustes);m.cuadro(1,0,0);esconder(w)}
{const w=navegador();w.crypto={};const m=medicion(w);m.arrancar();m.cuadro(1,0,0);m.cargado(ajustes);m.fallo('x');assert.equal(w.envios.length,0)}

for(const [s,f] of [['ANGLE (Intel, Intel(R) Iris(R) Xe Graphics (0x9A49) Direct3D11 vs_5_0 ps_5_0, D3D11)','Intel Iris'],['Intel(R) UHD Graphics 620','Intel UHD'],['ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 Laptop GPU Direct3D11)','NVIDIA RTX 30'],
 ['NVIDIA GeForce GTX 1650','NVIDIA GTX 16'],['NVIDIA GeForce MX450','NVIDIA'],['AMD Radeon RX 6600 XT','AMD RX 6000'],['AMD Radeon(TM) Graphics','AMD'],['Adreno (TM) 650','Adreno 600'],['Mali-G78 MP14','Mali'],['Apple GPU','Apple'],
 ['Google SwiftShader','por software'],['Tarjeta rara 9000','otra'],['',null]]){assert.equal(familiaGPU(s),f,s);assert.ok(f===null||CAMPOS.gpu.lista.includes(f),f)}
for(const [ua,dedos,espera] of [['Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1',5,['iOS',18,'Safari',26]],
 ['Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Safari/605.1.15',5,['iOS',null,'Safari',26]],
 ['Mozilla/5.0 (Linux; Android 15; SM-S911B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/28.0 Chrome/130.0.0.0 Mobile Safari/537.36',5,['Android',15,'Samsung',28]],
 ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0',0,['Windows',null,'Edge',143]],
 ['Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Instagram 350.0',5,['iOS',18,'dentro de otra app',null]],['algo',0,['otro',null,'otro',null]]]){
 const q=navegadorDe(ua,dedos);assert.deepEqual(Object.values(q),espera,ua);assert.ok(CAMPOS.sistema.lista.includes(q.sistema)&&CAMPOS.navegador.lista.includes(q.navegador))}
for(const v of [1e5,1.5e6,2e6,8e6,2e7])assert.ok(CAMPOS.pantalla.lista.includes(megapixeles(v)))
for(const n of [1,2,4,8,10,64])assert.ok(CAMPOS.nucleos.lista.includes(nucleos(n)))
assert.equal(nucleos(undefined),null);assert.equal(megapixeles(NaN),null)
assert.ok(limpiar('x'.repeat(999)).length<=140);assert.ok(!limpiar('en /Users/ana/juego.js y C:\\Users\\ana').includes('ana'))
assert.deepEqual(ZONAS.map(z=>z[0]).sort(),[...CAMPOS.zona.lista].sort())

const IPHONE='Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1'
for(const [ua,dedos,e] of [[IPHONE,5,'iPhone 393x852'],['Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) Mobile/15E148 Instagram 350.0 (iPhone14,5; iOS 18_1; es_CO)',5,'iPhone14,5'],['Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Version/26.1 Safari/605.1.15',5,'iPad 393x852'],
 ['Mozilla/5.0 (Linux; Android 14; SM-A546E Build/UP1A.231005.007; wv) AppleWebKit/537.36',5,'SM-A546E'],['Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36',5,null],['Mozilla/5.0 (Android 14; Mobile; rv:140.0) Gecko/140.0 Firefox/140.0',5,null],[CHROME,0,null],['',0,null]]){
 const q=modeloDe(ua,dedos,{width:852,height:393});assert.equal(q,e,ua);assert.ok(q===null||CAMPOS.modelo.patron.test(q))}
for(const [s,e] of [['ANGLE (NVIDIA, NVIDIA GeForce RTX 3060 Laptop GPU (0x00002520) Direct3D11 vs_5_0 ps_5_0, D3D11)','NVIDIA GeForce RTX 3060 Laptop GPU'],['ANGLE (Intel, Intel(R) UHD Graphics 620 (0x5917) Direct3D11 vs_5_0 ps_5_0, D3D11)','Intel UHD Graphics 620'],['Adreno (TM) 650','Adreno 650'],['Mali-G78 MP14','Mali-G78 MP14'],['Apple GPU','Apple GPU'],[null,null]]){
 assert.equal(tarjeta(s),e,s);assert.ok(e===null||CAMPOS.tarjeta.patron.test(e),e)}
for(const [r,ua,e] of [['https://t.co/abc','','X'],['https://www.google.com.co/','','Google'],['https://l.instagram.com/?u=x','','Instagram'],['','… Instagram 350.0','Instagram'],['android-app://com.whatsapp/','','WhatsApp'],['https://bogo.town/en','','el mismo juego'],['https://blog.ana.com/secreto?correo=a','','otro sitio'],['','','directo'],['basura','','directo'],['https://lm.facebook.com/','','Facebook'],['https://maxt.co/','','otro sitio']]){
 assert.equal(origenDe(r,ua),e,r);assert.ok(CAMPOS.origen.lista.includes(e))}
const evento=(...e)=>validar({id:'00000000-0000-4000-8000-000000000000',envio:1,version:'V8.0.81',cargo:1,eventos:[e]})
for(const c of [{},{avion:1},{ride:1,tipo:'ebike'},{ride:1,tipo:'moto'},{tm:1},{real:'ambulancia'},{bus:{}},{taxi:1},{sport:1}])assert.ok(evento(3,'vehículo',claseVehiculo(c)),claseVehiculo(c))
assert.equal(claseVehiculo(null),null);assert.ok(evento(3,'vehículo','TransMilenio de pasajero'))
for(const e of [[3,'viaje','Medellín'],[-1,'viaje','Bosa'],[3,'otro','Bosa'],[3,'toString','Bosa'],[3,'viaje'],[3,'encargo','<b>'],[3,'sala','parche']])assert.equal(evento(...e),null,JSON.stringify(e))
assert.equal(pilaDe('pintar@https://bogo.town/ciudad.js?m=1:12:9\njuego.js:3:1'),'ciudad.js:12 < juego.js:3');assert.equal(pilaDe(null),'')
assert.ok(evento(3,'error','juego.js:640 · algo'));assert.equal(evento(3,'error','mira https://otro.com'),null)
// Los pasos de la carga que nombra el juego son los que acepta el servicio.
{const pasos=[...leer('dist/juego.js').matchAll(/uso\.etapa\('([^']+)'\)/g)].map(m=>m[1]);assert.deepEqual(['bajando el juego',...pasos,'listo'],CAMPOS.etapa.lista)}

// ---- El servicio ----
const db=new DatabaseSync(':memory:');for(const f of ['0001_sesiones','0002_entender','0003_fecha_exacta'])db.exec(leer(`servidor-datos/migrations/${f}.sql`))
const DATOS={prepare:sql=>{const q=db.prepare(sql);let v=[];const r={bind(...a){v=a;return r},run:async()=>q.run(...v)};return r}}
const w=navegador();{const m=medicion(w);m.arrancar();m.cargado(ajustes)}
const bueno=w.envios[1]
const pedir=(cuerpo,{metodo='POST',origen='https://bogo.town',env={DATOS},ruta='/',...cabeceras}={})=>{
 const r=new Request('https://datos.bogo.town'+ruta,{method:metodo,headers:{...origen&&{origin:origen},...cabeceras},...metodo==='POST'&&{body:typeof cuerpo==='string'||cuerpo instanceof ReadableStream?cuerpo:JSON.stringify(cuerpo),duplex:'half'}})
 Object.defineProperty(r,'cf',{value:{country:'CO'}});return servicio.fetch(r,env).then(q=>q.status)
}
const filas=()=>db.prepare('SELECT * FROM sesiones').all()
for(const [estado,cuerpo,como] of [[403,bueno,{origen:'https://otro.com'}],[403,bueno,{origen:null}],[403,bueno,{origen:'http://bogo.town'}],[403,bueno,{origen:'https://bogo.town.otro.com'}],[405,null,{metodo:'GET'}],[405,null,{metodo:'OPTIONS'}],[404,bueno,{ruta:'/leer'}],
 [413,{...bueno,relleno:'x'.repeat(8200)}],[413,new Blob(['x'.repeat(9000)]).stream()],[400,'no es json'],[400,'[]'],[400,'null'],
 ...[['id','abc'],['id',undefined],['envio',13],['envio',0],['envio',1.5],['envio','2'],['version','8'],['version',"V8.0.66'; DROP TABLE sesiones"],['tipo','nevera'],['gpu','ANGLE (Apple, Apple M1 Max)'],['fps',-1],['fps','60'],['zona','4.67,-74.05'],
  ['paso',99],['error','mira https://otro.com'],['error','a\u0000b'],['error','x'.repeat(141)],['error',{a:1}],['cargo',true],['nucleos',10]].map(([k,v])=>[400,{...bueno,[k]:v}])])
 assert.equal(await pedir(cuerpo,como),estado,JSON.stringify([cuerpo,como])?.slice(0,160))
assert.equal(filas().length,0,'nada de lo rechazado se guarda')
assert.equal(await pedir({...bueno,ip:'1.2.3.4',nombre:'Ana'}),204);assert.equal(await pedir(bueno,{origen:'https://www.bogo.town'}),204)
{const f=filas();assert.equal(f.length,1);assert.equal(f[0].pais,'CO');assert.equal(f[0].hora,(new Date().getUTCHours()+19)%24);assert.equal(f[0].eventos,'[]');assert.match(f[0].dia,/^\d{4}-\d\d-\d\d$/);assert.deepEqual(Object.keys(f[0]).sort(),['dia','hora','creada','ultimo_aviso','pais',...Object.keys(CAMPOS)].sort());assert.ok(!JSON.stringify(f).includes('Ana'))}
// Cada envío pone al día la misma fila; el atrasado, el repetido y el 13 no.
// La fecha exacta es la del primer aviso; la del último avanza sólo con uno nuevo.
const ahora=()=>Math.floor(Date.now()/1000),cerca=(t,b)=>assert.ok(Math.abs(t-b)<=5,t+' ≠ '+b),atrasar=()=>db.exec('UPDATE sesiones SET creada=1000,ultimo_aviso=2000')
{const [f]=filas();cerca(f.creada,ahora());cerca(f.ultimo_aviso,ahora())}
atrasar();await pedir({...bueno,envio:5,jugado_s:300});{const [f]=filas();assert.equal(f.creada,1000);cerca(f.ultimo_aviso,ahora())}
atrasar();await pedir({...bueno,envio:3,jugado_s:100});{const [f]=filas();assert.deepEqual([f.creada,f.ultimo_aviso],[1000,2000])}
await pedir({...bueno,envio:5,jugado_s:1});await pedir({...bueno,envio:13,jugado_s:999})
assert.deepEqual(filas().map(f=>[f.envio,f.jugado_s]),[[5,300]])
assert.equal(await pedir(bueno,{env:{DATOS,FRENO:{limit:async()=>({success:false})}}}),429)
assert.equal(await pedir(bueno,{env:{DATOS:{prepare(){throw Error('caída')}}}}),503)
// A los 13 meses se borra.
db.prepare("INSERT INTO sesiones (id,dia,envio,version,cargo) VALUES ('vieja',date('now','-14 months'),1,'V8.0.66',1),('casi',date('now','-12 months'),1,'V8.0.66',1)").run()
await servicio.scheduled({},{DATOS});assert.deepEqual(filas().map(f=>f.id).sort(),[bueno.id,'casi'].sort())

// Lo que promete la página al jugador.
const conf=leer('servidor-datos/wrangler.jsonc'),aviso=leer('dist/datos.html')
for(const s of ['"workers_dev": false','"preview_urls": false','"observability": { "enabled": false }','"crons"'])assert.ok(conf.includes(s),s)
assert.match(aviso,/id="medicion"/);assert.match(aviso,/<\/html>\s*$/);assert.match(aviso,/13 meses/);assert.match(aviso,/13 months/);assert.equal(aviso.match(/Global Privacy Control/g).length,2)
console.log('Medición: sólo en bogo.town, con un solo número guardado en el navegador, 12 envíos, '+Object.keys(CAMPOS).length+' campos validados y borrado a los 13 meses.')
