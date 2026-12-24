import {vidrioGLSL,conectar} from './optica.js'
import {brillo} from './brillo.js'
import {ShaderChunk} from './three.module.min.js'

// Phong con envMap ya entrega la posición en el mundo, incluso en vehículos.
// Las tintas y la transparencia propias de cada vitrina se aplican después.
const mezcla=`
#ifdef USE_ENVMAP
 {
  vec3 nCalle=inverseTransformDirection(normal,viewMatrix);
  vec3 incidente=normalize(vWorldPosition-cameraPosition);
  vec3 entorno=reflejarCalle(vWorldPosition,nCalle,reflect(incidente,nCalle));
  float borde=1.-clamp(abs(dot(incidente,nCalle)),0.,1.);
  #ifdef BARNIZ_AUTO
  // La pintura conserva su color en sombra. Mezclar el entorno solo
  // una vez y comprimir sus altas luces antes de aplicar el barniz.
  // reflectivity regula el frente tanto en los lotes como en cada auto.
  float rasante=borde*borde;
  float capa=reflectivity+.035*rasante+.24*rasante*rasante*borde;
  vec3 brillo=entorno/(1.+.58*entorno);
  outgoingLight=mix(outgoingLight,brillo,capa);
  #else
  float peso=mix(reflectivity,.94,pow(borde,5.)*smoothstep(.05,.19,reflectivity));
  outgoingLight=mix(outgoingLight,entorno,specularStrength*peso);
  #endif
 }
#endif
`
// Destello del sol con cola GGX. El lóbulo se abre con la curvatura que
// cubre el píxel para que una moldura lejana no titile.
const lobulo=`
vec3 destelloMetal(vec3 l,vec3 v,vec3 n,vec3 f0,float exponente){
 float nl=max(0.,dot(n,l)),nv=max(.04,abs(dot(n,v)));
 vec3 h=normalize(l+v),du=dFdx(n),dv=dFdy(n);
 #ifdef BARNIZ_AUTO
  exponente*=5.;
 #else
  exponente*=2.;
 #endif
 float a2=2./(exponente+2.)+min(.18,.5*(dot(du,du)+dot(dv,dv)));
 float nh=clamp(dot(n,h),0.,1.),d=nh*nh*(a2-1.)+1.;
 float f=1.-clamp(dot(v,h),0.,1.),f2=f*f;
 return (f0+(1.-f0)*(f2*f2*f))*(RECIPROCAL_PI*a2/(d*d)*.5/max(1.e-4,mix(2.*nl*nv,nl+nv,sqrt(a2))));
}
`
const fong=()=>lobulo+ShaderChunk.lights_phong_pars_fragment.replace('BRDF_BlinnPhong(','destelloMetal(')
export function reflejar(material,sonda,barniz=false,propio=false){
 if(!sonda?.value||!material?.envMap)return material
 material.userData.espejo=true
 const previo=material.onBeforeCompile,clave=material.customProgramCacheKey()
 material.customProgramCacheKey=()=>clave+(barniz?'-barniz':'-calle')
 material.onBeforeCompile=function(shader,renderer){
  previo.call(this,shader,renderer)
  conectar(shader,sonda,propio)
  shader.fragmentShader=(barniz?'#define BARNIZ_AUTO\n':'')+vidrioGLSL+'\n'+shader.fragmentShader.replace('#include <envmap_fragment>',mezcla)
  if(brillo.activo)shader.fragmentShader=shader.fragmentShader.replace('#include <lights_phong_pars_fragment>',fong())
 }
 return material
}
