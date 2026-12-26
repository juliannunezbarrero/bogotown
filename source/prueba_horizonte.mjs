// node source/prueba_horizonte.mjs
import assert from 'node:assert/strict'
import {readFile,readdir} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import * as T from '../dist/three.module.min.js'
import {aspectoTorre,azoteaTorre} from '../dist/torres.js'
import {torresLejanas,relevados} from '../dist/torresLejanas.js'
const base=new URL('../dist/',import.meta.url)
const leer=p=>readFile(new URL(p,base))
const fuente=(await leer('edificios.js')).toString()
const aspectoEdificio=Function('brillo','T','pielTorre','aspectoTorre','azoteaTorre',
 fuente.slice(fuente.indexOf('const coberturaGLSL=')).replace(/^export /gm,'')+';return aspectoEdificio')({activo:true},T,'',aspectoTorre,azoteaTorre)
const binario=async nombre=>{const buf=gunzipSync(await leer('ciudad/'+nombre+'.bin'));return buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength)}
const sector=new Map()
for(const f of await readdir(new URL('ciudad/',base)))if(/^-?\d+_-?\d+\.bin$/.test(f)){
 for(const [id,pisos,perfil] of JSON.parse(gunzipSync(await leer('ciudad/'+f)))[1]){
  if(pisos>=4)sector.set(id>>>0,{pisos,perfil})
 }
}
// cerros.js se evalúa como texto: sus módulos de luz se le pasan aparte.
const {sombraNubesGLSL,uniformesNubes}=await import('../dist/nubes.js')
const {sombraCerrosGLSL,uniformsCerros}=await import('../dist/sombraCerros.js')
const {aireSimpleGLSL,luzAire,prepararAire,airePorPost,brumaEnAltura}=await import('../dist/atmosfera.js')
const {ortoAerea,ortoGLSL,verdorGLSL}=await import('../dist/ortoAerea.js')
const {fachadasLejanas,material:materialFachada}=await import('../dist/fachadasLejanas.js')
const {torresReales}=await import('../dist/torresReales.js')
prepararAire(T)
globalThis.luzDePrueba={sombraNubesGLSL,uniformesNubes,sombraCerrosGLSL,uniformsCerros,aireSimpleGLSL,luzAire,brumaEnAltura,ortoAerea,ortoGLSL,verdorGLSL,fachadasLejanas,materialFachada}
const src='const {sombraNubesGLSL,uniformesNubes,sombraCerrosGLSL,uniformsCerros,aireSimpleGLSL,luzAire,brumaEnAltura,ortoAerea,ortoGLSL,verdorGLSL,fachadasLejanas,materialFachada}=luzDePrueba;\n'+(await leer('cerros.js')).toString().replace(/^import .*$/gm,'').replace(/^export /gm,'')
const lejania=await import('../dist/lejania.js'),{arbolesIndice}=await import('../dist/arbolesIndice.js')
const {perfilUrbano}=await import('../dist/perfilUrbano.js'),{lejosIndice,sueloLejos}=await import('../dist/lejosIndice.js')
// Un cerros() con sus dependencias de prueba. `poner` cambia las que hagan falta.
function montar(poner){
 const base={torresLejanas,relevados,globalThis,performance,requestAnimationFrame:setImmediate,T,topografia:()=>({malla:new T.Group(),seleccionar(){}}),fondo:null,binario,lejana:()=>0,
  aspectoEdificio,perfilUrbano:[],lejosIndice:[],sueloLejos,arbolesIndice:[],selloColores:'',software:false,mobile:true,renderer:null,enVuelo:{value:0},mats:{},torresReales,...lejania,...poner}
 // Function resuelve las importaciones dinámicas desde esta prueba.
 return Function(...Object.keys(base),src.replaceAll("import('./","import('../dist/")+';return cerros')(...Object.values(base))
}
const esperar=async(listo,girar=()=>{})=>{const t=performance.now();while(!listo()){assert.ok(performance.now()-t<20000,'No llegó');girar();await new Promise(r=>setTimeout(r,1))}}
const malla=(escena,nombre)=>escena.children.filter(o=>o.name===nombre)
const cambioDe=(m,i)=>m.geometry.attributes.cambio.getX(i)
const scene=new T.Scene(),camera={position:{y:0},layers:new T.Layers()}
let cuadros=0
const activos=new Map(),ciudad={revision:0,activos}
const paso=montar({scene,camera,requestAnimationFrame:cb=>{cuadros++;setImmediate(cb)}})(ciudad)
await esperar(()=>malla(scene,'Perfil urbano lejano').length)
const mesh=malla(scene,'Perfil urbano lejano')[0],bin=new DataView(await binario('siluetas'))
const colores=new Map(),cb=new DataView(await binario('lejos/colores'))
for(let k=0;k<cb.byteLength;k+=23)colores.set(cb.getUint32(k,true),k)
const g=mesh.geometry,n=g.instanceCount,tonos=new Set(),medio=[];let propios=0
assert.ok(camera.layers.isEnabled(lejania.CAPA_LEJANA))
assert.equal(n,bin.byteLength/13)
assert.ok(n>2000)
for(let i=0;i<n;i++){
 const id=bin.getUint32(i*13+9,true),datos=sector.get(id)
 assert.ok(datos,'La silueta debe pertenecer a un predio del mapa')
 const {perfil,pisos}=datos,m=g.attributes.muroE,q=[m.getX(i),m.getY(i),m.getZ(i)]
 if(colores.has(id)){
  propios++
  for(let e=0;e<3;e++)assert.ok(Math.abs(q[e]-cb.getUint8(colores.get(id)+4+e)/255)<.003)
 }else{
  const aspecto=aspectoEdificio(id,perfil,pisos),c=[aspecto.color.r,aspecto.color.g,aspecto.color.b]
  for(let e=0;e<3;e++)assert.ok(Math.abs(q[e]**2-Math.min(1,c[e]*.4))<.006,'Mismo color que la calle')
 }
 tonos.add(q.join());assert.equal(cambioDe(mesh,i)>0,!relevados.has(id))
 if(i%5===0)medio.push(id)
}
assert.ok(propios>100,'Las torres modeladas llevan su volumen y su color')
// Al llegar la cuadra la caja se retira desde ese instante; al irse vuelve completa y en el acto.
const apagadas=new Set(medio)
activos.set('0_0',{d:{ids:medio}});ciudad.revision++;paso(0)
for(let i=0;i<n;i++)assert.equal(cambioDe(mesh,i)<-.5,!relevados.has(bin.getUint32(i*13+9,true))&&apagadas.has(bin.getUint32(i*13+9,true)),'Se retira sólo lo que dibuja la cuadra')
activos.set('0_1',{d:{ids:medio}});ciudad.revision++;activos.delete('0_0');paso(1)
for(let i=0;i<n;i++)assert.equal(cambioDe(mesh,i)<0,relevados.has(bin.getUint32(i*13+9,true))||apagadas.has(bin.getUint32(i*13+9,true)),'Otra cuadra la sigue dibujando')
activos.clear();ciudad.revision++;paso(1)
for(let i=0;i<n;i++)assert.equal(cambioDe(mesh,i),Math.fround(relevados.has(bin.getUint32(i*13+9,true))?-.001:.001))
const [predio,ix]=torresLejanas(T,()=>0,aspectoEdificio).registro.entries().next().value
const altas=malla(scene,'Torres en el horizonte')[0].material.uniforms.activas.value
for(const celda of ['0_1','0_2'])activos.set(celda,{d:{ids:[predio]}})
ciudad.revision++;paso(0);assert.equal(altas[ix],0)
activos.delete('0_1');ciudad.revision++;paso(0);assert.equal(altas[ix],0)
activos.clear();ciudad.revision++;paso(0);assert.equal(altas[ix],1)
// Las siluetas y la ciudad cercana reciben el mismo aire, desde la
// profundidad: durante la vista principal ninguna lleva niebla propia, y los
// espejos la recuperan al terminar.
const conNiebla={fog:new T.FogExp2(0xc4d2dc,.000171)}
const soltar=airePorPost(conNiebla)
assert.equal(conNiebla.fog.density,0);assert.equal(luzAire.aireEnMaterial.value,0)
soltar()
assert.equal(conNiebla.fog.density,.000171);assert.equal(luzAire.aireEnMaterial.value,1)
const u=mesh.material.uniforms
assert.equal(u.aireEnMaterial,luzAire.aireEnMaterial)
assert.equal(u.derivaNubes,uniformesNubes.derivaNubes,'La sombra de nube es la misma de la calle')
assert.match(mesh.material.fragmentShader,/aireSimple\(color,distancia\)/)
// En el límite se hunden en el terreno, sin fundirse con un color de cielo.
assert.match(mesh.material.vertexShader,/smoothstep\(alcance-franja,alcance-10\.,distancia\)/)
assert.doesNotMatch(mesh.material.vertexShader,/distancia<310/,'Una cuadra que tarda nunca deja un hueco')
// El relevo de copas usa el patrón y las distancias de la copa cercana.
const render=(await leer('render.js')).toString(),patron='fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))'
assert.ok(render.includes(patron+')<coberturaArbol)discard')||render.includes('if('+patron+'<coberturaArbol)discard'))
assert.ok(mesh.material.fragmentShader.includes(patron+'>=f)discard'))
assert.match(render,/radioArbol=mobile\?366:476/);assert.match(mesh.material.vertexShader,/smoothstep\(radioCopas-48\.,radioCopas,distancia\)/)
console.log({siluetas:n,propios,tonos:tonos.size})

assert.equal(cuadros,0)
camera.position.y=154;paso(0)
await esperar(()=>malla(scene,'Panorámica de las cuadras').length)
const manzanas=malla(scene,'Panorámica de las cuadras')[0]
paso(0)
assert.ok(cuadros>=8&&manzanas.geometry.instanceCount>=6000&&manzanas.visible)
camera.position.y=0;paso(0)
assert.equal(manzanas.visible,false)
console.log({edificiosMedios:manzanas.geometry.instanceCount,cuadros})

// Cargar sólo los bloques vecinos y soltar sus buffers al viajar lejos.
const perfil=await binario('urbana/perfil')
assert.equal(perfilUrbano.reduce((n,[,,i,t])=>{assert.equal(i,n);assert.equal(t%13,0);return i+t},0),perfil.byteLength)
const escena=new T.Scene(),cam={position:new T.Vector3(1758,12,8909)}
const mover=montar({scene:escena,camera:cam,perfilUrbano,binario:async n=>n==='urbana/perfil'?perfil:binario(n)})(ciudad)
for(let k=0;k<35;k++){mover(0);await new Promise(r=>setTimeout(r,1))}
const bloques=malla(escena,'Perfil de Bogotá')
assert.ok(bloques.length&&bloques.length<perfilUrbano.length)
let liberadas=0
for(const o of bloques)o.geometry.addEventListener('dispose',()=>liberadas++)
cam.position.set(-6300,12,-4700);mover(0)
assert.equal(liberadas,bloques.length)
// Ninguna torre de la ciudad falta en el horizonte, tampoco las del corredor norte y el Centro Internacional.
{
 const conocidas=new Set()
 for(const n of ['siluetas','urbana/perfil']){const v=new DataView(await binario(n));for(let k=9;k<v.byteLength;k+=13)conocidas.add(v.getUint32(k,true))}
 let torres=0,faltan=0
 for(const dir of ['ciudad/','ciudad/norte/','ciudad/urbana/'])for(const f of await readdir(new URL(dir,base)))if(/^-?\d+_-?\d+\.bin$/.test(f))
  for(const [id,pisos] of JSON.parse(gunzipSync(await leer(dir+f)))[1])if(pisos>=7){torres++;if(!conocidas.has(id>>>0))faltan++}
 assert.ok(faltan<torres*.002,`Faltan ${faltan} de ${torres} torres en el horizonte`)
 console.log({torres,faltan})
}
console.log({siluetasUrbanas:perfil.byteLength/13,bloques:perfilUrbano.length,liberadas})

// Casas lejanas: en lo plano no se pide nada; en el cerro se cargan, al bajar se ocultan y lejos se liberan.
const {createHash}=await import('node:crypto')
const conocidas=new Set()
for(const n of ['siluetas','siluetasMedias','urbana/perfil']){
 const v=new DataView(await binario(n));for(let k=9;k<v.byteLength;k+=13)conocidas.add(v.getUint32(k,true))
}
for(const [i,j,version] of lejosIndice){
 const crudo=await leer(`ciudad/lejos/${i}_${j}.bin`)
 assert.equal(createHash('sha1').update(crudo).digest('hex').slice(0,6),version)
 const b=gunzipSync(crudo);assert.equal(b.length%13,0)
 for(let k=0;k<b.length;k+=13){
  // El centro va redondeado a metros: puede caer justo en el borde del bloque.
  assert.ok(Math.abs(b.readInt16LE(k)-i*2048-1024)<=1024&&Math.abs(b.readInt16LE(k+2)-j*2048-1024)<=1024)
  const id=b.readUInt32LE(k+9)
  assert.ok(!conocidas.has(id),'Ningún edificio se dibuja dos veces')
  conocidas.add(id)
 }
}
const webp=await leer('ciudad/lejos/suelo.webp')
assert.equal(createHash('sha1').update(webp).digest('hex').slice(0,6),sueloLejos.version)
const pedidos=[],mundo=new T.Scene(),ojo={position:new T.Vector3(-3450,12,12330)}
let texturasLibres=0,visitas=0,entregarSuelo,fallarSuelo
const Carga=class{load(url,listo,progreso,fallo){
 assert.equal(url,'ciudad/lejos/suelo.webp?v='+sueloLejos.version)
 pedidos.push(url)
 const t=new T.Texture();t.addEventListener('dispose',()=>texturasLibres++)
 fallarSuelo=fallo
 entregarSuelo=()=>listo(t)
}}
const TT={...T,TextureLoader:Carga}
const suelo=new T.Mesh(new T.BufferGeometry(),new T.ShaderMaterial())
const ladera=(x,z)=>Math.hypot(x-1842,z+3903)<600?240:0
const ciudadAlta={revision:0,get activos(){visitas++;return activos}}
let cargado=false
let ahora=0
const red=new EventTarget()
red.navigator={onLine:true}
const mundial={globalThis:red,performance:{now:()=>ahora},T:TT,scene:mundo,topografia:()=>({malla:suelo,seleccionar(){}}),camera:ojo,lejana:ladera,
 binario:async n=>{pedidos.push(n);return n==='urbana/perfil'?perfil:binario(n)},perfilUrbano,lejosIndice,arbolesIndice}
const crear=montar(mundial)
const subir=crear(ciudadAlta)
const correr=async n=>{for(let k=0;k<n;k++){subir(0);await new Promise(setImmediate)}}
const deLejos=()=>pedidos.filter(p=>/lejos\/(-?\d|suelo)|arboles\//.test(p))
const casas=()=>mundo.children.filter(o=>o.name==='Casas lejanas')
await correr(40)
assert.equal(deLejos().length,0,'En lo plano no se descarga la lejanía')
// Esperar las lecturas reales del disco, no un número fijo de setImmediate.
const subirHastaVer=async()=>{
 ojo.position.set(1842,245,-3903)
 const requeridos=lejosIndice.filter(([i,j])=>Math.hypot(Math.max(0,Math.abs(1842-i*2048-1024)-1024),Math.max(0,Math.abs(-3903-j*2048-1024)-1024))<4600).length
 const inicio=performance.now()
 while(casas().length<requeridos&&performance.now()-inicio<10000){
  await correr(10);await new Promise(r=>setTimeout(r,1))
 }
 await correr(110)
 assert.equal(suelo.material.uniforms.aparece.value,0,'sin teñir la ciudad durante la descarga')
 entregarSuelo()
 await correr(110)
 assert.equal(casas().length,requeridos)
 assert.equal(suelo.material.uniforms.aparece.value,1)
}
await subirHastaVer()
visitas=0;ciudadAlta.revision++;subir(0);assert.equal(visitas,1)
assert.equal(suelo.material.uniforms.sueloLejano.value.isTexture,true)
assert.ok(casas().length>5&&casas().every(o=>o.visible))
assert.ok(casas().length<lejosIndice.length/2)
const cajas=casas().reduce((n,o)=>n+o.geometry.instanceCount,0),bloquesLejos=casas().length
ojo.position.set(1100,20,-3903);await correr(80)
assert.ok(casas().length&&casas().every(o=>!o.visible),'Al bajar dejan de dibujarse')
await correr(450)
assert.equal(texturasLibres,1)
assert.equal(suelo.material.uniforms.sueloLejano.value,null)
assert.equal(casas().length,0)
await subirHastaVer()
ojo.position.set(-9000,12,12000);await correr(3)
assert.equal(casas().length,0,'Lejos se liberan')
console.log({casasLejanas:cajas,bloquesLejos,descargas:deLejos().length})

// Fuera del celular el suelo con color queda fijo: se pide después de cargar, también en lo plano, y no se suelta.
pedidos.length=0;ojo.position.set(-3450,12,12330)
const fijo=crear(ciudadAlta,()=>cargado),andar=async n=>{for(let k=0;k<n;k++){fijo(0);await new Promise(setImmediate)}}
await andar(400)
assert.equal(deLejos().length,0,'No compite con la carga inicial')
cargado=true;await andar(300)
// Con la ciudad cargada, en lo plano llegan el suelo y sólo los bloques de casas y copas de alrededor.
await esperar(()=>malla(mundo,'Copas lejanas · tesela').some(o=>o.visible)&&malla(mundo,'Casas lejanas · tesela').some(o=>o.visible),()=>fijo(0))
assert.ok(pedidos.includes('ciudad/lejos/suelo.webp?v='+sueloLejos.version))
const vecinos=deLejos().filter(p=>!p.includes('suelo'))
assert.ok(vecinos.length>=2&&vecinos.length<=18,'Pocos bloques: '+vecinos.length)
assert.ok(casas().every(o=>!o.visible),'En lo plano se dibujan teselas, no bloques enteros')
for(const o of mundo.children)if(/tesela/.test(o.name)){assert.equal(o.layers.mask,1<<lejania.CAPA_LEJANA,'Fuera de los reflejos');assert.ok(o.geometry.boundingSphere.radius<700)}
// Al relevar todas las casas, la tesela dura hasta el último píxel del fundido.
{
 const teselas=malla(mundo,'Casas lejanas · tesela').filter(o=>o.visible),ids=[]
 for(const nombre of vecinos)if(nombre.startsWith('lejos/')){
  const d=new DataView(await binario(nombre))
  for(let k=9;k<d.byteLength;k+=13)ids.push(d.getUint32(k,true))
 }
 activos.set('-13_48',{d:{ids}});ciudadAlta.revision++;fijo(0,0)
 for(let i=0;i<4;i++)fijo(0,.1)
 fijo(0,.05)
 assert.ok(teselas.every(o=>o.visible),'A los 0,45 s el shader aún no ha terminado (0,45 × 2,222 < 1)')
 fijo(0,.01)
 assert.ok(teselas.every(o=>!o.visible),'Ninguna casa pendiente')
 activos.clear();ciudadAlta.revision++;fijo(0,0)
 assert.ok(teselas.every(o=>o.visible),'Al soltar la cuadra vuelven en el mismo cuadro')
}
// Las copas de una celda se retiran con su cuadra.
{
 const copa=malla(mundo,'Copas lejanas · tesela')[0],datos=copa.geometry.attributes.lugar,k=datos.offset/8,x=datos.data.array[datos.offset],z=datos.data.array[datos.offset+2]
 const cambio=copa.geometry.attributes.cambio.data.array,celda=Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
 activos.set(celda,{d:{ids:[]}});ciudadAlta.revision++;fijo(0);assert.ok(cambio[k]<0,'La copa '+celda+' se retira')
 activos.clear();ciudadAlta.revision++;fijo(0);assert.ok(cambio[k]>0)
}
pedidos.length=0
entregarSuelo();await andar(110)
assert.equal(suelo.material.uniforms.aparece.value,1)
const antesDeSoltar=texturasLibres
await andar(900)
assert.equal(texturasLibres,antesDeSoltar)
assert.equal(suelo.material.uniforms.aparece.value,1)

// Caída persistente en terreno plano. El reloj avanza sin esperas reales.
pedidos.length=0
const conFallo=crear(ciudadAlta,()=>true)
for(let i=0;i<50;i++)conFallo(0,.1)
const intentosEn=(ms,cantidad)=>{
 ahora=ms
 conFallo(0,.1)
 assert.equal(pedidos.filter(p=>p.includes('suelo')).length,cantidad,'Peticiones a los '+ms+' ms')
}
intentosEn(0,1)
fallarSuelo()
intentosEn(4999,1)
intentosEn(5000,2)
fallarSuelo()
intentosEn(14999,2)
intentosEn(15000,3)
fallarSuelo()
intentosEn(34999,3)
intentosEn(35000,4)
fallarSuelo()
intentosEn(600000,4)
assert.equal(suelo.material.uniforms.aparece.value,0)

// Una reconexión habilita otra serie. No duplica la petición en curso.
red.navigator.onLine=false
intentosEn(700000,4)
red.navigator.onLine=true
red.dispatchEvent(new Event('online'))
intentosEn(700001,5)
intentosEn(750000,5)
fallarSuelo()
red.navigator.onLine=false
intentosEn(760000,5)
red.navigator.onLine=true
red.dispatchEvent(new Event('online'))
intentosEn(760001,6)
fallarSuelo()
intentosEn(765000,6)
intentosEn(765001,7)
entregarSuelo()
for(let i=0;i<20;i++)conFallo(0,.1)
assert.equal(suelo.material.uniforms.aparece.value,1)
intentosEn(1000000,7)

// Con la imagen abierta aparte y subida por franjas: se muestra sólo completa, no más tarde que antes, y tras perder los
// gráficos sin red se vuelve a pedir con los mismos intentos espaciados.
{
 const lienzo=new EventTarget(),escuchar=lienzo.addEventListener;let escuchas=0;lienzo.addEventListener=function(...a){escuchas++;return escuchar.apply(this,a)}
 const escena2=new T.Scene(),red2=new EventTarget(),malla2=new T.Mesh(new T.BufferGeometry(),new T.ShaderMaterial())
 red2.navigator={onLine:true}
 let ahora2=0,hay=true,peticiones=0,terminar=null,cerradas=0
 escena2.userData.subirImagen=(t,listo)=>{assert.deepEqual([t.flipY,t.anisotropy,t.colorSpace],[false,8,T.SRGBColorSpace]);terminar=listo;return true}
 const crear2=montar({globalThis:red2,performance:{now:()=>ahora2},scene:escena2,camera:{position:new T.Vector3(-3450,12,12330),layers:new T.Layers()},mobile:false,software:true,
  topografia:()=>({malla:malla2,seleccionar(){}}),renderer:{domElement:lienzo},binario:()=>new Promise(()=>{}),
  fetch:async()=>{peticiones++;if(!hay)throw Error('sin red');return {ok:true,blob:async()=>({})}},createImageBitmap:async()=>({width:1750,height:3350,close(){cerradas++;this.width=this.height=0}})})
 const cuadro=crear2({revision:0,activos:new Map()},()=>true),u=malla2.material.uniforms
 const correr=async(seg,paso=.05)=>{for(let q=0;q<seg;q+=paso){ahora2+=paso*1000;cuadro(0,paso);await new Promise(setImmediate)}}
 await correr(3);assert.equal(peticiones,0,'No compite con las primeras cuadras')
 await correr(.5);assert.equal(peticiones,1);assert.ok(terminar);assert.equal(u.sueloLejano.value,null,'A medio subir no se muestra')
 terminar(true);await correr(.1);assert.ok(u.sueloLejano.value);assert.equal(cerradas,1);assert.equal(u.aparece.value,0,'Aparece cuando siempre, a los cuatro segundos')
 await correr(3);assert.equal(u.aparece.value,1)
 const aviso=console.warn;console.warn=()=>{};hay=false;terminar=null
 lienzo.dispatchEvent(new Event('webglcontextrestored'))
 assert.equal(u.sueloLejano.value,null);await correr(4);assert.equal(peticiones,2,'Un intento, no uno por cuadro')
 await correr(3);assert.equal(peticiones,3)
 hay=true;red2.dispatchEvent(new Event('online'));await correr(.3);assert.equal(peticiones,4);terminar(true);await correr(3)
 assert.ok(u.sueloLejano.value);assert.equal(u.aparece.value,1);console.warn=aviso
 // En celular se suelta en lo plano y se vuelve a pedir en cada cerro: ninguna textura retirada deja su escucha puesta.
 const antes=escuchas,ojo2={position:new T.Vector3(-3450,12,12330),layers:new T.Layers()},malla3=new T.Mesh(new T.BufferGeometry(),new T.ShaderMaterial());let botadas=0
 const viajar=montar({globalThis:red2,performance:{now:()=>ahora2},scene:escena2,camera:ojo2,lejana:ladera,topografia:()=>({malla:malla3,seleccionar(){}}),renderer:{domElement:lienzo},
  binario:()=>new Promise(()=>{}),fetch:async()=>({ok:true,blob:async()=>({})}),createImageBitmap:async()=>({width:1750,height:3350,close(){this.width=this.height=0}})})({revision:0,activos:new Map()})
 const andar2=async seg=>{for(let q=0;q<seg;q+=.1){ahora2+=100;viajar(0,.1);await new Promise(setImmediate)}}
 for(let v=0;v<4;v++){
  terminar=null;ojo2.position.set(1842,252,-3903);await andar2(1);assert.ok(terminar,'En el cerro se pide');terminar(true);await andar2(.3)
  const t=malla3.material.uniforms.sueloLejano.value;assert.ok(t);t.addEventListener('dispose',()=>botadas++)
  ojo2.position.set(-3450,12,12330);await andar2(10);assert.equal(malla3.material.uniforms.sueloLejano.value,null)
 }
 assert.equal(botadas,4);assert.equal(escuchas,antes+1,'Una sola escucha por más viajes que haga')
}
