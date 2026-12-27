import {efectosVista} from './preferenciasVista.js'
// Composición de la vista principal. Orden: color HDR, oclusión, aire, haces y
// resplandor, exposición y curva, viñeta, historial y presentación. La interfaz
// permanece fuera del filtro. En escritorio la oclusión, el resplandor y los
// haces llegan de las pasadas reducidas de posproceso.js (CONSOLA); el celular,
// el dibujo por software y ?post=viejo resuelven todo aquí a resolución completa.
import {profundidadInvertida} from './profundidad.js'
import * as T from './three.module.min.js'
import {contactoGLSL} from './contacto.js'
import {fotometro,respuestaCamara} from './respuestaCamara.js'
import {aireGLSL,uniformesAire,airePorPost} from './atmosfera.js'
import {propio,propioGLSL} from './propio.js'
import {reduccion} from './escala.js'
import {ligero} from './nivelGrafico.js'
import {secuenciaTemporal,ocho,dieciocho} from './temporal.js'
import {reconstruirGLSL} from './reconstruir.js'
import {posproceso,composicionGLSL} from './posproceso.js'

const pantalla=`varying vec2 st;
void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`
// El iris se lee una vez por vértice, del cuadro anterior: no hay que esperar
// a la pasada que lo acaba de medir.
const pantallaIris=`varying vec2 st;
flat varying vec2 iris;
uniform sampler2D irisTex;
void main(){st=uv;iris=texelFetch(irisTex,ivec2(0),0).rg;gl_Position=vec4(position.xy,0.,1.);}`
const ruido=`float hash(vec2 q){return fract(52.982*fract(dot(q,vec2(.06711056,.00583715))));}`

// En la cruz temporal y la presentación se leen texeles exactos. No
// interpolar cinco veces ni leer la franja reservada al cambiar resolución.
const cruz=`
 void leerCruz(highp sampler2D mapa,vec2 paso,out vec3 c,out vec3 a,out vec3 b,out vec3 d,out vec3 e){
  ivec2 p=ivec2(gl_FragCoord.xy),limite=ivec2(1./paso+.5)-1;
  c=texelFetch(mapa,p,0).rgb;
  a=texelFetch(mapa,min(p+ivec2(1,0),limite),0).rgb;
  b=texelFetch(mapa,max(p-ivec2(1,0),ivec2(0)),0).rgb;
  d=texelFetch(mapa,min(p+ivec2(0,1),limite),0).rgb;
  e=texelFetch(mapa,max(p-ivec2(0,1),ivec2(0)),0).rgb;
 }`

// El filtro sigue trabajando en UV de la imagen activa. Sólo se convierte
// al leer la reserva. En los bordes superior y derecho se repite el último
// texel útil, igual que en el clamp de una textura dedicada.
const region=`uniform vec4 marcoUV;
vec2 recorte(vec2 uv){return min(uv*marcoUV.xy,marcoUV.zw);}`

// Historial RGBA8. La raíz da más precisión a las sombras y el logaritmo
// conserva resolución relativa de profundidad desde el andén hasta los cerros.
const acumulacion=`
uniform sampler2D historia;
uniform float valido,reposo;
float codigoZ(float z){return clamp((log2(max(.0625,z))+4.)/18.25,0.,1.);}
vec3 acumular(vec3 c,float z,vec3 lo,vec3 hi,float eje){
 if(valido<.5)return c;
 // La profundidad corresponde a la muestra desplazada pero la historia
 // resuelta vive en el centro de píxel. No desplazarla con la secuencia.
 vec3 ojo=vec3((st*2.-1.)*frustum,-1.)*z;
 vec4 q=anterior*vec4(ojo,1.);
 if(q.w<min(distances.x,distances.y))return c;
 vec2 uv=.5+.5*q.xy/q.w;
 if(any(greaterThan(abs(uv-.5),vec2(.5))))return c;
 vec4 antes=textureLod(historia,recorte(uv),0.);
 vec2 flujo=(uv-st)/stepUV;
 float rapido=smoothstep(.25,100.,dot(flujo,flujo));
 float oclusion=smoothstep(.0028,.018,abs(antes.a-codigoZ(q.w)));
 // Evitar que el color de un actor siga en la pared tras su paso. Un
 // borde fino sí puede alternar entre dos profundidades del mismo barrio.
 lo=min(c,sqrt(graded(lo*exposicion)));
 hi=max(c,sqrt(graded(hi*exposicion)));
 vec3 rango=hi-lo;
 float borde=smoothstep(.025,.135,dot(rango,luma));
 vec3 margen=.016+.04*rango;
 vec3 acotado=clamp(antes.rgb,lo-margen,hi+margen);
 float exceso=dot(abs(antes.rgb-acotado),luma);
 float cambio=dot(abs(antes.rgb-c),luma);
 // El filtrado bilineal del histórico suaviza más cuando la posición
 // anterior cae entre píxeles. Allí conviene recuperar la muestra actual.
 vec2 f=fract(flujo);
 float entre=clamp(4.*dot(f,1.-f),0.,1.);
 float peso=mix(.82-.17*entre,.63,rapido);
 peso=mix(peso,.54,reposo);
 peso*=1.-.85*smoothstep(.025,.16,exceso);
 peso*=1.-mix(.70,.06,borde)*smoothstep(.065,.32,cambio);
 // La geometría descubierta al moverse un actor no debe heredar
 // el borde anterior. El intervalo de alfa equivale a 13–40 m. En
 // movimiento, conservar las muestras de diagonales y cables lejanos.
 peso*=mix(1.,mix(.08,.94-.18*rapido,borde*(1.-reposo)),oclusion);
 peso*=1.-mix(.18*eje,.81,reposo)*oclusion*smoothstep(.16,.39,cambio)*(1.-smoothstep(.425,.51,antes.a));
 return mix(c,acotado,peso);
}`

// Historial de la vista de consola: la muestra se desplaza siempre, también en
// reposo, donde cada cuadro aporta un 6 % (más por debajo de 40 Hz); al andar,
// un 22 %. Así una arista, un cable o una hoja promedian varias posiciones
// dentro del píxel.
//
// Casi todos los píxeles siguen el camino corto: la cruz ya leída, una lectura
// del histórico y ninguna más. Sólo donde algo no cuadra (el color viejo se
// sale de la cruz, cambió la profundidad o el histórico trae un color puro) se
// leen las esquinas y los planos vecinos para decidir. A 7 Mpx leerlos en todos
// los píxeles costaba más que la oclusión entera.
const acumulacionFina=`
uniform sampler2D historia;
uniform float valido,reposo,vuelta,ritmo;
float codigoZ(float z){return clamp((log2(max(.0625,z))+4.)/18.25,0.,1.);}
float zEn(ivec2 p){
 float d=texelFetch(depthTex,clamp(p,ivec2(0),ivec2(1./stepUV+.5)-1),0).r;
 return distances.x*distances.y/(distances.y-d*(distances.y-distances.x));
}
vec3 tomaHDR(ivec2 p){return texelFetch(frameTex,clamp(p,ivec2(0),ivec2(1./stepUV+.5)-1),0).rgb;}
vec4 blando(vec3 c){return vec4(c,1.)/(1.+dot(c,luma)*2.);}
// En reposo el punto cae en el centro de su texel. En movimiento Catmull-Rom
// conserva la nitidez; en Retina el píxel es tan fino que basta la bilineal.
vec4 previo(vec2 uv){
 vec4 c=textureLod(historia,recorte(uv),0.);
 if(reposo>.99||paso>2)return c;
 vec2 p=uv/stepUV,t=floor(p-.5)+.5,f=p-t;
 vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f);
 vec2 w=w1+w2,m=(t+w2/w)*stepUV,a=(t-1.)*stepUV,b=(t+2.)*stepUV;
 vec4 k=vec4(w0.x*w.y,w3.x*w.y,w.x*w0.y,w.x*w3.y);
 float o=w.x*w.y;
 c.rgb=max(vec3(0.),(textureLod(historia,recorte(m),0.).rgb*o+textureLod(historia,recorte(vec2(a.x,m.y)),0.).rgb*k.x+textureLod(historia,recorte(vec2(b.x,m.y)),0.).rgb*k.y
  +textureLod(historia,recorte(vec2(m.x,a.y)),0.).rgb*k.z+textureLod(historia,recorte(vec2(m.x,b.y)),0.).rgb*k.w)/(o+dot(k,vec4(1.))));
 return c;
}`

// Chrome no deja pasar las órdenes del cuadro siguiente hasta que la GPU acaba éste, y la GPU no empieza la vista
// hasta recibirla entera: trabajaban por turnos, unos 12 ms el que entrega y 10 la GPU. Entregarla por tramos los
// pone a trabajar a la vez. El corte cae entre dos mallas y la pasada sigue sobre el mismo color y la misma
// profundidad, que se guardan y se cargan completos: la imagen no cambia.
export function porTramos(renderer,camera,tramos=4){
 const gl=renderer.getContext(),directo=renderer.renderBufferDirect
 if(typeof gl?.flush!=='function'||!directo)return null
 let abierta=false,van=0,antes=0,paso=0,corte=0
 renderer.renderBufferDirect=function(cam,sala,geometria,material,malla,grupo){
  // El mapa del sol también se pinta dentro de la vista, con su cámara y sin escena: ese no se corta.
  if(abierta&&cam===camera&&sala&&++van===corte){
   corte=corte+paso<antes?corte+paso:0
   gl.flush()
  }
  return directo.call(this,cam,sala,geometria,material,malla,grupo)
 }
 return {
  // Los dibujos del cuadro anterior dicen dónde cortar éste. Con pocos no hay nada que repartir.
  empezar(){
   const partes=Math.min(tramos,Math.floor(van/80))
   antes=van;van=0
   paso=corte=partes>1?Math.ceil(antes/partes):0
   abierta=true
   gl.flush()
  },
  acabar(){abierta=false;gl.flush()}
 }
}

export function film(renderer,camera,mobile,sun,{hemi}={}){
 const llaves=new URLSearchParams(globalThis.location?.search)
 const alReves=profundidadInvertida(T,renderer)
 const target=new T.WebGLRenderTarget(2,2,{
   type:renderer.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType,
   depthTexture:new T.DepthTexture(2,2,alReves?T.FloatType:T.UnsignedIntType),
   minFilter:T.LinearFilter,magFilter:T.LinearFilter,
   samples:0
 })
 const screen=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,2)
 screen.matrixAutoUpdate=eye.matrixAutoUpdate=false
 const u={frameTex:{value:target.texture},depthTex:{value:target.depthTexture},stepUV:{value:new T.Vector2()},frustum:{value:new T.Vector2()},distances:{value:alReves?new T.Vector2(camera.far,camera.near):new T.Vector2(camera.near,camera.far)},fondoZ:{value:alReves?0:1},hour:{value:0},solVista:{value:new T.Vector3()}}
 // Ruido de valores periódico. El filtrado trilineal interpola las ocho
 // esquinas de cada celda de niebla con una lectura por paso.
 const datos=new Uint8Array(32**3)
 let semilla=231
 for(let i=0;i<datos.length;i++){semilla=(Math.imul(1664525,semilla)+1013904223)>>>0;datos[i]=semilla>>>24}
 const volumen=new T.Data3DTexture(datos,32,32,32)
 volumen.format=T.RedFormat;volumen.minFilter=volumen.magFilter=T.LinearFilter
 volumen.wrapS=volumen.wrapT=volumen.wrapR=T.RepeatWrapping;volumen.needsUpdate=true
 u.volumenNube={value:volumen};u.vientoNube={value:0}
 u.haloLocal=efectosVista.resplandor;u.colorCine=efectosVista.cine
 u.nieblaLocal=efectosVista.niebla;u.oclusionLocal=efectosVista.ao
 const medir=fotometro()
 u.exposicion={value:1}
 const posicion=new T.Vector3(),giro=new T.Quaternion()
 Object.assign(u,{marcoUV:{value:new T.Vector4()},historia:{value:null},anterior:{value:new T.Matrix4()},valido:{value:0},muestra:{value:new T.Vector2()},reposo:{value:0}})
 Object.assign(u,uniformesAire,{ojoMundo:{value:new T.Vector3()},solMundo:{value:new T.Vector3()},giroMundo:{value:new T.Matrix3()}})
 const propioVista=propio(camera)
 // Sin destinos flotantes no hay HDR que reducir: queda el filtro anterior.
 const consola=!mobile&&hemi&&llaves.get('post')!=='viejo'&&target.texture.type===T.HalfFloatType?
  posproceso(renderer,u,{camera,sun,hemi,dibujar,propio:propioVista}):null
 if(consola){
  Object.assign(u,consola.uniforms,propioVista.uniforms,{vuelta:{value:0},ritmo:{value:1}})
  for(const [k,c] of [['ao','ao'],['brillo','brillo'],['rayosSol','rayos'],['iris','iris']])if(llaves.get(k)==='0')consola.opciones[c]=0
  if(!consola.opciones.brillo)consola.opciones.velo=0
  renderer.domElement.addEventListener?.('webglcontextlost',()=>{consola.soltar();liberar()})
 }
 const secuencia=secuenciaTemporal(consola?ocho:undefined)
 // El celular no: guardar y volver a cargar la pantalla en cada corte gasta memoria y batería. ?tramos=0, para comparar.
 const entrega=mobile||llaves.get('tramos')==='0'?null:porTramos(renderer,camera)
 const fragmentShader=`
 varying vec2 st;
 uniform sampler2D frameTex,depthTex;
 ${region}
 uniform vec2 stepUV,frustum,distances,muestra;
 uniform vec3 solVista,ojoMundo,solMundo;
 uniform mat3 giroMundo;
 uniform float hour;
 uniform mat4 anterior;
 const vec3 luma=vec3(.2126,.7152,.0722);
 ${ruido}
 float zAt(vec2 tc){
  float d=texture2D(depthTex,recorte(tc)).r;
  return distances.x*distances.y/(distances.y-d*(distances.y-distances.x));
 }
 vec3 view(vec2 tc){return vec3((tc*2.-1.+muestra)*frustum,1.)*zAt(tc);}
 uniform highp sampler3D volumenNube;
 uniform float vientoNube,nieblaLocal,oclusionLocal,haloLocal,colorCine;
 uniform float lluviaAire;
 ${aireGLSL}
 #ifdef CONSOLA
 uniform vec3 colorVelo;
 uniform vec2 solEn;
 uniform float edad,hayAo,hayIris,hayLuces;
 flat varying vec2 iris;
 ${consola?composicionGLSL:''}
 // El iris multiplica la exposición del fotómetro sin tocar su curva.
 uniform float exposicionBase;
 float exposicion;
 ${consola?respuestaCamara.replace('uniform float exposicion;',''):''}
 #else
 ${contactoGLSL(mobile)}
 ${respuestaCamara}
 #endif
 #ifdef AA_TEMPORAL
 ${cruz}
 ${consola?propioGLSL+acumulacionFina:acumulacion}
 #endif
 ${mobile?'':`
 vec3 brillo(vec3 luz){
  float l=dot(luz,luma);
  return luz*(smoothstep(1.,2.2,l)/max(1.,l));
 }`}
 void main(){
  float noise=hash(gl_FragCoord.xy);
  vec3 p=view(st);
  #if defined(CONSOLA) && (defined(AA_TEMPORAL) || defined(COMPONER))
   vec2 pixel=gl_FragCoord.xy;
  #else
   // Aquí el lienzo puede tener más píxeles que la vista 3D.
   vec2 pixel=st/stepUV;
  #endif
  #ifdef CONSOLA
   exposicion=exposicionBase*exp2(hayIris*iris.x);
  #endif
  #ifdef COMPONER
   vec3 c=texelFetch(frameTex,ivec2(gl_FragCoord.xy),0).rgb;
  #elif defined(LIGERO)
   // Android flojo: una lectura por píxel, sin vecinos ni oclusión. En un Mali-G51 el filtro completo cuesta más que la ciudad.
   vec3 c=texture2D(frameTex,recorte(st)).rgb;
  #else
  #ifdef AA_TEMPORAL
   vec3 c,ca,cb,cc,cd;
   leerCruz(frameTex,stepUV,c,ca,cb,cc,cd);
  #else
   // El filtro espacial sí toma muestras entre texeles.
   vec3 c=texture2D(frameTex,recorte(st)).rgb;
   // Sin historial tomar los vecinos completos, igual que en la cruz temporal.
   vec2 e=stepUV;
   vec3 ca=texture2D(frameTex,recorte(st+vec2(e.x,0.))).rgb,cb=texture2D(frameTex,recorte(st-vec2(e.x,0.))).rgb;
   vec3 cc=texture2D(frameTex,recorte(st+vec2(0.,e.y))).rgb,cd=texture2D(frameTex,recorte(st-vec2(0.,e.y))).rgb;
  #endif
  // Contraste relativo para que una arista en sombra se suavice
  // también. La diferencia entre opuestos deja quieto el centro de un hilo.
  float contraste=dot(abs(ca-cb)+abs(cc-cd),luma);
  float edge=smoothstep(.055,.30,contraste/(.42+dot(c,luma)));
  #if defined(CONSOLA) && defined(AA_TEMPORAL)
   vec3 vecinos=(ca+cb+cc+cd)*.25;
  #else
   // La curva de alto contraste ensancha el lado claro de una diagonal.
   // Ponderar las cuatro muestras ya leídas, sin otra pasada de textura.
   vec4 pesos=1./(1.+8.*vec4(dot(ca,luma),dot(cb,luma),dot(cc,luma),dot(cd,luma)));
   vec3 vecinos=(ca*pesos.x+cb*pesos.y+cc*pesos.z+cd*pesos.w)/dot(pesos,vec4(1.));
  #endif
  // Si el centro coincide con sus dos vecinos a lo largo de una
  // arista, evitar mezclar el fondo transversal sobre ese detalle.
  // Mantener el filtro completo en esquinas, ruido y puntos aislados.
  float errorX=dot(abs(c-ca)+abs(c-cb),luma);
  float errorY=dot(abs(c-cc)+abs(c-cd),luma);
  float eje=1.-smoothstep(.025,.20,min(errorX,errorY)/max(.001,max(errorX,errorY)));
  vec3 paralelo=errorX<errorY?(ca+cb)*.5:(cc+cd)*.5;
  vecinos=mix(vecinos,paralelo,.94*eje);
  #ifdef AA_TEMPORAL
   #ifdef CONSOLA
    // Con historial basta un filtro ligero.
    c=mix(c,min(vecinos,c*1.85+.085),.18*edge);
   #else
   c=mix(c,min(vecinos,c*1.85+.085),mix(.18,.56,reposo)*edge);
   #endif
  #else
   c=mix(c,min(vecinos,c*1.85+.085),.55*edge);
  #endif
  #endif
  float l=dot(c,luma);
  #ifdef CONSOLA
   vec3 filtrado=c,f=vec3(1.);
   // Lo que emite o refleja muy fuerte no pierde luz por la oclusión.
   vec4 q=anterior*vec4(vec3((st*2.-1.)*frustum,-1.)*p.z,1.);
   // Al girar, un punto puede estar sobre o detrás del plano del ojo previo.
   vec2 fue=q.w>min(distances.x,distances.y)?.5+.5*q.xy/q.w:st;
   #ifdef AA_TEMPORAL
   // El carro o la figura del jugador: manda el vecino más cercano, para que
   // también el píxel de fondo pegado al contorno siga al contorno.
   bool mio=false;
   float cerco=0.;
   if(all(greaterThan(st,marcoPropio.xy))&&all(lessThan(st,marcoPropio.zw))){
    ivec2 yo=ivec2(gl_FragCoord.xy),hacia=ivec2(0);
    float zm=p.z;
    for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){float zz=zEn(yo+ivec2(i,j));if(zz<zm){zm=zz;hacia=ivec2(i,j);}}
    vec4 v=vec4(vec3(((st+vec2(hacia)*stepUV)*2.-1.)*frustum,-1.)*zm,1.);
    if(all(lessThan(abs((cajaPropio*v).xyz),vec3(1.)))){
     vec4 k=anteriorPropio*vec4(vec3((st*2.-1.)*frustum,-1.)*zm,1.);
     if(k.w>min(distances.x,distances.y)){mio=true;q=k;fue=.5+.5*k.xy/k.w;}
    }else{
     // El suelo que lo rodea recibe una sombra que avanza con él: su memoria es
     // corta, o la sombra de antes se queda en jirones.
     vec3 b=(abs((cajaPropio*vec4(vec3((st*2.-1.)*frustum,-1.)*p.z,1.)).xyz)-1.)/(haloPropio-1.);
     cerco=marchaPropio*(1.-smoothstep(.55,1.,max(b.x,max(b.y,b.z))));
    }
   }
   #endif
   if(hayAo*oclusionLocal>.5)f=mix(factorLuz(pixel,p.z),vec3(1.),smoothstep(.9,2.6,l)*.7);
   c*=f;
  #elif !defined(LIGERO)
  if(oclusionLocal>.5)c*=mix(occlusion(p,noise),1.,smoothstep(.48,1.8,l)*.62);
  #endif
  // La capa de nubes también cubre el cielo detrás de los cerros.
  if(lluviaAire>0.){
   float gris=dot(c,luma);
   c=mix(c,vec3(.89,.96,1.04)*gris,lluviaAire*mix(.12,.84,smoothstep(100.,1500.,p.z)));
  }
  // Perspectiva aérea. El cielo ya trae la suya.
  if(p.z<max(distances.x,distances.y)*.98){
   vec3 rayo=giroMundo*vec3(p.xy,-p.z);
   float metros=length(rayo);
   vec3 rumboNube=rayo/metros;
   c=aplicarAire(c,rumboNube,metros);
   if(nieblaLocal>.5&&metros>6.){
    float tramo=min(metros,420.),columna=0.;
    const int pasosNube=${mobile?3:6};
    for(int j=0;j<pasosNube;j++){
     vec3 sitio=ojoMundo+rumboNube*(tramo*(float(j)+.5)/float(pasosNube));
     float vapor=texture(volumenNube,(sitio+vec3(vientoNube,0.,0.))/vec3(1440.,480.,1440.)).r;
     columna+=smoothstep(.21,.84,vapor)*exp(-max(0.,sitio.y)/87.);
    }
    float espesor=columna/float(pasosNube)*tramo*(.00038+.00145*lluviaAire);
    float solBajo=pow(max(0.,dot(rumboNube,solMundo)),8.)*(1.-lluviaAire);
    vec3 luzNube=mix(vec3(.029,.042,.076),vec3(.56,.66,.77)+vec3(.44,.27,.14)*solBajo,smoothstep(-.13,.12,solMundo.y));
    c=mix(c,luzNube,(1.-exp(-espesor))*smoothstep(6.,26.,metros)*(1.-smoothstep(900.,3800.,metros)));
   }
  }
  #ifdef CONSOLA
   if(hayLuces>.5){
    vec4 g=anterior*vec4((st*2.-1.)*frustum,-1.,0.);
    c+=haloLocal*luces(edad>.5&&g.w>0.?.5+.5*g.xy/g.w:st);
   }
   // Velo de la lente hacia el sol visible.
   vec2 aSol=(st-solEn)*vec2(frustum.x/frustum.y,1.);
   float lejosSol=dot(aSol,aSol);
   c+=colorVelo*(iris.y*(.003/(1.+14.*lejosSol)+.022/(1.+220.*lejosSol)));
  #else
  ${mobile?'':`
  // Difusión muy localizada de brillos. Se omite en móviles y en software.
  // Usar la cruz HDR ya leída para el filtro. Así el resplandor
  // conserva la respuesta al brillo sin cuatro lecturas extra por píxel.
  vec3 glow=brillo(ca)+brillo(cb)+brillo(cc)+brillo(cd);
  c+=haloLocal*glow*mix(.005,.009,hour)*smoothstep(.012,.10,l);
  `}
  #endif
  #ifdef CONSOLA
   vec3 hdr=c;
  #endif
  // Mantener la curva HDR incluso con el acabado cinematográfico desactivado.
  c=clamp(c,vec3(0.),vec3(32.));
  c=mix(graded(c*exposicion),revelar(c),colorCine);
  vec2 ray=st-.5;
  c*=1.-.17*dot(ray,ray);
  #ifdef COMPONER
   // La imagen reducida ya terminada, en la raíz que usa el histórico. El alfa
   // dice si el píxel es de gente o de un vehículo (render.js).
   gl_FragColor=vec4(sqrt(clamp(c,0.,1.))+(noise-.5)*(1./255.),texelFetch(frameTex,ivec2(gl_FragCoord.xy),0).a>1.5?1.:0.);
   return;
  #endif
  #ifdef AA_TEMPORAL
   vec3 lo=min(min(ca,cb),min(cc,cd)),hi=max(max(ca,cb),max(cc,cd));
   #ifdef CONSOLA
    vec3 m=sqrt(clamp(c,0.,1.)),antes=m;
    vec2 flujo=(fue-st)/stepUV;
    float ahora=codigoZ(q.w),z=ahora,peso=0.,ancho=0.;
    bool sirve=valido>.5&&q.w>min(distances.x,distances.y)&&all(lessThan(abs(fue-.5),vec2(.5))),duda=true;
    if(sirve){
     vec4 h=previo(fue);
     antes=h.rgb;z=h.a;
     // El intervalo sigue a su píxel: misma oclusión y misma luz añadida.
     vec3 a=min(m,sqrt(graded(max(vec3(0.),hdr+(lo-filtrado)*f)*exposicion)));
     vec3 b=max(m,sqrt(graded((hdr+(hi-filtrado)*f)*exposicion)));
     vec3 rango=b-a,dentro=clamp(antes,a-.006-.04*rango,b+.006+.04*rango);
     ancho=dot(rango,luma);
     // Con pocos cuadros por segundo cada uno trae el mundo más movido: la
     // memoria se mide en tiempo, no en cuadros.
     peso=pow(mix(.78-.06*smoothstep(1.,30.,length(flujo)),.94,reposo),ritmo)*(1.-.8*cerco*(1.-reposo));
     duda=dot(abs(antes-dentro),luma)>.004||!mio&&abs(z-ahora)>.0035||ancho>.03&&dot(abs(antes-m),luma)>.88*ancho;
     if(!duda)m=mix(m,dentro,peso);
    }
    if(duda){
     // Las esquinas completan los nueve vecinos.
     ivec2 aqui=ivec2(gl_FragCoord.xy);
     vec3 e1=tomaHDR(aqui+1),e2=tomaHDR(aqui-1),e3=tomaHDR(aqui+ivec2(1,-1)),e4=tomaHDR(aqui+ivec2(-1,1)),centro=tomaHDR(aqui);
     // Sin historial útil (un carro en marcha, lo que se destapa) su contorno y
     // sus rines quedarían con una sola muestra dura: reconstruir la arista,
     // pesada por brillo para que el claro no se coma al oscuro. El contraste es
     // relativo: a la sombra una arista blanca vale 0,1.
     vec4 cubre=4.*blando(centro)+2.*(blando(ca)+blando(cb)+blando(cc)+blando(cd))+blando(e1)+blando(e2)+blando(e3)+blando(e4);
     float duro=smoothstep(.12,.5,contraste/(.02+dot(centro+ca+cb+cc+cd,luma)*.2));
     vec3 suave=revelar(max(vec3(0.),hdr+(mix(centro,cubre.rgb/cubre.a,duro)-filtrado)*f))*(1.-.17*dot(ray,ray));
     suave=sqrt(clamp(suave,0.,1.));
     if(sirve){
      // Media de la cruz y el cuadrado: sin esquinas que dejen pasar estelas.
      lo=.5*(lo+min(lo,min(min(e1,e2),min(e3,e4))));hi=.5*(hi+max(hi,max(max(e1,e2),max(e3,e4))));
      lo=min(m,sqrt(graded(max(vec3(0.),hdr+(lo-filtrado)*f)*exposicion)));
      hi=max(m,sqrt(graded((hdr+(hi-filtrado)*f)*exposicion)));
      vec3 rango=hi-lo,margen=.006+.04*rango,acotado=clamp(antes,lo-margen,hi+margen);
      float fiel=1.-.95*smoothstep(.012,.1,dot(abs(antes-acotado),luma));
      if(!mio){
      vec4 zs=vec4(zEn(aqui+1),zEn(aqui-1),zEn(aqui+ivec2(1,-1)),zEn(aqui+ivec2(-1,1))),lejos=abs(zs-p.z)/p.z;
      vec2 planos=vec2(min(p.z,min(min(zs.x,zs.y),min(zs.z,zs.w))),max(p.z,max(max(zs.x,zs.y),max(zs.z,zs.w))))*(q.w/p.z);
      float solo=smoothstep(.04,.08,min(min(lejos.x,lejos.y),min(lejos.z,lejos.w)));
      // Lo que se destapa no hereda. En un borde fijo la profundidad alterna
      // entre dos planos que siguen a la vista; si el del histórico ya no está
      // entre los vecinos, algo se movió.
      fiel*=1.-.97*smoothstep(.0035,.0065,max(codigoZ(planos.x)-z,z-codigoZ(planos.y)));
      // Y al revés: si este plano no estaba cerca, algo acaba de cubrir el
      // punto. Un hilo de un píxel (solo) aparece y desaparece sin moverse.
      vec4 fueron=vec4(textureLod(historia,recorte(fue+vec2(1.5,0.)*stepUV),0.).a,textureLod(historia,recorte(fue-vec2(1.5,0.)*stepUV),0.).a,
       textureLod(historia,recorte(fue+vec2(0.,1.5)*stepUV),0.).a,textureLod(historia,recorte(fue-vec2(0.,1.5)*stepUV),0.).a);
      float zmin=min(z,min(min(fueron.x,fueron.y),min(fueron.z,fueron.w))),zmax=max(z,max(max(fueron.x,fueron.y),max(fueron.z,fueron.w)));
      fiel*=1.-.97*(1.-solo)*smoothstep(.0035,.0065,max(zmin-ahora,ahora-zmax));
      // En una arista fija el histórico ya mezcla sus dos colores: de las ocho
      // posiciones, al menos una vio el otro. Si trae puro el contrario de esta
      // muestra, lo que había aquí se movió (la franja o el rin de un carro) y,
      // aunque quepa en el intervalo, dejaría puntos sueltos.
      ancho=dot(rango,luma);
      float puro=dot(abs(antes-m),luma)/max(.004,ancho);
      fiel*=1.-.9*(1.-solo)*smoothstep(.9,.98,puro)*smoothstep(.03,.08,ancho);
      }
      m=mix(mix(suave,m,smoothstep(.3,.8,fiel)),acotado,peso*fiel);
     }else m=suave;
    }
    // El histórico guarda 8 bits. Con aportes tan pequeños el redondeo
    // dejaría escalones fijos; un ruido de medio nivel lo vuelve exacto.
    m+=(hash(gl_FragCoord.xy+vuelta*vec2(5.588,3.714))-.5)*(1./255.);
    gl_FragColor=vec4(m,codigoZ(p.z));
   #else
   gl_FragColor=vec4(acumular(sqrt(clamp(c,0.,1.)),p.z,lo,hi,eje),codigoZ(p.z));
   #endif
  #else
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   gl_FragColor.rgb+=(noise-.5)*.006;
  #endif
 }`
 const base={vertexShader:pantalla,depthWrite:false,depthTest:false}
 const marca=consola?{CONSOLA:1}:{},propia=consola?{vertexShader:pantallaIris}:{}
 if(consola)u.exposicionBase=u.exposicion
 const espacial=new T.ShaderMaterial({...base,...propia,uniforms:u,fragmentShader,defines:ligero?{...marca,LIGERO:1}:marca})
 const temporal=new T.ShaderMaterial({...base,...propia,uniforms:u,fragmentShader,defines:{...marca,AA_TEMPORAL:1}})
 // Vista 3D reducida: componer a su tamaño y reconstruir la pantalla juntando
 // las muestras de varios cuadros (reconstruir.js).
 const componer=consola&&new T.ShaderMaterial({...base,...propia,uniforms:u,fragmentShader,defines:{...marca,COMPONER:1}})
 const compuesto=consola&&new T.WebGLRenderTarget(2,2,{depthBuffer:false,generateMipmaps:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 if(consola)Object.assign(u,{marcoHist:{value:new T.Vector4()},pasoHist:{value:new T.Vector2()}})
 else Object.assign(u,{marcoHist:u.marcoUV,pasoHist:u.stepUV})
 const reconstruir=consola&&new T.ShaderMaterial({...base,uniforms:{...u,compTex:{value:compuesto.texture}},fragmentShader:reconstruirGLSL(ruido)})
 const imagen={value:null}
 // El tramado de salida nunca vuelve al histórico.
 const salida={value:new T.Vector2(1,1)}
 const presentar=new T.ShaderMaterial({...base,uniforms:{imagen,marcoUV:u.marcoHist,stepUV:u.pasoHist,reposo:u.reposo,salida},fragmentShader:`
  varying vec2 st;
  uniform sampler2D imagen;
  ${cruz}
  uniform vec2 stepUV,salida;
  uniform float reposo;
  ${region}
  ${ruido}
  vec3 tomar(vec2 p){return textureLod(imagen,recorte(p*stepUV),0.).rgb;}
  void main(){
   vec3 c,a,b,d,e;
   if(salida.x<.999||salida.y<.999){
    // Vista 3D reducida: Catmull-Rom con nueve lecturas bilineales y el
    // resultado acotado por los cuatro texeles vecinos, sin halos.
    vec2 q=gl_FragCoord.xy*salida,t=floor(q-.5)+.5,f=q-t;
    vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f);
    vec2 w12=w1+w2,p0=t-1.,p12=t+w2/w12,p3=t+2.;
    c=(tomar(vec2(p0.x,p0.y))*w0.x+tomar(vec2(p12.x,p0.y))*w12.x+tomar(vec2(p3.x,p0.y))*w3.x)*w0.y
     +(tomar(vec2(p0.x,p12.y))*w0.x+tomar(p12)*w12.x+tomar(vec2(p3.x,p12.y))*w3.x)*w12.y
     +(tomar(vec2(p0.x,p3.y))*w0.x+tomar(vec2(p12.x,p3.y))*w12.x+tomar(p3)*w3.x)*w3.y;
    ivec2 k=ivec2(t),limite=ivec2(1./stepUV+.5)-1;
    a=texelFetch(imagen,min(k,limite),0).rgb;b=texelFetch(imagen,min(k+ivec2(1,0),limite),0).rgb;
    d=texelFetch(imagen,min(k+ivec2(0,1),limite),0).rgb;e=texelFetch(imagen,min(k+1,limite),0).rgb;
    // El mismo realce que a resolución nativa: la diferencia con la lectura
    // bilineal es el detalle que el reescalado tiende a perder.
    vec3 suave=tomar(q);
    c=clamp(c+(c-suave)*mix(.9,.35,reposo),min(min(a,b),min(d,e)),max(max(a,b),max(d,e)));
   }else{
    leerCruz(imagen,stepUV,c,a,b,d,e);
    // Limitar el realce al rango de la cruz evita halos.
    vec3 lo=min(c,min(min(a,b),min(d,e)));
    vec3 hi=max(c,max(max(a,b),max(d,e)));
    vec3 detalle=c-(a+b+d+e)*.25;
    c=clamp(c+clamp(detalle*mix(.61,.16,reposo),-.065,.065),lo,hi);
   }
   gl_FragColor=vec4(c*c,1.);
   #include <colorspace_fragment>
   gl_FragColor.rgb+=(hash(gl_FragCoord.xy)-.5)*.006;
  }`})
 // Un solo triángulo que cubre la pantalla: sin la diagonal donde los
 // bloques de 2×2 fragmentos se calculan dos veces.
 const triangulo=new T.BufferGeometry()
 triangulo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0, 3,-1,0, -1,3,0],3))
 triangulo.setAttribute('uv',new T.Float32BufferAttribute([0,0, 2,0, 0,2],2))
 const quad=new T.Mesh(triangulo,espacial)
 quad.frustumCulled=false
 quad.matrixAutoUpdate=false
 // La puerta de programas no puede aplazar una pasada de pantalla.
 quad.userData.pantalla=true
 screen.add(quad)
 // Pasada de pantalla de posproceso.js. `encima` conserva lo ya dibujado.
 function dibujar(material,rt,encima=false){
  const limpiar=renderer.autoClear
  quad.material=material
  renderer.setRenderTarget(rt)
  renderer.autoClear=!encima
  try{renderer.render(screen,eye)}finally{renderer.autoClear=limpiar}
 }
 // El Android flojo va sin historial: una pasada menos por cuadro y dos imágenes de pantalla menos en memoria.
 let anterior=0,activo=!ligero,lectura=null,escritura=null
 const pedida=llaves.get('escala3d')
 // Sin orden en la dirección ni del escalador, la decide el tamaño del lienzo.
 let permitir=true,parte=1,escala3d=reduccion(pedida,0),automatica=pedida===null&&!!consola&&llaves.get('reconstruir')!=='0'
 function liberar(){
  lectura?.dispose();escritura?.dispose()
  lectura=escritura=null
  compuesto?.setSize(2,2)
  u.historia.value=imagen.value=null
  secuencia.invalidar()
 }
 function reservar(w,h){
  if(lectura?.width===w&&lectura.height===h)return
  // Un fallo con el contexto perdido no es falta de memoria: esperar al nuevo.
  if(renderer.getContext().isContextLost?.())return
  liberar()
  const previo=renderer.getRenderTarget(),gl=renderer.getContext()
  const opciones={type:T.UnsignedByteType,format:T.RGBAFormat,depthBuffer:false,stencilBuffer:false,
   generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter}
  let completo=false
  try{
   lectura=new T.WebGLRenderTarget(w,h,opciones)
   escritura=new T.WebGLRenderTarget(w,h,opciones)
   for(const rt of [lectura,escritura]){
    renderer.setRenderTarget(rt)
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)return
   }
   completo=true
  }catch{
   // Ante falta de memoria todavía se puede presentar el filtro espacial.
  }finally{
   renderer.setRenderTarget(previo)
   if(!completo){liberar();activo=false}
  }
 }
 function encajar(rt,w,h){
  rt.viewport.set(0,0,w,h)
  rt.scissor.set(0,0,w,h)
  rt.scissorTest=rt.width!==w||rt.height!==h
 }
 function renderFilm(city,hour,detalle){
  u.vientoNube.value=(performance.now()*.0017)%1440
  // La vista 3D puede rasterizarse por debajo del lienzo. La presentación
  // la lleva a la resolución nativa; la interfaz no pasa por aquí.
  const W=renderer.domElement.width,H=renderer.domElement.height
  if(automatica)renderFilm.decidir()
  const factor=activo||!reconstruir||llaves.get('reconstruir')==='0'?escala3d:1
  const w=Math.max(1,Math.round(W*factor)),h=Math.max(1,Math.round(H*factor))
  if(!w||!h){secuencia.invalidar();return}
  // Con la vista reducida, el histórico guarda la imagen a resolución de
  // pantalla. ?reconstruir=0 vuelve a estirar la imagen reducida.
  let rehace=renderFilm.reconstruye
  const A=rehace?W:w,B=rehace?H:h
  salida.value.set(A/W,B/H)
  secuencia.usar(rehace?dieciocho:consola?ocho:undefined)
  // Mantener el color, la profundidad y ambos históricos al variar la
  // resolución dinámica. Sólo crecer al necesitar más píxeles o liberar
  // si una ventana muy reducida ya no justifica el espacio reservado.
  if(w>target.width||h>target.height||w*1.7<target.width||h*1.7<target.height)target.setSize(w,h)
  if(activo)reservar(rehace?W:target.width,rehace?H:target.height)
  if(!activo)rehace=false
  if(rehace&&(compuesto.width!==target.width||compuesto.height!==target.height))compuesto.setSize(target.width,target.height)
  encajar(target,w,h)
  if(activo)encajar(escritura,A,B)
  if(rehace)encajar(compuesto,w,h)
  u.marcoUV.value.set(w/target.width,h/target.height,(w-.5)/target.width,(h-.5)/target.height)
  u.stepUV.value.set(1/w,1/h)
  if(consola){
   const dw=activo&&lectura?lectura.width:target.width,dh=activo&&lectura?lectura.height:target.height
   u.marcoHist.value.set(A/dw,B/dh,(A-.5)/dw,(B-.5)/dh);u.pasoHist.value.set(1/A,1/B)
  }
  u.hour.value=hour
  // El plano cercano puede cambiar en marcha (cámaras de vuelo). Con la profundidad
  // invertida van intercambiados: así sirve la misma fórmula en los sombreadores.
  if(alReves)u.distances.value.set(camera.far,camera.near);else u.distances.value.set(camera.near,camera.far)
  u.solVista.value.subVectors(sun.position,sun.target.position).transformDirection(camera.matrixWorldInverse)
  u.solVista.value.z*=-1
  u.ojoMundo.value.setFromMatrixPosition(camera.matrixWorld)
  u.solMundo.value.subVectors(sun.position,sun.target.position).normalize()
  u.giroMundo.value.setFromMatrix4(camera.matrixWorld)
  const ms=performance.now()
  u.exposicion.value=medir(hour,-camera.matrixWorld.elements[9],u.solVista.value.z,ms)
  u.frustum.value.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5])
  if(activo){
   const estado=secuencia.preparar(camera,w,h,hour,ms)
   propioVista.preparar(estado)
   // Al parar, centrar el muestreo en dos cuadros. El tráfico, las sombras
   // y los reflejos se siguen recalculando y la historia se sigue renovando.
   // El balanceo al caminar decae exponencialmente. Por debajo de 0,05 mm
   // por fotograma equivale a parar aunque la altura aún no sea idéntica.
   const quieta=giro.equals(camera.quaternion)&&posicion.distanceToSquared(camera.position)<2.5e-9
   u.reposo.value=estado.valido&&quieta?Math.min(1,u.reposo.value+.5):0
   posicion.copy(camera.position);giro.copy(camera.quaternion)
   if(!consola)estado.desvio.multiplyScalar(1-u.reposo.value)
   else{u.vuelta.value=(u.vuelta.value+1)%64;u.ritmo.value=Math.min(2.5,Math.max(1,(ms-anterior)*.04));anterior=ms}
   u.historia.value=lectura.texture
   u.anterior.value=estado.anterior
   u.valido.value=estado.valido?1:0
   u.muestra.value.set(2*estado.desvio.x/w,2*estado.desvio.y/h)
  }else u.muestra.value.set(0,0)
  // Las cámaras de selección, sol y espejo conservan su proyección estable.
  try{
   try{
    if(activo)secuencia.aplicar(camera)
    // Pasada reducida del trazado del vidrio con la misma cámara desviada.
    const fin=renderFilm.previa?.(camera,w,h)
    try{
    renderer.setRenderTarget(target)
    // La bruma de los materiales sobra si el aire se pone en la composición.
    const reponer=airePorPost(city)
    try{
    const escena=()=>renderer.info?.contarVista?renderer.info.contarVista(city,camera):renderer.render(city,camera)
    const vista=()=>detalle?detalle.vista(renderer,escena):escena()
    entrega?.empezar()
    alReves?alReves(camera,vista):vista()
    }finally{entrega?.acabar();reponer()}
    }finally{fin?.()}
   }finally{
    if(activo)secuencia.restaurar(camera)
   }
   if(consola){
    consola.preparar(target,w,h,activo&&u.valido.value>0,ms,rehace?escala3d:1)
   }
   // El lienzo sólo se vuelve a enlazar para presentar el resultado.
   if(activo){
    if(rehace){
     quad.material=componer
     renderer.setRenderTarget(compuesto)
     renderer.render(screen,eye)
    }
    quad.material=rehace?reconstruir:temporal
    renderer.setRenderTarget(escritura)
    renderer.render(screen,eye)
    const previo=lectura
    lectura=escritura;escritura=previo
    imagen.value=lectura.texture
    quad.material=presentar
   }else quad.material=espacial
  }finally{renderer.setRenderTarget(null)}
  renderer.render(screen,eye)
  detalle?.('Suavizado y presentación')
 }
 renderFilm.invalidar=()=>{secuencia.invalidar();consola?.cortar()}
 renderFilm.consola=consola
 // Antes de dibujar: quien pregunta por `reconstruye` ya ve la escala del cuadro.
 // Sin historial no hay con qué reconstruir: la vista va completa.
 renderFilm.permitirReconstruccion=v=>{permitir=v;renderFilm.decidir()}
 renderFilm.decidir=()=>{if(automatica)escala3d=activo&&permitir?Math.max(.5,reduccion(null,renderer.domElement.width*renderer.domElement.height)*parte):1}
 // Menos píxeles cuando el equipo no da (nivelGrafico.js). Quien pidió resolución máxima la conserva.
 renderFilm.parte=v=>{parte=v;renderFilm.decidir()}
 Object.defineProperty(renderFilm,'admiteReconstruccion',{get:()=>automatica&&activo})
 // Sólo para los medidores de source/: cambiar el programa sin otra copia.
 renderFilm.material=temporal
 renderFilm.propio=propioVista.fijar
 renderFilm.escala3d=v=>{
  if(v===undefined)return escala3d
  escala3d=Math.min(1,Math.max(.5,v));automatica=false
 }
 renderFilm.activar=valor=>{
  if(activo===!!valor)return
  activo=!!valor
  if(!activo)liberar()
 }
 Object.defineProperty(renderFilm,'activo',{get:()=>activo})
 Object.defineProperty(renderFilm,'reconstruye',{get:()=>!!reconstruir&&activo&&escala3d<1&&llaves.get('reconstruir')!=='0'})
 return renderFilm
}
