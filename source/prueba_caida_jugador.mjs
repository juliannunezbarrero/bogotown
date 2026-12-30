// El jugador se estrella en moto o bicicleta: sale volando, se arrastra, se levanta en un sitio libre y vuelve a mandar.
import assert from 'node:assert/strict'
import {caidaJugador} from '../dist/caidaJugador.js'
const {hypot,sin,cos,abs}=Math
const piso={offset:0,apoyo:()=>0}
function caso({tipo='moto',v=12,a=.6,dt=1/60,bloqueo=()=>0,quieto=false,normal,auto,muerto=false}={}){
 const q={ride:true,tipo,x:10,z:-5,a,nivel:0,tomado:true,ocultaCapo:true,contorno:null,obj:{visible:false,userData:{cadera:.84,montura:{sillin:[0,.8,.1],clave:'m'}}}}
 const p={x:10,z:-5,a,aim:.2,pitch:0,v:0,steer:0,seat:q,nivel:0},c=caidaJugador({p,bloqueo,piso,altura:()=>0})
 assert.ok(c.tumba(v));c.tirar(v,quieto?0:v,normal?.[0],normal?.[1],auto)
 assert.equal(p.seat,null);assert.ok(!q.tomado&&!q.ocultaCapo&&q.obj.visible&&q.vuelco.parqueada&&q.vuelco.caida,'la montura queda tirada')
 const r=p.caida;let t=0,alto=0,previa=null,salto=0
 while(p.caida&&t<12){
  c.paso(dt,muerto);t+=dt
  assert.ok([r.alto,r.guiño,r.cabeceo,r.ladeo,p.x,p.z,r.gesto.k].every(Number.isFinite)&&r.alto>.1&&r.gesto.k>=0&&r.gesto.k<=1)
  alto=Math.max(alto,r.alto);if(previa!=null)salto=Math.max(salto,abs(r.alto-previa)/dt);previa=r.alto
 }
 return {p,q,r,t,alto,salto,lejos:hypot(p.x-10,p.z+5),avance:(p.x-10)*sin(a)-(p.z+5)*cos(a)}
}
const finales=[]
for(const fps of [20,30,60,120]){
 const o=caso({dt:1/fps});finales.push(o.lejos)
 assert.ok(!o.p.caida&&o.t>2.5&&o.t<6.5,'se levanta en '+o.t.toFixed(1)+' s')
 assert.ok(o.avance>5&&abs(o.avance-o.lejos)<1.5&&o.alto>1.2,'vuela hacia adelante')
 assert.ok(o.salto<12,'sin brincos de altura: '+o.salto)
}
assert.ok(Math.max(...finales)-Math.min(...finales)<.25,'igual a cualquier velocidad de cuadros '+finales)
// Contra un muro no lo atraviesa, y al levantarse cabe.
const muro=(x,z,r)=>+((x-10)*sin(.6)-(z+5)*cos(.6)>1.6-r)
{const o=caso({bloqueo:muro});assert.ok(!o.p.caida&&o.avance<1.3&&!muro(o.p.x,o.p.z,.31))}
// Un carro bajo se pasa por encima; un furgón no.
const carro={contorno:{largo:2.2}},furgon={contorno:{largo:3.2}},caja=o=>(x,z,r,salvo)=>{const f=(x-10)*sin(.6)-(z+5)*cos(.6);return +(salvo!==o&&f>1.4-r&&f<3.2+r)}
assert.ok(caso({auto:carro,v:14,bloqueo:caja(carro)}).avance>3.4);assert.ok(caso({auto:furgon,v:14,bloqueo:caja(furgon)}).avance<1.3)
// Quieto y embestido: sale hacia donde lo empujan.
{const o=caso({quieto:true,v:9,normal:[-1,0]});assert.ok(o.p.x<9.4)}
// Si algo se le mete encima mientras está en el piso, sale a un lugar libre.
{let tarde=false;const b=(x,z,r)=>+(tarde&&hypot(x-X,z-Z)<1.5+r);let X=0,Z=0
 const libre=caso({v:6});X=libre.p.x;Z=libre.p.z
 const o=caso({v:6,bloqueo:(x,z,r)=>{if(r===.31)tarde=true;return b(x,z,r)}});assert.ok(!o.p.caida&&!b(o.p.x,o.p.z,.29)&&hypot(o.p.x-X,o.p.z-Z)<2.5)}
// Sin vida no se levanta.
assert.ok(caso({muerto:true}).p.caida)
// Un roce no lo tumba, y en carro nunca.
{const p={seat:{ride:true,tipo:'moto'}},c=caidaJugador({p,bloqueo:()=>0,piso,altura:()=>0})
 assert.ok(!c.tumba(4.5)&&!c.tumba(0)&&!c.tumba(undefined));p.seat={ride:true,tipo:'bike'};assert.ok(c.tumba(4));p.seat={};assert.ok(!c.tumba(30));p.seat=null;assert.ok(!c.tumba(30))}
console.log('El jugador se cae y se levanta: abierto, muro, carro, furgón, empujado y a 20, 30, 60 y 120 Hz.')
