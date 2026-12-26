import {perfilUrbano} from './perfilUrbano.js'
// Relieve en coordenadas del mundo. Los cerros conservan norte, oclusión, escala y paralaje.
import {lejosIndice,sueloLejos} from './lejosIndice.js'
import {arbolesIndice} from './arbolesIndice.js'
import {selloColores} from './lejosColores.js'
import {aspectoEdificio} from './edificios.js'
import {torresLejanas,relevados} from './torresLejanas.js'
import {material,lote,repartir,copas,quedanCasas,CAPA_LEJANA} from './lejania.js'
import {ortoAerea,ortoGLSL,verdorGLSL} from './ortoAerea.js'
import {fachadasLejanas,material as materialFachada} from './fachadasLejanas.js'
import {torresReales} from './torresReales.js'
import {topografia} from './topografia.js'
import {T,scene,camera,software,mobile,renderer,enVuelo,mats} from './render.js'
import {fondo,binario,lejana} from './relieve.js'
import {sombraNubesGLSL,uniformesNubes} from './nubes.js'
import {aireSimpleGLSL,luzAire,brumaEnAltura} from './atmosfera.js'
import {sombraCerrosGLSL,uniformsCerros} from './sombraCerros.js'
const frag=sombraNubesGLSL+sombraCerrosGLSL+aireSimpleGLSL+ortoGLSL+verdorGLSL+`
 varying vec3 mundo;
 varying vec3 normalCerro;
 uniform float noche;
 uniform sampler2D sueloLejano;
 uniform vec4 cajaSuelo;
 uniform float aparece;
 #ifdef VUELO
 uniform float enVuelo;
 uniform sampler2D cuadras;
 #endif
 void main(){
  float d=distance(mundo.xz,cameraPosition.xz);
  // Desde el aire, esta retícula de 48 m asoma sobre las calles ya montadas.
  // A pie, el suelo de las cuadras deja de pintarse a 525 m de la cámara (render.js); en vuelo llega hasta
  // la última cuadra armada, y de ahí en adelante sigue la foto aérea.
  #ifdef VUELO
  // En los bordes del mapa hay sectores sin malla. Conservar el relieve
  // de respaldo si la cuadra todavía no está publicada.
  if(enVuelo>.5){
   bool puesta=d<1450.&&texture2D(cuadras,(mundo.xz+vec2(128.,243.))/4096.).r>.5;
   #ifdef FUNDIDO
   // La segunda capa: la foto aérea sobre las cuadras ya puestas, cada vez más transparente al acercarse.
   if(!puesta||d<600.)discard;
   #else
   if(puesta)discard;
   #endif
  }else
  #endif
  if(d<215.)discard;
  // El relieve de la terminal sigue hasta 24 km. La bruma de la
  // ciudad ya se encarga del suelo plano por debajo de los cerros.
  if(d>21500.&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<smoothstep(21500.,23500.,d))discard;
  vec3 n=normalize(normalCerro);
  // El campo de las nubes sirve de monte: lomas, rodales y copas. Los mips
  // apagan cada escala cuando deja de distinguirse.
  vec2 st=mundo.xz+vec2(.37,.58)*mundo.y;
  vec3 loma=texture2D(campoNubes,st*(1./2900.)).rgb;
  vec3 rodal=texture2D(campoNubes,mat2(.8,.6,-.6,.8)*st*(1./610.)).rgb;
  vec2 fino=mat2(.6,-.8,.8,.6)*st*(1./173.);
  vec3 copa=texture2D(campoNubes,fino).rgb;
  // Relieve de las copas: la diferencia hacia el sol alumbra un lado y
  // oscurece el otro sin otra malla.
  float contra=texture2D(campoNubes,fino+normalize(rumboSol.xz+1e-4)*.021).r;
  float v=loma.r*.46+rodal.g*.33+copa.r*.21;
  float selva=smoothstep(24.,96.,mundo.y+v*54.-17.);
  float ladera=1.-n.y;
  vec3 monte=mix(vec3(.015,.034,.007),vec3(.047,.078,.015),smoothstep(.30,.70,v));
  // Eucalipto y pino más oscuros y azulados que el matorral nativo.
  monte=mix(monte,vec3(.015,.034,.013),smoothstep(.54,.74,rodal.b));
  monte=mix(monte,vec3(.050,.055,.021),smoothstep(.62,.84,loma.g+.75*(rodal.r-.5))*.6);
  // Arenisca y tierra en los cortes empinados.
  monte=mix(monte,vec3(.10,.085,.06),smoothstep(.24,.42,ladera+.20*(rodal.r-.5)+.14*(copa.g-.5))*smoothstep(.56,.80,rodal.b*.5+copa.r*.5)*.6);
  vec3 plano=mix(vec3(.095,.125,.05),vec3(.045,.072,.032),smoothstep(.34,.62,v));
  vec2 uv=(mundo.xz-cajaSuelo.xy)/cajaSuelo.zw;
  if(aparece>0.&&all(greaterThan(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.)))){
   vec4 suelo=texture2D(sueloLejano,uv);
   // El mapa pinta de un verde claro y parejo todo lo que no es calle ni
   // techo. En la ladera manda el monte; vías y techos sí se conservan.
   float verdor=smoothstep(-.004,.035,suelo.g-max(suelo.r,suelo.b));
   plano=mix(plano,suelo.rgb*mix(vec3(.62),vec3(.50,.55,.42),verdor),suelo.a*aparece);
   selva*=1.-suelo.a*aparece*.8*(1.-verdor);
  }
  // En vuelo, la foto aérea manda en lo plano y en los barrios de ladera. El bosque conserva su monte.
  vec4 foto=ortoEn(mundo.xz);
  if(foto.a>0.)foto.a*=1.-smoothstep(26.,64.,mundo.y)*ortoVerdor(mundo.xz);
  plano=mix(plano,foto.rgb,foto.a);selva*=1.-foto.a;
  float relieve=((copa.r-contra)*1.5+(rodal.r-texture2D(campoNubes,mat2(.8,.6,-.6,.8)*(st+rumboSol.xz*16.)*(1./610.)).r)*1.1)*selva;
  float sol=max(0.,dot(n,rumboSol)+relieve*(.3+dot(n,rumboSol)))*pasoSolar(mundo)*solCerros(mundo);
  // Entre copas y rodales hay sombra propia, también con el sol alto.
  sol*=mix(1.,.26+.80*smoothstep(.22,.72,copa.r*.62+rodal.r*.38),selva);
  // Las cañadas reciben menos cielo.
  float abierto=(.62+.38*n.y)*(1.-.45*selva*(1.-smoothstep(.2,.62,copa.r*.6+rodal.r*.4)));
  vec3 color=mix(plano,monte,selva)*(solAire*sol+cieloAire*abierto)*.3183;
  gl_FragColor=vec4(aireSimple(color,d),1.);
  #ifdef FUNDIDO
  gl_FragColor.a=smoothstep(600.,980.,d);
  #endif
 }`
// sueloFijo() dice si el color del suelo lejano va también en lo plano. En el celular no: son unos 30 MiB.
// alturaVuelo() da los metros sobre el suelo de quien vuela, o 0. Desde ahí se ve como desde un mirador.
export function cerros(ciudad,sueloFijo=()=>false,alturaVuelo=null){
 // Lo leen también los pavimentos de los aeródromos (ladoAire.js).
 mats.enVuelo=enVuelo
 const luz={value:0},orto=ortoAerea(T,renderer,mobile||software||!alturaVuelo)
 const solEscena={value:scene.userData?.reloj?.rumbo||new T.Vector3(0,1,0)}
 const relieve=topografia(T,fondo,luz,alturaVuelo?'#define VUELO\n'+frag:frag,solEscena)
 // Vista abierta: cuánto queda la ciudad por debajo del terreno donde está la cámara.
 // En lo plano, dist/ciudad/lejos sólo cubre la franja que sigue a las cuadras cargadas.
 const aparece={value:0},alcance={value:2850}
 const sueloLejano={value:null},tinte={value:0}
 const celdas=alturaVuelo?new Uint8Array(256):null,cuadras={value:celdas&&new T.DataTexture(celdas,16,16,T.RedFormat)}
 if(celdas){cuadras.value.wrapS=cuadras.value.wrapT=T.RepeatWrapping;cuadras.value.needsUpdate=true}
 if(relieve.malla.material)Object.assign(relieve.malla.material.uniforms,orto.uniformes,uniformesNubes,uniformsCerros,luzAire,{aparece:tinte,enVuelo,cuadras,sueloLejano,cajaSuelo:{value:new T.Vector4(...sueloLejos.caja)}})
 const fundido=alturaVuelo&&relieve.fundir?.()
 let poblado=false,abierta=false,pedir=false,pidiendoSuelo=false,enPlano=0,fijo=false,pronto=false,espera=0
 function desnivel(x,z){
  const h=lejana(x,z);let mayor=0
  for(let a=0;a<8;a++){
   const c=Math.cos(a*Math.PI/4),s=Math.sin(a*Math.PI/4)
   mayor=Math.max(mayor,h-(lejana(x+c*700,z+s*700)+lejana(x+c*1300,z+s*1300)+lejana(x+c*2100,z+s*2100))/3)
  }
  return mayor
 }
 const demorasSuelo=[5000,10000,20000]
 let fallosSuelo=0,proximoIntento=0
 function reiniciarIntentos(){
  fallosSuelo=0
  proximoIntento=0
 }
 function pedirSuelo(){
  if(sueloLejano.value||pidiendoSuelo||fallosSuelo>demorasSuelo.length)return
  if((proximoIntento&&performance.now()<proximoIntento)||globalThis.navigator?.onLine===false)return
  pidiendoSuelo=true
  const url='ciudad/lejos/suelo.webp?v='+sueloLejos.version
  const preparar=t=>{t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.anisotropy=8;return t}
  const listo=t=>{
   pidiendoSuelo=false
   reiniciarIntentos()
   globalThis.removeEventListener?.('online',reiniciarIntentos)
   if(!pedir&&!pronto){t.onUpdate?.();t.dispose();return}
   sueloLejano.value=preparar(t)
  },fallo=()=>{
   pidiendoSuelo=false
   const demora=demorasSuelo[fallosSuelo++]
   if(demora!==undefined)proximoIntento=performance.now()+demora
   // Tras agotar la serie, sólo una reconexión habilita nuevos intentos.
   globalThis.addEventListener?.('online',reiniciarIntentos,{once:true})
  }
  if(typeof createImageBitmap==='function'&&scene.userData.subirImagen)abrirSuelo(url,preparar).then(listo,fallo)
  else new T.TextureLoader().load(url,listo,undefined,fallo)
 }
 // Son 23 MB abierta. Una imagen de la página se descomprime y sube entera en el cuadro que la estrena: era el tirón más largo de
 // todos, 100 ms a los cuatro segundos de entrar. Así se abre fuera del hilo y sube por franjas; sólo se muestra ya completa.
 // Al terminar se suelta: si se pierden los gráficos se vuelve a pedir.
 async function abrirSuelo(url,preparar){
  const r=await fetch(url,mobile?undefined:{priority:'low'});if(!r.ok)throw Error('Suelo lejano '+r.status)
  const imagen=await createImageBitmap(await r.blob(),{premultiplyAlpha:'none',colorSpaceConversion:'none'}),t=preparar(new T.Texture(imagen))
  const cerrar=()=>{t.onUpdate=null;imagen.close()}
  await new Promise(seguir=>{
   if(scene.userData.subirImagen(t,bien=>{if(bien)cerrar();else t.onUpdate=cerrar;seguir()}))return
   t.onUpdate=cerrar;t.needsUpdate=true;seguir()
  })
  return t
 }
 // Una sola escucha para todas: en celular el suelo se suelta y se vuelve a pedir en cada viaje, y con una por textura se
 // quedaban todas en memoria. Ya cerrada, la imagen mide cero.
 renderer?.domElement?.addEventListener?.('webglcontextrestored',()=>{
  const t=sueloLejano.value
  if(t?.image&&!t.image.width){t.dispose();sueloLejano.value=null}
 })
 scene.add(relieve.malla)
 // El último nivel usa el mismo id catastral y paleta que el edificio cercano.
 // Mientras el polígono real esté en escena, se omite su volumen simplificado.
 let solicitada=false,medias=null
 const ahora={value:1},uno={value:1},franja={value:520},casasA={value:1250},casasF={value:260},copasA={value:1500},copasF={value:320}
 const comun={sombraNubesGLSL:sombraNubesGLSL+sombraCerrosGLSL,aireSimpleGLSL},luces={...orto.uniformes,...uniformesNubes,...uniformsCerros,...luzAire,ahora,noche:luz}
 const cubo=new T.BoxGeometry(),carta=new T.PlaneGeometry()
 // Sin la cara de abajo, que queda bajo tierra: un sexto menos de triángulos.
 cubo.setIndex([...cubo.index.array].filter((_,i)=>i<18||i>=24))
 // Tres materiales y un solo programa: enlazar uno en la carga sirve para los tres.
 const matTorres=material(T,{...comun,uniformes:{...luces,alcance,franja,visible:uno}})
 const casasV={value:0},matCasas=material(T,{...comun,uniformes:{...luces,alcance:casasA,franja:casasF,visible:casasV}})
 const matCopas=material(T,{...comun,arbol:1,uniformes:{...luces,alcance:copasA,franja:copasF,visible:uno}})
 camera.layers?.enable(CAPA_LEJANA)
 // Cada id lleva la lista de sus cajas (una torre con plataforma tiene dos) y cuántas cuadras lo dibujan.
 const porId=Array.from({length:64},()=>new Map()),bosques=new Map(),vistos=new Map()
 const torres=torresLejanas(T,lejana,aspectoEdificio,luz)
 scene.add(torres.malla)
 // Las torres del horizonte entran a la misma lista. Un predio puede estar en dos sectores: el último en salir la devuelve.
 {
  const cambio=new Float32Array(torres.activa.array.length).fill(.001),lote={cambio,marcar(i){torres.activa.array[i]=cambio[i]>0?1:0}}
  for(const [id,i] of torres.registro)porId[id&63].set(id>>>0,{lote,i,usos:0})
 }
 // Predios con lámina de fachada: sus cajas lisas quedan retiradas mientras esté montada.
 const conLamina=new Map(),CEDIDA=1000
 let revision=-1,colores=null
 const pedirColores=()=>colores??=binario('lejos/colores',selloColores).then(b=>{
  const d=new DataView(b),m=new Map()
  for(let k=0;k<d.byteLength;k+=23)m.set(d.getUint32(k,true),new Uint8Array(b,k+4,19))
  return m
 }).catch(e=>{console.warn(e);return new Map()})
 // Al llegar la cuadra, la caja se deshace por delante; al irse, vuelve en el acto.
 function alternar(id,oculta,seco){
  for(let e=porId[id&63].get(id>>>0);e;e=e.otra){
   e.usos=Math.max(0,e.usos+(oculta?1:-1))
   if(oculta?e.usos!==1:e.usos)continue
   e.lote.cambio[e.i]=oculta?seco?-.001:-ahora.value:.001
   e.lote.marcar(e.i)
  }
 }
 function alternarCopas(celda,oculta,seco){
  const [i,j]=celda.split('_').map(Number),bosque=bosques.get(Math.floor(i/8)+'_'+Math.floor(j/8)),tramo=bosque?.celdas.get(celda)
  if(!tramo?.[1])return
  bosque.cambio.fill(oculta?seco?-.001:-ahora.value:.001,tramo[0],tramo[0]+tramo[1]);bosque.marcar(tramo[0],tramo[1])
 }
 function revisar(){
  if(!ciudad||revision===ciudad.revision)return
  revision=ciudad.revision
  const activos=ciudad.activos
  if(alturaVuelo){
   celdas.fill(0)
   for(const s of activos.values())celdas[(s.j&15)*16+(s.i&15)]=255
   cuadras.value.needsUpdate=true
  }
  for(const [celda,ids] of vistos)if(!activos.has(celda)){
   vistos.delete(celda);for(const id of ids)alternar(id,false);alternarCopas(celda,false)
  }
  for(const [celda,s] of activos)if(!vistos.has(celda)){
   const ids=s.d.ids??s.d[1].map(p=>p[0])
   vistos.set(celda,ids);for(const id of ids)alternar(id,true);alternarCopas(celda,true)
  }
 }
 async function cargar(nombre,bajas=false,parte=null,casas=bajas?[-1.4375,-1.49365234375,12]:null){
  const d=parte||new DataView(await binario(nombre)),n=d.byteLength/13
  const propios=await pedirColores()
  const forma=new Float32Array(n*8),tono=new Uint8Array(n*20),cambio=new Float32Array(n).fill(.001),ids=new Uint32Array(n)
  // Las casas van por teselas: en lo plano sólo se dibujan las que la cámara tiene enfrente.
  const {orden,inicios}=casas?repartir(n,casas[0]*2048,casas[1]*2048,i=>[d.getInt16(i*13,true),d.getInt16(i*13+2,true)],casas[2]):{}
  const caja=new T.Box3(),teselas=casas?[]:null
  if(casas)for(let k=0;k<inicios.length-1;k++)if(inicios[k+1]>inicios[k])teselas.push([inicios[k],inicios[k+1]-inicios[k],new T.Box3()])
  const raiz=(v,k)=>Math.min(255,Math.round(Math.sqrt(v*k)*255)),azotea=new T.Color()
  for(let i=0,t=0;i<n;i++){
   if(bajas&&i>0&&i%640===0)await new Promise(requestAnimationFrame)
   const k=(orden?orden[i]:i)*13,o=i*8,q=i*20
   const x=d.getInt16(k,true),z=d.getInt16(k+2,true),h=d.getUint8(k+7)
   const id=d.getUint32(k+9,true),perfil=d.getUint8(k+8),propio=propios.get(id)
   if(propio){
    // Medido en el modelo: un color y una parte de vidrio por lado.
    tono.set(propio,q);forma[o+7]=2
   }else{
    const pisos=Math.round(h/[3.05,3.14,3.54,3.65,3.54,2.94,4.72,4.21][perfil])
    const aspecto=aspectoEdificio(id,perfil,pisos),c=aspecto.color
    azotea.setHex(aspecto.azotea)
    for(let e=0;e<16;e+=4){tono[q+e]=raiz(c.r,.4);tono[q+e+1]=raiz(c.g,.4);tono[q+e+2]=raiz(c.b,.4)}
    tono[q+16]=raiz(azotea.r,.66);tono[q+17]=raiz(azotea.g,.66);tono[q+18]=raiz(azotea.b,.66)
    forma[o+7]=aspecto.uso===2?1:0
   }
   ids[i]=id
   const w=d.getUint8(k+4),l=d.getUint8(k+5),y=lejana(x,z)-8
   forma[o]=x;forma[o+1]=y;forma[o+2]=z;forma[o+3]=d.getUint8(k+6)*Math.PI/128
   forma[o+4]=w;forma[o+5]=h+8;forma[o+6]=l
   // Radio horizontal conservador, incluyendo la rotación de la caja.
   const radio=(w+l)*.5
   if(teselas)while(i>=teselas[t][0]+teselas[t][1])t++
   for(const c of teselas?[caja,teselas[t][2]]:[caja]){
    c.min.x=Math.min(c.min.x,x-radio);c.max.x=Math.max(c.max.x,x+radio)
    c.min.z=Math.min(c.min.z,z-radio);c.max.z=Math.max(c.max.z,z+radio)
    c.min.y=Math.min(c.min.y,y);c.max.y=Math.max(c.max.y,y+h+8)
   }
  }
  const l=lote(T,{nombre:parte?casas?'Casas lejanas':'Perfil de Bogotá':bajas?'Panorámica de las cuadras':'Perfil urbano lejano',
   geometria:cubo,material:casas&&parte?matCasas:matTorres,materialTeselas:matCasas,forma,tono,cambio,caja,teselas,capa:casas?CAPA_LEJANA:0})
  l.ids=ids
  for(let i=0;i<n;i++){
   // Las torres singulares sustituyen a todas las cajas del predio.
   if(relevados.has(ids[i])){cambio[i]=-.001;continue}
   const m=porId[ids[i]&63],otra=m.get(ids[i]),cedida=conLamina.has(ids[i])
   if(cedida)cambio[i]=-.001
   m.set(ids[i],{lote:l,i,usos:cedida?CEDIDA:0,otra})
  }
  // Lo que ya está en la calle no se deshace: entra oculto.
  const nuevos=new Set(ids)
  for(const lista of vistos.values())for(const id of lista)if(nuevos.has(id>>>0)){
   for(let e=porId[id&63].get(id>>>0);e;e=e.otra)if(e.lote===l&&!e.usos++){cambio[e.i]=-.001}
  }
  if(bajas&&!parte)medias=l
  for(const m of l.mallas){if(casas)m.visible=false;scene.add(m)}
  return l
 }
 // Un solo binario compacto. Crear como máximo un bloque por cuadro
 // y conservar en la GPU sólo la franja que alcanza el shader de bruma.
 const montados=new Map()
 let pobladoAntes=false,datos,peticion,cola=[],cx=Infinity,cz=Infinity,ocupado=false,lejos=[],pidiendo=false
 const casas=new Map(),arboledas=new Map()
 let selvas=[],pidiendoCopas=false,tareaCopas=null
 function soltar(l){
  for(const id of l.ids??[]){
   const m=porId[id&63];let e=m.get(id),ultimo=null,primero=null
   for(;e;e=e.otra)if(e.lote!==l){if(ultimo)ultimo.otra=e;else primero=e;ultimo=e}
   if(ultimo)ultimo.otra=undefined
   if(primero)m.set(id,primero);else m.delete(id)
  }
  l.soltar()
 }
 // Una torre con fachada de foto o con su propio modelo retira la caja y la silueta del horizonte.
 const relevo={
  registrar(l){
   const cerca=new Set();for(const lista of vistos.values())for(const id of lista)cerca.add(id>>>0)
   l.ids.forEach((id,i)=>{
    const m=porId[id&63]
    if(!conLamina.has(id)){
     conLamina.set(id,l)
     for(let e=m.get(id);e;e=e.otra){if(!e.usos){e.lote.cambio[e.i]=-ahora.value;e.lote.marcar(e.i)}e.usos+=CEDIDA}
    }
    const oculta=cerca.has(id);if(oculta)l.cambio[i]=-.001;else l.cambio[i]=ahora.value
    m.set(id,{lote:l,i,usos:oculta?1:0,otra:m.get(id)})
   })
  },
  olvidar(l){
   for(const id of new Set(l.ids)){
    const m=porId[id&63];let primero,ultimo
    for(let e=m.get(id);e;e=e.otra)if(e.lote!==l){if(ultimo)ultimo.otra=e;else primero=e;ultimo=e}
    if(ultimo)ultimo.otra=undefined
    if(primero)m.set(id,primero);else m.delete(id)
    if(conLamina.get(id)!==l)continue
    conLamina.delete(id)
    for(let e=primero;e;e=e.otra){e.usos-=CEDIDA;if(e.usos<=0){e.usos=0;e.lote.cambio[e.i]=.001;e.lote.marcar(e.i)}}
   }
  }}
 const fachadas=alturaVuelo&&!mobile&&!software?fachadasLejanas({T,scene,suelo:lejana,cubo,...relevo,
  fabrica:()=>materialFachada(T,{sombraGLSL:sombraNubesGLSL+sombraCerrosGLSL,aireSimpleGLSL,uniformes:luces})}):null
 const reales=mobile||software?null:torresReales({T,scene,mats,...relevo})
 const aCuadro=(x,z,u,v)=>Math.hypot(Math.max(0,Math.abs(x-u)-1024),Math.max(0,Math.abs(z-v)-1024))
 // Casas bajas: bloques de 2 km que se piden de a uno, del más cercano al más lejano.
 function acercarCasas(x,z){
  const distancia=([i,j])=>aCuadro(x,z,i*2048+1024,j*2048+1024),alcance=pedir?4600:poblado?1500:0
  for(const [bloque,l] of casas)if(distancia(bloque)>alcance+600){casas.delete(bloque);if(l)soltar(l)}
  lejos=alcance?lejosIndice.filter(b=>!casas.has(b)&&distancia(b)<alcance).sort((a,b)=>distancia(a)-distancia(b)):[]
  const bosque=([i,j])=>aCuadro(x,z,i*2048+896,j*2048+781)
  for(const [bloque,l] of arboledas)if(!poblado||bosque(bloque)>2400){arboledas.delete(bloque);bosques.delete(bloque[0]+'_'+bloque[1]);l?.soltar()}
  selvas=poblado?arbolesIndice.filter(b=>!arboledas.has(b)&&bosque(b)<1750).sort((a,b)=>bosque(a)-bosque(b)):[]
 }
 function siguienteCasa(){
  if(tareaCopas){
   const {paso,bloque}=tareaCopas,r=paso.next()
   if(!r.done)return
   tareaCopas=null;pidiendoCopas=false
   if(!arboledas.has(bloque))return r.value.soltar()
   arboledas.set(bloque,r.value);bosques.set(bloque[0]+'_'+bloque[1],r.value)
   for(const celda of vistos.keys())if(Math.floor(celda.split('_')[0]/8)===bloque[0])alternarCopas(celda,true,true)
   for(const m of r.value.mallas)scene.add(m)
   return
  }
  if(selvas.length&&!pidiendoCopas){
   const bloque=selvas.shift();pidiendoCopas=true;arboledas.set(bloque,null)
   binario('arboles/'+bloque[0]+'_'+bloque[1],bloque[2]).then(b=>{tareaCopas={bloque,paso:copas(T,b,bloque[0],bloque[1],lejana,carta,matCopas)}})
    .catch(e=>{arboledas.delete(bloque);pidiendoCopas=false;console.warn(e)})
  }
  if(!(pedir||poblado)||!lejos.length||pidiendo)return
  const bloque=lejos.shift(),[i,j,v]=bloque
  pidiendo=true;casas.set(bloque,null)
  binario('lejos/'+i+'_'+j,v).then(b=>casas.has(bloque)?cargar(null,true,new DataView(b),[i,j,4]):null).then(l=>{
   if(!l)return
   if(casas.has(bloque))casas.set(bloque,l);else soltar(l)
  }).catch(e=>{casas.delete(bloque);console.warn(e)}).finally(()=>{pidiendo=false})
 }
 function acercar(x,z){
  if(Math.abs(cx-x)+Math.abs(cz-z)>125||poblado!==pobladoAntes){
   cx=x;cz=z;pobladoAntes=poblado
   const alto=Math.max(desnivel(x,z),alturaVuelo?.()||0)
   pedir=alto>(pedir?22:30);abierta=alto>(abierta?35:45)
   acercarCasas(x,z)
   const distancia=([u,v])=>Math.hypot(Math.max(0,Math.abs(x-u)-1024),Math.max(0,Math.abs(z-v)-1024))
   for(const [bloque,lote] of montados){
    if(distancia(bloque)<(abierta?5200:3350))continue
    montados.delete(bloque);soltar(lote)
   }
   cola=perfilUrbano.filter(b=>!montados.has(b)&&distancia(b)<(abierta?4600:3050))
   cola.sort((a,b)=>distancia(a)-distancia(b))
  }
  if(pedir||pronto)pedirSuelo()
  siguienteCasa()
  if(!cola.length||ocupado)return
  if(!datos){
   peticion??=binario('urbana/perfil').then(b=>{datos=b}).catch(console.warn)
   return
  }
  const bloque=cola.shift()
  ocupado=true
  cargar(null,false,new DataView(datos,bloque[2],bloque[3])).then(lote=>{
   montados.set(bloque,lote)
  }).catch(console.warn).finally(()=>{ocupado=false})
 }
 function cercana(m,r){
  const {min,max}=m.geometry.boundingBox,{x,z}=camera.position
  return Math.hypot(Math.max(0,min.x-x,x-max.x),Math.max(0,min.z-z,z-max.z))<r
 }
 cargar('siluetas').catch(console.warn)
 // La maqueta de La Mariposa empieza donde terminan las casas; sin casas lejanas, donde terminan las cuadras.
 const muralA={value:560},muralF={value:120};let mural=0
 return (hora,dt=1/60)=>{
  // La mayor parte de estos techos queda oculta al nivel de la calle.
  // El archivo de las manzanas bajas solo se carga al ascender la ladera.
  const cota=camera.position?.y||0,paso=Math.min(.1,Math.max(0,dt))
  ahora.value+=paso
  if(alturaVuelo){
   const sube=alturaVuelo()
   enVuelo.value=sube>8?1:0;if(fundido)fundido.visible=enVuelo.value>0
   brumaEnAltura(sube)
   if(Number.isFinite(camera.position?.x)){
    const {x,z}=camera.position
    orto.actualizar(x,z,enVuelo.value>0,paso);fachadas?.actualizar(x,z,enVuelo.value>0)
   }
  }
  // Cuatro segundos después de entrar, para no competir con las primeras cuadras.
  // El suelo se pide un poco antes: abrirlo y subirlo por franjas toma medio segundo y debe estar completo a los cuatro.
  espera=sueloFijo()?espera+paso:0;pronto=espera>3.2;fijo=espera>4;poblado=fijo&&!software
  if(Number.isFinite(camera.position?.x)){
   acercar(camera.position.x,camera.position.z)
   reales?.actualizar(camera.position.x,camera.position.z,poblado||enVuelo.value>0)
  }
  if(!solicitada&&(cota>43||poblado)){
   solicitada=true;cargar('siluetasMedias',true).catch(console.warn)
  }
  // Aparecen en unos dos segundos, cuando ya hay algo que mostrar. Al bajar dejan de dibujarse.
  const listo=abierta&&(!pidiendo||casas.size>3)
  aparece.value=Math.min(1,Math.max(0,aparece.value+paso*(listo?.6:-1.2)))
  // El mapa de color puede llegar después de las casas. Fundir cada
  // capa por separado evita pintar toda la ciudad de verde mientras llega.
  tinte.value=sueloLejano.value?Math.min(fijo?1:aparece.value,tinte.value+paso*.6):0
  alcance.value=2850+1750*aparece.value
  // En lo plano, las casas de la franja que rodea a las cuadras cargadas; desde el cerro, todas.
  casasV.value=poblado?1:aparece.value
  casasA.value=poblado?1250+(alcance.value-1250)*aparece.value:alcance.value
  casasF.value=260+260*aparece.value
  muralA.value=casasV.value>.5?casasA.value:560;muralF.value=casasV.value>.5?casasF.value:120
  // Cinco segundos después de empezar, para no competir con las primeras cuadras.
  if(mural<5&&(mural+=paso)>=5)import('./mariposaLejana.js').then(m=>{const malla=m.mariposaLejana(T,lejana,{alcance:muralA,franja:muralF});malla.layers.set(CAPA_LEJANA);scene.add(malla)}).catch(console.warn)
  // Antes de escoger qué se ve: quedanCasas lee lo que revisar() acaba de marcar.
  revisar()
  if(medias)medias.entero.visible=cota>(medias.entero.visible?24:32)
  for(const l of medias?[medias,...casas.values()]:casas.values())if(l){
   if(l!==medias)l.entero.visible=aparece.value>0
   for(const m of l.partes)m.visible=poblado&&!l.entero.visible&&cercana(m,1250)&&quedanCasas(m,ahora.value)
  }
  for(const l of arboledas.values())if(l)for(const m of l.partes)m.visible=cercana(m,1500)
  // Conservar durante una vuelta corta. En terreno plano, soltar la
  // textura (unos 30 MiB con mipmaps) y las instancias aunque no viajemos.
  enPlano=pedir?0:enPlano+paso
  if(enPlano>8&&(sueloLejano.value&&!pronto||casas.size&&!poblado)){
   if(!pronto){sueloLejano.value?.dispose();sueloLejano.value=null}
   if(!poblado){for(const l of casas.values())if(l)soltar(l);casas.clear()}
  }
  luz.value=hora;relieve.seleccionar(camera)
 }
}
