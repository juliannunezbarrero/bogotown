import {conPlazo} from './turnos.js'
import {binario} from './relieve.js'
import {luzDelDia} from './luzDelDia.js'
import {lejana,cercoGLSL} from './sombraLejana.js'

const lado=768
const receptores=new Set(['pielPopular','carpinteria','road','paving','old','pavers','ladrilloVirrey','paint','grass','solid','cement','concretoFoto','brick','ladrilloFoto','clay',
 'urbano','losa93a','adoquin93','adoquinUsaquen','travertino','rojo93','mural15','banca93','perforado15','trunk'])

const combinar=`
 // El vector de oclusión apunta a la fachada cercana. Cuando el sol
 // queda al lado opuesto, su cara hacia la calle devuelve más luz.
 // Corregir la intensidad sin borrar el color del material precalculado.
 float incidencia=clamp(-dot(cerco,solGI),-.55,.55);
 float pigmento=dot(rebote.rgb,vec3(.2126,.7152,.0722));
 rebote.rgb=max(vec3(0.),mix(vec3(pigmento),rebote.rgb,fuerzaRebote.y))*(1.+incidencia*.63);
 // El cielo se concentra hacia arriba. Los rayos que vienen de abajo
 // iluminan un muro o un alero, mientras que un andén recibe la luz
 // devuelta por las fachadas que se levantan a su alrededor.
 float perdida=clamp(oclusion*(.73+.13*vertical)+.82*haciaMuro,0.,.88);
 float angulo=max(.16,1.28-.53*abs(vertical)+1.26*haciaMuro+1.46*vertical*(rebote.a*2.-1.));
 float transporte=1.02+1.42*oclusion;
 vec3 luzRebotada=rebote.rgb*(1.35*angulo*transporte*fuerzaRebote.x);
 entornoGI=mix(entornoGI,vec4(cerco,oclusion,1.),local); reboteGI=luzRebotada*local;
 // Donde no llega el horneado (en altura, lejos o sin sector) queda el
 // cielo que dejan ver las fachadas del mapa lejano.
 return mix(cieloAbierto(irradiancia),irradiancia*(1.-perdida)+luzRebotada,local);`
// Otros materiales leen aquí, ya ponderados, hacia dónde queda el muro (xy),
// cuánto cielo falta (z), si hay dato (w) y el rebote del punto.
const ganchos=`
#define ENTORNO_GI
vec4 entornoGI=vec4(0.); vec3 reboteGI=vec3(0.);
uniform vec2 fuerzaRebote;
`
// El horneado se hizo con el sol y el cielo de esa versión. Cerca de cuatro
// quintos del rebote vienen de superficies al sol; el resto, del cielo.
// Al atardecer el naranja del rebote sobre el azul del cielo daba calles
// rosadas: la segunda cifra es su saturación.
const fuerzaRebote={value:new Float32Array([1,1.12])}
let calidez=0,directo=1
function ajustarRebote(tarde){
 calidez=tarde
 const luz=luzDelDia(tarde)
 fuerzaRebote.value[0]=.8*directo*luz.sol/(5.20-1.55*tarde)+.2*luz.cielo/(1.36-.34*tarde)
 fuerzaRebote.value[1]=1.12-.5*tarde
}

// Parte del sol que llega: a la sombra de un cerro la calle sólo rebota cielo.
export function atenuarRebote(parte){directo=parte;ajustarRebote(calidez)}

export const luzDifusaGLSL=`
uniform sampler2D reboteCalle, horizonteCalle;
uniform float hayLuzDifusa;
uniform vec2 solGI;

vec3 iluminarCalle(vec3 irradiancia,vec3 punto,vec3 normalMundo){
 if(hayLuzDifusa<.5)return cieloAbierto(irradiancia);
 // Muestrear delante de la fachada evita tomar luz del patio de atrás.
 vec2 uv=(punto.xz+vec2(3073.,3188.)+normalMundo.xz*3.8)/6144.;
 vec2 margen=min(uv,1.-uv);
 float borde=min(margen.x,margen.y);
 if(borde<=0.)return cieloAbierto(irradiancia);
 vec4 horizonte=texture2D(horizonteCalle,uv);
 // Un metro de precisión en la planicie y cuatro en el cerro.
 float cota=horizonte.b*255.;
 float sobreCalle=punto.y-(cota-5.+3.*max(0.,cota-80.));
 float local=(1.-smoothstep(4.,27.,sobreCalle))*smoothstep(-7.,-3.,sobreCalle)*
             smoothstep(0.,.004,borde)*min(1.,horizonte.a*5.);
 // Las sondas están en la calle. Un techo toma el cielo de su propia altura.
 local*=1.-max(0.,normalMundo.y)*smoothstep(7.,10.,sobreCalle);
 if(local<=0.)return cieloAbierto(irradiancia);
 vec4 rebote=texture2D(reboteCalle,uv);
 float oclusion=max(0.,(horizonte.a-.2)*1.25);
 vec2 cerco=(horizonte.rg-.5)*2.;
 float haciaMuro=dot(normalMundo.xz,cerco);
 float vertical=normalMundo.y;
${combinar}
}
`

// Recupera RGBA8 en el mismo ArrayBuffer. Las diferencias por fila y, en
// los rebotes, R-G y B-G, se reconstruyen módulo 256 con Uint8Array.
function recuperarAtlas(archivo,bytes,ancho=lado,firma='GIV2'){
 const cabecera=new Uint8Array(archivo,0,4)
 if(String.fromCharCode(...cabecera)!==firma)throw Error('Formato de iluminación')
 const datos=new Uint8Array(archivo,4),fila=ancho*4
 for(let capa=0;capa<2;capa++){
  const inicio=capa*bytes,fin=inicio+bytes
  for(let i=inicio;i<inicio+fila;i+=4){
   datos[i]+=datos[i+1]
   datos[i+2]+=datos[i+1]
  }
  for(let i=inicio+fila;i<fin;i+=4){
   const anterior=i-fila,verde=datos[i+1]
   datos[i]+=verde+datos[anterior]
   datos[i+1]+=datos[anterior+1]
   datos[i+2]+=verde+datos[anterior+2]
   datos[i+3]+=datos[anterior+3]
  }
 }
 // El plano de geometría usa la diferencia vertical, sin predictor de color.
 for(let i=2*bytes+fila;i<datos.length;i++)datos[i]+=datos[i-fila]
 return datos
}

function aplicar(shader,glsl){
 shader.uniforms.fuerzaRebote=fuerzaRebote
 glsl=(lejana.instalada?'#define CERCO_APLICADO\n'+cercoGLSL:'#define cieloAbierto(x) (x)\n#define RESERVA_GI vec4(0.)\n')+ganchos+glsl
 shader.fragmentShader=glsl+shader.fragmentShader.replace('#include <lights_fragment_end>',`
   #if defined(RE_IndirectDiffuse)
    entornoGI=RESERVA_GI;
    vec2 desdeOjoGI=vW.xz-cameraPosition.xz;
    float distanciaGI=dot(desdeOjoGI,desdeOjoGI);
    if(distanciaGI<22500.){
     vec3 lejosGI=cieloAbierto(irradiance);
     vec3 localGI=iluminarCalle(irradiance,vW,inverseTransformDirection(nonPerturbedNormal,viewMatrix));
     irradiance=mix(localGI,lejosGI,smoothstep(8100.,22500.,distanciaGI));
    }else irradiance=cieloAbierto(irradiance);
   #endif
   #include <lights_fragment_end>
  `)
}

export function luzDifusa(T){
 const estado={value:0},color={value:null},entorno={value:null},sol={value:new T.Vector2()}
 let capas,hora=0
 function cambiar(n,rumbo){
  ajustarRebote(n)
  if(rumbo)sol.value.set(rumbo.x,rumbo.z)
  n=n>.55?1:0
  hora=n
  if(!capas||color.value===capas[n])return
  const anterior=color.value
  color.value=capas[n]
  // Liberar la hora anterior en GPU. Three puede volver a subir su imagen.
  anterior?.dispose()
  color.value.needsUpdate=true
 }
 async function cargar(){
  try{
   const archivo=await binario('iluminacion_v2')
   const bytes=lado*lado*4
   if(archivo.byteLength!==bytes*3+4)throw Error('Dimensiones de iluminación')
   const datos=recuperarAtlas(archivo,bytes)
   capas=[0,1,2].map(capa=>{
    const tx=new T.DataTexture(datos.subarray(capa*bytes,(capa+1)*bytes),lado,lado)
    tx.name=['Rebote de día','Rebote de tarde','Horizonte urbano'][capa]
    tx.minFilter=tx.magFilter=T.LinearFilter
    return tx
   })
   entorno.value=capas[2]
   entorno.value.needsUpdate=true
   cambiar(hora)
   estado.value=1
  }catch(error){console.warn('Iluminación indirecta del barrio no disponible',error)}
 }
 function alternar(){
  if(!capas)return null
  estado.value=1-estado.value
  return estado.value===1
 }
 const instalar=shader=>{
  Object.assign(shader.uniforms,{reboteCalle:color,horizonteCalle:entorno,solGI:sol,hayLuzDifusa:estado})
  aplicar(shader,luzDifusaGLSL)
 }
 return {cargar,cambiar,alternar,instalar,acepta:key=>receptores.has(key.split('-')[0])}
}

// Cada capa contiene dos horas y un horizonte. Se indexa por coordenadas
// mundiales para no desplazar ni copiar ocho sectores al cruzar un borde.
export const sectoresGLSL=`
uniform highp sampler2DArray luzSectores;
uniform vec3 clavesGI[9];
uniform float hayLuzDifusa,horaGI;
uniform vec2 solGI;
vec3 iluminarCalle(vec3 irradiancia,vec3 punto,vec3 normalMundo){
 if(hayLuzDifusa<.5)return cieloAbierto(irradiancia);
 vec2 posicion=(punto.xz+vec2(128.,243.)+normalMundo.xz)/256.;
 vec2 celda=floor(posicion);
 vec2 casilla=mod(celda,3.);
 int capa=int(casilla.x+3.*casilla.y);
 vec3 clave=clavesGI[capa];
 if(clave.z<=0.||any(notEqual(clave.xy,celda)))return cieloAbierto(irradiancia);
 // Los centros de los texeles exteriores pertenecen al sector vecino.
 vec2 uv=(fract(posicion)*128.+1.)/130.;
 vec4 horizonte=textureLod(luzSectores,vec3(uv.x,(uv.y+2.)/3.,float(capa)),0.);


 // Un metro de precisión en la planicie y cuatro en el cerro.
 float cota=horizonte.b*255.;
 float sobreCalle=punto.y-(cota-5.+3.*max(0.,cota-80.));
 float local=(1.-smoothstep(4.,27.,sobreCalle))*smoothstep(-7.,-3.,sobreCalle)*
             clave.z*min(1.,horizonte.a*5.);
 // Las sondas están en la calle. Un techo toma el cielo de su propia altura.
 local*=1.-max(0.,normalMundo.y)*smoothstep(7.,10.,sobreCalle);
 if(local<=0.)return cieloAbierto(irradiancia);

 // Las dos imágenes de irradiancia tienen alturas independientes. Mezclar
 // colores, nunca coordenadas. En horas centrales se lee una sola imagen.
 vec4 rebote;
 if(horaGI>=1.)rebote=textureLod(luzSectores,vec3(uv.x,(uv.y+1.)/3.,float(capa)),0.);
 else{
  rebote=textureLod(luzSectores,vec3(uv.x,uv.y/3.,float(capa)),0.);
  if(horaGI>0.)rebote=mix(rebote,textureLod(luzSectores,vec3(uv.x,(uv.y+1.)/3.,float(capa)),0.),horaGI);
 }
 float oclusion=max(0.,(horizonte.a-.2)*1.25);
 vec2 cerco=(horizonte.rg-.5)*2.;
 float haciaMuro=dot(normalMundo.xz,cerco);
 float vertical=normalMundo.y;
${combinar}
}
`

const anchoGI=130, bytesGI=anchoGI*anchoGI*4, bytesSectorGI=3*bytesGI
// Sectores RGBA8 recientes para conservar ambas horas y evitar descodificarlos al volver.
const sectoresEnCache=24
async function pedirLuz(id,signal,version){
 const r=await fetch('ciudad/luz_v1/'+id+'.bin?v='+version,{signal})
 if(!r.ok)throw Error('HTTP '+r.status)
 const archivo=await r.arrayBuffer(),a=new Uint8Array(archivo)
 if(a[0]!==31||a[1]!==139)return archivo
 const flujo=new Blob([archivo]).stream().pipeThrough(new DecompressionStream('gzip'))
 return new Response(flujo).arrayBuffer()
}

export async function prepararLuz(T,modo){
 if(modo!=='base'){
  try{
   const r=await fetch('ciudad/luz_v1/indice.json',{cache:'no-cache',...conPlazo(3500)})
   if(!r.ok)throw Error('HTTP '+r.status)
   const indice=await r.json()
   if(!indice?.['0_0'])throw Error('Índice de iluminación incompleto')
   return luzSectores(T,indice)
  }catch(e){console.warn('Se conserva el atlas general de iluminación',e)}
 }
 const atlas=luzDifusa(T)
 void atlas.cargar()
 return atlas
}

export function luzSectores(T,indice,pedir=pedirLuz){
 const datos=new Uint8Array(9*bytesSectorGI)
 const textura=new T.DataArrayTexture(datos,anchoGI,anchoGI*3,9)
 textura.name='Luz de sectores próximos'
 textura.minFilter=textura.magFilter=T.LinearFilter
 textura.needsUpdate=true
 const estado={value:1},hora={value:0},sol={value:new T.Vector2()}
 const claves=Array.from({length:9},()=>new T.Vector3())
 const pendientes=new Map(),fallos=new Map(),objetivos=new Map(),cache=new Map()
 const modulo=n=>((n%3)+3)%3
 let ux=Infinity,uz=Infinity,antes=0,proxima=0
 function instalar(shader){
  Object.assign(shader.uniforms,{luzSectores:{value:textura},clavesGI:{value:claves},horaGI:hora,solGI:sol,hayLuzDifusa:estado})
  aplicar(shader,sectoresGLSL)
 }
 function cargarCapa(t,plano){
  datos.set(plano,t.k*bytesSectorGI)
  claves[t.k].set(t.i,t.j,.001)
  textura.addLayerUpdate(t.k)
  textura.needsUpdate=true
 }
 async function iniciar(t){
  const ctrl=new AbortController()
  // Una conexión colgada no debe monopolizar uno de los dos cupos.
  let vencida=false
  const plazo=setTimeout(()=>{vencida=true;ctrl.abort()},10000)
  pendientes.set(t.id,ctrl)
  try{
   const archivo=await pedir(t.id,ctrl.signal,indice[t.id])
   if(ctrl.signal.aborted||!objetivos.has(t.id))return
   if(archivo.byteLength!==bytesSectorGI+4)throw Error('Dimensiones de iluminación')
   const plano=recuperarAtlas(archivo,bytesGI,anchoGI,'GIS1')
   cache.set(t.id,plano)
   if(cache.size>sectoresEnCache)cache.delete(cache.keys().next().value)
   cargarCapa(t,plano)
   fallos.delete(t.id)
  }catch(error){
   if((vencida||!ctrl.signal.aborted)&&estado.value&&objetivos.has(t.id)){
    fallos.set(t.id,performance.now()+15000)
    console.warn('Sin luz indirecta en '+t.id,error)
   }
  }finally{clearTimeout(plazo);pendientes.delete(t.id)}
 }
 function actualizar(x,z,ahora=performance.now()){
  const dt=Math.min(.08,Math.max(0,(ahora-antes)/1000))
  antes=ahora
  if(!estado.value)return
  for(const c of claves)if(c.z>0&&c.z<1)c.z=Math.min(1,c.z+dt*4)
  const avance=Math.abs(x-ux)+Math.abs(z-uz)
  if(avance>6||(avance>0&&ahora>=proxima)){
   ux=x;uz=z;proxima=ahora+1000
   const a=Math.floor((x+128)/256),b=Math.floor((z+243)/256)
   const lista=[]
   for(let i=a-1;i<=a+1;i++)for(let j=b-1;j<=b+1;j++){
    const id=i+'_'+j
    const d=Math.hypot(Math.max(0,Math.abs(x-i*256)-128),Math.max(0,Math.abs(z+115-j*256)-128))
    if(d<=195&&indice[id])lista.push({i,j,id,d,k:modulo(i)+3*modulo(j)})
   }
   objetivos.clear()
   for(const t of lista.sort((a,b)=>a.d-b.d))objetivos.set(t.id,t)
   for(const [id,ctrl] of pendientes)if(!objetivos.has(id))ctrl.abort()
   for(const id of fallos.keys())if(!objetivos.has(id))fallos.delete(id)
  }
  let recargas=0
  for(const t of objetivos.values()){
   const c=claves[t.k]
   if(c.z>0&&c.x===t.i&&c.y===t.j)continue
   const plano=cache.get(t.id)
   if(plano){
    // Repartir las copias de la caché si se vuelve de golpe a otra zona.
    if(recargas>=2)continue
    cache.delete(t.id)
    cache.set(t.id,plano)
    cargarCapa(t,plano)
    recargas++
   }else if(pendientes.size<2&&!pendientes.has(t.id)&&!(ahora<fallos.get(t.id))){
    iniciar(t)
   }
  }
 }
 function alternar(){
  estado.value=1-estado.value
  if(!estado.value)for(const ctrl of pendientes.values())ctrl.abort()
  return !!estado.value
 }
 // La textura nueva de un contexto restaurado no contiene las capas anteriores.
 // Una subida parcial pendiente no puede dejar celdas negras en el resto.
 function restaurar(){
  for(let k=0;k<claves.length;k++)if(claves[k].z>0)textura.addLayerUpdate(k)
  textura.needsUpdate=true
 }
 function cambiar(n,rumbo){
  ajustarRebote(n)
  hora.value=n
  if(rumbo)sol.value.set(rumbo.x,rumbo.z)
 }
 return {instalar,actualizar,alternar,restaurar,cambiar,pendientes:()=>pendientes.size,acepta:key=>receptores.has(key.split('-')[0])}
}
