import assert from 'node:assert/strict'
import {copyFile, mkdtemp, readdir, rm, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'

const base = new URL('../dist/', import.meta.url)
const tmp = await mkdtemp(join(tmpdir(), 'chico-empuje-'))
const importar = nombre => import(pathToFileURL(join(tmp, `${nombre}.js`)))
const render = `
 import * as T from './three.module.min.js'
 export {T}
 export const scene = new T.Scene(),camera=new T.OrthographicCamera(-1000,1000,1000,-1000,-2000,2000), renderer = {shadowMap:{}}, mobile = true
 export class Batch {}
 export const mats = {}, PI = Math.PI, clamp = T.MathUtils.clamp, hour = 0
 export const V = (...p) => new T.Vector3(...p)
 export const col = c => new T.Color(c), tone = (c,v) => col(c).multiplyScalar(v)
 export const rnd = Math.random, rand = (a,b) => a+(b-a)*rnd(), pick = a => a[0]
 export const addMat = () => {}, semillaArbolado = () => {}
`

try {
  const modulos = (await readdir(base)).filter(n => n.endsWith('.js') && n !== 'render.js')
  await Promise.all(modulos.map(n => copyFile(new URL(n, base), join(tmp, n))))
  await Promise.all([writeFile(join(tmp, 'package.json'), '{"type":"module"}'), writeFile(join(tmp, 'render.js'), render)])
  const [gfx, control, espacio, autos, pasos, {transito}] = await Promise.all(
    ['render','control','espacio','cars','pisos','transito'].map(importar))
  const {actor: p} = control
  const {cars, traffic, ubicarAuto, moveTraffic} = autos
  const piso = pasos.infraestructura(gfx.T, gfx.scene, p, true)
  const x = 512, z = 909
  const calle = [340, 0, 'Vía de prueba', [[x-20,z],[x+20,z]], 0]

  function crear(lista, distancia = 0, nivel = 0, rumbo = 0) {
    const c = {obj: new gfx.T.Group(), id:0}
    ubicarAuto(c, x, z-distancia, rumbo)
    c.nivel = nivel
    c.obj.position.y += nivel
    lista.push(c)
    return c
  }

  function comenzar({vias = [], pared, arbol} = {}) {
    cars.length = traffic.length = 0
    const predios = []
    if (pared != null) {
      const frente = z-pared
      predios.push([1,0,0,[[x-15,frente],[x+15,frente],[x+15,frente-2],[x-15,frente-2]]])
    }
    const arboles = arbol == null ? [] : [[x,z-arbol,13]]
    espacio.registrar('2_4', [vias, predios, [], arboles])
    const c = crear(cars)
    Object.assign(p, {x:x+2,z,a:0,pitch:0,v:0,steer:0,seat:null})
    piso.instalar()
    assert.equal(control.enter(piso), '')
    assert.equal(p.seat, c)
    return c
  }

  function conducir(segundos, marcha = 1, freno = false) {
    let choque = false, zMin = p.z, yMax = p.seat.obj.position.y
    for (let i = 0; i < Math.round(segundos*100); i++) {
      if (control.step(.01, marcha, 0, freno, false, piso)) choque = true
      zMin = Math.min(zMin, p.z)
      yMax = Math.max(yMax, p.seat.obj.position.y)
    }
    return {choque, zMin, yMax}
  }

  function reversar() {
    const detenido = p.z
    assert.equal(conducir(1.4, -1).choque, false, 'La reversa debe despegar del obstáculo')
    assert.ok(p.z > detenido+1, 'La reversa debe recorrer más de un metro')
  }

  function desplazado(c, anterior) {
    assert.ok(c.z < anterior-.5, 'El empuje debe desplazar el carro por delante')
    assert.equal(c.desplazado, true)
    assert.equal(c.obj.position.x, c.x)
    assert.equal(c.obj.position.z, c.z)
    assert.ok(p.z-c.z > 2, 'El jugador debe quedar detrás del carro empujado')
  }

  // Frente y cola asimétricos, escala de bahía y giro de una van de pasajeros.
  const van=comenzar()
  Object.assign(van,{semiancho:1.03,semilargo:3.47,centroZ:.29})
  for(const giro of [0,Math.PI/2,-1.2]){
    ubicarAuto(van,x,z,giro)
    const toca=d=>espacio.bloqueo(x+d*Math.sin(giro),z-d*Math.cos(giro),.29)
    assert.equal(toca(-3.95),1)
    assert.equal(espacio.bloqueo(x-5.15*Math.sin(giro),z+5.15*Math.cos(giro),1.5),1)
    assert.equal(toca(-4.1),0)
    assert.equal(toca(3.4),1)
    assert.equal(toca(3.5),0)
    van.obj.scale.z=.5
    ubicarAuto(van,x,z,giro)
    assert.equal(toca(2.1),0)
    van.obj.scale.z=1
  }
  // Un vehículo ligero cabe junto a un auto, pero no puede desplazarlo.
  const {conducir: probarAvance} = await importar('choques')
  espacio.registrar('2_4', [[],[],[],[]])
  for (const tipo of ['bike', 'moto']) {
    cars.length = traffic.length = 0
    const auto = crear(cars)
    const ligera = {ride:true, tipo, x:x+1.5, z:z+4, a:0, nivel:0}
    const piloto = {seat:ligera, v:4}
    assert.equal(probarAvance(piloto, x+1.5, z, 0, piso, .01), 0, tipo+' tiene espacio lateral')
    ligera.x = x
    ligera.z = z+3.35
    assert.equal(probarAvance(piloto, x, z+3.34, 0, piso, .01), 0, tipo+' queda detrás del parachoques')
    assert.equal(probarAvance(piloto, x, z+3.17, 0, piso, .01), 1, tipo+' se detiene al tocar el auto')
    assert.deepEqual([auto.x,auto.z,!!auto.desplazado], [x,z,false])
  }

  // Un automóvil contra las monturas del tráfico, con las mallas del juego.
  const {crearMovilidad} = await importar('movilidad')
  const {circular} = await importar('rodantes')
  const {pilotos, pose:poseLigero,createRides,updateRides} = await importar('rides')
  globalThis.document={createElement:()=>({getContext:()=>({fillText(){}})})}
  const flota=pilotos(false),monturas=createRides()
  delete globalThis.document
  // Un piloto en la trayectoria no es una pared. Mantener la simulación
  // durante dos segundos después del contacto, incluso sin acelerar.
  let pasadas=0
  for(const tipo of ['bike','moto'])for(const hz of [20,30,60,120]){
    for(const [velocidad,gas] of [[12,1],[12,0],[1,1],[-5,-1]]){
      const c=comenzar(),q=flota.find(o=>o.tipo===tipo)
      const m=p.movilidad=crearMovilidad(traffic,cars),sentido=Math.sign(velocidad)
      const inicial=z-sentido*3.48
      Object.assign(q,{x,z:inicial,a:0,nivel:0,marcha:0,activo:true,fuera:false,
        vuelco:null,d:20,lado:0,lateral:0,minimo:-1,maximo:1})
      q.obj.visible=true;poseLigero(q);m.ligeros.push(q)
      p.v=velocidad;p.impacto=0
      const n=Math.ceil(1/hz/.016),dt=1/(hz*n)
      let contacto,impulsos=0
      for(let i=0;i<3*hz*n;i++){
        const antes=p.v,Z=p.z
        const hit=control.step(dt,gas,0,false,false,piso)
        assert.equal(hit,0,tipo+' bloqueó el avance a '+hz+' Hz')
        assert.ok(p.v*sentido>0&&(Z-p.z)*sentido>0,'Se detuvo el carro')
        assert.equal(c.z,p.z)
        if(p.impacto>0){
          impulsos++;p.impacto=0
          if(!contacto)contacto={i,z:p.z,antes,despues:p.v}
        }
        if((i+1)%n===0){
          m.avanzar(p,1/hz)
          circular(p,1/hz,false,null,null,espacio.bloqueo,poseLigero,()=>false)
        }
        if(contacto&&i-contacto.i===2*hz*n)break
      }
      assert.equal(impulsos,1,'El contacto debe transferir impulso una sola vez')
      assert.ok(contacto.i+2*hz*n<3*hz*n,'Deben medirse dos segundos completos')
      assert.ok(Math.abs(contacto.despues)>.65*Math.abs(contacto.antes))
      assert.ok((inicial-p.z)*sentido>3,'La parte trasera debe despejar el punto del choque')
      const avance=(contacto.z-p.z)*sentido
      if(velocidad===12)assert.ok(avance>15,'Debe conservar la inercia sin acelerador')
      if(hz===60&&velocidad===12)console.log({tipo,gas,kmhAntes:contacto.antes*3.6,kmhDespues:contacto.despues*3.6,metrosEnDosSegundos:avance})
      // Retirar al piloto por distancia para que el siguiente ensayo
      // comience con la postura y la animación de una montura recién cargada.
      q.espera=1
      circular({...p,x:x+300},1/hz,false,null,null,espacio.bloqueo,poseLigero,()=>false)
      assert.ok(!q.activo&&!q.vuelco)
      pasadas++
    }
  }
  console.log({pasadas})
  let ensayos=0,descartados=0
  for(const tipo of ['bike','moto'])for(const hz of [20,30,60,120]){
    for(const caso of ['frente','atrás','costado','roce','puente','paralelo','pared','alcance']){
      const c=comenzar(),q=flota.find(o=>o.tipo===tipo)
      const m=p.movilidad=crearMovilidad(traffic,cars)
      const sentido=caso==='atrás'?-1:1
      const velocidad=caso==='roce'?1.4:caso==='atrás'?6:12
      const lateral=caso==='paralelo'?1.95:caso==='costado'?.66:0
      const angulo=caso==='costado'?Math.PI/2:0
      const origenZ=z-sentido*(caso==='costado'?2.71:3.36)
      Object.assign(q,{x:x+lateral,z:origenZ,a:angulo,marcha:caso==='alcance'?14:0,nivel:0,activo:true,
        fuera:false,espera:0,d:20,vuelco:null,lateral:0,lado:0,minimo:-1,maximo:1})
      q.obj.visible=true;poseLigero(q);m.ligeros.push(q)
      if(caso==='puente')q.nivel=6
      p.v=sentido*velocidad;p.impacto=0
      const n=Math.ceil(1/hz/.016),dt=1/(hz*n)
      for(let i=0;i<Math.ceil(.16/dt);i++){
        assert.equal(control.step(dt,0,0,false,false,piso),0)
        if(q.vuelco)break
      }
      if(['paralelo','puente','alcance'].includes(caso)){
        assert.equal(q.vuelco,null,caso)
        assert.equal(p.impacto,0)
        descartados++
        continue
      }
      const r=q.vuelco
      assert.ok(r,tipo+' '+caso+' a '+hz+' Hz')
      assert.equal(r.caida,caso!=='roce')
      assert.ok(r.dz*sentido<0)
      assert.ok(p.v*sentido>0,'El carro no se clava al golpear al piloto')
      p.impacto=0
      for(let i=0;i<n;i++)control.step(dt,0,0,false,false,piso)
      assert.equal(q.vuelco,r)
      assert.equal(p.impacto,0,'Un solo impulso por contacto')
      const pared=caso==='pared'
      const obstaculo=(X,Z,radio,excepto)=>pared&&Z-radio<origenZ-1.46||espacio.bloqueo(X,Z,radio,excepto,true,0)
      const avanzar=()=>circular(p,1/hz,false,null,null,obstaculo,poseLigero,()=>false)
      const rueda=q.obj.userData.wheels[0],anguloRueda=rueda.rotation.x
      for(let i=0;i<Math.floor(hz*.65);i++)avanzar()
      assert.equal(q.marcha,0)
      assert.equal(rueda.rotation.x,anguloRueda)
      assert.equal(q.d,20)
      const piloto=q.obj.userData.rider
      if(r.caida){
        assert.ok(Math.abs(q.obj.rotation.z)>1.2)
        assert.ok(piloto.position.length()>.5,JSON.stringify({caso,tipo,hz,offset:piloto.position.toArray(),x:r.px-q.x,z:r.pz-q.z}))
        if(pared)assert.ok(q.z>origenZ-.57)
        else assert.ok(Math.abs(q.z-origenZ)>1.4)
      }
      if(caso==='frente'){
        p.x=q.x;p.z=q.z;ubicarAuto(c,p.x,p.z,0)
        for(let i=0;i<hz;i++)avanzar()
        const versiones=()=>piloto.children.map(m=>m.geometry?.attributes.position.version)
        const base=versiones()
        for(let i=0;i<hz*5;i++)avanzar()
        assert.deepEqual(versiones(),base,'Sin cambios de vértices al esperar en el piso')
        assert.ok(q.vuelco&&Math.abs(q.obj.rotation.z)>1.2,'No se levanta dentro del carro')
      }
      p.x=x+10;p.z=z;ubicarAuto(c,p.x,p.z,0)
      for(let i=0;i<hz*11&&q.vuelco;i++){
        const X=q.x,Z=q.z
        avanzar()
        assert.ok(Math.hypot(q.x-X,q.z-Z)<.3,'Retorno progresivo al carril')
      }
      assert.equal(q.vuelco,null,caso+' vuelve al carril')
      assert.ok(Math.hypot(q.x-x-lateral,q.z-origenZ)<.002)
      assert.equal(piloto.position.length(),0)
      assert.ok(q.obj.visible&&piloto.visible)
      q.obj.updateMatrixWorld(true)
      assert.ok(piloto.matrixWorld.elements.every(Number.isFinite))
      ensayos++
    }
  }
  for(const tipo of ['bike','moto']){
    const c=comenzar(),q=monturas.find(o=>o.tipo===tipo)
    const m=p.movilidad=crearMovilidad(traffic,cars)
    m.monturas=monturas
    Object.assign(q,{x,z:z-3.36,a:0,nivel:0})
    poseLigero(q);p.v=10
    for(let n=0;n<5&&!q.vuelco;n++)control.step(.01,0,0,false,false,piso)
    for(let n=0;n<600;n++)circular(p,.016,false,null,null,espacio.bloqueo,poseLigero,null)
    assert.ok(q.vuelco?.quieta&&q.vuelco.caida)
    assert.ok(!q.obj.userData.rider.visible&&Math.abs(q.obj.rotation.z)>1.2)
    ubicarAuto(c,x+10,z,0)
    Object.assign(p,{seat:null,x:q.x+.8,z:q.z,v:0})
    assert.equal(control.enter(piso),'')
    assert.equal(p.seat,q)
    assert.ok(!q.vuelco&&q.obj.userData.rider.visible&&Math.abs(q.obj.rotation.z)<.2)
    assert.equal(control.enter(piso),'')
    Object.assign(q,q.origen);poseLigero(q)
  }
  delete p.movilidad
  console.log({golpesYRecuperaciones:ensayos,contactosDescartados:descartados,parqueadas:2})

  const carroAnden = comenzar({vias:[calle]})
  const alturaCalzada = carroAnden.obj.position.y
  assert.ok(espacio.calleCercana(p.x,p.z)[0] < 0)
  const anden = conducir(2)
  assert.equal(anden.choque, false, 'El bordillo no debe cortar el avance')
  assert.ok(espacio.calleCercana(p.x,p.z)[0] > 1, 'El carro debe salir de la calzada')
  assert.ok(anden.yMax > alturaCalzada+.04, 'El carro debe subir al bordillo')

  comenzar()
  assert.equal(espacio.calleCercana(p.x,p.z)[0], Infinity)
  assert.equal(conducir(2).choque, false, 'El lote sin vías debe ser transitable')
  assert.ok(p.z < z-5)

  comenzar({pared:15})
  const pared = conducir(4)
  assert.ok(pared.choque, 'La pared debe frenar el carro')
  assert.ok(pared.zMin > z-15 && pared.zMin < z-10, 'El carro debe detenerse frente a la pared')
  reversar()

  for (const lista of [cars, traffic]) {
    comenzar()
    const c = crear(lista, 7), anterior = c.z
    conducir(2.8)
    desplazado(c, anterior)
  }

  comenzar()
  const lateral = crear(cars, 7, 0, Math.PI/2)
  conducir(2.6)
  desplazado(lateral, z-7)
  assert.ok(Math.abs(lateral.x-x) < .15, 'El golpe perpendicular empuja el costado hacia delante')

  comenzar()
  const oblicuo = crear(traffic, 8, 0, Math.PI/3)
  Object.assign(oblicuo, {r:1,t:.3,marcha:4})
  for (let i = 0; i < 250 && oblicuo.z > z-8.15; i++) conducir(.01)
  assert.equal(oblicuo.desplazado, true)
  assert.ok(oblicuo.x < x-.05 && oblicuo.z < z-8.1, 'El golpe oblicuo desplaza en ambos ejes')
  const zAlSoltar = oblicuo.z
  conducir(.08, 0)
  assert.ok(oblicuo.z < zAlSoltar-.05, 'El carro empujado sigue avanzando al soltar el acelerador')
  conducir(.42, 0, true)
  assert.equal(p.v, 0)
  const zAlFrenar = oblicuo.z
  conducir(.15, 0, true)
  assert.ok(oblicuo.z < zAlFrenar-.025, 'El carro empujado sigue rodando con el jugador detenido')
  const pose = c => [c.x,c.z,c.a,c.t,...c.obj.position.toArray()]
  const poseDesplazada = pose(oblicuo)
  moveTraffic(.01, p)
  assert.deepEqual(pose(oblicuo), poseDesplazada, 'El tráfico conserva la posición del carro empujado')

  comenzar({pared:20})
  const primero = crear(cars, 6), segundo = crear(traffic, 12)
  const atasco = conducir(5)
  desplazado(primero, z-6)
  desplazado(segundo, z-12)
  assert.ok(atasco.choque && Math.abs(p.v) < .5, 'La fila debe detenerse al llegar a la pared')
  assert.ok(primero.z-segundo.z > 2, 'Los carros deben conservar el orden y la separación')
  assert.ok(segundo.z > z-20 && segundo.z < z-15, 'El carro delantero debe quedar frente a la pared')
  const detenidos = [primero.z, segundo.z]
  reversar()
  assert.deepEqual([primero.z, segundo.z], detenidos, 'La reversa deja quieta la fila')

  comenzar()
  const superior = crear(traffic, 7, 6), inferior = crear(cars, 11, -6)
  assert.equal(conducir(2.7).choque, false, 'Los carros de otro nivel no deben bloquear el paso')
  assert.ok(p.z < z-12)
  for (const [c, distancia, nivel] of [[superior,7,6], [inferior,11,-6]]) {
    assert.deepEqual([c.x,c.z,c.a,c.nivel], [x,z-distancia,0,nivel])
    assert.ok(!c.desplazado, 'Los carros de otro nivel no deben desplazarse')
  }

  comenzar({arbol:11})
  const arbol = conducir(3)
  assert.ok(arbol.choque, 'El tronco debe frenar el carro')
  assert.ok(arbol.zMin > z-11 && arbol.zMin < z-6, 'El carro debe quedar frente al tronco')

  // Al saltar de un carro en marcha queda libre el asiento y se conserva
  // la velocidad del vehículo. El motor de choques se encarga de frenarlo.
  const libreEnMarcha=comenzar()
  conducir(1.5)
  const antesSalida=p.v
  assert.ok(antesSalida>3)
  assert.equal(control.enter(piso,undefined,true),'')
  assert.equal(p.seat,null)
  assert.ok(Math.abs(libreEnMarcha.vzGolpe+antesSalida)<.001)
  const zInicial=libreEnMarcha.z
  piso.bajar(libreEnMarcha)
  control.step(.01,0,0,false,false,piso)
  assert.ok(libreEnMarcha.z<zInicial&&Math.abs(libreEnMarcha.vzGolpe)<antesSalida)

  const salidas = []
  const alTomar = (...datos) => salidas.push(datos)
  function situar(X,Z,a=0,inferior=false) {
    Object.assign(p, {x:X,z:Z,a,pitch:0,v:0,steer:0,seat:null,aim:0})
    piso.instalar(inferior)
  }

  cars.length = traffic.length = 0
  espacio.registrar('1_0', [[],[],[],[]])
  situar(x+2,z)
  const prestado = crear(traffic)
  Object.assign(prestado, {r:1,t:.9})
  moveTraffic(0,p)
  const antesDeTomar = prestado.x
  moveTraffic(.2,p)
  assert.ok(prestado.x > antesDeTomar && prestado.marcha > 0)
  situar(prestado.x,prestado.z+2.4,prestado.a)

  // Las mallas simples aíslan el cambio de visibilidad del modelo y su ocupante.
  const carroceria = new gfx.T.Object3D(), persona = new gfx.T.Object3D(), sombra = new gfx.T.Object3D()
  prestado.obj.add(carroceria,persona,sombra)
  Object.assign(prestado, {persona,sombra,cerca:true,detalles:[carroceria,persona],lejos:[new gfx.T.Object3D()],
    giro:new gfx.T.Vector4(0,1,0,1),luz:new gfx.T.Vector3(),rodadura:0,frenada:0,
    ultimoX:prestado.x,ultimoZ:prestado.z,ultimoA:prestado.a})
  gfx.scene.add(prestado.obj)
  const actual = [prestado.x,prestado.z,prestado.a,prestado.nivel]
  assert.equal(control.closest(piso.offset), prestado)
  assert.equal(control.ocupado(prestado), true)
  assert.equal(control.enter(piso,alTomar), '')
  assert.equal(p.seat, prestado)
  assert.deepEqual([p.x,p.z,p.a], actual.slice(0,3))
  assert.deepEqual(salidas, [actual], 'El conductor sale una vez en la posición actual del carro')
  assert.equal(control.ocupado(prestado), false)
  assert.equal(prestado.marcha, 0)

  for (let i = 0; i < 90; i++) {
    assert.equal(control.step(.01,1,0,false,false,piso),0)
    moveTraffic(.01,p)
    transito(p,.01)
    assert.ok(prestado.obj.visible && carroceria.visible && persona.visible)
    assert.equal(p.seat, prestado)
    assert.deepEqual([prestado.obj.position.x,prestado.obj.position.z], [p.x,p.z])
  }
  assert.ok(prestado.x > actual[0]+1)
  assert.equal(control.enter(piso,alTomar), 'Frena para poder bajar')
  assert.equal(p.seat, prestado)
  conducir(.4,0,true)
  const alDejar = pose(prestado)
  assert.equal(control.enter(piso,alTomar), '')
  piso.bajar(prestado)
  assert.equal(p.seat, null)
  for (let i = 0; i < 20; i++) {
    moveTraffic(.05,p)
    transito(p,.05)
  }
  assert.deepEqual(pose(prestado), alDejar, 'El carro que se deja debe conservar su posición')
  assert.ok(prestado.obj.visible && carroceria.visible && !persona.visible)
  assert.equal(control.enter(piso,alTomar), '')
  transito(p,.01)
  assert.equal(p.seat, prestado)
  assert.ok(prestado.obj.visible && persona.visible)
  assert.deepEqual(salidas, [actual], 'Volver al carro tomado no duplica al conductor')

  prestado.salud = 0
  const averiado = pose(prestado)
  for (const marcha of [1,-1]) {
    conducir(.5,marcha)
    assert.equal(p.v, 0)
    assert.deepEqual(pose(prestado), averiado, 'El carro averiado no arranca en avance ni en reversa')
  }
  assert.equal(control.enter(piso,alTomar), '')
  piso.bajar(prestado)
  assert.equal(control.closest(piso.offset), null)
  gfx.scene.remove(prestado.obj)

  cars.length = traffic.length = 0
  situar(x+2,z)
  espacio.registrar('2_4', [[],[],[],[]])
  const parqueado = crear(cars)
  assert.equal(control.ocupado(parqueado), false)
  assert.equal(control.enter(piso,alTomar), '')
  assert.equal(p.seat, parqueado)
  assert.deepEqual(salidas, [actual], 'Un carro parqueado no genera un conductor')

  cars.length = traffic.length = 0
  for (const sector of ['-2_-1','-2_0']) espacio.registrar(sector,[[],[],[],[]])
  const nivelX = -440, nivelZ = -246, nivelA = 1.865
  const alto = {obj:new gfx.T.Group(),id:0}, bajo = {obj:new gfx.T.Group(),id:0,subterraneo:true}
  ubicarAuto(alto,nivelX,nivelZ,nivelA)
  ubicarAuto(bajo,nivelX,nivelZ,nivelA)
  traffic.push(alto,bajo)
  assert.equal(alto.nivel,0)
  assert.equal(bajo.nivel,-5.8)
  situar(nivelX,nivelZ,nivelA)
  assert.equal(control.closest(piso.offset), alto)
  situar(nivelX,nivelZ,nivelA,true)
  assert.equal(control.closest(piso.offset), bajo)
  assert.equal(control.enter(piso,alTomar), '')
  assert.equal(p.seat,bajo)
  assert.equal(piso.offset,-5.8)
  assert.equal(control.enter(piso,alTomar), '')
  piso.bajar(bajo)
  assert.equal(piso.offset,-5.8)
  assert.equal(control.closest(piso.offset),bajo)
  assert.equal(control.enter(piso,alTomar), '')
  assert.equal(p.seat,bajo)
  assert.deepEqual(salidas,[actual,[nivelX,nivelZ,nivelA,-5.8]])

  // El mismo chasis pasa de la IA al jugador. Debe salir del conjunto
  // contra el que se comprueba invade() y no volver al circuito al bajar.
  cars.length=traffic.length=0
  espacio.registrar('2_4', [[],[],[],[]])
  const cantidad=monturas.length
  for(const tipo of ['bike','moto']){
    const q=flota.find(o=>o.tipo===tipo)
    const m=p.movilidad=crearMovilidad(traffic,cars),entregas=[]
    const quitar=(...datos)=>entregas.push(datos)
    m.monturas=monturas
    m.ligeros.push(q)
    situar(x,z+1,0)
    Object.assign(q,{x,z,a:0,nivel:0,activo:true,marcha:5,tomado:true,vuelco:null,ruta:{}})
    poseLigero(q)
    q.obj.visible=false
    assert.equal(control.closest(),null)
    q.obj.visible=true
    assert.equal(control.closest(-5),null)
    q.vuelco={caida:true}
    assert.equal(control.closest(),null)
    q.vuelco=null
    assert.equal(control.closest(),q)
    assert.ok(control.ocupado(q))
    assert.equal(control.enter(piso,quitar),'')
    assert.equal(p.seat,q)
    assert.ok(!control.ocupado(q)&&!q.activo&&q.tomado)
    assert.equal(m.ligeros.length,0)
    assert.equal(monturas.length,cantidad+1)
    assert.equal(q.ruta,null)
    assert.equal(q.marcha,0)
    assert.equal(conducir(1.5).choque,false)
    assert.ok(p.z<z-1.5)
    assert.equal(control.enter(piso,quitar),'Frena para poder bajar')
    conducir(1,0,true)
    assert.equal(control.enter(piso,quitar),'')
    const aparcada=[q.x,q.z]
    for(let i=0;i<120;i++)circular(p,1/60,false,null,null,espacio.bloqueo,poseLigero,null)
    updateRides(p)
    assert.deepEqual([q.x,q.z],aparcada)
    assert.ok(!q.obj.userData.rider.visible&&q.obj.visible)
    assert.equal(control.enter(piso,quitar),'')
    assert.equal(p.seat,q)
    assert.deepEqual(entregas,[[x,z,0,0]],'Sólo el primer acceso desplaza al piloto')
    if(tipo==='bike'){
      assert.equal(control.enter(piso,quitar),'')
      p.x+=200
      updateRides(p)
    }else control.reset()
    assert.equal(monturas.length,cantidad)
    assert.equal(m.ligeros.length,1)
    assert.equal(m.ligeros[0],q)
    assert.ok(!q.obj.visible&&!q.activo&&q.tomado)
  }
  // Usar el articulado de servicio de verdad, con el mismo operador de
  // colisiones de la flota. El fuelle no puede bloquearse contra sí mismo.
  cars.length = traffic.length = 0
  const {transmilenio} = await importar('transmilenio')
  const red = transmilenio(gfx.T, new gfx.T.Scene(), ()=>0)
  espacio.operadorBus(red.bloqueo)
  Object.assign(p, {x:-1174,z:-1500,seat:null,v:0,a:0})
  red.actualizar(p,0)
  const bus = red.vehiculos.find(q=>q.disponible&&q.obj?.visible)
  assert.ok(bus)
  const suelo={buses:red.vehiculos,offset:0,permiteAuto:()=>true}
  const junto=(lado,largo)=>Object.assign(p,{x:bus.x+largo*Math.sin(bus.a)+lado*Math.cos(bus.a),z:bus.z-largo*Math.cos(bus.a)+lado*Math.sin(bus.a)})
  // Frente a las puertas no se ofrece manejar; junto al conductor, sí.
  for(const puerta of [6.69,4.35,1.76]){junto(-2,puerta);assert.ok(control.closest(0,suelo.buses)===null,'Manejar desde la puerta '+puerta)}
  junto(-2,9.4)
  assert.ok(control.closest(0,suelo.buses)===bus,'Manejar junto al conductor')
  assert.equal(control.closest(6,suelo.buses),null)
  assert.equal(control.enter(suelo),'')
  assert.equal(p.seat,bus)
  const rutaOriginal=bus.d
  Object.assign(bus,{x,z,a:0,b:0})
  Object.assign(p,{x,z,a:0})
  espacio.registrar('2_4',[[],[],[],[]])
  red.actualizar(p,.01)
  assert.ok(red.bloqueo(x,z-9,.25))
  assert.ok(!red.bloqueo(x,z-9,.25,0,bus))
  for(let i=0;i<180;i++) {
    assert.equal(control.step(.01,1,i>110?.55:0,false,false,suelo),0)
    red.actualizar(p,.01)
  }
  assert.equal(bus.d,rutaOriginal)
  assert.ok(bus.z<z-2&&bus.a>bus.b&&bus.b>0)
  assert.match(control.enter(suelo),/Frena/)
  for(let i=0;i<120;i++)control.step(.01,0,0,true,false,suelo)
  assert.equal(control.enter(suelo),'')
  assert.equal(p.seat,null)
  assert.equal(control.enter(suelo),'')
  assert.equal(p.seat,bus)
  assert.equal(control.enter(suelo),'')
  red.actualizar({x:3200,z:4000},0)
  assert.ok(!bus.tomado)

  // El SITP se aborda junto a la puerta incluso lejos del centro.
  const sitp=crear(traffic)
  Object.assign(sitp,{bus:{puerta:4},contorno:{largo:6,ancho:1.24,centro:0}})
  Object.assign(p,{x:x+2,z:z-5,a:0})
  assert.equal(control.enter(suelo),'')
  assert.equal(p.seat,sitp)
  assert.ok(sitp.tomado&&sitp.desplazado)
  for(let i=0;i<180;i++)assert.equal(control.step(.01,1,i>110?.55:0,false,false,suelo),0)
  assert.ok(sitp.z<z-2&&sitp.a>0,'El SITP acelera y gira')
  assert.match(control.enter(suelo),/Frena/)
  for(let i=0;i<120;i++)control.step(.01,0,0,true,false,suelo)
  assert.equal(control.enter(suelo),'')
  assert.equal(p.seat,null)
  assert.equal(control.closest(0,suelo.buses),sitp)
  assert.equal(control.ocupado(sitp),false,'El SITP aparcado ya no lleva conductor')
  assert.equal(control.enter(suelo,()=>assert.fail('Segundo robo al volver a subir al SITP')),'')
  assert.equal(p.seat,sitp)
  assert.equal(control.enter(suelo),'')
  assert.equal(p.seat,null)

  console.log('Pruebas superadas de conducción, empuje, toma de carros, buses, motos y bicicletas, visibilidad y capas viales.')
} finally {
  await rm(tmp, {recursive:true,force:true})
}
