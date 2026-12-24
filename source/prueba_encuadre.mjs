// node source/prueba_encuadre.mjs
// Prueba independiente en coordenadas homogéneas de WebGL. Un triángulo
// omitido debe tener los tres vértices fuera del mismo plano de recorte.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import {encuadre} from '../dist/encuadre.js'
import {montarThree,descomprimir} from '../dist/chico.js'
import {construir} from '../dist/geometria.js'

const [f,m,c]=await Promise.all(['-1_-2','balcony93-m','balcony93-c'].map(async nombre=>
 descomprimir(await readFile(new URL('../dist/calle/'+nombre+'.bin',import.meta.url)))))
const h=new T.Vector4()
function mascara(p,i,modelo,vista,proyeccion){
 h.set(p.getX(i),p.getY(i),p.getZ(i),1).applyMatrix4(modelo).applyMatrix4(vista).applyMatrix4(proyeccion)
 const {x,y,z,w}=h
 return (x < -w) | (x > w)<<1 | (y < -w)<<2 | (y > w)<<3 | (z < -w)<<4 | (z > w)<<5
}
// Tramos alternados, un último bloque incompleto y una cara que atraviesa la
// pantalla aunque ninguna de sus esquinas esté dentro del campo visual.
function calle(Tipo){
 const pts=[],idx=[]
 for(let j=0;j<19*72+7;j++){
  const base=pts.length/3,b=Math.floor(j/72),t=(j%72)/12
  const x=(b*7%19-9)*5,y=t,z=b%5-12
  if(j===144)pts.push(-60,-1,-10,60,-1,-10,0,70,-10)
  else pts.push(x,y,z,x+.8,y,z,x,y+.8,z)
  idx.push(base,base+1,base+2)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 g.setIndex(new T.BufferAttribute(new Tipo(idx),1))
 g.computeBoundingSphere()
 return new T.Mesh(g,new T.MeshBasicMaterial())
}
for(const [movil,escritorio] of [[false,false],[true,false],[false,true]]){
 const trabajos=[]
 if(escritorio)globalThis.requestIdleCallback=f=>trabajos.push(f)
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(83,.46,.085,17000)
 const fijo=calle(Uint16Array)
 fijo.userData.calleFija=true
 fijo.castShadow=true
 scene.add(fijo)
 const corte=encuadre(T,scene,cam,movil,escritorio)
 const grupo=new T.Group(),cartel=calle(Uint32Array)
 grupo.position.set(-9,1,-7)
 grupo.rotation.y=.7
 cartel.scale.set(.83,1,1.23)
 cartel.position.set(5,.8,-6)
 grupo.add(cartel)
 grupo.userData.calleFija=true
 scene.add(grupo)
 const quitar=montarThree(T,scene,null)(f[0],2,construir(f[0],m,c))
 scene.updateMatrixWorld(true)
 const objetos=[fijo,cartel,...scene.children.at(-1).children]
 const originales=objetos.map(o=>({o,g:o.geometry,i:o.geometry.index.array.slice(),r:{...o.geometry.drawRange}}))
 const parciales=new Set(),subidas=new Map()
 let vistas=0,antes=0,omitidos=0,sombras=0
 function evaluar(sol,luz=null){
  cam.updateMatrixWorld()
  const previas=objetos.map(o=>o.visible)
  vistas++
  try{
   corte.excluir(sol,luz)
   for(const {o,g,i} of originales){
    const actual=o.geometry
    if(sol&&o.castShadow){if(!luz)assert.ok(o.visible&&actual===g);sombras++}
    const indices=actual.index.array,cuenta=o.visible?Math.min(actual.drawRange.count,indices.length):0
    assert.equal(actual.drawRange.start,0)
    assert.equal(cuenta%3,0)
    if(g!==actual){
     assert.ok((movil||escritorio)&&cuenta>0&&cuenta<i.length)
     assert.equal(actual.attributes,g.attributes)
     assert.equal(indices.constructor,i.constructor)
     for(const {start,count} of actual.index.updateRanges){
      assert.equal((start*indices.BYTES_PER_ELEMENT)%4,0)
      assert.equal((count*indices.BYTES_PER_ELEMENT)%4,0)
      assert.ok(start+count<=indices.length)
     }
     parciales.add(actual)
     // Simular la carga parcial que hace WebGL, omitiendo uno de cada
     // tres envíos para dejar un rango pendiente durante el siguiente giro.
     if(vistas%3){
      const atributo=actual.index
      let gpu=subidas.get(atributo)
      if(!gpu){gpu=indices.slice();subidas.set(atributo,gpu)}
      else for(const {start,count} of atributo.updateRanges)
       gpu.set(indices.subarray(start,start+count),start)
      atributo.clearUpdateRanges()
      assert.deepEqual(gpu.subarray(0,cuenta),indices.subarray(0,cuenta))
     }
    }
    antes+=i.length/3
    if(cuenta===i.length){assert.equal(g,actual);continue}
    const p=g.attributes.position,fuera=new Uint8Array(p.count)
    for(let k=0;k<p.count;k++)fuera[k]=mascara(p,k,o.matrixWorld,cam.matrixWorldInverse,cam.projectionMatrix)
    let cursor=0
    for(let j=0;j<i.length;j+=3){
     if(cursor<cuenta&&i[j]===indices[cursor]&&i[j+1]===indices[cursor+1]&&i[j+2]===indices[cursor+2]){
      cursor+=3;continue
     }
     if(luz&&o.castShadow){
      const a=mascara(p,i[j],o.matrixWorld,luz.matrixWorldInverse,luz.projectionMatrix)
      const b=mascara(p,i[j+1],o.matrixWorld,luz.matrixWorldInverse,luz.projectionMatrix)
      const c=mascara(p,i[j+2],o.matrixWorld,luz.matrixWorldInverse,luz.projectionMatrix)
      assert.ok(a&b&c,'Se perdió un triángulo visible desde el sol')
     }
     omitidos++
     if(!(fuera[i[j]]&fuera[i[j+1]]&fuera[i[j+2]]))assert.fail('Triángulo potencialmente visible '+j/3+' en la toma '+vistas)
    }
    assert.equal(cursor,cuenta,'No se conservó el orden de los índices')
   }
  }finally{corte.restaurar()}
  // Los reflejos del cuadro siguiente deben encontrar la malla completa.
  for(const {o,g,r} of originales){assert.equal(o.geometry,g);assert.deepEqual(g.drawRange,r)}
  assert.deepEqual(objetos.map(o=>o.visible),previas)
 }
 for(let j=0;j<24;j++){
  cam.position.set(-5+j%5,1.75,j<12?-143+j:0)
  cam.rotation.set(.1*Math.sin(j),j*Math.PI/6,0,'YXZ')
  cam.aspect=j%2?956/440:440/956
  cam.fov=j%2?71:83
  cam.updateProjectionMatrix()
  evaluar(false)
  if(escritorio){
   while(trabajos.length)trabajos.shift()({timeRemaining:()=>3})
   evaluar(false)
  }
  const versiones=[...parciales].map(g=>g.index.version)
  evaluar(false)
  assert.deepEqual([...parciales].map(g=>g.index.version),versiones)
  evaluar(true)
  if(movil){
   const luz=new T.OrthographicCamera(-30,30,30,-30,2,238)
   luz.position.copy(cam.position).add(j%2?new T.Vector3(15,56,-102):new T.Vector3(-56,83,42))
   luz.lookAt(cam.position);luz.updateMatrixWorld()
   evaluar(true,luz)
  }
  evaluar(false)
 }
 assert.ok(omitidos>0&&omitidos<antes&&sombras>0)
 assert.equal(parciales.size>0,movil||escritorio)
 if(escritorio)delete globalThis.requestIdleCallback
 for(const {g,i} of originales)assert.deepEqual(g.index.array,i)
 let liberadas=0
 for(const g of parciales)g.addEventListener('dispose',()=>liberadas++)
 quitar();scene.remove(grupo,fijo);fijo.geometry.dispose();cartel.geometry.dispose()
 assert.equal(liberadas,parciales.size)
 console.log({movil,escritorio,vistas,antes,omitidos,sombras,liberadas})
 // Cambiar de orientación con el grupo oculto y mostrarlo con cámara fija.
 const caja=new T.Mesh(new T.BoxGeometry(2,2,2)),edificio=new T.Group()
 edificio.userData.calleFija=true
 caja.position.z=24;edificio.add(caja);scene.add(edificio);scene.updateMatrixWorld(true)
 cam.position.set(0,0,0);cam.rotation.set(0,0,0);cam.updateMatrixWorld()
 corte.excluir(false);assert.equal(caja.visible,false);corte.restaurar()
 edificio.visible=false
 cam.rotation.y=Math.PI;cam.updateMatrixWorld()
 corte.excluir(false);corte.restaurar();assert.equal(edificio.visible,false)
 edificio.visible=true
 corte.excluir(false);assert.equal(caja.visible,true,'El grupo reaparece en el nuevo encuadre');corte.restaurar()
}

// La distancia se aplica a toda la copa y se conserva la visibilidad de
// edificios a la misma distancia. Un giro de cámara no cambia el radio.
for(const movil of [true,false]){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(70,1,.1,17000)
 const radio=movil?366:476
 const g=new T.Group()
 g.userData.calleFija=true
 const arbol=new T.Mesh(new T.BoxGeometry(12,15,10),new T.MeshBasicMaterial())
 arbol.geometry.translate(0,0,-radio-10)
 arbol.material.userData.radioArbol=radio
 const edificio=new T.Mesh(arbol.geometry,new T.MeshBasicMaterial())
 g.add(arbol,edificio);scene.add(g);scene.updateMatrixWorld()
 const corte=encuadre(T,scene,cam,movil,!movil)
 for(const [z,visible] of [[0,false],[-7,true],[-65,true],[0,false]]){
  cam.position.z=z;cam.updateMatrixWorld()
  corte.excluir(false)
  assert.equal(arbol.visible,visible)
  assert.ok(edificio.visible)
  corte.restaurar()
  assert.ok(arbol.visible)
 }
}
