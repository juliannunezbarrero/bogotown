// Un roce de lado desvía el vehículo; el golpe de frente lo detiene.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {test} from 'node:test'

const leer=async n=>(await readFile(new URL('../dist/'+n,import.meta.url),'utf8'))
 .replace(/^import .*$/gm,'').replace(/^export /gm,'').replace(/^ ?\{blocked\}$/m,'')
const choques=await leer('choques.js'),control=await leer('control.js')
const {hypot,abs,sin,cos,PI}=Math,dt=1/60
const abierta='const cierre={},chocaCuerpo=()=>false;'

function calle(solido,ride=false,{cars=[],invade}={}){
 const obj=()=>({visible:true,scale:{x:1,z:1},rotation:{x:0,z:0}})
 const c={x:0,z:0,a:0,ride,tipo:'moto',obj:obj()},rides=ride?[c]:[]
 for(const q of cars)q.obj=obj()
 if(!ride)cars.unshift(c)
 const ubicarAuto=(q,x,z,a)=>{q.x=x;q.z=z;q.a=a;q.obj.rotation.x=q.obj.rotation.z=0}
 const bloqueo=(x,z,r)=>solido(x,z,r)
 const golpes=new Function('cars','traffic','ubicarAuto','bloqueo','chocaPilar',abierta+choques+';return {conducir,inercia,detenerGolpe}')(cars,[],ubicarAuto,bloqueo,()=>false)
 // Los huecos de la calle no entran aquí: sin nada enlazado la calzada es lisa (suspension.js).
 const deps={blocked:bloqueo,calleCercana:()=>[0,''],ubicarAuto,cars,traffic:[],rides,poseRide:()=>{},sentirHuecos:()=>0,soltarHuecos:()=>{},...golpes}
 const {actor:p,step}=new Function(...Object.keys(deps),abierta+control+';return {actor,step}')(...Object.values(deps))
 Object.assign(p,{x:0,z:0,a:0,v:0,steer:0,seat:c,impacto:0,movilidad:invade&&{invade}})
 const piso={offset:0,permiteAuto:()=>true}
 const andar=(n,f=1,s=0)=>{for(let i=0;i<n;i++){step(dt,f,s,false,false,piso);assert.ok(Number.isFinite(p.x+p.z+p.a+p.v))}}
 const poner=(x,z,a,v)=>{Object.assign(p,{x,z,a,v,steer:0,impacto:0});ubicarAuto(c,x,z,a)}
 return {p,c,andar,poner}
}
// Muro a la derecha, desde x=2. Quien va hacia -Z lo tiene al costado.
const muro=(x,z,r)=>x+r>2?1:0

for(const ride of [false,true])test((ride?'moto':'carro')+': rozar un muro no lo detiene ni lo atraviesa',()=>{
 for(const grados of [5,15,30,45]){
  const {p,andar,poner}=calle(muro,ride)
  poner(-.5,0,grados*PI/180,12)
  let minima=Infinity,x=-Infinity
  for(let i=0;i<120;i++){andar(1);minima=Math.min(minima,p.v);x=Math.max(x,p.x)}
  assert.ok(minima>12*cos(grados*PI/180)**2*.75,grados+'°: bajó a '+minima)
  assert.ok(p.z<-12,grados+'°: sigue avanzando')
  assert.ok(abs(p.a)<.06,grados+'°: queda paralelo, '+p.a)
  assert.ok(x<2,'no entra al muro')
  assert.ok(p.impacto<=12.6*sin(grados*PI/180)+.6,'el golpe es sólo la parte que va contra el muro')
 }
})
test('de frente se detiene con todo el impacto',()=>{
 const {p,andar,poner}=calle(muro)
 poner(-3,0,PI/2,12);andar(40,0)
 assert.equal(p.v,0);assert.ok(p.impacto>10)
})
test('en reversa también se desliza',()=>{
 const {p,andar,poner}=calle(muro)
 poner(0,0,-.35,-5);andar(90,-1)
 assert.ok(p.v<-2);assert.ok(p.z>4);assert.ok(p.x<1.1)
})
test('un árbol o un poste rozado se deja atrás',()=>{
 const {p,andar,poner}=calle((x,z,r)=>hypot(x-.85,z+8)<r+.2?1:0)
 poner(0,0,0,12);andar(90)
 assert.ok(p.z<-12);assert.ok(p.v>5)
})
test('una esquina cerrada detiene y no deja pasar',()=>{
 const {p,andar,poner}=calle((x,z,r)=>x+r>2||z-r<-10?1:0)
 poner(-1,0,.5,12);andar(300)
 assert.ok(p.x<2&&p.z>-10)
})
test('el borde sin cargar sigue deteniendo',()=>{
 const {p,andar,poner}=calle((x,z,r)=>x+r>2?2:0)
 poner(-1,0,.3,12);andar(60)
 assert.ok(p.v<1);assert.ok(p.x<2)
})
test('la moto se desvía al rozar un carro quieto, sin moverlo',()=>{
 const auto={x:1.15,z:-8,a:0}
 const {p,andar,poner}=calle(()=>0,true,{cars:[auto]})
 poner(0,0,.03,10);andar(120)
 assert.ok(p.z<-13);assert.ok(p.v>5)
 assert.deepEqual([auto.x,auto.z],[1.15,-8])
})
test('acelerar contra un muro no repite la búsqueda en cada paso',()=>{
 let consultas=0
 const {p,andar,poner}=calle((x,z,r)=>{consultas++;return muro(x,z,r)})
 poner(-3,0,PI/2,12);andar(60)
 consultas=0;andar(120);assert.ok(consultas<1000,'consultas en dos segundos: '+consultas)
 // Con la trompa a 62°, girando el timón se despega y sigue. Más de frente toca dar reversa.
 for(const s of [-1,1]){poner(-1.5,0,62*PI/180,12);andar(18);andar(120,1,s);assert.ok(p.v>4,'quedó pegado: '+p.v)}
 // Al girar y volver a acelerar sí se desliza.
 poner(0,0,.3,6);andar(60);assert.ok(p.z<-3&&p.v>3,p.z+' '+p.v)
})
test('el roce no gasta el cuadro',()=>{
 let consultas=0
 const {andar,poner}=calle((x,z,r)=>{consultas++;return muro(x,z,r)})
 poner(-1,0,.4,12)
 let peor=0
 for(let i=0;i<120;i++){consultas=0;andar(1);peor=Math.max(peor,consultas)}
 assert.ok(peor<260,'consultas por paso: '+peor)
})
test('el golpe dice dónde fue y contra qué',()=>{
 {
  const {p,andar,poner}=calle(muro)
  poner(-1,0,.5,12);p.puntoGolpe=null
  while(!p.puntoGolpe)andar(1)
  assert.ok(abs(p.puntoGolpe.x-2)<.2,'en el muro: '+p.puntoGolpe.x)
  assert.ok(p.puntoGolpe.nx<-.95);assert.equal(p.puntoGolpe.auto,false)
 }
 const auto={x:.3,z:-8,a:0}
 const {p,andar,poner}=calle(()=>0,false,{cars:[auto]})
 poner(0,0,0,10);p.puntoGolpe=null
 while(!p.puntoGolpe)andar(1)
 assert.equal(p.puntoGolpe.auto,true)
 assert.ok(abs(p.puntoGolpe.z-(p.z-2.27))<.3,'en la trompa');assert.ok(p.puntoGolpe.nz>.95)
})
test('los restos se apagan solos y no crean objetos por cuadro',async()=>{
 const T=await import('../dist/three.module.min.js'),{crearRestos}=await import('../dist/restosChoque.js')
 const humo=(T,scene)=>{
  const m=new T.Mesh();scene.add(m);let t=0
  return {emitir(){t=2.2;m.visible=true},animar(dt){m.visible=(t-=dt)>0}}
 }
 const scene=new T.Scene(),r=crearRestos(T,scene,humo)
 const p={x:0,z:0}
 r.mover(dt,p);assert.equal(r.nube.visible,false)
 r.soltar({x:4,z:5,nx:1,nz:0,auto:true},1,9)
 assert.equal(r.nube.visible,true)
 const alto=()=>Math.max(...r.nube.geometry.attributes.position.array.filter((_,i)=>i%3===1))
 for(let i=0;i<15;i++)r.mover(dt,p)
 assert.ok(alto()>1.35,'asoman sobre el capó: '+alto())
 for(let i=0;i<165;i++)r.mover(dt,p)
 assert.ok(scene.children.every(m=>!m.visible));assert.equal(scene.children.length,2)
 r.soltar({x:4,z:5,nx:1,nz:0,auto:false},1,5);assert.equal(scene.children.length,2)
})
