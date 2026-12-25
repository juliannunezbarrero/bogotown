// node source/prueba_hud.mjs
// El pórtico, la estrella, las borlas y los avisos flotantes, con una página de mentira: qué dice cada letrero, hacia dónde
// apunta la flecha y que no se escriba nada cuando nada cambia.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../dist/three.module.min.js'
const leer=f=>readFileSync(new URL('../dist/'+f,import.meta.url),'utf8')

let escrituras=0
class Nodo{
 #texto='';#oculto=false;#clase='';partes=new Map();clases=new Set()
 constructor(){
  this.style=new Proxy({},{set(o,k,v){escrituras++;o[k]=v;return true}})
  this.classList={toggle:(c,v)=>{escrituras++;v?this.clases.add(c):this.clases.delete(c)},contains:c=>this.clases.has(c)}
 }
 get textContent(){return this.#texto} set textContent(v){escrituras++;this.#texto=v}
 get hidden(){return this.#oculto} set hidden(v){escrituras++;this.#oculto=v}
 get className(){return this.#clase} set className(v){escrituras++;this.#clase=v}
 setAttribute(k,v){escrituras++;this[k]=v}
 insertAdjacentHTML(){}
 querySelector(k){if(!this.partes.has(k))this.partes.set(k,new Nodo());return this.partes.get(k)}
}
const nodos={},id=k=>nodos[k]??=new Nodo()
let tactil=false
Object.assign(globalThis,{document:{getElementById:id,body:new Nodo(),fonts:{load(){return Promise.resolve()}}},innerWidth:1440,innerHeight:900,addEventListener(){},matchMedia:()=>({get matches(){return tactil}})})
const {tablero,unidad}=await import('../dist/hud.js')

const p={x:0,z:0,a:0,aim:0,v:0,seat:null},avisos=[]
const camera=new T.PerspectiveCamera(71,1.6,.1,1000);camera.position.set(0,2,0);camera.updateMatrixWorld()
let mision=null,turno=null,cerca={titulo:'Domicilio: almuerzo',x:0,z:-150,dist:150},libres=10,cancelada=0,alternado=0
const hud=tablero({T,camera,p,altura:()=>0,say:t=>avisos.push(t),
 mision:{cartel:()=>mision,cercana:()=>cerca,get libres(){return libres},cancelar(){cancelada++}},
 camello:{cartel:()=>turno,alternar(){alternado++}}})
const rumbo=id('rumbo'),cuenta=id('cuenta'),estrella=id('estrella'),meta=id('meta'),dock=id('dock')
const dice=n=>[n.querySelector('b').textContent,n.querySelector('small').textContent]
const pasar=datos=>{hud.actualizar(datos);hud.cuadro()}

// Sin encargo: el más cercano en amarillo y cuántos quedan.
pasar()
assert.equal(rumbo.hidden,false);assert.equal(rumbo.className,'cartel amarillo flechado')
assert.deepEqual(dice(rumbo),['150 m','Domicilio: almuerzo'])
assert.deepEqual(dice(estrella),['10','encargos'])
assert.equal(cuenta.hidden,true);assert.equal(meta.hidden,true,'el rombo del personaje ya se ve en la calle')
estrella.onclick({stopPropagation(){}});assert.equal(avisos.length,1);rumbo.onclick({stopPropagation(){}});assert.equal(avisos.length,2);assert.equal(cancelada,0)
libres=1;pasar();assert.deepEqual(dice(estrella),['1','encargo']);libres=10

// La flecha: 0 al frente y crece hacia la derecha, sin importar hacia dónde se mire.
const angulo=()=>{const r=Number(rumbo.querySelector('svg').style.transform.match(/^rotate\((.*)rad\)$/)[1]);return Math.atan2(Math.sin(r),Math.cos(r))}
for(const [x,z,a,aim,esperado] of [[0,-150,0,0,0],[150,0,0,0,Math.PI/2],[-150,0,0,0,-Math.PI/2],[150,0,Math.PI/2,0,0],[0,-150,Math.PI/4,Math.PI/4,-Math.PI/2]]){
 cerca={...cerca,x,z};Object.assign(p,{a,aim});pasar();assert.ok(Math.abs(angulo()-esperado)<.02,`${x},${z} mirando ${a+aim}: ${angulo()}`)
}
Object.assign(p,{a:0,aim:0})

// Con misión: destino, tiempo y paga. El lugar pasa junto al mapa.
mision={grande:'Torre de la 90',nota:'Domicilio: almuerzo',x:0,z:-640,dist:640,segundos:84,pago:12000}
pasar()
assert.equal(rumbo.className,'cartel verde flechado');assert.deepEqual(dice(rumbo),['Torre de la 90','Domicilio: almuerzo · 640 m'])
assert.equal(cuenta.hidden,false);assert.equal(cuenta.querySelector('b').textContent,'1:24');assert.equal(cuenta.className,'cartel amarillo')
assert.deepEqual(dice(estrella),['$12.000','Paga'])
assert.ok(document.body.clases.has('encargo'))
rumbo.onclick({stopPropagation(){}});assert.equal(cancelada,1)
mision.segundos=9.2;pasar();assert.equal(cuenta.querySelector('b').textContent,'0:10');assert.equal(cuenta.className,'cartel rojo')
mision={...mision,dist:1240};pasar();assert.equal(dice(rumbo)[1],'Domicilio: almuerzo · 1,2 km')

// El destino flota donde está; al darle la espalda se esconde y queda la flecha.
assert.equal(meta.hidden,false);const [,x]=meta.style.transform.match(/^translate\((.*)px,(.*)px\)/).map(Number);assert.ok(Math.abs(x-720)<1,'centrado: '+x)
camera.rotation.y=Math.PI;camera.updateMatrixWorld();hud.cuadro();assert.equal(meta.hidden,true)
camera.rotation.y=0;camera.updateMatrixWorld();hud.cuadro();assert.equal(meta.hidden,false)

// Un paso sin lugar (conseguir carro) no inventa flecha ni tiempo.
mision={grande:'Consigue un carro',nota:'Contra el reloj',segundos:null,pago:15000};pasar()
assert.equal(rumbo.className,'cartel verde');assert.equal(dice(rumbo)[1],'Contra el reloj');assert.equal(cuenta.hidden,true);assert.equal(meta.hidden,true)

// Trabajos: azul, con lo ganado en el turno. El aviso para empezar no saca el lugar del pórtico.
mision=null;turno={aviso:true,grande:'Taxista',nota:'K para camellar'};pasar()
assert.equal(rumbo.className,'cartel azul');assert.deepEqual(dice(estrella),['10','encargos']);assert.ok(!document.body.clases.has('encargo'))
rumbo.onclick({stopPropagation(){}});assert.equal(alternado,1)
turno={grande:'Parque El Virrey',nota:'Lleva al pasajero',x:0,z:-300,dist:300,segundos:-3,ganado:7500};pasar()
assert.equal(rumbo.className,'cartel azul flechado');assert.equal(cuenta.querySelector('b').textContent,'tarde');assert.equal(cuenta.className,'cartel rojo')
assert.deepEqual(dice(estrella),['$7.500','Turno']);assert.ok(document.body.clases.has('encargo'))

// Volando o dentro de una casa sólo queda el nombre del lugar.
pasar({libre:false});assert.equal(rumbo.hidden,true);assert.equal(cuenta.hidden,true);assert.equal(estrella.hidden,true);assert.equal(meta.hidden,true)
turno=null;pasar();assert.equal(estrella.hidden,false)

// El aviso de subir va junto al carro; en pantalla táctil se queda en su sitio.
const carro={x:2,z:-6,obj:{position:{y:0}}}
pasar({vehiculo:carro});assert.ok(dock.clases.has('anclado'));assert.match(dock.style.transform,/^translate\(.+px,.+px\)$/)
pasar({vehiculo:null});assert.ok(!dock.clases.has('anclado'));assert.equal(dock.style.transform,'')
tactil=true;pasar({vehiculo:carro});assert.ok(!dock.clases.has('anclado'));tactil=false

// Las borlas: una cada 10 km/h, doce a lo sumo.
for(const [km,n] of [[0,0],[21,2],[85,9],[300,12]]){pasar({km});assert.equal(Number(id('borlasVivas').width),n*34,km+' km/h')}

// Rendimiento: quieto y sin cambios no toca la página.
mision={grande:'Torre de la 90',nota:'Domicilio: almuerzo',x:0,z:-640,dist:640.2,segundos:83.7,pago:12000}
pasar({vehiculo:carro,km:0});escrituras=0
for(let i=0;i<60;i++)pasar({vehiculo:carro,km:0})
assert.equal(escrituras,0,'sesenta cuadros iguales no escriben nada')

// Lo que necesita la página: la letra propia, sus archivos y los nodos que usa hud.js.
const hoja=leer('hud.css'),pagina=leer('index.html')
for(const [,archivo] of hoja.matchAll(/url\((letra\/[^)]+)\)/g))assert.ok(readFileSync(new URL('../dist/'+archivo,import.meta.url)).length>1e4,archivo)
assert.match(leer('letra/londrina.txt'),/SIL Open Font License/);assert.match(readFileSync(new URL('../CREDITS.md',import.meta.url),'utf8'),/Londrina Solid/)
assert.match(pagina,/<link rel="stylesheet" href="hud\.css">/)
// El tamaño: la hoja y la flecha del destino usan la misma cuenta. En una ventana grande el tablero crece menos que ella, y en
// una chica se sigue leyendo.
const cuentaDe=k=>{const [,min,base,parte,max]=new RegExp('--'+k+':clamp\\(([.\\d]+)px,([.\\d]+)px \\+ ([.\\d]+)\\*min\\(100vw/1440,100dvh/900\\),([.\\d]+)px\\)').exec(hoja).map(Number)
 return (w,h)=>Math.max(min,Math.min(max,base+parte*Math.min(w/1440,h/900)))}
const u=cuentaDe('u'),m=cuentaDe('m')
for(const [w,h] of [[731,500],[1000,640],[1440,900],[1480,870],[1920,1080],[2560,1440],[3840,2160]])assert.ok(Math.abs(u(w,h)-unidad(w,h))<1e-9,`${w} × ${h}`)
assert.ok(124*u(1440,900)<90,'el letrero no pasa de una décima parte de la pantalla');assert.ok(300*m(1440,900)<.28*900,'ni el mapa de un poco más de la cuarta')
for(const f of [u,m])assert.ok(f(1920,1080)/1080<f(1440,900)/900&&f(2560,1440)/1440<f(1920,1080)/1080)
assert.ok(29*u(731,500)>=15,'la nota del letrero se lee')
for(const k of Object.keys(nodos))assert.ok(pagina.includes('id="'+k+'"')||leer('hud.js').includes('id="'+k+'"'),'falta #'+k)
console.log('Pórtico, flecha, tiempo, paga, borlas y avisos flotantes; sin escrituras de más.')
