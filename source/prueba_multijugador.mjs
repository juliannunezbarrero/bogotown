// node source/prueba_multijugador.mjs
// La sala grande del servidor (servidor/src/plaza.js): 50 jugadores, un paquete para todos, freno y memoria al despertar.
// Y cómo se ven los que no alcanzan personaje completo (dist/figurasSala.js): personas, todas y sin resbalar.
import assert from 'node:assert/strict'
import {copyFileSync,cpSync,mkdirSync,mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs'
import {readFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {CUPO,Mesa} from '../servidor/src/plaza.js'
let reloj=1e6
const enchufe=()=>{let dato=null;return {recibido:[],serializeAttachment(d){dato=structuredClone(d)},deserializeAttachment:()=>dato,send(t){this.recibido.push(JSON.parse(t))},
 tomar(){const r=this.recibido;this.recibido=[];return r}}}
const mesa=new Mesa(()=>reloj),todos=[]
const dice=(w,m)=>mesa.recibir(w,JSON.stringify(m),todos)
function entrar(nombre){const w=enchufe();todos.push(w);mesa.sumar(w,todos);w.id=w.recibido[0].id;dice(w,{t:'entrar',nombre});return w}
const pose=(x,z=0)=>({t:'p',d:[x,z,0,.19,1,1.4,0,0,0,0,0]})
assert.equal(CUPO,50)
const gente=[...Array(CUPO)].map((_,i)=>entrar('J'+i))
assert.equal(new Set(gente.map(w=>w.id)).size,CUPO,'Cada uno con su id')
assert.equal(gente.at(-1).recibido[0].jugadores.length,CUPO-1,'El último ve a todos los que ya estaban')

// Un segundo de todos moviéndose: diez paquetes por jugador, no 490 mensajes.
for(const w of gente)w.tomar()
for(let k=0;k<10;k++){gente.forEach((w,i)=>{reloj+=2;dice(w,pose(i*3,k))})}
const paquetes=gente[7].tomar()
assert.ok(paquetes.every(m=>m.t==='l')&&paquetes.length>=8&&paquetes.length<=11,'Un paquete por vuelta: '+paquetes.length)
assert.equal(new Set(paquetes.flatMap(m=>m.j.map(j=>j[0]))).size,CUPO-1,'Con las posiciones de todos')
assert.ok(paquetes.every(m=>m.j.every(j=>j[0]!==gente[7].id&&j.length===12)),'Sin la propia')

// Quien está lejos llega una de cada diez vueltas, y no recibe los tiros.
const lejano=gente[0];dice(lejano,pose(5000));for(const w of gente)w.tomar()
let veces=0
for(let k=0;k<30;k++){reloj+=100;dice(lejano,pose(5000+k));dice(gente[1],pose(k));veces+=gente[2].tomar().filter(m=>m.j?.some(j=>j[0]===lejano.id)).length}
assert.ok(veces>=2&&veces<=4,'De lejos, de vez en cuando: '+veces)
dice(lejano,{t:'tiro',x:1,y:1,z:1,tx:2,ty:1,tz:1});assert.ok(!gente[2].tomar().some(m=>m.t==='tiro'))
dice(gente[1],{t:'tiro',x:1,y:1,z:1,tx:2,ty:1,tz:1});assert.ok(gente[2].tomar().some(m=>m.t==='tiro'&&m.de===gente[1].id))

// Golpes sólo a quien van; la ficha, a todos; lo que no se entiende, a nadie.
for(const w of gente)w.tomar()
reloj+=1000
dice(gente[3],{t:'golpe',a:gente[4].id,daño:20})
assert.deepEqual(gente.filter(w=>w.tomar().some(m=>m.t==='golpe')),[gente[4]])
dice(gente[3],{t:'f',ve:'c/h1/ffffff/ABC 123/0',b:2});assert.ok(gente[9].tomar().some(m=>m.t==='f'&&m.b===2))
for(const malo of [{t:'hola'},{t:'p',d:[1,2]},{t:'p',d:Array(11).fill(null)},{t:'sale',de:gente[5].id},[],null])dice(gente[3],malo)
mesa.recibir(gente[3],'{{{',todos);mesa.recibir(gente[3],'"'+'x'.repeat(3000)+'"',todos)
assert.equal(gente[9].tomar().filter(m=>m.t!=='l').length,0)

// El puño lo ven los de cerca, no los de lejos; el atropello lleva su empujón; la vida viaja con la ficha.
dice(gente[3],{t:'puno'});assert.ok(gente[4].tomar().some(m=>m.t==='puno'&&m.de===gente[3].id)&&!lejano.tomar().some(m=>m.t==='puno'))
dice(gente[3],{t:'golpe',a:gente[4].id,daño:64,p:1,c:[0,1,8]});assert.deepEqual(gente[4].tomar().find(m=>m.t==='golpe').c,[0,1,8])
for(const [v,llega] of [[40,40],[0,0],['x',100],[900,100]]){dice(gente[3],{t:'f',ve:'',b:2,v});assert.equal(gente[9].tomar().find(m=>m.t==='f').v,llega)}

// Freno: un jugador normal con ametralladora pasa entero; quien inunda no llega a los demás y sale.
let sacado=null
for(let k=0;k<300;k++){reloj+=28;assert.equal(dice(gente[6],{t:'tiro',x:1,y:1,z:1,tx:2,ty:1,tz:1}),true)}
for(const w of gente)w.tomar()
for(let k=0;k<1500&&sacado===null;k++){if(k%3===0)reloj++;if(dice(gente[5],{t:'chat',texto:'spam'})===false)sacado=k}
assert.ok(sacado>100&&sacado<800,'Se le cierra: '+sacado)
assert.ok(gente[9].tomar().filter(m=>m.t==='chat').length<200,'Casi nada alcanza a pasar')

// Al salir se avisa, y tras dormir la sala reconoce a los que siguen conectados.
todos.splice(todos.indexOf(gente[5]),1);mesa.salir(gente[5],todos)
assert.ok(gente[9].tomar().some(m=>m.t==='sale'&&m.de===gente[5].id))
const despierta=new Mesa(()=>reloj)
reloj+=1000;despierta.recibir(gente[8],JSON.stringify(pose(1)),todos)
assert.equal(gente[9].tomar().find(m=>m.t==='l').j[0][0],gente[8].id)

// El juego y el servidor están de acuerdo.
const juego=readFileSync(new URL('../dist/multijugador.js',import.meta.url),'utf8')
assert.equal(+juego.match(/CUPO=(\d+)/)[1],CUPO)
assert.ok(juego.includes("'/plaza/'")&&readFileSync(new URL('../servidor/src/index.js',import.meta.url),'utf8').includes('(sala|plaza)'))
// Las salas sólo aceptan a quien viene de bogo.town o de su propio computador, y a los demás los despide sin despertar la sala.
{
 const src=readFileSync(new URL('../servidor/src/index.js',import.meta.url),'utf8').replace("'cloudflare:workers'","'data:text/javascript,export class DurableObject{}'")
  .replace("'./plaza.js'",JSON.stringify(new URL('../servidor/src/plaza.js',import.meta.url).href))
 const {default:puerta}=await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'))
 let abiertas=0
 const salas={idFromName:n=>n,get:()=>({fetch:()=>{abiertas++;return new Response('sala')}})},env={PLAZAS:salas,SALAS:salas}
 const tocar=async(origin,ruta='/plaza/amigos')=>(await puerta.fetch(new Request('https://salas.bogo.town'+ruta,{headers:origin?{origin}:{}}),env)).status
 const pasan=['https://bogo.town','http://localhost:8000','http://127.0.0.1:8120','http://192.168.1.7:8000']
 for(const o of pasan)for(const r of ['/plaza/amigos','/sala/amigos'])assert.equal(await tocar(o,r),200,o)
 assert.equal(abiertas,pasan.length*2)
 for(const o of ['https://bogotown.org','https://bogo.town.ajeno.com','https://xbogo.town','https://localhost.ajeno.com','https://ajeno.com/bogo.town','null',''])assert.equal(await tocar(o),403,o)
 assert.equal(abiertas,pasan.length*2,'una conexión ajena no despierta la sala')
 assert.equal(await tocar('','/'),200)
}

// ---- Los demás se ven como personas ----
// El juego de verdad con la calle y los carros de mentira. Ningún personaje completo llega a cargar: todos son figuras.
const dist=new URL('../dist/',import.meta.url),tmp=mkdtempSync(join(tmpdir(),'sala-')),pon=(n,t)=>writeFileSync(join(tmp,n),t)
class Elemento extends EventTarget{
 children=[];style={};classList={add(){},remove(){},toggle(){}};partes=new Map()
 replaceChildren(){}blur(){}focus(){}remove(){}setAttribute(){}appendChild(q){this.children.push(q)}querySelectorAll(){return []}
 getContext(){return {strokeText(){},fillText(){}}}
 querySelector(k){if(!this.partes.has(k))this.partes.set(k,new Elemento());return this.partes.get(k)}
}
const pedidos=[];let conector
Object.assign(globalThis,{self:globalThis,document:{createElement:()=>new Elemento(),head:new Elemento(),body:new Elemento()},location:{search:'?sala=prueba'},localStorage:{getItem:()=>null,setItem(){}},addEventListener(){},
 createImageBitmap:async()=>({width:2048,height:1024,close(){}}),fetch:async u=>{pedidos.push(String(u));return new Response(await readFile(new URL(u)))},
 WebSocket:class{constructor(){conector=this;this.readyState=1}send(){}close(){}}})
const espera=globalThis.setTimeout;globalThis.setTimeout=(...a)=>espera(...a).unref()
let resumen
try{
 pon('package.json','{"type":"module"}')
 pon('protagonista.js',"export const PERSONA='hombre20',protagonista=()=>({actualizar(){},medidas:{},raiz:{visible:false,rotation:{},traverse(){}}})")
 pon('control.js','export const blocked=()=>false');pon('cars.js','export const cars=[],autoInvitado=()=>null,revestirAuto=()=>false,ubicarAuto=()=>{}')
 pon('rides.js','export const monturaAjena=()=>null,quitarMonturaAjena=()=>{},pose=()=>{}');pon('espacio.js','export const calleCercana=()=>[Infinity],enSala=[],tocaAuto=(q,x,z,r)=>{const dx=x-q.x,dz=z-q.z,u=Math.cos(q.a),v=Math.sin(q.a),m=q.contorno;return Math.abs(dx*u+dz*v)<(m?.ancho??.98)+r&&Math.abs(dx*v-dz*u)<(m?.largo??2.24)+r}')
 pon('sedes.js','export const apoyoAndino=()=>0,apoyoRosa=()=>0,apoyoUnilago=()=>0,apoyoNoroccidente=()=>0,apoyoSantaAna=()=>0')
 mkdirSync(join(tmp,'calle'));cpSync(new URL('calle/sala.bin',dist),join(tmp,'calle/sala.bin'))
 for(const n of ['multijugador','figurasSala','telefono','salto','impactos','arsenal','personajes','cartografia','enemigos','idioma','leyendas','jinete','cicloviaPoses'])copyFileSync(new URL(n+'.js',dist),join(tmp,n+'.js'))
 const traer=n=>import(pathToFileURL(join(tmp,n+'.js'))),T=await import('../dist/three.module.min.js')
 const [{multijugador},{abrirSala,figurasSala},{personaJugador}]=await Promise.all(['multijugador','figurasSala','enemigos'].map(traer))
 const vidaPropia={dañar(){}},scene=new T.Scene(),p={x:390,z:-139,a:0,v:0,seat:null},hud=new Elemento()
 const red=multijugador({T,scene,p,hud,altura:()=>12,piso:{offset:0,apoyo:()=>0},say(){},salud:vidaPropia,ir(){}}),panel=hud.children.find(h=>h.id==='enLinea')
 panel.querySelector('.nombre').value='QA';panel.querySelector('.sala').value='prueba';panel.querySelector('.entrar').onclick()
 const llega=m=>conector.onmessage({data:JSON.stringify(m)}),raiz=()=>scene.getObjectByName('Jugadores de la sala')
 const rato=async f=>{for(let k=0;k<400&&!f();k++)await new Promise(r=>espera(r,5));assert.ok(f(),'No cargó calle/sala.bin')}
 llega({t:'hola',id:'yo',jugadores:[]});for(let k=0;k<20;k++)red.actualizar(1/60,{})
 assert.deepEqual(pedidos,[],'Solo en la sala no se baja nada')

 // 30 a pie, uno de ellos a 300 m. Como el juego de verdad, todos mandan velocidad cero.
 const gentio=[...Array(30)].map((_,i)=>({id:'j'+i,x:390+(i%6)*2-5,z:-150-(i/6|0)*2-(i===29?300:0)}))
 const mandar=avance=>llega({t:'l',j:gentio.map(g=>[g.id,g.x+avance,g.z,0,.19,Math.PI/2,0,0,0,0,0,0])})
 mandar(0);await rato(()=>{red.actualizar(1/60,{});return raiz()})
 assert.equal(pedidos.length,1,'Un solo archivo')
 for(let k=0;k<12;k++)red.actualizar(1/60,{})
 const personas=()=>raiz().children.filter(m=>m.geometry.attributes.gesto),M=new T.Matrix4(),lugares=()=>personas().flatMap(m=>[...Array(m.count)].map((_,i)=>{m.getMatrixAt(i,M);return {m,i,e:[...M.elements],x:M.elements[12]+raiz().position.x,y:M.elements[13]+raiz().position.y,z:M.elements[14]+raiz().position.z}}))
 const revisar=(avance,donde)=>{const l=lugares();assert.equal(l.length,gentio.length,donde+': se dibujan '+l.length+' de '+gentio.length)
  for(const g of gentio){const q=l.find(q=>Math.hypot(q.x-g.x-avance,q.z-g.z)<.6);assert.ok(q&&q.m.visible&&raiz().visible,donde+': falta '+g.id);assert.equal(q.m.name,'Jugadores '+personaJugador(g.id),'Cada uno con su propia persona')}}
 revisar(0,'Quietos')
 scene.traverse(o=>{
  if(!o.isMesh)return
  assert.ok(!/Capsule|Sphere/.test(o.geometry.type),'Volvió la cápsula: '+o.name)
  if(o.geometry.attributes.gesto)assert.ok(o.geometry.index.count/3>1500&&o.material.map&&o.receiveShadow&&o.userData.silueta&&o.material.fog,'Persona con ropa, sombra y niebla: '+o.name)
 })
 assert.ok(!/CapsuleGeometry/.test(juego))
 const gesto=()=>lugares().map(q=>q.m.geometry.attributes.gesto.getX(q.i))
 const datos=await readFile(new URL('calle/sala.bin',dist)),{gunzipSync}=await import('node:zlib'),b=gunzipSync(datos),q=abrirSala(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))
 const pose=f=>{const n=f%q.filas;return n<q.gestos[0]?'quieto':n<q.gestos[0]+q.gestos[1]?'camina':'corre'}
 assert.ok(gesto().every(f=>pose(f)==='quieto'))
 // Caminan y luego corren aunque la velocidad que llega sea cero: cuenta lo que avanzan.
 const real=performance.now.bind(performance);let reloj=real(),avance=0
 performance.now=()=>reloj
 for(const [v,como] of [[1.7,'camina'],[5.25,'corre'],[0,'quieto']]){
  for(let k=0;k<150;k++){reloj+=1000/60;avance+=v/60;if(k%6===0)mandar(avance);red.actualizar(1/60,{})}
  assert.ok(gesto().every(f=>pose(f)===como),como+': '+[...new Set(gesto().map(pose))])
 }
 revisar(avance,'Después de correr')
 // Quien cae queda tendido, no desaparece.
 llega({t:'cae',de:'j3'});for(let k=0;k<90;k++){reloj+=1000/60;red.actualizar(1/60,{})}
 const caidos=lugares().filter(q=>Math.abs(q.e[5])<.2);revisar(avance,'Con uno caído');assert.equal(caidos.length,1)
 performance.now=real

 // Nadie atraviesa a nadie: a pie se choca con los demás; encima de otro, uno se corre; en carro, se atropella.
 {
  const {enSala,tocaAuto}=await traer('espacio'),dichos=[],danos=[],vivo=red.puntos()[4],id=gentio[4].id
  conector.send=s=>dichos.push(JSON.parse(s));Object.assign(p,{x:vivo.x+30,z:vivo.z,a:0,v:0,seat:null})
  const cuadros=n=>{for(let k=0;k<n;k++)red.actualizar(1/60,{arma:0,ataque:-1})}
  cuadros(2);assert.ok(enSala.length>20&&enSala.some(q=>tocaAuto(q,vivo.x,vivo.z,.2)),'Los demás ocupan su sitio')
  Object.assign(p,{x:vivo.x+.05,z:vivo.z});cuadros(60);assert.ok(Math.hypot(p.x-vivo.x,p.z-vivo.z)>.4,'Encima de otro, uno se corre')
  // Puño: avisa a la sala una vez por golpe.
  dichos.length=0;red.actualizar(1/60,{arma:0,ataque:.1});red.actualizar(1/60,{arma:0,ataque:.3});red.actualizar(1/60,{arma:0,ataque:.05});assert.equal(dichos.filter(m=>m.t==='puno').length,2)
  // Sentado en una silla del bus: el mismo paquete de once números, con un 2 donde va el 1 de apuntar y el rumbo del cuerpo.
  {
   const ultima=propio=>{dichos.length=0;for(let k=0;k<30;k++)red.actualizar(1/60,{arma:0,ataque:-1,a:1.234,...propio});return dichos.filter(m=>m.t==='p').at(-1).d}
   const sentado=ultima({sentado:1,apuntar:true}),dePie=ultima({sentado:0,apuntar:true})
   assert.deepEqual([sentado.length,sentado[4],sentado[6],sentado[8]],[11,1.234,0,2],'Sentado: '+sentado)
   assert.deepEqual([dePie.length,dePie[4],dePie[8]],[11,+p.a.toFixed(3),1],'De pie: '+dePie)
   // Y al recibirlo: el otro sigue en su sitio, sentado y sin apuntar.
   llega({t:'l',j:[[id,vivo.x,vivo.z,0,.19,0,0,0,0,2,0,0]]});cuadros(30)
   assert.ok(red.puntos().some(q=>Math.hypot(q.x-vivo.x,q.z-vivo.z)<.5))
  }
  // Carro a 12 m/s sobre él: un solo atropello, con dirección, y ya no hace de pared.
  dichos.length=0;p.seat={a:0};Object.assign(p,{x:vivo.x,z:vivo.z+1.5,v:12});cuadros(3)
  const g=dichos.filter(m=>m.t==='golpe'&&m.a===id);assert.equal(g.length,1);assert.deepEqual([g[0].c[0],g[0].c[1],g[0].p],[0,-1,1]);assert.ok(g[0].daño>=90)
  assert.ok(!enSala.some(q=>tocaAuto(q,vivo.x,vivo.z,.1)),'Al que se atropella no se le estrella uno')
  // Dos carros rozándose siguen siendo un solo choque, aunque dure segundos; separados y otra vez de frente, es otro.
  {
   const real=performance.now.bind(performance);let ahora=real()+5000;performance.now=()=>ahora
   const carro=(z,v)=>llega({t:'l',j:[[id,vivo.x,z,0,0,0,v,1,0,0,0,0]]});let suyo=vivo.z-60
   const andar=(n,mia,suya)=>{for(let k=0;k<n;k++){ahora+=1000/60;p.z-=mia/60;suyo-=suya/60;p.v=mia;if(k%6===0)carro(suyo,suya);red.actualizar(1/60,{arma:0,ataque:-1})}}
   p.seat={a:0};Object.assign(p,{x:vivo.x+30,z:suyo,a:0});andar(120,0,0);assert.ok(Math.abs(red.puntos().find(q=>Math.hypot(q.x-vivo.x,q.z-suyo)<2).z-suyo)<1)
   dichos.length=0;Object.assign(p,{x:vivo.x+1.6,z:suyo+6});andar(20,20,12);andar(300,12,12)
   const golpes=()=>dichos.filter(m=>m.t==='golpe'&&m.a===id).length
   assert.equal(golpes(),1,'Rozándose cinco segundos')
   andar(90,0,12);andar(60,20,0);assert.equal(golpes(),2,'Otro choque, tras separarse')
   // Uno se baja, vuelve a subir y choca otra vez: cuenta.
   p.seat=null;andar(60,0,0);p.seat={a:0};Object.assign(p,{z:suyo+9});andar(50,20,0);assert.equal(golpes(),3,'Después de bajarse')
   performance.now=real
  }
  // Y al revés: el atropellado sale despedido.
  p.seat=null;Object.assign(p,{x:vivo.x+40,z:vivo.z,v:0});cuadros(2);vidaPropia.dañar=n=>danos.push(n)
  const z=p.z;llega({t:'golpe',de:id,daño:64,p:1,c:[0,1,8]});cuadros(90);assert.deepEqual(danos,[64]);assert.ok(p.z-z>.8&&p.z-z<4,'Empujón: '+(p.z-z))
  llega({t:'golpe',de:id,daño:24});llega({t:'golpe',de:id,daño:24,p:1,c:['x',null,1e9]});assert.deepEqual(danos,[64,12,24],'La bala a la mitad, el puño completo')
 }

 // El zapato que pisa se queda donde pisó.
 const zapatos=[13,16],pie=(f,a,b,k,h)=>{const o=r=>(r*q.porCuadro+h)*12,v=[0,0,0].map((_,c)=>{const B=huesoEnReposo[f][h],e=r=>q.huesos[o(r)+c*4]*B[0]+q.huesos[o(r)+c*4+1]*B[1]+q.huesos[o(r)+c*4+2]*B[2]+q.huesos[o(r)+c*4+3];return e(a)*(1-k)+e(b)*k});return v}
 // Punto bajo la suela: el vértice más bajo de cada pie en reposo.
 const huesoEnReposo=q.modelos.map(m=>Object.fromEntries(zapatos.map(h=>{let mejor=null;for(let i=m.base;i<m.base+m.vertices;i++)if(q.hueso[i*4]===h&&q.peso[i*4]>200){const v=[...q.posicion.subarray(i*3,i*3+3)];if(!mejor||v[1]<mejor[1])mejor=v}return [h,mejor]})))
 let peor=0
 for(const [i,m] of q.modelos.entries())for(const v of [1.2,1.7,5.25]){
  const f=figurasSala({T,scene:new T.Scene(),cupo:2,traer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.length)});f.pedir();await rato(()=>f.armada)
  const o={persona:m.clave,fase:.1};let x=0,previo=null,resbala=0,pisa=0
  for(let k=0;k<240;k++){
   x+=v/60;f.empezar(0,0,0);f.poner(o,1/60,x,0,0,Math.PI/2,v);f.terminar()
   const g=o.figura,ahora=zapatos.map(h=>{const [,y,z]=pie(i,g.a,g.b,g.k,h);return [y,x+z]})
   if(previo&&k>60)ahora.forEach(([y,s],j)=>{if(y<.012&&previo[j][0]<.012){resbala+=Math.abs(s-previo[j][1]);pisa+=v/60}})
   previo=ahora
  }
  assert.ok(pisa>.3,m.clave+' a '+v+' m/s nunca apoya el pie');peor=Math.max(peor,resbala/pisa)
  assert.ok(resbala/pisa<.2,m.clave+' resbala a '+v+' m/s: '+(resbala/pisa).toFixed(2))
 }
 resumen=q.modelos.length+' personas · '+(datos.length/1024|0)+' KB · resbala a lo sumo '+(peor*100).toFixed()+' %'
}finally{rmSync(tmp,{recursive:true,force:true})}
console.log('sala de',CUPO,'· paquetes por segundo',paquetes.length,'· al que inunda se le cierra tras',sacado,'mensajes · figuras:',resumen)
