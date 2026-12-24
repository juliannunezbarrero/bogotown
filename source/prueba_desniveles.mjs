import {nivelAccesos} from '../dist/accesosViales.js'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {asignarNiveles,bordillosEnSuperficie,desniveles,excavado,nombrePaso,offsetPaso,pasoDeRuta,permitePaso,recorteDesniveles} from '../dist/desniveles.js'
// El inventario de desniveles.py. Los pasos de source/cruces los revisa la prueba de cada zona.
import {bordillosCiudad,ejesHistoricos,excavacionesCiudad,nivelesCiudad,pasosInferiores} from '../dist/desnivelesDatos.js'
import {ajenaTM,celdasHundidas,excavacionesCiudad as huecosConZonas,ejesHistoricos as ejesConZonas,nivelesCiudad as nivelesConZonas} from '../dist/crucesZonas.js'
import {sectorUrbano} from '../dist/urbana.js'
import {altura,cargarPagina,cargarRelieve} from '../dist/relieve.js'
import {offsetPuente,tableros,viaductos} from '../dist/viaductos.js'
import {ajustarSenderosCruces,dibujarFerrocarril} from '../dist/crucesEspeciales.js'
import {ferrocarrilPorSector,senderosCruces} from '../dist/crucesEspecialesDatos.js'

const archivo=nombre=>readFile(new URL('../dist/'+nombre,import.meta.url))
globalThis.fetch=async nombre=>new Response(await archivo(nombre))
globalThis.requestAnimationFrame=setImmediate
await cargarRelieve()
let muestras=0
for(const [nombre,rutas] of pasosInferiores){
 for(const [ancho,carriles,bus,entrada,salida,eje,cerrado,peatonal] of rutas){
  // El lazo de TransMilenio de la 80 con 30 lo reemplaza la zona `ciudad`.
  if(!ajenaTM(eje))continue
  assert.ok(0<entrada&&entrada<salida&&salida<eje.length-1)
  assert.equal(eje[0][2],0)
  assert.equal(eje.at(-1)[2],0)
  assert.ok(eje[entrada][2]<=(peatonal?-2.5:-4.8)&&eje[salida][2]<=(peatonal?-2.5:-4.8))
  assert.ok(peatonal?ancho>1&&carriles===0:ancho>1.55&&carriles>=1)
  if(cerrado){
   assert.equal(nombre,'Calle 80 · Paso mixto de Héroes')
   for(const portal of [eje.find(p=>p[2]<-.32),eje.findLast(p=>p[2]<-.32)]){
    const [x,z]=portal
    assert.ok(excavado(x,z))
    assert.equal(offsetPaso(x,z,1,0),0,'El paso mixto cerrado queda fuera de la circulación')
    assert.ok(!permitePaso(x,z,1,0))
   }
   continue
  }
  let previo=0
  for(let i=1;i<eje.length;i++){
   const [x,z,h]=eje[i-1],[X,Z,H]=eje[i]
   const L=Math.hypot(X-x,Z-z),rumbo=Math.atan2(X-x,z-Z),pasos=Math.ceil(L/.20)
   assert.ok(L>0&&L<=2.502,nombre)
   for(let n=1;n<=pasos;n++){
    const t=n/pasos,u=x+(X-x)*t,v=z+(Z-z)*t,y=h+(H-h)*t
    if(!bus)assert.equal(permitePaso(u,v,rumbo,previo,peatonal),true,nombre)
    if(peatonal)assert.equal(offsetPaso(u,v,rumbo,previo),0,'Un vehículo no debe seguir el paso peatonal')
    previo=bus?pasoDeRuta(u,v,rumbo,true):offsetPaso(u,v,rumbo,previo,peatonal)
    assert.ok(Math.abs(previo-y)<.25,`${nombre}: ${u},${v}: ${previo} / ${y}`)
    muestras++
   }
  }
  assert.ok(Math.abs(previo)<.02,nombre)
 }
}
assert.ok(muestras>9000)

let senderosRepuestos=0,tramosRetirados=0
for(const [id,[quitar,reponer]] of Object.entries(senderosCruces)){
 const datos=JSON.parse(gunzipSync(await archivo('ciudad/'+id+'.bin')))
 const senderos=ajustarSenderosCruces(datos[2],id)
 assert.equal(senderos.length,datos[2].length-quitar.length+reponer.length,id)
 assert.ok(reponer.every(([tipo,eje])=>tipo===7&&eje.length>=2),id)
 senderosRepuestos+=reponer.length
 tramosRetirados+=quitar.length
}
assert.equal(senderosRepuestos,13)
assert.ok(tramosRetirados>=15)
let carasRieles=0
for(const id of Object.keys(ferrocarrilPorSector)){
 const b={face(material,puntos){
  assert.ok(['road','steel','solid'].includes(material)&&puntos.flat().every(Number.isFinite),id)
  const [a,p,q]=puntos
  assert.ok((p[2]-a[2])*(q[0]-a[0])-(p[0]-a[0])*(q[2]-a[2])>1e-7,id)
  carasRieles++
 }}
 for(const _ of dibujarFerrocarril(b,id,2)){}
}
assert.ok(carasRieles>1000)

const escena=new T.Scene(),obra=desniveles(T,escena,altura),puentes=viaductos(T,escena,altura)
const rayo=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0))
const pruebas=[
 ['Calle 100 · Avenida Carrera 9',65.89,-984.7,Math.atan2(88,140),-5.2,true],
 ['Calle 100 · Avenida Carrera 9',46.14,-1006.83,Math.atan2(-88,-140),-5.2,true],
 ['Calle 72 · Avenida Caracas',-8.39,2218.65,Math.atan2(60,-15),-5.5,false],
 ['NQS · Calle 92',-610.8,123.93,Math.atan2(3,89),-4.9,false],
 ['Avenida Carrera 6 · El Refugio',1258.71,406.39,Math.atan2(-3,9),-4.9,false],
]
for(const [nombre,x,z,a,prof,tablero] of pruebas){
 await cargarPagina(x,z)
 await Promise.all([obra.preparar(x,z),puentes.preparar(x,z)]);escena.updateMatrixWorld(true)
 assert.equal(nombrePaso(x,z),nombre)
 assert.equal(excavado(x,z),false,'El techo conserva la superficie superior')
 assert.equal(offsetPaso(x,z,a,0),0,'El tráfico de superficie no salta al túnel')
 // La rasante es absoluta (rampas_deprimidos.mjs): bajo la losa el fondo es una
 // recta a la profundidad de diseño como mínimo; bajo la ladera de El Refugio
 // queda hasta 4,1 m más hondo.
 // La cota previa es la de la propia ruta (el jugador llega bajando por ella).
 const piso=offsetPaso(x,z,a,pasoDeRuta(x,z,a))
 assert.ok(piso<=prof+.01&&piso>=prof-4.5,`${nombre}: ${piso}`)
 assert.ok(!permitePaso(x+7*Math.cos(a),z+7*Math.sin(a),a,prof),'Muro lateral: '+nombre)
 const nivel=altura(x,z)
 rayo.ray.origin.set(x,nivel+17,z)
 const inferior=rayo.intersectObjects(escena.children[0].children).filter(c=>c.object.name===nombre)
 assert.ok(inferior.some(c=>Math.abs(c.point.y-Math.min(nivel-.18,nivel+piso+.186+5.5))<.11),`Techo continuo: ${nombre}`)
 assert.ok(inferior.some(c=>Math.abs(c.point.y-(nivel+piso+.186))<.12),`Piso transitable: ${nombre}`)
 if(tablero){
  assert.ok(offsetPuente(x,z,1.65,NaN)>4.4,'La 100 atraviesa por su tablero elevado')
  assert.ok(rayo.intersectObjects(escena.children[1].children).some(c=>c.point.y>nivel+4.4))
 }
}
const septima=tableros.filter(q=>q[1]==='Avenida Calle 100'&&q[7].some(([x])=>x>1300))
assert.equal(septima.length,2,'Se conservan ambos tableros históricos de la Séptima')
assert.ok(septima.every(q=>q[2]===1&&q[6]),'Un carril por sentido en el puente histórico')
const aristasHistoricas=new Map(),entradasASuperficie=new Set(),salidasASuperficie=new Set()
for(const id of Object.keys(ejesHistoricos)){
 const [vias]=JSON.parse(gunzipSync(await archivo('ciudad/'+id+'.bin')))
 const cantidad=vias.length
 asignarNiveles(vias,id)
 for(const [w,t,n,eje,unico,,nivel] of vias.slice(cantidad)){
  assert.ok(unico&&nivel===2&&w>160)
  aristasHistoricas.set(eje[0].join(','),eje.at(-1).join(','))
 }
 for(const [w,t,n,eje,unico] of vias.slice(0,cantidad)){
  entradasASuperficie.add(eje[0].join(','))
  salidasASuperficie.add(eje.at(-1).join(','))
  if(!unico){
   entradasASuperficie.add(eje.at(-1).join(','))
   salidasASuperficie.add(eje[0].join(','))
  }
 }
}
for(const [inicio,fin] of [['9271,-9888','12925,-9599'],['12814,-8856','9827,-10240']]){
 const vistos=new Set()
 let punto=inicio
 while(aristasHistoricas.has(punto)&&!vistos.has(punto)){
  vistos.add(punto)
  punto=aristasHistoricas.get(punto)
 }
 assert.equal(punto,fin,'Las costuras mantienen el sentido de marcha en la Séptima')
 assert.ok(salidasASuperficie.has(inicio)&&entradasASuperficie.has(fin),'Conexión con las calzadas de superficie')
}

let elevados=0,inferiores=0,privados=0
for(const [id,cambios] of Object.entries(nivelesCiudad)){
 const [vias,,,,bordes]=JSON.parse(gunzipSync(await archivo('ciudad/'+(sectorUrbano(...id.split('_').map(Number))?'urbana/':'')+id+'.bin')))
 // Las rampas de accesosViales.js se cuentan aparte.
 const clave=([w,k,n,p])=>`${w}/${k}/${n}/${p[0]},${p.at(-1)}`,accesos=structuredClone(vias)
 nivelAccesos(accesos,id)
 const rampas=accesos.filter(v=>v[6]===2&&!cambios[clave(v)]).length
 // Las vías que una zona parte en el pie de su rampa vuelven como ejes propios.
 const partidas=(ejesConZonas[id]??[]).slice((ejesHistoricos[id]??[]).length).filter(v=>v[6]).length
  +(ejesHistoricos[id]??[]).filter(v=>v[6]).length
 // Las que retira van con 3, y donde además hay zanja ya salieron de la lista.
 const claves=Object.values(nivelesConZonas[id]).filter(v=>v!==3||!celdasHundidas.has(id)).length
 asignarNiveles(vias,id)
 assert.equal(vias.filter(via=>via[6]).length,claves+rampas+partidas,`Claves de la tesela ${id}`)
 elevados+=vias.filter(v=>v[6]===2).length
 inferiores+=vias.filter(v=>v[6]===-2).length
 privados+=vias.filter(v=>v[6]===3).length
 const aristas=lista=>lista.reduce((n,borde)=>n+borde.length-1,0)
 if(bordillosCiudad[id])assert.ok(aristas(bordillosEnSuperficie(bordes,id))<aristas(bordes),id)
}
assert.ok(elevados>=100&&inferiores>=7&&privados>=1)
const materiales={paving:new T.MeshLambertMaterial(),road:new T.MeshLambertMaterial()}
const cortar=recorteDesniveles(T,materiales)
// Los primeros centímetros de rampa ya carecen de andén. Un caminante
// de superficie no debe flotar ahí y el vehículo debe poder entrar.
for(const [x,z] of [[136.3,-1155.5],[-39.1,-882.2]]){
 assert.equal(excavado(x,z,.38,.07),true)
 assert.equal(excavado(x,z,.38),false)
}
let mascaraNovena
for(const [id,[x,z,w,h,tiras]] of Object.entries(excavacionesCiudad)){
 // Donde una zona abre su propia zanja, la máscara es la suma y la revisa la prueba de la zona.
 if(huecosConZonas[id]?.[4].length!==tiras.length)continue
 const [i,j]=id.split('_').map(Number)
 const grupo=new T.Group(),losa=new T.Mesh(new T.PlaneGeometry(),materiales.paving)
 grupo.add(losa)
 cortar(grupo,i,j)()
 const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'void main() {}'}
 losa.material.onBeforeCompile(shader)
 const {data,width,height}=shader.uniforms.recorteMascara0.value.image
 if(j===-4&&(i===0||i===1)){
  const tex=shader.uniforms.recorteMascara0.value,mapa=shader.uniforms.recorteMapa0.value
  mascaraNovena??=tex
  assert.equal(tex,mascaraNovena)
  const valor=(X,Z)=>data[Math.floor((Z-mapa.y)*4)*width+Math.floor((X-mapa.x)*4)]
  // Ambas calzadas cruzan x=128. Un triángulo de cualquiera de las dos
  // celdas tiene que desaparecer sobre los tres carriles de cada rampa.
  for(const [, , ,entrada,salida,eje] of pasosInferiores.find(([nombre])=>nombre==='Calle 100 · Avenida Carrera 9')[1]){
   for(const [k,[X,Z,H]] of eje.entries()){
    if(H>-.3||k>=entrada-1&&k<=salida+1||Z>-1050)continue
    for(const d of [-3.45,0,3.45])assert.equal(valor(X+.84*d,Z+.54*d),255,[id,X,Z,d].join(' '))
   }
  }
  assert.equal(valor(128,-1110),0,'Conservar la superficie entre los dos sentidos')
  const esperado=new Uint8Array(w*h)
  for(let t=0;t<tiras.length;t+=2)esperado.fill(255,tiras[t],tiras[t]+tiras[t+1])
  for(let fila=0;fila<h;fila++){
   const ini=4*((z-mapa.y)*width+x-mapa.x)+fila*width
   assert.deepEqual(data.subarray(ini,ini+w),esperado.subarray(fila*w,(fila+1)*w))
  }
 }else{
  assert.deepEqual([width,height],[w,h])
  assert.equal(data.filter(v=>v===255).length,tiras.filter((_,n)=>n%2).reduce((a,b)=>a+b,0))
 }
 assert.ok(tiras.some((inicio,n)=>n%2===0&&excavado(x+((inicio%w)+.5)*.25,z+(Math.floor(inicio/w)+.5)*.25)),id)
 assert.ok(shader.fragmentShader.includes('discard;'))
}
console.log({obras:pasosInferiores.length,muestras,elevados,inferiores,fueraDeCirculacion:privados,sectoresExcavados:Object.keys(excavacionesCiudad).length})
