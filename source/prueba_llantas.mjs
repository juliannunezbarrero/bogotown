// Un tiro en la llanta la desinfla; el resto del carro, los puños y las motos no.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from '../dist/three.module.min.js'
import * as llantas from '../dist/impactos.js'
const fuente=(await readFile(new URL('../dist/desgaste.js',import.meta.url),'utf8')).replace(/^import .*$/gm,'').replace(/^export /gm,'')
const cars=[],traffic=[];let asentado=0
const desgaste=new Function('cars','traffic','ubicarAuto',...Object.keys(llantas),fuente+'\nreturn desgaste')(cars,traffic,()=>asentado++,...Object.values(llantas))
const scene=new T.Scene(),fx=desgaste(T,scene)
const nuevo=()=>{const obj=new T.Group();scene.add(obj);const c={x:0,z:0,a:0,obj,id:0,lejos:[],salud:100,dimensiones:new T.Vector4(.78,.33,-1.39,1.37)};traffic.length=0;traffic.push(c);return c}
const p={x:0,z:0},tiro=(de,a,r=.07)=>fx.tocarAuto(...de,...a,r)
// Cada rueda por su costado.
for(const [i,x,z] of [[0,-6,-1.39],[1,6,-1.39],[2,-6,1.37],[3,6,1.37]]){
 const c=nuevo();assert.equal(tiro([x,1.4,z],[-x,-.75,z]).golpe(34),true,'rueda '+i)
 assert.deepEqual(c.pinchadas.map(Boolean),[0,1,2,3].map(j=>j===i));assert.equal(c.salud,95)
 asentado=0;for(let k=0;k<120;k++)fx.actualizar(1/60,p)
 assert.equal([c.llantas.x,c.llantas.y,c.llantas.z,c.llantas.w][i],1);assert.ok(asentado>60,'el carro no baja')
 // Ya sin aire, otro tiro no la vuelve a pinchar; el taller la arregla.
 assert.equal(tiro([x,1.4,z],[-x,-.75,z]).golpe(34),false)
 fx.reparar(c);assert.equal(c.pinchadas,null);assert.equal(c.llantas.length(),0)
}
// Desde atrás, bajo el parachoques.
{const c=nuevo();assert.equal(tiro([.78,.5,9],[.78,-.1,-1]).golpe(20),true);assert.ok(c.pinchadas[3])}
// La puerta, el capó y los puños no pinchan.
for(const [de,a,r] of [[[6,1.3,0],[-6,.3,0],.07],[[0,1.5,-7],[0,.4,3],.07],[[6,.33,1.37],[-6,.33,1.37],.4]]){const c=nuevo();assert.ok(!tiro(de,a,r).golpe(20));assert.ok(!c.pinchadas)}
{const c=nuevo();c.ride=true;tiro([6,.4,1.37],[-6,.3,1.37]).golpe(20);assert.ok(!c.pinchadas)}
// Postura y manejo: lo que hacen cars.js y control.js con las llantas.
const [autos,control,transito]=await Promise.all(['cars','control','transito'].map(n=>readFile(new URL('../dist/'+n+'.js',import.meta.url),'utf8')))
const dinamica=new Function('clip','abs','sin','max','hypot','min','POR_BUS','rendimiento',control.match(/function dinamica[\s\S]*?\n}\n/)[0]+'return dinamica')((x,a,b)=>Math.min(b,Math.max(a,x)),Math.abs,Math.sin,Math.max,Math.hypot,Math.min,{},()=>[20,6,7])
const correr=(l,seg=20)=>{const c={obj:{rotation:{x:0},scale:{z:1}},dimensiones:{z:-1.39,w:1.37},...(l?{pinchadas:l,llantas:new T.Vector4(...l)}:{})},q={v:0,steer:0,balance:0,empuje:0,arrastre:0};let a=0;for(let i=0;i<seg*60;i++)a+=dinamica(q,c,1/60,1,0,false);return {v:q.v,a}}
const sano=correr(),der=correr([0,1,0,0]),izq=correr([1,0,0,0]),todas=correr([1,1,1,1])
assert.ok(Math.abs(sano.a)<1e-9);assert.ok(der.a>.1&&izq.a<-.1,'debe halar hacia la pinchada');assert.ok(der.v<sano.v*.88&&todas.v<sano.v*.45&&todas.v>2,JSON.stringify([sano.v,der.v,todas.v]))
assert.match(autos,/desinflado=\{value:q\.llantas/);assert.match(transito,/q\.pinchadas\)maximo\*=\.45/)
console.log('Llantas: velocidad',sano.v.toFixed(1),'→ una',der.v.toFixed(1),'→ cuatro',todas.v.toFixed(1),'m/s')
