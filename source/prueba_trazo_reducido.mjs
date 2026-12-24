// node source/prueba_trazo_reducido.mjs
// Inspeccionar el estado que recibe WebGL sin necesitar GPU.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {montarThree} from '../dist/chico.js'
import {trazoReducido} from '../dist/trazoReducido.js'
import {sereno} from '../dist/luzDelDia.js'
// Aquí se comprueba el camino anterior completo (?reflejo=vivo).
sereno.value=[1e6,2e6,0,1]

const escena=new T.Scene(),camara=new T.PerspectiveCamera()
const cielo=escena.background=new T.Color(0xabcdef)
const rt={modo:{value:0},propio:{modo:{value:0}},imagen:{value:null},marco:{value:new T.Vector4()}}
// Usar el material real de Balcony 93, compartido por ventanas y barandas.
const montar=montarThree(T,escena,null,undefined,{value:new T.CubeTexture()})
const soltar=montar(['Balcony 93',0,0,0,0,0,0,0],2,[{i:[]},{
 p:new Float32Array([0,0,0,1,0,0,1,2,0,0,2,0]),n:new Int8Array(12),c:new Uint8Array(12),
 i:new Uint16Array([0,1,2,0,2,3])
}])
const simple=escena.children[0].children[0],vidrio=simple.material
assert.ok(vidrio.userData.balcony)
const otro=vidrio.clone(),marco=new T.MeshBasicMaterial(),oculto=new T.MeshBasicMaterial({visible:false})
otro.blending=T.AdditiveBlending
const mixta=new T.Mesh(new T.BoxGeometry(),[marco,vidrio,otro,oculto,marco,vidrio])
const humo=new T.Mesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({transparent:true,depthWrite:false}))
escena.add(mixta,humo)

const anterior=new T.WebGLRenderTarget(),color=new T.Color(0x123456)
let destino=anterior,alfa=.75,textura,pasadas=0,fallar=false
const fallo=new Error('Fallo de render simulado')
const renderer={
 shadowMap:{needsUpdate:true,autoUpdate:true},
 getRenderTarget:()=>destino,setRenderTarget:d=>{destino=d},
 getClearColor:c=>c.copy(color),getClearAlpha:()=>alfa,
 setClearColor(c,a){color.set(c);alfa=a},
 render(scene,vista){
  pasadas++
  assert.equal(scene.background,null)
  assert.equal(alfa,0)
  assert.notEqual(destino,anterior)
  textura=destino.texture
  assert.notEqual(rt.imagen.value,textura)
  if(rt.historia?.peso.value)assert.equal(rt.imagen.value,esperada)
  else assert.equal(rt.imagen.value,null)
  assert.equal(rt.modo.value,1)
  assert.equal(rt.propio.modo.value,3)
  assert.ok(vista.layers.test(simple.layers)&&vista.layers.test(mixta.layers))
  assert.ok(!vista.layers.test(humo.layers))
  assert.equal(humo.material.blending,T.NormalBlending)
  assert.equal(humo.material.depthWrite,false)
  // El alfa codifica distancia + 2. Mezclarlo amplifica el color del
  // impacto y resta el de la hoja de vidrio que se dibujó antes.
  for(const m of [vidrio,otro]){
   assert.ok(m.visible)
   assert.equal(m.blending,T.NoBlending,'El impacto se mezcla con el fondo')
   assert.equal(m.depthWrite,true,'Un vidrio más lejano puede tapar el impacto')
  }
  assert.equal(marco.visible,false,'El marco escribe color en la textura de impactos')
  assert.equal(oculto.visible,false)
  if(fallar)throw fallo
 }
}
function restaurado(mezcla=T.AdditiveBlending,visible=true){
 assert.equal(escena.background,cielo)
 assert.equal(destino,anterior)
 assert.equal(color.getHex(),0x123456)
 assert.equal(alfa,.75)
 assert.deepEqual(renderer.shadowMap,{needsUpdate:true,autoUpdate:true})
 assert.equal(vidrio.transparent,true)
 assert.equal(vidrio.opacity,.32)
 assert.equal(vidrio.blending,T.NormalBlending)
 assert.equal(vidrio.depthWrite,false)
 assert.equal(otro.blending,mezcla)
 assert.equal(otro.depthWrite,false)
 assert.equal(marco.visible,visible)
 assert.equal(oculto.visible,false)
 assert.equal(rt.propio.modo.value,0)
}
const previa=trazoReducido(T,renderer,escena,rt)
assert.equal(previa(camara,1920,1080),null)
assert.equal(pasadas,0)
restaurado()

// Comprobar el primer marcado y el cuadro siguiente con materiales reutilizados.
for(let i=0;i<2;i++){
 const fin=previa(camara,2560,1440)
 assert.equal(pasadas,i+1)
 restaurado()
 assert.equal(rt.imagen.value,textura)
 assert.equal(rt.modo.value,2)
 fin()
 assert.equal(rt.modo.value,0)
}

// Si falla la pasada, film.js nunca recibe fin() para salir del modo de escritura.
// Recuperar el estado de este cuadro, aunque haya cambiado desde el marcado.
otro.blending=T.NormalBlending
marco.visible=false
fallar=true
const ultima=rt.imagen.value
assert.throws(()=>previa(camara,2560,1440),e=>e===fallo)
restaurado(T.NormalBlending,false)
assert.equal(rt.modo.value,0)
assert.equal(rt.imagen.value,ultima)
// Volver a la resolución automática y después a la nativa. El séptimo
// cuadro de alta resolución renueva la lista de materiales.
fallar=false
assert.equal(previa(camara,1920,1080),null)
for(let i=0;i<5;i++){
 const fin=previa(camara,2560,1440)
 fin()
 restaurado(T.NormalBlending,false)
}
// Los dos destinos se alternan con la misma reserva, incluso si se
// reduce la resolución antes de dibujar el segundo cuadro.
rt.historia={vista:{value:new T.Matrix4()},peso:{value:0}}
let esperada
function cuadro(w,h,peso){
 esperada=rt.imagen.value
 const fin=previa(camara,w,h)
 assert.equal(rt.historia.peso.value,peso)
 fin()
}
cuadro(3200,1800,0)
cuadro(2560,1440,0)
cuadro(2560,1440,.8)
camara.position.x+=20
camara.updateMatrixWorld()
cuadro(2560,1440,0)
cuadro(2560,1440,.8)
fallar=true;esperada=rt.imagen.value
assert.throws(()=>previa(camara,2560,1440),e=>e===fallo)
fallar=false
cuadro(2560,1440,0)
previa.dispose()
soltar()
montar.cerrar()
console.log('Trazado reducido verificado con vidrios compartidos, grupos mixtos y fallo de render')
