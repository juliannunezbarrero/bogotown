// node source/prueba_cabinaBus.mjs
// Cabina del intermunicipal: desde los ojos del conductor se ve la vía, la ventana y la puerta; las manos van
// cerradas en el aro y lo siguen al girar, y con ninguna prenda del ropero se ven jirones ni la cámara queda
// metida en el cuerpo. Con la cabina anterior, un paño negro tapaba la ventana, falla la primera.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {preparar} from './autos/ver_cabina.mjs'
const {T,armar,cuerpo,OJO,modelo}=await preparar(),{raiz,timon}=armar(T,{puntos:false}),rad=Math.PI/180
raiz.updateMatrixWorld(true)
const ojo=new T.Vector3(...OJO),rayo=new T.Raycaster(ojo,new T.Vector3(),.085,6),solidos=[];raiz.traverse(o=>{if(o.isMesh&&!o.material.transparent)solidos.push(o)})
const tapa=(a0,a1,e0,e1)=>{let n=0,t=0;for(let a=a0;a<=a1;a+=3)for(let e=e0;e<=e1;e+=3){t++;rayo.ray.direction.set(Math.sin(a*rad)*Math.cos(e*rad),Math.sin(e*rad),-Math.cos(a*rad)*Math.cos(e*rad));if(rayo.intersectObjects(solidos,false).length)n++}return n/t}
const vista={ventana:tapa(-88,-62,-12,14),frente:tapa(-48,36,-9,12),puerta:tapa(58,84,-20,8)}
assert.ok(vista.ventana<.25&&vista.frente<.25&&vista.puerta<.35,'algo tapa la vista: '+JSON.stringify(vista))
// La vía se ve por encima del aro y del tablero desde unos 13 m, y a los lados del timón más cerca.
assert.equal(tapa(-12,12,-10,-1),0,'el timón o el tablero tapan la vía')
// El cuerpo, con las veintitrés prendas (hombre y mujer) y el timón derecho y a tope a cada lado.
const aro=raiz.children.find(o=>o.children.includes(timon)),R=.232,TUBO=.0145,v=new T.Vector3(),{modeloPersona}=await import('../dist/modelosPersonas.js')
const prendas=[...(await readFile(new URL('../dist/ropero.js',import.meta.url),'utf8')).matchAll(/^ \{id:(?:'(\w+)'|PERSONA),nombre[^\n]*precio:/gm)].map(m=>m[1]??'hombre20');assert.equal(prendas.length,23)
const peor={lado:0,ojo:9,reves:0,aire:0}
for(const prenda of prendas){
 const c=prenda==='hombre20'?cuerpo(T,modelo):cuerpo(T,await modeloPersona(prenda));raiz.add(c.g)
 const g=c.malla.geometry,{skinIndex:s,skinWeight:w}=g.attributes,ix=g.index.array,huesos=c.malla.skeleton.bones.map(b=>b.name),altos=[]
 const manda=Array.from({length:s.count},(_,i)=>huesos[s.getComponent(i,[0,1,2,3].reduce((a,b)=>w.getComponent(i,b)>w.getComponent(i,a)?b:a))])
 for(const giro of [0,1.35,-1.35]){
  const donde=`${prenda}, timón en ${giro}`
  c.posar(-giro);raiz.updateMatrixWorld(true);c.malla.skeleton.update()
  const P=Array.from({length:s.count},(_,i)=>c.malla.getVertexPosition(i,new T.Vector3()).applyMatrix4(c.malla.matrixWorld))
  for(let k=0;k<ix.length;k+=3)if([0,1,2].some(q=>/Arm_|Hand_/.test(manda[ix[k+q]])))for(const [a,b] of [[0,1],[1,2],[2,0]])peor.lado=Math.max(peor.lado,P[ix[k+a]].distanceTo(P[ix[k+b]]))
  assert.ok(peor.lado<.25,'triángulo estirado en la manga: '+peor.lado.toFixed(2)+' m, '+donde)
  for(const i of new Set(ix))peor.ojo=Math.min(peor.ojo,P[i].distanceTo(ojo))
  // El plano cercano está a 8,5 cm y la esquina de la imagen a 58°: con 17 cm nada del cuerpo llega a cruzarlo.
  assert.ok(peor.ojo>.17,'el cuerpo queda a '+peor.ojo.toFixed(2)+' m de los ojos: '+donde)
  // Lo primero que ve cada rayo es el derecho de la tela. Si la cámara está dentro del cuerpo, es el revés.
  let ve=0,reves=0;const d=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),e=new T.Vector3(),h=new T.Vector3(),q=new T.Vector3()
  for(let az=-100;az<=100;az+=8)for(let el=-66;el<=6;el+=8){
   d.set(Math.sin(az*rad)*Math.cos(el*rad),Math.sin(el*rad),-Math.cos(az*rad)*Math.cos(el*rad));let cerca=9,cara=0
   for(let k=0;k<ix.length;k+=3){
    const A=P[ix[k]];a.subVectors(P[ix[k+1]],A);b.subVectors(P[ix[k+2]],A);h.crossVectors(d,b);const det=a.dot(h);if(Math.abs(det)<1e-12)continue
    e.subVectors(ojo,A);const u=e.dot(h)/det;if(u<0||u>1)continue;q.crossVectors(e,a);const m=d.dot(q)/det;if(m<0||u+m>1)continue;const t=b.dot(q)/det;if(t>.01&&t<cerca){cerca=t;cara=det}
   }
   if(cerca<9){ve++;if(cara<0)reves++}
  }
  peor.reves=Math.max(peor.reves,reves/ve);assert.ok(ve>18&&reves/ve<.06,`se ve el revés de la ropa (${reves} de ${ve}): ${donde}`)
  // Manos: tocan el aro sin meterse, lo rodean (hay dedos en los cuatro cuadrantes de su sección) y el pulgar
  // va por delante, del lado del conductor.
  for(const m of ['Hand_L','Hand_R']){
   const lados=new Set();let cerca=9,y=0,n=0,delante=0
   for(let i=0;i<s.count;i++){if(manda[i]!==m)continue;y+=P[i].y;n++;aro.worldToLocal(v.copy(P[i]));const r=Math.hypot(v.x,v.y)-R,D=Math.hypot(r,v.z);cerca=Math.min(cerca,D);if(D<.036){lados.add((r>0?1:0)+(v.z>0?2:0));if(v.z>.012)delante++}}
   peor.aire=Math.max(peor.aire,cerca-TUBO);// Las manos de mujer son más delgadas: sus dedos pueden hundirse más en el aro.
   assert.ok(cerca>(/^(mujer|oficinaf|enfermera)/.test(prenda)?0:.008)&&cerca<.021&&lados.size===4&&delante>8,`${m} no agarra el aro (${cerca.toFixed(3)} m, ${lados.size} lados, ${delante}): ${donde}`);altos.push(y/n)
  }
 }
 assert.ok(altos[2]>altos[0]+.03&&altos[4]<altos[0]-.03,'las manos siguen el giro')
 const cabeza=c.g.localToWorld(c.cabeza().clone());assert.ok(Math.abs(cabeza.y+.095-ojo.y)<.04&&cabeza.distanceTo(ojo)<.2,'los ojos están en la cabeza')
 raiz.remove(c.g)
}
let tris=0;raiz.traverse(o=>{if(o.isMesh)tris+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1)});assert.ok(tris<75000,'triángulos '+tris)
// Se descarga aparte, sólo al mirar desde ahí.
const juego=await readFile(new URL('../dist/juego.js',import.meta.url),'utf8');assert.ok(!/^import[^\n]*cabinaBus/m.test(juego)&&/import\('\.\/cabinaBus\.js'\)/.test(juego))
const ficha=JSON.parse(await readFile(new URL('../dist/autos/indice.json',import.meta.url))).intermunicipal.bus.ojo;assert.deepEqual(ficha,OJO)
assert.ok(/position\.set\(\.\.\.q\.bus\.ojo\)\.applyQuaternion\(q\.obj\.quaternion\)\.add\(q\.obj\.position\)/.test(juego),'la cámara va en los ojos, fija al bus')
console.log({vista,peor,prendas:prendas.length,triangulos:Math.round(tris)});process.exit(0)
