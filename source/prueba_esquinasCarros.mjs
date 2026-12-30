// node source/prueba_esquinasCarros.mjs
// A pie se pasa junto a la esquina y al costado de un carro sin quedar trabado. Entre carros la medida no cambia.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const codigo=readFileSync(new URL('../dist/espacio.js',import.meta.url),'utf8')
const tomar=(desde,hasta)=>{const i=codigo.indexOf(desde),j=codigo.indexOf(hasta,i);assert.ok(i>=0&&j>i,desde);return codigo.slice(i,j).replace('export ','')}
const {sin,cos,abs,hypot,PI}=Math
const tocaAuto=new Function('abs','cos','sin',tomar('function alcanceAuto','// Una consulta de andén')+tomar('const PERSONA','export function bloqueo')+'\nreturn tocaAuto')(abs,cos,sin)
const enCuadro=(q,x,z,r)=>{
 const dx=x-q.x,dz=z-q.z,u=cos(q.a),v=sin(q.a),m=q.contorno
 return abs(dx*u+dz*v)<m.ancho+r&&abs(dx*v-dz*u+m.centro)<m.largo+r
}
const PIE=.29 // el radio con que camina el jugador en control.js

// Caso real: en la Avenida Carrera 9, entre una van y una camioneta atravesadas en un cruce.
const van={x:-2533.84,z:-10166.66,a:1.39,contorno:{ancho:1.00425,largo:2.575,centro:.032}}
const camioneta={x:-2530.09,z:-10161.95,a:-.32,contorno:{ancho:.9845,largo:2.6625,centro:.109}}
const carros=[van,camioneta],choca=(x,z)=>carros.some(q=>tocaAuto(q,x,z,PIE))
for(const a of [.4,.6,.78,.9,1.1]){
 // Los mismos dos pasos por eje de control.js, a 1,7 m/s y 60 cuadros.
 let x=-2532.15,z=-10164.106
 const u=sin(a)*1.7/60,v=-cos(a)*1.7/60,x0=x,z0=z
 for(let i=0;i<240;i++){
  const hx=choca(x+u,z);if(!hx)x+=u
  if(!choca(x,z+v))z+=v
  assert.ok(!choca(x,z),'nunca queda metido en un carro')
 }
 assert.ok(hypot(x-x0,z-z0)>4,'con rumbo '+a+' sale del hueco: '+hypot(x-x0,z-z0).toFixed(2)+' m')
}

// Contra el costado de un carro girado se sigue a lo largo, sin meterse. Corre el paso real de control.js.
const control=readFileSync(new URL('../dist/control.js',import.meta.url),'utf8')
const i=control.indexOf('function rodear'),j=control.indexOf('export function step',i);assert.ok(i>0&&j>i)
const actor={x:0,z:0,nivel:0}
let estorbo
const toca=(x,z,r)=>tocaAuto(estorbo,x,z,r)
const rodear=new Function('actor','hypot','cos','sin','tocaVehiculo','tocaAlto',control.slice(i,j)+'\nreturn rodear')(actor,hypot,cos,sin,toca,()=>false)
function caminar(a,velocidad,cuadros){
 const dx=sin(a)*velocidad/60,dz=-cos(a)*velocidad/60
 for(let n=0;n<cuadros;n++){
  const hx=toca(actor.x+dx,actor.z,PIE),hz=toca(hx?actor.x:actor.x+dx,actor.z+dz,PIE)
  const walk=hypot(hx?0:dx,hz?0:dz),x=actor.x,z=actor.z,q=hx||hz?rodear(dx,dz,walk,toca):null
  if(q)Object.assign(actor,q)
  else{if(!hx)actor.x+=dx;if(!hz)actor.z+=dz}
  assert.ok(!toca(actor.x,actor.z,PIE),'nunca queda metido en un carro')
  assert.ok(hypot(actor.x-x,actor.z-z)<=velocidad/60+1e-9,'no camina más rápido')
 }
}
for(let grados=0;grados<180;grados+=7.5)for(const lado of [1,-1])for(const desvio of [0,30,45,60,75])for(const velocidad of [1.7,5.25]){
 const a=grados*PI/180,u=cos(a),v=sin(a),b=desvio*PI/180
 estorbo={x:0,z:0,a,contorno:{ancho:1,largo:9,centro:0}}
 Object.assign(actor,{x:u*1.35,z:v*1.35})
 caminar(a-PI/2+lado*b,velocidad,60)
 const largo=lado*(-actor.x*v+actor.z*u)*-1,ideal=velocidad*sin(b)
 if(!desvio)assert.ok(abs(largo)<.15,'de frente al costado se detiene: '+largo.toFixed(2))
 else assert.ok(largo>ideal*.6,`carro a ${grados}°, desvío ${lado*desvio}°, a ${velocidad} m/s: ${largo.toFixed(2)} de ${ideal.toFixed(2)} m`)
}

// Alrededor de un carro, en cualquier rumbo: de frente y de costado mide lo de siempre; sólo cambian las esquinas.
let esquinas=0
for(const a of [0,.7,PI/2,-2.3]){
 const q={x:40,z:-70,a,contorno:camioneta.contorno},u=cos(a),v=sin(a),{ancho,largo,centro}=q.contorno
 for(let l=-1.6;l<=1.6;l+=.043)for(let f=-3.4;f<=3.4;f+=.047){
  const x=q.x+l*u+f*v,z=q.z+l*v-f*u,lado=abs(l)-ancho,punta=abs(f+centro)-largo
  for(const r of [0,.12,PIE,.33,.42]){
   const hoy=tocaAuto(q,x,z,r),antes=enCuadro(q,x,z,r)
   if(hoy===antes)continue
   assert.ok(antes&&lado>0&&punta>0&&hypot(lado,punta)>=r-1e-9,'sólo suelta donde no hay contacto')
   esquinas++
  }
  // Los radios con que se tantean los carros.
  for(const r of [.85,.91,.98,1.26])assert.equal(tocaAuto(q,x,z,r),enCuadro(q,x,z,r),'entre carros mide igual')
 }
}
assert.ok(esquinas>0)
console.log('esquinas de los carros: a pie se rodean, y entre carros miden lo mismo')
