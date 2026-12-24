// node source/prueba_uso.mjs
// La medición anónima de punta a punta y sin red: qué manda el juego (dist/uso.js), que sólo lo mande en bogo.town,
// y que el servicio (servidor-datos/) rechace lo ajeno, lo grande y lo inválido. La tabla es SQLite de verdad.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {ZONAS,permitido,familiaGPU,navegadorDe,megapixeles,nucleos,limpiar,medicion} from '../dist/uso.js'
import {CAMPOS,validar} from '../servidor-datos/src/campos.js'
import servicio from '../servidor-datos/src/index.js'
const leer=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')

// ---- El juego ----
const CHROME='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36'
function navegador({host='bogo.town',search='',...nav}={}){
 const envios=[],tareas=[],w=new EventTarget(),d=new EventTarget(),lienzo=new EventTarget()
 lienzo.getContext=()=>({RENDERER:1,getExtension:()=>({UNMASKED_RENDERER_WEBGL:2}),getParameter:()=>'ANGLE (Apple, ANGLE Metal Renderer: Apple M1 Max, Unspecified Version)'})
 Object.assign(d,{hidden:false,documentElement:{dataset:{version:'V8.0.66'}},querySelector:()=>lienzo})
 const prohibido=n=>({get(){throw Error('No se debe tocar '+n)}})
 Object.defineProperties(w,{localStorage:prohibido('localStorage'),sessionStorage:prohibido('sessionStorage')});Object.defineProperty(d,'cookie',prohibido('las cookies'))
 return Object.assign(w,{document:d,lienzo,envios,tareas,location:{hostname:host,search},screen:{width:1728,height:1117},devicePixelRatio:2,matchMedia:()=>({matches:false}),performance:{now:()=>8421.7},crypto,
  setInterval:(f,ms)=>{assert.equal(ms,300000);tareas.push(f)},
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
 correr(1,16.7,0,-100);m.enLinea()
 w.dispatchEvent(Object.assign(new Event('error'),{message:"Cannot read 'x' of null en https://bogo.town/juego.js?m=1 de ana@correo.com",filename:'https://bogo.town/juego.js?m=abc',lineno:640}))
 w.dispatchEvent(Object.assign(new Event('unhandledrejection'),{reason:Error('otro')}))
 w.lienzo.dispatchEvent(new Event('webglcontextlost'))
 w.tareas[0]()
 const q=w.envios.at(-1)
 assert.equal(w.envios.length,4);assert.deepEqual(w.envios.map(e=>e.envio),[1,2,3,4]);assert.equal(new Set(w.envios.map(e=>e.id)).size,1)
 assert.deepEqual({cargo:q.cargo,carga_ms:q.carga_ms,jugado_s:q.jugado_s,cortes:q.cortes,zona:q.zona,errores:q.errores,webgl:q.webgl,en_linea:q.en_linea,cierre:q.cierre},
  {cargo:1,carga_ms:8422,jugado_s:121,cortes:1,zona:'Kennedy',errores:2,webgl:'perdido',en_linea:1,cierre:0})
 assert.ok(Math.abs(q.fps-60)<1.5,q.fps);assert.ok(Math.abs(q.ms_p95-40)<1);assert.ok(Math.abs(q.zona_fps-25)<.5)
 assert.equal(q.error,"juego.js:640 · Cannot read 'x' of null en … de …")
 assert.equal(q.gpu,'Apple M1');assert.equal(q.tipo,'computador');assert.equal(q.sistema,'macOS');assert.equal(q.navegador_version,143);assert.equal(q.nucleos,'9 a 12');assert.equal(q.pantalla,'6 a 9');assert.equal(q.dibujo,'3 a 4')
 for(const e of w.envios){assert.ok(validar(e),'el servicio recibe lo que manda el juego');assert.deepEqual(Object.keys(e).filter(k=>!(k in CAMPOS)),[]);assert.ok(JSON.stringify(e).length<1500)}
 // Doce como mucho, y los dos últimos quedan para el cierre.
 for(let i=0;i<40;i++){correr(1,16,0,0);w.tareas[0]()}
 assert.equal(w.envios.length,10)
 for(let i=0;i<5;i++){correr(1,16,0,0);esconder(w)}
 assert.equal(w.envios.length,12);assert.equal(w.envios.at(-1).cierre,1);assert.equal(w.envios.at(-1).envio,12)
}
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

// ---- El servicio ----
const db=new DatabaseSync(':memory:');db.exec(leer('servidor-datos/migrations/0001_sesiones.sql'))
const DATOS={prepare:sql=>{const q=db.prepare(sql);let v=[];const r={bind(...a){v=a;return r},run:async()=>q.run(...v)};return r}}
const w=navegador();{const m=medicion(w);m.arrancar();m.cargado(ajustes)}
const bueno=w.envios[1]
const pedir=(cuerpo,{metodo='POST',origen='https://bogo.town',env={DATOS},ruta='/',...cabeceras}={})=>{
 const r=new Request('https://datos.bogo.town'+ruta,{method:metodo,headers:{...origen&&{origin:origen},...cabeceras},...metodo==='POST'&&{body:typeof cuerpo==='string'||cuerpo instanceof ReadableStream?cuerpo:JSON.stringify(cuerpo),duplex:'half'}})
 Object.defineProperty(r,'cf',{value:{country:'CO'}});return servicio.fetch(r,env).then(q=>q.status)
}
const filas=()=>db.prepare('SELECT * FROM sesiones').all()
for(const [estado,cuerpo,como] of [[403,bueno,{origen:'https://otro.com'}],[403,bueno,{origen:null}],[403,bueno,{origen:'http://bogo.town'}],[403,bueno,{origen:'https://bogo.town.otro.com'}],[405,null,{metodo:'GET'}],[405,null,{metodo:'OPTIONS'}],[404,bueno,{ruta:'/leer'}],
 [413,{...bueno,relleno:'x'.repeat(5000)}],[413,new Blob(['x'.repeat(9000)]).stream()],[400,'no es json'],[400,'[]'],[400,'null'],
 ...[['id','abc'],['id',undefined],['envio',13],['envio',0],['envio',1.5],['envio','2'],['version','8'],['version',"V8.0.66'; DROP TABLE sesiones"],['tipo','nevera'],['gpu','ANGLE (Apple, Apple M1 Max)'],['fps',-1],['fps','60'],['zona','4.67,-74.05'],
  ['paso',99],['error','mira https://otro.com'],['error','a\u0000b'],['error','x'.repeat(141)],['error',{a:1}],['cargo',true],['nucleos',10]].map(([k,v])=>[400,{...bueno,[k]:v}])])
 assert.equal(await pedir(cuerpo,como),estado,JSON.stringify([cuerpo,como])?.slice(0,160))
assert.equal(filas().length,0,'nada de lo rechazado se guarda')
assert.equal(await pedir({...bueno,ip:'1.2.3.4',nombre:'Ana'}),204);assert.equal(await pedir(bueno,{origen:'https://www.bogo.town'}),204)
{const f=filas();assert.equal(f.length,1);assert.equal(f[0].pais,'CO');assert.match(f[0].dia,/^\d{4}-\d\d-\d\d$/);assert.deepEqual(Object.keys(f[0]).sort(),['dia','pais',...Object.keys(CAMPOS)].sort());assert.ok(!JSON.stringify(f).includes('Ana'))}
// Cada envío pone al día la misma fila; el atrasado, el repetido y el 13 no.
await pedir({...bueno,envio:5,jugado_s:300});await pedir({...bueno,envio:3,jugado_s:100});await pedir({...bueno,envio:5,jugado_s:1});await pedir({...bueno,envio:13,jugado_s:999})
assert.deepEqual(filas().map(f=>[f.envio,f.jugado_s]),[[5,300]])
assert.equal(await pedir(bueno,{env:{DATOS,FRENO:{limit:async()=>({success:false})}}}),429)
assert.equal(await pedir(bueno,{env:{DATOS:{prepare(){throw Error('caída')}}}}),503)
// A los 13 meses se borra.
db.prepare("INSERT INTO sesiones (id,dia,envio,version,cargo) VALUES ('vieja',date('now','-14 months'),1,'V8.0.66',1),('casi',date('now','-12 months'),1,'V8.0.66',1)").run()
await servicio.scheduled({},{DATOS});assert.deepEqual(filas().map(f=>f.id).sort(),[bueno.id,'casi'].sort())

// Lo que promete la página al jugador.
const conf=leer('servidor-datos/wrangler.jsonc'),aviso=leer('dist/datos.html')
for(const s of ['"workers_dev": false','"preview_urls": false','"observability": { "enabled": false }','"crons"'])assert.ok(conf.includes(s),s)
assert.match(aviso,/id="medicion"/);assert.match(aviso,/13 meses/);assert.match(aviso,/13 months/);assert.equal(aviso.match(/Global Privacy Control/g).length,2)
console.log('Medición: sólo en bogo.town, sin guardar nada en el navegador, 12 envíos, '+Object.keys(CAMPOS).length+' campos validados y borrado a los 13 meses.')
