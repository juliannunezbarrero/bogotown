// Reconstrucción temporal: la escena se dibuja con menos píxeles que la pantalla,
// movida cada cuadro una fracción de píxel, y aquí se juntan las muestras de
// varios cuadros a resolución completa. Es la idea de FSR 2 y DLSS, sin red.
//
// Cada píxel final toma de la imagen nueva sólo lo que cayó cerca de su centro;
// el resto lo sostiene la memoria. Lo difícil es saber cuándo la memoria ya no
// vale. Comparar punto a punto rompe los cables y las barandas, que entran y
// salen de la muestra: se compara el promedio de la zona, que en ellos no cambia.
import {propioGLSL} from './propio.js'

// Marca en el alfa (ver opaque_fragment en render.js) los materiales de lo que se
// mueve por su cuenta: gente, vehículos, lotes que cambian cada cuadro y cualquier
// malla que haya cambiado de lugar desde la visita anterior. Un material que
// también usa la ciudad no se marca: sus paredes perderían la memoria.
export function marcarActores(T,scene,renderer,mats,activo){
 const donde=new WeakMap(),marcados=new WeakSet(),fijos=new WeakSet(),dudosos=new Set(),propios=new Set(['auto','windows'])
 let cuenta=0
 const cada=(o,f)=>{if(Array.isArray(o.material))o.material.forEach(f);else if(o.material)f(o.material)}
 const compilado=m=>!!renderer.properties?.get(m)?.currentProgram
 // Los materiales con nombre son de la ciudad, salvo los de los carros.
 const ciudad=()=>{for(const k of Object.keys(mats))if(!propios.has(k)&&mats[k]?.isMaterial)fijos.add(mats[k])}
 const marcar=m=>{
  if(!m?.isMaterial||marcados.has(m)||fijos.has(m)||m.isShaderMaterial||m.transparent)return
  marcados.add(m);m.defines={...m.defines,ACTOR:1}
  if(compilado(m))m.needsUpdate=true
 }
 const esActor=r=>r.userData.auto||r.userData.peaton||r.userData.ride||r.userData.figuraSol
 // Lo que llega a la calle se marca antes de compilarse: recompilarlo ya en
 // pantalla lo escondería un momento.
 scene.addEventListener('childadded',({child})=>{if(activo()&&esActor(child))child.traverse(o=>{if(o.isMesh)cada(o,marcar)})})
 const visitar=()=>{
  if(cuenta++%30)return
  ciudad()
  for(const raiz of scene.children)if(raiz.userData.calleFija)raiz.traverse(o=>{if(o.isMesh)cada(o,m=>fijos.add(m))})
  for(const raiz of scene.children){
   if(!raiz.visible||raiz.userData.calleFija)continue
   const suelto=esActor(raiz)
   raiz.traverseVisible(o=>{
    if(!o.isMesh)return
    let mueve=suelto||o.isSkinnedMesh||o.isBatchedMesh||o.isInstancedMesh&&o.instanceMatrix.usage!==T.StaticDrawUsage
    if(!mueve){
     const e=o.matrixWorld.elements,d=donde.get(o)
     if(!d)donde.set(o,[e[12],e[13],e[14]])
     else if(Math.abs(d[0]-e[12])+Math.abs(d[1]-e[13])+Math.abs(d[2]-e[14])>.05)mueve=true
    }
    if(mueve)cada(o,m=>dudosos.add(m))
   })
  }
  dudosos.forEach(marcar);dudosos.clear()
 }
 visitar.marcar=lista=>{ciudad();lista.forEach(marcar)}
 // Los clones de three pierden la marca: quien crea un material que sólo usan los
 // vehículos la repone con mats.marcarActor?.(m).
 Object.defineProperty(mats,'marcarActor',{configurable:true,value:m=>{if(activo())marcar(m)}})
 return visitar
}
export const reconstruirGLSL=ruido=>`
varying vec2 st;
uniform sampler2D compTex,historia;
uniform highp sampler2D depthTex;
uniform vec4 marcoHist;
uniform vec2 stepUV,pasoHist,frustum,distances,muestra;
uniform mat4 anterior;
uniform float valido,reposo,vuelta,ritmo;
const vec3 luma=vec3(.2126,.7152,.0722);
${ruido}
${propioGLSL}
ivec2 tope;
vec2 enHist(vec2 uv){return min(uv*marcoHist.xy,marcoHist.zw);}
vec4 antesEn(vec2 uv){return textureLod(historia,enHist(uv),0.);}
vec4 toma(ivec2 p){return texelFetch(compTex,clamp(p,ivec2(0),tope),0);}
float codigoZ(float z){return clamp((log2(max(.0625,z))+4.)/18.25,0.,1.);}
float zEn(ivec2 p){
 float d=texelFetch(depthTex,clamp(p,ivec2(0),tope),0).r;
 return distances.x*distances.y/(distances.y-d*(distances.y-distances.x));
}
// Catmull-Rom con cinco lecturas: sin él, moverse ablanda la memoria.
vec3 nitido(vec2 uv){
 vec2 p=uv/pasoHist,t=floor(p-.5)+.5,f=p-t;
 vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f);
 vec2 w=w1+w2,m=(t+w2/w)*pasoHist,a=(t-1.)*pasoHist,b=(t+2.)*pasoHist;
 vec4 k=vec4(w0.x*w.y,w3.x*w.y,w.x*w0.y,w.x*w3.y);
 float o=w.x*w.y;
 return max(vec3(0.),(antesEn(m).rgb*o+antesEn(vec2(a.x,m.y)).rgb*k.x+antesEn(vec2(b.x,m.y)).rgb*k.y
  +antesEn(vec2(m.x,a.y)).rgb*k.z+antesEn(vec2(m.x,b.y)).rgb*k.w)/(o+dot(k,vec4(1.))));
}
void main(){
 tope=ivec2(1./stepUV+.5)-1;
 // La muestra más cercana al centro de este píxel, contando su desvío.
 vec2 en=(st-.5*muestra)/stepUV,g;
 ivec2 yo=ivec2(floor(en));
 g=en-vec2(yo)-.5;
 vec2 lejos=g*stepUV/pasoHist;
 float aporta=exp(-1.6*dot(lejos,lejos)),pz=zEn(yo);
 vec4 k0=toma(yo),ka=toma(yo+ivec2(1,0)),kb=toma(yo-ivec2(1,0)),kc=toma(yo+ivec2(0,1)),kd=toma(yo-ivec2(0,1));
 vec3 m=k0.rgb,lo=min(m,min(min(ka.rgb,kb.rgb),min(kc.rgb,kd.rgb))),hi=max(m,max(max(ka.rgb,kb.rgb),max(kc.rgb,kd.rgb)));
 bool actor=max(k0.a,max(max(ka.a,kb.a),max(kc.a,kd.a)))>.5,mio=false;
 vec4 q=anterior*vec4(vec3((st*2.-1.)*frustum,-1.)*pz,1.);
 vec2 fue=q.w>min(distances.x,distances.y)?.5+.5*q.xy/q.w:st;
 float cerco=0.;
 // El carro o la figura del jugador: manda el vecino más cercano.
 if(all(greaterThan(st,marcoPropio.xy))&&all(lessThan(st,marcoPropio.zw))){
  ivec2 hacia=ivec2(0);
  float zm=pz;
  for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){float zz=zEn(yo+ivec2(i,j));if(zz<zm){zm=zz;hacia=ivec2(i,j);}}
  vec4 v=vec4(vec3((((vec2(yo+hacia)+.5)*stepUV*2.-1.)+muestra)*frustum,-1.)*zm,1.);
  if(all(lessThan(abs((cajaPropio*v).xyz),vec3(1.)))){
   vec4 k=anteriorPropio*vec4(vec3((st*2.-1.)*frustum,-1.)*zm,1.);
   if(k.w>min(distances.x,distances.y)){mio=true;q=k;fue=.5+.5*k.xy/k.w;}
  }else{
   vec3 b=(abs((cajaPropio*vec4(vec3((st*2.-1.)*frustum,-1.)*pz,1.)).xyz)-1.)/(haloPropio-1.);
   cerco=marchaPropio*(1.-smoothstep(.55,1.,max(b.x,max(b.y,b.z))));
  }
 }
 bool sirve=valido>.5&&q.w>min(distances.x,distances.y)&&all(lessThan(abs(fue-.5),vec2(.5)));
 float ancho=dot(hi-lo,luma);
 vec4 h=sirve?antesEn(fue):vec4(m,0.);
 vec2 flujo=(fue-st)/pasoHist;
 float peso=pow(mix(.78-.06*smoothstep(1.,30.,length(flujo)),.94,reposo),ritmo)*(1.-.8*cerco*(1.-reposo));
 // El tráfico no descansa cuando la cámara para: su memoria no crece.
 float quieto=actor&&!mio?0.:reposo;
 peso=max(0.,1.-(1.-(quieto<reposo?pow(.78,ritmo):peso))*mix(1.25,1.7,quieto)*aporta);
 // Camino corto: una zona lisa cuya memoria cabe en lo que se ve ahora y no
 // viene de algo que estaba delante.
 if(sirve&&ancho<.03&&h.a>codigoZ(q.w)-.004&&all(greaterThan(h.rgb,lo-.012))&&all(lessThan(h.rgb,hi+.012)))m=mix(m,h.rgb,peso);
 else{
  vec4 k1=toma(yo+1),k2=toma(yo-1),k3=toma(yo+ivec2(1,-1)),k4=toma(yo+ivec2(-1,1));
  vec3 e=vec3(-1.,0.,1.),gx=exp(-1.1*(e-g.x)*(e-g.x)),gy=exp(-1.1*(e-g.y)*(e-g.y));
  gx/=gx.x+gx.y+gx.z;gy/=gy.x+gy.y+gy.z;
  vec3 media=(k0.rgb*gx.y+ka.rgb*gx.z+kb.rgb*gx.x)*gy.y+(kc.rgb*gx.y+k1.rgb*gx.z+k4.rgb*gx.x)*gy.z+(kd.rgb*gx.y+k3.rgb*gx.z+k2.rgb*gx.x)*gy.x;
  if(!sirve)m=media;
  else{
   vec3 cl=min(lo,min(min(k1.rgb,k2.rgb),min(k3.rgb,k4.rgb))),cu=max(hi,max(max(k1.rgb,k2.rgb),max(k3.rgb,k4.rgb)));
   vec3 antes=reposo>.99?h.rgb:nitido(fue);
   if(actor&&!mio){
    // Gente y vehículos se mueven por su cuenta: su memoria no es detalle.
    lo=.5*(lo+cl);hi=.5*(hi+cu);
    vec3 r=hi-lo,cabe=clamp(antes,lo-.006-.04*r,hi+.006+.04*r);
    // Una placa o un rin cambian de sitio dentro del mismo carro: si la memoria
    // trae puro el color contrario, no es de este punto.
    float puro=dot(abs(antes-m),luma)/max(.004,dot(r,luma));
    float fiel=(1.-.9*smoothstep(.9,.98,puro)*smoothstep(.03,.08,dot(r,luma)))*(1.-.95*smoothstep(.012,.1,dot(abs(antes-cabe),luma)))*(1.-.97*smoothstep(.0035,.0065,abs(h.a-codigoZ(q.w))));
    m=mix(mix(media,m,smoothstep(.3,.8,fiel)),cabe,peso*fiel);
   }else{
    vec2 o=1.15*pasoHist;
    vec3 mediaH=.28*h.rgb+.18*(antesEn(fue+o).rgb+antesEn(fue-o).rgb+antesEn(fue+vec2(o.x,-o.y)).rgb+antesEn(fue+vec2(-o.x,o.y)).rgb);
    vec3 r=cu-cl;
    // Lo que un carro destapa trae la profundidad del carro: ahí, y sólo ahí,
    // exigir más. Un cable también alterna de plano, pero su promedio no cambia.
    float cerca=min(pz,min(min(zEn(yo+1),zEn(yo-1)),min(zEn(yo+ivec2(1,-1)),zEn(yo+ivec2(-1,1)))));
    float destapa=smoothstep(.003,.008,codigoZ(cerca*(q.w/pz))-h.a);
    float tol=mix(.02+.34*min(dot(r,luma),.5),.004+.03*dot(r,luma),destapa),firme=1.-smoothstep(tol,2.4*tol,dot(abs(media-mediaH),luma));
    m=mix(mix(media,m,firme),clamp(antes,cl-.012-.12*r,cu+.012+.12*r),peso*firme);
   }
  }
 }
 // El histórico guarda 8 bits: un ruido de medio nivel evita escalones fijos.
 m+=(hash(gl_FragCoord.xy+vuelta*vec2(5.588,3.714))-.5)*(1./255.);
 gl_FragColor=vec4(m,codigoZ(pz));
}`
