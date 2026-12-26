// Lo que el reflejo dibuja sin copiarlo: cerros, ciudad lejana, puentes, semáforos y árboles.
// Cada gemela comparte la geometría de la calle. Las de lejos usan su propio material (ya trae
// bruma); las de cerca, el mismo sombreador de la copia, leyendo los atributos originales.
import {R} from './nivelGrafico.js'
const GRUPOS=/^(Viaductos viales|Pasos inferiores viales)/
const LEJOS=[[/^(Casas lejanas|Perfil |Panorámica|Torres en el horizonte|Fachadas lejanas)/,'ciudad'],[/^Copas lejanas/,'arboles']]
// enlazar(malla): adelanta el programa. Lo lejano suele verse primero en un vidrio, y ahí nadie lo había pedido: se enlazaba dentro
// de ese cuadro (45 ms).
export function gemelas(T,copia,u,fragmento,frente,poniente,clase,aporte,enlazar=null){
 const todas=new Map(),materiales=new Map(),enlazados=new WeakMap()
 const vert=`uniform vec3 base,frente,poniente,solRef,cieloRef,sueloRef;uniform vec2 faseSolar;uniform float tipoFijo;uniform mat4 vistaSol;
 varying vec3 rgb,directa,coord,proyeccion,rayoSecundario;
 void main(){
  vec4 q=vec4(position,1.);vec3 n=normal,tono=base*color.rgb;
  #ifdef USE_INSTANCING
  q=instanceMatrix*q;n=mat3(instanceMatrix)*n;
  #endif
  #ifdef USE_INSTANCING_COLOR
  tono*=instanceColor;
  #endif
  q=modelMatrix*q;n=normalize(mat3(modelMatrix)*n);
  rayoSecundario=q.xyz-cameraPosition;
  coord=vec3(uv,tipoFijo>6.5&&tipoFijo<7.5&&uv.y<0.&&uv.y>=-15.?0.:tipoFijo);
  proyeccion=(vistaSol*q).xyz;
  rgb=tono*mix(sueloRef,cieloRef,.5+.5*dot(n,poniente));
  directa=tono*max(0.,dot(vec2(dot(n,frente),dot(n,poniente)),faseSolar))*solRef;
  gl_Position=projectionMatrix*viewMatrix*q;
 }`
 function material(m){
  if(Array.isArray(m))return m.map(material)
  let c=materiales.get(m);if(c)return c
  const tipo=clase(m),k=aporte.get(m)??[1,1,1]
  c=new T.ShaderMaterial({uniforms:{...u,base:{value:new T.Vector3(m.color.r*k[0],m.color.g*k[1],m.color.b*k[2])},tipoFijo:{value:tipo},frente:{value:frente},poniente:{value:poniente}},
   vertexShader:vert,fragmentShader:fragmento,side:T.DoubleSide,vertexColors:true})
  c.visible=m.visible&&!m.userData?.sinReflejo&&!!(tipo||!(m.transparent||m.alphaTest>0))
  materiales.set(m,c);return c
 }
 function poner(o,m,pieza,capa){
  const c=o.isInstancedMesh?new T.InstancedMesh(o.geometry,m,0):new T.Mesh(o.geometry,m)
  if(o.isInstancedMesh){c.instanceMatrix=o.instanceMatrix;c.instanceColor=o.instanceColor}
  o.updateWorldMatrix(true,false)
  c.matrixAutoUpdate=c.matrixWorldAutoUpdate=false;c.matrixWorld=o.matrixWorld
  c.frustumCulled=o.frustumCulled;c.renderOrder=o.renderOrder;c.layers.set(capa);c.visible=false
  copia.add(c);todas.set(o,{c,pieza})
  // El programa cambia si la malla va por instancias.
  if(!enlazar||Array.isArray(m)||!m.visible)return
  const antes=enlazados.get(m)|0,bit=o.isInstancedMesh?2:1
  if(!(antes&bit)){enlazados.set(m,antes|bit);enlazar(c)}
 }
 function incluir(o){
  const n=o.name||''
  if(o.userData.enEspejo){const c=o.userData.enEspejo(6);c.traverse(q=>q.layers.set(2));copia.add(c);todas.set(o,{c,pieza:'cerros'});return true}
  if(o.isGroup&&GRUPOS.test(n)){
   for(const h of o.children)poner(h,material(h.material),'puentes',0)
   o.addEventListener('childadded',e=>poner(e.child,material(e.child.material),'puentes',0))
   o.addEventListener('childremoved',e=>retirar(e.child))
   return true
  }
  if(n.startsWith('Pasarela')){poner(o,material(o.material),'puentes',0);return true}
  if(n==='Semáforos'){
   const basico=o.material.isMeshBasicMaterial
   poner(o,basico?o.material:material(o.material),'semaforos',0);return true
  }
  if(n==='Torres reales'){poner(o,material(o.material),'ciudad',2);return true}
  for(const [re,pieza] of LEJOS)if(re.test(n)){poner(o,o.material,pieza,2);return true}
  return false
 }
 function retirar(o){
  const g=todas.get(o);if(!g)return false
  copia.remove(g.c);todas.delete(o);return true
 }
 function actualizar(){
  for(const [o,{c,pieza}] of todas){
   c.visible=!!R[pieza]&&o.visible&&o.parent?.visible!==false
   if(o.isInstancedMesh){c.count=o.count;c.instanceColor=o.instanceColor}
  }
 }
 return {incluir,retirar,actualizar}
}
