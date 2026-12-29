// Primera persona en moto: la moto que se maneja, el cuerpo de quien la lleva y sus manos en los puños. No hay cabina:
// se usan la malla de la moto y las poses de la gente en moto (cicloviaPoses.js). Lo que va en la horquilla (manubrio,
// espejos, farola, guardabarros y rueda) se separa del resto y gira sobre el eje de la dirección; las manos lo siguen.
import {cuerpo} from './cabinaBus.js'
import {modeloPersona} from './modelosPersonas.js'
import {esqueleto,motorista,HUESOS} from './cicloviaPoses.js'
const {max,min,abs,sin,cos,tan,PI}=Math
const NOMBRES=['Hips','Spine','Chest','Neck','Head',...['L','R'].flatMap(s=>['UpperArm_','LowerArm_','Hand_'].map(n=>n+s)),...['L','R'].flatMap(s=>['UpperLeg_','LowerLeg_','Foot_'].map(n=>n+s))]
// Por dónde pasa el puño en la mano cerrada de cabinaBus.js: a lo largo de los dedos y hacia la palma.
const AGARRE=[.085,.0375]
// Inclinación de la dirección y cuánto queda su eje detrás del de la rueda.
const LANZA=.454,AVANCE=.08,TOPE=.45
// Ojos medidos desde el centro del manubrio (alto y atrás) y cuánto se baja la mirada. Van un poco más abajo que los de
// verdad: así el manubrio y las manos entran en el cuadro, a la misma altura en todas las motos.
const OJOS=[.42,.47],MIRADA=.27,ASIENTO=.60

// Un punto del eje de la dirección para una moto con la rueda delantera de radio r centrada en z.
const ejeDe=(r,z)=>y=>z+AVANCE+(y-r)*tan(LANZA)
// Separa una malla en lo que queda fijo al chasis y lo que va con la horquilla. Se reparte por piezas sueltas (triángulos que
// comparten vértices en el mismo sitio), por índices y sin copiar vértices. Una vez por malla.
const separadas=new WeakMap()
function separar(T,g,clave,eje){
 if(separadas.has(g))return separadas.get(g)
 const P=g.attributes.position.array,n=P.length/3,I=g.index?.array??Uint32Array.from({length:n},(_,i)=>i),grupo=Int32Array.from({length:n},(_,i)=>i),sitios=new Map()
 const raiz=i=>{while(grupo[i]!==i)i=grupo[i]=grupo[grupo[i]];return i}
 for(let i=0;i<n;i++){
  const k=Math.round(P[3*i]*2000)+','+Math.round(P[3*i+1]*2000)+','+Math.round(P[3*i+2]*2000),j=sitios.get(k)
  if(j===undefined)sitios.set(k,i);else grupo[raiz(i)]=raiz(j)
 }
 for(let t=0;t<I.length;t+=3){grupo[raiz(I[t])]=raiz(I[t+1]);grupo[raiz(I[t+1])]=raiz(I[t+2])}
 // De cada pieza: lo más atrás que llega del eje y sus alturas.
 const atras=new Float32Array(n).fill(-9),bajo=new Float32Array(n).fill(9),alto=new Float32Array(n).fill(-9)
 for(let i=0;i<n;i++){const r=raiz(i),y=P[3*i+1];atras[r]=max(atras[r],P[3*i+2]-eje(y));bajo[r]=min(bajo[r],y);alto[r]=max(alto[r],y)}
 // El frente de la motoneta es carrocería: allí solo giran el manubrio y, abajo, la horquilla.
 const gira=r=>atras[r]<.13&&(clave!=='nmax'||bajo[r]>1.03||alto[r]<.58)
 const partes=[[],[]]
 for(let t=0;t<I.length;t+=3)partes[gira(raiz(I[t]))?1:0].push(I[t],I[t+1],I[t+2])
 const hechas=partes.map(l=>{if(!l.length)return null;const q=new T.BufferGeometry();q.attributes=g.attributes;q.setIndex(l);q.boundingSphere=g.boundingSphere;q.boundingBox=g.boundingBox;return q})
 separadas.set(g,hechas);return hechas
}

// La cámara va donde estarían el pecho y el cuello: quedan los brazos, la cadera y las piernas, y se quita el torso. La manga
// se corta redonda a HOMBRO metros de la articulación: los triángulos del borde se parten en la línea, sin puntas.
const HOMBRO=.10
function quitarTorso(T,malla,huesos){
 const g=malla.geometry,A=g.attributes,{skinIndex:s,skinWeight:w,position}=A,lista=malla.skeleton.bones,ix=g.index.array,v=new T.Vector3(),n0=position.count
 const clase=lista.map(b=>/^(Spine|Chest|Neck|Head)/.test(b.name)?0:/Arm_|Hand_/.test(b.name)?1:2)
 const brazos=[5,8].map(i=>{const o=huesos[i].getWorldPosition(new T.Vector3());return {o,d:huesos[i+1].getWorldPosition(new T.Vector3()).sub(o).normalize()}})
 const campo=new Float32Array(n0)
 for(let i=0;i<n0;i++){
  const peso=[0,0,0];for(let k=0;k<4;k++)peso[clase[s.getComponent(i,k)]]+=w.getComponent(i,k)
  if(peso[2]>=.5){campo[i]=.05;continue}
  v.fromBufferAttribute(position,i);const b=brazos.reduce((a,b)=>v.distanceTo(a.o)<v.distanceTo(b.o)?a:b),l=v.sub(b.o).dot(b.d)-HOMBRO
  campo[i]=peso[1]>=.5?l:min(l,-.01)
 }
 const nuevos=Object.fromEntries(Object.keys(A).map(k=>[k,[]])),hechos=new Map(),r=[];let total=n0
 const cruce=(i,j)=>{
  if(i>j)[i,j]=[j,i]
  const m=i*n0+j;if(hechos.has(m))return hechos.get(m)
  const t=campo[i]/(campo[i]-campo[j]),cerca=t<.5?i:j
  // La piel del vértice nuevo es la de su vecino más próximo: a esa distancia es casi la misma.
  for(const k in A)for(let q=0;q<A[k].itemSize;q++)nuevos[k].push(/^skin/.test(k)?A[k].getComponent(cerca,q):A[k].getComponent(i,q)*(1-t)+A[k].getComponent(j,q)*t)
  hechos.set(m,total);return total++
 }
 for(let t=0;t<ix.length;t+=3){
  const q=[ix[t],ix[t+1],ix[t+2]],poli=[]
  for(let k=0;k<3;k++){const i=q[k],j=q[(k+1)%3];if(campo[i]>=0)poli.push(i);if(campo[i]>=0!==campo[j]>=0)poli.push(cruce(i,j))}
  for(let k=2;k<poli.length;k++)r.push(poli[0],poli[k-1],poli[k])
 }
 for(const [k,extra] of Object.entries(nuevos)){const o=A[k],t=o.itemSize,m=new (k==='skinIndex'?Uint16Array:Float32Array)(total*t);for(let i=0;i<n0;i++)for(let q=0;q<t;q++)m[i*t+q]=o.getComponent(i,q);m.set(extra,n0*t);g.setAttribute(k,new T.BufferAttribute(m,t))}
 g.setIndex(r)
}

// El personaje puesto en la moto. `b` son las anclas de rides.js; `giro` el del manubrio, positivo a la derecha.
function piloto(T,modelo,b,centro){
 const {g,malla}=cuerpo(T,modelo),huesos=NOMBRES.map(n=>g.getObjectByName(n)),v=new T.Vector3(),q=new T.Quaternion(),m=new T.Matrix4()
 // Al aire libre: la tela de siempre y no la que oscurece bajo el techo de la cabina.
 const tela=modelo.scene.getObjectByProperty('isSkinnedMesh',true)?.material
 if(tela){malla.material.dispose();malla.material=tela.clone();malla.material.side=T.DoubleSide}
 malla.receiveShadow=true
 g.position.set(0,0,0);g.rotation.set(0,0,0);g.updateMatrixWorld(true);quitarTorso(T,malla,huesos)
 const mundo=huesos.map(h=>h.getWorldQuaternion(new T.Quaternion())),padres=huesos.map(h=>huesos.indexOf(h.parent)),fuera=huesos[0].parent
 const haciaCadera=fuera.matrixWorld.clone().invert(),giroFuera=fuera.getWorldQuaternion(new T.Quaternion()).invert()
 // El modelo mira hacia +z y las poses hacia −z: de ahí los signos y la media vuelta del final.
 const e=esqueleto(huesos.map(h=>{h.getWorldPosition(v);return [-v.x,v.y,-v.z]}),AGARRE)
 g.rotation.y=PI
 const eje=new T.Vector3(0,cos(LANZA),sin(LANZA)),rotar=(p,a,c)=>{v.fromArray(p);if(c)v.sub(c);v.applyAxisAngle(eje,-a);if(c)v.add(c);return v.toArray()}
 const R=huesos.map(()=>new T.Quaternion())
 // Sentado al menos a 60 cm de los puños: con los brazos estirados, los hombros quedan detrás de la cámara.
 b={...b,sillin:[b.sillin[0],b.sillin[1],max(b.sillin[2],b.punoDer[2]+ASIENTO)]}
 function pose(giro,quieto){
  const punoDer=rotar(b.punoDer,giro,centro),punoIzq=rotar(b.punoIzq,giro,centro)
  // Las poses dan el pulgar izquierdo como espejo del derecho; con el manubrio girado no lo es: cada mano sale de la suya.
  const D=motorista(e,{...b,punoDer,punoIzq,ejePuno:rotar(b.ejePuno,giro)},{quieto}),I=motorista(e,{...b,punoDer,punoIzq,ejePuno:rotar(b.ejePuno,-giro)},{quieto})
  const s=new Float32Array(4*HUESOS+3)
  for(let i=0;i<HUESOS;i++){
   const brazo=i>=5&&i<=10,r=(brazo&&e.rep[i<8?5:8][0]<0?I:D).R[i]
   m.set(r[0],r[1],r[2],0,r[3],r[4],r[5],0,r[6],r[7],r[8],0,0,0,0,1);q.setFromRotationMatrix(m)
   R[i].set(-q.x,q.y,-q.z,q.w).multiply(mundo[i])
  }
  for(let i=0;i<HUESOS;i++){const p=padres[i];q.copy(p<0?giroFuera:R[p]);if(p>=0)q.invert();q.multiply(R[i]).normalize().toArray(s,4*i)}
  const [x,y,z]=D.J[0];v.set(-x,y,-z).applyMatrix4(haciaCadera).toArray(s,4*HUESOS)
  return s
 }
 let antes=9,parado=9
 return {g,
  posar(giro,k){
   if(abs(giro-antes)<.0015&&k===parado)return
   antes=giro;parado=k
   const s=pose(giro,k>=1)
   if(k>0&&k<1){const d=pose(giro,true);for(let i=0;i<4*HUESOS;i+=4)T.Quaternion.slerpFlat(s,i,s,i,d,i,k);for(let i=4*HUESOS;i<s.length;i++)s[i]+=(d[i]-s[i])*k}
   for(let i=0;i<HUESOS;i++)huesos[i].quaternion.fromArray(s,4*i)
   huesos[0].position.fromArray(s,4*HUESOS)
  }}
}

export function cabinaMoto({T,scene,mats,persona,compilar=async()=>{}}){
 let viva=null,moto=null
 const marcar=g=>g.traverse(m=>{if(m.isMesh&&!m.material.transparent)mats.marcarActor?.(m.material)})
 function soltar(){
  if(!viva)return
  scene.remove(viva.raiz)
  // Las mallas y los acabados de la moto son los de siempre, compartidos: solo se libera el cuerpo.
  viva.cuerpo?.g.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}})
  viva=null;moto=null
 }
 function crear(q){
  const d=q.obj.userData,b=d.montura,raiz=new T.Group(),direccion=new T.Group(),[delante,detras]=d.wheels
  const eje=ejeDe(delante.position.y,delante.position.z),y=b.punoDer[1],centro=new T.Vector3(0,y,eje(y)),dentro=new T.Group()
  raiz.name='Moto en primera persona';direccion.position.copy(centro);dentro.position.copy(centro).negate();direccion.add(dentro);raiz.add(direccion)
  const poner=(geo,material,padre)=>{const m=new T.Mesh(geo,material);m.receiveShadow=true;padre.add(m)}
  const ruedas=[[delante,dentro],[detras,raiz]].map(([w,padre])=>{const g=new T.Group();g.position.copy(w.position);padre.add(g);for(const m of w.children)if(m.isMesh)poner(m.geometry,m.material,g);return [w,g]})
  for(const p of d.piezas)if(p.parent===q.obj){
   const [fija,gira]=separar(T,p.geometry,b.clave,eje)
   if(fija)poner(fija,p.material,raiz)
   if(gira)poner(gira,p.material,dentro)
  }
  viva={raiz,direccion,ruedas,b,ojos:[0,y+OJOS[0],b.punoDer[2]+OJOS[1]],cuerpo:null,parado:1,piezas:d.piezas};moto=q;scene.add(raiz);marcar(raiz)
  const propia=viva
  modeloPersona(persona()).then(async m=>{
   if(viva!==propia)return
   const c=piloto(T,m,b,centro);c.posar(0,1);marcar(c.g);await compilar(c.g).catch(()=>{})
   if(viva===propia){propia.cuerpo=c;raiz.add(c.g)}
  }).catch(e=>console.warn('Piloto en primera persona',e))
 }
 const eje=new T.Vector3(0,cos(LANZA),sin(LANZA)),ojo=new T.Vector3()
 return {
  // q: la moto mientras se mira desde el sillín; null fuera de esa vista. Deja la cámara en los ojos del piloto.
  actualizar(q,p,camara,dt){
   // Empieza con la malla que tenga la moto; cuando llega la de cerca (rides.js) cambian sus piezas y se arma de nuevo.
   if(!q?.obj.userData.montura?.moto||!q.obj.userData.piezas){soltar();return}
   if(q!==moto||viva.piezas!==q.obj.userData.piezas){soltar();crear(q)}
   const {raiz,direccion,ruedas,ojos}=viva,{position,quaternion,rotation}=q.obj
   raiz.position.copy(position);raiz.quaternion.copy(quaternion)
   // Despacio el manubrio gira de verdad; rápido casi no, y se exagera un poco para que se note.
   const giro=max(-TOPE,min(TOPE,.85*(p.volante||0)+.10*(p.steer||0)))
   direccion.quaternion.setFromAxisAngle(eje,-giro)
   for(const [w,g] of ruedas)g.rotation.x=w.rotation.x
   // Al detenerse baja el pie izquierdo al piso, como en tercera persona.
   viva.parado=max(0,min(1,viva.parado+(abs(p.v||0)>.35?-5:4)*dt))
   const k=viva.parado;viva.cuerpo?.posar(giro,k*k*(3-2*k))
   camara.position.copy(ojo.fromArray(ojos)).applyQuaternion(quaternion).add(position)
   // La cabeza se ladea menos que la moto en las curvas.
   camara.rotation.x-=MIRADA;camara.rotation.z=rotation.z*.45
  },
  soltar
 }
}
