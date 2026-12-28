// node source/prueba_salsoteca.mjs
// La Clave por dentro: malla, colisiones, usos y altura; el esqueleto que baila;
// la cuenta del reto, y la visita con barra, DJ, baile, premio, salida y viaje.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {preparar} from './prueba_carga.mjs'
import {interiorCasa} from '../dist/casaInterior.js'
import {reto,PREMIOS} from '../dist/retoBaile.js'
import {CANCIONES,tocadiscos} from '../dist/musicaSalsoteca.js'
import {bailarin,ESTILOS} from '../dist/baile.js'
import {tr} from '../dist/idioma.js'
import {arsenal,pesos} from '../dist/arsenal.js'
import {visita,atender,volverAlAnden} from '../dist/visita.js'
import {PISTA} from '../dist/interiorSalsoteca.js'
import ingles from '../dist/ingles.js'

globalThis.createImageBitmap??=async()=>({width:2048,height:512,close(){}})
globalThis.OffscreenCanvas??=class{getContext(){return {drawImage(){},getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})}}}
const {T,mats,scene,construirSector,cargar:cargarModulo,limpiar}=await preparar()
// personajes.js trae toda la calle: se cargan estos dos módulos con lo que usan.
const modulo=(nombre,deps,api)=>new Function(...Object.keys(deps),readFileSync(new URL(`../dist/${nombre}.js`,import.meta.url),'utf8')
 .replace(/^import .*$/gm,'').replace(/^export /gm,'').replace(/import\(/g,'importar(')+';return {'+api+'}')(...Object.values(deps))
const importar=async()=>{throw Error('sin red')} // sin personas descargadas la pista funciona igual, solo vacía
const gentePista=modulo('pistaSalsoteca',{bailarin,ESTILOS,reposo(){},PISTA,mobile:false,importar},'pista,OBSTACULOS')
const espera=ms=>new Promise(r=>setTimeout(r,ms))
try{
 // --- La cuenta del baile ---
 for(const [id,q] of Object.entries(CANCIONES)){
  assert.equal(q.pulsos%16,0,id);assert.ok(q.cada*60/q.ppm>.5&&q.cada*60/q.ppm<.8,'flechas muy juntas o muy lejos: '+id)
  const P=60/q.ppm,nuevo=()=>reto({desde:16,ppm:q.ppm,cada:q.cada,azar:(s=>()=>(s=s*16807%2147483647)/2147483647)(5)})
  const perfecto=nuevo()
  for(const n of perfecto.notas)assert.equal(perfecto.pulsar(n.lado,n.p+.03/P),'perfecto')
  assert.deepEqual([perfecto.nota,perfecto.mejor,perfecto.premio],[1,perfecto.notas.length,PREMIOS[0][1]])
  assert.equal(perfecto.avanzar(perfecto.fin-.1),false);assert.ok(perfecto.avanzar(perfecto.fin))
  const quieto=nuevo();assert.ok(quieto.avanzar(quieto.fin));assert.deepEqual([quieto.nota,quieto.premio],[0,0]);assert.ok(quieto.notas.every(n=>n.estado==='fallo'))
  // Tarde vale menos, muy tarde o en otro lado no vale, y oprimir de más corta la racha.
  const r=nuevo(),[a,b,c]=r.notas
  assert.equal(r.pulsar(a.lado,a.p+.14/P),'bien');assert.equal(r.pulsar(a.lado,a.p+.14/P),null);assert.equal(r.racha,0)
  assert.equal(r.pulsar((b.lado+1)%4,b.p),null);assert.equal(r.pulsar(c.lado,c.p+.25/P),null)
  // Oprimir todo sin parar no paga.
  const loco=nuevo();for(let p=0;p<loco.fin;p+=.1/P){for(let l=0;l<4;l++)if(Math.round(p*P*10)%6===l)loco.pulsar(l,p);loco.avanzar(p)}
  assert.equal(loco.premio,0)
 }
 // Sin sonido, o con el audio retenido por el navegador, la canción sigue contando.
 for(const c of [null,{state:'suspended',currentTime:0}]){const d=tocadiscos(()=>c);d.poner('salsa');for(let i=0;i<60;i++)d.actualizar(1/60);assert.ok(Math.abs(d.pulso-184/60)<1e-6)}

 // --- El esqueleto: pies en el piso y manos que se encuentran ---
 const {abrirPersona}=await import('../dist/modelosPersonas.js')
 const crudo=await readFile(new URL('../dist/calle/gente/mujer07.bin',import.meta.url)),bin=crudo[0]===31?gunzipSync(crudo):crudo,glb=abrirPersona(bin.buffer.slice(bin.byteOffset,bin.byteOffset+bin.byteLength))
 const largo=new DataView(glb).getUint32(12,true),nodos=JSON.parse(new TextDecoder().decode(new Uint8Array(glb,20,largo))).nodes,huesos=nodos.map(n=>{const o=new T.Bone();o.name=n.name??'';if(n.translation)o.position.fromArray(n.translation);return o})
 nodos.forEach((n,i)=>n.children?.forEach(h=>huesos[i].add(huesos[h])))
 const cuerpo=new T.Group();for(const o of huesos)if(!o.parent)cuerpo.add(o)
 const b=bailarin(T,cuerpo),hueso=n=>cuerpo.getObjectByName(n),v=new T.Vector3(),en=n=>hueso(n).getWorldPosition(v)
 cuerpo.updateMatrixWorld(true);const tobillo=en('Foot_L').y
 for(const [id,{ciclo}] of Object.entries(ESTILOS)){
  b.posar(0,id,1);let previo=null
  for(let p=0;p<=ciclo*2;p+=.05){
   const zm=.33+b.avance;b.brazos[0].meta.set(.28,1.1,zm);b.brazos[1].meta.set(-.28,1.1,zm);b.posar(p,id,1);cuerpo.updateMatrixWorld(true)
   const alto=['L','R'].map(s=>en('Foot_'+s).y-tobillo)
   assert.ok(Math.min(...alto)>-.02&&Math.min(...alto)<.02,`${id}: sin apoyo en ${p}`)
   for(const [k,s] of [[1,'L'],[-1,'R']])assert.ok(en('Hand_'+s).distanceTo(new T.Vector3(.28*k,1.1,zm))<.04,`${id}: la mano no llega en ${p}`)
   const h=en('Hips').clone();if(previo)assert.ok(h.distanceTo(previo)<.04,`${id}: salto en ${p}`);previo=h
  }
 }
 b.soltar();cuerpo.updateMatrixWorld(true);assert.ok(Math.abs(en('Foot_L').y-tobillo)<1e-5)

 // --- El local ---
 const altura=()=>8,camera=new T.PerspectiveCamera(),p={x:303,z:798,a:1,seat:null},piso={alojar(r){this.alojado=r},instalar(){this.alojar(null)}}
 let retrato=null,impedimento=null
 const jugador={reiniciar(){},retratar(f){retrato=f},figura:cuerpo},mundo={T,mats,scene,camera,altura,piso,jugador,puede:()=>impedimento}
 const casa=interiorCasa({...mundo,p}),c=await casa.cargar('salsoteca'),{plano,g}=c
 let triangulos=0
 for(const m of g.children){triangulos+=m.geometry.index.count/3;for(const a of Object.values(m.geometry.attributes))assert.ok(a.array.every(Number.isFinite))}
 assert.ok(triangulos<30000,`${triangulos} triángulos`)
 const {OBSTACULOS}=gentePista
 plano.solidos.push(...OBSTACULOS)
 casa.entrar(c)
 const {x,z}=g.position,choca=(u,v)=>piso.alojado.choca(x+u,z+v,.3)
 for(const [u,v] of [[6,1.4],[.8,5.3],[6,10],[2.6,8.9],[.4,3],[4.45,4.05],[7.85,7.15],[11.9,5]])assert.ok(choca(u,v),`atraviesa ${u},${v}`)
 assert.equal(choca(plano.retrato.u,plano.retrato.v),false)
 const paso=.1,vistos=new Set(),cola=[[plano.entrada.u,plano.entrada.v].map(n=>Math.round(n/paso))]
 while(cola.length){const [i,j]=cola.pop();if(vistos.has(i+'_'+j)||choca(i*paso,j*paso))continue;vistos.add(i+'_'+j);cola.push([i+1,j],[i-1,j],[i,j+1],[i,j-1])}
 for(const q of plano.usos){
  assert.ok(vistos.has(Math.round(q.u/paso)+'_'+Math.round(q.v/paso)),'sin paso: '+q.id)
  Object.assign(p,{x:x+q.u,z:z+q.v});assert.equal(casa.cercano().id,q.id);assert.ok(ingles[q.etiqueta],'sin traducir: '+q.etiqueta)
 }
 casa.salir(303,798,1);plano.solidos.length-=OBSTACULOS.length
 // Nada de alrededor llega a la altura del local.
 let cima=-Infinity;const {altura:relieve}=await cargarModulo('relieve'),suelo=relieve(x+plano.ancho/2,z+plano.fondo/2),punto=new T.Vector3()
 for(const id of ['1_3','1_4']){
  const sector=await construirSector(id,2)
  sector.updateMatrixWorld(true)
  sector.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const q=o.geometry.attributes.position;for(let i=0;i<q.count;i++){punto.fromBufferAttribute(q,i).applyMatrix4(o.matrixWorld);if(Math.abs(punto.x-x-6)<24&&Math.abs(punto.z-z-5)<24)cima=Math.max(cima,punto.y-suelo)}})
 }
 console.log(`${Math.round(triangulos)} triángulos en ${g.children.length} mallas · cima vecina ${cima.toFixed(1)} m`)
 assert.ok(Number.isFinite(cima),'no hay edificios que comparar');assert.ok(cima<plano.sitio.sobre-3,`un edificio llega a ${cima}`)

 // --- La visita ---
 const aviso=console.warn;console.warn=()=>{}
 const cajas=[],elemento=()=>{const o={style:{},addEventListener(t,f){o[t]=f},appendChild(){},hidden:false,clientWidth:0,clientHeight:0,
  getContext:()=>new Proxy({},{get:(t,k)=>k==='measureText'?()=>({width:10}):t[k]??(()=>{}),set:(t,k,v)=>(t[k]=v,true)}),getBoundingClientRect:()=>({left:0,width:400}),
  querySelector:()=>({}),querySelectorAll(s){const k=s.slice(6,-1);return [...String(o.innerHTML).matchAll(new RegExp(`data-${k}="(\\w+)"( disabled)?`,'g'))].map(m=>o[k+m[1]]={dataset:{[k]:m[1]}})}};cajas.push(o);return o}
 const clases=new Set(),teclas=[],doc=globalThis.document
 Object.assign(doc,{getElementById:()=>null,createElement:elemento});doc.head??={appendChild(){}};doc.body??={};doc.body.classList={add:c=>clases.add(c),remove:c=>clases.delete(c)}
 globalThis.addEventListener=(t,f)=>{if(t==='keydown')teclas.push(f)}
 const {salsoteca,CARTA}=modulo('salsoteca',{puntoMini(){},arsenal,pesos,tr,doble:a=>a,glifo:a=>a,visita,atender,volverAlAnden,CANCIONES,tocadiscos,reto,importar:async()=>gentePista},'salsoteca,CARTA')
 const cielo=new T.HemisphereLight(0x8899aa,0x554433,2.5);scene.add(cielo)
 let vida=50,abierto=null
 const gente={crear(q){const o={...q,g:new T.Group(),marca:{visible:true}};o.g.position.set(q.x,8,q.z);gente.q=o;return o}}
 const club=salsoteca({hud:{appendChild(){}},say(t){abierto=t},gente,curar:n=>vida=Math.min(100,vida+n),vida:()=>vida,contexto:()=>null,palanca:()=>({f:0,side:0}),p,mundo})
 const lienzo=cajas.at(-1),panel=cajas.at(-2),portero=gente.q,ir=id=>{const q=plano.usos.find(q=>q.id===id);Object.assign(p,{x:x+q.u,z:z+q.v})}
 const entrar=async()=>{Object.assign(p,{x:303,z:798,a:1});portero.alHablar();for(let i=0;i<300&&(!club.adentro||club.ocupado);i++)await espera(20);assert.ok(club.adentro)}
 const pasar=s=>{for(let i=0;i<s*50;i++)club.actualizar(.02)}
 club.actualizar(.02);assert.ok(scene.getObjectByName('Aviso de La Clave'))
 assert.equal(club.usar(),false)
 impedimento='No';portero.alHablar();assert.equal(club.adentro,false);assert.ok(abierto);impedimento=null
 await entrar();assert.equal(portero.cota,piso.alojado.y);pasar(.2)
 assert.notEqual(cielo.intensity,2.5)
 // Barra: cobra, cura y no vende si no cabe más.
 arsenal.sumar(20000);const plata=arsenal.plata
 ir('barra');assert.ok(club.usar()&&club.ocupado);for(const q of CARTA)assert.ok(ingles[q.nombre],q.nombre)
 panel.cosalulada.onclick();assert.deepEqual([vida,arsenal.plata],[80,plata-8000])
 vida=100;panel.cosaagua.onclick();assert.equal(arsenal.plata,plata-8000);club.usar();assert.equal(club.ocupado,false)
 // Baile completo con las teclas: paga una vez por canción.
 const oprimir=code=>{let tapada=false;for(const f of teclas)f({code,preventDefault(){},stopImmediatePropagation(){tapada=true}});return tapada}
 const CODIGOS=['ArrowLeft','KeyS','ArrowUp','KeyD'],bailar=()=>{for(let i=0;i<4000&&!club.baile.final;i++){const n=club.baile.reto.notas.find(n=>!n.estado);if(n&&n.p-club.disco.pulso<.05)assert.ok(oprimir(CODIGOS[n.lado]));club.actualizar(.02)}return club.baile.final}
 assert.equal(oprimir('KeyW'),false)
 const antes=arsenal.plata;ir('bailar');club.usar();assert.ok(retrato&&clases.has('bailando')&&!lienzo.hidden)
 Object.assign(p,{x:x+plano.retrato.u,z:z+plano.retrato.v})
 let fin=bailar();assert.deepEqual([fin.nota,fin.pago,arsenal.plata-antes],[1,8000,8000]);assert.equal(clases.has('bailando'),false);assert.equal(oprimir('KeyW'),false)
 panel.otra1.onclick();fin=bailar();assert.deepEqual([fin.pago,fin.repetida,arsenal.plata-antes],[0,true,8000])
 club.usar();assert.equal(retrato,null);assert.equal(club.ocupado,false)
 // El DJ cambia de ritmo y esa canción paga aparte.
 ir('dj');club.usar();panel.cancioncumbia.onclick();assert.equal(club.disco.id,'cumbia');club.usar()
 ir('bailar');club.usar();Object.assign(p,{x:x+plano.retrato.u,z:z+plano.retrato.v});fin=bailar();assert.equal(fin.pago,8000);club.usar()
 // Salida: mismo andén, luz y portero como estaban.
 ir('puerta');club.usar();await espera(500)
 assert.equal(club.adentro,false);assert.deepEqual([p.x,p.z],[303,798]);assert.equal(cielo.intensity,2.5);assert.equal(portero.cota,null);assert.ok(portero.marca.visible)
 // Un viaje en pleno baile.
 await entrar();ir('bailar');club.usar();pasar(.5);club.cancelar();piso.instalar();club.actualizar(.02)
 assert.equal(club.adentro||club.ocupado,false);assert.equal(retrato,null);assert.equal(clases.size,0);assert.equal(cielo.intensity,2.5)
 console.warn=aviso
 console.log('La Clave: recorrido, pasos, reto, barra, DJ, premio, salida y viaje correctos.')
}finally{await limpiar()}
