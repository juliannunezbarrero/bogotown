// node source/prueba_posproceso.mjs. Orden, tamaño y reparto de las pasadas
// reducidas sin exigir una GPU: el dibujo se registra en un renderer simulado.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {film} from '../dist/film.js'

const oyentes={},gl={FRAMEBUFFER:1,FRAMEBUFFER_COMPLETE:2,checkFramebufferStatus:()=>2}
let destino=null,registro=[],soltados=0
const vistos=new Set()
const renderer={
 autoClear:true,domElement:{width:1600,height:900,addEventListener:(k,f)=>oyentes[k]=f},extensions:{has:()=>true},getContext:()=>gl,
 getRenderTarget:()=>destino,
 setRenderTarget(v){if(v&&!vistos.has(v)){vistos.add(v);v.addEventListener('dispose',()=>soltados++)}destino=v},
 render(o){
  const material=o.children[0]?.material
  if(destino){
   const {x,y,z,w}=destino.viewport
   assert.ok(x===0&&y===0&&z<=destino.width&&w<=destino.height&&z>=1&&w>=1,'La vista cabe en su reserva')
   assert.equal(destino.scissorTest,destino.width!==z||destino.height!==w)
  }
  // Ninguna pasada puede leer el destino en el que escribe.
  if(material&&destino)for(const [k,u] of Object.entries(material.uniforms))
   assert.ok(!destino.textures.includes(u.value),'Bucle de lectura en '+k)
  registro.push([o===ciudad?'ciudad':destino?.texture.name||(destino?'historial':'pantalla'),material])
 }
}
const cam=new T.PerspectiveCamera(71,16/9,.085,17000),ciudad=new T.Scene(),sol=new T.DirectionalLight(),hemi=new T.HemisphereLight()
sol.position.set(-50,40,20);cam.updateMatrixWorld()
const vista=film(renderer,cam,false,sol,{hemi})
const cuadro=()=>{registro=[];vista(ciudad,.2);return registro.map(r=>r[0])}
const C=vista.consola
assert.ok(C,'El escritorio usa las pasadas reducidas')
const ao=['Oclusión','Oclusión limpia'],luces=['Destellos y haces','Resplandor','Luces sumadas']
Object.assign(C.opciones,{ao:0,brillo:0,rayos:0,iris:0,velo:0})
// Con todo apagado, el primer cuadro recorre igual cada programa.
const primero=cuadro()
for(const n of [...ao,...luces,'Iris'])assert.ok(primero.includes(n),'Falta compilar '+n)
assert.deepEqual(cuadro(),['ciudad','historial','pantalla'])
Object.assign(C.opciones,{ao:1,brillo:1,rayos:1,iris:1,velo:1})
vista.invalidar()
const todo=cuadro()
for(const n of [...ao,...luces,'Iris'])assert.ok(todo.includes(n),'Tras un corte se recalcula '+n)
// En régimen la oclusión va en todos los cuadros (reproyectarla hacía vibrar la
// sombra del carro propio) y las luces en uno de cada dos.
const serie=Array.from({length:8},cuadro)
serie.forEach((s,i)=>{
 assert.ok(s.includes('Oclusión')&&s.includes('Oclusión limpia'))
 if(i)assert.notEqual(s.includes('Luces sumadas'),serie[i-1].includes('Luces sumadas'))
 assert.equal(s.at(-1),'pantalla');assert.equal(s.at(-2),'historial')
})
assert.equal(serie.filter(s=>s.includes('Iris')).length,2)
// Contando ciudad, historial y pantalla: ningún cuadro pasa de diez destinos.
assert.ok(serie.every(s=>s.length<=10))
assert.equal(renderer.autoClear,true)
// Con el sol exactamente de lado o detrás no debe aparecer un destello inválido.
for(const z of [0,1]){
 sol.position.set(1,0,z)
 cuadro()
 assert.ok(C.uniforms.solEn.value.toArray().every(Number.isFinite))
 assert.equal(C.uniforms.colorVelo.value.getHex(),0)
}
sol.position.set(-50,40,20)
// La resolución dinámica cabe en la reserva; una ventana mayor la rehace.
const reservas=vistos.size
for(const e of [.9,.82,.75,1]){vista.escala3d(e);cuadro();cuadro()}
// Sólo se suma, una vez, la imagen reducida ya compuesta que se reconstruye.
assert.equal(vistos.size,reservas+1);assert.equal(soltados,0)
assert.equal(C.base.paso,2)
renderer.domElement.width=3456;renderer.domElement.height=2020
cuadro();cuadro()
assert.equal(C.base.paso,4)
assert.ok(soltados>=10)
const antes=soltados
oyentes.webglcontextlost()
assert.equal(C.base,null);assert.ok(soltados>antes)
cuadro();cuadro()
assert.ok(C.base)
// Sin historial temporal la vista espacial también se compone completa.
vista.activar(false)
assert.equal(cuadro().at(-1),'pantalla')
// El celular y ?post=viejo conservan el filtro de una pasada.
assert.equal(film(renderer,cam,true,sol,{hemi}).consola,null)
console.log('Pasadas del posproceso, turnos, reservas y pérdida de contexto verificados.')

// Retina a tamaño real, sin GPU. Al desactivar el historial se recupera
// toda la resolución de la pasada 3D, incluso con la escala de prueba.
for(const search of ['','?escala3d=.67']){
 globalThis.location={search}
 const v=film(renderer,cam,false,sol,{hemi})
 const escala=()=>{v(ciudad,.2);return Math.round(1/v.material.uniforms.stepUV.value.x)}
 const ancho=renderer.domElement.width
 assert.equal(escala(),Math.round(ancho*.67))
 assert.ok(v.reconstruye)
 v.activar(false);assert.equal(escala(),ancho);assert.ok(!v.reconstruye)
 v.activar(true);assert.equal(escala(),Math.round(ancho*.67))
 if(!search){
  v.permitirReconstruccion(false);assert.equal(escala(),ancho)
  v.permitirReconstruccion(true);assert.equal(escala(),Math.round(ancho*.67))
  renderer.domElement.width=1280;assert.equal(escala(),1280)
  renderer.domElement.width=ancho
 }
}
delete globalThis.location
