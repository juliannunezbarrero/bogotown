// Choques del carro del jugador contra lo fijo: las matas ceden; los troncos,
// los postes y los muros devuelven el carro sin atravesarlos.
import assert from 'node:assert/strict'
import {copyFile,mkdtemp,readdir,rm,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
const base=new URL('../dist/',import.meta.url),tmp=await mkdtemp(join(tmpdir(),'choques-carro-'))
const importar=n=>import(pathToFileURL(join(tmp,n+'.js')))
const render=`
import * as T from './three.module.min.js'
export {T}
export const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,-1,1),renderer={shadowMap:{}},mobile=true
export class Batch{}
export const mats={},PI=Math.PI,clamp=T.MathUtils.clamp,hour=0
export const V=(...p)=>new T.Vector3(...p),col=c=>new T.Color(c),tone=(c,v)=>col(c).multiplyScalar(v)
export const rnd=Math.random,rand=(a,b)=>a+(b-a)*rnd(),pick=a=>a[0]
export const addMat=()=>{},semillaArbolado=()=>{}
`
try{
 const modulos=(await readdir(base)).filter(n=>n.endsWith('.js')&&n!=='render.js')
 await Promise.all(modulos.map(n=>copyFile(new URL(n,base),join(tmp,n))))
 await writeFile(join(tmp,'package.json'),'{"type":"module"}');await writeFile(join(tmp,'render.js'),render)
 const [gfx,control,espacio,{cars,traffic,ubicarAuto},pasos,{obstacles},postes]=await Promise.all(['render','control','espacio','cars','pisos','barrio','postes'].map(importar))
 const {actor:p}=control,piso=pasos.infraestructura(gfx.T,gfx.scene,p,true)
 const X=512,Z=909
 function correr({arboles=[],pared,v=14,gas=1,segundos=2.5,hz=60,a=0,moto=false}){
  cars.length=traffic.length=0
  const muro=pared==null?[]:[[1,0,0,[[X-30,Z-pared],[X+30,Z-pared],[X+30,Z-pared-2],[X-30,Z-pared-2]]]]
  espacio.registrar('2_4',[[],muro,[],arboles.map(([x,d,...q])=>[X+x,Z-d,...q])])
  let c
  if(moto){
   c={ride:true,id:0,tipo:'moto',tomado:true,nivel:0,x:X,z:Z,a,obj:new gfx.T.Group()}
   Object.assign(c.obj.userData,{wheels:[{rotation:{x:0},userData:{radio:.3}}],rider:{visible:true}})
   Object.assign(p,{seat:c,x:X,z:Z,a,steer:0,aim:0,pitch:0,v:0})
  }else{
   c={obj:new gfx.T.Group(),id:0};ubicarAuto(c,X,Z,a);c.nivel=0;cars.push(c)
   Object.assign(p,{x:X+2,z:Z,a:0,pitch:0,v:0,steer:0,seat:null})
   piso.instalar();assert.equal(control.enter(piso),'')
   p.a=c.a=a
  }
  p.v=v;p.impacto=p.roce=0
  const r={topes:0,golpes:0,retroceso:0,vMin:Infinity,salto:0,giro:0,zMin:p.z}
  const n=Math.ceil(1/hz/.016),dt=1/hz/n
  const y0=c.obj.position.y
  for(let i=0;i<segundos*hz*n;i++){
   const antes=p.v
   if(control.step(dt,gas,0,false,false,piso)){r.topes++;r.devuelto??=-p.v;r.antes??=antes}
   if(p.impacto>2.3)r.golpes++
   p.impacto=0
   r.vMin=Math.min(r.vMin,p.v);r.zMin=Math.min(r.zMin,p.z)
   r.retroceso=Math.max(r.retroceso,p.z-r.zMin)
   r.salto=Math.max(r.salto,c.obj.position.y-y0)
   r.giro=Math.abs(p.a-a)>Math.abs(r.giro)?p.a-a:r.giro
   assert.ok(Number.isFinite(p.x+p.z+p.v+p.a))
  }
  return {...r,avance:Z-p.z,v:p.v}
 }
 const cm=q=>Math.round(q*100)/100,ver=(n,r)=>console.log(n.padEnd(26),Object.fromEntries(Object.entries(r).map(([k,q])=>[k,cm(q)])))
 for(const hz of [30,60,120]){
  const libre=correr({hz}),mata=correr({hz,arboles:[[0,8,2,8]]})
  if(hz===60)ver('mata 2 m',mata)
  assert.equal(mata.topes,0,'Una mata no detiene el carro')
  assert.ok(mata.vMin>9&&mata.avance>libre.avance*.75,'Pasa sin perder la marcha')
  assert.ok(mata.salto>.02&&mata.salto<.25,'La suspensión salta: '+mata.salto)
  const lenta=correr({hz,v:.6,gas:1,segundos:6,arboles:[[0,4,2.9,8]]})
  assert.ok(!lenta.topes&&lenta.avance>8,'Despacio tampoco queda atascado')
  const arbol=correr({hz,arboles:[[0,8,13,0]],gas:0})
  if(hz===60)ver('árbol de frente',arbol)
  assert.ok(arbol.devuelto>2.5&&arbol.devuelto<4.3,'El tronco devuelve el carro')
  assert.ok(arbol.retroceso>.4&&arbol.retroceso<2.5,'Rebote visible y corto: '+arbol.retroceso)
  assert.ok(arbol.zMin>Z-8+2,'No atraviesa el tronco')
  const fondo=correr({hz,arboles:[[0,8,13,0]],gas:1,segundos:4})
  if(hz===60)ver('árbol con acelerador',fondo)
  assert.ok(fondo.retroceso>.3&&fondo.zMin>Z-8+2)
  assert.ok(fondo.golpes<=4,'Acelerar contra el tronco no es una ametralladora de golpes: '+fondo.golpes)
  const muro=correr({hz,pared:8,gas:0})
  if(hz===60)ver('muro de frente',muro)
  assert.ok(muro.devuelto>1&&muro.devuelto<arbol.devuelto&&muro.zMin>Z-8+2)
 }
 const der=correr({arboles:[[.7,8,13,0]],gas:0}),izq=correr({arboles:[[-.7,8,13,0]],gas:0})
 ver('tronco a la derecha',der)
 assert.ok(der.giro<-.05&&izq.giro>.05,'La punta gira hacia el lado contrario al tronco')
 const refilon=correr({pared:4,a:Math.PI/2-.12,gas:0,segundos:3})
 ver('muro de refilón',refilon)
 assert.ok(refilon.topes>0&&refilon.retroceso<.05,'Rozar un muro no devuelve el carro')
 assert.ok(correr({arboles:[[0,3.2,13,0]],v:1,gas:0}).retroceso<.05,'Un toque suave no rebota')
 const reversa=correr({arboles:[[0,-8,13,0]],v:-6,gas:0})
 assert.ok(reversa.topes&&reversa.devuelto<0,'En reversa rebota hacia adelante')
 const alto=correr({arboles:[[0,8,5,8]]});assert.ok(alto.topes>0,'Un arbusto de 5 m sí detiene')
 const moto=correr({moto:true,arboles:[[0,8,2,8]]});ver('moto sobre mata',moto)
 assert.ok(!moto.topes&&moto.vMin>7)
 const caeMoto=correr({moto:true,arboles:[[0,8,13,0]],gas:0});assert.ok(caeMoto.topes&&caeMoto.retroceso>.1)
 // Señales, semáforos y bolardos: los anotados con el barrio y los que trae cada sector.
 const senal=(radio,{moto=false,sector=false,v=12,d=8,gas=0}={})=>{
  // El tramo se agrega después de los fijos, cerca del origen de la ciudad.
  const x=-90,z=-300;espacio.registrar('0_-1',[[],[],[],[]]);espacio.registrar('0_0',[[],[],[],[]])
  for(const i of [-1,1])for(const j of [-2,-1,0])espacio.registrar(i+'_'+j,[[],[],[],[]])
  cars.length=0
  const o=[x,z-d,radio,false],g={userData:{}}
  if(sector){postes.anotarPoste({g},x,z-d,radio);postes.montarPostes(g)}else obstacles.push(o)
  const c={obj:new gfx.T.Group(),id:0,nivel:0};if(moto)Object.assign(c,{ride:true,tipo:'moto'})
  ubicarAuto(c,x,z,0)
  if(moto)Object.assign(c.obj.userData,{wheels:[{rotation:{x:0},userData:{radio:.3}}],rider:{visible:true}});else cars.push(c)
  Object.assign(p,{seat:c,x,z,a:0,v,steer:0,impacto:0,vehiculoPrevio:null})
  let topes=0,golpe=0,zMin=z,retroceso=0
  for(let i=0;i<150;i++){if(control.step(.01,gas,0,false,false,piso))topes++;golpe=Math.max(golpe,p.impacto);p.impacto=0;zMin=Math.min(zMin,p.z);retroceso=Math.max(retroceso,p.z-zMin)}
  if(sector){postes.desmontarPostes(g);assert.equal(postes.posteEn(x,z-d,1),null)}else obstacles.splice(obstacles.indexOf(o),1)
  return {topes,golpe,retroceso,avance:z-p.z}
 }
 for(const sector of [false,true])for(const [n,radio] of [['señal',.03],['semáforo',.06],['bolardo',.12],['poste de red',.16]]){
  const r=senal(radio,{sector});ver(n+(sector?' de sector':''),r)
  assert.ok(r.topes&&r.golpe>2.3&&r.avance<8,n+' detiene el carro sin dejarse atravesar')
  assert.ok(r.retroceso>.4&&r.retroceso<2.5,n+' lo devuelve: '+r.retroceso)
  const moto=senal(radio,{sector,moto:true});assert.ok(moto.topes&&moto.retroceso>.1&&moto.avance<8)
 }
 // Un poste que aparece debajo del carro, al cargar el sector, no lo atrapa.
 const preso=senal(.06,{sector:true,v:1,d:1,gas:1});assert.ok(!preso.topes&&preso.avance>2,'Puede salir')
 console.log('Matas, postes, troncos y muros verificados.')
}finally{await rm(tmp,{recursive:true,force:true})}
