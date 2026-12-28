// Dibujo de la gente de las estaciones. Ninguna persona lleva esqueleto propio:
// las poses se hornean una vez por modelo como matrices de los 17 huesos en una
// textura, y cada persona es una fila de otra textura (lugar, dos cuadros de
// pose y su mezcla, giro de la cabeza, colores). Lejos se usa la malla reducida
// `.grupo` en un lote por modelo; junto al jugador salen unas pocas con la malla
// completa y otras con la `.medio`, todas en un solo lote de varios dibujos.
import {modeloPersona} from './modelosPersonas.js'
import {prendasTM} from './prendasTM.js'
import {ALTO_SILLON,conductorBus,timonBus} from './interiorArticulado.js'
const {abs,acos,atan2,cos,floor,hypot,max,min,sin,sqrt,PI}=Math
const paso=t=>t<0?0:t>1?1:t*t*(3-2*t)
export const HUESOS=['Hips','Spine','Chest','Neck','Head','UpperArm_L','LowerArm_L','Hand_L','UpperArm_R','LowerArm_R','Hand_R',
 'UpperLeg_L','LowerLeg_L','Foot_L','UpperLeg_R','LowerLeg_R','Foot_R']
const PADRE=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15]
// Dedos: dos falanges por mano que el esqueleto no trae. Van detrás de los 17
// huesos en la textura y solo se doblan en «conduciendo»; en las demás poses
// son la misma matriz de la mano. TEXELES es el ancho de un cuadro.
const DEDOS=17,TEXELES=(DEDOS+4)*3
// Poses: nombre y cuadros. Las quietas recorren su ciclo en CICLO segundos.
export const CICLO=6.4,QUIETA=8,MARCHA=24
export const POSE={parado:0,izquierda:1,derecha:2,celular:3,cruzados:4,bolsillos:5,correa:6,recostado:7,recostadoCelular:8,
 sentado:9,sentadoCelular:10,baranda:11,barandaZurda:12,conduciendo:13,manosArriba:14,sentadoManos:15,guitarra:16,ofrece:17,marcha:18,marchaCelular:19}
export const ANDA=18
const INICIO=Array.from({length:ANDA},(_,i)=>i*QUIETA).concat(ANDA*QUIETA,ANDA*QUIETA+MARCHA)
export const FILAS=ANDA*QUIETA+2*MARCHA
// En «conduciendo» la fase no es tiempo sino el timón: de TIMON radianes a la
// derecha (0) a TIMON a la izquierda (7/8), con las manos siguiendo el aro.
export const TIMON=.5,faseTimon=giro=>(.5+.5*max(-1,min(1,giro/TIMON)))*(1-1/QUIETA)

// Esqueleto suelto con reposo identidad (contrato de source/personas).
export function huesosDe(modelo){
 let malla=null
 modelo.scene.traverse(o=>{if(o.isSkinnedMesh&&!malla)malla=o})
 const b=HUESOS.map(n=>malla.skeleton.bones.find(o=>o.name===n)),orden=HUESOS.map((n,i)=>malla.skeleton.bones.indexOf(b[i]))
 return {malla,orden,pos:b.map(o=>o.position.clone()),inversas:orden.map(i=>malla.skeleton.boneInverses[i]),clips:modelo.animations||[]}
}
const enReposo=(T,esq,i)=>{const r=new T.Vector3();for(;i>=0;i=PADRE[i])r.add(esq.pos[i]);return r}
// Largo de la mano y lugar en reposo de los nudillos y de la falange media: los
// dedos van por d0=(±.643,-.766,0), la palma mira al cuerpo y el pulgar a +z.
function nudillos(T,esq){
 const at=esq.malla.geometry.attributes,h=esq.orden[7],o=enReposo(T,esq,7),v=new T.Vector3();let largo=0
 for(let i=0;i<at.position.count;i++)if(at.skinIndex.getX(i)===h&&at.skinWeight.getX(i)>.9){v.fromBufferAttribute(at.position,i).sub(o);largo=max(largo,.6428*v.x-.766*v.y)}
 largo=max(.12,min(.19,largo||.16))
 return {largo,nudos:[1,-1].map(k=>[[.50,-.010],[.70,-.017]].map(([d,n])=>enReposo(T,esq,k>0?7:10).add(v.set(k*(.6428*d*largo+.766*n),-.766*d*largo+.6428*n,0))))}
}
// Devuelve una función que hornea el cuadro `fila` de un modelo en `destino`
// (17 huesos × 3 texeles) y, aparte, el largo de su zancada.
export function cocina(T,esqueleto){
 const {pos,inversas,clips}=esqueleto,V=()=>new T.Vector3(),Q=()=>new T.Quaternion()
 const q=pos.map(Q),W=pos.map(Q),P=pos.map(V),m=new T.Matrix4(),e=new T.Euler(),a=V(),b=V(),c=V(),d=V(),g=V(),n=V(),t=V(),aux=Q(),inv=Q(),uno=new T.Vector3(1,1,1)
 const X=new T.Vector3(1,0,0),Y=new T.Vector3(0,1,0),mb=new T.Matrix4(),mr=new T.Matrix4()
 const pistas={}
 for(const clip of clips)if(clip.name==='Idle'||clip.name==='Walk'){
  const l=pistas[clip.name]={dura:clip.duration,p:[]}
  for(const k of clip.tracks){
   const [h,que]=k.name.split('.'),i=HUESOS.indexOf(h)
   if(i>=0&&i<5)l.p.push([i,que,k.createInterpolant()])
  }
 }
 const suela=pos[0].y+pos[11].y+pos[12].y+pos[13].y,largo=(pos[12].length()+pos[13].length()+suela)
 const zancada=2.63*largo*(1.3/sqrt(9.8*largo))**.55
 const cadera0=pos[0].clone(),lugar=V()
 const {largo:manos,nudos}=nudillos(T,esqueleto),CIERRE=[1.25,1.5]
 const tronco=(clip,f)=>{
  for(const x of q)x.identity()
  lugar.copy(cadera0)
  const l=pistas[clip]
  if(l)for(const [i,que,k] of l.p){const r=k.evaluate(f*l.dura);if(que==='quaternion')q[i].fromArray(r);else if(que==='position')lugar.fromArray(r)}
 }
 const girar=(i,x,y=0,z=0)=>q[i].multiply(aux.setFromEuler(e.set(x,y,z)))
 const mundo=i=>{
  const p=PADRE[i]
  if(p<0){W[0].copy(q[0]);P[0].copy(lugar)}
  else{W[i].copy(W[p]).multiply(q[i]);P[i].copy(pos[i]).applyQuaternion(W[p]).add(P[p])}
 }
 // Pierna de dos huesos con el tobillo en (x,y,z), pie girado y cabeceo.
 function pierna(k,x,y,z,giro,cabeceo){
  const i=k>0?11:14,A=pos[i+1].length(),B=pos[i+2].length()
  a.copy(pos[i]).applyQuaternion(W[0]).add(P[0])
  b.set(x,y,z).sub(a)
  const L=min(b.length(),A+B-.0004);b.normalize()
  const alfa=acos(max(-1,min(1,(A*A+L*L-B*B)/(2*A*L))))
  g.set(sin(giro),0,cos(giro));g.addScaledVector(b,-g.dot(b)).normalize()
  c.copy(b).multiplyScalar(cos(alfa)).addScaledVector(g,sin(alfa))
  d.copy(b).multiplyScalar(L).addScaledVector(c,-A).normalize()
  W[i].setFromUnitVectors(t.copy(pos[i+1]).normalize(),c)
  W[i].premultiply(aux.setFromAxisAngle(c,-giro));P[i].copy(a)
  W[i+1].setFromUnitVectors(t.copy(pos[i+2]).normalize().applyQuaternion(W[i]),d).multiply(W[i]);P[i+1].copy(a).addScaledVector(c,A)
  W[i+2].setFromAxisAngle(Y,giro).multiply(aux.setFromAxisAngle(X,cabeceo));P[i+2].copy(P[i+1]).addScaledVector(d,B)
 }
 // Brazo suelto, con los mismos ejes que vida.js.
 function suelto(k,atras,giro,flex,mano=0){
  const i=k>0?5:8
  q[i].setFromEuler(e.set(atras,k*.022,k*giro,'XZY'))
  q[i+1].setFromAxisAngle(t.set(cos(.68),k*sin(.68),0),-flex)
  q[i+2].setFromEuler(e.set(mano,-k*.24,-k*.055,'XYZ'))
  mundo(i);mundo(i+1);mundo(i+2)
 }
 // Brazo con la muñeca en un punto del mundo; (px,py,pz) es hacia dónde va el
 // codo, `dedos` hacia dónde apunta la mano y `palma` hacia dónde mira.
 const D0=[1,-1].map(k=>new T.Vector3(.642788*k,-.766044,0)),N0=[1,-1].map(k=>new T.Vector3(.766044,.642788*k,0)),Z0=new T.Vector3(0,0,1)
 const reposo=[0,1].map(i=>new T.Matrix4().makeBasis(D0[i],N0[i],Z0).transpose()),f1=V(),p1=V()
 function alcanzar(k,[x,y,z],[px,py,pz],dedos,palma){
  const i=k>0?5:8,j=k>0?0:1,A=pos[i+1].length(),B=pos[i+2].length()
  mundo(i)
  a.copy(P[i]);b.set(x,y,z).sub(a)
  const L=max(abs(A-B)+.02,min(b.length(),A+B-.003));b.normalize()
  const alfa=acos(max(-1,min(1,(A*A+L*L-B*B)/(2*A*L))))
  g.set(px,py,pz);g.addScaledVector(b,-g.dot(b)).normalize()
  c.copy(b).multiplyScalar(cos(alfa)).addScaledVector(g,sin(alfa))
  d.copy(b).multiplyScalar(L).addScaledVector(c,-A).normalize()
  const flex=acos(max(-1,min(1,c.dot(d))))
  // Reposo (d0, n0, z) → (brazo, eje del codo, hacia dónde dobla).
  g.copy(d).addScaledVector(c,-c.dot(d)).normalize();n.crossVectors(g,c)
  W[i].setFromRotationMatrix(mb.makeBasis(c,n,g).multiply(reposo[j]))
  P[i+1].copy(P[i]).addScaledVector(c,A);P[i+2].copy(P[i+1]).addScaledVector(d,B)
  W[i+1].copy(W[i]).multiply(q[i+1].setFromAxisAngle(N0[j],-flex))
  // Mano: en reposo los dedos van por d0 y la palma mira a -k·n0.
  f1.set(...dedos).normalize();p1.set(...palma);p1.addScaledVector(f1,-p1.dot(f1)).normalize().multiplyScalar(-k)
  W[i+2].setFromRotationMatrix(mb.makeBasis(f1,p1,t.crossVectors(f1,p1)).multiply(reposo[j]))
  // El antebrazo acompaña el giro de la palma para no estrangular la muñeca.
  g.copy(N0[j]).applyQuaternion(W[i+1]);p1.addScaledVector(d,-p1.dot(d)).normalize()
  const torcer=atan2(t.crossVectors(g,p1).dot(d),g.dot(p1))
  W[i+1].premultiply(aux.setFromAxisAngle(d,.62*torcer))
 }
 const brazosSueltos=(f,s=0)=>{
  const r=.02*cos(2*PI*f+s)
  for(const k of [1,-1])suelto(k,-.07+r+.03*k*s,-.62+.012*sin(2*PI*f+k),.36+.05*k*s+r)
 }
 // Celular a la altura del esternón, codo cerca del costado, pantalla a la cara.
 const celular=(f,x=0,baja=0)=>alcanzar(-1,[-.115+x,P[2].y+.035-baja+.004*sin(2*PI*f),P[2].z+.225],[-.45,-1,-.5],[.42,.66,.62],[-.05,.62,-.78])
 const quieto=(fila,destino,desde)=>{
  const que=floor(fila/QUIETA)
  if(que===POSE.conduciendo){conducir(fila%QUIETA/(QUIETA-1)*2-1,destino,desde);return}
  const f=fila%QUIETA/QUIETA,ola=sin(2*PI*f),recostado=que===7||que===8
  tronco('Idle',f)
  // Peso del cuerpo: + sobre la pierna izquierda.
  const sienta=que===9||que===10||que===POSE.sentadoManos,agarra=que===11||que===12
  const peso=sienta?0:agarra?(que===11?.5:-.5):que===1?1:que===2?-1:que===4?.55:que===6?-.6:que===5?.4:que===3?.35:que===POSE.guitarra?.5:que===POSE.ofrece?-.4:.12*ola
  lugar.x+=.034*peso+.004*ola
  girar(0,0,.03*peso,.062*peso);girar(1,.012*ola,0,-.05*peso);girar(2,.02,-.02*peso,-.02*peso)
  if(que===3||que===8||que===10){girar(2,.05);girar(3,.17);girar(4,.27+.015*ola)}
  if(que===9)girar(4,.03,.1*ola)
  if(agarra)girar(4,.02,.14*sin(2*PI*f+.6))
  if(que===4)girar(4,-.02,.08*ola)
  if(que===6)girar(4,.02,.12*sin(2*PI*f+1))
  // Con las manos arriba se encogen y miran al piso; quien canta mira el diapasón y luego a la gente.
  if(que===POSE.manosArriba||que===POSE.sentadoManos){girar(2,.05);girar(4,.13+.02*ola,.05*ola)}
  if(que===POSE.guitarra)girar(4,.05+.09*ola,.22+.16*ola)
  if(que===POSE.ofrece)girar(4,-.02,.3*ola)
  let atras=0
  if(recostado){
   // Espalda contra el muro: la cadera queda 8 cm detrás de los pies.
   atras=-.075;girar(0,-.07);girar(1,-.02);girar(3,.05);lugar.y-=.012
  }
  lugar.z+=atras
  const abre=recostado?.035:.02
  // La cadera baja lo justo para que las dos piernas alcancen el piso.
  const libre=peso>0?-1:1,flojo=abs(peso)>.3
  const pies=[1,-1].map(k=>{
   const suelta=flojo&&k===libre
   return {k,x:k*(abs(pos[11].x)+abre+(suelta?.03:0)),z:(k>0?.012:-.012)+(suelta?.055:0)+(recostado?.13+(k>0?.05:0):0),giro:k*(suelta?.24:.11)}
  })
  W[0].copy(q[0])
  let y=lugar.y
  for(const p of pies){
   a.copy(pos[p.k>0?11:14]).applyQuaternion(W[0])
   const L=pos[12].length()+pos[13].length()-(flojo&&p.k===libre?.016:.0035)
   const dx=p.x-lugar.x-a.x,dz=p.z+pos[12].z+pos[13].z-lugar.z-a.z
   y=min(y,suela-a.y+sqrt(max(0,L*L-dx*dx-dz*dz)))
  }
  // Sentado: el asiento queda a 44 cm del piso y a plomo con el origen.
  if(sienta){lugar.y=.54;lugar.z=0}else lugar.y=y
  for(let i=0;i<5;i++)mundo(i)
  if(sienta)for(const k of [1,-1])pierna(k,k*(abs(pos[11].x)+.025),suela,pos[12].length()*1.02+(k>0?.03:-.02),k*.12,0)
  else for(const p of pies)pierna(p.k,p.x,suela,p.z+pos[12].z+pos[13].z,p.giro,0)
  const pecho=P[2]
  if(que<3)brazosSueltos(f,peso)
  else if(que===3||que===8){suelto(1,-.05+.015*ola,-.62,.42);celular(f)}
  else if(que===4||que===7){
   // Brazos cruzados: cada mano envuelve el brazo contrario.
   const y=pecho.y+.02+.004*ola,z=pecho.z
   alcanzar(1,[-.055,y,z+.165],[.7,-1,.1],[-.95,.3,.02],[0,-.12,-1])
   alcanzar(-1,[.045,y+.035,z+.215],[-.7,-1,.1],[.93,.28,-.2],[.05,-.1,-1])
  }else if(que===5){
   // Manos en los bolsillos: la mano se pierde en la tela.
   for(const k of [1,-1])alcanzar(k,[P[0].x+k*(abs(pos[11].x)+.082),P[0].y+.055,P[0].z+.062],[k*.8,.1,-1],[-k*.2,-1,.12],[-k,-.1,-.2])
  }else if(que===6){
   suelto(1,-.08+.02*ola,-.62,.4)
   // La mano derecha agarra la correa del morral a la altura del pecho.
   alcanzar(-1,[-.15,pecho.y+.055,pecho.z+.175],[-.75,-1,-.1],[.3,.93,-.12],[.25,.05,-1])
  }else if(que===9)for(const k of [1,-1])alcanzar(k,[k*.115,.665,.2],[k*.55,-.6,-1],[-k*.12,-.3,1],[0,-1,-.25])
  else if(que===10){alcanzar(1,[.115,.665,.2],[.55,-.6,-1],[-.12,-.3,1],[0,-1,-.25]);celular(f,0,.05)}
  else if(que===POSE.manosArriba||que===POSE.sentadoManos){
   // Palmas al frente, a la altura de las orejas.
   for(const k of [1,-1])alcanzar(k,[P[4].x+k*.25,P[4].y+.09+.006*sin(4*PI*f+k),P[4].z+.09],[k,-.7,-.15],[-k*.12,1,.05],[0,-.05,1])
  }else if(que===POSE.guitarra){
   // La derecha rasga a la altura del ombligo y la izquierda pisa el mástil. El instrumento lo pone artistasTM.js.
   alcanzar(-1,[-.10,P[0].y+.17+.035*sin(4*PI*f),P[0].z+.25],[-1,-.25,-.25],[.86,-.42,.12],[.05,-.12,-1])
   alcanzar(1,[.40,P[0].y+.36,P[0].z+.27],[.7,-1,-.05],[-.35,.62,.55],[-.45,.45,-.75])
  }else if(que===POSE.ofrece){
   // Muestra el producto con la derecha y sostiene la caja contra el cuerpo con la izquierda.
   alcanzar(-1,[-.17,pecho.y-.02+.03*ola,pecho.z+.40],[-.6,-1,-.2],[.05,.35,1],[.25,1,-.3])
   alcanzar(1,[.17,P[0].y+.13,P[0].z+.24],[.8,-.7,-.5],[-.95,.05,.3],[0,1,.1])
  }else{
   // De pie en el bus, agarrado del tubo del techo.
   const k=que===11?-1:1
   suelto(-k,-.06+.02*ola,-.62,.38)
   alcanzar(k,[k*.17,P[4].y+.27,P[4].z+.13],[k*.9,-.2,.45],[-k*.1,.72,.68],[0,-.7,.72])
  }
  escribir(destino,desde)
 }
 // Al timón. Origen en el piso, a plomo con la cadera, y +z hacia el parabrisas:
 // el bus mira a -z, así que x y z van con el signo contrario a los de la cabina.
 const aro={y:timonBus.y-conductorBus.y,z:conductorBus.z-timonBus.z},F=V(),R=V(),M=V()
 const eje=V().set(0,cos(timonBus.cabeceo),sin(timonBus.cabeceo)) // «arriba» del aro
 const agarre=(k,giro,donde,tangente)=>{
  // Pasado cierto punto el aro resbala en la mano en vez de estirar el brazo.
  const g=max(-.42,min(.58,.22-k*giro)),f=k>0?g:PI-g
  donde.set(cos(f)*timonBus.r,aro.y,aro.z).addScaledVector(eje,sin(f)*timonBus.r)
  tangente.set(-sin(f),0,0).addScaledVector(eje,cos(f)).multiplyScalar(k)
 }
 function conducir(giro,destino,desde){
  tronco('Idle',0)
  lugar.set(0,ALTO_SILLON+.10,0)
  // Cada quien se inclina lo necesario para llegar con los codos doblados.
  const largo=pos[6].length()+pos[7].length(),falta=aro.z-.03-(pos[5].z+pos[2].z)-.80*largo
  const inclina=max(-.03,min(.23,falta/(pos[2].y+pos[5].y)))
  girar(1,inclina*.6,.03*giro);girar(2,inclina*.5+.02,.04*giro);girar(3,-inclina*.5);girar(4,-inclina*.5,.10*giro)
  for(let i=0;i<5;i++)mundo(i)
  // El pie derecho en el acelerador y el izquierdo recogido.
  for(const k of [1,-1])pierna(k,k*(abs(pos[11].x)+.055),suela,k>0?.30:.35,k*.16,0)
  for(const k of [1,-1]){
   agarre(k,giro*TIMON,R,M)
   // Dedos en la línea del antebrazo, girados para que el aro cruce la palma.
   mundo(k>0?5:8);const hombro=P[k>0?5:8]
   F.set(R.x*1.02,R.y+.05,R.z).sub(hombro);F.y-=.13;F.normalize()
   F.addScaledVector(M,-.72*F.dot(M)).normalize()
   // Pulgar hacia arriba por el aro; la palma sale del producto de los dos.
   M.addScaledVector(F,-M.dot(F)).normalize()
   const palma=k>0?N1.crossVectors(F,M):N1.crossVectors(M,F),c=.62*manos
   R.addScaledVector(F,-c).addScaledVector(palma,-(timonBus.tubo+.026))
   alcanzar(k,[R.x,R.y,R.z],[k*.75,-1,-.25],[F.x,F.y,F.z],[palma.x,palma.y,palma.z])
  }
  escribir(destino,desde,1)
 }
 const N1=V()
 const andar=(fila,destino,desde)=>{
  const que=floor(fila/MARCHA),f=fila%MARCHA/MARCHA,ang=2*PI*f
  tronco('Walk',f)
  const peso=sin(2*PI*((f+.765)%1-.05))
  lugar.x+=.02*peso
  girar(0,0,0,.055*peso);girar(1,.03,0,-.045*peso)
  if(que){girar(3,.16);girar(4,.24)}
  W[0].copy(q[0])
  let y=lugar.y
  const pies=[1,-1].map((k,i)=>{
   const p=(f+.765+i*.5)%1,vuelo=paso((p-.6)/.4),avance=paso((p-.61)/.36)
   const r=.98*paso((p-.35)/.29)*(1-paso((p-.68)/.2))-.4*(p>.84?paso((p-.84)/.16):1-paso(p/.1))
   const eje=r>0?.185:-.074,x=k*abs(pos[11].x)*.72
   const z=(.24-p+avance)*zancada+eje*(1-cos(r))+suela*sin(r)
   const sube=.028*paso(vuelo/.18)*(1-paso((vuelo-.4)/.25))+.018*paso((p-.8)/.08)*(1-paso((p-.89)/.11))
   const alto=eje*sin(r)+suela*cos(r)+sube
   a.copy(pos[k>0?11:14]).applyQuaternion(W[0])
   const previo=p>.5&&p<.75,A=pos[12].length(),B=pos[13].length()
   const flexion=.087+.227*paso(p/.13)*(1-paso((p-.13)/.27))
   const L2=A*A+B*B+2*A*B*cos(flexion),dz=z-a.z-lugar.z,dx=x-a.x-lugar.x
   if(!previo)y=min(y,alto-a.y+sqrt(max(0,L2-dz*dz-dx*dx)))
   return {k,x,z,alto,r}
  })
  lugar.y=y
  for(let i=0;i<5;i++)mundo(i)
  for(const p of pies)pierna(p.k,p.x,p.alto,p.z,p.k*.06,p.r)
  for(const k of [1,-1]){
   const v=sin(ang-.11)*k
   if(k<0&&que)celular(f,.004*peso,.01)
   else suelto(k,v*(que?.2:.3)-.09,-.63+.028*sin(ang+.8)*k,.36-.2*k*sin(ang-.48),.058*k*cos(ang-.38))
  }
  escribir(destino,desde)
 }
 const poner=(o,s)=>{for(let r=0;r<3;r++)for(let c=0;c<4;c++)destino_[o+r*4+c]=s[c*4+r]}
 let destino_
 function escribir(destino,desde,cierra=0){
  destino_=destino
  for(let i=0;i<17;i++)poner(desde+i*12,m.compose(P[i],W[i],uno).multiply(inversas[i]).elements)
  for(const [j,k] of [[0,1],[1,-1]]){
   m.compose(P[k>0?7:10],W[k>0?7:10],uno).multiply(inversas[k>0?7:10])
   for(let n=0;n<2;n++){
    // Doblar es girar sobre el nudillo, alrededor del eje del pulgar.
    if(cierra){const h=nudos[j][n];m.multiply(mr.makeTranslation(h)).multiply(mr.makeRotationZ(-k*CIERRE[n])).multiply(mr.makeTranslation(-h.x,-h.y,-h.z))}
    poner(desde+(DEDOS+j*2+n)*12,m.elements)
   }
  }
 }
 return {zancada,suela,W,P,hornear(fila,destino,desde){fila<ANDA*QUIETA?quieto(fila,destino,desde):andar(fila-ANDA*QUIETA,destino,desde)}}
}

// Pasa a las falanges el peso de mano de los dedos. El pulgar se queda con la
// mano: abraza el aro por el otro lado.
function repartoDedos(T,esq){
 const {largo}=nudillos(T,esq),o=[enReposo(T,esq,7),enReposo(T,esq,10)],l=[]
 return (P,v,si,sw)=>{
  const b=v*4,c=si[b]===7||si[b]===10?0:-1
  if(c<0||sw[b]<.9)return
  const k=si[b]===7?1:-1,j=k>0?0:1,x=P.getX(v)-o[j].x,y=P.getY(v)-o[j].y,z=P.getZ(v)-o[j].z,d=(k*.6428*x-.766*y)/largo
  if(z>.029&&d<.72||d<.44)return
  const a=paso((d-.44)/.12),e=paso((d-.65)/.10),w=sw[b]
  l.length=0;l.push([si[b],w*(1-a)],[DEDOS+j*2,w*a*(1-e)],[DEDOS+j*2+1,w*a*e])
  // Los pesos restantes, si los hay, son mínimos: caben en la cuarta plaza.
  l.sort((p,q)=>q[1]-p[1])
  const resto=1-w
  for(let i=0;i<3;i++){si[b+i]=l[i][0];sw[b+i]=l[i][1]+(i?0:resto)}
  sw[b+3]=0
 }
}

// Celular (12 triángulos) en la palma derecha y morral (unos 100) a la espalda.
// Van en todas las figuras y se pliegan a un punto en quien no los lleva.
function accesorios(T,esq,P){
 const v=[],nn=[],id=[],hueso=[],tipo=[]
 const poner=(geo,h,t)=>{
  const o=v.length/3,p=geo.attributes.position,n=geo.attributes.normal
  for(let i=0;i<p.count;i++){v.push(p.getX(i),p.getY(i),p.getZ(i));nn.push(n.getX(i),n.getY(i),n.getZ(i));hueso.push(h);tipo.push(t)}
  for(let i=0;i<geo.index.count;i++)id.push(o+geo.index.getX(i))
 }
 const mundo=i=>{const r=new T.Vector3();for(;i>=0;i=PADRE[i])r.add(esq.pos[i]);return r}
 // Mano derecha en reposo: dedos hacia d0, palma hacia adentro.
 const mano=mundo(10),d0=new T.Vector3(-.6428,-.766,0),palma=new T.Vector3(.766,-.6428,0),pulgar=new T.Vector3(0,0,1)
 const tel=new T.BoxGeometry(.073,.15,.009)
 tel.applyMatrix4(new T.Matrix4().makeBasis(pulgar,d0,palma).setPosition(mano.addScaledVector(d0,.098).addScaledVector(palma,.034)))
 poner(tel,10,1)
 const pecho=mundo(2),espalda=(()=>{let r=9;for(let i=0;i<P.count;i++)if(abs(P.getX(i))<.12&&abs(P.getY(i)-pecho.y-.05)<.12)r=min(r,P.getZ(i));return r})()
 const bolso=new T.BoxGeometry(1,1,1,3,3,2),p=bolso.attributes.position,n=bolso.attributes.normal
 for(let i=0;i<p.count;i++){
  // Caja redondeada: superelipsoide de .29 × .41 × .15 m, más llena abajo.
  const x=p.getX(i)*2,y=p.getY(i)*2,z=p.getZ(i)*2,l=(x**4+y**4+z**4)**.25||1
  const X=x/l*.145*(1-.09*y),Y=y/l*.205,Z=z/l*.078*(1-.22*y)
  p.setXYZ(i,X,Y+pecho.y+.035,Z+espalda-.062)
  t3.set(x**3/.145,y**3/.205,z**3/.078).normalize();n.setXYZ(i,t3.x,t3.y,t3.z)
 }
 poner(bolso,2,2)
 // Dos correas: suben por la espalda, pasan el hombro y bajan por el frente
 // real de cada torso. Cada punto toma la superficie de los vértices cercanos.
 const hombro=mundo(5)
 for(const k of [1,-1]){
  const o=v.length/3,xs=k*abs(esq.pos[5].x)*.5
  const techo=z=>{let r=-9;for(let i=0;i<P.count;i++)if(abs(P.getX(i)-xs)<.045&&abs(P.getZ(i)-z)<.03&&P.getY(i)<hombro.y+.1)r=max(r,P.getY(i));return r>0?min(r,hombro.y+.075):hombro.y+.04}
  const frente=(x,y)=>{let r=-9;for(let i=0;i<P.count;i++)if(abs(P.getX(i)-x)<.032&&abs(P.getY(i)-y)<.04)r=max(r,P.getZ(i));return r>-1?r:null}
  const linea=[-.055,0,.045].map(z=>[xs,techo(z)+.003,z,0,1,z*6])
  linea.unshift([xs,linea[0][1]-.05,espalda-.012,0,.3,-1])
  for(let i=0;i<6;i++){const y=linea[2][1]-.035-i*.05,x=xs+k*.004*i;linea.push([x,y,(frente(x,y)??linea.at(-1)[2]-.004)+.009,k*.15,.1,1])}
  // Vuelve por debajo del brazo hasta la base del morral.
  {const [x,y,z]=linea.at(-1),lado=(()=>{let r=0;for(let i=0;i<P.count;i++)if(abs(P.getY(i)-y)<.04&&abs(P.getX(i))<.2)r=max(r,abs(P.getX(i)));return min(r,.19)})()
   linea.push([k*(abs(x)+.045),y-.03,z*.8,k*.6,0,.8],[k*(lado+.012),y-.05,z*.2,k,0,0],[k*lado*.8,y-.06,espalda-.02,k*.6,0,-.8])}
  linea.forEach(([x,y,z,a,b,c],i)=>{
   for(const s of [-1,1]){v.push(x+s*.021,y,z);t3.set(a,b,c).normalize();nn.push(t3.x,t3.y,t3.z);hueso.push(2);tipo.push(2)}
   if(i){const j=o+i*2-2;id.push(j,j+2,j+1,j+1,j+2,j+3)}
  })
 }
 return {v,nn,id,hueso,tipo}
}
let t3
const LISTA=['hombre20','mujer14','hombre17','mujer07','hombre05','mujer68']
// Con ropa de operador: solo conducen. No tienen lote lejano propio, van siempre
// en el lote cercano, así que no suman llamadas de dibujo.
const UNIFORMES=['oficina06','oficinaf01'],PLAZAS_CABINA=4
export const FILAS_GENTE=192
const ANCHO=8,ESTRENO=10,CON_CELULAR=Array.from({length:ANDA+2},(_,i)=>[POSE.celular,POSE.recostadoCelular,POSE.sentadoCelular,POSE.marchaCelular].includes(i)?1:0)
// Quien va sentado no lleva el morral puesto ni pisa con todo el peso.
const SENTADA=p=>p===POSE.sentado||p===POSE.sentadoCelular||p===POSE.sentadoManos||p===POSE.conduciendo

export function figurasTM(T,scene,{movil=false,cargar=modeloPersona,indice,preparar}={}){
 t3??=new T.Vector3()
 const claves=movil?LISTA.slice(0,4):LISTA,K=claves.length
 const todas=[...claves,...UNIFORMES.slice(0,movil?1:2)],N=todas.length
 // Las mallas cuelgan directo de la escena: al entrar, prepararProgramas.js
 // compila su material y sube su textura fuera del dibujo.
 const huesos=new T.DataTexture(new Float32Array(TEXELES*FILAS*N*4),TEXELES,FILAS*N,T.RGBAFormat,T.FloatType)
 const gente=new T.DataTexture(new Float32Array(ANCHO*FILAS_GENTE*4),ANCHO,FILAS_GENTE,T.RGBAFormat,T.FloatType)
 huesos.needsUpdate=gente.needsUpdate=true
 const D=gente.image.data,modelos=todas.map(()=>null),mallas=[],esfera=new T.Sphere(new T.Vector3(),1)
 const comunes={tmGente:{value:gente},tmHuesos:{value:huesos}}
 const vertice=`uniform highp sampler2D tmGente;uniform highp sampler2D tmHuesos;uniform int tmDesde;
#ifndef USE_SKINNING
attribute vec4 skinIndex;attribute vec4 skinWeight;
#endif
attribute vec4 rasgo;
// Sin flat: en Metal obliga a ANGLE a reescribir los índices de cada dibujo.
varying vec4 tmSup;varying vec4 tmInf;varying vec4 tmOtro;varying vec3 tmBolso;varying vec2 tmPrenda;varying float tmPieza;varying vec3 tmLocal;
mat3x4 hueso(int h,ivec2 f,float k){
 h*=3;
 return mat3x4(
  mix(texelFetch(tmHuesos,ivec2(h,f.x),0),texelFetch(tmHuesos,ivec2(h,f.y),0),k),
  mix(texelFetch(tmHuesos,ivec2(h+1,f.x),0),texelFetch(tmHuesos,ivec2(h+1,f.y),0),k),
  mix(texelFetch(tmHuesos,ivec2(h+2,f.x),0),texelFetch(tmHuesos,ivec2(h+2,f.y),0),k));
}
`
 const cuerpo=`
#ifdef USE_BATCHING
 int fila=tmDesde+int(getIndirectIndex(gl_DrawID));
#else
 int fila=tmDesde+gl_InstanceID;
#endif
 mat3x4 lugar=mat3x4(texelFetch(tmGente,ivec2(0,fila),0),texelFetch(tmGente,ivec2(1,fila),0),texelFetch(tmGente,ivec2(2,fila),0));
 vec4 anim=texelFetch(tmGente,ivec2(3,fila),0);
 tmSup=texelFetch(tmGente,ivec2(4,fila),0);tmInf=texelFetch(tmGente,ivec2(5,fila),0);tmOtro=texelFetch(tmGente,ivec2(6,fila),0);
 vec4 septimo=texelFetch(tmGente,ivec2(7,fila),0);tmBolso=septimo.rgb;
 tmPieza=floor(rasgo.w*3.+.5);tmPrenda=rasgo.yz;tmLocal=position;
 ivec2 cuadros=ivec2(anim.xy+.5);
 mat3x4 piel=hueso(int(skinIndex.x),cuadros,anim.z)*skinWeight.x;
 if(skinWeight.y>0.)piel+=hueso(int(skinIndex.y),cuadros,anim.z)*skinWeight.y;
 if(skinWeight.z>0.)piel+=hueso(int(skinIndex.z),cuadros,anim.z)*skinWeight.z;
 if(skinWeight.w>0.)piel+=hueso(int(skinIndex.w),cuadros,anim.z)*skinWeight.w;
 // La cabeza gira sobre el eje del cuello antes de aplicar la pose.
 float giro=anim.w*rasgo.x,cg=cos(giro),sg=sin(giro);
 vec3 tmPos=position;tmPos.z-=septimo.w;
 tmPos=vec3(cg*tmPos.x+sg*tmPos.z,tmPos.y,cg*tmPos.z-sg*tmPos.x);tmPos.z+=septimo.w;
 vec3 tmNor=vec3(cg*normal.x+sg*normal.z,normal.y,cg*normal.z-sg*normal.x);
 if(tmPieza>.5&&mod(floor(tmOtro.y/tmPieza),2.)<.5)tmPos=vec3(0.,.8,0.);
 tmPos=vec4(vec4(tmPos,1.)*piel,1.)*lugar;
 tmNor=vec4(vec4(tmNor,0.)*piel,0.)*lugar;
`
 const colorear=`
 if(tmOtro.x<.996&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=tmOtro.x)discard;
 {
  vec4 c;
#ifdef TM_VARIOS
  vec2 gx=dFdx(vMapUv),gy=dFdy(vMapUv);int cual=int(tmOtro.w+.5);
  if(cual==0)c=textureGrad(map,vMapUv,gx,gy);
  TM_MAPAS
#else
  c=texture2D(map,vMapUv);
#endif
  if(tmPieza>.5){
   c=vec4(tmPieza<1.5?vec3(.012,.013,.016):tmBolso,1.);
   if(tmPieza>1.5){
    float costura=smoothstep(.004,.0,abs(tmLocal.y-1.16))+smoothstep(.004,.0,abs(abs(tmLocal.x)-.088));
    c.rgb*=1.-.45*min(1.,costura)*step(tmLocal.z,-.05);
   }
  }else{
   // La trama y los pliegues salen de la textura; el tono, de la persona.
   float luz=dot(c.rgb,vec3(.2126,.7152,.0722));
   c.rgb=mix(c.rgb,tmSup.rgb*min(4.,luz*tmSup.w),tmPrenda.x*step(.001,tmSup.w));
   c.rgb=mix(c.rgb,tmInf.rgb*min(4.,luz*tmInf.w),tmPrenda.y*step(.001,tmInf.w));
   c.rgb*=tmOtro.z;
  }
  diffuseColor*=c;
 }
`
 // Mismo material de la persona de la calle: luces, niebla y sombras iguales.
 function material(base,mapa,desde,varios){
  const m=base.clone();m.map=mapa;m.alphaTest=.5;m.side=T.FrontSide
  const u={tmDesde:{value:desde},...comunes}
  m.userData={desde:u.tmDesde}
  if(varios)varios.forEach((t,i)=>{if(i)u['tmMapa'+i]={value:t}})
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,u)
   s.vertexShader=vertice+s.vertexShader.replace('#include <beginnormal_vertex>',cuerpo+'vec3 objectNormal=tmNor;')
    .replace('#include <begin_vertex>','vec3 transformed=tmPos;')
   const cabeza='varying vec4 tmSup;varying vec4 tmInf;varying vec4 tmOtro;varying vec3 tmBolso;varying vec2 tmPrenda;varying float tmPieza;varying vec3 tmLocal;\n'
   s.fragmentShader=(varios?'#define TM_VARIOS\n'+varios.map((t,i)=>i?`uniform sampler2D tmMapa${i};\n`:'').join(''):'')+cabeza+
    s.fragmentShader.replace('#include <map_fragment>',varios?colorear.replace('TM_MAPAS',varios.map((t,i)=>i?`else if(cual==${i})c=textureGrad(tmMapa${i},vMapUv,gx,gy);`:'').join('\n')):colorear)
   // La pantalla del celular alumbra un poco.
   s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',
    '#include <emissivemap_fragment>\n if(tmPieza>.5&&tmPieza<1.5&&tmPrenda.x>.5)totalEmissiveRadiance+=vec3(.30,.36,.42);')
  }
  m.customProgramCacheKey=()=>'pasajeros-tm-1'+(varios?'v'+varios.length:'')
  return m
 }
 // Mancha de contacto bajo cada persona, todas en una sola llamada.
 const ras=new T.PlaneGeometry(1.1,1.1);ras.rotateX(-PI/2)
 const tinta=new T.MeshBasicMaterial({color:0x0b0a0e,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
 tinta.onBeforeCompile=s=>{
  s.uniforms.tmGente=comunes.tmGente
  s.vertexShader='uniform highp sampler2D tmGente;varying vec3 tmPie;varying vec2 tmFuerza;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   vec4 a=texelFetch(tmGente,ivec2(0,gl_InstanceID),0),b=texelFetch(tmGente,ivec2(1,gl_InstanceID),0),c=texelFetch(tmGente,ivec2(2,gl_InstanceID),0),o=texelFetch(tmGente,ivec2(6,gl_InstanceID),0);
   vec4 p=vec4(position.x,.011,position.z,1.);
   vec3 transformed=vec3(dot(p,a),dot(p,b),dot(p,c));tmPie=position;tmFuerza=vec2(o.x,step(3.5,o.y));`)
  s.fragmentShader='varying vec3 tmPie;varying vec2 tmFuerza;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   vec2 q=tmPie.xz;float cuerpo=.36*(1.-smoothstep(.05,.52,length(q*vec2(1.,1.12))));
   float pie=1.-smoothstep(.25,1.,length((vec2(abs(q.x)-.1,q.y-.045))*vec2(12.5,5.6)));
   diffuseColor.a=tmFuerza.x*max(cuerpo,mix(.62,.12,tmFuerza.y)*pie);`)
 }
 tinta.customProgramCacheKey=()=>'pasajeros-tm-huella'
 const huella=new T.InstancedMesh(ras,tinta,FILAS_GENTE)
 huella.name='Contacto de pasajeros';huella.renderOrder=1
 let ox=0,oy=0,oz=0,cuadro=0
 const CERCA=movil?2:4,MEDIA=movil?5:14,LOTE=CERCA+MEDIA+PLAZAS_CABINA
 let cerca=null,listos=0
 const alistar=(o)=>{
  o.boundingSphere=esfera;o.frustumCulled=true;o.matrixAutoUpdate=false;o.visible=false;o.receiveShadow=true;o.raycast=()=>{}
  o.userData.soloSubida=true;o.userData.cuadro=cuadro
  o.position.set(ox,oy,oz);o.updateMatrix();o.matrixWorldNeedsUpdate=true
  mallas.push(o);scene?.add(o)
 }
 alistar(huella);huella.receiveShadow=false;huella.count=0
 // En celular el primer pasajero estrenaba estos dos programas en plena marcha: se enlazan en la carga, con un mapa de muestra.
 const anticipar=scene?.userData?.anticiparPrograma
 if(anticipar){const mapa=new T.Texture();anticipar(huella);anticipar(new T.InstancedMesh(ras,material(new T.MeshStandardMaterial({name:'Persona'}),mapa,0),1))}
 // Un modelo a la vez; cada tramo devuelve el control entre tandas cortas.
 function* armar(i,modelo,media,lejos){
  const esq=huesosDe(modelo),coc=cocina(T,esq),g=esq.malla.geometry,at=g.attributes
  yield
  for(let f=i<K?0:POSE.conduciendo*QUIETA;f<(i<K?FILAS:ANDA*QUIETA);f++){coc.hornear(f,huesos.image.data,(i*FILAS+f)*TEXELES*4);if(f%6===5)yield}
  huesos.needsUpdate=true
  yield
  // rasgo: giro de cabeza, prenda superior, prenda inferior, accesorio.
  const n=at.position.count,datos=prendasTM[todas[i]]??[1,1,''],acc=accesorios(T,esq,at.position);yield
  const total=n+acc.hueso.length,ps=new Float32Array(total*3),ns=new Float32Array(total*3),uv=new Float32Array(total*2),si=new Uint8Array(total*4),sw=new Float32Array(total*4),ra=new Uint8Array(total*4)
  const lugarHueso=new Uint8Array(32),dedos=repartoDedos(T,esq)
  esq.orden.forEach((j,h)=>{lugarHueso[j]=h})
  ps.set(at.position.array.subarray(0,n*3));ns.set(at.normal.array.subarray(0,n*3));if(at.uv)uv.set(at.uv.array.subarray(0,n*2))
  const tramos=datos[2]?datos[2].split(' ').map(s=>parseInt(s,36)):[]
  let clase=0,sig=0
  for(let v=0;v<n;v++){
   while(sig<tramos.length&&floor(tramos[sig]/3)<=v)clase=tramos[sig++]%3
   let cab=0
   for(let c=0;c<4;c++){const h=lugarHueso[at.skinIndex.getComponent(v,c)],w=at.skinWeight.getComponent(v,c);si[v*4+c]=h;sw[v*4+c]=w;cab+=h===4?w:h===3?w*.45:0}
   ra[v*4]=min(255,cab*255);ra[v*4+1]=clase===1?255:0;ra[v*4+2]=clase===2?255:0
   dedos(at.position,v,si,sw)
   if(v%1500===1499)yield
  }
  for(let v=0;v<acc.hueso.length;v++){
   const o=n+v;ps.set(acc.v.slice(v*3,v*3+3),o*3);ns.set(acc.nn.slice(v*3,v*3+3),o*3);si[o*4]=acc.hueso[v];sw[o*4]=1;ra[o*4+3]=85*acc.tipo[v]
   if(acc.tipo[v]===1&&v>=16&&v<20)ra[o*4+1]=255
  }
  const extra=acc.id.map(v=>v+n)
  const completa=new T.BufferGeometry(),pone=(q,a,s,nom,norm)=>q.setAttribute(nom,new T.BufferAttribute(a,s,norm))
  pone(completa,ps,3,'position');pone(completa,ns,3,'normal');pone(completa,uv,2,'uv');pone(completa,si,4,'skinIndex');pone(completa,sw,4,'skinWeight');pone(completa,ra,4,'rasgo',true)
  const ind=new Uint16Array(g.index.count+extra.length);ind.set(g.index.array);ind.set(extra,g.index.count)
  completa.setIndex(new T.BufferAttribute(ind,1));completa.boundingSphere=new T.Sphere(new T.Vector3(0,.85,0),1.3)
  yield
  // Mallas reducidas compactas: solo los vértices que usa cada índice.
  function* reducir(base){
   const mapa=new Int32Array(total).fill(-1),usados=[],il=new Uint16Array(base.length+extra.length)
   for(let k=0;k<il.length;k++){const v=k<base.length?base[k]:extra[k-base.length];if(mapa[v]<0){mapa[v]=usados.length;usados.push(v)}il[k]=mapa[v]}
   yield
   const q=new T.BufferGeometry(),tomar=(a,s)=>{const r=new a.constructor(usados.length*s);for(let k=0;k<usados.length;k++)for(let c=0,v=usados[k]*s;c<s;c++)r[k*s+c]=a[v+c];return r}
   pone(q,tomar(ps,3),3,'position');pone(q,tomar(ns,3),3,'normal');pone(q,tomar(uv,2),2,'uv');yield
   pone(q,tomar(si,4),4,'skinIndex');pone(q,tomar(sw,4),4,'skinWeight');pone(q,tomar(ra,4),4,'rasgo',true)
   q.setIndex(new T.BufferAttribute(il,1));q.boundingSphere=completa.boundingSphere
   return q
  }
  const intermedia=yield* reducir(media??g.index.array);yield
  let malla=null,il=ind
  if(i<K){
   const corta=yield* reducir(lejos??g.index.array);il=corta.index.array
   malla=new T.InstancedMesh(corta,material(esq.malla.material,esq.malla.material.map,0),FILAS_GENTE)
   malla.name='Pasajeros '+claves[i];malla.count=0
   alistar(malla)
  }
  const cuello=esq.pos[0].z+esq.pos[1].z+esq.pos[2].z+esq.pos[3].z+esq.pos[4].z
  modelos[i]={malla,completa,intermedia,cuello,zancada:coc.zancada,luzSup:datos[0],luzInf:datos[1],mapa:esq.malla.material.map,base:esq.malla.material,
   trisLejos:il.length/3,trisCerca:ind.length/3,trisMedia:intermedia.index.count/3,mujer:todas[i].startsWith('mujer'),mayor:!!modelo.asset?.extras?.edad}
  listos++
  if(malla)preparar?.(malla)
 }
 function* juntar(){
  let nv=0,ni=0
  for(const m of modelos)for(const g of [m.completa,m.intermedia]){nv+=g.attributes.position.count;ni+=g.index.count}
  const b=new T.BatchedMesh(LOTE,nv,ni,material(modelos[0].base,modelos[0].mapa,0,modelos.map(m=>m.mapa)))
  b.perObjectFrustumCulled=false;b.sortObjects=false
  for(const m of modelos){m.enLote=b.addGeometry(m.completa);yield;m.mediaEnLote=b.addGeometry(m.intermedia);m.completa=m.intermedia=null;yield}
  for(let i=0;i<LOTE;i++){b.addInstance(modelos[0].enLote);b.setVisibleAt(i,false)}
  b.name='Pasajeros cercanos';alistar(b);cerca=b
  preparar?.(b)
 }
 let cola=null,pidiendo=0,siguiente=0,falla=0
 async function pedir(i){
  pidiendo=1
  try{
   for(let j=i;j<N;j++)bajar(j)
   const [m,a,b]=await bajar(i)
   cola=armar(i,m,a&&new Uint16Array(a),b&&new Uint16Array(b));siguiente=i+1
  }catch(e){bajadas[i]=null;console.warn('Pasajeros',todas[i],e);falla=performance.now()+8000}
  pidiendo=0
 }
 // Se bajan todos a la vez y se arman de a uno.
 const bajadas=[]
 function bajar(i){
  const traer=n=>indice?indice(todas[i],n):fetch(new URL('./calle/'+todas[i]+'.'+n+'.bin',import.meta.url),{priority:'low'}).then(r=>r.ok?r.arrayBuffer():null)
  if(!bajadas[i]){bajadas[i]=Promise.all([cargar(todas[i]),traer('medio'),i<K?traer('grupo'):null]);bajadas[i].catch(()=>{})}
  return bajadas[i]
 }
 // Avanza la construcción sin pasar de `ms` en este cuadro.
 function construir(ms=1.5){
  if(cerca)return true
  if(!cola){
   if(pidiendo||performance.now()<falla)return false
   if(siguiente<N){void pedir(siguiente);return false}
   cola=juntar()
  }
  const hasta=performance.now()+ms
  do{if(cola.next().done){cola=null;break}}while(performance.now()<hasta)
  return !!cerca
 }
 const cuentas=new Int32Array(K),turno=new Int32Array(K),enCerca=new Int32Array(LOTE).fill(-1)
 const fila=(o,q,m,i)=>{
  const s=q.escala,c=cos(q.a)*s,n=sin(q.a)*s
  if(q.marco){
   // Ocupante de un bus: matriz del cuerpo × lugar local.
   const M=q.marco,X=c*q.ancho,Z=-n*q.ancho
   for(let k=0;k<3;k++){D[o+k*4]=M[k]*X+M[8+k]*Z;D[o+k*4+1]=M[4+k]*s;D[o+k*4+2]=M[k]*n+M[8+k]*c}
   D[o+3]=q.x-ox;D[o+7]=q.y-oy;D[o+11]=q.z-oz
  }else{
  // Columnas: derecha, arriba, adelante. La pendiente inclina solo la planta.
  D[o]=c*q.ancho;D[o+1]=0;D[o+2]=n;D[o+3]=q.x-ox
  D[o+4]=q.lado*s;D[o+5]=s;D[o+6]=q.pend*s;D[o+7]=q.y-oy
  D[o+8]=-n*q.ancho;D[o+9]=0;D[o+10]=c;D[o+11]=q.z-oz
  }
  let A,B,k
  const f=i*FILAS
  if(q.pose>=ANDA){const t=q.fase*MARCHA,j=floor(t);A=INICIO[q.pose]+j%MARCHA;B=INICIO[q.pose]+(j+1)%MARCHA;k=t-j}
  else{const t=q.fase*QUIETA,j=floor(t);A=INICIO[q.pose]+j%QUIETA;B=INICIO[q.pose]+(j+1)%QUIETA;k=t-j}
  if(q.cambio<1){
   const n=q.antes>=ANDA?MARCHA:QUIETA
   if(k>.5)A=B
   B=A;A=INICIO[q.antes]+floor(q.faseAntes*n)%n;k=paso(q.cambio)
  }
  D[o+12]=f+A;D[o+13]=f+B;D[o+14]=k;D[o+15]=q.cabeza
  D[o+16]=q.sup[0];D[o+17]=q.sup[1];D[o+18]=q.sup[2];D[o+19]=q.sup[3]?1/m.luzSup:0
  D[o+20]=q.inf[0];D[o+21]=q.inf[1];D[o+22]=q.inf[2];D[o+23]=q.inf[3]?1/m.luzInf:0
  D[o+24]=q.alfa*q.borde;D[o+25]=(CON_CELULAR[q.pose])+(q.morral&&!SENTADA(q.pose)?2:0)+(q.pose>=ANDA||SENTADA(q.pose)?4:0);D[o+26]=q.brillo;D[o+27]=i
  D[o+28]=q.bolso[0];D[o+29]=q.bolso[1];D[o+30]=q.bolso[2];D[o+31]=m.cuello
 }
 // Cuadros que se le dan al programa para compilarse antes del primer dibujo.
 const lista_=o=>cuadro-o.userData.cuadro>ESTRENO
 let tris=0,llamadas=0,total=0
 // lista: las primeras `nc` van con malla completa y las `nm` siguientes con
 // la intermedia, cuando el lote cercano ya existe.
 function dibujar(lista,n,nc,nm,x,y,z,radio){
  if(abs(x-ox)>48||abs(z-oz)>48||abs(y-oy)>24){ox=Math.round(x/16)*16;oz=Math.round(z/16)*16;oy=Math.round(y/8)*8;for(const m of mallas){m.position.set(ox,oy,oz);m.updateMatrix();m.matrixWorldNeedsUpdate=true}}
  cuadro++
  esfera.center.set(x-ox,y-oy+1,z-oz);esfera.radius=radio+2
  if(!cerca||!lista_(cerca))nc=nm=0
  n=min(n,FILAS_GENTE);nc=min(nc,CERCA,n);let nl=min(n,nc+min(nm,MEDIA))
  // Los de uniforme que quedaron más allá ocupan las plazas de cabina del lote.
  if(cerca&&lista_(cerca))for(let i=nl,tope=nl+PLAZAS_CABINA;i<n&&nl<tope;i++){const q=lista[i];if(q.m>=K){lista[i]=lista[nl];lista[nl++]=q}}
  cuentas.fill(0);tris=llamadas=total=0
  for(let i=nl;i<n;i++)if(modelos[lista[i].m]?.malla)cuentas[lista[i].m]++
  let r=nl
  for(let i=0;i<K;i++){
   const m=modelos[i];turno[i]=r
   if(!m?.malla)continue
   if(!lista_(m.malla)){cuentas[i]=0;m.malla.visible=false;continue}
   const c=min(cuentas[i],m.malla.instanceMatrix.count);cuentas[i]=c
   m.malla.count=c;m.malla.visible=c>0;m.malla.material.userData.desde.value=r;r+=c
   if(c){tris+=c*m.trisLejos;llamadas++}
  }
  for(let i=0;i<nl;i++){
   const q=lista[i],m=modelos[q.m]
   const g=i<nc?m.enLote:m.mediaEnLote
   if(enCerca[i]!==g){
    // setGeometryIdAt no rehace por sí solo la lista de dibujos de Three r178:
    // sin apagar y prender, queda la malla de quien ocupaba antes la plaza.
    enCerca[i]=g;cerca.setVisibleAt(i,false);cerca.setGeometryIdAt(i,g);cerca.setVisibleAt(i,true)
   }
   fila(i*ANCHO*4,q,m,q.m);tris+=i<nc?m.trisCerca:m.trisMedia
  }
  if(cerca){
   for(let i=nl;i<LOTE;i++)if(enCerca[i]>=0){enCerca[i]=-1;cerca.setVisibleAt(i,false)}
   cerca.visible=nl>0;if(nl)llamadas++
  }
  for(let i=nl;i<n;i++){
   const q=lista[i],m=modelos[q.m]
   if(!m?.malla||!cuentas[q.m])continue
   cuentas[q.m]--;fila(turno[q.m]++*ANCHO*4,q,m,q.m)
  }
  huella.count=r;huella.visible=r>0;total=r
  if(r){tris+=r*2;llamadas++;gente.needsUpdate=true}
  return nc
 }
 function ocultar(){for(const m of mallas)m.visible=false;tris=llamadas=total=0}
 return {mallas,modelos,claves,construir,dibujar,ocultar,CERCA,MEDIA,D,
  // ¿Ya se ve una persona de ese modelo? Hasta entonces va la silueta del bus.
  todas,listo:i=>{const m=modelos[i],o=m&&(m.malla??cerca);return !!o&&lista_(o)},
  get listos(){return listos},get completo(){return !!cerca},
  estado:()=>({modelos:listos,dibujadas:total,llamadas,triangulos:tris})}
}
