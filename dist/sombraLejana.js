import {altura} from './relieve.js'
import {soloProfundidad} from './soloProfundidad.js'
// Sombra solar de toda la ciudad cargada, a continuación del mapa cercano.
//
// Un segundo mapa de profundidad del sol, ortográfico, guarda sólo lo que no se
// mueve (edificios, puentes, copas) unos 640 m a la redonda. La dirección del sol
// es fija entre cambios de hora, así que se dibuja una vez y se reutiliza: se
// rehace por tandas de pocas mallas cuando la cámara se aleja del centro o cambia
// una cuadra, en un destino aparte, y al terminar los dos mapas se relevan. Una fachada, un
// alero o la cara inferior de un puente quedan resueltos igual que en el mapa
// cercano, cosa que un mapa de alturas no puede distinguir.
//
// Las tres variables viajan por referencia a todos los materiales iluminados,
// también a los que no pasan por sombras.instalar (carros, figuras, letreros).
export const lejana={
 textura:{value:null},
 // Mundo → uv y profundidad, 0..1. Float32Array y no Matrix4: UniformsUtils
 // clona las matrices de three, y aquí todos deben leer la misma.
 matriz:{value:new Float32Array(16)},
 // Activa, metros por texel, lado en texeles y luz media fuera del mapa.
 ajuste:{value:new Float32Array([0,.4,3072,.84])},
 // Cuánto cielo tapan las fachadas alrededor de cada punto (ver cercoGLSL).
 cerco:{value:null},
 // Esquina del cuadro en metros del mapa, inverso del lado y activa.
 caja:{value:new Float32Array([0,0,1/1280,0])},
 instalada:false
}
export const uniformsLejana={mapaLejano:lejana.textura,matrizLejana:lejana.matriz,ajusteLejano:lejana.ajuste,cercoLejano:lejana.cerco,cajaCerco:lejana.caja}

export const solLejanoGLSL=`
uniform highp sampler2DShadow mapaLejano;
uniform highp mat4 matrizLejana;
uniform highp vec4 ajusteLejano;
// Una sola lectura: 1 al sol, 0 en sombra. Fuera del mapa, al sol.
float solLejano(vec3 mundo){
 vec3 q=(matrizLejana*vec4(mundo,1.)).xyz;
 if(ajusteLejano.x<.5||any(greaterThan(abs(q-.5),vec3(.499))))return 1.;
 return textureLod(mapaLejano,q,0.);
}
`
// Filtro de 3×3 texeles con cuatro comparaciones bilineales, el mismo reparto
// de pesos de solFiltrado en sombras.js. Son cerca de 1,2 m de transición, lo
// que mide la penumbra real de un edificio de treinta pisos.
export const sombraLejanaGLSL=solLejanoGLSL+`
float sombraDeLejos(vec3 mundo,vec3 normalMundo){
 vec3 q=(matrizLejana*vec4(mundo+normalMundo*(ajusteLejano.y*1.5),1.)).xyz;
 vec2 margen=abs(q.xy-.5);
 float fuera=smoothstep(.45,.495,max(margen.x,margen.y));
 if(ajusteLejano.x<.5||fuera>=1.)return ajusteLejano.w;
 float lado=ajusteLejano.z;
 vec2 t=q.xy*lado+.5;
 vec2 f=fract(t),centro=floor(t)-.5;
 vec2 a=2.-f,b=1.+f;
 vec2 lo=(centro-1.+1./a)/lado;
 vec2 hi=(centro+1.+f/b)/lado;
 float luz=a.y*(a.x*textureLod(mapaLejano,vec3(lo,q.z),0.)
               +b.x*textureLod(mapaLejano,vec3(hi.x,lo.y,q.z),0.))
          +b.y*(a.x*textureLod(mapaLejano,vec3(lo.x,hi.y,q.z),0.)
               +b.x*textureLod(mapaLejano,vec3(hi,q.z),0.));
 return mix(luz*(1./9.),ajusteLejano.w,fuera);
}
`
// Punto del mundo en cualquier material iluminado, sin otra variable interpolada.
export const mundoLejano='(vec4(geometryPosition,0.)*viewMatrix).xyz+cameraPosition,inverseTransformDirection(nonPerturbedNormal,viewMatrix)'

// Cielo tapado a escala de manzana. La textura guarda, cada 2,5 m, la parte del
// cielo oculta a ras de piso, la cota de ese piso y la altura media de lo que
// tapa. Cambia despacio: se lee por vértice, sin gastar un muestreador del
// fragmento, y sobre un muro da el degradado de la calle hacia la azotea.
const conCerco='defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0'
const cercoVertice=[`
#if ${conCerco}
 uniform highp sampler2D cercoLejano;
 uniform highp vec4 cajaCerco;
 varying float vCercoL;
#endif
`,`
#if ${conCerco}
 {
  vCercoL=0.;
  // Tres metros por delante del muro: la celda de la calle, no la del techo.
  vec2 uvL=(worldPosition.xz+inverseTransformDirection(transformedNormal,viewMatrix).xz*3.-cajaCerco.xy)*cajaCerco.z;
  vec2 bordeL=min(uvL,1.-uvL);
  float dentroL=cajaCerco.w*smoothstep(0.,.06,min(bordeL.x,bordeL.y));
  if(dentroL>0.){
   vec4 cL=textureLod(cercoLejano,uvL,0.);
   // Cerca, a media fuerza: ahí el horneado trae también el rebote del muro de
   // enfrente, y donde le falta una sonda no debe quedar una mancha oscura.
   vCercoL=dentroL*cL.r*clamp(1.-(worldPosition.y-cL.g)/max(4.,cL.b),0.,1.)
          *mix(.5,1.,smoothstep(60.,150.,distance(worldPosition.xyz,cameraPosition)));
  }
 }
#endif
`]
// Lo que se pierde es cielo azul; vuelve una parte cálida, de los muros.
export const cercoGLSL=`
#ifndef CERCO_L
#define CERCO_L
#if ${conCerco}
 varying float vCercoL;
#else
 const float vCercoL=0.;
#endif
#define RESERVA_GI vec4(0.,0.,vCercoL,1.)
vec3 cieloAbierto(vec3 cielo){return cielo*mix(vec3(1.),vec3(.30,.275,.245),vCercoL);}
#endif
`

const celdas=512
let destinos=null
function destinoSol(T,lado,nombre){
 const profundidad=new T.DepthTexture(lado,lado,T.UnsignedShortType)
 profundidad.minFilter=profundidad.magFilter=T.LinearFilter
 profundidad.compareFunction=T.LessEqualCompare
 profundidad.name=nombre
 const d=new T.WebGLRenderTarget(lado,lado,{depthTexture:profundidad,format:T.RedFormat,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 d.texture.name=nombre+' · color'
 return d
}
function crearDestinos(T,lado){
 if(destinos)return
 const frente=destinoSol(T,lado,'Sombra lejana')
 const cerco=new T.WebGLRenderTarget(celdas,celdas,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
 cerco.texture.name='Cielo tapado'
 // UniformsUtils copia las texturas al crear cada material. Sin la marca, la
 // referencia pasa intacta y todos leen el mismo mapa.
 frente.depthTexture.isTexture=cerco.texture.isTexture=false
 lejana.textura.value=frente.depthTexture
 lejana.cerco.value=cerco.texture
 lejana.ajuste.value[2]=lado
 destinos={frente,cerco,lado}
}

// Lo que no pasa por sombras.instalar toma la sombra desde los fragmentos de
// three. Un objeto que no recibe el mapa cercano (un carro, la mano con el
// arma) usa el lejano a cualquier distancia: él mismo no está dibujado ahí.
const directa=/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? (getShadow\( directionalShadowMap[^;]*\)) : 1\.0;/
export function instalarEnTodos(T,adelanto,lado=3072){
 const {ShaderChunk:C,ShaderLib:L}=T
 // Los destinos nacen antes que cualquier material: los programas que se
 // enlazan durante la carga copian la referencia y no la vuelven a pedir. Con
 // un null, WebGL descarta el dibujo entero (muestreador de sombra sin mapa).
 crearDestinos(T,lado)
 if(C.lights_pars_begin.includes('mapaLejano'))return true
 const con=C.lights_fragment_begin.replace(directa,(_,cerca)=>`
  if(directLight.visible&&dot(geometryNormal,directLight.direction)>0.){
   vec3 ejeUL=normalize(cross(viewMatrix[1].xyz,directLight.direction));
   vec3 desdeL=geometryPosition+vec3(0.,0.,${adelanto}.);
   vec2 planoL=abs(vec2(dot(desdeL,ejeUL),dot(desdeL,cross(directLight.direction,ejeUL))));
   float lejosL=receiveShadow?max(smoothstep(37.,52.,max(planoL.x,planoL.y)),(1.-directionalLightShadow.shadowIntensity)*ajusteLejano.x):1.;
   float solL=1.;
   if(lejosL<1.)solL=${cerca};
   if(lejosL>0.&&ajusteLejano.x>.5)solL=mix(solL,sombraDeLejos(${mundoLejano}),lejosL);
   directLight.color*=solL;
  }`)
 if(con===C.lights_fragment_begin)return false
 C.lights_fragment_begin=con
 C.lights_pars_begin+=sombraLejanaGLSL+cercoGLSL
 C.shadowmap_pars_vertex+=cercoVertice[0]
 C.shadowmap_vertex+=cercoVertice[1]
 // iluminacion.js lo aplica por su cuenta donde también hay luz horneada.
 C.lights_fragment_end=`
 #if defined(RE_IndirectDiffuse)&&!defined(CERCO_APLICADO)
  irradiance=cieloAbierto(irradiance);
 #endif
 `+C.lights_fragment_end
 lejana.instalada=true
 for(const k of ['phong','lambert','standard','physical','toon'])if(L[k])Object.assign(L[k].uniforms,uniformsLejana)
 return true
}

// Suelos: reciben sombra y casi nunca la proyectan. Los sectores de detalle ya
// lo dicen con castShadow; los lejanos no lo calculan.
const suelos=['road','adoquinUsaquen','paint','ladrilloVirrey','pavers','old','grass','paving','corriente','estanque','piscina','senalSitp','vidrioSitp']
const semilado=640,avance=48,altoCiudad=95
// Cuadro visto desde arriba: 1280 m con 512 celdas, y el relieve cada 20 m.
const cimaCerco=350,fondoCerco=800,nudos=65
// Horizonte en 16 rumbos. En cada uno, la fachada que más sube oculta sen² de
// su ángulo del cielo que alumbra un piso. Un techo se mide desde su cota.
const cercoFragmento=`
precision highp float;
uniform highp sampler2D alturas,terreno;
uniform float cima;
varying vec2 uvC;
float cota(vec2 uv){
 float d=textureLod(alturas,uv,0.).r;
 return d<1.?cima-d*${fondoCerco}.:textureLod(terreno,(uv*${nudos-1}.+.5)/${nudos}.,0.).r;
}
void main(){
 // La calle se extiende una celda y media bajo las fachadas: un muro se lee
 // desde sus esquinas y ninguna debe caer en la azotea del vecino.
 float base=cota(uvC),tapado=0.,alto=0.;
 for(int i=0;i<8;i++){
  float a=float(i)*.78539816;
  base=min(base,cota(uvC+vec2(cos(a),sin(a))*1.5/float(textureSize(alturas,0).x)));
 }
 for(int i=0;i<16;i++){
  float a=(float(i)+.5)*.39269908;
  vec2 v=vec2(cos(a),sin(a))/${2*semilado}.;
  float s=0.,h=0.;
  for(int k=0;k<6;k++){
   float r=k==0?4.:k==1?8.:k==2?14.:k==3?23.:k==4?38.:62.;
   float dh=cota(uvC+v*r)-base-1.;
   if(dh>s*r){s=dh/r;h=dh;}
  }
  float t=s*s/(1.+s*s);
  tapado+=t;alto+=t*h;
 }
 gl_FragColor=vec4(tapado*.0625,base,alto/max(tapado,.001),1.);
}`

export function sombraLejana(T,renderer,scene,camera,mats){
 const {frente,cerco,lado}=destinos,fondo=destinoSol(T,lado,'Sombra lejana en obra')
 // Vista desde arriba para el cerco. Sin copas: dejan pasar buena parte del cielo.
 const planta=new T.WebGLRenderTarget(celdas,celdas,{depthTexture:new T.DepthTexture(celdas,celdas,T.UnsignedShortType),
  format:T.RedFormat,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 const relieve=new T.DataTexture(new Uint16Array(nudos*nudos),nudos,nudos,T.RedFormat,T.HalfFloatType)
 relieve.minFilter=relieve.magFilter=T.LinearFilter
 const uCerco={alturas:{value:planta.depthTexture},terreno:{value:relieve},cima:{value:0}}
 const cenital=new T.OrthographicCamera(-semilado,semilado,semilado,-semilado,0,fondoCerco)
 cenital.rotation.x=-Math.PI/2
 // Arriba de la imagen queda el norte (−z); la v de la textura crece con z.
 cenital.scale.y=-1
 const pantalla=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:uCerco,depthTest:false,depthWrite:false,
  vertexShader:'varying vec2 uvC;void main(){uvC=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:cercoFragmento}))
 pantalla.frustumCulled=false
 const lienzo=new T.Group();lienzo.add(pantalla);lienzo.matrixWorldAutoUpdate=false
 const esquina=new T.Vector2()
 let filas=0
 const ojo=new T.OrthographicCamera(-semilado,semilado,semilado,-semilado,0,2800)
 const escena=new T.Group();escena.matrixWorldAutoUpdate=escena.matrixAutoUpdate=false
 // La pendiente del polígono separa la sombra de su propia cara.
 const macizo=new T.MeshDepthMaterial({side:T.DoubleSide,colorWrite:false,polygonOffset:true,polygonOffsetFactor:1.5,polygonOffsetUnits:2})
 const recortados=new Map(),copias=[]
 function material(m){
  if(!(m.alphaTest>0)||!m.map)return macizo
  let d=recortados.get(m.map)
  if(!d){
   // A 40 cm por texel la ramita ya es un promedio de hoja y hueco.
   d=macizo.clone();d.map=m.map;d.alphaTest=m.alphaTest*.55
   recortados.set(m.map,d)
   m.map.addEventListener('dispose',()=>{recortados.delete(m.map);d.dispose()})
  }
  return d
 }
 const dir=new T.Vector3(),usada=new T.Vector3(),centro=new T.Vector3(),puesto=new T.Vector3(Infinity,0,0)
 const U=new T.Vector3(),V=new T.Vector3(),vista=new T.Frustum(),m4=new T.Matrix4()
 const datos={ciclos:0,mallas:0,triangulos:0,repetidas:0,tandas:0}
 let cola=null,n=0,revisado=-1e9,firma=0,texel=.4,listo=false,intentos=0
 renderer.domElement.addEventListener('webglcontextrestored',()=>{listo=false;cola=null})
 const base=m=>m&&suelos.some(k=>Object.hasOwn(mats,k)&&mats[k]===m)
 function proyecta(o,detalle){
  const m=o.material
  if(!o.isMesh||o.isSkinnedMesh||!m||Array.isArray(m)||!o.geometry?.attributes?.position)return false
  if(detalle||o.castShadow)return o.castShadow
  return !m.userData?.sinSombra&&!m.userData?.sueloSeptima&&!m.userData?.normalesSuelo&&!m.isMeshBasicMaterial&&!m.isShaderMaterial&&!(m.transparent&&m.opacity<.9)&&!base(m)
 }
 function empezar(){
  dir.copy(scene.userData.reloj.rumbo).normalize()
  usada.copy(dir)
  puesto.copy(camera.position)
  U.set(0,1,0).cross(dir).normalize();V.crossVectors(dir,U)
  // Con el sol bajo la ciudad ocupa menos en la vertical del mapa: ajustarlo
  // devuelve en resolución lo que la sombra se estira sobre la calle.
  const alto=Math.min(semilado,semilado*dir.y+altoCiudad*Math.sqrt(1-dir.y*dir.y))
  ojo.top=alto;ojo.bottom=-alto;ojo.updateProjectionMatrix()
  centro.copy(camera.position);centro.y=altura(centro.x,centro.z)+20
  // Saltos de texel enteros: al recentrar, lo que no cambió queda idéntico.
  for(const [eje,m] of [[U,2*semilado/lado],[V,2*alto/lado]]){
   const x=centro.dot(eje);centro.addScaledVector(eje,Math.round(x/m)*m-x)
  }
  texel=Math.max(2*semilado,2*alto)/lado
  ojo.position.copy(centro).addScaledVector(dir,1400)
  ojo.up.set(0,1,0);ojo.lookAt(centro);ojo.updateMatrixWorld()
  vista.setFromProjectionMatrix(m4.multiplyMatrices(ojo.projectionMatrix,ojo.matrixWorldInverse))
  const paso=2*semilado/celdas
  esquina.set(Math.round(centro.x/paso)*paso-semilado,Math.round(centro.z/paso)*paso-semilado)
  cenital.position.set(esquina.x+semilado,centro.y+cimaCerco,esquina.y+semilado);cenital.updateMatrixWorld()
  uCerco.cima.value=cenital.position.y
  iniciarTandas(listar())
 }
 function iniciarTandas(lista){
  filas=0
  cola=lista;n=0;intentos=0
  datos.mallas=datos.triangulos=0
 }
 // Lo inmóvil: las cuadras y, fuera de ellas, puentes, pasarelas y estaciones.
 // Sus vértices ya están en metros del mapa; los de un carro o una persona no.
 // La firma resume qué geometrías hay, para saber si algo cambió.
 const quieta=o=>o.castShadow&&!o.isInstancedMesh&&(o.matrixWorld.equals(identidad)||/^Estación /.test(o.parent.name+' '+o.parent.parent?.name))
 function listar(){
  const lista=[]
  firma=0
  const sumar=o=>{
   if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere()
   if(vista.intersectsObject(o)){lista.push(o);firma=(firma+Math.imul(o.geometry.id,2654435761))|0}
  }
  for(const raiz of scene.children){
   if(!raiz.visible)continue
   if(raiz.userData.calleFija){
    const piezas=raiz.isMesh?[raiz]:raiz.children
    const detalle=piezas.some(o=>o.castShadow)
    for(const o of piezas)if(o.visible&&proyecta(o,detalle))sumar(o)
   }else if(raiz.matrixWorld.equals(identidad))raiz.traverseVisible(o=>{if(proyecta(o,true)&&quieta(o))sumar(o)})
  }
  return lista
 }
 const identidad=new T.Matrix4()
 const enEscena=o=>{for(;o;o=o.parent)if(o===scene)return true;return false}
 // Copias que comparten geometría y matriz con la malla de la calle.
 function preparar(topeMallas,topeTriangulos){
  let k=0,triangulos=0
  const desde=n
  while(n<cola.length&&k<topeMallas&&(triangulos<topeTriangulos||!k)){
   const o=cola[n++]
   // La cuadra pudo retirarse a mitad del ciclo, con su geometría liberada.
   if(!enEscena(o))continue
   const c=copias[k]??=Object.assign(new T.Mesh(),{matrixAutoUpdate:false,matrixWorldAutoUpdate:false,frustumCulled:false})
   if(c.parent!==escena)escena.add(c)
   c.geometry=o.geometry;c.matrixWorld=o.matrixWorld;c.material=material(o.material);c.visible=true
   const g=o.geometry
   triangulos+=(g.index?g.index.count:g.attributes.position.count)/3
   k++
  }
  for(let i=k;i<copias.length;i++)copias[i].visible=false
  return [k,triangulos,desde]
 }
 function dibujar(objetivo,limpiar,escenaActual,camara=ojo){
  const previo=renderer.getRenderTarget(),pendiente=renderer.shadowMap.needsUpdate,auto=renderer.autoClear
  try{
   renderer.shadowMap.needsUpdate=false
   renderer.autoClear=false
   if(objetivo===frente||objetivo===fondo)soloProfundidad(renderer,objetivo)
   renderer.setRenderTarget(objetivo)
   if(limpiar)renderer.clear(false,true,false)
   if(escenaActual)renderer.render(escenaActual,camara)
  }finally{
   renderer.setRenderTarget(previo)
   renderer.autoClear=auto
   renderer.shadowMap.needsUpdate=pendiente
  }
 }
 function tanda(mallas,triangulos){
  const primera=n===0
  const [k,t,desde]=preparar(mallas,triangulos)
  dibujar(fondo,primera,k?escena:null)
  datos.tandas++
  // La puerta de programas puede aplazar un dibujo mientras Metal prepara el
  // suyo. Repetir la tanda: la profundidad no cambia al dibujar dos veces.
  if(k&&renderer.info.render.calls<k&&intentos++<40){n=desde;datos.repetidas++;return}
  for(const c of copias)if(c.material!==macizo)c.visible=false
  dibujar(planta,primera,k?escena:null,cenital)
  datos.mallas+=k;datos.triangulos+=t
 }
 // El relieve cambia por páginas: leerlo con cada mapa, unas filas por cuadro.
 function terreno(cuantas){
  const a=relieve.image.data
  for(const fin=Math.min(nudos,filas+cuantas);filas<fin;filas++)for(let i=0;i<nudos;i++)
   a[filas*nudos+i]=T.DataUtils.toHalfFloat(altura(esquina.x+i*20,esquina.y+filas*20))
  if(filas===nudos)relieve.needsUpdate=true
 }
 // Todos los materiales guardan la misma DepthTexture. Cambiarle por dentro la
 // textura de WebGL por la recién terminada los actualiza a todos sin copiar
 // 18 MB ni esperar a que la GPU acabe de leer el mapa anterior.
 function relevar(){
  const cambiar=(a,b,k)=>{
   const p=renderer.properties.get(a),q=renderer.properties.get(b),x=p[k]
   p[k]=q[k];q[k]=x
  }
  cambiar(frente.depthTexture,fondo.depthTexture,'__webglTexture')
  cambiar(frente,fondo,'__webglFramebuffer')
 }
 const sesgo=new T.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)
 function publicar(){
  // Sin nada alrededor (un potrero) queda el mapa vacío, no el del ciclo anterior.
  if(!cola.length){dibujar(fondo,true,null);dibujar(planta,true,null)}
  dibujar(cerco,false,lienzo,cenital)
  lejana.caja.value.set([esquina.x,esquina.y,.5/semilado,1])
  relevar()
  m4.multiplyMatrices(ojo.projectionMatrix,ojo.matrixWorldInverse).premultiply(sesgo).toArray(lejana.matriz.value)
  const a=lejana.ajuste.value
  a[0]=1;a[1]=texel;a[2]=lado;a[3]=.72
  cola=null;listo=true;revisado=performance.now();datos.ciclos++
  for(const c of copias){c.visible=false;c.geometry=vacia}
 }
 const vacia=new T.BufferGeometry()
 function actualizar(){
  const sol=scene.userData.reloj.rumbo
  if(!listo){
   dibujar(frente,true,null);dibujar(fondo,true,null)
   lejana.ajuste.value[0]=0
  }
  // Un viaje o un cambio de hora ya son un corte: rehacerlo en el mismo cuadro.
  const corte=!listo||sol.distanceToSquared(usada)>1e-8||camera.position.distanceToSquared(puesto)>62500
  if(corte){
   empezar()
   for(let i=0;n<cola.length&&i<400;i++)tanda(200,1e6)
   terreno(nudos);publicar()
   return
  }
  if(!cola){
   const ahora=performance.now(),x=camera.position.x-puesto.x,z=camera.position.z-puesto.z
   if(x*x+z*z<avance*avance){
    if(ahora-revisado<1500)return
    revisado=ahora
    const anterior=firma
    const lista=listar()
    if(firma===anterior)return
    // La vista de la sombra sigue centrada en el mismo punto. Reutilizar
    // la selección evita recorrer la escena dos veces al cargar una cuadra.
    iniciarTandas(lista)
    return
   }
   empezar()
   // Reunir la lista ya ocupó el turno de este cuadro.
   return
  }
  if(n<cola.length)tanda(20,70000)
  else if(filas<nudos)terreno(13)
  else publicar()
 }
 function liberar(){for(const d of [frente,fondo,planta,cerco])d.dispose();relieve.dispose()}
 return {actualizar,datos,liberar,ojo,recortados,lejana,cerco,planta,rehacer(){listo=false;cola=null}}
}
