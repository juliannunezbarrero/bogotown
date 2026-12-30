// Tren de la Carrera 9: cierra el paso antes de llegar, lo abre al salir, frena ante quien esté en la vía sin tocarlo,
// y los carros y la gente esperan por fuera de los rieles.
//   node source/prueba_trenNovena.mjs
import assert from 'node:assert/strict'
const T=await import('../dist/three.module.min.js'),N=await import('../dist/trenNovena.js'),{pasosTren,esperaTren,entraAlTren}=await import('../dist/calzadaCerrada.js'),{crearMovilidad}=await import('../dist/movilidad.js'),V=await import('../dist/carrileraNovena.js')
const [cruce,otro]=N.pasos,dt=1/30
for(const c of N.pasos){assert.ok(V.aVia([c.x,c.z])<.01);assert.ok(Math.abs(Math.hypot(c.u,c.v)-1)<1e-6)}
const [s0]=N.proyectar(cruce.x,cruce.z);assert.ok(Math.abs(s0-cruce.s)<.1&&s0>300&&N.LARGO-s0>300,'el tren nace lejos del cruce')
// Una pasada completa en cada sentido, con el jugador en el andén de la 192.
const jugador=[cruce.x+12,cruce.z-4]
for(const sentido of [1,-1]){
 const m=N.crearMarcha(0);m.salir(s0,sentido);let t=0,cierra=null,llega=null,abre=null
 assert.ok(Math.abs(m.trompa-s0)>280)
 while(m.activo&&t<300){
  m.avanzar(dt,...jugador);t+=dt
  const falta=(cruce.s-m.trompa)*sentido,encima=falta<3.5&&falta>-N.TREN-3.5
  if(cruce.cerrado)cierra??=t
  if(m.activo&&encima){llega??=t;assert.ok(cruce.cerrado,'tren en el cruce con el paso abierto')}
  if(llega&&!cruce.cerrado)abre??=t
 }
 assert.ok(!m.activo&&t<120,'el tren no terminó');assert.ok(llega-cierra>10,'avisa con '+(llega-cierra).toFixed(1)+' s')
 assert.ok(abre-cierra<30,'cierra demasiado: '+(abre-cierra).toFixed(1));assert.ok(!cruce.cerrado&&!otro.cerrado)
}
// Alguien parado en la vía: se detiene antes, abre el paso si la espera es larga, y sigue cuando se quita.
{
 const m=N.crearMarcha(0);m.salir(s0,1);let quieto=0,abrio=false
 for(let t=0;t<120;t+=dt){if(m.parado>5&&!cruce.cerrado)abrio=true;m.avanzar(dt,...jugador,[[cruce.x,cruce.z,.45]]);assert.ok(cruce.s-m.trompa>1.2,'lo tocó')}
 assert.ok(m.v===0||m.v<.05);assert.ok(cruce.s-m.trompa<13&&cruce.s-m.trompa>cruce.semi);quieto=m.trompa
 assert.ok(abrio,'el paso queda cerrado para siempre')
 for(let t=0;t<5;t+=dt)m.avanzar(dt,...jugador);assert.ok(m.trompa>quieto+4&&cruce.cerrado)
 // Aparece de golpe a cuatro metros.
 const X=N.enVia(m.trompa+4);for(let t=0;t<3;t+=dt)m.avanzar(dt,...jugador,[[...X,.45]]);assert.ok(N.proyectar(...X)[0]-m.trompa>1.2,'atropella')
 // Quien está al lado de la vía no lo frena.
 const Y=N.enVia(m.trompa+60),d=[-cruce.v*3,cruce.u*3],antes=m.trompa;for(let t=0;t<8;t+=dt)m.avanzar(dt,...jugador,[[Y[0]+d[0],Y[1]+d[1],.45]]);assert.ok(m.trompa>antes+25)
}
// Los carros esperan antes del brazo, de los dos lados; quien va por la Carrera 9 sigue.
pasosTren.length=0;pasosTren.push(...N.pasos);for(const c of N.pasos)c.cerrado=false
const E=[.983,-.184],mov=crearMovilidad([],[]),carro=(k,g)=>({x:cruce.x-E[0]*k*g,z:cruce.z-E[1]*k*g,a:Math.atan2(E[0]*g,-E[1]*g),marcha:4,nivel:0})
for(const g of [1,-1]){
 const q=carro(16,g);cruce.cerrado=false;assert.equal(mov.regular(q),Infinity)
 cruce.cerrado=true;const v=mov.regular(q);assert.ok(v<Infinity&&q.hastaRojo<12&&q.hastaRojo>5,'espera '+q.hastaRojo)
 const p=16-q.hastaRojo-2.24;assert.ok(p>2.95&&p<5,'la trompa queda a '+p.toFixed(1)+' m de la vía')
 assert.equal(mov.regular(carro(2,g)),Infinity,'el que ya entró sale');assert.equal(mov.regular({...q,nivel:3}),Infinity)
}
// Con el paso abierto, nadie hace fila sobre los rieles.
{
 cruce.cerrado=false;const fila={...carro(-7,1),marcha:0,obj:{visible:true}},m=crearMovilidad([fila],[]),q=carro(14,1)
 assert.ok(m.regular(q)<Infinity&&q.hastaRojo<9,'entra sin tener salida')
 fila.marcha=6;assert.equal(m.regular(carro(14,1)),Infinity);Object.assign(fila,carro(-16,1),{marcha:0});assert.equal(m.regular(carro(14,1)),Infinity)
 cruce.cerrado=true
}
assert.equal(esperaTren(cruce.x-12*cruce.v,cruce.z+12*cruce.u,cruce.u,cruce.v,2.24),Infinity,'frena a la Carrera 9')
// La gente de a pie: no entra, y la que está adentro sale.
const n=k=>[cruce.x-cruce.v*k,cruce.z+cruce.u*k]
assert.ok(entraAlTren(...n(3.4),...n(2.9)));assert.ok(!entraAlTren(...n(1),...n(.5)));assert.ok(!entraAlTren(...n(2.9),...n(3.4)))
cruce.cerrado=false;assert.ok(!entraAlTren(...n(3.4),...n(2.9)))
// En la escena: el brazo baja hacia su calzada, los coches van sobre la vía y chocan.
const scene=new T.Scene();let c=0
class Lote{constructor(g){this.g=g}face(m,p){assert.ok(p.flat().every(Number.isFinite));c+=p.length-2}rod(m,q,a,b,r,s,l=7){assert.ok([...a,...b].every(Number.isFinite));c+=2*l}finish(){return this.g}}
const peso={};for(const k of ['locomotora','vagon','brazo']){c=0;N[k](new Lote());peso[k]=c}
const total=peso.locomotora+3*peso.vagon+2*peso.brazo;assert.ok(total<5000,'peso '+total)
const tren=N.trenNovena({T,scene,altura:()=>0,Batch:Lote}),p={x:jugador[0],z:jugador[1],nivel:0,v:0}
const pies=scene.children.filter(o=>o.isGroup&&o.children[0]?.name==='Tren · talanquera');assert.equal(pies.length,2)
let vio=0,cuenta=0;for(let t=0;t<90;t+=dt){
 tren.actualizar(p,dt);scene.updateMatrixWorld(true)
 if(cruce.cerrado&&tren.marcha.trompa)for(const [i,q] of pies.entries()){
  if(q.children[0].rotation.z<1.5)continue
  const f=q.children[0].localToWorld(new T.Vector3(0,N.BRAZO,0)),otra=V.talanqueras[1-i].p,yo=V.talanqueras[i].p
  assert.ok(f.y>1.3&&f.y<2.2,'altura del brazo '+f.y);assert.ok(Math.hypot(f.x-otra[0],f.z-otra[1])<Math.hypot(yo[0]-otra[0],yo[1]-otra[1]),'el brazo baja hacia afuera');assert.ok(V.aVia([f.x,f.z])>1.7,'brazo sobre los rieles');vio++
 }
 for(const g of scene.children)if(g.name==='Tren · locomotora'&&g.visible){assert.ok(V.aVia([g.position.x,g.position.z])<.1);assert.ok(tren.bloqueo(g.position.x,g.position.z,.3));assert.ok(!tren.bloqueo(g.position.x-cruce.v*3,g.position.z+cruce.u*3,.3))
  const f=g.localToWorld(new T.Vector3(0,0,-6)),[s]=N.proyectar(f.x,f.z);assert.ok(Math.abs(s-tren.marcha.trompa)<.3,'la locomotora va al revés');cuenta++}
}
assert.ok(vio>100&&cuenta>100,'no pasó el tren')
tren.sonar((q)=>assert.ok(['campana','pito','ruedas'].includes(q)));pasosTren.length=0
console.log('Tren de la Novena: '+N.TREN.toFixed(0)+' m, '+N.LARGO.toFixed(0)+' m de vía, '+total+' triángulos')
