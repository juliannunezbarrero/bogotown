// Ejecutar con node --test source/prueba_accion.mjs
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {after, test} from 'node:test'
import * as T from '../dist/three.module.min.js'
import {accion, movimiento} from '../dist/accion.js'
import {objetos} from '../dist/objetos.js'

import {ARMAS,arsenal} from '../dist/arsenal.js'

// Simular una partida con una opción de cada clase ya adquirida.
const [corta,larga]=[1,2].map(clase=>ARMAS.find(a=>a.clase===clase&&!a.auto&&a.cadencia<.4)??ARMAS.find(a=>a.clase===clase))
for(const a of [corta,larga]){
  arsenal.sumar(a.precio)
  assert.equal(arsenal.comprar(a.id),null)
}
const dt = 1 / 60
const sinObstaculo = () => false
const fetchOriginal = globalThis.fetch
globalThis.self = globalThis
globalThis.createImageBitmap = async () => ({width: 128, height: 128})
globalThis.fetch = async url => url.protocol === 'file:'
  ? new Response(await readFile(url))
  : typeof url==='string'&&url.startsWith('armas/')?new Response(await readFile(new URL('../dist/'+url,import.meta.url))):fetchOriginal(url)
after(async () => {
  const {armaReal}=await import('../dist/armasReales.js')
  await Promise.all([corta,larga].map(a=>armaReal(a.id)))
  globalThis.fetch = fetchOriginal
  delete globalThis.createImageBitmap
  delete globalThis.self
  delete globalThis.window
  delete globalThis.document
})

class Control extends EventTarget {
  atributos = new Map()
  clases = new Set()
  dataset = {}
  style = {setProperty() {}}
  classList = {
    add: clase => this.clases.add(clase),
    remove: clase => this.clases.delete(clase),
    toggle: (clase, activa) => activa ? this.clases.add(clase) : this.clases.delete(clase)
  }

  setAttribute(nombre, valor) { this.atributos.set(nombre, valor) }
  blur() {}
  setPointerCapture() {}
}

function evento(destino, tipo, detalles) {
  const e = Object.assign(new Event(tipo, {cancelable: true}), detalles)
  destino.dispatchEvent(e)
  return e
}

async function escena({contacto, tercera = false, p = {x: 4.53, z: -141.53, a: 0, pitch: 0, seat: null}} = {}) {
  const controles = Object.fromEntries(
    ['equipo', 'mira', 'golpear', 'saltar', 'agachar', 'apuntarTactil', 'nombreArma', 'tocarAtaque', 'ojos', 'accion73', 'game']
      .map(id => [id, new Control()])
  )
  const armas = Array.from({length: 3}, () => new Control())
  controles.equipo.querySelectorAll = () => armas
  const ventana = new EventTarget()
  globalThis.document = {getElementById: id => controles[id],createElement:()=>new Control(),
    body:{appendChild(){}},head:{appendChild(){}}}
  globalThis.window = ventana
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(71, 16 / 9, .085, 100)
  const altura = () => 0
  const props = objetos(T, scene, altura, sinObstaculo, () => [1])
  const impactos = [], sonidos = [], mensajes = []
  let bloquea = sinObstaculo, habilitado = true
  const piso = {
    offset: .312,
    apoyo: () => 0,
    nivelCamara: () => .312,
    bloqueaCamara: (...args) => bloquea(...args),
    reaccion(...args) {
      impactos.push({arma: args[5], x: args[2], y: args[3], z: args[4], golpes: props.reaccion(...args)})
    }
  }
  let invalidar
  const carga = new Promise(resolve => { invalidar = resolve })
  const jugador = accion({
    T, scene, camera, p, altura, piso, tercera, invalidar, contacto,
    bloqueo: sinObstaculo, habilitado: () => habilitado, activar: () => {},
    say: mensaje => mensajes.push(mensaje), sonido: sonido => sonidos.push(sonido)
  })
  await carga

  function avanzar(fotogramas = 1) {
    for (let i = 0; i < fotogramas; i++) {
      props.actualizar(p, dt)
      jugador.preparar(dt)
      if (!jugador.colocar(dt)) {
        camera.position.set(p.x, piso.offset + 1.955 + jugador.salto, p.z)
        camera.rotation.set(p.pitch, -p.a, 0, 'YXZ')
      }
      jugador.animar(dt)
    }
  }
  avanzar()
  return {
    jugador, camera, p, controles, armas, ventana, impactos, sonidos, mensajes, avanzar,
    avatar: scene.getObjectByName('Protagonista'),
    efecto: scene.children.findLast(nodo => nodo.name === 'Impactos'),
    objetos: scene.getObjectByName('Objetos de calle').children,
    pared: fn => { bloquea = fn },
    habilitar: valor => { habilitado = valor }
  }
}

test('el salto tiene la misma altura y duración a 30, 60 y 120 FPS', () => {
  for (const fps of [30, 60, 120]) {
    const salto = movimiento()
    salto.pedir()
    let pico = 0, cuadros = 0
    do {
      salto.paso(1 / fps)
      pico = Math.max(pico, salto.salto)
      cuadros++
    } while (salto.salto > 0 && cuadros < fps * 2)
    assert.ok(Math.abs(pico - 3.94**2/(2*9.81)) < .002)
    assert.ok(Math.abs(cuadros / fps - 2*3.94/9.81) <= 1 / fps)
    assert.equal(salto.vertical, 0)
  }
})

test('el salto ignora pulsaciones al subir y permite encadenar tras aterrizar', () => {
  const salto = movimiento()
  salto.pedir()
  for (let i = 0; i < 4; i++) salto.paso(dt)
  salto.pedir()
  for (let i = 0; i < 60; i++) salto.paso(dt)
  assert.equal(salto.salto, 0)
  salto.pedir()
  for (let i = 0; i < 46; i++) salto.paso(dt)
  assert.ok(salto.salto > 0 && salto.salto < .32 && salto.vertical < 0)
  salto.pedir()
  for (let i = 0; i < 9; i++) salto.paso(dt)
  assert.ok(salto.salto > .25 && salto.vertical > 0)
  salto.pedir()
  salto.reiniciar()
  salto.paso(dt)
  assert.equal(salto.salto, 0)
  assert.equal(salto.vertical, 0)
})

test('el avatar sigue al jugador al caminar, saltar y alternar la cámara', async () => {
  const {jugador, p, camera, avatar, controles, mensajes, avanzar, pared} = await escena({tercera: true})
  assert.equal(avatar.visible, true)
  assert.ok(camera.position.z > p.z + 1)
  for (let i = 0; i < 30; i++) {
    p.x += .044
    avanzar()
  }
  assert.equal(avatar.position.x, p.x)
  assert.ok(Math.abs(avatar.rotation.y - Math.PI / 2) < .005)
  const pisoAvatar = avatar.position.y
  jugador.tecla('Space')
  avanzar(17)
  assert.ok(Math.abs(jugador.salto-(3.94*17*dt-4.905*(17*dt)**2))<.001)
  assert.ok(Math.abs(avatar.position.y - pisoAvatar - jugador.salto) < 1e-9)

  controles.ojos.onclick()
  avanzar()
  assert.equal(mensajes.at(-1), 'Primera persona')
  assert.equal(controles.ojos.atributos.get('aria-pressed'), 'false')
  assert.equal(avatar.visible, false)
  assert.equal(camera.position.z, p.z)
  controles.ojos.onclick()
  avanzar()
  assert.equal(avatar.visible, true)
  assert.equal(mensajes.at(-1), 'Tercera persona')

  pared((_x, z, r) => z + r > p.z + .8)
  avanzar()
  assert.equal(avatar.visible, false)
  assert.equal(camera.position.z, p.z)
  pared(sinObstaculo)
  avanzar(60)
  assert.equal(avatar.visible, true)
})

test('caminar hacia el balón lo impulsa sin usar el ataque', async () => {
  const {p, objetos, impactos, avanzar} = await escena()
  const balon = objetos.find(malla => malla.name === 'Balón')
  const origen = balon.position.clone()
  let pico = origen.y
  for (let i = 0; i < 27; i++) {
    p.z -= 2.41 * dt
    avanzar()
    pico = Math.max(pico, balon.position.y)
  }
  assert.ok(balon.position.z < origen.z - .5)
  assert.ok(pico > origen.y)
  assert.equal(impactos.length, 0)
})

test('un toque de puños impacta una vez, desplaza el balón y apaga el efecto', async () => {
  const {jugador, objetos, efecto, impactos, sonidos, ventana, avanzar} = await escena()
  const balon = objetos.find(malla => malla.name === 'Balón')
  const origen = balon.position.clone()
  jugador.tecla('KeyJ')
  evento(ventana, 'keyup', {code: 'KeyJ'})
  avanzar(6)
  assert.equal(impactos.length, 0)
  avanzar(7)
  assert.equal(impactos.length, 1)
  assert.equal(impactos[0].arma, 0)
  assert.equal(impactos[0].golpes, 1)
  assert.equal(sonidos.at(-1), 0)
  assert.ok(balon.position.z < origen.z - .07 && balon.position.y > origen.y)
  assert.equal(efecto.visible, true)
  avanzar(60)
  assert.equal(impactos.length, 1)
  assert.equal(efecto.visible, false)
})

test('la compacta termina ante una pared y desplaza el objeto cuando la trayectoria se despeja', async () => {
  const {jugador, controles, armas, objetos, impactos, pared, avanzar} = await escena()
  const balon = objetos.find(malla => malla.name === 'Balón')
  const origen = balon.position.clone()
  jugador.tecla('KeyQ')
  assert.equal(controles.nombreArma.textContent, corta.nombre+' · '+arsenal.balas(corta.calibre))
  assert.equal(armas[1].atributos.get('aria-pressed'), 'true')
  pared((_x, z, r) => z - r < -141.9)
  controles.golpear.onclick({detail: 0})
  avanzar(25)
  assert.equal(impactos.length, 1)
  assert.equal(impactos[0].golpes, 0)
  assert.ok(impactos[0].z > origen.z)
  assert.deepEqual(balon.position.toArray(), origen.toArray())

  pared(sinObstaculo)
  controles.golpear.onclick({detail: 0})
  avanzar(14)
  assert.equal(impactos.length, 2)
  assert.equal(impactos[1].arma, 1)
  assert.ok(impactos[1].golpes >= 1)
  assert.ok(balon.position.z < origen.z - .75)
})

test('el equipo largo levanta los conos y las cajas, incluida la caja apilada', async () => {
  const p = {x: 4.53, z: -144, a: Math.PI, pitch: 0, seat: null}
  const {jugador, controles, objetos, impactos, avanzar} = await escena({p})
  const cuerpos = objetos.filter(malla => ['Cono', 'Caja'].includes(malla.name))
  assert.equal(cuerpos.length, 4)
  const origenes = cuerpos.map(malla => malla.position.clone())
  jugador.tecla('Digit3')
  assert.equal(controles.nombreArma.textContent, larga.nombre+' · '+arsenal.balas(larga.calibre))
  controles.golpear.onclick({detail: 0})
  avanzar(22)
  assert.equal(impactos.length, 1)
  assert.equal(impactos[0].arma, 2)
  assert.ok(impactos[0].golpes >= 4)
  for (const [i, malla] of cuerpos.entries()) {
    assert.ok(malla.position.y > origenes[i].y + .1 && malla.position.z > origenes[i].z + .4)
  }
})

test('la cancelación del puntero corta la repetición de ataques', async () => {
  const {jugador, controles, ventana, impactos, avanzar} = await escena()
  jugador.tecla('Digit2')
  evento(controles.game, 'pointerdown', {pointerType: 'mouse', button: 0})
  avanzar(10)
  assert.equal(impactos.length, 1)
  evento(ventana, 'pointercancel', {pointerType: 'mouse', button: -1})
  avanzar(60)
  assert.equal(impactos.length, 1)
})

test('los botones táctiles saltan y dejan de repetir al perder la captura', async () => {
  const {jugador, controles, impactos, avanzar} = await escena()
  const dedo = Object.assign(new Event('pointerdown', {cancelable: true}), {pointerId: 1, pointerType: 'touch'})
  controles.saltar.onpointerdown(dedo)
  assert.ok(dedo.defaultPrevented)
  controles.saltar.onlostpointercapture()
  avanzar(20)
  assert.ok(Math.abs(jugador.salto-(3.94*20*dt-4.905*(20*dt)**2))<.001)
  assert.equal(controles.saltar.clases.has('held'), false)

  controles.golpear.onpointerdown(dedo)
  avanzar(45)
  assert.ok(impactos.length >= 2)
  controles.golpear.onlostpointercapture()
  assert.equal(controles.golpear.clases.has('held'), false)
  const golpes = impactos.length
  avanzar(60)
  assert.equal(impactos.length, golpes)
})

test('los gestos de acción quedan deshabilitados al pausar o subir al carro', async () => {
  const {jugador, p, habilitar, avanzar, impactos, controles} = await escena()
  function pulsar() {
    jugador.tecla('Space')
    jugador.tecla('Digit3')
    jugador.tecla('KeyJ')
    jugador.alternar()
    avanzar(40)
    assert.equal(jugador.salto, 0)
    assert.equal(jugador.cam3, false)
    assert.equal(impactos.length, 0)
    assert.equal(controles.nombreArma.textContent, 'Puños')
  }
  habilitar(false)
  pulsar()
  habilitar(true)
  p.seat = {}
  pulsar()
})

test('un obstáculo sólido protege a los actores detrás y un impacto solo cuenta una vez', async () => {
  for(const tercera of [false,true]){
    const daños=[]
    const contacto=(x,y,z,tx,ty,tz)=>{
      assert.ok([x,y,z,tx,ty,tz].every(Number.isFinite))
      assert.ok(tz<z)
      return {t:4/(z-tz),golpe:d=>daños.push(d)}
    }
    const {jugador,controles,pared,avanzar}=await escena({tercera,contacto})
    jugador.tecla('Digit2')
    pared((_x,z)=>z< -144)
    controles.golpear.onclick({detail:0})
    avanzar(34)
    assert.deepEqual(daños,[])
    pared(sinObstaculo)
    controles.golpear.onclick({detail:0})
    avanzar(40)
    assert.deepEqual(daños,[corta.daño])
    jugador.tecla('Digit3')
    controles.golpear.onclick({detail:0})
    avanzar(42)
    assert.deepEqual(daños,[corta.daño,larga.daño])
  }
})

test('con el gatillo del mando hundido, cambiar de arma no dispara la nueva hasta volver a apretarlo', async () => {
  const autos=ARMAS.filter(a=>a.auto&&a.clase===2).slice(0,2)
  for(const a of autos)if(!arsenal.tiene(a.id)){arsenal.sumar(a.precio);assert.equal(arsenal.comprar(a.id),null)}
  const {jugador,controles,impactos,avanzar}=await escena()
  // Como mando.js: gatillos() en cada cuadro.
  const cuadros=(n,rt)=>{for(let i=0;i<n;i++){jugador.gatillos(rt,false);avanzar()}}
  while(!controles.nombreArma.textContent.startsWith(autos[0].nombre))jugador.tecla('KeyQ')
  cuadros(40,true)
  assert.ok(impactos.length>1,'la automática repite con RT hundido')
  jugador.tecla('KeyQ')
  assert.ok(controles.nombreArma.textContent.startsWith(autos[1].nombre))
  const antes=impactos.length
  cuadros(40,true)
  assert.equal(impactos.length,antes)
  cuadros(2,false);cuadros(40,true)
  assert.ok(impactos.length>antes+1)
})

test('agacharse, apuntar y levantarse al saltar', async () => {
  const {jugador, controles, avanzar, camera} = await escena({tercera: true})
  avanzar(30)
  const altura = camera.position.y
  jugador.tecla('KeyZ')
  avanzar(5)
  assert.ok(jugador.estado.agachado > 0 && jugador.estado.agachado < 1)
  avanzar(30)
  assert.equal(jugador.estado.agachado, 1)
  assert.ok(camera.position.y < altura - .30)
  jugador.tecla('Digit2')
  controles.apuntarTactil.onclick({detail: 0})
  avanzar(20)
  assert.ok(jugador.estado.apuntar)
  assert.equal(jugador.estado.agachado, 1)
  jugador.tecla('Space')
  avanzar(22)
  assert.equal(jugador.estado.agachado, 0)
  assert.equal(controles.agachar.atributos.get('aria-pressed'), 'false')
  jugador.detener()
  avanzar()
  assert.equal(jugador.estado.apuntar, false)
})

test('al montarse va la misma persona, nunca el piloto simple, y al bajar queda de pie', async () => {
  for(const tercera of [true,false]){
    const {p,avatar,avanzar,camera}=await escena({tercera})
    const [obj,rider,rueda]=[new T.Group(),new T.Group(),new T.Group()]
    obj.rotation.order='YXZ';obj.position.set(3,.3,-90)
    Object.assign(obj.userData,{rider,wheels:[rueda],montura:{clave:'prueba',sillin:[0,.9,.3],punoDer:[.234,1,-.3],punoIzq:[-.234,1,-.3],ejePuno:[.93,0,.36],biela:[.295,.1],largoBiela:.17,pedalX:.12,tronco:12}})
    const q={ride:true,tipo:'bike',obj,tomado:true}
    Object.assign(p,{seat:q,x:3,z:-90,v:4});avanzar(3)
    assert.ok(avatar.visible&&!rider.visible)
    assert.ok(avatar.position.distanceTo(obj.position)<1e-9)
    assert.equal(avatar.getObjectByName('Contacto').visible,false)
    assert.ok(avatar.getObjectByName('Equipo en tercera persona').visible===false)
    // Desde el capó no se ve por dentro.
    q.ocultaCapo=true;avanzar();assert.equal(avatar.visible,false);q.ocultaCapo=false
    q.tomado=false;Object.assign(p,{seat:null,x:4,v:0});avanzar(2)
    assert.ok(!rider.visible&&!q.jinete)
    assert.equal(avatar.visible,tercera)
    if(tercera)assert.ok(Math.abs(avatar.rotation.x)+Math.abs(avatar.rotation.z)<1e-9&&avatar.getObjectByName('Contacto').visible)
  }
})
