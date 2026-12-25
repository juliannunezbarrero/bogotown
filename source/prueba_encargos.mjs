// Probar misiones, cambios de vida e invitaciones sin conectarse a una sala pública.
import assert from 'node:assert/strict'
import {mkdtemp,writeFile,copyFile,rm,access} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import * as T from '../dist/three.module.min.js'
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
 await writeFile(join(tmp,'protagonista.js'),"export const protagonista=()=>({actualizar(){}}),PERSONA='hombre20'")
 await copyFile(new URL('impactos.js',raiz),join(tmp,'impactos.js'))
 // multijugador toma de enemigos.js la persona de cada jugador y la caída.
 await writeFile(join(tmp,'control.js'),'export const blocked=()=>false')
 await writeFile(join(tmp,'cars.js'),'export const traffic=[],cars=[]')
 // personajes.js pone a cada uno sobre el andén o la calzada (sueloDePie) y lo
 // orienta a la calle: sin calles ni sedes cargadas queda sobre el terreno.
 await writeFile(join(tmp,'espacio.js'),'export const calleCercana=()=>[Infinity],ubicarAuto=(c,x,z,a)=>Object.assign(c,{x,z,a})')
 await writeFile(join(tmp,'sedes.js'),'export const apoyoAndino=()=>0,apoyoRosa=()=>0,apoyoUnilago=()=>0,apoyoNoroccidente=()=>0,apoyoSantaAna=()=>0')
 for(const n of ['idioma','salto','cartografia','arsenal','personajes','misiones','salud','multijugador','enemigos']){
  await copyFile(new URL(n+'.js',raiz),join(tmp,n+'.js'))
 }
 const [{arsenal},{personajes},{misiones},{salud},{multijugador}]=await Promise.all(
  ['arsenal','personajes','misiones','salud','multijugador'].map(n=>import(join(tmp,n+'.js'))))
 const p={x:0,z:0,seat:null,v:0,a:0},hud=new Elemento(),avisos=[]
 const ctx={T,p,hud,altura:()=>0,scene:new T.Scene(),piso:{offset:0,apoyo:()=>0},say:t=>avisos.push(t)}
 const {traffic}=await import(join(tmp,'cars.js'))
 const gente=personajes(ctx),vida=salud(ctx),m=misiones({...ctx,gente})
 const red=multijugador({...ctx,salud:vida})
 const panel=hud.children.find(h=>h.id==='enLinea')
 assert.equal(socket,undefined)
 assert.ok(!panel.innerHTML.includes('<prueba>'))
 panel.querySelector('.nombre').value='QA'
 panel.querySelector('.sala').value='Sala de prueba'
 panel.querySelector('.entrar').onclick()
 assert.ok(socket.url.endsWith('/sala/saladeprueba'))
 socket.onmessage({data:JSON.stringify({t:'hola',id:'qa',jugadores:[]})})
 assert.ok(red.activo)
 assert.deepEqual(red.sala,{nombre:'saladeprueba',personas:1})
 // Quien entra se presenta y dice dónde está, sin esperar al siguiente cuadro.
 assert.deepEqual(socket.enviados.map(m=>m.t),['entrar','pos'])
 red.actualizar(.2)
 assert.equal(socket.ultimo.t,'pos')
 // Comprobar una flecha cercana y una marca en el borde con la sala real
 // y el transporte simulado. El canvas es el mismo que gira bajo la flecha local.
 for(const x of [10,100])socket.onmessage({data:JSON.stringify({t:'pos',de:String(x),x,z:0,n:0,v:0,a:Math.PI/2})})
 const traslados=[],giros=[]
 const mapa={save(){},restore(){},setTransform(){},beginPath(){},moveTo(){},lineTo(){},closePath(){},
  fill(){},stroke(){},arc(){},translate:(x,z)=>traslados.push([x,z]),rotate:a=>giros.push(a)}
 red.mini(mapa,3.5)
 assert.deepEqual(traslados,[[220,220],[35,0],[220,220],[186,0]])
 assert.deepEqual(giros,[Math.PI/2,0])
 assert.equal(red.puntos().length,2);assert.equal(red.sala.personas,3)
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
 assert.ok(!red.activo);assert.equal(red.sala,null)
 panel.hidden=true;red.abrir();assert.equal(panel.hidden,false,'el menú de pausa abre el panel')
 // Entrar a una sala con alguien en el mismo punto: el recién llegado queda a la
 // vista, a unos pasos. El que ya estaba no se mueve cuando llega otro.
 const mensaje=m=>socket.onmessage({data:JSON.stringify(m)}),en=(de,x,z)=>mensaje({t:'pos',de,x,z,n:0,v:0,a:0})
 Object.assign(p,{x:0,z:0,a:0,v:3})
 panel.querySelector('.entrar').onclick()
 mensaje({t:'hola',id:'yo',jugadores:[{id:'ana',nombre:'Ana'}]})
 en('ana',0,0)
 assert.ok(Math.abs(Math.hypot(p.x,p.z)-3)<.01)
 const [x0,z0]=[p.x,p.z]
 en('ana',x0,z0);assert.deepEqual([p.x,p.z],[x0,z0])
 // Al que llega se le contesta de una vez con la posición propia.
 socket.enviados.length=0
 mensaje({t:'entrar',de:'beto',nombre:'Beto'})
 assert.equal(socket.ultimo.t,'pos')
 en('beto',x0,z0);assert.deepEqual([p.x,p.z],[x0,z0])
 // Con el juego detenido (pestaña oculta o pausa) la posición sigue saliendo, quieta.
 socket.enviados.length=0
 await new Promise(r=>programar(r,2300))
 assert.ok(socket.enviados.length&&socket.enviados.every(m=>m.t==='pos'&&m.v===0))
 panel.querySelector('.salir').onclick()
 vida.choque(12);assert.ok(vida.vida<100)
 for(let n=0;n<30;n++)vida.actualizar(1)
 assert.equal(vida.vida,100)
 for(const q of gente.lista)q.cargando=true
 const aceptar=q=>{
  Object.assign(p,{seat:null,x:q.x,z:q.z})
  gente.actualizar(.016,0)
  assert.ok(gente.hablar()&&gente.hablar(),q.nombre+' '+(q.m?.id||'paso'))
 }
 const encargos=gente.lista.filter(q=>q.m)
 assert.equal(encargos.length,10)
 // La lista del menú de pausa: los libres, del más cercano al más lejano.
 {const lista=m.lista();assert.equal(lista.length,10);assert.ok(lista.every((e,i)=>e.titulo&&e.nombre&&e.pago>0&&(!i||e.dist>=lista[i-1].dist)));assert.equal(lista[0].titulo,m.cercana().titulo)}
 // Cada persona realista que pide un personaje existe en calle/ (si no, el
 // juego reintenta la carga cada 10 s y el personaje no aparece).
 const pedidas=new Set(gente.lista.map(q=>q.persona).filter(Boolean))
 assert.ok(pedidas.size>=10)
 for(const n of pedidas)await access(new URL('calle/'+n+'.bin',raiz))
 assert.equal(m.puntos().length,10)
 aceptar(encargos[1]);p.seat={salud:100};m.actualizar(.1,1);m.actualizar(76,2)
 assert.equal(m.puntos().length,10);assert.equal(arsenal.plata,0)
 aceptar(encargos.find(q=>q.m.id==='tinto'));m.choque(5)
 assert.equal(m.puntos().length,10)
 let esperado=0
 for(const q of encargos){
  assert.ok(q.activo(),q.m.id)
  aceptar(q)
  for(const paso of q.m.pasos){
   if(paso.tipo==='carro'){
    traffic.splice(0,traffic.length,{x:p.x+25,z:p.z,obj:{visible:true}})
    p.seat={salud:q.m.id==='abuela'?50:100}
   }else if(paso.tipo==='seguir'){
    m.actualizar(59,30);assert.equal(arsenal.plata,esperado)
    m.actualizar(1,31);continue
   }else{
    for(const meta of m.puntos().reverse()){
     assert.equal(meta.color,'#ffdb61')
     Object.assign(p,{x:meta.x,z:meta.z})
     if(paso.aPie){p.seat={ride:true};m.actualizar(.1,20);assert.equal(arsenal.plata,esperado);p.seat=null}
     m.actualizar(.1,30)
    }
    continue
   }
   m.actualizar(.1,30)
  }
  esperado+=q.m.id==='abuela'?15400:q.m.pago
  assert.equal(arsenal.plata,esperado,q.m.id)
 }
 assert.equal(m.puntos().length,10)
 console.log('Diez encargos, salud, pagos, chat y minimapa de la sala')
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
