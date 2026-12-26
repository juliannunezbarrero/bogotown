// node source/prueba_modelo_avioneta.mjs
// El modelo publicado en dist/avioneta, armado con three de verdad y sin
// rasterizar: medidas, ruedas, caras, vista libre, partes móviles y costo.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import * as T from '../dist/three.module.min.js'
import {PLANO,ANCHO,ALTO} from '../dist/instrumentosAvioneta.js'
import {oclusion} from './avioneta/oclusion.mjs'
// Red y navegador mínimos: se recorre la carga real, con su descompresión.
const pedidos=[],carpeta=new URL('../dist/avioneta/',import.meta.url)
globalThis.fetch=async u=>{const n=new URL(u).pathname.split('/').pop();pedidos.push(n);return new Response(readFileSync(new URL(n,carpeta)))}
globalThis.createImageBitmap=async(b,o)=>{assert.equal(o.imageOrientation,'flipY');assert.ok(b.size>1000);return {width:1024,height:1024}}
const {modeloAvioneta,decodificar,usarRecursos}=await import('../dist/modeloAvioneta.js')
assert.deepEqual(pedidos.sort(),['ala.webp','cabina.webp','casco.webp','modelo.bin'])
const gradiente=()=>({addColorStop(){}}),textos=[]
globalThis.document={createElement:()=>({getContext(){
 return new Proxy({canvas:this,createRadialGradient:gradiente,createLinearGradient:gradiente,fillText:t=>textos.push(String(t))},{get:(c,k)=>c[k]??(()=>{})})
}})}
const fuenteModelo=readFileSync(new URL('../dist/modeloAvioneta.js',import.meta.url),'utf8')
// La huella renueva la caché del navegador: debe ser la de los archivos.
const h=createHash('sha256');for(const n of ['modelo.bin','casco.webp','ala.webp','cabina.webp'])h.update(readFileSync(new URL(n,carpeta)))
assert.ok(fuenteModelo.includes(`HUELLA='${h.digest('hex').slice(0,10)}'`),'Regenerar: node source/avioneta/generar.mjs')

// Al importar ya quedó cargada. Sin red vuela un cuerpo sencillo con la misma interfaz.
{let n=0;modeloAvioneta(T).g.traverse(o=>{if(o.isMesh)n++});assert.ok(n>30)}
{
 usarRecursos(null)
 const m=modeloAvioneta(T);let n=0;m.g.traverse(o=>{if(o.isMesh)n++})
 assert.ok(n>=1&&n<=2);m.animar(.1,{alabeo:1,cabeceo:1,timon:1},165,39,false);m.pintarCabina({});assert.ok(m.silueta.geometry.index.count/3<500)
}
const crudo=gunzipSync(readFileSync(new URL('modelo.bin',carpeta))),datos=crudo.buffer.slice(crudo.byteOffset,crudo.byteOffset+crudo.byteLength)
const turnos=[];{const s=globalThis.setTimeout;let a=performance.now();globalThis.setTimeout=(f,t,...r)=>{turnos.push(performance.now()-a);return s(()=>{a=performance.now();f()},t,...r)}
 usarRecursos({malla:await decodificar(datos),laminas:Object.fromEntries(['casco','ala','cabina'].map(n=>[n,{width:1024,height:1024}]))});turnos.push(performance.now()-a);globalThis.setTimeout=s}
const tiempos=[];let modelo
for(let k=0;k<5;k++){const t=performance.now();modelo=modeloAvioneta(T,{env:new T.CubeTexture(),sonda:{value:1}});tiempos.push(performance.now()-t)}
const {g,piloto,animar,pintarCabina,silueta}=modelo
assert.ok(Math.min(...tiempos)<12,'Armarla en marcha no puede dar un tirón: '+tiempos.map(t=>t.toFixed(1)))
assert.ok(Math.max(...turnos)<60)

// Presupuesto por nivel y materiales.
const lod=g.children.find(o=>o.isLOD),[cerca,lejos]=lod.levels.map(l=>l.object)
const camara=new T.PerspectiveCamera();g.updateMatrixWorld()
const contar=d=>{camara.position.set(0,2,d);camara.updateMatrixWorld();lod.update(camara);const r={llamadas:0,triangulos:0,materiales:new Set(),texturas:new Set()}
 g.traverseVisible(o=>{if(!o.isMesh)return;r.llamadas++;r.triangulos+=o.geometry.index.count/3;r.materiales.add(o.material);if(o.material.map)r.texturas.add(o.material.map)});return r}
animar(.02,{alabeo:0,cabeceo:0,timon:0},0,0,true)
const a=contar(10),b=contar(120)
assert.ok(cerca!==lejos&&a.triangulos>40000&&a.triangulos<=63000,'cerca '+a.triangulos);assert.ok(b.triangulos<4000,'lejos '+b.triangulos)
assert.ok(a.llamadas<=41,'llamadas '+a.llamadas);assert.ok(b.llamadas<=12);assert.ok(a.materiales.size<=8)
for(const m of b.materiales)assert.ok(a.materiales.has(m))
assert.ok([...a.materiales].every(m=>!m.envMap||b.materiales.has(m)),'De lejos ya se usan todos los programas con reflejo')
g.traverse(o=>{
 if(!o.isMesh)return
 assert.equal(o.castShadow,false,'No proyectar el avión en el mapa estático')
 if(o.material.isMeshPhongMaterial)assert.ok(o.receiveShadow)
 for(const n of ['position','normal','color','uv']){const q=o.geometry.attributes[n];if(q)assert.ok(q.array.every(Number.isFinite),n)}
})
let bytes=0
for(const t of a.texturas){
 assert.equal(t.colorSpace,T.SRGBColorSpace);assert.ok(t.image.width<=1024&&t.image.height<=1024)
 bytes+=t.image.width*t.image.height*4*(t.generateMipmaps?4/3:1)
}
assert.ok(bytes<19*1024**2)

// Medidas que usan la física, los choques y el suavizado (centro z=1, ±4,1).
const medir=o=>{g.updateMatrixWorld(true);return new T.Box3().setFromObject(o,true)}
const nodo=n=>g.getObjectByName(n),caja=medir(cerca)
assert.ok(caja.min.y>-.002&&caja.min.y<.003,'suelo '+caja.min.y)
for(const [n,z,r] of [['ruedas',.15,.20],['ruedaN',-1.72,.175]]){const q=medir(nodo(n));assert.ok(Math.abs(q.min.y)<.002,n+' en el suelo');assert.ok(Math.abs((q.min.z+q.max.z)/2-z)<.01);assert.ok(Math.abs(q.max.y-2*r)<.01)}
assert.ok(Math.abs(medir(nodo('ruedas')).max.x-1.35)<.04)
assert.ok(caja.max.x>5.4&&caja.max.x<5.56&&caja.min.x<-5.4&&caja.min.x>-5.56);assert.ok(caja.max.z<5.12&&caja.max.z>4.7);assert.ok(medir(g).min.z>-3.12);assert.ok(caja.max.y<2.9)
const lejana=medir(lejos);for(const e of ['x','y','z'])for(const k of ['min','max'])if(!(e==='z'&&k==='min'))assert.ok(Math.abs(lejana[k][e]-caja[k][e])<.13,`silueta lejana ${k}.${e}`)

// Las caras miran hacia donde dicen sus normales.
const soporte=[],duenos=[];let mal=0,total=0
const A=new T.Vector3(),B=new T.Vector3(),C=new T.Vector3(),n1=new T.Vector3(),n2=new T.Vector3()
g.traverse(o=>{
 if(!o.isMesh||o.geometry.type==='CircleGeometry')return
 const p=o.geometry.attributes.position,q=o.geometry.attributes.normal,ix=o.geometry.index.array;let dentro=o,lejano=false;while(dentro){if(dentro===lejos)lejano=true;dentro=dentro.parent}
 for(let i=0;i<ix.length;i+=3){
  A.fromBufferAttribute(p,ix[i]);B.fromBufferAttribute(p,ix[i+1]);C.fromBufferAttribute(p,ix[i+2]);n1.subVectors(B,A).cross(C.clone().sub(A));const s=n1.length();if(s<1e-7)continue
  n2.set(0,0,0);for(let k=0;k<3;k++)n2.add(A.clone().fromBufferAttribute(q,ix[i+k]))
  total++;if(n1.dot(n2)<0)mal++
  if(!lejano&&o.name!=='vidrio'&&!nodo('palas').children.includes(o)){let r=o;for(;r&&r!==piloto;)r=r.parent;if(r!==piloto){A.fromBufferAttribute(p,ix[i]).applyMatrix4(o.matrixWorld);B.applyMatrix4(o.matrixWorld);C.applyMatrix4(o.matrixWorld);soporte.push(...A,...B,...C);duenos.push(o.parent.name+' '+o.name)}}
 }
})
assert.ok(mal/total<.004,`caras contra su normal: ${mal} de ${total}`)
// Desde la silla se ven la pista y los costados. La hélice se borra al girar.
const {rayo}=oclusion(Float32Array.from(soporte)),ojo=[-.27,1.80,-.06],G=Math.PI/180
const libre=(yaw,pitch)=>{const c=Math.cos(pitch*G);return rayo(...ojo,Math.sin(yaw*G)*c,Math.sin(pitch*G),-Math.cos(yaw*G)*c,30)>=30}
let tapados=0;for(let y=-14;y<=26;y+=2)for(let p=-4;p<=12;p+=2)if(!libre(y,p)&&!(p>=8&&y>=10))tapados++
assert.ok(tapados<=6,'rayos tapados al frente: '+tapados)
assert.ok(libre(-75,-12)&&libre(-62,-5),'La ventana del piloto deja ver el suelo')
// Los relojes quedan a la vista bajo la visera y sobre el yugo.
for(const x of [-.36,-.27,-.18,-.09])for(const y of [1.55,1.42]){const z=-.815+(1.60-y)*.092,d=[x-ojo[0],y-ojo[1],z-ojo[2]],l=Math.hypot(...d);assert.ok(rayo(...ojo,...d.map(v=>v/l),5)>l-.03,`reloj tapado en ${x},${y}`)}
assert.ok(Math.abs(ANCHO/ALTO-(PLANO.x[1]-PLANO.x[0])/(PLANO.y[1]-PLANO.y[0]))<.02)

// Partes móviles, con el sentido de cada mando.
const punta=(n,p)=>{g.updateMatrixWorld(true);return nodo(n).localToWorld(new T.Vector3(...p))}
const quieto={alabeo:0,cabeceo:0,timon:0},mover=(m,tierra=false)=>{for(let k=0;k<60;k++)animar(.03,m,0,0,tierra)}
mover(quieto);const r={i:punta('aleronI',[0,0,.3]),d:punta('aleronD',[0,0,.3]),e:punta('elevador',[0,0,.3]),t:punta('timon',[0,0,.3]),y:nodo('yugoI').position.z}
mover({alabeo:1,cabeceo:1,timon:1},true)
assert.ok(punta('aleronD',[0,0,.3]).y>r.d.y+.05&&punta('aleronI',[0,0,.3]).y<r.i.y-.05,'A la derecha sube el alerón derecho')
assert.ok(punta('elevador',[0,0,.3]).y>r.e.y+.05,'Tirar del mando sube el elevador');assert.ok(punta('timon',[0,0,.3]).x>r.t.x+.05)
assert.ok(nodo('yugoI').rotation.z<-.8&&nodo('yugoD').rotation.z<-.8&&nodo('yugoI').position.z>r.y+.03);assert.ok(nodo('nariz').rotation.y<-.3)
assert.ok(nodo('pedalD').position.z<-.03&&nodo('pedalI').position.z>.03)
// Las manos siguen al yugo y los brazos llegan a ellas sin estirarse.
for(const m of [{alabeo:1,cabeceo:-1,timon:0},{alabeo:-1,cabeceo:1,timon:0},{alabeo:0,cabeceo:-1,timon:0}]){
 mover(m);assert.ok(nodo('manos').position.distanceTo(nodo('yugoI').position)<1e-6)
 for(const [n,l] of [['I',-1],['D',1]]){const mu=punta('antebrazo'+n,[0,.272,0]),co=punta('antebrazo'+n,[0,0,0]),ma=punta('manos',[l*.150,.052,.066]),h=punta('brazo'+n,[0,.290,0]);assert.ok(h.distanceTo(co)<.004,'codo');assert.ok(mu.distanceTo(ma)<.035,'muñeca '+n+' '+mu.distanceTo(ma))}
}
const giro=()=>nodo('palas').parent.parent.rotation.z,g0=giro();animar(.01,quieto,165,0,false);assert.ok(giro()<g0,'La hélice gira a la derecha vista desde la silla')
animar(.1,quieto,165,20,true);assert.ok(Math.abs(nodo('ruedas').quaternion.x)>.01)
pintarCabina({vel:80,alt:9000,suelo:200,vario:300,rumbo:90,cabeceo:.1,alabeo:.2,gas:1,mandos:quieto});const adentro=nodo('gas').position.z
pintarCabina({vel:80,alt:9000,suelo:200,vario:300,rumbo:90,cabeceo:.1,alabeo:.2,gas:0,mandos:quieto});assert.ok(nodo('gas').position.z>adentro+.02,'La perilla sale al quitar gas')
assert.ok(textos.includes('FL090')&&textos.includes('090°')&&textos.includes('080 kt'));assert.ok(Math.abs(nodo('brujula').rotation.y-Math.PI/2)<1e-6)
piloto.visible=false;animar(.02,quieto,0,0,true)

// Ciclo completo: subir, cambiar de vista, volar, estrellarse y volver a la pista.
{
 const {crear}=await import('../dist/avioneta.js')
 const nada=()=>{},elemento=()=>({style:{},append:nada,getContext:()=>new Proxy({createRadialGradient:gradiente,createLinearGradient:gradiente},{get:(c,k)=>c[k]??nada,set:()=>true})})
 globalThis.document={createElement:elemento,head:{appendChild:nada}};globalThis.window={devicePixelRatio:1}
 const escena=new T.Scene(),camera=new T.PerspectiveCamera(71,1.7,.085,26000),p={x:0,z:0,aim:0,pitch:0};let causa=null,volvio=0,muro=null
 const v=crear({T,scene:escena,camera,p,altura:()=>5,pendiente:()=>0,cargarPagina:async()=>{},enMapa:()=>false,say:nada,alSiniestro:()=>volvio++,alEstrellarse:c=>{causa=c},choca:e=>muro!==null&&(muro.z-e.z)*muro.s>-2.6,hud:{append:nada},invalidar:nada,mats:null,audio:()=>null})
 const c=v.c,obj=c.obj,figura=[];obj.traverse(o=>{if(o.isGroup&&o.children.some(h=>h.name==='manos'))figura.push(o)});assert.equal(figura.length,1)
 const cuadro=k=>{c.leer(k);c.paso(1/60);c.camara(1/60);v.actualizar(1/60)}
 c.subir();cuadro({});assert.ok(figura[0].visible);c.cambiarVista();cuadro({});assert.ok(!figura[0].visible,'En cabina no estorba el piloto');assert.ok(Math.abs(camera.position.y+5-(c.e.y+1.80))<.05)
 c.cambiarVista();cuadro({});c.cambiarVista();cuadro({});assert.ok(figura[0].visible)
 for(let k=0;k<60*75;k++)cuadro({KeyW:true,ArrowDown:c.e.tierra?c.e.u>33:c.e.cabeceo<.12})
 assert.ok(c.nivel>30,'vuela: '+c.nivel)
 for(let k=0;k<60*40&&!causa;k++)cuadro({ArrowUp:true})
 assert.ok(causa&&!obj.visible,'La explosión la oculta');v.reponer();c.subir();cuadro({});assert.ok(obj.visible&&c.e.tierra&&c.vista===0)
 assert.ok(c.obj.matrixWorld.elements.every(Number.isFinite))
 // Rodando contra un muro: despacio rebota y sigue entero; a más de 8 m/s se estrella.
 for(const [lejos,vivo] of [[14,true],[160,false]]){
  causa=null;v.reponer([0,0,0]);c.subir();muro={z:-lejos,s:1};let tope=0
  for(let k=0;k<60*40&&!causa;k++){cuadro({KeyW:true});tope=Math.min(tope,c.e.z)}
  assert.ok(tope>=-lejos+1,`no atraviesa el muro a ${lejos} m: llegó a ${tope}`)
  assert.equal(!causa,vivo,`muro a ${lejos} m: ${causa}`);if(vivo)assert.ok(obj.visible&&c.e.tierra)
 }
 // Si la cuadra cargó con el avión ya metido en algo, puede salir.
 causa=null;v.reponer([0,0,0]);c.subir();muro={z:5,s:1};for(let k=0;k<60*12;k++)cuadro({KeyW:true});assert.ok(!causa&&c.e.z<-20,'sale de donde apareció')
}

// La sombra móvil usa una silueta cerrada por dentro de la chapa.
assert.ok(silueta.geometry.index.count/3<500);assert.equal(silueta.matrixWorld,g.matrixWorld)
silueta.geometry.computeBoundingBox();const s=silueta.geometry.boundingBox
assert.ok(s.max.x<=caja.max.x&&s.max.x>5.2&&s.min.z>-2.72&&s.max.z<caja.max.z&&s.max.z>4.7&&s.min.y>=0)
g.position.set(20,17,-2);g.updateMatrixWorld();assert.equal(silueta.matrixWorld.elements[13],17)
console.log({cerca:{llamadas:a.llamadas,triangulos:a.triangulos},lejos:{llamadas:b.llamadas,triangulos:b.triangulos},MiB:+(bytes/1024**2).toFixed(1),armadoMs:tiempos.map(t=>+t.toFixed(1)),turnosMs:turnos.map(t=>+t.toFixed(1)),carasMal:mal+'/'+total,tapados})

{
// El mapa cercano se suspende y el lejano sigue. Un cambio de hora en
// vuelo debe orientar la luz sin volver a dibujar el mapa de la ciudad.

const fuente=readFileSync(new URL('../dist/render.js',import.meta.url),'utf8')
const sun=new T.DirectionalLight(),reloj={rumbo:new T.Vector3(1,0,0)}
let recargas=0
const lejos={lejana:{ajuste:{value:[1]},caja:{value:[0,0,0,1]}},rehacer(){recargas++}}
const renderer={shadowMap:{needsUpdate:true}}
const cambiar=new Function('T','sun','sh','reloj','lejos','renderer','last',
 fuente.slice(fuente.indexOf('let alto=false'),fuente.indexOf('function dibujarCuadro('))+
 ';return h=>{sombrasDeVuelo(h);return alto}')(T,sun,sun.shadow,reloj,lejos,renderer,new T.Vector3())
assert.equal(cambiar(20),false)
assert.equal(sun.shadow.intensity,1)
assert.equal(cambiar(60),false)
assert.ok(sun.shadow.intensity>0&&sun.shadow.intensity<1)
assert.equal(cambiar(75),true)
assert.equal(sun.shadow.autoUpdate,false)
assert.equal(sun.shadow.needsUpdate,false)
assert.equal(lejos.lejana.ajuste.value[0],1)
assert.equal(lejos.lejana.caja.value[3],1)
assert.match(fuente,/^ if\(solMovil\.lejos\)\{.*lejos\.actualizar\(\)\}$/m,'la sombra lejana no se rehace en vuelo')
reloj.rumbo.set(0,1,0)
renderer.shadowMap.needsUpdate=true
assert.equal(cambiar(60),true)
assert.equal(sun.shadow.intensity,0)
assert.equal(sun.position.y,137)
assert.equal(renderer.shadowMap.needsUpdate,false)
assert.equal(cambiar(54),false)
assert.equal(cambiar(0),false)
assert.equal(recargas,0)
assert.equal(sun.shadow.autoUpdate,true)
assert.equal(sun.shadow.needsUpdate,true)
assert.equal(sun.shadow.intensity,1)
// Al apagarse el cercano, el lejano ocupa su lugar en los dos sombreadores. Si no, queda un hueco al sol alrededor de la cámara.
for(const f of ['sombras','sombraLejana'])assert.ok(readFileSync(new URL(`../dist/${f}.js`,import.meta.url),'utf8').includes('(1.-directionalLightShadow.shadowIntensity)*ajusteLejano.x'),f)
}
