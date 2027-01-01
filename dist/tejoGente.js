// La gente de la cancha: sentada en las mesas, de pie y en la barra. Conversa, toma, mira el tiro y celebra la mecha.
// Son las personas del juego (modelosPersonas.js, todas adultas), posadas hueso por hueso. No cuesta descargas nuevas.
import {modeloPersona} from './modelosPersonas.js'
import {MESAS,SILLA} from './tejoCancha.js'
import {telefono} from './telefono.js'
const {sin,cos,atan2,min,max,abs,exp,sqrt,PI,random}=Math
const suave=k=>(k=max(0,min(1,k)),k*k*(3-2*k))
const puesto=(m,i)=>{const M=MESAS[m],[a,b]=M.sillas[i];return {u:M.u+a*SILLA,v:M.v+b*SILLA,a:atan2(-a,-b),sentada:true}}
// En celular, solo los primeros cuatro y con dos modelos, para cuidar la memoria.
const GENTE=[
 {...puesto(0,0),m:'mujer07'},{...puesto(2,0),m:'hombre20'},{u:6.45,v:12.2,a:-2.7,m:'hombre20'},{...puesto(0,1),m:'hombre20',pc:'hombre07'},
 {...puesto(0,2),m:'hombre17'},{...puesto(2,1),m:'mujer14'},{...puesto(1,0),m:'hombre17'},{...puesto(1,1),m:'mujer04'},
 {u:6.75,v:11.3,a:-.6,m:'mujer05'},{u:10.1,v:18.2,a:-PI/2,m:'oficina06',barra:true}
]
// Muñeca desde el hombro: x hacia afuera, y arriba, z adelante, en metros.
const MANO={colgada:[.05,-.49,.05],mesa:[-.06,-.20,.36],botella:[.02,-.19,.38],pecho:[-.05,-.27,.27],boca:[-.13,.015,.22],arriba:[.16,.40,.10]}

export function gente(T,grupo,listo){
 const personas=[],botellas=[],v1=new T.Vector3(),v2=new T.Vector3(),polo=new T.Vector3(),codo=new T.Vector3(),dir=new T.Vector3(),q1=new T.Quaternion(),q2=new T.Quaternion(),meta=new T.Vector3()
 let vivo=random()*40,animo=0,atenta=0,atencion=0,vez=0
 const vidrio=new T.MeshStandardMaterial({color:0x4a2411,roughness:.25}),etiqueta=new T.MeshStandardMaterial({color:0xa8242a,roughness:.7})
 const torno=new T.LatheGeometry([[0,0],[.031,0],[.031,.15],[.013,.2],[.013,.25],[0,.25]].map(e=>new T.Vector2(...e)),12),faja=new T.CylinderGeometry(.0325,.0325,.07,12,1,true).translate(0,.075,0)
 async function cargar(){
  const mia=++vez
  for(const [i,f] of (telefono?GENTE.slice(0,4):GENTE).entries()){
   if(mia!==vez)return
   if(personas[i])continue
   try{
    const M=await modeloPersona(telefono?f.m:f.pc||f.m),c=M.clone(M.scene),h={};let k=0
    c.traverse(o=>{if(o.isBone)h[o.name]=o;if(o.isMesh){o.castShadow=false;o.boundingSphere=new T.Sphere(new T.Vector3(0,.9,0),1.3);k++}})
    if(!k||!h.Hips)continue
    const g=new T.Group();g.name='Persona de la cancha';g.position.set(f.u,0,f.v);g.rotation.y=f.a;g.add(c)
    const b=new T.Group();b.add(new T.Mesh(torno,vidrio),new T.Mesh(faja,etiqueta));g.add(b);b.visible=!f.barra
    // Largos de los brazos, tomados de la pose de reposo.
    const brazo=s=>({alto:h['LowerArm_'+s].position.clone(),bajo:h['Hand_'+s].position.clone(),hombro:h['UpperArm_'+s],antebrazo:h['LowerArm_'+s],k:s==='L'?1:-1,en:new T.Vector3()})
    const q={...f,g,h,b,L:brazo('L'),R:brazo('R'),fase:i*3.7+random()*2,cada:9+random()*8,cadera:h.Hips.position.y}
    personas[i]=q;posar(q,0)
    await listo?.(g)
    if(personas[i]===q)grupo.add(g)
   }catch(e){console.warn('Gente de la cancha',e)}
   await new Promise(r=>setTimeout(r,60))
  }
 }
 // Dos segmentos hasta la muñeca, con el codo abajo y afuera.
 function extender(w,m){
  const a=w.alto.length(),b=w.bajo.length()
  v1.set(m.x*w.k,m.y,m.z);const l=max(.12,min((a+b)*.995,v1.length()));dir.copy(v1).normalize()
  const x=(a*a-b*b+l*l)/(2*l),y=sqrt(max(0,a*a-x*x))
  polo.set(.55*w.k,-1,-.35);polo.addScaledVector(dir,-polo.dot(dir)).normalize()
  codo.copy(dir).multiplyScalar(x).addScaledVector(polo,y)
  q1.setFromUnitVectors(v2.copy(w.alto).normalize(),v1.copy(codo).normalize());w.hombro.quaternion.copy(q1)
  v1.copy(dir).multiplyScalar(l).sub(codo).normalize()
  // El antebrazo se gira en el marco del brazo.
  q2.copy(q1).invert();v1.applyQuaternion(q2);w.antebrazo.quaternion.setFromUnitVectors(v2.copy(w.bajo).normalize(),v1)
 }
 const acercar=(o,a,b,k)=>o.set(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k)
 function posar(q){
  const h=q.h,t=vivo+q.fase,r=sin(t*1.5)*.012,fiesta=suave(animo*1.25-.12*((q.fase*7)%1)),brinco=fiesta*abs(sin(t*9))
  // Sorbo: cada tanto la botella va a la boca y vuelve.
  const c=(t%q.cada)/2.9,sorbo=q.barra||c>1?0:suave(min(c,1-c)*3.4)*(1-fiesta)
  const habla=max(0,sin(t*.43+q.fase))*(1-fiesta)*(1-atencion*.8)*(1-sorbo)
  h.Hips.position.y=q.sentada?.545+brinco*.05:q.cadera-.006+brinco*.07
  h.Hips.rotation.set(q.sentada?-.06:0,0,q.sentada?0:.03*sin(t*.5))
  h.Spine.rotation.set(.05+r,0,0);h.Chest.rotation.set((q.sentada?.05:.02)+r-.05*sorbo,.07*sin(t*.37),0)
  for(const s of ['L','R']){const k=s==='L'?1:-1
   h['UpperLeg_'+s].rotation.set(q.sentada?-1.5-brinco*.1:0,k*(q.sentada?.12:0),q.sentada?0:k*.05);h['LowerLeg_'+s].rotation.set(q.sentada?1.42:0,0,0);h['Foot_'+s].rotation.set(q.sentada?.14:0,k*.12,0)}
  // Mira a quien lanza y a la caja; si no, a la mesa.
  const giro=atan2(4.4-q.u,3.2-q.v)-q.a,hacia=max(-1.15,min(1.15,atan2(sin(giro),cos(giro)))),k=max(atencion,fiesta)
  const yaw=(1-k)*.38*sin(t*.31+q.fase)+k*hacia
  h.Neck.rotation.set(.04,yaw*.35,0);h.Head.rotation.set(.05*(1-k)+.05*habla*sin(t*5)-.28*sorbo,yaw*.65,.04*sin(t*.7))
  acercar(meta,q.sentada?MANO.botella:q.barra?MANO.mesa:MANO.pecho,MANO.boca,sorbo)
  if(fiesta>0){meta.x+=(MANO.arriba[0]-meta.x)*fiesta;meta.y+=(MANO.arriba[1]+.05*sin(t*11)-meta.y)*fiesta;meta.z+=(MANO.arriba[2]-meta.z)*fiesta}
  extender(q.R,meta)
  acercar(meta,q.sentada||q.barra?MANO.mesa:MANO.colgada,MANO.arriba,fiesta)
  meta.y+=habla*(.10+.05*sin(t*4.1));meta.x+=habla*.06*sin(t*3.1);meta.z-=habla*.05
  extender(q.L,meta)
  if(q.b.visible){
   q.g.updateWorldMatrix(true,true);h.Hand_R.getWorldPosition(v1);q.g.worldToLocal(v1);h.LowerArm_R.getWorldPosition(v2);q.g.worldToLocal(v2)
   dir.copy(v1).sub(v2).normalize();const caida=1.75*sorbo
   // La botella va en la palma, parada, y se inclina hacia la boca al tomar.
   q.b.rotation.set(-caida,0,0);q.b.position.copy(v1).addScaledVector(dir,.075);q.b.position.y-=.09*cos(caida);q.b.position.z+=.09*sin(caida)
  }
 }
 return {
  cargar,
  // Mientras el tejo va en el aire, todos voltean.
  atender(si){atenta=si?1:0},
  celebrar(f){animo=max(animo,f)},
  actualizar(dt){
   vivo+=dt;animo=max(0,animo-dt/2.6);atencion+=(atenta-atencion)*(1-exp(-dt*6))
   for(const q of personas)if(q?.g.parent)posar(q)
  },
  get cuantas(){return personas.filter(q=>q?.g.parent).length}
 }
}
