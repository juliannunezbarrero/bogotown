import * as T from '../dist/three.module.min.js'
import {protagonista,vistaEquipo} from '../dist/protagonista.js'
import {readFile} from 'node:fs/promises'
import {suelas,alturaMinima} from './personas/suelas.mjs'
import assert from 'node:assert/strict'

// Simular solamente la decodificación de JPEG. Geometría, matrices y clips reales.
globalThis.self=globalThis
globalThis.createImageBitmap=async ()=>({width:128,height:128})
const fetchReal=globalThis.fetch
globalThis.fetch=async url=>url.protocol==='file:'?new Response(await readFile(url)):typeof url==='string'&&url.startsWith('armas/')?new Response(await readFile(new URL('../dist/'+url,import.meta.url))):fetchReal(url)
import {ARMAS} from '../dist/arsenal.js'
const indices=[1,2].map(clase=>ARMAS.findIndex(a=>a.clase===clase))
// Con la persona realista del jugador (por omisión) y con casual-man (persona 0).
// La vista en primera persona no depende del cuerpo: se revisa una vez.
let scene,compacto,largo
for(const persona of [undefined,0]){
 scene=new T.Scene()
 const p=protagonista(T,scene,{persona})
 const punto=n=>scene.getObjectByName(n).getWorldPosition(new T.Vector3())
 function actualizar(q={}){
  p.actualizar(1/60,{x:0,y:0,z:0,a:0,...q})
  scene.updateMatrixWorld(true)
 }
 actualizar({visible:false})
 await p.listo
 const m=p.medidas
 assert.equal(scene.children[0].visible,false)
 actualizar({visible:true})
 let triangulos=0
 scene.traverseVisible(o=>{
  if(o.isMesh)triangulos+=(o.geometry.index??o.geometry.attributes.position).count/3
 })
 // casual-man: 9 piezas. La realista: una malla con dos morph targets de puño.
 // Ninguno lleva morral.
 const cuerpo=scene.getObjectByProperty('isSkinnedMesh',true)
 if(m.realista){
  assert.ok(triangulos>5000&&triangulos<=12000,'Realista sin arma '+triangulos)
  assert.equal(cuerpo.morphTargetInfluences.length,2)
 }else assert.ok(triangulos>9000&&triangulos<=11000,'Protagonista sin arma '+triangulos)
 assert.equal(scene.getObjectByName('Cordillera'),undefined)
 const {malla:suela,lados}=suelas(scene)
 for(const velocidad of [0,2.41,5.25]){
  let tope=-Infinity,base=Infinity,suelo=Infinity,frente=Infinity,atras=-Infinity
  for(let i=0;i<180;i++){
   actualizar({velocidad})
   if(i<60)continue
   const {y}=punto('Hips')
   tope=Math.max(y,tope);base=Math.min(y,base)
   const {z}=punto('Foot_L')
   frente=Math.min(frente,z);atras=Math.max(atras,z)
   suelo=Math.min(suelo,alturaMinima(T,suela,lados[0]),alturaMinima(T,suela,lados[1]))
  }
  console.log({velocidad,tope,base,suelo,frente,atras})
  // La cadera no baja más de 14.2 cm de su reposo (.824 en casual-man).
  assert.ok(tope-base<.115&&base>m.cadera-.142)
  assert.ok(suelo>-.025&&suelo<.01)
  // El pie llega a 29 cm delante y detrás de la raíz con la pierna de
  // casual-man (88 cm de cadera a tobillo); la zancada escala con la pierna.
  const pierna=(m.cadera-m.tobillo)/.88
  if(velocidad)assert.ok(frente<-.29*pierna&&atras>.29*pierna,JSON.stringify({frente,atras,pierna}))
 }
 // La arista permanece fija mientras el personaje sube y se acerca.
 // En la trepa se apoyan las dos manos, en el paso lateral sólo la guía.
 for(const trepar of [true,false]){
  const y=trepar?1.58:.83
  const obstaculo={x:0,y,z:0,lado:1,u:0,w:1,t:.25,salida:0,trepar}
  for(const [fase,d] of [[.34,.38],[.55,.35],[.74,.31]]){
   Object.assign(obstaculo,{fase,distancia:d})
   const pies=trepar?y-.73*(1-fase):y+.06
   actualizar({a:Math.PI,z:-d,y:pies,obstaculo,trepando:trepar,salto:.7})
   for(const k of trepar?[1,-1]:[1]){
    const mano=punto(k>0?'Hand_L':'Hand_R')
    const ancla=new T.Vector3(k*(trepar?.235:.29),y+.055,-.052)
    assert.ok(mano.distanceTo(ancla)<.05,JSON.stringify({persona,trepar,fase,k,mano,ancla}))
   }
   if(!trepar)assert.ok(punto('Foot_R').x<-.3,'La pierna libre cruza por el otro costado')
  }
 }
 for(let i=0;i<60;i++)actualizar({arma:1,apuntar:true})
 // Se mide el arma y no la muñeca: con el puño realista la muñeca queda
 // 6.5 cm más atrás para que la empuñadura caiga dentro de la mano. Alturas
 // respecto al hombro y alcance respecto al brazo (en casual-man, y de 1.35
 // a 1.5 y z < -.52).
 const mano=punto('Equipo en tercera persona')
 assert.ok(mano.x>.12&&mano.x<.26&&mano.y>m.hombro-.059&&mano.y<m.hombro+.091&&mano.z<-.93*m.brazo)
 const grupo=scene.getObjectByName('Equipo en tercera persona')
 ;[compacto,largo]=indices.map(i=>grupo.children[i-1])
 assert.ok(compacto.visible&&!largo.visible)
 actualizar({arma:2,modelo:indices[1],apuntar:true,a:Math.PI/2,pitch:.3})
 assert.ok(!compacto.visible&&largo.visible)
 const arma=punto('Equipo en tercera persona')
 assert.ok(arma.x>.52*m.brazo&&arma.y>m.hombro+.021)
 // La muñeca izquierda queda a un lado del guardamanos; la realista, 5 cm más
 // afuera porque su puño se cierra a esa distancia de la muñeca.
 const apoyo=largo.worldToLocal(punto('Hand_L'))
 assert.ok(apoyo.x>0&&apoyo.x<(m.puño?.16:.14)&&apoyo.z>0&&apoyo.z<.19,JSON.stringify(apoyo))
 for(const combo of [0,1]){
  actualizar({combo,ataque:.39})
  const mano=punto(combo?'Hand_R':'Hand_L')
  assert.ok(mano.y>m.hombro-.059&&mano.z<-.75*m.brazo)
 }
 for(let i=0;i<30;i++)actualizar({salto:1.2,y:1.2})
 assert.ok(punto('Foot_L').y>1.31&&punto('Foot_R').y>1.31)
 // Sentado en una silla del bus: la cadera a la altura del cojín, los muslos casi horizontales hacia delante,
 // los pies apoyados bajo las rodillas y las manos sobre los muslos. Al levantarse vuelve a quedar de pie.
 for(let i=0;i<90;i++)actualizar({sentado:1,asiento:.44})
 {
  const cadera=punto('Hips'),pie=punto('Foot_L').y
  assert.ok(Math.abs(cadera.y-.44)<.005,'Cadera sentada '+cadera.y)
  for(const l of ['L','R']){
   const rodilla=punto('LowerLeg_'+l),tobillo=punto('Foot_'+l),mano=punto('Hand_'+l)
   assert.ok(rodilla.z< -.33&&Math.abs(rodilla.y-cadera.y)<.09,'Muslo '+JSON.stringify(rodilla))
   assert.ok(Math.abs(tobillo.z-rodilla.z)<.05&&tobillo.y<.12,'Pie bajo la rodilla '+JSON.stringify(tobillo))
   assert.ok(mano.z<rodilla.z+.12&&mano.z>rodilla.z-.05&&mano.y>rodilla.y&&mano.y<rodilla.y+.16,'Mano sobre el muslo '+JSON.stringify(mano))
  }
  assert.ok(punto('Head').y<m.cadera+.3,'La cabeza baja con la cadera')
  // El bus lo mece y a ratos mira por la ventana: al frenar se va hacia delante, en la curva hacia un lado.
  {
   const quieto=punto('Head'),cabeza=scene.getObjectByName('Head'),frente=new T.Vector3(0,0,-1).applyQuaternion(cabeza.getWorldQuaternion(new T.Quaternion()).invert())
   const mira=()=>frente.clone().applyQuaternion(cabeza.getWorldQuaternion(new T.Quaternion()))
   const con=o=>{for(let i=0;i<5;i++)actualizar({sentado:1,asiento:.44,...o});return punto('Head')}
   const adelante=con({vaiven:.16}),atras=con({vaiven:-.16}),derecha=con({ladeo:.12})
   assert.ok(adelante.z<quieto.z-.05&&adelante.z>quieto.z-.2&&atras.z>quieto.z+.05,'Vaivén '+[quieto.z,adelante.z,atras.z])
   assert.ok(derecha.x>quieto.x+.03&&derecha.x<quieto.x+.15,'Ladeo '+[quieto.x,derecha.x])
   con({mirar:.6});assert.ok(mira().x>.4&&mira().z<0,'Mira a su derecha '+JSON.stringify(mira()))
   con({mirar:-.6});assert.ok(mira().x< -.4)
   // Saca el celular: la mano derecha sube frente al pecho con la pantalla hacia la cara; la izquierda sigue en el muslo.
   const tel=scene.getObjectByName('Celular'),zurda=punto('Hand_L');assert.equal(tel.visible,false)
   for(let i=0;i<40;i++)actualizar({sentado:1,asiento:.44,celular:1})
   const mano=punto('Hand_R'),pantalla=new T.Vector3(1,0,0).applyQuaternion(tel.getWorldQuaternion(new T.Quaternion())),aCara=punto('Head').sub(tel.getWorldPosition(new T.Vector3())).normalize()
   assert.ok(tel.visible&&mano.y>punto('Hips').y+.2&&mano.y<m.hombro&&mano.z< -.15&&Math.abs(mano.x)<.16,'Mano con celular '+JSON.stringify(mano))
   assert.ok(pantalla.dot(aCara)>.75,'Pantalla hacia la cara '+pantalla.dot(aCara));assert.ok(punto('Hand_L').distanceTo(zurda)<.03)
   con({});assert.equal(tel.visible,false);assert.ok(Math.abs(punto('Hips').y-.44)<.005&&punto('Head').distanceTo(quieto)<.02)
  }
  for(let i=0;i<90;i++)actualizar()
  assert.ok(Math.abs(punto('Hips').y-m.cadera)<.02&&Math.abs(punto('Foot_L').y-pie)<.02&&Math.abs(punto('Foot_L').z)<.05,'De pie otra vez')
 }
 actualizar({visible:false})
 assert.equal(scene.children[0].visible,false)
 console.log({persona:persona??'realista',triangulos})
}
const camera=new T.PerspectiveCamera(83,.45,.085,100)
const actualizarVista=vistaEquipo(T,scene,camera),vista=camera.getObjectByName('Equipo en primera persona')
for(const [i,modelo] of [compacto,largo].entries()){
 const arma=i+1,indice=indices[i]-1
 for(let j=0;j<30;j++)actualizarVista({visible:true,arma,modelo:indices[i],apuntar:true})
 assert.ok(vista.visible&&vista.children.every((m,k)=>m.visible===(k===indice)))
 assert.equal(vista.children[indice].children[0].geometry,modelo.children[0].geometry)
 scene.updateMatrixWorld(true)
 const frente=new T.Vector3(0,.06,arma===1?.17:.44)
 vista.localToWorld(frente).project(camera)
 assert.ok(Math.abs(frente.x)<.8&&frente.y>-.6&&frente.y<0&&Math.abs(frente.z)<1)
}
actualizarVista({visible:true,arma:0})
assert.equal(vista.visible,false)
actualizarVista({visible:false,arma:1})
assert.equal(vista.visible,false)

// Cuando termina la carga, las dos cámaras deben compartir las geometrías
// reales. Los demás personajes conservan sus mallas ligeras.
const {armaReal}=await import('../dist/armasReales.js')
const avatar=protagonista(T,scene,{armasReales:true})
await avatar.listo
for(const [i,ficha] of ARMAS.entries()){
 if(!ficha.clase)continue
 const pose={visible:true,arma:ficha.clase,modelo:i,apuntar:true,x:0,y:0,z:0,a:0}
 actualizarVista(pose)
 avatar.actualizar(1/60,pose)
 const real=await armaReal(ficha.id)
 avatar.actualizar(1/60,pose)
 for(const raiz of [vista,avatar.raiz]){
  const obj=raiz.getObjectByName(ficha.id)
  assert.ok(obj.visible,ficha.id)
  assert.deepEqual(obj.userData.boca,real.meta.boca)
  assert.deepEqual(obj.userData.apoyo,real.meta.apoyo)
  const boca=obj.localToWorld(new T.Vector3(0,...obj.userData.boca))
  assert.ok(boca.toArray().every(Number.isFinite))
  for(const [k,parte] of ['metal','mate'].entries()){
   assert.equal(obj.children[k].visible,!!real.partes[parte])
   if(real.partes[parte])assert.ok(obj.children[k].geometry===real.partes[parte])
  }
 }
}
assert.equal(compacto.userData.boca,undefined)
assert.equal(largo.userData.boca,undefined)

// Quienes hacen deporte o empujan coches usan la animación sin montar armas.
const civil=protagonista(T,scene,{sinEquipo:true})
await civil.listo
civil.actualizar(1/60,{visible:true,x:0,y:0,z:0,a:0,velocidad:3})
assert.ok(civil.raiz.getObjectByName('Hand_R'))
assert.equal(civil.raiz.getObjectByName('Equipo en tercera persona'),undefined)
