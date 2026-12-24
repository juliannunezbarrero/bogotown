import {fondo} from './relieve.js'
// Los cerros tapan el sol. Al cambiar la hora se barre una vez el relieve de 48 m
// desde el lado del sol y cada celda guarda su techo de sombra: la cota hasta donde
// llega la sombra del cerro. Un punto recibe sol si queda por encima, así que una
// torre alta amanece antes que la calle y la sombra baja sola por la sabana.
//
// La textura se lee por vértice en los materiales iluminados, sin gastar un
// muestreador del fragmento. Los cerros y las cajas lejanas la leen por su cuenta.
const w=701,h=1056,paso=48,X0=400,Z0=432
const ABIERTO=-9999,NOCHE=9999
// Media sombra en metros de altura: el disco del sol a unos tres kilómetros.
const bajo=-22,alto=6
export const uniformsCerros={techoCerros:{value:null}}
export const sombraCerrosGLSL=`
 uniform highp sampler2D techoCerros;
 float sobreCerro(vec3 p){return p.y-textureLod(techoCerros,(p.xz*(1./${paso}.)+vec2(${X0}.5,${Z0}.5))/vec2(${w}.,${h}.),0.).r;}
 float solCerros(vec3 p){return smoothstep(${bajo}.,${alto}.,sobreCerro(p));}
`

// rumbo: hacia el sol. Llena `techo` y lo devuelve.
export function techoSombra(suelo,rumbo,techo=new Float32Array(w*h)){
 const {x,y,z}=rumbo
 if(y<=.01)return techo.fill(NOCHE)
 // A más de 53° ninguna ladera de la sabana hace sombra.
 if(y>.8||Math.abs(x)<Math.abs(z))return techo.fill(ABIERTO)
 const s=Math.sign(x),dz=z/Math.abs(x),baja=paso*y/Math.abs(x)
 for(let n=0;n<w;n++){
  const i=s>0?w-1-n:n
  for(let j=0;j<h;j++){
   const k=j*w+i,J=Math.min(h-1.001,Math.max(0,j+dz)),a=J|0,t=J-a,q=a*w+i+s
   techo[k]=n?Math.max(suelo[q],techo[q])*(1-t)+Math.max(suelo[q+w],techo[q+w])*t-baja:ABIERTO
  }
 }
 return techo
}

const varying=`
#if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
 varying float vSobreCerro;
#endif
`
// Antes de crear cualquier material iluminado.
export function sombraCerros(T){
 const {ShaderChunk:C,ShaderLib:L}=T
 const techo=new Float32Array(w*h),datos=new Uint16Array(w*h)
 const textura=new T.DataTexture(datos.fill(T.DataUtils.toHalfFloat(ABIERTO)),w,h,T.RedFormat,T.HalfFloatType)
 textura.minFilter=textura.magFilter=T.LinearFilter
 textura.needsUpdate=true
 // UniformsUtils clona las texturas al crear cada material: sin la marca pasa la referencia.
 textura.isTexture=false
 uniformsCerros.techoCerros.value=textura
 const luz='light.color = directionalLight.color;'
 if(C.lights_pars_begin.includes(luz)){
  C.lights_pars_begin=varying+C.lights_pars_begin.replace(luz,`${luz}
#if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
 light.color*=smoothstep(${bajo}.,${alto}.,vSobreCerro);
#endif`)
  C.shadowmap_pars_vertex+=varying.replace('varying',sombraCerrosGLSL+'varying')
  C.shadowmap_vertex+=`
#if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
 vSobreCerro=sobreCerro(worldPosition.xyz);
#endif
`
  for(const k of ['phong','lambert','standard','physical','toon'])if(L[k])Object.assign(L[k].uniforms,uniformsCerros)
 }
 const usado=new T.Vector3()
 // Las páginas de detalle también incrementan revisionRelieve, pero no tocan
 // el horizonte de 48 m. Sólo esta matriz y el rumbo determinan el barrido.
 let relieveUsado=null
 // Cuánto sol llega a un punto, 0..1. Lo usa lo que es uno para toda la vista:
 // rebote de la calle y vidrios.
 function solEn({x,y,z}){
  if(!relieveUsado)return 1
  const X=Math.min(w-1.001,Math.max(0,x/paso+X0)),Z=Math.min(h-1.001,Math.max(0,z/paso+Z0)),i=X|0,j=Z|0,t=X-i,f=Z-j,k=j*w+i
  return T.MathUtils.smoothstep(y-(techo[k]*(1-t)+techo[k+1]*t)*(1-f)-(techo[k+w]*(1-t)+techo[k+w+1]*t)*f,bajo,alto)
 }
 // Parte al sol del aire que hay delante, hacia el sol: con el cerro en medio está
 // a la sombra aunque la cámara ya no lo esté.
 const punto=new T.Vector3()
 function aireEn(p){
  let s=0
  for(const d of [0,400,900,1500,2200])s+=solEn(punto.set(p.x+usado.x*d,p.y,p.z+usado.z*d))
  return s/5
 }
 return {techo,solEn,aireEn,actualizar(rumbo){
  if(!fondo||relieveUsado===fondo&&usado.equals(rumbo))return
  relieveUsado=fondo;usado.copy(rumbo)
  techoSombra(fondo,rumbo,techo)
  for(let k=0;k<techo.length;k++)datos[k]=T.DataUtils.toHalfFloat(techo[k])
  textura.needsUpdate=true
 }}
}
