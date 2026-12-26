// La vista principal se entrega a la GPU por tramos (film.js): mismos dibujos, en el mismo orden, con cortes entre mallas.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {film,porTramos} from '../dist/film.js'

const camara={},otra={},sala={},hechos=[]
const gl={flush(){hechos.push('corte')}}
const nuevo=()=>{const r={getContext:()=>gl,renderBufferDirect(...a){assert.equal(this,r);hechos.push(a);return a[4]}};return r}
let r=nuevo()
const entrega=porTramos(r,camara,4)
const cuadro=(n,intrusos=false)=>{
 hechos.length=0
 entrega.empezar()
 for(let i=0;i<n;i++){
  if(intrusos&&i%7===0){
   assert.equal(r.renderBufferDirect(otra,null,1,2,'sol',null),'sol')
   assert.equal(r.renderBufferDirect(otra,sala,1,2,'espejo',null),'espejo')
  }
  assert.equal(r.renderBufferDirect(camara,sala,1,2,i,null),i)
 }
 entrega.acabar()
 // Dónde quedó cada corte, contado en dibujos de la vista.
 const cortes=[];let van=0
 for(const h of hechos)if(h==='corte')cortes.push(van);else if(h[0]===camara)van++
 assert.deepEqual(hechos.filter(h=>h!=='corte'&&h[0]===camara).map(h=>h[4]),[...Array(n).keys()],'cada malla se dibuja una vez y en su orden')
 return cortes
}
assert.deepEqual(cuadro(700),[0,700],'el primer cuadro no sabe todavía dónde cortar')
assert.deepEqual(cuadro(700),[0,174,349,524,700],'cuatro tramos parejos')
assert.deepEqual(cuadro(700,true),[0,174,349,524,700],'el mapa del sol y otras cámaras no cuentan')
// Al girar cambia el número de mallas: menos cortes o un último tramo más largo, nunca un corte de más.
assert.deepEqual(cuadro(300),[0,174,300])
assert.deepEqual(cuadro(900),[0,99,199,900])
assert.deepEqual(cuadro(100),[0,100])
assert.deepEqual(cuadro(700),[0,700],'con pocos dibujos no se corta')
// Fuera de la vista (espejos, siluetas, precalentado) no se corta aunque use la misma cámara.
hechos.length=0
for(let i=0;i<900;i++)r.renderBufferDirect(camara,sala,1,2,i,null)
assert.ok(!hechos.includes('corte'))
assert.equal(porTramos({getContext:()=>({}),renderBufferDirect(){}},camara),null,'sin flush no hay cortes')

// film: en computador corta, en celular no, y un error al dibujar no deja la vista abierta.
let n=0
const lienzo={FRAMEBUFFER:1,FRAMEBUFFER_COMPLETE:2,checkFramebufferStatus:()=>2,flush(){n++}}
for(const celular of [false,true]){
 let falla=false
 const ciudad=new T.Scene(),cam=new T.PerspectiveCamera(71,16/9,.085,17000)
 const v={domElement:{width:640,height:360},extensions:{has:()=>true},getContext:()=>lienzo,getRenderTarget:()=>null,setRenderTarget(){},
  renderBufferDirect(){},render(s){if(s!==ciudad)return;if(falla)throw Error('a propósito');for(let i=0;i<400;i++)v.renderBufferDirect(cam,ciudad)}}
 const vista=film(v,cam,celular,new T.DirectionalLight())
 vista(ciudad,0);n=0;vista(ciudad,0)
 assert.equal(n,celular?0:5)
 falla=true;assert.throws(()=>vista(ciudad,0),/a propósito/)
 falla=false;n=0;for(let i=0;i<900;i++)v.renderBufferDirect(cam,ciudad)
 assert.equal(n,0)
}
console.log('Vista por tramos: mismos dibujos y mismo orden, cortes parejos, sin cortes en celular ni en otras pasadas.')
