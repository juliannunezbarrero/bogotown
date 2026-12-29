import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {fabricaBus,partirNumero,PASO_BUS} from '../dist/articulado.js'
import {TERCERO,posar,cajas,corredor} from '../dist/marchaTM.js'
import {numeroInterno} from '../dist/flotaTM.js'
import {letras} from '../dist/letraTM.js'

const crear = fabricaBus(T)
const primero = crear(6006,'Caracas'), segundo = crear(6015,'Autonorte')
const [cola, placas, fuelle, casco, detalle, luces, puertas, rueda] = primero.grupo.children
const [fuelle2, ultimo] = cola.children.slice(-2)
const caja = new T.Box3().setFromObject(primero.grupo)
assert.ok(Math.abs(caja.min.z + 10.67) < .03)
// Biarticulado: el último cuerpo repite el del medio, 7,74 m más atrás.
assert.ok(Math.abs(caja.max.z - (7.12+PASO_BUS)) < .04)
assert.equal(PASO_BUS,TERCERO)
assert.equal(ultimo.position.z,PASO_BUS)
assert.notEqual(fuelle2.geometry,fuelle.geometry)
assert.ok(Math.abs(caja.min.y) < .01)
assert.ok(caja.max.y > 3.2 && caja.max.y < 3.45)
assert.ok(caja.max.x < 1.62)
assert.ok(casco.geometry === segundo.grupo.children[3].geometry)
assert.ok(fuelle.geometry !== segundo.grupo.children[2].geometry)
assert.ok(placas.geometry !== segundo.grupo.children[1].geometry)
assert.equal(placas.material,segundo.grupo.children[1].material)
assert.equal(placas.material,luces.material)
assert.equal(puertas.geometry,segundo.grupo.children[6].geometry)
assert.notDeepEqual(placas.geometry.attributes.uv.array.slice(0,8),
  segundo.grupo.children[1].geometry.attributes.uv.array.slice(0,8),'Destinos distintos')
assert.equal(puertas.count, 6)
const hojasCola = cola.children.find(objeto => objeto.isInstancedMesh)
assert.equal(hojasCola.count, 4)

const m = new T.Matrix4(), pos = new T.Vector3()
const ubicacion = (malla, i) => {
  malla.getMatrixAt(i, m)
  return pos.setFromMatrixPosition(m).clone()
}
const antes = ubicacion(puertas, 0)
const antesCola = ubicacion(hojasCola, 1)
const gCerca = rueda.geometry
const cascoCerca=casco.geometry, pintura=casco.material
assert.equal(detalle.material.transparent,true)
assert.equal(detalle.material.depthWrite,false)
assert.equal(pintura.map,puertas.material.map)
assert.equal(rueda.material,segundo.grupo.children[7].material)
const matricula=malla=>malla.geometry.attributes.uv.array.slice(-24)
assert.deepEqual(matricula(luces),matricula(ultimo.children[2]))
assert.notDeepEqual(matricula(luces),matricula(segundo.grupo.children[5]))
assert.equal(luces.geometry.attributes.position,segundo.grupo.children[5].geometry.attributes.position)
for(const malla of [rueda,luces,casco,puertas]){
  const {position,uv}=malla.geometry.attributes
  assert.equal(position.count,uv.count)
  assert.ok(uv.array.every(Number.isFinite))
}
const muestras = fuelle.geometry.attributes.position.array.slice(-36)

primero.animar(.12, 8, .42, 1, false)
assert.equal(cola.rotation.y, .42)
assert.equal(segundo.grupo.children[0].rotation.y, 0)
assert.notDeepEqual(fuelle.geometry.attributes.position.array.slice(-36), muestras)
assert.ok(rueda.rotation.x < -1)
assert.ok(rueda.geometry.index.count < gCerca.index.count)
assert.equal(detalle.visible, false)
assert.notEqual(casco.material,pintura)
assert.ok(casco.geometry.index.count<cascoCerca.index.count)
assert.equal(casco.material,puertas.material)
assert.equal(casco.material.map,pintura.map)
assert.equal(luces.visible, true)
assert.ok(ubicacion(puertas, 0).z < antes.z - .45)
assert.ok(ubicacion(hojasCola, 1).z > antesCola.z + .45)
for(const hojas of [puertas,hojasCola]){
  const caja=new T.Box3().setFromBufferAttribute(hojas.geometry.attributes.position)
  for(let i=0;i<hojas.count;i++){
    const borde=caja.clone().translate(ubicacion(hojas,i))
    for(const extremo of [borde.min,borde.max])assert.ok(hojas.boundingSphere.containsPoint(extremo))
  }
}
primero.animar(.016, 0, 0, 0, true)
assert.equal(cola.rotation.y, 0)
assert.equal(rueda.geometry, gCerca)
assert.equal(detalle.visible, true)
assert.equal(casco.geometry,cascoCerca)
assert.equal(casco.material,pintura)
assert.equal(puertas.material,pintura)
assert.deepEqual(ubicacion(puertas, 0), antes)
assert.deepEqual(ubicacion(hojasCola, 1), antesCola)
assert.deepEqual(fuelle.geometry.attributes.position.array.slice(-36), muestras)

const resumen = bus => {
  let mallas = 0, triangulos = 0
  bus.traverseVisible(n => {
    if (!n.isMesh) return
    mallas++
    triangulos += n.geometry.index.count / 3 * (n.count ?? 1)
  })
  return {mallas,triangulos}
}
const cerca = resumen(primero.grupo)
primero.animar(0, 0, 0, 0, false)
const lejos = resumen(primero.grupo)
assert.ok(lejos.mallas < cerca.mallas)
assert.ok(lejos.triangulos < cerca.triangulos)
// De cerca incluye el salón mínimo, fundido en el casco (≤2500 triángulos).
assert.ok(cerca.mallas<=19&&cerca.triangulos<27000)
assert.ok(lejos.mallas<=15&&lejos.triangulos<5000)
// El último cuerpo gira y cabecea por su cuenta, y sus puertas no abren.
{
  const hojas=ultimo.children.find(o=>o.isInstancedMesh),quietas=ubicacion(hojas,0)
  primero.animar(.1,5,.2,1,true,-.3,.02)
  assert.equal(ultimo.rotation.y,-.3);assert.equal(ultimo.rotation.x,.02);assert.equal(cola.rotation.y,.2)
  assert.deepEqual(ubicacion(hojas,0),quietas)
  primero.animar(0,0)
}
// En una recta los tres cuerpos van alineados; en curva la huella sigue unida.
{
  const r=corredor({puntos:[[0,0],[0,-60],[40,-100],[120,-100]],paradas:[]})
  const recto=posar(r,30);for(const k of ['a','b','c'])assert.ok(Math.abs(recto[k])<1e-9)
  for(let d=30;d<150;d+=5){
    const q=posar(r,d),[,m,u]=cajas(q)
    const fin=[m[0]-m[3]*Math.sin(m[2]),m[1]+m[3]*Math.cos(m[2])]
    assert.ok(Math.hypot(fin[0]-u[0],fin[1]-u[1])<4.6)
  }
}
// El articulado de un solo fuelle: dos cuerpos, cola con culata y placa, y sus puertas abren.
{
  const dos=crear('T1057','Caracas',false),cola=dos.grupo.children[0],largo=new T.Box3().setFromObject(dos.grupo)
  assert.ok(Math.abs(largo.max.z-7.12)<.04);assert.equal(dos.cuerpos.length,2);assert.equal(primero.cuerpos.length,3)
  dos.animar(0,0,0,0,true);const n=resumen(dos.grupo)
  assert.ok(n.mallas<=14&&n.triangulos<21000)
  assert.equal(cola.children.filter(o=>o.isGroup).length,0)
  assert.equal(cola.children[0].geometry,ultimo.children[0].geometry)
  assert.deepEqual(matricula(dos.grupo.children[5]),matricula(cola.children[2]))
  // Sin la segunda franja ni los chevrones del biarticulado.
  assert.ok(dos.grupo.children[5].geometry.index.count<luces.geometry.index.count)
  const hojas=cola.children.find(o=>o.isInstancedMesh),quieta=ubicacion(hojas,1)
  dos.animar(.1,5,.2,1,true,.3,.1);assert.equal(cola.rotation.y,.2)
  assert.ok(ubicacion(hojas,1).z>quieta.z+.45)
  const r=corredor({puntos:[[0,0],[0,-60],[40,-100],[120,-100]],paradas:[]}),q=posar(r,65,{bi:false})
  assert.equal(q.c,q.b);assert.equal(cajas(q).length,2);assert.equal(cajas(posar(r,65)).length,3)
}
// Números: letra del operador, sin repetir, y todas sus cifras tienen dibujo.
{
  const vistos=new Set()
  for(let i=0;i<4000;i++)for(const bi of [true,false]){
    const n=numeroInterno(i,bi),[letra,cifras]=partirNumero(n)
    assert.equal(letra+cifras,n);assert.ok((bi?'BT':'TN').includes(letra));assert.ok([...n].every(c=>letras[c]))
    if(bi===(i%5===0||i%5===3)){assert.ok(!vistos.has(n),n);vistos.add(n)}
  }
  assert.deepEqual(partirNumero(6006),['T','6006'])
  for(const c of 'TransMilenio')assert.ok(letras[c])
}
// La silueta del conductor cede el puesto a la persona sin tocar el resto: la
// silla y el timón se quedan, y otro bus conserva la suya.
primero.animar(0,0,0,0,true)
const entero=casco.geometry,caras=entero.index.count
primero.conductor(0)
assert.ok(casco.geometry.index.count<caras&&caras-casco.geometry.index.count<3*340)
assert.equal(casco.geometry.attributes.position,entero.attributes.position)
assert.equal(segundo.grupo.children[3].geometry,entero)
primero.interior(2);const vacio=casco.geometry.index.count
primero.conductor(1);assert.equal(casco.geometry.index.count-vacio,caras-(primero.interior(1),primero.conductor(0),casco.geometry.index.count))
primero.conductor(1);assert.equal(casco.geometry,entero)
console.log({cerca, lejos, puertas: puertas.count + hojasCola.count})
