// node source/prueba_trabajos.mjs desde la raíz. La calle y los controles son
// simulados. Los pagos, los vehículos de prueba y el ajuste de metas usan la
// misma lógica que el juego.
import {readFileSync as read,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const dir=new URL('../dist/',import.meta.url).href
const src=f=>read(new URL(f+'.js',dir),'utf8')
const juego=src('juego')
const elem=()=>({addEventListener(){},setAttribute(){},style:{},classList:{remove(){},add(){},toggle(){}},appendChild(o){this[o.id]=o},nodes:{},querySelector(k){return this.nodes[k]??=elem()},querySelectorAll(){return []}})
const store=new Map()
Object.assign(globalThis,{localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},document:{head:elem(),body:elem(),createElement:elem},requestAnimationFrame:f=>f()})
async function module(name){
 const code=src(name).replace("import {puntoMini} from './personajes.js'","const puntoMini=()=>{}").replace("import {calleCercana,bloqueo} from './espacio.js'","const calleCercana=(x,z)=>globalThis.road(x,z),bloqueo=()=>false").replaceAll("from './","from '"+dir)
 return import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'))
}
const T=await import(dir+'three.module.min.js'),{arsenal,pesos}=await import(dir+'arsenal.js'),{salud}=await import(dir+'salud.js'),{tr}=await import(dir+'idioma.js')
const {trabajos}=await module('trabajos'),{taller,COMIDAS}=await module('economia'),{armeria}=await module('armeria')
const say=()=>{},gente={lista:[],crear(q){this.lista.push(q);q.g=new T.Group();return q},abrir(q){this.abierto=q},soltar(){}},hud=elem(),p={x:0,z:0,v:0,seat:null}
let stars=0,mission=false
const job=trabajos({T,p,gente,hud,say,scene:new T.Scene(),altura:()=>0,buscado:()=>stars,ocupado:()=>mission})
Math.random=()=>.5
globalThis.road=()=>[-4,'Calle',0]
function arrive(v){p.x=v.x;p.z=v.z;job.actualizar(.03,16)}
for(const seat of [{taxi:true},{ride:true,tipo:'moto'},{ride:true,tipo:'bike'},{real:'ambulancia'},{sport:true},{}]){
 p.seat=seat;p.x=p.z=0;job.alternar();const start=arsenal.plata
 assert.equal(job.estado().fase,'recoger')
 arrive(job.estado().origen)
 assert.equal(job.estado().fase,'llevar')
 const tiempo=job.estado().limite
 arrive(job.estado().destino)
 assert.equal(job.estado().fase,'pausa')
 const pago=arsenal.plata-start
 assert.ok(pago>0)
 console.log('viaje',seat,job.estado().tipo,'pago',pago,'tiempo',tiempo)
 job.actualizar(2.7,60);assert.equal(job.estado().fase,'recoger')
 stars=1;job.actualizar(.04,90);assert.equal(job.activo,false);stars=0
}
// Ambulancia: primero un paciente; después puede salir una encomienda, sin reloj y a un destino que no es hospital.
p.x=p.z=0;p.seat={real:'ambulancia'};Math.random=()=>.3;job.alternar()
assert.equal(job.estado().encomienda,false)
arrive(job.estado().origen);const hospital=job.estado().destino.nombre;arrive(job.estado().destino)
assert.equal(job.estado().cliente,null)
job.actualizar(2.7,60);assert.equal(job.estado().encomienda,true)
arrive(job.estado().origen);assert.equal(job.estado().limite,0);assert.notEqual(job.estado().destino.nombre,hospital)
const previo=arsenal.plata;arrive(job.estado().destino);assert.ok(arsenal.plata>previo)
job.alternar();assert.equal(job.estado().encomienda,false)
p.seat={taxi:true};job.alternar();assert.equal(job.estado().encomienda,false);job.alternar()
Math.random=()=>.5
p.x=p.z=0;p.seat={taxi:true};job.alternar();mission=true;job.actualizar(.04,112);assert.equal(job.activo,false);mission=false
p.x=p.z=0;job.alternar();p.seat=null;for(let i=0;i<301;i++)job.actualizar(.05,120);assert.equal(job.activo,false)
console.log('fin de turno por misión, policía y abandono OK')
p.x=p.z=0;p.seat={taxi:true}
globalThis.road=(x,z)=>z>300?[15,'',0]:[-4,'Calle',0]
job.alternar();arrive(job.estado().origen)
let meta=job.estado().destino
assert.ok(!meta.fijo)
p.x=meta.x;p.z=meta.z
globalThis.road=()=>[-3,'Otra',0]
const antes=arsenal.plata;job.actualizar(.05,151)
console.log('meta reajustada',Math.hypot(p.x-meta.x,p.z-meta.z),'m, fase',job.estado().fase,'cobrado',arsenal.plata-antes)
assert.ok(meta.fijo&&Math.hypot(p.x-meta.x,p.z-meta.z)>10)
assert.equal(job.estado().fase,'llevar')
assert.equal(arsenal.plata,antes)
arrive(meta)
assert.ok(arsenal.plata>antes)
job.alternar()
// Tampoco se paga al parar sobre las coordenadas aún sin calzada.
p.x=p.z=0
globalThis.road=(x,z)=>z>300?[15,'',0]:[-4,'Calle',0]
job.alternar();arrive(job.estado().origen)
const saldo=arsenal.plata
arrive(job.estado().destino)
assert.equal(job.estado().fase,'llevar')
assert.equal(arsenal.plata,saldo)
job.fallar()
const car={x:103.9,z:-120,salud:25,pintura:{color:new T.Color(0xff0000)}},ley={estrellas:1,visto:false,limpiar(){this.estrellas=0}}
const shop=taller({hud,say,gente,auto:()=>car,reparar:c=>c.salud=100,ley}),arm=armeria({hud,say,gente})
arsenal.sumar(500000)
assert.equal(shop.puntos().length,9);assert.equal(arm.puntos().length,9)
for(const q of gente.lista.slice(4)){assert.ok(existsSync(new URL('calle/'+q.persona+'.bin',dir)));q.alHablar();gente.abierto.e()}
console.log('18 comercios con modelos, apertura y cierre OK')
const mecanico=gente.lista[4]
mecanico.alHablar()
const before=arsenal.plata;hud.taller.querySelector('[data-op=pintura]').onclick()
console.log('pintura: precio cobrado',before-arsenal.plata,'color inicial ff0000, final',car.pintura.color.getHexString(),'estrellas',ley.estrellas)
assert.equal(before-arsenal.plata,20000)
assert.equal(ley.estrellas,0)
assert.notEqual(car.pintura.color.getHex(),0xff0000)
ley.estrellas=2;ley.visto=false;mecanico.alHablar();ley.estrellas=0;const cash=arsenal.plata
hud.taller.querySelector('[data-op=pintura]').onclick()
console.log('estrellas desaparecen con taller abierto: cobro',cash-arsenal.plata)
assert.equal(arsenal.plata,cash)
ley.estrellas=2;shop.actualizar()
const pintar=hud.taller.querySelector('[data-op=pintura]').onclick
ley.estrellas=1;pintar()
assert.equal(arsenal.plata,cash)
ley.visto=true;hud.taller.querySelector('[data-op=pintura]').onclick()
assert.equal(arsenal.plata,cash)
car.x+=50;hud.taller.querySelector('[data-op=arreglo]').onclick()
assert.equal(arsenal.plata,cash)
car.x-=50;shop.actualizar()
hud.taller.querySelector('[data-op=arreglo]').onclick()
assert.equal(car.salud,100)
assert.equal(cash-arsenal.plata,15000)
const jugadorSalud=salud({hud,p,say})
assert.equal(arsenal.comprarChaleco(),null)
jugadorSalud.dañar(50,'impacto');assert.equal(jugadorSalud.vida,80);assert.equal(arsenal.chaleco,70)
jugadorSalud.choque(10);assert.equal(arsenal.chaleco,70)
const comer=Function('COMIDAS','arsenal','jugadorSalud','say','pesos','ruidos','tr',juego.slice(juego.indexOf('function comer('),juego.indexOf('const tienda=armeria'))+'\nreturn comer')(COMIDAS,arsenal,jugadorSalud,say,pesos,{compra(){}},tr)
const plata=arsenal.plata,v=jugadorSalud.vida
comer({tipo:'tinto'});assert.equal(arsenal.plata,plata-1500);assert.equal(jugadorSalud.vida,v+10)
comer({tipo:'parrilla'});assert.equal(jugadorSalud.vida,100);const full=arsenal.plata;comer({tipo:'tinto'});assert.equal(arsenal.plata,full)
console.log('chaleco, choque, curación, tope y cobro OK')
