// Pasos de baile para el esqueleto de 17 huesos de las personas (reposo
// identidad y brazos en A, como en personajes.js). Todo sale del pulso de la
// canción: pies plantados con cinemática inversa, cadera sobre la pierna de
// apoyo y manos llevadas a un punto, así las de una pareja se encuentran.
const {sin,cos,min,max,acos,PI}=Math
const suave=x=>{const t=max(0,min(1,x));return t*t*(3-2*t)}
// ciclo: pulsos del paso básico. pies: cuándo sale cada pie del centro, cuándo
// vuelve y hasta dónde llega (z hacia adelante). Quien sigue va medio ciclo
// después, y así los dos se mueven hacia el mismo lado.
export const ESTILOS={
 salsa:{ciclo:8,cadera:.05,pies:[{sale:0,vuelve:2,z:.25},{sale:4,vuelve:6,z:-.25}],peso:[1,-1,1,.5,-1,1,-1,-.5]},
 cumbia:{ciclo:4,cadera:.06,pies:[{sale:0,vuelve:1,z:-.2},{sale:2,vuelve:3,z:-.2}],peso:[1,-1,-1,1]}
}
export function bailarin(T,raiz){
 const h=n=>raiz.getObjectByName(n),V=()=>new T.Vector3(),Q=()=>new T.Quaternion()
 const cadera=h('Hips'),espalda=h('Spine'),torso=h('Chest'),cuello=h('Neck'),cabeza=h('Head')
 if(!cadera||!h('Foot_L')||!h('Hand_L'))return null
 const origen=cadera.position.clone(),X=new T.Vector3(1,0,0),Y=new T.Vector3(0,1,0)
 // Dos huesos hacia una meta, con la rodilla o el codo hacia el polo.
 const cadena=(a,b,c)=>({m:h(a),t:h(b),p:h(c),a:h(b).position.length(),b:h(c).position.length(),a0:h(b).position.clone().normalize(),b0:h(c).position.clone().normalize()})
 const piernas=['L','R'].map((s,i)=>{const l=cadena('UpperLeg_'+s,'LowerLeg_'+s,'Foot_'+s);l.k=i?-1:1;l.tobillo=origen.clone().add(l.m.position).add(l.t.position).add(l.p.position);return l})
 const brazos=['L','R'].map((s,i)=>{const l=cadena('UpperArm_'+s,'LowerArm_'+s,'Hand_'+s);l.k=i?-1:1;l.meta=V();return l})
 const meta=V(),Pp=V(),Qp=Q(),ini=V(),dir=V(),pol=V(),mus=V(),tib=V(),fin=V(),v=V(),Qm=Q(),Qt=Q(),aux=Q(),inv=Q()
 // Lugar y giro de un hueso del tronco, sin pasar por el mundo.
 function tronco(hasta){
  Pp.copy(cadera.position);Qp.copy(cadera.quaternion)
  if(hasta===cadera)return
  Pp.add(v.copy(espalda.position).applyQuaternion(Qp));Qp.multiply(espalda.quaternion)
  Pp.add(v.copy(torso.position).applyQuaternion(Qp));Qp.multiply(torso.quaternion)
 }
 function alcanzar(l,meta){
  ini.copy(l.m.position).applyQuaternion(Qp).add(Pp)
  dir.subVectors(meta,ini)
  const L=max(.08,min(dir.length(),l.a+l.b-.002));dir.normalize()
  const alfa=acos(max(-1,min(1,(l.a*l.a+L*L-l.b*l.b)/(2*l.a*L))))
  pol.addScaledVector(dir,-pol.dot(dir)).normalize()
  mus.copy(dir).multiplyScalar(cos(alfa)).addScaledVector(pol,sin(alfa))
  fin.copy(dir).multiplyScalar(L);tib.copy(fin).addScaledVector(mus,-l.a).normalize()
  Qm.setFromUnitVectors(l.a0,mus);Qt.setFromUnitVectors(v.copy(l.b0).applyQuaternion(Qm),tib).multiply(Qm)
  l.m.quaternion.copy(inv.copy(Qp).invert()).multiply(Qm)
  l.t.quaternion.copy(inv.copy(Qm).invert()).multiply(Qt)
 }
 return {
  brazos,
  // Cuánto va el cuerpo hacia adelante: las manos de una pareja van con él.
  avance:0,
  // b: pulso. energia: 0 quieto, 1 a fondo. Las manos van a brazos[i].meta, en el
  // espacio de la figura (x a su izquierda, z al frente).
  posar(b,estilo,energia=1,inclina=0){
   const {ciclo,cadera:vaiven,pies,peso}=ESTILOS[estilo],c=((b%ciclo)+ciclo)%ciclo
   const n=Math.floor(c),w0=peso[n],w=(w0+(peso[(n+1)%peso.length]-w0)*suave((c-n-.35)/.65))*energia
   // Cadera hacia la pierna de apoyo; el tronco compensa y los hombros quedan quietos.
   const golpe=.5+.5*cos(2*PI*c)
   let avance=0
   for(const [i,l] of piernas.entries()){
    const q=pies[i]
    // El paso dura .7 de pulso y termina con el pulso. d: pulsos desde que salió.
    const d=c-q.sale>ciclo/2?c-q.sale-ciclo:c-q.sale,fuera=suave((d+.7)/.7)*(1-suave((d-q.vuelve+q.sale+.7)/.7))
    l.z=q.z*fuera*energia;l.alza=.055*energia*4*fuera*(1-fuera);avance+=l.z*.5
   }
   cadera.position.set(origen.x+vaiven*w,origen.y-.028-.014*golpe*energia,origen.z+(this.avance=avance*.75))
   cadera.quaternion.identity();cadera.rotateY(.16*w);cadera.rotateZ(.13*w)
   espalda.quaternion.identity();espalda.rotateZ(-.1*w);espalda.rotateY(-.1*w);espalda.rotateX(.03+inclina)
   torso.quaternion.identity();torso.rotateZ(-.05*w);torso.rotateY(-.13*w);torso.rotateX(.02*golpe*energia+inclina)
   cuello.quaternion.identity();cuello.rotateX(-.5*inclina);cabeza.quaternion.identity();cabeza.rotateZ(.05*w);cabeza.rotateY(.06*w);cabeza.rotateX(.05*golpe*energia-inclina)
   tronco(cadera)
   for(const l of piernas){
    const giro=l.k*.12
    meta.copy(l.tobillo);meta.z+=l.z;meta.y+=l.alza
    pol.set(sin(giro),0,cos(giro));alcanzar(l,meta)
    l.p.quaternion.copy(inv.copy(Qt).invert()).multiply(aux.setFromAxisAngle(Y,giro))
    if(l.alza)l.p.quaternion.multiply(aux.setFromAxisAngle(X,5*l.alza))
   }
   tronco(torso)
   for(const l of brazos){pol.set(l.k*.55,-1,-.35);alcanzar(l,l.meta);l.p.quaternion.identity()}
  },
  // Deja el esqueleto en reposo, para que siga quien lo animaba antes.
  soltar(){
   cadera.position.copy(origen)
   for(const b of [cadera,espalda,torso,cuello,cabeza])b.quaternion.identity()
   for(const l of [...piernas,...brazos])for(const b of [l.m,l.t,l.p])b.quaternion.identity()
  }
 }
}
