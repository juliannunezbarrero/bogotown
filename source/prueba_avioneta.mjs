// node source/prueba_avioneta.mjs
// Física de la avioneta sin navegador, sobre terreno plano a la cota de Guaymaral.
import assert from 'node:assert/strict'
import {avanzar,nuevoEstado,densidad,FICHA} from '../dist/avioneta.js'
const dt=1/60,plano=()=>5,sin0=()=>0,G=180/Math.PI
const quieto={gas:0,timon:0,cabeceo:0,alabeo:0,freno:false}
const volar=(e,m,s,fn)=>{for(let t=0;t<s;t+=dt){avanzar(e,{...quieto,...(typeof m==='function'?m(e,t):m)},dt,plano,sin0);if(fn?.(e,t)===false)break}return e}
// Mantener una actitud o una velocidad con toques de mando, como un piloto.
const actitud=(e,c)=>Math.max(-1,Math.min(1,(c-e.cabeceo)*9))
const banda=(n,v,a,b)=>{console.log(n.padEnd(34),v.toFixed(2));assert.ok(v>=a&&v<=b,`${n}: ${v} fuera de ${a}–${b}`)}

let e=nuevoEstado(0,0,Math.PI/2,5)
volar(e,{},3);assert.equal(e.u,0,'Quieta con el motor cortado')
volar(e,{gas:1,freno:true},2.2);assert.ok(e.gas===1)
// Despegue
let v31=0
volar(e,()=>({cabeceo:e.u>31?1:0}),60,()=>{if(!v31&&e.u>=31)v31=e.x;return e.tierra})
assert.ok(!e.tierra,'Despega')
banda('Carrera hasta 31 m/s (m)',v31,340,470)
banda('Carrera hasta el aire (m)',e.x,380,650)
banda('Velocidad al despegar (m/s)',e.u,30,37)
// Ascenso sostenido a unos 40 m/s
let y0,t0
volar(e,()=>({cabeceo:actitud(e,e.y<20?.2:Math.max(.15,Math.min(.24,.18+(Math.hypot(e.u,e.w)-42)*.012)))}),70,(q,t)=>{assert.ok(!q.toque,'No vuelve a tocar');if(t>30&&y0===undefined){y0=q.y;t0=t}if(t>60)return false})
banda('Ascenso (m/s)',(e.y-y0)/30,3.4,4.3)
// Velocidad máxima nivelada
volar(e,()=>({cabeceo:actitud(e,-e.w*.03+.0)}),150)
banda('Máxima nivelada (m/s)',e.u,62,69)
// Viraje: 30° a esa velocidad y nivelado al soltar por debajo de 6°
volar(e,()=>({alabeo:e.alabeo<.52?1:0}),2)
const a0=e.a;volar(e,()=>({cabeceo:actitud(e,e.cabeceo-e.w*.05)}),5)
const tasa=Math.atan2(Math.sin(e.a-a0),Math.cos(e.a-a0))*G/5
banda('Viraje a 30° (°/s, a la derecha)',tasa,3.5,7)
volar(e,()=>({alabeo:e.alabeo>.05?-1:0}),3);volar(e,{},4)
banda('Alabeo residual (°)',Math.abs(e.alabeo*G),0,.3)
// Pérdida: sin motor y tirando de la nariz para no perder altura
let minima=null
volar(e,()=>({gas:-1,cabeceo:actitud(e,e.cabeceo-e.w*.2)}),120,q=>{if(q.perdida){minima=Math.hypot(q.u,q.w);return false}})
assert.ok(minima,'Entra en pérdida')
banda('Pérdida (m/s)',minima,26,30.5)
const alta=e.y;volar(e,{},6);assert.ok(!e.perdida,'Sale de la pérdida al soltar');console.log('Altura perdida al salir (m)'.padEnd(34),(alta-e.y).toFixed(1))
// Aproximación y toque suave
e=Object.assign(nuevoEstado(0,0,0,60),{tierra:false,u:38,w:-2,cabeceo:0,gas:.35})
let toque
volar(e,()=>{const alto=e.y-5,w=alto>9?-2.4:-.35-alto*.23;return {gas:e.u<36&&alto>6?1:-1,cabeceo:actitud(e,e.cabeceo+(w-e.w)*.12)}},120,q=>{if(q.toque){toque=q.toque;return false}})
banda('Toque con recogida (m/s)',toque.golpe,0,2);assert.equal(toque.tipo,'bien')
const x0=e.z;volar(e,{gas:-1,freno:true},40);assert.equal(e.u,0);banda('Frenada (m)',Math.abs(e.z-x0),90,300)
const caer=(w,alabeo=0)=>{let r;const s=Object.assign(nuevoEstado(0,0,0,5.01),{tierra:false,u:35,w,cabeceo:.06,alabeo});volar(s,{},.2,k=>{if(k.toque){r=k.toque;return false}});return r.tipo}
assert.deepEqual([caer(-1),caer(-3),caer(-5),caer(-1,.3)],['bien','rebote','siniestro','siniestro'])
// La pérdida de cálculo coincide con la ficha
console.log('Pérdida teórica (m/s)'.padEnd(34),Math.sqrt(2*FICHA.masa*9.81/(densidad(5)*FICHA.S*FICHA.CLmax)).toFixed(2))
// Con cuadros de 11 a 90 ms, step reparte en pasos de 16 ms como mucho: mismo resultado
const rapido=nuevoEstado(0,0,0,5);rapido.gas=1;const lento={...rapido}
for(let t=0;t<15;t+=1/120)avanzar(rapido,quieto,1/120,plano,sin0)
for(let t=0;t<15;t+=.016)avanzar(lento,quieto,.016,plano,sin0)
assert.ok(Math.abs(rapido.u-lento.u)<.15,'Independiente del paso')
console.log('Correcto')
