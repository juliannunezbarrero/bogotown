// node source/prueba_ambulancia.mjs
// Los hospitales de la ambulancia caen sobre calzada libre, con las calles de verdad, y siempre hay uno a buena distancia.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {cargarZona,espacio} from './transmilenio/ciudad_a_pie.mjs'
const {hospitales,hospitalPara}=await import('../dist/urgencias.js')
assert.equal(new Set(hospitales.map(h=>h[0])).size,hospitales.length)
for(const [nombre,x,z] of hospitales){
 await cargarZona(x-20,z-20,x+20,z+20)
 const [d,via]=espacio.calleCercana(x,z)
 assert.ok(d<-1.9,`${nombre} quedó fuera de la calzada (${d.toFixed(1)} m, ${via})`)
 assert.equal(espacio.bloqueo(x,z,1.2,null,false),0,`${nombre} quedó sobre un obstáculo`)
}
// La ambulancia parqueada: junto al andén, sobre la calzada, sin estorbos ni vía contraria a la calle.
const {parqueaderos}=await import('../dist/urgencias.js')
assert.ok(parqueaderos.length>=3&&parqueaderos.length<=6,'Muy pocas parqueadas')
for(const [nombre,X,Z,[x,z,a]] of hospitales){
 await cargarZona(x-20,z-20,x+20,z+20)
 assert.ok(Math.hypot(x-X,z-Z)>9&&Math.hypot(x-X,z-Z)<200,nombre+': el puesto quedó lejos o sobre la entrega')
 for(const d of [-1.58,0,1.58]){
  const px=x+d*Math.sin(a),pz=z-d*Math.cos(a),[borde,,rumbo]=espacio.calleCercana(px,pz)
  assert.ok(borde<=-.9,`${nombre}: el puesto se sale de la calzada (${borde.toFixed(2)})`)
  assert.equal(espacio.bloqueo(px,pz,1,null,false),0,nombre+': el puesto quedó sobre un obstáculo')
  assert.ok(Math.abs(Math.cos(rumbo-a))>.94,nombre+': el puesto quedó atravesado')
 }
}
const cupos=parqueaderos.flatMap(l=>l.cupos)
assert.ok(cupos.every(c=>c.modelo==='ambulancia'&&c.lejano&&c.ocupado))
assert.equal(new Set(cupos.map(c=>c.placa)).size,cupos.length)
// Desde la puerta de cualquier hospital, el siguiente viaje va a otro y no queda pegado.
for(const [nombre,x,z] of hospitales){
 const h=hospitalPara(x,z,450)
 assert.ok(h&&h[0]!==nombre&&Math.hypot(h[1]-x,h[2]-z)>=450)
}
assert.equal(hospitalPara(0,0,450)[0],'Clínica del Country')
// El pito de la ambulancia pasa por los dos tonos y apaga, y las balizas van con la sirena.
const juego=await readFile(new URL('../dist/juego.js',import.meta.url),'utf8')
const cuerpo=juego.slice(juego.indexOf('const TONOS_SIRENA='),juego.indexOf('if(tactil)$(\'#pedals\').append(botonPito)'))
const cuadro=juego.match(/^ +if\(autoSirena\).*$/m)[0]
const carro={real:'ambulancia'},p={x:1,z:2,seat:carro},cuenta={pito:0,mover:0,parar:0},avisos=[],tonos=[]
const ruidos={pito(){cuenta.pito++},sirena:t=>(tonos.push(t),{mover(){cuenta.mover++},parar(){cuenta.parar++}})}
const {pitar,paso,sonido,suena}=Function('p','ruidos','say','tr',`let sound=true;${cuerpo};return {pitar,paso(){${cuadro}},sonido(v){sound=v},suena:()=>!!sirena}`)(p,ruidos,t=>avisos.push(t),t=>t)
paso();assert.ok(!suena()&&!carro.sirena)
pitar();paso();paso();assert.ok(suena()&&carro.sirena&&cuenta.mover===2)
pitar();paso();assert.ok(suena()&&carro.sirena&&cuenta.parar===1)
pitar();paso();assert.ok(!suena()&&!carro.sirena&&cuenta.parar===2)
assert.deepEqual(tonos,['larga','doble'])
pitar();paso();assert.equal(tonos.at(-1),'larga')
p.seat=null;paso();assert.ok(!suena()&&!carro.sirena&&cuenta.parar===3)
// Al quitar el sonido se calla y las balizas siguen; al ponerlo vuelve el mismo tono.
p.seat=carro;pitar();pitar();paso();sonido(false);paso();assert.ok(!suena()&&carro.sirena)
sonido(true);paso();assert.ok(suena()&&tonos.at(-1)==='doble')
// Sin sonido, el pito sólo prende y apaga las balizas.
sonido(false);paso();pitar();paso();assert.ok(!carro.sirena)
pitar();paso();assert.ok(!suena()&&carro.sirena&&/Luces/.test(avisos.at(-1)))
pitar();paso();assert.ok(!carro.sirena)
p.seat={taxi:true};pitar();paso();assert.equal(cuenta.pito,1)
// Cada tono que pide el juego existe, y la patrulla conserva el suyo.
const sonidos=await readFile(new URL('../dist/sonidos.js',import.meta.url),'utf8')
const TONOS=Function('return '+sonidos.match(/const TONOS=(\{.*\})/)[1])()
assert.ok(tonos.every(t=>TONOS[t]?.length===4));assert.deepEqual(TONOS.patrulla,[886,326,.46,'sine'])
console.log(hospitales.length+' hospitales sobre calzada; sirena bien')
