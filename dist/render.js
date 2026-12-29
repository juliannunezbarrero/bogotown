import {cine,LENTE} from './lente.js'
import {radioCopas,ligero} from './nivelGrafico.js'
import {relojSolar,leerHora,prepararCielo} from './cielo.js'
import {luzDelDia,iluminarReflejos,sereno,clima} from './luzDelDia.js'
import {solGradual} from './solGradual.js'
import {vidrioGLSL,conectar,caminoReflejo,datosEspejos} from './optica.js'
import {reflejar} from './metal.js'
import {reflejos} from './reflejos.js'
import {sombras,adelantoSol} from './sombras.js'
import {sombraLejana} from './sombraLejana.js'
import {sombraCerros} from './sombraCerros.js'
import {planoContacto,sombraContacto} from './contacto.js'
import {uniformesAire} from './atmosfera.js'
import {encuadre as prepararEncuadre} from './encuadre.js'
import {film} from './film.js'
import {marcarActores} from './reconstruir.js'
import {trazoReducido} from './trazoReducido.js'
import {prepararLuz,atenuarRebote} from './iluminacion.js'
import {resolucion,reduccionInicial} from './escala.js'
import {materialRaya} from './rayas.js'
import {vegetacion} from './vegetacion.js'
import {variarSuelos} from './suelos.js'
import {muros,murosGLSL,camposMuro,conPatina} from './patina.js'
import {conCortina} from './muroCortina.js'
import {soltarLienzos,soltarImagen} from './soltar.js'
import {telefono,mobile as deCelular} from './telefono.js'
import {insistir} from './turnos.js'
import {apartes,abrirAparte} from './texturasAparte.js'
import {comprimidas,abrirComprimida} from './texturasCelular.js'
import {dosVueltas} from './dosVueltas.js'
import {sinOpcionesRepetidas} from './opcionesTextura.js'
import {brillo,darBrillo,orientarCielo,corregirAlbedo,hojaClara,destelloGLSL} from './brillo.js'
import * as T from './three.module.min.js';
export {T}
export const $=s=>document.querySelector(s), PI=Math.PI, V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=T.MathUtils.clamp
// Los tonos del Virrey se aplican antes de la luz y la niebla. Usar el
// ruido que ya muestrea suelos.js mantiene la sombra y el grano del césped.
function superficieVirrey(key){
 if(!['grass','paving','pavers'].includes(key))return ''
 return `
 if(vW.x>-570.&&vW.x<1160.&&vW.z>380.&&vW.z<600.){
  float ejeV=534.-43.*clamp((vW.x+563.)/179.,0.,1.)
             -4.*clamp((vW.x+384.)/418.,0.,1.)-18.*clamp((vW.x-34.)/43.,0.,1.)
             -18.*clamp((vW.x-77.)/1079.,0.,1.);
  float parqueV=1.-smoothstep(32.,46.,abs(vW.z-ejeV));
  float tonoV=campoSuelo.g+.3*campoSuelo.b;
  ${key==='grass'?`
  float secoV=smoothstep(-.12,.3,tonoV+.19*sin(vW.x*.37+vW.z*.53+campoSuelo.r*6.));
  diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.78,.94,.86),vec3(1.21,.94,.82),secoV),parqueV);
  `:`
  // Conservar las juntas de la textura real sin superponer otra retícula.
  diffuseColor.rgb*=mix(vec3(1.),vec3(1.06,1.01,.95)*(1.+.16*tonoV),parqueV);
  `}
 }
 `
}
let seed=90146;export function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
export const pick=a=>a[Math.floor(rnd()*a.length)],rand=(a,b)=>a+(b-a)*rnd()
// Los cambios de fachada alteran el número de ventanas y su muestreo.
// Mantener independiente la silueta del arbolado del núcleo de V7.1.1.
export function semillaArbolado(){seed=1542271461}
// 1 mientras la avioneta va en el aire (cerros.js).
export const enVuelo={value:0}
export const mobile=deCelular
if(telefono)soltarLienzos(T)
export const scene=new T.Scene(),camera=new T.PerspectiveCamera(71,1,.085,26000)
// La escena es el sistema de coordenadas fijo del mapa. Los hijos que sí
// cambian de pose mantienen su propia actualización de matrices.
scene.matrixAutoUpdate=false
// La geometría usa los destinos de film y sombras, con su propia profundidad.
// Al lienzo sólo se envía un rectángulo ya suavizado que cubre la pantalla.
export const renderer=new T.WebGLRenderer({canvas:$('#game'),antialias:false,depth:false,stencil:false,powerPreference:'high-performance'})
// El color de las cuadras son tres datos de 16 bits con paso de cuatro. Direct3D no tiene ese formato y Chrome en Windows lo convertía
// en el procesador al estrenar cada malla. Declarar los cuatro, que ya están en el búfer: el sombreador sigue leyendo tres.
if(!telefono){
 const gl=renderer.getContext(),declarar=gl.vertexAttribPointer?.bind(gl)
 if(declarar)gl.vertexAttribPointer=(i,n,tipo,normal,paso,desde)=>declarar(i,n===3&&paso===8&&tipo===gl.UNSIGNED_SHORT?4:n,tipo,normal,paso,desde)
}
// Three pide tres registros de errores al estrenar cada programa, y cada uno espera a que la GPU vacíe su cola. Sólo sirven para escribir
// en la consola un sombreador que no compila: en celular no se piden.
if(telefono)renderer.debug.checkShaderErrors=false
const gl=renderer.getContext(),di=gl.getExtension('WEBGL_debug_renderer_info')
dosVueltas(renderer,T)
sinOpcionesRepetidas(gl,renderer.domElement)
export const software=di&&/swiftshader|llvmpipe/i.test(gl.getParameter(di.UNMASKED_RENDERER_WEBGL))
brillo.activo&&=!mobile&&!software
if(brillo.activo)orientarCielo(T.ShaderChunk)
// Lo opaco sale con alfa 1 y una hoja con menos. La gente y los vehículos salen
// con 4: así los reconoce el suavizado (film.js). Nadie más lee ese canal.
T.ShaderChunk.opaque_fragment=T.ShaderChunk.opaque_fragment.replace('diffuseColor.a = 1.0;','diffuseColor.a = 1.0;\n#ifdef ACTOR\ndiffuseColor.a = 4.;\n#endif')
// Con la vista reducida las texturas escogerían un nivel más borroso. Leerlas
// como si hubiera un texel por píxel de pantalla: la reconstrucción lo recupera.
// Se decide al cargar, antes de compilar el primer material.
let naceReducida=false
{
 const k=mobile||software||!renderer.extensions.has('EXT_color_buffer_float')?1:reduccionInicial(innerWidth*innerHeight*devicePixelRatio**2)
 naceReducida=k<1
 if(k<1)T.ShaderChunk.map_fragment=T.ShaderChunk.map_fragment.replace('texture2D( map, vMapUv )','texture2D( map, vMapUv, '+Math.log2(k).toFixed(3)+' )')
}
// Los pocos vidrios que sólo miran el cielo devuelven la misma parte de luz que
// los demás (moderar, en optica.js).
{
 const k=sereno.value[3]
 if(k<1)T.ShaderChunk.envmap_fragment=T.ShaderChunk.envmap_fragment.replace(/(vec4 envColor = textureCube\([^;]+;)/,`$1 envColor.rgb*=${k.toFixed(3)}*mix(.84,1.02,smoothstep(.10,1.1,dot(envColor.rgb,vec3(.2126,.7152,.0722))));`)
}
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
// Misma densidad en la escena inicial y al volver del atardecer.
scene.fog=new T.FogExp2(0xc4d2dc,.000171)
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight()
scene.add(hemi,sun,sun.target);sun.castShadow=true
// Reserva exterior para que el límite de 52 m siga cubierto al caminar.
// La densidad en texeles por metro se conserva en los tres perfiles.
const sh=sun.shadow,radio=52*7/6
sh.mapSize.setScalar(software?1200:ligero?1024:mobile?1792:3584)
Object.assign(sh.camera,{left:-radio,right:radio,top:radio,bottom:-radio,near:2,far:238})
sh.normalBias=.019;sh.bias=-.00006
// Three cuenta juntas las texturas de vértice y de fragmento, pero las compara con
// el límite del fragmento. El aviso debe salir sólo al pasar el límite conjunto.
renderer.capabilities.maxTextures=gl.getParameter(gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS)
const montana=sombraCerros(T)
const solMovil=sombras(T,renderer,camera,sun,mobile||software,mobile&&!software)
const renderFilm=film(renderer,camera,mobile||software,sun,{hemi})
export const suavizado=renderFilm
let cielo
export let hour=0,horaLocal=-1
const reloj=scene.userData.reloj=relojSolar(T)
const levels={value:0}
export let luz=null
// ?escala3d=auto: en resolución nativa, bajar sólo la vista 3D (hasta 75 %)
// cuando la GPU no alcanza el refresco de la pantalla. Por defecto, apagado.
const escala=resolucion(software,mobile,resize,
 new URLSearchParams(globalThis.location?.search).get('escala3d')==='auto'?r=>renderFilm.escala3d(r):null)
let angular=false,encuadre=0,cerrado=LENTE.amplio
// Lente de la cámara exterior (lente.js). El celular parado conserva el suyo: a lo ancho ya ve poco.
export function enfocar(fov){
 if(fov===cerrado)return
 cerrado=fov
 if(!encuadre&&!angular&&camera.aspect>=1){camera.fov=fov;camera.updateProjectionMatrix()}
}
export const lenteActual=()=>cerrado
export function lenteReferencia(fov){encuadre=fov;resize()}
export function cambiarAngular(){
 angular=!angular;resize();return angular
}
const limiteTextura=Math.min(renderer.capabilities.maxTextureSize,gl.getParameter(gl.MAX_RENDERBUFFER_SIZE))
const [maxVistaX,maxVistaY]=gl.getParameter(gl.MAX_VIEWPORT_DIMS)
// En un Android flojo las imágenes suben a 512 px de lado como mucho: un cuarto de la memoria. Three las achica al subirlas.
// El lienzo ya leyó el límite real, y el mapa del sol lo encuentra en ladoReal (sombras.js).
if(ligero){renderer.capabilities.ladoReal=renderer.capabilities.maxTextureSize;renderer.capabilities.maxTextureSize=512}
// Ahorro de batería: menos píxeles por cuadro (juego.js limita además los cuadros).
let ahorro=false
export function ahorrarPixeles(v){ahorro=!!v;resize()}
export function resize(){
 let a=innerWidth/innerHeight;camera.aspect=a;camera.fov=encuadre||(angular?(a<1?91:cine?LENTE.amplio:86):(a<1?83:cerrado));camera.updateProjectionMatrix()
 // setPixelRatio también redimensiona el canvas. Actualizar los tres
 // valores juntos evita descartar dos veces la superficie de dibujo.
 // En modo nativo sólo limitan la pantalla y los destinos WebGL.
 const nativa=Math.min(devicePixelRatio,Math.min(maxVistaX,limiteTextura)/innerWidth,Math.min(maxVistaY,limiteTextura)/innerHeight)
 const dpr=escala.dpr(Math.min(nativa,Math.sqrt((ahorro?1250000:mobile?1540000:2350000)/(innerWidth*innerHeight))),nativa)
 const tam=renderer.getSize(new T.Vector2())
 if(tam.x===innerWidth&&tam.y===innerHeight&&renderer.getPixelRatio()===dpr)return
 renderer.setDrawingBufferSize(innerWidth,innerHeight,dpr)
}
resize();window.addEventListener('resize',resize)
export const adjust=escala.medir
export const fijarResolucion=escala.fijar
let loader=new T.TextureLoader(),tex={},maxAniso=Math.min(8,renderer.capabilities.getMaxAnisotropy())
export const mats={}
// Los rótulos se cargan una sola vez, cuando se ensambla su primera malla.
// El SVG incluye las dimensiones de rasterización para conservar los mipmaps.
for(const clave of ['marcaTitan','marcaSantafe']){
 Object.defineProperty(mats,clave,{configurable:true,get(){
  const map=typeof globalThis.document?.createElementNS!=='function'?new T.Texture():new T.TextureLoader().load('./'+clave+'.svg')
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  const material=new T.MeshPhongMaterial({map,alphaTest:.32,vertexColors:true,specular:0x080808})
  Object.defineProperty(mats,clave,{value:material,enumerable:true})
  return material
 }})
}
const colorCache=new Map()
export function col(s){if(s.isColor)return s;if(!colorCache.has(s))colorCache.set(s,new T.Color(s));return colorCache.get(s)}
export function tone(s,v){return col(s).clone().multiplyScalar(v)}
// Dos materiales cuyo onBeforeCompile produce el mismo código comparten
// programa y pipelines de Metal, aunque se llamen distinto (las fachadas de
// cada zona suelen ser la misma variante mate con otra textura). La clave sale
// de aplicar el código a la plantilla real de three la primera vez que se pide,
// con la iluminación y las nubes ya instaladas. Antes, los materiales sin
// código propio compartían la clave del texto de su función aunque
// solMovil.instalar diera código distinto según el nombre.
function claveCodigo(m,nombre){
 let clave
 return ()=>{
  if(clave===undefined){
   const L=T.ShaderLib.phong,s={vertexShader:L.vertexShader,fragmentShader:L.fragmentShader,uniforms:{},defines:{}}
   try{
    m.onBeforeCompile(s,renderer)
    const texto=s.vertexShader+'\u0000'+s.fragmentShader+'\u0000'+Object.keys(s.uniforms).sort().join()
    let a=0xdeadbeef,b=0x41c6ce57
    for(let i=0;i<texto.length;i++){const c=texto.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}
    a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909)
    b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909)
    clave='codigo-'+(b>>>0).toString(36)+(a>>>0).toString(36)+'-'+texto.length
   }catch{clave=nombre}
  }
  return clave
 }
}
// La textura de estos muros sólo aporta el grano, normalizada por su luminancia
// media. El color del vértice es el de la foto y no se debe oscurecer.
const grano=media=>`diffuseColor.rgb=vColor*mix(1.,dot(texture2D(map,vMapUv).rgb,vec3(.2126,.7152,.0722))/${media},.6);`
const granoFoto={ladrilloFoto:grano('.059'),concretoFoto:grano('.17')}
// Muros bañados de luz de noche, con la fuerza en uv.x: cálida si es positiva (Monserrate) y azul si es negativa (Movistar Arena).
export function calDeNoche(){
 if(mats.calMonserrate)return
 const m=addMat('calMonserrate',null,{side:2},'outgoingLight+=timeOfDay*(vUv.x<0.?-vUv.x*vec3(.035,.13,1.):vColor*vUv.x*vec3(.24,.205,.15));')
 m.defines={...m.defines,USE_UV:1}
}
export function addMat(key,map,props={},shader='',uniforms={}){
 let m=new T.MeshPhongMaterial({vertexColors:true,map:map?tex[map]:null,specular:0x070707,...props})
 corregirAlbedo(m,key)
 // Bajar specular a negro no evita el Fresnel blanco de Blinn-Phong
 // al mirar de rasante. En superficies porosas se omite todo el lóbulo.
 // Compartir el límite con encuadre.js para omitir lotes completos.
 // La franja de transición sólo afecta al fondo, nunca a las copas cercanas.
 const radioArbol=mobile?366:476,copasVivas=!mobile
 if(['follaje','ash','oak','trunk'].includes(key))m.userData.radioArbol=radioArbol
 // A pie el piso se descarta píxel por píxel más allá (abajo): encuadre.js no manda a dibujar lo que cae todo fuera.
 if(['grass','paving','old','pavers','paint','road'].includes(key))m.userData.radioSuelo=525
 const hoja=key==='oak'||key==='ash'||key==='follaje'||key==='briznas'
 const mate=hoja||['grass','paint','paving','old','pavers','cement','concretoFoto','solid','brick','ladrilloFoto','clay','ladrilloVirrey',
  'trunk','urbano','travertino','adoquin93','adoquinUsaquen','losa93a','rojo93','mural15','perforado15','banca93'].includes(key)||key.startsWith('pielPopular')
 const indirecta=mats.iluminacion?.acepta(key)
 if(indirecta||shader||mate){
  const cristal=Object.values(uniforms).includes(mats.sonda)
  if(cristal)m.userData.espejo=true
  m.customProgramCacheKey=()=>key
  m.onBeforeCompile=s=>{
   if(cristal)conectar(s,mats.sonda)
   for(let k in uniforms)if(uniforms[k]!==mats.sonda)s.uniforms[k]={value:uniforms[k]}
   s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <worldpos_vertex>',`
    #include <worldpos_vertex>
    #ifdef USE_SHADOWMAP
     vW=worldPosition.xyz;
    #elif defined(USE_INSTANCING)
     vW=(modelMatrix*(instanceMatrix*vec4(transformed,1.))).xyz;
    #else
     vW=(modelMatrix*vec4(transformed,1.)).xyz;
    #endif
   `)
   s.uniforms.timeOfDay=levels;s.uniforms.enVuelo=enVuelo;
   if(hoja)mats.grass?.vegetacion?.instalar(s,key)
   if(mate&&brillo.activo)darBrillo(s,T.ShaderChunk,key,hoja?'hoja':key==='grass'?'cesped':'')
   else if(mate){
    // A contraluz una hoja deja pasar parte de la iluminación, teñida
    // por su propio pigmento. Reutilizar la sombra de la luz directa.
    const transmision=hoja?`
     float contra=max(0.,-dot(geometryViewDir,directLight.direction));
     float pasoHoja=.19*contra*contra*(1.-dotNL);
     reflectedLight.directDiffuse+=pasoHoja*directLight.color*BRDF_Lambert(material.diffuseColor*vec3(1.12,1.,.65));
    `:''
    const difusa=T.ShaderChunk.lights_phong_pars_fragment.replace(/reflectedLight\.directSpecular \+=[^;]+;/,transmision)
    s.fragmentShader=s.fragmentShader.replace('#include <lights_phong_pars_fragment>',difusa)
   }
   if(m.userData.radioArbol){
    if(copasVivas){s.uniforms.radioCopas=radioCopas;s.fragmentShader='uniform float radioCopas;\n'+s.fragmentShader}
    s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>',`
     #include <fog_fragment>
     float monte=smoothstep(20.,59.,vW.y)*(1.-enVuelo);
     float distCopa=length(vW.xz-cameraPosition.xz);
     vec3 sombraCopa=mix(vec3(.040,.064,.018),vec3(.0016,.0029,.0015),timeOfDay);
     gl_FragColor.rgb=mix(gl_FragColor.rgb,sombraCopa,smoothstep(140.,365.,distCopa)*monte);
     if(distCopa>${copasVivas?'radioCopas-48.':radioArbol-48+'.'}){
      float coberturaArbol=smoothstep(${copasVivas?'radioCopas-48.,radioCopas':radioArbol-48+'.,'+radioArbol+'.'},distCopa);
      if(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<coberturaArbol)discard;
     }
    `)
   }
   if(key==='ash'||key==='oak'){
    // Las dos caras de una ramita reciben el mismo campo de normales de
    // copa. La luz solar sigue pasando por el mapa de sombras.
    s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',
     '#include <normal_fragment_begin>\nif(dot(normal,viewMatrix[1].xyz)<0.)normal=-normal;')
   }
   const local=superficieVirrey(key)||granoFoto[key]||brillo.activo&&key==='follaje'&&hojaClara
   if(local)s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+local)
   if(m.userData.radioSuelo){
    s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>',`
     #include <fog_fragment>
     float distSuelo=length(vW.xz-cameraPosition.xz);
     // En vuelo el relieve no se dibuja debajo: deshacer el piso dejaba ver el cielo.
     float borde=smoothstep(260.,400.,distSuelo)*(1.-enVuelo);
     if(distSuelo>525.&&enVuelo<.5)discard;
     if(vW.y>22.){
      vec3 verde=mix(vec3(.045,.072,.036),vec3(.042,.044,.030),timeOfDay);
      float e=smoothstep(22.,64.,vW.y)*borde;
      gl_FragColor.rgb=mix(gl_FragColor.rgb,verde,e*.93);
      if(e>.1&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<e)discard;
     }
    `)
   }
   const muro=muros.has(key)
   s.fragmentShader=(cristal?caminoReflejo()+vidrioGLSL+(brillo.activo?destelloGLSL:''):'')+'uniform float timeOfDay,enVuelo; varying vec3 vW;\n'+(muro||key==='urbano'?camposMuro:'')+Object.entries(uniforms).filter(([,v])=>v!==mats.sonda).map(([k,v])=>'uniform '+(v.isMatrix4?'mat4':'sampler2D')+' '+k+';').join('\n')+'\n'+s.fragmentShader.replace('#include <opaque_fragment>',(muro?murosGLSL:'')+(key==='urbano'?conPatina(shader):key==='glass'?conCortina(shader):shader)+'\n#include <opaque_fragment>')
   if(indirecta)mats.iluminacion.instalar(s)
   solMovil.instalar(s,key)
   mats.nubes?.instalar(s)
  }
  // El vidrio conserva su clave por nombre (su código lo cambia óptica).
  if(!cristal)m.customProgramCacheKey=claveCodigo(m,key)
 }else{
  m.onBeforeCompile=s=>solMovil.instalar(s,key)
  m.customProgramCacheKey=claveCodigo(m,key)
 }
 mats[key]=m;return m
}
// Suelos hechos fuera de este archivo (pistas de los aeropuertos): reciben la
// sombra del jugador, los carros y la avioneta con el mismo código de la calle.
mats.sombraSuelo=s=>{
 s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;')
 s.fragmentShader='varying vec3 vW;\n'+s.fragmentShader
 solMovil.instalar(s,'road')
}
// Mancha de contacto de los carros, más ancha y oscura donde no llega el sol (contacto.js).
mats.contacto={plano:()=>planoContacto(T),material:mapa=>sombraContacto(T,mapa)}
function ladrilloVirrey(){
 if(mats.ladrilloVirrey)return
 // Un paño repetible de 4.8 m con juntas finas y medias piezas alternadas.
 const c=document.createElement('canvas');c.width=c.height=512
 const g=c.getContext('2d')
 g.fillStyle='#837574';g.fillRect(0,0,512,512)
 let estado=743
 const variar=()=>((estado=Math.imul(estado,1664525)+1013904223)>>>0)/4294967296
 const tonos=['#b37b67','#a57868','#b68474','#ad7762','#ad806f','#a07261','#936b60','#9d7467']
 for(let j=0;j<40;j++)for(let i=-1;i<20;i++){
  const a=(i+.5*(j%2))*25.6,h=j*12.8
  g.fillStyle=tonos[Math.floor(variar()*tonos.length)]
  g.fillRect(a+.35,h+.36,24.88,12.08)
  g.fillStyle='rgba(255,225,201,.21)';g.fillRect(a+.55,h+.6,24.3,.82)
  g.fillStyle='rgba(42,32,31,.26)';g.fillRect(a+.55,h+11.8,24.3,.83)
 }
 const map=new T.CanvasTexture(c)
 map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=8;map.colorSpace=T.SRGBColorSpace
 addMat('ladrilloVirrey',null,{map})
}
// Las texturas que todavía vienen en camino (texturasAparte.js): los materiales no las esperan, el primer dibujo sí.
export let texturasListas=Promise.resolve()
export async function setup(){
 anticiparActores()
 const gi=new URLSearchParams(globalThis.location?.search).get('gi')
 const luz=gi==='0'?null:prepararLuz(T,gi)
 const files='red_brick red_bricks_04 red_bricks_04N concrete_wall_004 concrete_pavement_02 concrete_pavement_02N concrete_floor_02 red_brick_pavers asphalt_02 asphalt_02N cesped cortezas oak ash arbolado sky ao wooden_lounge lebombo variacion_suelo granos_asfalto'.split(' ')
 let n=0
 const llegan=[],livianas=comprimidas(renderer)
 await Promise.all(files.map(async k=>{
  const falta=()=>{throw Error('Falta la imagen '+k)}
  // Si la liviana no llega o viene dañada, se sigue con la de siempre.
  let t=livianas.has(k)?await abrirComprimida(T,k).catch(e=>{console.warn('Sin textura liviana',k,e)}):null,traer,veces=0
  const liviana=!!t
  if(!liviana&&apartes.has(k))[t,traer]=abrirAparte(T,renderer,k+'.webp')
  else if(!liviana){
   const url=k+(k==='sky'?'.jpg?cumulos':k==='asphalt_02'||k==='asphalt_02N'?'.webp?v=2':'.webp')
   // Cada intento con otra dirección: Safari puede guardar la imagen que falló y devolver esa misma falla sin volver a pedirla.
   t=await insistir(()=>loader.loadAsync(url+(veces++?(url.includes('?')?'&':'?')+'intento='+veces:''))).catch(falta)
  }
  tex[k]=t
  if(!k.endsWith('N')&&k!=='ao'&&k!=='variacion_suelo'&&k!=='granos_asfalto')t.colorSpace=T.SRGBColorSpace
  if(!['ash','oak','arbolado','ao','sky'].includes(k))t.wrapS=t.wrapT=T.RepeatWrapping
  if(k!=='variacion_suelo'&&k!=='arbolado')t.anisotropy=maxAniso
  // La oclusión del núcleo sólo se lee en rojo: un byte por texel, no cuatro.
  if(k==='ao')t.format=T.RedFormat
  if(traer)llegan.push(traer().catch(falta))
  else if(telefono&&!liviana)t.onUpdate=soltarImagen
  $('#track').style.setProperty('--avance',++n/(files.length+3))
 }))
 texturasListas=Promise.all(llegan);texturasListas.catch(()=>{})
 if(luz){
  mats.iluminacion=await luz
  if(mats.iluminacion.restaurar)renderer.domElement.addEventListener('webglcontextrestored',mats.iluminacion.restaurar)
 }
 // Cuatro muestras fotográficas por fila. El margen evita mezclar dos
 // cortezas en los mipmaps del borde y en los troncos vistos de canto.
 tex.cortezas.repeat.x=.25
 cielo=prepararCielo(T,renderer,tex.sky,mobile||software,tex.variacion_suelo,software)
 mats.env=cielo.textura;mats.noche=levels
 mats.nubes=cielo.nubes
 scene.add(mats.nubes.cielo)
 lighting(leerHora(new URLSearchParams(globalThis.location?.search).get('hora')))
 const rt={modo:{value:0},imagen:{value:null},marco:{value:new T.Vector4(1,1,1,1)},
  historia:{vista:{value:new T.Matrix4()},peso:{value:0}},
  propio:{modo:{value:0},imagen:{value:null},marco:{value:new T.Vector4(1,1,1,1)}}}
 mats.sonda={value:mats.env,suelo:{value:0},ojo:{value:new T.Vector4(0,0,0,-1)},espejos:datosEspejos(T),trazado:{value:new T.Vector4(0,0,0,0)},triangulos:{value:null},cielo:{value:mats.env},sol:{value:reloj.rumbo},sombras:solMovil,rt}
 // El vidrio traza en una pasada previa a 1/4 de la resolución por eje.
 // ?trazo=completo: cada fragmento traza como antes; mitad y tercio, otras fracciones.
 const trazo=new URLSearchParams(globalThis.location?.search).get('trazo')
 if(!mobile&&!software&&trazo!=='completo')renderFilm.previa=trazoReducido(T,renderer,scene,rt,trazo==='mitad'?.5:trazo==='tercio'?1/3:.25)
 mats.warm=new T.MeshBasicMaterial({color:0xffdb9a});addMat('solid',null,{side:T.DoubleSide})
 // Hilos de la luz: a 8 m de altura la penumbra es más ancha que el cable. El mapa
 // de sombras los dejaba como rayas punteadas a lo largo de la calzada.
 // Copia de `solid`: comparte su programa.
 const {onBeforeCompile,customProgramCacheKey}=mats.solid
 mats.hilo=Object.assign(mats.solid.clone(),{onBeforeCompile,customProgramCacheKey,userData:{...mats.solid.userData,sinSombra:true,sinReflejo:true}})
 mats.raya=materialRaya(T,mats.solid)
 addMat('steel',null,{side:T.DoubleSide,envMap:mats.env,combine:T.MixOperation,reflectivity:.28,specular:0x7f7f7f,shininess:58})
 // Postes y piezas delgadas: trazan a resolución completa (ver cars.js).
 reflejar(mats.steel,mats.sonda,false,'postes')
 mats.steel.userData.soloEntorno=true
 addMat('brick','red_bricks_04',{normalMap:tex.red_bricks_04N,normalScale:new T.Vector2(.68,.68),specular:0x261f19,shininess:12})
 // Muros de los edificios modelados desde fotos: ver granoFoto.
 addMat('ladrilloFoto','red_bricks_04',{normalMap:tex.red_bricks_04N,normalScale:new T.Vector2(.68,.68),specular:0x261f19,shininess:12})
 addMat('concretoFoto','concrete_wall_004',{specular:0x202020,shininess:14})
 addMat('clay','red_brick',{specular:0x201916,shininess:10});addMat('cement','concrete_wall_004',{specular:0x202020,shininess:14})
 ladrilloVirrey()
 addMat('difusorVirrey',null,{},'outgoingLight+=timeOfDay*vec3(1.65,1.24,.76);')
 addMat('trunk','cortezas',{specular:0x060504,shininess:8})
 for(let k of ['oak','ash'])addMat(k,k,{alphaTest:.41,side:T.DoubleSide,shadowSide:T.DoubleSide,emissive:0x111713},brillo.activo?'':'outgoingLight*=mix(1.0,.36,timeOfDay);')
 const ao='if(abs(vW.x)<250.&&abs(vW.z+115.)<250.)outgoingLight*=mix(1.,max(.45,texture2D(lightGround,vec2((vW.x+256.)/512.,1.-(vW.z+370.)/512.)).r),.53*(1.-smoothstep(220.,248.,max(abs(vW.x),abs(vW.z+115.)))));'
 for(let [k,m] of Object.entries({grass:'cesped',paving:'concrete_pavement_02',old:'concrete_floor_02',pavers:'red_brick_pavers',paint:null}))
  addMat(k,m,k==='paving'?{normalMap:tex.concrete_pavement_02N,normalScale:new T.Vector2(.59,.59),specular:0x242421,shininess:15}:{},ao,{lightGround:tex.ao})
 addMat('glass',null,{shininess:95,specular:0x484848},`
 vec3 ray=normalize(vW-cameraPosition);
 vec3 norm=inverseTransformDirection(normal,viewMatrix);
 vec3 r=reflect(ray,norm);
 float room=vColor.r,nd=abs(dot(norm,ray));
 bool ventana=vUv.y< -1022.;
 float seed=fract(81.3*room+(ventana?floor(vUv.x)*.313:floor(vW.y/3.1)*.1134));
 float side=dot(vW.xz,vec2(norm.z,-norm.x));
 float along=dot(ray.xz,vec2(norm.z,-norm.x));
 //cortina:reflejo
 vec3 espejo=r;
 //cortina:entorno
 vec3 sol=solEscena;
 ${brillo.activo?'env+=directLight.color*destelloVidrio(normalize(espejo),sol);':`float destello=pow(max(0.,dot(espejo,sol)),420.);
 env+=vec3(1.6,1.24,.88)*destello;`}
 // Una cara de torre ya tiene su propio interior. Evitar panoramas y
 // persianas de vivienda en esa cara.
 if(!cortina){
  float fresnel=.115+.85*pow(1.-clamp(nd,0.,1.),4.);
  float distancia=length(cameraPosition-vW);
  vec2 look=vec2(atan(along,nd)*.159+seed,clamp(.51+ray.y*.24,.08,.92));
  float blinds=smoothstep(.64,.65,seed);
  float luzSala=1.;
  if(ventana&&blinds<1.){
   vec3 pared=salaInterior(vec2(fract(vUv.x),vUv.y+1024.),vec2(-along,ray.y)*vec2(.82,1.18)/max(nd,.09),seed);
   look=pared.xy;
   luzSala=pared.z;
  }
  // Derivadas comunes para elegir un solo panorama por fragmento.
  vec2 dxSala=dFdx(look),dySala=dFdy(look);
  vec3 inside=vec3(0.);
  if(blinds<1.){
   vec3 cuarto=seed<.51?textureGrad(roomA,look,dxSala,dySala).rgb:textureGrad(roomB,look,dxSala,dySala).rgb;
   inside=cuarto*luzSala*(ventana?1.23:1.);
  }
  float franjas=(vW.y+ray.y*.07)*11.;
  // Integrar la franja oscura (19,5 % del periodo) sobre la huella
  // del píxel, incluso si cruza la unión de dos lamas. La transición
  // conserva la media de la persiana cuando ya no se distingue cada lama.
  float huella=max(.11,fwidth(franjas));
  vec2 extremos=fract(franjas)+vec2(-.5,.5)*huella;
  vec2 sombraLama=floor(extremos)*.195+min(fract(extremos),vec2(.195));
  float cobertura=clamp((sombraLama.y-sombraLama.x)/huella,0.,1.);
  float slats=1.-mix(cobertura,.195,smoothstep(.16,.58,huella));
  vec3 shades=mix(vec3(.07,.065,.05),vec3(.23,.19,.14),slats);
  float lit=step(.39,seed)*prendidasLocal(timeOfDay,vW.y)+step(.94,seed)*.12;
  vec3 tint=mix(vec3(.62,.81,.94),${brillo.activo?'vec3(.74,.80,.86)':'vec3(.26,.36,.56)'},timeOfDay);
  vec3 interior=mix(inside,shades,blinds)*(.06+.19*room+lit*vec3(1.62,.85,.36));
  outgoingLight=(1.-fresnel)*interior*(.69+.22*nd)+env*tint*(.235+fresnel*.66)+outgoingLight*.063;
  if(vColor.b>.27&&vColor.b>vColor.r*3.)outgoingLight=outgoingLight*vec3(.28,.57,.90)+env*vec3(.018,.063,.16);
  outgoingLight+=(1.-smoothstep(8.,35.,distancia))*mix(.024,.097,timeOfDay)*inside*(1.-.7*blinds);
 }
 //cortina:sombra
 `,{sonda:mats.sonda,roomA:tex.wooden_lounge,roomB:tex.lebombo}).defines={USE_UV:1}
 addMat('road','asphalt_02',{normalMap:tex.asphalt_02N,normalScale:new T.Vector2(.28,.28),specular:0x080808,shininess:17},ao+`

 outgoingLight*=.99;
 `,{lightGround:tex.ao})
 variarSuelos(mats,tex.variacion_suelo,T.ShaderChunk,new URLSearchParams(globalThis.location?.search).get('asfalto')==='triple',tex.granos_asfalto)
 const briznas=addMat('briznas',null,{side:T.DoubleSide})
 mats.grass.vegetacion=vegetacion(T,scene,briznas,mobile||software)
}
const focoSol=V(0,0,0)
let sondaLocal,corteVista,last=V(1000,0,1000)
let gradual
export let ciclosSol,lejos
export function iniciarEncuadre(){
 if(corteVista)return
 corteVista=prepararEncuadre(T,scene,camera,mobile,!mobile,enVuelo,mobile&&telefono&&renderer.extensions.has('WEBGL_multi_draw'))
 // El núcleo recibe calleFija tras asentar el terreno, antes del primer dibujo.
 if(!mobile&&new URLSearchParams(location.search).get('solGradual')!=='0'){
  gradual=solGradual(T,renderer,scene,sun)
  ciclosSol=gradual.datos
 }
}
// Mientras se muestra la carga, la GPU ya está dibujando las primeras vistas.
// Adelantar el recorte de las mallas visibles y de sus sombras en ese intervalo.
export function adelantarRecortes(){
 corteVista?.adelantar(1.5)
 gradual?.preparar(1)
}
export function iniciarReflejos(){
 if(!sondaLocal)sondaLocal=reflejos(T,scene,renderer,camera,mats,software,mobile)
}
// El rebote y los vidrios siguen al sol que llega a la cámara, y el resplandor al
// del aire que tiene delante. El resto lo decide cada punto en su sombreador.
let solAqui=1
function seguirMontana(){
 montana.actualizar(reloj.rumbo)
 uniformesAire.solEnAire.value=montana.aireEn(camera.position)
 const s=montana.solEn(camera.position)
 if(Math.abs(s-solAqui)<.004&&(s===solAqui||s>0&&s<1))return
 solAqui=s
 atenuarRebote(s)
 iluminarReflejos({...luz,sol:luz.sol*s})
}
// Las pasadas de un cuadro (siluetas, espejos, vista) comparten la pose, pero
// Three recalcula y vuelve a subir los huesos en cada una. Repetir la subida
// en la vista principal cierra su pasada a medio dibujar. Fuera de draw
// (precompilar, medir una figura) se actualiza siempre.
let poseCuadro=0,enDibujo=false
{
 const actualizar=T.Skeleton.prototype.update
 T.Skeleton.prototype.update=function(){
  if(enDibujo){
   if(this.poseCuadro===poseCuadro)return
   this.poseCuadro=poseCuadro
  }
  actualizar.call(this)
 }
}
export function draw(medirFase,detalle,avioneta){
 // Con los gráficos perdidos crear un programa o un destino falla, y ese error detenía el juego aunque después volvieran.
 if(renderer.getContext().isContextLost?.())return
 poseCuadro++;enDibujo=true
 try{dibujarCuadro(medirFase,detalle,avioneta)}finally{enDibujo=false}
}
// Marcar a la gente y los vehículos para la reconstrucción. juego.js lo llama
// durante la carga con los materiales de los carros, antes de compilarlos.
let actores
export function anticiparActores(materiales=[]){
 renderFilm.decidir()
 if(!naceReducida&&!renderFilm.reconstruye)return false
 actores??=marcarActores(T,scene,renderer,mats,()=>naceReducida||renderFilm.reconstruye)
 actores.marcar(materiales)
 return true
}
// Histéresis sobre el terreno, no sobre la cota de Bogotá. Conservar los
// destinos y los programas WebGL al cruzar el umbral evita recompilar al bajar.
// El mapa lejano sigue a cualquier altura: es el que da las sombras de los edificios.
let alto=false
function sombrasDeVuelo(altura){
 const fuera=altura>=(alto?55:75)
 sh.intensity=fuera?0:1-T.MathUtils.smoothstep(altura,30,75)
 if(fuera!==alto){
  alto=fuera
  // Una subida de geometría también puede invalidar el mapa entre pasadas.
  // Bloquear la luz, además del indicador global del renderer.
  sh.autoUpdate=!alto
  sh.needsUpdate=!alto
  last.set(Infinity,0,0)
  // Las lecturas de materiales externos también quedan fuera del mapa.
  if(alto)sh.matrix.set(0,0,0,2,0,0,0,2,0,0,0,2,0,0,0,1)
 }
 if(alto){
  // Cambiar la hora en crucero también debe mover el sol y los reflejos.
  sun.position.copy(sun.target.position).addScaledVector(reloj.rumbo,137)
  renderer.shadowMap.needsUpdate=false
 }
}
let enAlto=0
function dibujarCuadro(medirFase,detalle,avioneta){
 renderFilm.decidir()
 // Desde el primer dibujo manda la escala real, que puede cambiar en el menú.
 naceReducida=false
 if(renderFilm.reconstruye){if(!actores)anticiparActores();actores()}
 const ahora=performance.now()
 seguirMontana()
 mats.nubes?.avanzar(ahora)
 mats.grass.vegetacion.actualizar(camera.position,ahora*.001)
 mats.iluminacion?.actualizar?.(camera.position.x,camera.position.z)
 // Trasladar la misma proyección hacia la salida del túnel. Los 8 m
 // de reserva cubren también el avance de la cámara entre refrescos.
 focoSol.set(0,0,-adelantoSol).applyQuaternion(camera.quaternion).add(camera.position)
 if(avioneta)sombrasDeVuelo(avioneta.alturaVuelo)
 if(!alto&&last.distanceToSquared(focoSol)>64){
   last.copy(focoSol)
   // Ajuste al texel del mapa de sombra en los dos ejes del sol.
   const dir=reloj.rumbo
   const u=V(0,1,0).cross(dir).normalize(),v=dir.clone().cross(u)
   const paso=2*radio/sh.mapSize.x,p=sun.target.position.copy(last)
   for(const eje of [u,v]){
    const n=p.dot(eje)
    p.addScaledVector(eje,Math.round(n/paso)*paso-n)
   }
   sun.position.copy(p).addScaledVector(dir,137)
   renderer.shadowMap.needsUpdate=true
 }
 iniciarReflejos()
 // Usar la misma pose y el mismo instante de simulación en el vidrio y en la calle.
 scene.updateMatrixWorld()
 camera.updateMatrixWorld()
 solMovil.preparar(!alto)
 if(avioneta&&!alto)avioneta.proyectar(solMovil)
 // El entorno ya usa sampler2DShadow en su primer dibujo. Preparar su
 // textura de profundidad antes de que el cubo o los espejos la enlacen.
 if(solMovil.lejos){lejos??=sombraLejana(T,renderer,scene,camera,mats);lejos.actualizar()}
 medirFase?.('Escena')
 // Arriba no se distinguen los reflejos de la calle, y capturarlos cuesta de 10 a 12 ms por cuadro: una vuelta cada 20 s.
 if(alto?enAlto++%1200<120:!(enAlto=0))sondaLocal(hour,detalle)
 medirFase?.('Reflejos')
 if(!alto)solMovil.dibujar()
 else renderer.shadowMap.needsUpdate=false
 medirFase?.('Sombras')
 const auto=scene.matrixWorldAutoUpdate
 scene.matrixWorldAutoUpdate=false
 try{
  iniciarEncuadre()
  const actualizarSol=renderer.shadowMap.needsUpdate
  if(actualizarSol)medirFase?.('Actualizar sol')
  if(mobile&&actualizarSol){
   sh.camera.updateProjectionMatrix()
   sh.updateMatrices(sun)
  }
  corteVista.excluir(actualizarSol&&!gradual,mobile&&actualizarSol?sh.camera:null)
  detalle?.('Encuadre')
  if(gradual&&actualizarSol)gradual.dibujar(()=>renderFilm(scene,hour,detalle),camera,corteVista.restaurar)
  else renderFilm(scene,hour,detalle)
 }finally{corteVista?.restaurar();scene.matrixWorldAutoUpdate=auto}
 if(!alto)gradual?.programar()
}
// Indexed, spatially chunked geometry with shared materials
export class Batch{
 // Desde el aire no miden ni un píxel a más de 450 m, y cada uno es otra llamada de dibujo (encuadre.js).
 static menudos=new Set(['paint','raya','senalSitp','senalVia','escaparates','difusorVirrey','warm','vidrioSitp'])
 // Materiales sin mapa ni lectura de UV: no se guarda ni se sube el atributo uv (8 bytes menos por vértice).
 static sinUV=new Set(['solid','paint','steel','warm','hilo','difusorVirrey'])
 // El vidrio saca de vColor.r la semilla de cada cuarto (81.3*room): redondear a 16 bits apaga o corre ventanas.
 static colorExacto=new Set(['glass'])
 // Fachadas y torres ubican ladrillo y placas con dot(posición, normal): a 13 km del origen 16 bits los corren 25 cm.
 static normalExacta=new Set(['urbano'])
 // Suelos cuyas normales se recalculan al apoyar el sector en el relieve (ciudad.js): conservan Float32 hasta entonces.
 static suelosNormales=new Set(['grass','road','adoquinUsaquen','old','paving'])
 static uv=[0,0,1,0,1,1,0,1]
 // En qué grupo nació cada malla. Una plantilla que se guarda y se vuelve a usar no nace en la cuadra que la muestra.
 static grupoDe=new WeakMap()
 static circulos=new Map()
 // Compacta normales Float32 a Int8 (4 B/v) si todas caben con error < 1e-4 por componente; si no, Int16 (8 B/v).
 static *empacarNormal(g,unitarias=false){
  const n=g.attributes.normal
  if(!n||!(n.array instanceof Float32Array)||n.itemSize!==3||n.isInterleavedBufferAttribute)return
  const a=n.array,total=n.count
  let chica=true
  for(let i=0;i<total;i++){
   const j=i*3,x=a[j],y=a[j+1],z=a[j+2],l2=x*x+y*y+z*z
   if(!(l2<=1.02))return
   if(chica&&l2){const k=127/Math.sqrt(l2),u=x*k,v=y*k,w=z*k;chica=Math.abs(u-Math.round(u))<.0127&&Math.abs(v-Math.round(v))<.0127&&Math.abs(w-Math.round(w))<.0127}
   if(unitarias&&!chica)break
   if((i&16383)===16383)yield
  }
  const tope=chica?127:32767,b=new (chica?Int8Array:Int16Array)(total*4)
  for(let i=0;i<total;i++){
   const j=i*3,k=i*4,x=a[j],y=a[j+1],z=a[j+2],l2=x*x+y*y+z*z
   const inv=l2===0?0:Math.abs(l2-1)<1e-5?tope:tope/Math.sqrt(l2)
   b[k]=Math.round(x*inv);b[k+1]=Math.round(y*inv);b[k+2]=Math.round(z*inv)
   if((i&8191)===8191)yield
  }
  g.setAttribute('normal',new T.BufferAttribute(b,4,true))
  // La de decimales ya no la tiene nadie.
  a.buffer.transfer?.(0)
 }
 // Las caras vecinas repiten esquinas: la misma posición, normal, color y lámina. Guardar una y apuntar el índice a ella deja cada
 // triángulo con los mismos números y en el mismo orden. Basta recordar las últimas de cada casilla: casi todas las repetidas
 // salen seguidas, y lo que viene después (copiar, apoyar, subir, reflejar) trabaja con menos vértices.
 static casillas=new Int32Array(4096)
 static destinos=new Uint32Array(16384)
 static *unir(o){
  const total=o.pos.length/3
  if(total<64)return
  // Comparar por palabras de 32 bits: dos por normal o color compactos, tres en decimales.
  const ver=a=>new Uint32Array(a.buffer,a.byteOffset,a.byteLength>>2),P=ver(o.pos.array),U=o.u?ver(o.u.array):null
  const datos=l=>[ver((l.lista??l).array),l.lista&&!l.ancha?2:3],[N,nn]=datos(o.n),[C,nc]=datos(o.c)
  // Se prestan mientras dura la pasada: entre turnos puede empezar otra malla.
  const lugares=Batch.casillas??new Int32Array(4096),destinos=Batch.destinos?.length>=total?Batch.destinos:new Uint32Array(Math.ceil(total*1.25))
  Batch.casillas=Batch.destinos=null
  lugares.fill(-1)
  // La vuelta por vértice va en funciones corrientes: dentro de un generador el motor no la optimiza y tarda cuatro veces más.
  let q=0
  for(let i=0;i<total;i+=16384){
   if(i)yield
   q=Batch.unirTramo(P,N,nn,C,nc,U,lugares,destinos,i,Math.min(i+16384,total),q)
  }
  if(q<total){
   const indices=o.i.array,ni=o.i.length
   for(let i=0;i<ni;i+=65536){
    if(i)yield
    Batch.apuntar(indices,destinos,i,Math.min(i+65536,ni))
   }
   o.pos.length=3*q
   for(const l of [o.n,o.c])if(l.recortar)l.recortar(q);else l.length=3*q
   if(o.u)o.u.length=2*q
  }
  Batch.casillas=lugares
  // Lo grande se devuelve ya: no vale la pena guardarlo para la próxima malla enorme.
  if(destinos.length<=65536)Batch.destinos=destinos;else destinos.buffer.transfer?.(0)
 }
 static unirTramo(P,N,nn,C,nc,U,lugares,destinos,desde,hasta,q){
  for(let i=desde;i<hasta;i++){
   const a=3*i,b=nn*i,d=nc*i,f=2*i,x=P[a],y=P[a+1],z=P[a+2]
   // Los bits altos de la mantisa son los que cambian de una esquina a otra.
   const h=Math.imul(x>>>9,73856093)^Math.imul(y>>>9,19349663)^Math.imul(z>>>9,83492791)^Math.imul(N[b]^N[b+1]>>>3,2654435761)
   const k=(h^h>>>12^h>>>24)&4095,e=lugares[k]
   if(e>=0){
    const A=3*e,B=nn*e,D=nc*e,F=2*e
    if(P[A]===x&&P[A+1]===y&&P[A+2]===z&&N[B]===N[b]&&N[B+1]===N[b+1]&&(nn<3||N[B+2]===N[b+2])&&
     C[D]===C[d]&&C[D+1]===C[d+1]&&(nc<3||C[D+2]===C[d+2])&&(U===null||U[F]===U[f]&&U[F+1]===U[f+1])){destinos[i]=e;continue}
   }
   if(q!==i){
    const s=3*q,t=nn*q,v=nc*q
    P[s]=x;P[s+1]=y;P[s+2]=z;N[t]=N[b];N[t+1]=N[b+1];C[v]=C[d];C[v+1]=C[d+1]
    if(nn>2)N[t+2]=N[b+2]
    if(nc>2)C[v+2]=C[d+2]
    if(U!==null){U[2*q]=U[f];U[2*q+1]=U[f+1]}
   }
   lugares[k]=destinos[i]=q++
  }
  return q
 }
 static aOcho(d,b,desde,hasta){for(let i=desde;i<hasta;i++)b[i]=Math.round(d[i]*127/32767)}
 static apuntar(indices,destinos,desde,hasta){for(let i=desde;i<hasta;i++)indices[i]=destinos[indices[i]]}
 static Lista=class{
  // Sólo se reciclan listas de trabajo, nunca atributos vivos en Three.
  // Hasta dos reservas por tamaño y tipo, menos de 12 MiB en total.
  static flotantes=new Map()
  static indices=new Map()
  static normales=new Map()
  static colores=new Map()
  constructor(Tipo){
   const L=Batch.Lista
   this.reservas=Tipo===Float32Array?L.flotantes:Tipo===Int16Array?L.normales:Tipo===Uint16Array?L.colores:L.indices
   this.array=this.reservas.get(48)?.pop()??new Tipo(48)
   this.length=0
  }
  devolver(){
   const datos=this.array,n=datos.length
   if(datos.byteLength<=48*16384){
    let libres=this.reservas.get(n)
    if(!libres)this.reservas.set(n,libres=[])
    if(libres.length<2){libres.push(datos);return}
   }
   // Lo que no se recicla se suelta ya. Esperando al recolector se juntaban
   // cientos de MiB de listas a medio crecer mientras se armaban las cuadras.
   datos.buffer.transfer?.(0)
  }
  crecer(){
   let n=this.array.length*2
   while(n<this.length)n*=2
   const nuevo=this.reservas.get(n)?.pop()??new this.array.constructor(n)
   nuevo.set(this.array)
   this.devolver()
   return this.array=nuevo
  }
  reservar(n){
   this.length+=n
   return this.length>this.array.length?this.crecer():this.array
  }
  push(a,b,c,d,e,f){
   const i=this.length,n=arguments.length,fin=i+n
   let datos=this.array
   if(fin>datos.length)datos=this.crecer()
   datos[i]=a;datos[i+1]=b
   if(n>=3)datos[i+2]=c
   if(n>=4)datos[i+3]=d
   if(n>=5)datos[i+4]=e
   if(n>=6)datos[i+5]=f
   this.length=fin
  }
  fill(valor,desde){this.array.fill(valor,desde,this.length)}
  // `n` vértices con los mismos tres datos.
  poner(n,x,y,z){
   const i=this.length,d=this.reservar(3*n)
   for(let j=i;j<this.length;j+=3){d[j]=x;d[j+1]=y;d[j+2]=z}
  }
 }
 // Normales o colores que nacen en 16 bits, cuatro datos por vértice, sin pasar por un arreglo de decimales. `length` cuenta de a
 // tres, como en las demás listas. Lo que no cabe (un color mayor que 1, una normal cuyo largo dice algo) la pasa a decimales.
 static Compacta=class{
  constructor(color){
   this.color=color;this.chica=!color;this.ancha=false;this.length=0
   this.lista=new Batch.Lista(color?Uint16Array:Int16Array)
   this.x=this.y=this.z=NaN;this.a=this.b=this.c=0
  }
  // Las caras seguidas suelen repetir el dato: se calcula una vez.
  medir(x,y,z){
   if(this.color){
    if(!(x>=0&&x<=1&&y>=0&&y<=1&&z>=0&&z<=1))return false
    this.a=Math.round(x*65535);this.b=Math.round(y*65535);this.c=Math.round(z*65535)
   }else{
    const l2=x*x+y*y+z*z
    if(!(Math.abs(l2-1)<2e-3||l2===0))return false
    const k=l2===0||Math.abs(l2-1)<1e-5?1:1/Math.sqrt(l2),X=x*k,Y=y*k,Z=z*k
    this.a=Math.round(X*32767);this.b=Math.round(Y*32767);this.c=Math.round(Z*32767)
    // ¿Alcanza con 8 bits? Error por componente menor que 1e-4.
    if(this.chica){const u=X*127,v=Y*127,w=Z*127;this.chica=Math.abs(u-Math.round(u))<.0127&&Math.abs(v-Math.round(v))<.0127&&Math.abs(w-Math.round(w))<.0127}
   }
   this.x=x;this.y=y;this.z=z
   return true
  }
  poner(n,x,y,z){
   if(!this.ancha&&(x!==this.x||y!==this.y||z!==this.z)&&!this.medir(x,y,z))this.ensanchar()
   this.length+=3*n
   if(this.ancha){this.lista.poner(n,x,y,z);return}
   const {lista,a,b,c}=this,i=lista.length,d=lista.reservar(4*n)
   for(let j=i;j<lista.length;j+=4){d[j]=a;d[j+1]=b;d[j+2]=c;d[j+3]=0}
  }
  push(a,b,c,d,e,f){this.poner(1,a,b,c);if(arguments.length>3)this.poner(1,d,e,f)}
  ensanchar(){
   if(this.ancha)return
   const vieja=this.lista,d=vieja.array,k=this.color?65535:32767,nueva=this.lista=new Batch.Lista(Float32Array)
   const w=nueva.reservar(this.length)
   for(let i=0,j=0;i<this.length;i+=3,j+=4){w[i]=d[j]/k;w[i+1]=d[j+1]/k;w[i+2]=d[j+2]/k}
   vieja.devolver();this.ancha=true
  }
  recortar(vertices){this.length=3*vertices;this.lista.length=(this.ancha?3:4)*vertices}
  devolver(){this.lista.devolver()}
 }
 static lote(m,compactar=true,soldar=compactar){
  const editable=m==='grass'||m==='paving',A=Batch.Lista
  // El arbolado consulta y modifica el terreno antes de terminarlo. Sus
  // coordenadas y colores intermedios conservan la precisión de Number.
  return {m,pos:editable?[]:new A(Float32Array),n:compactar&&m!=='baldosaT'&&!Batch.normalExacta.has(m)&&!Batch.suelosNormales.has(m)?new Batch.Compacta(false):new A(Float32Array),
   c:editable?[]:compactar&&!Batch.colorExacto.has(m)?new Batch.Compacta(true):new A(Float32Array),
   u:soldar&&Batch.sinUV.has(m)?null:new A(Float32Array),i:editable?[]:new A(Uint32Array)}
 }
 constructor(group=scene,split=true,compactar=true){
  this.g=group;this.chunks={};this.split=split;this.compactar=compactar&&Batch.compacto!==false
  // En celular no nace compacto, pero sí sin vértices repetidos ni láminas que nadie lee: todo lo que sigue es más chico.
  this.soldar=compactar
  this.origen=V();this.lado=V();this.normal=V()
 }
 face(m,p,c,uv=Batch.uv,norms=null){
  const colores=Array.isArray(c),A=p[0],B=p[1],C=p[2]
  // Mantener el corte y orden de las losas. Solo nacen los dos vértices
  // intermedios por corte, sin copiar las cuatro esquinas en cada mitad.
  if(p.length===4&&!norms&&!colores&&A[1]<.65&&C[1]<.65&&(this.g===scene||this.subdividir)){
   const u=Math.hypot(A[0]-B[0],A[2]-B[2]),v=Math.hypot(B[0]-C[0],B[2]-C[2])
   const paso=m==='road'||m==='paint'?2.8:4
   if(Math.max(u,v)>paso){
    const D=p[3],mid=(a,b)=>[(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5]
    const [s,t,e,f,g,h,k,l]=uv
    if(u>v){
     const M=mid(A,B),N=mid(C,D),a=(s+e)*.5,b=(t+f)*.5,d=(g+k)*.5,r=(h+l)*.5
     this.face(m,[A,M,N,D],c,[s,t,a,b,d,r,k,l])
     this.face(m,[M,B,C,N],c,[a,b,e,f,g,h,d,r])
    }else{
     const M=mid(B,C),N=mid(D,A),a=(e+g)*.5,b=(f+h)*.5,d=(k+s)*.5,r=(l+t)*.5
     this.face(m,[A,B,M,N],c,[s,t,e,f,a,b,d,r])
     this.face(m,[N,M,C,D],c,[d,r,a,b,g,h,k,l])
    }
    return
   }
  }
  // Agrupar por material excepto las mallas de mucha densidad. Separar
  // muros y árboles limita el tamaño de una actualización de índice al girar.
  const agrupar=this.porMaterial||this.agruparOpacos&&!mats[m]?.transparent
  const tam=agrupar?96:64
  const dividir=this.split&&(!agrupar||m==='solid'||m==='oak'||m==='ash')
  const key=dividir?m+'_'+Math.floor(A[0]/tam+.5)+'_'+Math.floor(A[2]/tam+.5):m
  const o=this.chunks[key]??=Batch.lote(m,this.compactar,this.soldar),a=o.pos.length/3
  // Las caras planas comparten una normal y normalmente un color. Los
  // vectores de trabajo pertenecen al lote y no se guardan en las mallas.
  if(!norms){
   const origen=this.origen.fromArray(A),lado=this.lado.fromArray(C).sub(origen)
   const normal=this.normal.fromArray(B).sub(origen).cross(lado)
   // Con las tres primeras esquinas en línea, la normal sale de la otra mitad del cuadrilátero.
   if(p.length>3&&normal.lengthSq()<1e-8){normal.copy(lado);normal.cross(lado.fromArray(p[3]).sub(origen))}
   normal.normalize()
  }
  const color=colores?null:col(c)
  const cantidad=p.length
  // Reservar una vez por cara y atributo en los lotes no editables.
  if(o.pos.array){
   const pos=o.pos.reservar(3*cantidad),tex=o.u?.reservar(2*cantidad)
   for(let j=0,k=a*3,l=a*2;j<cantidad;j++,k+=3,l+=2){
    const v=p[j]
    pos[k]=v[0];pos[k+1]=v[1];pos[k+2]=v[2]
    if(tex){tex[l]=uv[j*2];tex[l+1]=uv[j*2+1]}
   }
   if(color)o.c.poner(cantidad,color.r,color.g,color.b)
   else for(let j=0;j<cantidad;j++){const co=col(c[j]);o.c.poner(1,co.r,co.g,co.b)}
  }else for(let j=0;j<cantidad;j++){
   const co=color||col(c[j]),v=p[j]
   o.pos.push(v[0],v[1],v[2]);o.c.push(co.r,co.g,co.b);o.u.push(uv[j*2],uv[j*2+1])
  }
  if(!norms){const {x,y,z}=this.normal;o.n.poner(cantidad,x,y,z)}
  else for(let j=0;j<cantidad;j++){
   const n=norms[j]
   if(n.isVector3)o.n.poner(1,n.x,n.y,n.z);else o.n.poner(1,n[0],n[1],n[2])
  }
  o.i.push(a,a+1,a+2);if(p.length===4)o.i.push(a,a+2,a+3)
 }
 raya(p,c,uv){this.face('raya',p,c,uv)}
 box(m,c,x,y,z,w,h,d,angle=0){
  this.apoyoSalto?.(m,x,y,z,w,h,d,angle)
  let u=Math.cos(angle),v=Math.sin(angle)
  let p=(i,j,k)=>[x+(i*w*u-k*d*v)*.5,y+j*h*.5,z+(i*w*v+k*d*u)*.5]
  let A=p(-1,-1,1),B=p(1,-1,1),C=p(1,1,1),D=p(-1,1,1),E=p(-1,-1,-1),F=p(1,-1,-1),G=p(1,1,-1),H=p(-1,1,-1)
  this.face(m,[A,B,C,D],c);this.face(m,[F,E,H,G],c);this.face(m,[B,F,G,C],c);this.face(m,[E,A,D,H],c);this.face(m,[D,C,G,H],c);this.face(m,[E,F,B,A],c)
 }
 rod(m,c,a,b,r,s=r,N=7,franja=0){
  if(!(N>0))return
  let circulo=Batch.circulos.get(N)
  if(!circulo){
   const cantidad=Math.ceil(N)+1
   circulo=new Float64Array(cantidad*2)
   for(let i=0;i<cantidad;i++){
    const angulo=i*2*PI/N
    circulo[2*i]=Math.cos(angulo);circulo[2*i+1]=Math.sin(angulo)
   }
   Batch.circulos.set(N,circulo)
  }
  const axis=V(...b).sub(V(...a)).normalize(),u=V(0,0,1).cross(axis)
  if(u.lengthSq()<.001)u.set(1,0,0).cross(axis)
  u.normalize()
  const v=axis.cross(u),n=V()
  // En una cuadra sin divisiones cada lado del tubo comparte la arista
  // anterior. Mantener la costura final (otra UV) y el orden de los triángulos.
  // Los filtros de fachada necesitan recibir cada cara por separado.
  if(this.soldar&&!this.split&&this.g?.userData?.calleFija&&this.face===caraPropia&&!Array.isArray(c)&&
     (m==='trunk'||m==='solid'||m==='steel'||m==='hilo')){
   const o=this.chunks[m]??=Batch.lote(m,this.compactar,this.soldar),color=col(c)
   for(let i=0;i<circulo.length;i+=2){
    n.copy(u).multiplyScalar(circulo[i]).addScaledVector(v,circulo[i+1])
    const j=o.pos.length/3,t=franja+(i/2)/N
    o.pos.push(a[0]+n.x*r,a[1]+n.y*r,a[2]+n.z*r,b[0]+n.x*s,b[1]+n.y*s,b[2]+n.z*s)
    o.n.poner(2,n.x,n.y,n.z);o.c.poner(2,color.r,color.g,color.b)
    if(o.u)o.u.push(t,0,t,1)
    if(i)o.i.push(j-2,j,j+1,j-2,j+1,j-1)
   }
   return
  }
  const h=V(),A=[],B=[],C=[],D=[],p=[A,B,C,D],normales=[n,h,h,n],uv=[0,0,0,0,0,1,0,1]
  const punto=(salida,o,d,radio)=>{
   salida[0]=o[0]+d.x*radio;salida[1]=o[1]+d.y*radio;salida[2]=o[2]+d.z*radio
  }
  n.copy(u).multiplyScalar(circulo[0]).addScaledVector(v,circulo[1])
  punto(A,a,n,r);punto(D,b,n,s)
  for(let i=0;i<N;i++){
   const j=2*(i+1)
   h.copy(u).multiplyScalar(circulo[j]).addScaledVector(v,circulo[j+1])
   punto(B,a,h,r);punto(C,b,h,s)
   uv[0]=uv[6]=franja+i/N;uv[2]=uv[4]=franja+(i+1)/N
   this.face(m,p,c,uv,normales)
   n.copy(h)
   A[0]=B[0];A[1]=B[1];A[2]=B[2]
   D[0]=C[0];D[1]=C[1];D[2]=C[2]
  }
 }
 // Limitar las copias por turno. Float32BufferAttribute(array) y setIndex(array)
 // vuelven a convertir en bloque cada lista de números de JavaScript.
 *terminar(){
  let usados=0
  for(const o of Object.values(this.chunks)){
   const mat=(this.materiales??mats)[o.m]??(o.m==='raya'?mats.raya??mats.solid:null)
   if(!mat)throw Error(o.m)
   const suelo=o.m==='baldosaT'||Batch.suelosNormales.has(o.m)||!!mat.userData?.normalesSuelo,dejaNormal=!this.compactar||suelo
   // Los suelos no: sus normales se vuelven a calcular por vértice sobre el relieve.
   if(this.soldar&&!suelo&&o.pos.array)yield* Batch.unir(o)
   const g=new T.BufferGeometry(),nv=o.pos.length/3,Tipo=nv>65535?Uint32Array:Uint16Array
   for(const [k,attr,s] of [['position','pos',3],['color','c',3],['normal','n',3],['uv','u',2],['index','i',1]]){
    const a=o[attr]
    if(!a)continue
    if(a.lista){
     // Un suelo que sólo se supo suelo al final recalcula sus normales: necesita decimales.
     if(k==='normal'&&dejaNormal)a.ensanchar()
     if(!a.ancha){
      // Int8 si todas las normales caben casi exactas.
      const chica=k==='normal'&&a.chica
      const d=a.lista.array,b=new (k==='color'?Uint16Array:chica?Int8Array:Int16Array)(nv*4)
      for(let j=0;j<b.length;j+=32768){
       const fin=Math.min(j+32768,b.length)
       if(chica)Batch.aOcho(d,b,j,fin)
       else b.set(d.subarray(j,fin),j)
       usados+=fin-j
       if(usados>=32768){usados=0;yield}
      }
      a.devolver();o[attr]=null
      // El color, tres datos con paso de cuatro (8 B, alineado a 4 B): sigue siendo RGB sin alfa.
      g.setAttribute(k,k==='color'?new T.InterleavedBufferAttribute(new T.InterleavedBuffer(b,4),3,0,true):new T.BufferAttribute(b,4,true))
      continue
     }
    }
    const datos=a.lista?a.lista.array:a.array,src=datos??a,len=a.length
    // Los lotes editables (césped y losas) llevan el color en una lista corriente hasta aquí.
    if(this.compactar&&k==='color'&&!datos&&!Batch.colorExacto.has(o.m)){
     let b=new Uint16Array(nv*4)
     for(let i=0;i<nv;i++){
      const j=i*3,q=i*4,R=src[j],G=src[j+1],B=src[j+2]
      // Un color fuera de 0 a 1 daría la vuelta: esa malla conserva sus decimales.
      if(!(R>=0&&R<=1&&G>=0&&G<=1&&B>=0&&B<=1)){b=null;break}
      b[q]=Math.round(R*65535);b[q+1]=Math.round(G*65535);b[q+2]=Math.round(B*65535)
      if(++usados>=10922){usados=0;yield}
     }
     if(b){
      o[attr]=null
      g.setAttribute(k,new T.InterleavedBufferAttribute(new T.InterleavedBuffer(b,4),3,0,true))
      continue
     }
    }
    const Clase=k==='index'?Tipo:Float32Array
    let array=datos
    if(datos?.length!==len||datos?.constructor!==Clase){
     array=new Clase(len)
     for(let j=0;j<len;j+=32768){
      const fin=Math.min(j+32768,len)
      if(datos)array.set(datos.subarray(j,fin),j)
      else for(let i=j;i<fin;i++)array[i]=a[i]
      usados+=fin-j
      if(usados>=32768){usados=0;yield}
     }
    }
    if(datos&&array!==datos)a.devolver()
    o[attr]=null
    const atributo=new T.BufferAttribute(array,s)
    if(k==='index'){
     if(o.detallesFoto)atributo.detallesFoto=o.detallesFoto
     g.setIndex(atributo)
    }
    else g.setAttribute(k,atributo)
   }
   const mesh=new T.Mesh(g,mat)
   // También los avisos propios de cada calle: un material para dos o tres rectángulos.
   mesh.userData.menudo=Batch.menudos.has(o.m)||!!this.materiales&&Object.hasOwn(this.materiales,o.m)&&(g.index?.count??Infinity)<=72
   mesh.receiveShadow=true
   mesh.castShadow=this.split&&!['road','paint','paving','old','pavers','grass','hilo','raya'].includes(o.m)
   if(o.m==='grass')mats.grass.vegetacion?.registrar(mesh,this.g,o.macizos,o.inicioRaices)
   this.g.add(mesh)
   Batch.grupoDe.set(mesh,this.g)
  }
  this.chunks={}
  return this.g
 }
 finish(){
  const pasos=this.terminar()
  while(!pasos.next().done){}
  return this.g
 }
}
// La de la clase, tal como nació: quien ponga otra en su lugar recibe los tubos cara por cara.
const caraPropia=Batch.prototype.face

export function lighting(h){
 if(h===horaLocal)return
 horaLocal=h
 hour=reloj.fijar(h)
 levels.value=hour
 last.set(Infinity,0,0)
 mats.iluminacion?.cambiar(hour,reloj.rumbo)
 cielo?.cambiar(reloj.rumbo,hour)
 suavizado.invalidar()
 luz=luzDelDia(hour,reloj.rumbo.y)
 iluminarReflejos({...luz,sol:luz.sol*solAqui})
 // El suelo devuelve bastante menos luz que el cielo. Los aleros y la cara
 // inferior de los balcones conservan rebote cálido sin lavar los muros.
 hemi.intensity=luz.cielo
 hemi.color.setRGB(...luz.colorCielo)
 hemi.groundColor.setRGB(...luz.colorSuelo)
 scene.fog.color.setRGB(...luz.bruma)
 scene.fog.density=luz.densidad
 // Bajo el horizonte el sol no alumbra desde el suelo.
 sun.intensity=reloj.rumbo.y>.01?luz.sol:0
 sun.color.setRGB(...luz.colorSol)
}
// El celular sigue armando con decimales y empaca al final (soltar.js). Medido en un iPhone: compactar desde que nace subía el pico
// de la carga unos 100 MB, y ahí un pico cierra la página.
Batch.compacto=!telefono
// Rehace el cielo y la luz una vez, como al cambiar la hora.
export function ponerLluvia(k){const h=horaLocal;clima.lluvia=k;horaLocal=-1;lighting(h)}
