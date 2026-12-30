// node source/prueba_mirada.mjs. Eventos DOM simulados, sin un dispositivo físico.
import assert from 'node:assert/strict'
import {mirada,orientar} from '../dist/mirada.js'
const emitir=(obj,nombre,props={})=>obj.dispatchEvent(Object.assign(new Event(nombre),props))
const escena=new EventTarget(),doc=new EventTarget()
let libre=true,limpia=false,pausas=0,altas=0,drag,limitado=false
const p={a:0,pitch:0,aim:0,seat:null}
escena.ownerDocument=doc
escena.classList={toggle(k,v){limitado=v}}
escena.setPointerCapture=id=>{drag=id}
escena.requestPointerLock=()=>{altas++}
function lock(v){
 doc.pointerLockElement=v?escena:null
 emitir(doc,'pointerlockchange')
}
doc.exitPointerLock=()=>lock(false)
const m=mirada(escena,{
 disponible:()=>libre,limpia:()=>limpia,cambiar(){},
 pausar(){pausas++;libre=false},
 mover:(...args)=>orientar(p,...args)
})
const tecla=()=>m.tomar()
const pulsar=(button=0,pointerType='mouse')=>emitir(escena,'pointerdown',{pointerType,button,pointerId:8,clientX:100,clientY:100})
const mover=(x,y,id=8,tipo='mouse')=>emitir(escena,'pointermove',{pointerType:tipo,pointerId:id,clientX:x,clientY:y})
const raton=(dx,dy)=>emitir(doc,'mousemove',{movementX:dx,movementY:dy,buttons:0})
limpia=true;pulsar();limpia=false;pulsar(2)
assert.equal(altas,0)
pulsar();tecla()
assert.equal(altas,1)
lock(true)
assert.ok(m.activa&&!limitado)
raton(100,-80);mover(200,20)
assert.ok(m.mirando)
assert.ok(Math.abs(p.a-.215)<1e-9&&Math.abs(p.pitch-.172)<1e-9)
raton(0,10000);assert.equal(p.pitch,-1.28)
raton(0,-10000);assert.equal(p.pitch,1.45)
p.seat={};p.pitch=0
raton(-135,230)
assert.equal(p.aim,-135*.00215)
assert.equal(p.a,100*.00215)
assert.equal(p.pitch,-.46)
// La salida nativa genera una sola pausa, incluso sin keydown de Escape.
lock(false)
assert.equal(pausas,1)
assert.ok(m.escapeReciente&&!m.activa)
tecla();pulsar();assert.equal(altas,1)
libre=true;tecla();lock(true)
assert.equal(altas,2)
libre=false;m.soltar();libre=true
assert.ok(!doc.pointerLockElement&&!m.activa)
assert.equal(pausas,1)
// Respuesta tardía tras abrir el mapa o cambiar de pestaña.
tecla();libre=false;m.soltar();libre=true;lock(true)
assert.ok(!doc.pointerLockElement&&!m.activa)
raton(100,50)
assert.equal(p.aim,-135*.00215)
// Navegador con promesa rechazada y sin API.
escena.requestPointerLock=()=>Promise.reject(new Error('Sin captura'))
tecla();await Promise.resolve()
assert.ok(m.activa&&limitado)
p.seat=null;p.a=0;p.pitch=0
mover(23,20);mover(53,35)
assert.equal(p.a,30*.00215)
emitir(escena,'pointerleave');mover(1089,720)
assert.equal(p.a,30*.00215)
// En la orilla de la pantalla el cursor no avanza más, pero la vista sigue girando hacia ese lado.
escena.clientWidth=1000
const girado=f=>{const a=p.a;f();return p.a-a}
mover(500,400);assert.equal(girado(()=>m.avanzar(.1)),0)
mover(999,400);assert.ok(Math.abs(girado(()=>m.avanzar(.1))-90*.00215)<1e-9)
mover(0,400);assert.ok(Math.abs(girado(()=>m.avanzar(.1))+90*.00215)<1e-9)
emitir(escena,'pointerleave');assert.equal(girado(()=>m.avanzar(.1)),0)
// Tras un rechazo (Chrome lo hace un segundo después de Escape) se vuelve a pedir, sin insistir en cada tecla repetida.
let pedidos=0;escena.requestPointerLock=()=>{pedidos++;return Promise.reject(new Error('Muy pronto'))}
tecla();assert.equal(pedidos,0)
await new Promise(r=>setTimeout(r,620))
tecla();tecla();await Promise.resolve();assert.equal(pedidos,1);assert.ok(m.activa&&limitado)
await new Promise(r=>setTimeout(r,620))
escena.requestPointerLock=()=>{pedidos++}
pulsar();lock(true);assert.equal(pedidos,2);assert.ok(m.activa&&!limitado)
assert.ok(girado(()=>raton(5000,0))>10&&girado(()=>m.avanzar(.1))===0)
m.soltar()
delete escena.requestPointerLock
pulsar();assert.ok(limitado)
m.soltar()
assert.ok(!limitado)
// Táctil sin cambio de signo ni de sensibilidad. Ignorar el otro dedo.
globalThis.innerWidth=400;globalThis.innerHeight=800
globalThis.addEventListener??=()=>{};globalThis.removeEventListener??=()=>{} // seguirDedo (dedo.js) también espera en la ventana
p.a=0;p.pitch=0
pulsar(0,'touch');assert.equal(drag,8)
mover(190,122,9,'touch');assert.equal(p.a,0)
mover(180,120,8,'touch')
assert.ok(Math.abs(p.a+.67)<1e-9&&Math.abs(p.pitch-.1675)<1e-9)
emitir(escena,'pointercancel',{pointerId:8})
assert.ok(!m.activa&&!m.mirando)
console.log('Mouse sin pulsar, clic, teclado, límites, carro, Escape, reintento, orilla, mapa, permisos y táctil correctos.')
