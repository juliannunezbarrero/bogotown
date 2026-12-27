// Probar misiones, cambios de vida e invitaciones sin conectarse a una sala pública.
import {parrilla} from '../dist/parrilla.js'
import assert from 'node:assert/strict'
import {mkdtemp,writeFile,copyFile,rm,access} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import * as T from '../dist/three.module.min.js'
// Simular el ritmo, el adelantamiento y la retirada de los tres rivales.
for(const circuito of [true,false]){
 const scene=new T.Scene(),modelo=new T.Mesh(new T.BoxGeometry(),new T.MeshBasicMaterial())
 modelo.name='chapa'
 const carrera=parrilla(circuito,T,scene,()=>0,()=>({detalles:[modelo]}))
 const inicio=circuito?{x:393,z:-139.2}:{x:100.1,z:1460}
 carrera.actualizar(inicio,0,0)
 assert.equal(carrera.puesto,1)
 assert.equal(carrera.vuelta(),1)
 assert.equal(scene.children.length,3)
 for(let i=0;i<180;i++)carrera.actualizar(inicio,1/30,0)
 assert.equal(carrera.puesto,4)
 assert.ok(carrera.rivales.every(q=>q.g.visible&&q.s>0))
 if(circuito){
  carrera.actualizar(inicio,0,5)
  assert.equal(carrera.vuelta(),2)
  assert.equal(carrera.puesto,1)
 }
 for(let i=0;i<3600;i++)carrera.actualizar(inicio,1/30,circuito?5:0)
 assert.ok(carrera.rivales.every(q=>!q.g.visible&&Number.isFinite(q.x)&&Number.isFinite(q.z)))
 assert.equal(carrera.puesto,4)
 carrera.retirar()
 assert.equal(scene.children.length,0)
 modelo.geometry.dispose();modelo.material.dispose()
}
const tmp=await mkdtemp(join(tmpdir(),'bogota-encargos-'))
const raiz=new URL('../dist/',import.meta.url)
class Elemento extends EventTarget{
 children=[];style={};classList={toggle(){},add(){},remove(){}}
 partes=new Map()
 replaceChildren(){this.children=[]}
 blur(){}
 focus(){}
 remove(){}
 getContext(){return {strokeText(){},fillText(){}}}
 setAttribute(k,v){this[k]=v}
 querySelectorAll(){return []}
 appendChild(q){this.children.push(q)}
 querySelector(k){
  if(!this.partes.has(k))this.partes.set(k,new Elemento())
  return this.partes.get(k)
 }
}
const opciones=new Map()
globalThis.document={createElement:()=>new Elemento(),head:new Elemento(),body:new Elemento()}
globalThis.location={search:'?sala=grupo%22%3E%3Cprueba%3E'}
globalThis.localStorage={getItem:k=>opciones.get(k),setItem:(k,v)=>opciones.set(k,v)}
globalThis.requestAnimationFrame=f=>f()
// Las figuras de los demás jugadores se revisan en prueba_multijugador.mjs.
globalThis.fetch=()=>new Promise(()=>{})
globalThis.addEventListener=()=>{}
const programar=globalThis.setTimeout
globalThis.setTimeout=(f,ms,...a)=>programar(f,ms,...a).unref()
let socket
globalThis.WebSocket=class{
 constructor(url){socket=this;this.url=url;this.readyState=1;this.enviados=[]}
 send(m){this.ultimo=JSON.parse(m);this.enviados.push(this.ultimo)}
 close(){this.readyState=3}
}
try{
 await writeFile(join(tmp,'package.json'),'{"type":"module"}')
 await writeFile(join(tmp,'vida.js'),'export function bytes(){throw Error("No se deben cargar avatares en esta prueba")}')
 // El minimapa de la sala no necesita cargar modelos 3D.
 await writeFile(join(tmp,'protagonista.js'),"export const protagonista=()=>({actualizar(){},montar:(dt,q,v)=>q.sentada=true,raiz:{visible:true,rotation:{},traverse(){}}}),PERSONA='hombre20'")
 await copyFile(new URL('impactos.js',raiz),join(tmp,'impactos.js'))
 for(const f of ['leyendas.js','telefono.js','jinete.js','cicloviaPoses.js'])await copyFile(new URL(f,raiz),join(tmp,f))
 // multijugador toma de enemigos.js la persona de cada jugador y la caída.
 await writeFile(join(tmp,'control.js'),'export const blocked=()=>false')
 await writeFile(join(tmp,'cars.js'),`export const traffic=[],cars=[],invitados=[],vestidos=[]
export const autoInvitado=()=>{const q={obj:{visible:false,userData:{}},x:0,z:0,a:0};invitados.push(q);return q}
export const revestirAuto=(q,real,color,num,taxi)=>{if(real==='nohay')return false;Object.assign(q,{real,color,num,taxi});vestidos.push(real);return true}
export const ubicarAuto=(q,x,z,a)=>Object.assign(q,{x,z,a})`)
 await writeFile(join(tmp,'rides.js'),`export const motos=[],monturaAjena=id=>{const q={id,obj:{visible:false,userData:{ride:true,rider:{visible:true}}},tomado:true};motos.push(q);return q},quitarMonturaAjena=q=>motos.splice(motos.indexOf(q),1),pose=()=>{}`)
 await writeFile(join(tmp,'telefono.js'),'export const telefono=false')
 await writeFile(join(tmp,'BufferGeometryUtils.js'),'export const mergeGeometries=l=>l[0]')
 // personajes.js pone a cada uno sobre el andén o la calzada (sueloDePie) y lo
 // orienta a la calle: sin calles ni sedes cargadas queda sobre el terreno.
 await writeFile(join(tmp,'espacio.js'),'export const calleCercana=()=>[Infinity],enSala=[],tocaAuto=()=>false,ubicarAuto=(c,x,z,a)=>Object.assign(c,{x,z,a})')
 await writeFile(join(tmp,'sedes.js'),'export const apoyoAndino=()=>0,apoyoRosa=()=>0,apoyoUnilago=()=>0,apoyoNoroccidente=()=>0,apoyoSantaAna=()=>0')
 for(const n of ['idioma','salto','cartografia','arsenal','personajes','parrilla','misiones','salud','multijugador','enemigos','figurasSala']){
  await copyFile(new URL(n+'.js',raiz),join(tmp,n+'.js'))
 }
 const [{arsenal},{personajes},{misiones},{salud},{multijugador}]=await Promise.all(
  ['arsenal','personajes','misiones','salud','multijugador'].map(n=>import(pathToFileURL(join(tmp,n+'.js')))))
 const p={x:0,z:0,seat:null,v:0,a:0},hud=new Elemento(),avisos=[]
 const ctx={T,p,hud,altura:()=>0,scene:new T.Scene(),piso:{offset:0,apoyo:()=>0},say:t=>avisos.push(t)}
 const {traffic}=await import(pathToFileURL(join(tmp,'cars.js')))
 const ley={estrellas:0,crimen(tipo){assert.equal(tipo,'fuga');this.estrellas=2}}
 const gente=personajes(ctx),vida=salud(ctx),m=misiones({...ctx,gente,ley})
 const red=multijugador({...ctx,salud:vida})
 const panel=hud.children.find(h=>h.id==='enLinea')
 assert.equal(socket,undefined)
 assert.ok(!panel.innerHTML.includes('<prueba>'))
 panel.querySelector('.nombre').value='QA'
 panel.querySelector('.sala').value='Sala de prueba'
 panel.querySelector('.entrar').onclick()
 assert.ok(socket.url.endsWith('/plaza/saladeprueba'))
 socket.onmessage({data:JSON.stringify({t:'hola',id:'qa',jugadores:[]})})
 assert.ok(red.activo)
 // Quien entra se presenta y dice dónde está, sin esperar al siguiente cuadro.
 assert.deepEqual(socket.enviados.map(m=>m.t),['entrar','f','p'])
 p.x=.5;red.actualizar(.2)
 assert.equal(socket.ultimo.t,'p');assert.equal(socket.ultimo.d.length,11);p.x=0
 // Comprobar una flecha cercana y una marca en el borde con la sala real
 // y el transporte simulado. El canvas es el mismo que gira bajo la flecha local.
 socket.onmessage({data:JSON.stringify({t:'l',j:[10,100].map(x=>[String(x),x,0,0,.19,Math.PI/2,0,0,0,0,0,0])})})
 const traslados=[],giros=[]
 const mapa={save(){},restore(){},setTransform(){},beginPath(){},moveTo(){},lineTo(){},closePath(){},
  fill(){},stroke(){},arc(){},translate:(x,z)=>traslados.push([x,z]),rotate:a=>giros.push(a)}
 red.mini(mapa,3.5)
 assert.deepEqual(traslados,[[220,220],[35,0],[220,220],[186,0]])
 assert.deepEqual(giros,[Math.PI/2,0])
 assert.equal(red.puntos().length,2)
 red.actualizar(.1)
 assert.equal(red.tocar(0,1,0,-20,1,0),null)
 const golpe=red.tocar(0,1,0,20,1,0)
 assert.ok(golpe.t>.4&&golpe.t<.5)
 golpe.golpe(30)
 assert.equal(socket.ultimo.a,'10')
 const chat=hud.children.find(h=>h.id==='chat'),lista=chat.querySelector('ul')
 const recibir=texto=>socket.onmessage({data:JSON.stringify({t:'chat',de:'10',texto})})
 recibir('x'.repeat(121));assert.equal(lista.children.length,0)
 recibir('<hola>');assert.match(lista.children[0].innerHTML,/&lt;hola&gt;/)
 socket.onmessage({data:JSON.stringify({t:'cae',de:'10'})})
 assert.equal(red.tocar(0,1,0,20,1,0),null)
 panel.querySelector('.salir').onclick()
 assert.equal(lista.children.length,0)
 assert.equal(red.puntos().length,0)
 assert.ok(!red.activo)
 // Entrar a una sala con alguien en el mismo punto: el recién llegado queda a la
 // vista, a unos pasos. El que ya estaba no se mueve cuando llega otro.
 const mensaje=m=>socket.onmessage({data:JSON.stringify(m)}),en=(de,x,z,s=0)=>mensaje({t:'l',j:[[de,x,z,0,.19,0,0,s,0,0,0,0]]})
 Object.assign(p,{x:0,z:0,a:0,v:3})
 panel.querySelector('.entrar').onclick()
 mensaje({t:'hola',id:'yo',jugadores:[{id:'ana',nombre:'Ana'}]})
 en('ana',0,0)
 assert.ok(Math.abs(Math.hypot(p.x,p.z)-3)<.01)
 const [x0,z0]=[p.x,p.z]
 en('ana',x0,z0);assert.deepEqual([p.x,p.z],[x0,z0])
 mensaje({t:'entrar',de:'beto',nombre:'Beto'})
 en('beto',x0,z0);assert.deepEqual([p.x,p.z],[x0,z0])
 // El que se sube a un carro sale en ESE carro, a la vista, y al bajarse el carro queda libre para otro. Antes se copiaba
 // uno cualquiera de la calle y, si estaba lejos, la copia salía invisible.
 const autos=await import(pathToFileURL(join(tmp,'cars.js'))),{motos}=await import(pathToFileURL(join(tmp,'rides.js')))
 mensaje({t:'f',de:'ana',ve:'c/h1/b01005/KRY 416/0',b:3});en('ana',x0+4,z0,1);red.actualizar(.02)
 assert.equal(autos.invitados.length,1)
 const suyo=autos.invitados[0]
 assert.deepEqual([suyo.real,suyo.color,suyo.num,suyo.obj.visible],['h1',0xb01005,'KRY 416',true])
 mensaje({t:'f',de:'ana',ve:'m/4',b:3});red.actualizar(.02);assert.ok(!suyo.obj.visible&&motos[0].id===4&&motos[0].obj.visible)
  // En la moto va su personaje, no el piloto simple.
  for(let i=0;i<20;i++)red.actualizar(.02);assert.ok(motos[0].sentada&&!motos[0].obj.userData.rider.visible)
 mensaje({t:'f',de:'beto',ve:'c/nohay/ffffff/<b>/1',b:0});en('beto',x0+8,z0,1);red.actualizar(.02)
 assert.equal(autos.invitados.length,1);assert.deepEqual([suyo.real,suyo.num,suyo.obj.visible],['logan2','BOG 093',true])
 mensaje({t:'f',de:'ana',ve:'',b:3});en('ana',x0,z0);en('beto',x0,z0);red.actualizar(.02);assert.ok(!motos.length&&!suyo.obj.visible)
 // Con el juego detenido (pestaña oculta o pausa) la posición sigue saliendo, quieta.
 socket.enviados.length=0
 await new Promise(r=>programar(r,2300))
 assert.ok(socket.enviados.length&&socket.enviados.every(m=>m.t==='p'&&m.d[5]===0))
 panel.querySelector('.salir').onclick()
 vida.caida(4.1);assert.equal(vida.vida,100)
 vida.caida(10);assert.ok(Math.abs(vida.vida-77.68)<.001)
 vida.choque(12);assert.ok(vida.vida<77)
 for(let n=0;n<30;n++)vida.actualizar(1)
 assert.equal(vida.vida,100)
 // En un vehículo un choque no acaba con uno: a 32 km/h no duele y a 100 quita cerca de la cuarta parte.
 p.seat={};vida.choque(8.9);assert.equal(vida.vida,100);vida.choque(27.8);assert.ok(vida.vida>70&&vida.vida<78);p.seat=null;vida.curar()
 for(const q of gente.lista)q.cargando=true
 const aceptar=q=>{
  Object.assign(p,{seat:null,x:q.x,z:q.z})
  gente.actualizar(.016,0)
  assert.ok(gente.hablar()&&gente.hablar(),q.nombre+' '+(q.m?.id||'paso'))
 }
 const encargos=gente.lista.filter(q=>q.m)
 assert.equal(encargos.length,18)
 assert.equal(m.disponibles().filter(q=>q.bono).length,5)
 // Cada persona realista que pide un personaje existe en calle/ (si no, el
 // juego reintenta la carga cada 10 s y el personaje no aparece).
 const pedidas=new Set(gente.lista.map(q=>q.persona).filter(Boolean))
 assert.ok(pedidas.size>=10)
 for(const n of pedidas)await access(new URL('calle/'+n+'.bin',raiz))
 assert.equal(m.puntos().length,16)
 aceptar(encargos[1]);p.seat={salud:100};m.actualizar(.1,1);m.actualizar(76,2)
 assert.equal(m.puntos().length,16);assert.equal(arsenal.plata,0)
 aceptar(encargos.find(q=>q.m.id==='tinto'));m.choque(5)
 assert.equal(m.puntos().length,16)
 // Los errores de modalidad y los abandonos no pagan ni consumen el reto.
 aceptar(encargos.find(q=>q.m.id==='orientacion'));p.seat={ride:true};m.actualizar(.1,0)
 assert.ok(!m.activa)
 aceptar(encargos.find(q=>q.m.id==='circuito93'));p.seat={salud:100};m.actualizar(.1,0)
 p.seat=null;m.actualizar(.1,0)
 assert.ok(!m.activa);assert.equal(arsenal.plata,0)
 let esperado=0
 for(const q of encargos){
  if(q.m.capitulo)assert.deepEqual(m.disponibles().filter(d=>d.capitulo).map(d=>d.capitulo),[q.m.capitulo])
  assert.ok(q.activo(),q.m.id)
  aceptar(q)
  for(const paso of q.m.pasos){
   if(paso.tipo==='carro'){
    m.buscarCarro=()=>({x:p.x+5,z:p.z})
    assert.equal(m.guia().x,p.x+5)
    traffic.splice(0,traffic.length,{x:p.x+25,z:p.z,obj:{visible:true}})
    p.seat={salud:q.m.id==='abuela'?50:100}
    if(q.m.id==='fuga')assert.equal(ley.estrellas,0)
   }else if(paso.tipo==='interceptar'){
    assert.equal(m.guia(),traffic[0])
    traffic[0].x=p.x+12;m.actualizar(3,1)
    traffic[0].x=p.x+21;m.actualizar(.1,2)
    traffic[0].x=p.x+12;m.actualizar(2,3)
    assert.equal(m.guia(),traffic[0])
    m.actualizar(2,4);assert.notEqual(m.guia(),traffic[0])
    continue
   }else if(paso.tipo==='seguir'){
    assert.equal(m.guia(),traffic[0])
    m.actualizar(59,30);assert.equal(arsenal.plata,esperado)
    m.actualizar(1,31);continue
   }else{
    for(const meta of m.puntos().reverse()){
     assert.ok(Number.isFinite(m.guia().x)&&Number.isFinite(m.guia().z))
     assert.equal(meta.color,'#ffdb61')
     Object.assign(p,{x:meta.x,z:meta.z})
     if(q.m.id==='fuga'){
      assert.equal(ley.estrellas,2)
      if(paso.lugar==='virrey'){m.actualizar(.1,20);assert.ok(m.activa);ley.estrellas=0}
     }
     if(paso.aPie&&q.m.id!=='orientacion'){p.seat={ride:true};m.actualizar(.1,20);assert.equal(arsenal.plata,esperado);p.seat=null}
     m.actualizar(.1,30)
    }
    continue
   }
   m.actualizar(.1,30)
  }
  assert.ok(!m.activa,q.m.id)
  esperado+=q.m.id==='abuela'?15400:q.m.pago*(q.m.oro?1.25:1)
  assert.equal(arsenal.plata,esperado,q.m.id)
 }
 assert.equal(m.puntos().length,16)
 // Completar después del umbral del bono da solamente la tarifa normal.
 const relevo=encargos.find(q=>q.m.id==='orientacion')
 aceptar(relevo);m.actualizar(83,0)
 for(const paso of relevo.m.pasos){Object.assign(p,{x:m.guia().x,z:m.guia().z});m.actualizar(.1,0)}
 assert.equal(arsenal.plata,esperado+relevo.m.pago)
 console.log('Quince encargos, persecuciones, bonos, pagos, chat y minimapa de la sala')
 {
  const p={x:0,y:1,z:0}
  const scene=new T.Scene(),gente=personajes({T,scene,p,altura:()=>0})
  const q=gente.crear({nombre:'Piso',x:0,z:0,a:0,color:0x808080})
  q.cargando=true
  const plano=new T.PlaneGeometry(4,4,144,144)
  plano.rotateX(-Math.PI/2);plano.computeBoundingSphere()
  const m=new T.Mesh(plano,new T.MeshBasicMaterial())
  m.position.y=.26;scene.add(m)
  const auto=new T.Group()
  auto.userData.auto=true
  const techo=m.clone()
  techo.position.y=.30;auto.add(techo)
  scene.add(auto);scene.updateMatrixWorld(true)
  for(let i=0;i<300&&q.piso==null;i++)gente.actualizar(.016,i*16)
  assert.ok(Math.abs(q.piso-.26)<1e-6,'Usar el piso real, ignorando la carrocería')
  assert.equal(plano.drawRange.count,Infinity)
 }
}finally{await rm(tmp,{recursive:true,force:true})}
