// Gente de las terrazas de la Zona G: comensales, meseros y vigilantes. Son las personas realistas del juego,
// con tope por cercanía. Los puestos salen de las mesas de zonaG.js.
import {T,scene,camera,mobile} from './render.js'
import {altura} from './relieve.js'
import {modeloPersona} from './modelosPersonas.js'
const {sin,cos,hypot,PI}=Math
const TOPE=mobile?4:11,ALCANCE=mobile?32:52,PISO=.325
// Pocos modelos y repetidos: cada uno ocupa memoria de video una sola vez.
const COMENSALES=mobile?['hombre17','mujer07']:['oficina06','mujer05','hombre12','oficinaf04','mujer14','hombre07','mujer04','mujer09'],PERSONAL={mesero:'hombre03',guardia:'vigilante01'}
const vivas=new Set();let puestos=null,cargando=false,revision=0,reloj=0,eje=null
const codo=k=>(eje??=[1,-1].map(s=>new T.Vector3(cos(.68),s*sin(.68),0)))[k>0?0:1]
function brazo(h,l,x,z,c,y=0){const k=l==='L'?1:-1;h['UpperArm_'+l].rotation.set(x,k*y,k*(-.64+z),'XZY');h['LowerArm_'+l].quaternion.setFromAxisAngle(codo(k),-c)}
function posar(q){
 const h=q.huesos,s=reloj+q.fase
 if(q.pose==='mesero'){brazo(h,'R',-.75,.1,1.35,-.4);brazo(h,'L',-.2,.05,1.2,-1);return}
 if(q.pose==='guardia'){brazo(h,'L',-.3,.1,1.1,-.9);brazo(h,'R',-.3,.1,1.1,-.9);return}
 for(const [l,k] of [['L',1],['R',-1]]){h['UpperLeg_'+l].rotation.set(-1.5,0,k*.08);h['LowerLeg_'+l].rotation.set(1.5,0,0);h['Foot_'+l].rotation.set(0,0,0)}
 h.Spine.rotation.x+=.1;brazo(h,'L',-.65,.05,1,-.5)
 if(q.pose==='charla')brazo(h,'R',-.75-.18*sin(s*1.7),.12,1.1+.3*sin(s*2.3),-.3)
 else brazo(h,'R',-.65-.12*Math.max(0,sin(s*.8))**4,.05,1+.9*Math.max(0,sin(s*.8))**4,-.5)
}
function retirar(q){
 vivas.delete(q);if(!q.g)return
 q.mix.stopAllAction();q.mix.uncacheRoot(q.g);scene.remove(q.g)
 const sk=new Set();q.g.traverse(m=>{if(m.skeleton)sk.add(m.skeleton)});for(const s of sk)s.dispose()
 q.g=q.mix=q.huesos=null
}
async function vestir(q){
 cargando=true
 try{
  const modelo=await modeloPersona(q.modelo);if(!vivas.has(q))return
  const g=modelo.clone(modelo.scene),esfera=new T.Sphere(new T.Vector3(0,.9,0),1.3);q.huesos={}
  g.traverse(o=>{if(o.isBone)q.huesos[o.name]=o;if(o.isMesh){o.castShadow=!mobile;if(o.isSkinnedMesh)o.boundingSphere=esfera}})
  q.mix=new T.AnimationMixer(g);const a=q.mix.clipAction(modelo.animations.find(c=>c.name==='Idle'));a.play();a.time=q.fase
  g.position.set(q.x,altura(q.x,q.z)+PISO+(q.pose==='mesero'||q.pose==='guardia'?0:-.37),q.z);g.rotation.y=q.a
  q.mix.update(0);posar(q);q.g=g;scene.add(g)
 }catch(e){vivas.delete(q);q.espera=reloj+10;console.warn('Zona G',e)}finally{cargando=false}
}
function cuadro(dt){
 reloj+=dt;const {x,z}=camera.position,cerca=x>850&&x<1200&&z>2540&&z<2800
 if(!cerca){for(const q of [...vivas])retirar(q);return}
 if(reloj>revision){
  revision=reloj+.5
  for(const q of puestos)q.d=hypot(q.x-x,q.z-z)
  const orden=puestos.filter(q=>q.d<ALCANCE).sort((a,b)=>a.d-b.d).slice(0,TOPE)
  for(const q of [...vivas])if(!orden.includes(q))retirar(q)
  for(const q of orden)if(!vivas.has(q)&&!cargando&&reloj>(q.espera??0)){vivas.add(q);vestir(q);break}
 }
 for(const q of vivas)if(q.g){q.t=(q.t??0)+dt;if(q.d>25&&q.t<.1)continue;q.mix.update(q.t);q.t=0;posar(q)}
}
export function iniciar(lista){
 if(puestos)return
 puestos=lista().map(([casa,x,z,a,pose],i)=>({casa,x,z,a,pose,fase:(i*1.7)%5,modelo:PERSONAL[pose]??COMENSALES[(i*5+casa%7)%COMENSALES.length]}))
 scene.userData.vidaZonaG=cuadro
}
