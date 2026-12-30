import assert from 'node:assert/strict'
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'

const base = new URL('../dist/', import.meta.url)
const tmp = await mkdtemp(join(tmpdir(), 'chico-desgaste-'))
const importar = nombre => import(pathToFileURL(join(tmp, nombre + '.js')))

try {
  await Promise.all([
    ...['three.core.min.js', 'three.module.min.js', 'desgaste.js', 'impactos.js'].map(nombre => copyFile(new URL(nombre, base), join(tmp, nombre))),
    writeFile(join(tmp, 'package.json'), '{"type":"module"}'),
    writeFile(join(tmp, 'cars.js'), 'export const cars = [], traffic = [], posadas = []; export const ubicarAuto = c => posadas.push(c)')
  ])
  const [T, {cars, traffic}, {desgaste}] = await Promise.all(['three.module.min','cars','desgaste'].map(importar))
  const scene = new T.Scene(), fx = desgaste(T, scene)
  const chapa = new T.MeshPhongMaterial(), vidrio = new T.MeshPhongMaterial()
  vidrio.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', 'pruebaVidrio();\n#include <opaque_fragment>')
  }
  function crear(lista, x, z, y, rumbo = 0) {
    const obj = new T.Group()
    obj.position.set(x, y, z)
    obj.rotation.y = rumbo
    const m = new T.Mesh(new T.BoxGeometry(1.8, .72, 4.5), chapa)
    m.geometry.translate(0, .52, 0)
    obj.add(m)
    const luna = new T.Mesh(new T.BoxGeometry(1.5, .45, 1.2).translate(0, 1.1, .25), vidrio)
    luna.name = 'luna'
    obj.add(luna)
    scene.add(obj)
    const c = {x,z,obj,lejos:[m],m,luna,salud:100,marcha:8}
    lista.push(c)
    return c
  }
  function shader(material) {
    const s = {uniforms:{}, vertexShader:'#include <begin_vertex>', fragmentShader:'#include <opaque_fragment>'}
    material.onBeforeCompile(s)
    assert.match(s.vertexShader, /transformed -= plano.xyz/)
    return s
  }

  const x = 1635, z = -1146, y = 11.3, p = {x,z}
  const primer = crear(traffic,x,z,y), segundo = crear(cars,x,z+9,y)
  const sano = crear(traffic,x-7,z,y), inferior = crear(cars,x,z-6,y-6)
  const trazar = (altura, radio = 0, ignorar) => fx.tocarAuto(x,y+altura,z-10,x,y+altura,z+14,radio,ignorar)
  const contacto = trazar(.65)
  assert.ok(contacto && Math.abs(contacto.t - (10-2.29)/24) < .002)
  assert.ok(trazar(.65,0,primer).t > contacto.t)
  assert.equal(trazar(2), null)
  assert.equal(fx.tocarAuto(x,y+1.2,z-8,x,y+1.2,z-2), null, 'Otro nivel queda fuera del segmento')
  assert.equal(primer.salud,100,'Consultar el contacto no debe causar daño')
  assert.equal(primer.m.material,chapa)
  assert.equal(scene.children.length,4)

  // Un choque hunde la chapa del que se le dice, no la del vecino.
  assert.ok(fx.chocar(inferior,x,y-5.4,z-3.7,12))
  assert.equal(inferior.salud,88);assert.equal(primer.salud,100);assert.equal(fx.chocar({...inferior,ride:true},x,y,z,12),false)
  fx.reparar(inferior)

  contacto.golpe(14)
  assert.equal(primer.salud,86)
  const s = shader(primer.m.material), v = shader(primer.luna.material)
  const primeraMarca = s.uniforms.desgastePunto.value[0].clone()
  assert.ok(Math.abs(primeraMarca.z + 2.25) < .025, 'La marca llega hasta la superficie real')
  assert.match(v.fragmentShader,/#define DESGASTE_LUNA/)
  assert.match(v.fragmentShader,/pruebaVidrio/)
  assert.ok(s.uniforms.desgasteBrillo.value.w > 0)
  assert.equal(inferior.salud,100)
  assert.equal(segundo.m.material,chapa)
  assert.equal(sano.luna.material,vidrio)

  fx.actualizar(.25,p)
  assert.equal(s.uniforms.desgasteBrillo.value.w,0)
  assert.equal(scene.children.length,4,'El daño ligero no asigna humo')
  contacto.golpe(16)
  assert.equal(primer.salud,70)
  assert.ok(s.uniforms.desgastePunto.value[0].w > primeraMarca.w)
  assert.ok(s.uniforms.desgasteNormal.value[0].w > .05)

  const lateral = fx.tocarAuto(x+3,y+1.15,z+.25,x+.2,y+1.15,z+.25)
  lateral.golpe(28)
  assert.equal(primer.salud,42)
  assert.ok(s.uniforms.desgastePunto.value[1].x > .72)
  fx.actualizar(.09,p)
  const humo = scene.getObjectByName('Humo de avería')
  assert.equal(humo.geometry.instanceCount,1)
  const emisores = humo.geometry.getAttribute('centro'), aspecto = humo.geometry.getAttribute('nube')
  assert.ok(emisores.getY(0) > y+.87)
  const tonoLeve = aspecto.getW(0)

  lateral.golpe(80)
  assert.equal(primer.salud,0)
  assert.equal(primer.marcha,0)
  assert.equal(primer.desplazado,true)
  for (let i = 0; i < 9; i++) fx.actualizar(.09,p)
  assert.ok(humo.geometry.instanceCount >= 4)
  assert.ok(aspecto.getW(0) > tonoLeve)
  let descartado = false
  primer.m.material.addEventListener('dispose', () => { descartado=true })
  primer.salud=100
  fx.actualizar(.02,p)
  assert.equal(primer.m.material,chapa)
  assert.equal(primer.luna.material,vidrio)
  assert.equal(descartado,true)
  assert.equal(scene.getObjectByName('Humo de avería'),undefined)

  const rotado = crear(cars,x+20,z,y,Math.PI/2)
  rotado.obj.rotation.x=.12
  rotado.obj.scale.set(.9,1.1,.86)
  const inicio = rotado.obj.localToWorld(new T.Vector3(0,.6,-5))
  const final = rotado.obj.localToWorld(new T.Vector3(0,.6,3))
  const girado = fx.tocarAuto(...inicio.toArray(), ...final.toArray())
  assert.ok(girado && Math.abs(girado.t - (5-2.29)/8) < .003)
  girado.golpe(23)
  assert.equal(rotado.salud,77)
  assert.ok(shader(rotado.m.material).uniforms.desgastePunto.value[0].z < -2.2)

  const roceInicio = rotado.obj.localToWorld(new T.Vector3(1.03,.6,-4))
  const roceFinal = rotado.obj.localToWorld(new T.Vector3(1.03,.6,4))
  assert.equal(fx.tocarAuto(...roceInicio.toArray(), ...roceFinal.toArray()),null)
  assert.ok(fx.tocarAuto(...roceInicio.toArray(), ...roceFinal.toArray(), .16))
  rotado.obj.visible = false
  assert.equal(fx.tocarAuto(...inicio.toArray(), ...final.toArray()),null)
  rotado.x += 80
  rotado.obj.position.x += 80
  fx.actualizar(.02,p)
  assert.equal(rotado.salud,100)
  assert.equal(rotado.m.material,chapa)

  trazar(.65).golpe(60)
  fx.actualizar(.05,p)
  fx.limpiar()
  assert.equal(primer.salud,100)
  assert.equal(scene.getObjectByName('Humo de avería'),undefined)
  assert.equal(primer.m.material,chapa)
  console.log('Pruebas superadas de contacto, daño local progresivo, humo y reciclaje de autos.')
} finally {
  await rm(tmp, {recursive:true,force:true})
}
