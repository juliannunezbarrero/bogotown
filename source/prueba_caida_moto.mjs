// Una moto del tráfico que se estrella: el piloto sale volando con la velocidad que llevaba, cae, se arrastra, se levanta, camina
// hasta la moto y se vuelve a subir. Si alcanza a ver el obstáculo frena y no le pasa nada.
import assert from 'node:assert/strict'
import * as T from '../dist/three.module.min.js'
import {circular,embestir,tocarPiloto,arrollar} from '../dist/rodantes.js'
import {crearMovilidad} from '../dist/movilidad.js'
const {abs,hypot,PI}=Math
const carro=(x,z,a,mas={})=>({x,z,a,marcha:0,obj:{visible:true},contorno:{ancho:.92,largo:2.27,centro:0},...mas})
const toca=(o,x,z,r)=>{const u=Math.cos(o.a),v=Math.sin(o.a),dx=x-o.x,dz=z-o.z;return abs(dx*u+dz*v)<o.contorno.ancho+r&&abs(dx*v-dz*u)<o.contorno.largo+r}
function mundo({tipo='moto',marcha=12,jugador=null,autos=[],aPie=null,muro=null,arbol=null}){
 const m=crearMovilidad(autos,[]),p={movilidad:m,x:60,z:0,a:0,v:0}
 if(jugador)Object.assign(p,{seat:jugador,x:jugador.x,z:jugador.z,a:jugador.a,v:jugador.v||0})
 if(aPie)Object.assign(p,aPie)
 const golpes=[],obj=new T.Group(),rider=new T.Group();obj.rotation.order='YXZ';obj.add(rider)
 obj.userData={rider,cadera:.84,montura:{sillin:[0,.78,.2]},articular(){},averiar(g){golpes.push(g)}}
 const q={activo:true,ride:true,tipo,turno:0,obj,x:0,z:0,a:0,d:0,marcha,fuera:true,lateral:0,lado:0,minimo:0,maximo:0,revisar:0,espera:0,salud:100}
 m.ligeros.push(q)
 const todos=()=>jugador?[jugador,...autos]:autos
 const bloqueo=(x,z,r,excepto,carros=true)=>+(carros&&todos().some(o=>o!==excepto&&toca(o,x,z,r))||muro!=null&&z-r<muro||!!arbol&&hypot(x-arbol[0],z-arbol[1])<r+.18)
 const pose=q=>{obj.position.set(q.x,0,q.z);obj.rotation.set(0,-q.a,0)}
 const ruta=(q,d)=>{q.X=0;q.Z=-d;q.A=0;return true}
 const cadera=new T.Vector3(),cabeza=new T.Vector3()
 return {m,p,q,golpes,bloqueo,paso(dt){
  m.avanzar(p,dt);circular(p,dt,true,null,ruta,bloqueo,pose);obj.updateMatrixWorld(true)
  cadera.set(0,.84,.2).applyMatrix4(rider.matrixWorld);cabeza.set(0,1.55,.2).applyMatrix4(rider.matrixWorld)
  return {cadera,cabeza}
 }}
}
// Con tiempo de verlo, frena: carro atravesado, carro adelante, bus y persona a pie.
for(const hz of [20,30,60,120])for(const tipo of ['moto','bike'])for(const caso of [
 {jugador:carro(0,-32,PI/2)},{jugador:carro(0,-34,0)},{autos:[carro(0,-34,0)]},{jugador:carro(0,-40,0,{bus:{},contorno:{ancho:1.25,largo:6,centro:0}})},{aPie:{x:.2,z:-30}}
]){
 const w=mundo({...caso,tipo,marcha:tipo==='bike'?5:14})
 for(let i=0;i<9*hz;i++){w.paso(1/hz);assert.equal(w.q.vuelco??null,null,'frenó a tiempo '+JSON.stringify({hz,tipo}))}
 assert.ok(w.q.marcha<.01&&w.q.z< -15,'queda detenido detrás '+w.q.z)
}
// Se le atraviesan de cerca.
const resumen=[]
for(const hz of [20,30,60,120])for(const [nombre,caso,volado] of [
 ['carro atravesado',{jugador:carro(0,-7,PI/2)},true],
 ['tráfico atravesado',{autos:[carro(.3,-6.5,PI/2)]},true],
 ['despacio',{marcha:7.5,jugador:carro(0,-3.4,PI/2)},false],
 ['bus',{jugador:carro(0,-7,PI/2,{bus:{},contorno:{ancho:1.25,largo:6,centro:0}})},false],
 ['muro detrás',{jugador:carro(0,-7,PI/2),muro:-9.5},false],
 ['árbol',{arbol:[.05,-9]},false],
 ['muro',{muro:-9},false],
 ['a pie',{aPie:{x:0,z:-4}},null],
 ['bicicleta',{tipo:'bike',marcha:5.2,jugador:carro(0,-2.6,PI/2)},false]
]){
 const w=mundo({marcha:13,...caso}),{q}=w
 let previa=null,alto=0,lejos=0,cayo=0,pie=false,hasta=0,t=0
 for(let i=0;i<40*hz;i++){
  t=i/hz
  const {cadera,cabeza}=w.paso(1/hz)
  if(q.vuelco){
   cayo||=t;const r=q.vuelco
   assert.ok([...cadera.toArray(),...cabeza.toArray()].every(Number.isFinite))
   assert.ok(cadera.y>.1&&cabeza.y>-.06,`${nombre} a ${hz}: bajo el piso ${cadera.y.toFixed(2)} ${cabeza.y.toFixed(2)} t=${r.t.toFixed(2)}`)
   // Nada de saltos: ni más rápido que como venía ni flotando de vuelta.
   if(previa){const v=cadera.distanceTo(previa)*hz;assert.ok(v<(r.t<r.yace?17:3.6),`${nombre} a ${hz}: salto de ${v.toFixed(1)} m/s en t=${r.t.toFixed(2)} (yace ${r.yace.toFixed(2)}, llega ${r.llega})`)}
   if(r.t<r.yace){alto=Math.max(alto,cadera.y);lejos=Math.max(lejos,-cadera.z)}
   if(r.t>r.quieto+.2&&r.t<r.yace-.1){assert.ok(cadera.y<.25,'tendido en el piso');hasta=r.t;assert.ok(!w.bloqueo(r.px,r.pz,.25,null),'no queda dentro de un carro')}
   if(r.llega!=null&&r.t>r.yace+1.3&&r.t<r.llega){pie=true;assert.ok(cadera.y>.8&&cabeza.y>1.4,'camina de pie')}
   previa=previa??cadera.clone();previa.copy(cadera)
  }else if(cayo)break
 }
 assert.ok(cayo&&hasta,nombre+' cae');assert.ok(!q.vuelco,nombre+' se vuelve a montar a '+hz)
 assert.ok(pie,nombre+' regresa a pie')
 assert.equal(q.obj.userData.rider.position.length(),0)
 if(volado===true)assert.ok(lejos>7&&alto>1.4,`${nombre}: pasa por encima ${lejos} ${alto}`)
 if(volado===false)assert.ok(lejos<(caso.arbol||caso.muro===-9?8.6:7.2),`${nombre}: no atraviesa ${lejos}`)
 assert.ok(w.m.estruendo?.fuerza>3,'suena')
 assert.equal(!!w.m.atropello,!!(caso.jugador||caso.aPie),nombre+': sólo le duele al jugador si fue contra él')
 assert.ok(w.golpes.length>=1&&w.golpes[0].fuerza>3&&w.golpes[0].frontal>.9,nombre+' daña la moto')
 assert.equal(w.m.estruendo.auto,!['árbol','muro'].includes(nombre),'chispas o cascotes')
 if(hz===60)resumen.push({nombre,alto:+alto.toFixed(2),lejos:+lejos.toFixed(1),segundos:+(t-cayo).toFixed(1)})
}
console.table(resumen)
// El jugador en moto contra la de otro: también cae. De lejos o suave, no.
for(const [v,cae] of [[12,true],[2,false],[0,false]]){
 const w=mundo({marcha:0,jugador:carro(0,2.1,0,{ride:true,contorno:null,v})});w.p.v=v
 assert.equal(embestir(w.m,w.p,0,2,()=>0)>0,cae);assert.equal(!!w.q.vuelco,cae)
}
// Un carro la lanza contra un árbol: dos golpes, el del carro y el del tronco.
{
 const w=mundo({marcha:0,arbol:[2.1,0]}),{q}=w
 q.vuelco={auto:{},t:0,caida:true,dx:1,dz:0,dist:4,recorrido:0,x:0,z:0,lado:1,parqueada:false,salida:-1,frontal:0,px:0,pz:0,altura:.1,fuerza:9}
 for(let i=0;i<60;i++)w.paso(1/60)
 assert.equal(w.golpes.length,2);assert.ok(q.x<2.1-.5,'no atraviesa el tronco');assert.equal(w.m.estruendo.auto,false)
}
// Un peatón que se atraviesa: caen los dos. Con tiempo de verlo, el piloto frena y no toca a nadie.
const peaton=(x,z)=>({px:x,pz:z,g:{visible:true},cobertura:{value:1}})
for(const hz of [20,60,120])for(const [tipo,marcha] of [['moto',12],['bike',5]]){
 const w=mundo({tipo,marcha}),o=peaton(.15,tipo==='bike'?-1.4:-2.2);w.m.peatones=[o]
 for(let i=0;i<hz;i++)w.paso(1/hz)
 assert.ok(w.q.vuelco?.caida&&o.reaccion?.caida,tipo+' y peatón caen');assert.ok(o.reaccion.dz<-.8&&o.reaccion.auto===w.q);assert.ok(w.golpes.length===1)
 const lejos=mundo({tipo,marcha}),n=peaton(0,-15);lejos.m.peatones=[n]
 for(let i=0;i<5*hz;i++)lejos.paso(1/hz)
 assert.ok(!lejos.q.vuelco&&!n.reaccion&&lejos.q.marcha<.01,tipo+' frena ante quien cruza')
 const anden=mundo({tipo,marcha}),a=peaton(1.6,-6);anden.m.peatones=[a]
 for(let i=0;i<2*hz;i++)anden.paso(1/hz)
 assert.ok(!anden.q.vuelco&&!a.reaccion&&anden.q.z<-7,'el del andén no estorba')
}
for(const [v,cae] of [[9,true],[2,false]]){
 const w=mundo({marcha:0,jugador:carro(5,0,0,{ride:true,contorno:null})}),o=peaton(5.1,-1);w.m.peatones=[o];w.p.v=v
 assert.equal(arrollar(w.m,w.p,5,-.1)>0,cae);assert.equal(!!o.reaccion,cae);assert.equal(!!w.p.golpeUrbano,cae)
}
// Una cuadra sin cargar no es un golpe.
{
 const w=mundo({marcha:13}),libre=w.bloqueo
 for(let i=0;i<60;i++){w.m.avanzar(w.p,1/60);circular(w.p,1/60,true,null,(q,d)=>{q.X=0;q.Z=-d;q.A=0;return true},(x,z)=>z<-4?2:0,q=>q.obj.position.set(q.x,0,q.z))}
 assert.equal(w.q.vuelco??null,null);assert.equal(w.q.marcha,0);assert.ok(libre)
}
// Baleado cuando ya iba caminando: vuelve al piso donde estaba, sin que la moto se pare sola.
{
 const w=mundo({marcha:13,jugador:carro(0,-7,PI/2)}),{q}=w
 while(!(q.vuelco?.llega!=null&&q.vuelco.t>q.vuelco.yace+2))w.paso(1/60)
 const {px,pz}=q.vuelco,golpes=w.golpes.length
 const tiro=tocarPiloto(w.m,px+4,1,pz,px-4,1,pz,.05,w.bloqueo)
 assert.ok(tiro,'se le puede dar a pie');tiro.golpe(40)
 assert.ok(q.vuelco.tumbada&&q.vuelco.px===px&&q.vuelco.pz===pz)
 w.paso(1/60);assert.equal(w.golpes.length,golpes,'la moto no se daña otra vez')
}
console.log('Caída de la moto: frena, vuela, se arrastra, camina y se monta a 20, 30, 60 y 120 Hz; árbol, muro y daños.')
