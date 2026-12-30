// El minijuego de baloncesto del parque de Colina (dist/baloncesto.js): los aros y la cancha coinciden, un buen tiro entra,
// uno flojo no, el triple vale 3 desde fuera de la raya, y el juego termina por tiempo o al salir de la cancha.
import assert from 'node:assert/strict'
const T=await import('../dist/three.module.min.js')
const caja=()=>({hidden:false,style:{},innerHTML:'',textContent:'',appendChild(){},querySelector:()=>caja()})
globalThis.document??={createElement:caja}
// Node 25 trae un localStorage que no sirve sin --localstorage-file: se reemplaza siempre.
const guardado={};Object.defineProperty(globalThis,'localStorage',{value:{getItem:k=>guardado[k]??null,setItem:(k,v)=>{guardado[k]=String(v)}},configurable:true})
const {baloncesto,CENTRO}=await import('../dist/baloncesto.js')
const {aros}=await import('../dist/colinaParques.js')
const {canchas}=await import('../dist/canchasDatos.js')
const tr=(t,o={})=>t.replace(/\{(\w+)\}/g,(_,k)=>o[k]??'')

// La cancha del juego es la de los dos aros, y su centro queda entre ellos.
const cancha=canchas['-17_-21'].find(c=>Math.hypot(c[0]-CENTRO[0],c[1]-CENTRO[1])<.1)
assert.ok(cancha,'la cancha del minijuego existe en los datos')
assert.equal(aros.length,2)
assert.ok(Math.hypot((aros[0][0]+aros[1][0])/2-CENTRO[0],(aros[0][1]+aros[1][1])/2-CENTRO[1])<1.5,'los aros quedan a lado y lado del centro')

function partida(){
 const dichos=[],p={x:CENTRO[0],z:CENTRO[1],a:0,seat:null}
 const j=baloncesto({T,scene:{add(){}},p,altura:()=>0,say:s=>dichos.push(s),tr,hud:{appendChild(){}}})
 j.actualizar(1/60,0)
 return {j,p,dichos}
}
// Un tiro a d metros del primer aro, corrido l metros al costado, soltando la barra en m (0 a 1).
function tiro(d,l,m){
 const {j,p,dichos}=partida()
 assert.ok(j.etiqueta(),'junto al balón se ofrece jugar')
 assert.ok(j.usar(0),'E agarra el balón')
 const [x,z,a]=aros[0],nx=Math.sin(a),nz=-Math.cos(a),cx=x+nx*1.51,cz=z+nz*1.51
 p.x=cx+nx*d-nz*l;p.z=cz+nz*d+nx*l;p.a=Math.atan2(cx-p.x,-(cz-p.z))
 j.actualizar(1/60,0);dichos.length=0
 assert.ok(j.usar(1000)&&j.usar(1000+m/1.25*1000),'E prepara y E lanza')
 for(let i=0;i<300;i++)j.actualizar(1/60,1000+i*16.7)
 return dichos.find(s=>s.includes('+'))
}
const veces=(d,l,m)=>{let n=0;for(let i=0;i<20;i++)if(tiro(d,l,m))n++;return n}
for(const [d,l] of [[1.2,0],[3,0],[5,1],[7.5,0]])assert.ok(veces(d,l,.72)>=16,`el buen tiro entra desde ${d} m`)
for(const [d,l] of [[3,0],[5,1],[7.5,0]])assert.equal(veces(d,l,.45),0,`el tiro flojo no entra desde ${d} m`)
assert.match(tiro(4,0,.72)??'',/\+2/,'dentro de la raya vale 2')
assert.match(tiro(7.5,0,.74)??'',/\+3/,'fuera de la raya vale 3')
assert.match(tiro(1,5.8,.74)??'',/\+3/,'la esquina vale 3')

// Termina por tiempo, guarda el récord y devuelve el balón al centro.
{
 const {j,dichos}=partida();j.usar(0)
 for(let i=0;i<61*60;i++)j.actualizar(1/60,i*16.7)
 assert.ok(dichos.some(s=>s.includes('récord')),'al acabarse el minuto avisa')
 assert.ok(j.etiqueta(),'el balón vuelve al centro')
}
// Termina al salir de la cancha o al subirse a un carro.
{
 const {j,p,dichos}=partida();j.usar(0)
 p.x+=40;j.actualizar(1/60,0)
 assert.ok(dichos.some(s=>s.includes('Saliste')))
 p.x-=40;p.seat={};assert.equal(j.etiqueta(),null,'en carro no se ofrece')
}
console.log('baloncesto: tiros, puntos, tiempo y salida en orden')
