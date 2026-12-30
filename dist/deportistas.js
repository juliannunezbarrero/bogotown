// Gente haciendo deporte en el norte: trote por los andenes y los senderos
// (la vuelta al Parque de la 93, El Virrey) y ejercicios en el pasto de esos
// dos parques. Cada deportista es una persona realista con las animaciones del
// jugador (protagonista.js): trota con la carrera de carrera.js y, quieto, se
// le posan los huesos encima del Idle. Solo existen cerca del jugador.
import {T,scene,mobile} from './render.js'
import {protagonista} from './protagonista.js'
import {sueloDePie} from './personajes.js'
import {altura} from './relieve.js'
import {bloqueo,calleCercana,carrilParalelo} from './espacio.js'
import {invasionTM} from './carrilTM.js'
import {hueco94,islote94} from './hundido.js'

const {sin,cos,atan2,hypot,min,max,abs,floor,round,acos,exp,sqrt,PI}=Math
const paso=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const mezcla=(a,b,t)=>a+(b-a)*t
const envolver=a=>atan2(sin(a),cos(a))
function hash(a,b,c=0){
 let h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)+Math.imul(c|0,2246822519)
 h=Math.imul(h^h>>>13,1274126177)
 return (h^h>>>16)>>>0
}

const TOPE_TROTE=mobile?5:7,TOPE_PARQUE=mobile?4:6
const RADIO=mobile?52:72,RADIO_PARQUE=mobile?40:56
// Gente joven de ropa de calle (sin uniformes ni traje). En móvil solo las
// que personaDe ya carga allí (dos por clase), para no subir más texturas.
// Ropa horneada en la textura: no se puede vestir de deporte, se escogen
// las de buzo o chaqueta liviana y tenis.
const PERSONAS=mobile?['hombre17','mujer07','mujer14']:
 ['hombre17','mujer04','hombre04','mujer08','hombre12','mujer14','hombre07','mujer07']
// Parque de la 93 (con sus andenes), El Virrey, el Simón Bolívar y la Virgilio Barco, plano local en metros.
// Timiza y Villa del Río, en Kennedy.
const PARQUES=[[358,548,-234,-138],[-522,1160,425,547],[-6860,-6280,11560,12240],[-7010,-6640,12500,12790],[-3440,-2690,3420,4420],[-2640,-2300,3700,4110]]
const enParque=(x,z)=>PARQUES.some(([a,b,c,d])=>x>a&&x<b&&z>c&&z<d)

// ---------- Rutas de trote ----------
// Bordillos (d[4]) con el andén a la izquierda del sentido, como en vida.js, y
// senderos de los parques (zonas tipo 6). Las celdas los cortan: se unen por
// sus extremos y se remuestrean cada metro. Cinco carriles de 0,4 m por ruta;
// cada muestra guarda qué carriles están libres, calculado al necesitarlo.
const ACERA=[1,1.35,1.7,2.05,2.4],SENDA=[-.6,-.3,0,.3,.6],CENTRO=[-1.1,-.55,0,.55,1.1]
// En el núcleo de Chicó las celdas no traen bordillos (vida.js usa rutas a
// mano): los dos andenes de la Carrera 15, por la línea de sus peatones.
const NUCLEO=[[[86.6,-217],[86.9,-100],[86.9,-12]],[[104.3,-219],[104.1,-150],[104.6,-70],[105.5,-18]]]
const clave=(p)=>round(p[0]*4)+','+round(p[1]*4)
function encadenar(lineas,orientadas){
 const inicio=new Map(),fin=new Map(),usadas=new Uint8Array(lineas.length),cadenas=[]
 const poner=(m,k,i)=>{if(!m.has(k))m.set(k,[]);m.get(k).push(i)}
 lineas.forEach((l,i)=>{poner(inicio,clave(l[0]),i);poner(fin,clave(l[l.length-1]),i)})
 const buscar=(m,p)=>{for(const i of m.get(clave(p))??[])if(!usadas[i])return i;return -1}
 for(let i=0;i<lineas.length;i++){
  if(usadas[i])continue
  usadas[i]=1
  const c=lineas[i].slice()
  for(;;){
   let j=buscar(inicio,c[c.length-1]),l
   if(j>=0)l=lineas[j]
   else if(!orientadas&&(j=buscar(fin,c[c.length-1]))>=0)l=lineas[j].slice().reverse()
   else break
   usadas[j]=1;for(let k=1;k<l.length;k++)c.push(l[k])
  }
  for(;;){
   let j=buscar(fin,c[0]),l
   if(j>=0)l=lineas[j]
   else if(!orientadas&&(j=buscar(inicio,c[0]))>=0)l=lineas[j].slice().reverse()
   else break
   usadas[j]=1;c.unshift(...l.slice(0,-1))
  }
  cadenas.push(c)
 }
 return cadenas
}
function trazar(c,carriles){
 let L=0
 for(let i=1;i<c.length;i++)L+=hypot(c[i][0]-c[i-1][0],c[i][1]-c[i-1][1])
 if(L<24)return null
 const cerrada=hypot(c[0][0]-c[c.length-1][0],c[0][1]-c[c.length-1][1])<.3
 const n=floor(L),px=new Float32Array(n+1),pz=new Float32Array(n+1),tx=new Float32Array(n+1),tz=new Float32Array(n+1)
 let j=1,base=0,largo=hypot(c[1][0]-c[0][0],c[1][1]-c[0][1])
 for(let i=0;i<=n;i++){
  while(i>base+largo&&j<c.length-1){base+=largo;j++;largo=hypot(c[j][0]-c[j-1][0],c[j][1]-c[j-1][1])}
  const t=largo>0?min(1,(i-base)/largo):0
  px[i]=mezcla(c[j-1][0],c[j][0],t);pz[i]=mezcla(c[j-1][1],c[j][1],t)
 }
 // Tangente suavizada en ±2 m: en las esquinas el carril gira sin quiebre.
 for(let i=0;i<=n;i++){
  const a=cerrada?(i-2+n)%n:max(0,i-2),b=cerrada?(i+2)%n:min(n,i+2)
  const dx=px[b]-px[a],dz=pz[b]-pz[a],d=hypot(dx,dz)||1
  tx[i]=dx/d;tz[i]=dz/d
 }
 let parque=0
 for(let i=0;i<=n;i+=8)if(enParque(px[i],pz[i]))parque++
 return {n,cerrada,px,pz,tx,tz,carriles,parque:parque*8>n*.6,libre:new Int8Array(n+1).fill(-1),suelo:carriles===SENDA?.17:0}
}
const indice=(r,i)=>r.cerrada?((round(i)%r.n)+r.n)%r.n:max(0,min(r.n,round(i)))
// Carriles libres en la muestra i: sin obstáculo fijo, fuera de la calzada,
// de huecos de obra, de TransMilenio y de la ciclorruta.
function libres(r,i){
 i=indice(r,i)
 let m=r.libre[i]
 if(m>=0)return m
 m=0
 const x=r.px[i],z=r.pz[i],u=r.tx[i],v=r.tz[i]
 for(let k=0;k<5;k++){
  const o=r.carriles[k],X=x-v*o,Z=z+u*o
  if(!bloqueo(X,Z,.3,null,false)&&calleCercana(X,Z)[0]>.25&&!hueco94(X,Z)&&!islote94(X,Z)&&!invasionTM(X,Z,.38)&&!carrilParalelo(X,Z,u,v))m|=1<<k
 }
 return r.libre[i]=m
}
// Punto (x,z) y tangente de la ruta a s metros con desplazamiento lateral o.
function punto(r,s,o,salida){
 let i,t
 if(r.cerrada){s=((s%r.n)+r.n)%r.n;i=floor(s);t=s-i}
 else{s=max(0,min(r.n,s));i=min(r.n-1,floor(s));t=s-i}
 const j=r.cerrada?(i+1)%r.n:i+1
 const u=mezcla(r.tx[i],r.tx[j],t),v=mezcla(r.tz[i],r.tz[j],t),d=hypot(u,v)||1
 salida.u=u/d;salida.v=v/d
 salida.x=mezcla(r.px[i],r.px[j],t)-salida.v*o
 salida.z=mezcla(r.pz[i],r.pz[j],t)+salida.u*o
 return salida
}

// ---------- Huesos y poses ----------
const q1=new T.Quaternion(),q2=new T.Quaternion(),e1=new T.Euler(),v1=new T.Vector3()
export function huesos(av){
 if(av.huesos)return av.huesos
 const H=n=>av.raiz.getObjectByName(n)
 if(!H('Hips')||!av.medidas?.cadera)return null
 const lados=['L','R'].map((s,i)=>{
  const tibia=H('LowerLeg_'+s),pie=H('Foot_'+s),mano=H('Hand_'+s),a=tibia.position,b=pie.position,d=mano.position
  return {k:i?-1:1,i,muslo:H('UpperLeg_'+s),tibia,pie,h:H('UpperArm_'+s),c:H('LowerArm_'+s),mano,
   A:hypot(a.y,a.z),B:hypot(b.y,b.z),alfa:atan2(a.z,-a.y),beta:atan2(b.z,-b.y),eje:new T.Vector3(-d.y,d.x,0).normalize()}
 })
 return av.huesos={cadera:H('Hips'),espalda:H('Spine'),torso:H('Chest'),cabeza:H('Head'),lados,
  inv:new T.Quaternion(),pecho:new T.Quaternion()}
}
// Pierna por ángulos respecto a la vertical, en el marco de la raíz (adelante
// positivo): muslo tt, canilla ts (de la rodilla al tobillo), pie r (punta abajo
// positivo), abducción y giro del muslo. Mismas convenciones que protagonista.js.
function pierna(h,l,tt,ts,r,abd,giro){
 l.muslo.rotation.set(l.alfa-tt,l.k*giro,l.k*(.027+abd),'ZXY')
 l.muslo.quaternion.premultiply(h.inv)
 l.tibia.rotation.x=(l.beta-ts)-(l.alfa-tt)
 l.pie.rotation.set(r-(l.beta-ts),l.k*.069,-l.k*.027)
}
// Ángulos para llevar el tobillo a (dz adelante, dy abajo) desde la cadera,
// rodilla hacia adelante (ley de cosenos, como protagonista.js).
function alcanzar(l,dz,dy,salida){
 const L=min(l.A+l.B-.002,max(.05,hypot(dz,dy))),a=atan2(dz,dy)
 salida[0]=a+acos(max(-1,min(1,(l.A*l.A+L*L-l.B*l.B)/(2*l.A*L))))
 salida[1]=a-acos(max(-1,min(1,(l.B*l.B+L*L-l.A*l.A)/(2*l.B*L))))
 return salida
}
// Brazo en el marco de la raíz: adelante (elevación frontal desde colgado),
// lateral (abducción), codo (flexión) y giro del húmero.
function brazo(h,l,ad,lat,codo,giro){
 e1.set(-ad,l.k*giro,l.k*(lat-.883),'XZY')
 l.h.quaternion.setFromEuler(e1).premultiply(h.pecho)
 l.c.quaternion.setFromAxisAngle(l.eje,-codo)
 l.mano.rotation.set(0,0,0)
}
// Una pose: cy (altura de la articulación de la cadera sobre la de pie, m),
// cz (adelante), pelvis/espalda/torso/cabeza (flexión, rad), giro del tronco,
// pies (planta en {z,y,abd} o ángulos {tt,ts}) y brazos [adelante,lateral,codo,giro].
const ang=[0,0],angB=[0,0],v2=new T.Vector3(),pieMedio={z:0,y:0,abd:0}
const valor=(A,B,t,k)=>mezcla(A[k]??0,B[k]??0,t)
function piernaDe(l,pie,cy,cz,salida){
 if(pie.tt!==undefined){salida[0]=pie.tt;salida[1]=pie.ts;return salida}
 return alcanzar(l,(pie.z??0)-cz,(l.A+l.B-.01+cy-(pie.y??0))/cos(pie.abd??0),salida)
}
function aplicar(av,A,B,t){
 const h=huesos(av),m=av.medidas
 if(!h)return
 const {cadera,lados}=h,cy=valor(A,B,t,'cy'),cz=valor(A,B,t,'cz')
 v2.copy(lados[0].muslo.position).applyQuaternion(cadera.quaternion)
 cadera.rotateX(valor(A,B,t,'pelvis'))
 h.inv.copy(cadera.quaternion).invert()
 for(const l of lados){
  const a=A.pies[l.i],b=B.pies[l.i]
  if(a.tt===undefined&&b.tt===undefined){
   pieMedio.z=valor(a,b,t,'z');pieMedio.y=valor(a,b,t,'y');pieMedio.abd=valor(a,b,t,'abd')
   piernaDe(l,pieMedio,cy,cz,ang)
  }
  else{
   piernaDe(l,a,A.cy??0,A.cz??0,ang);piernaDe(l,b,B.cy??0,B.cz??0,angB)
   ang[0]=mezcla(ang[0],angB[0],t);ang[1]=mezcla(ang[1],angB[1],t)
  }
  pierna(h,l,ang[0],ang[1],valor(a,b,t,'r'),valor(a,b,t,'abd'),valor(a,b,t,'giro'))
 }
 // La articulación de la cadera queda donde la piden las piernas.
 v1.copy(lados[0].muslo.position).applyQuaternion(cadera.quaternion)
 cadera.position.y=m.tobillo+lados[0].A+lados[0].B-.01+cy-v1.y
 cadera.position.z+=v2.z+cz-v1.z
 const giro=valor(A,B,t,'giro')
 h.espalda.rotateX(valor(A,B,t,'espalda'));h.espalda.rotateY(.45*giro)
 h.torso.rotateX(valor(A,B,t,'torso'));h.torso.rotateY(.55*giro)
 h.cabeza.rotateX(valor(A,B,t,'cabeza'))
 h.pecho.copy(cadera.quaternion).multiply(h.espalda.quaternion).multiply(h.torso.quaternion).invert()
 for(const l of lados){
  const a=A.brazos[l.i],b=B.brazos[l.i]
  brazo(h,l,mezcla(a[0],b[0],t),mezcla(a[1],b[1],t),mezcla(a[2],b[2],t),mezcla(a[3]??0,b[3]??0,t))
 }
}

// Poses clave. Brazos colgando: [0,.27,.2]. Las de un solo lado se reflejan.
const COLGADO=[0,.27,.25],DE_PIE={cy:0,pies:[{z:0},{z:0}],brazos:[COLGADO,COLGADO]}
const espejo=P=>({...P,giro:-(P.giro??0),pies:[P.pies[1],P.pies[0]],brazos:[P.brazos[1],P.brazos[0]]})
export const POSES={
 de_pie:DE_PIE,
 // Cuádriceps: de pie en la pierna derecha, talón izquierdo a la nalga y la
 // mano izquierda en el tobillo; la otra mano en la cintura.
 cuadriceps:{cy:-.01,torso:.06,pies:[{tt:-.16,ts:-2.5,r:.9},{z:0}],brazos:[[-.42,.12,.35,.3],[.1,.62,1.9,-.6]]},
 // Isquiotibiales: piernas rectas, se dobla de la cadera y las manos bajan a las canillas.
 punta:{cy:-.015,cz:-.08,pelvis:.75,espalda:.42,torso:.32,cabeza:-.25,pies:[{z:.02},{z:.02}],brazos:[[.62,.12,.15],[.62,.12,.15]]},
 sentadilla:{cy:-.4,cz:-.1,pelvis:.42,espalda:.12,torso:.05,cabeza:-.4,pies:[{z:0,abd:.12},{z:0,abd:.12}],brazos:[[1.5,.25,.1],[1.5,.25,.1]]},
 // Yoga: árbol (planta izquierda contra el muslo derecho, manos arriba) y
 // guerrero I (zancada con la rodilla adelante, brazos arriba).
 arbol:{cy:-.01,pies:[{tt:.6,ts:-1.9,r:.6,abd:1.25,giro:1},{z:0}],brazos:[[.1,3.7,.25],[.1,3.7,.25]]},
 guerrero:{cy:-.3,cz:-.02,pelvis:-.05,espalda:-.08,torso:-.06,cabeza:.12,pies:[{z:.52},{z:-.66,y:.05,r:.95}],brazos:[[2.9,.4,.15],[2.9,.4,.15]]},
 // Saltos de tijera: piernas abiertas y brazos arriba.
 tijera:{cy:-.03,pies:[{z:0,abd:.2},{z:0,abd:.2}],brazos:[[.1,2.85,.15],[.1,2.85,.15]]},
 // Patada con el empeine y control de la pelota con la planta.
 atras:{cy:-.04,pelvis:-.08,espalda:.1,pies:[{tt:-.55,ts:-1.9,r:.6},{z:.05}],brazos:[[.4,.55,.5],[-.25,.5,.4]]},
 patada:{cy:-.05,espalda:.12,pies:[{tt:.95,ts:.72,r:.7},{z:-.05}],brazos:[[-.3,.5,.5],[.5,.6,.5]]},
 control:{cy:-.03,pies:[{tt:.32,ts:.22,r:-.35},{z:0}],brazos:[[.1,.4,.4],[.1,.4,.4]]}
}
for(const k of ['cuadriceps','arbol','guerrero','atras','patada','control'])POSES[k+'2']=espejo(POSES[k])

// Secuencias por actividad: [pose, quieta (s), transición a la siguiente (s)].
const tramo=[null,null,0]
function secuencia(lista,t){
 let total=0
 for(const [,d,tr=.9] of lista)total+=d+tr
 t=((t%total)+total)%total
 for(let i=0;i<lista.length;i++){
  const [p,d,tr=.9]=lista[i]
  if(t<d){tramo[0]=tramo[1]=POSES[p];tramo[2]=0;return tramo}
  if(t<d+tr){tramo[0]=POSES[p];tramo[1]=POSES[lista[(i+1)%lista.length][0]];tramo[2]=paso((t-d)/tr);return tramo}
  t-=d+tr
 }
}
const SERIE_SENTADILLAS=[]
for(let i=0;i<8;i++)SERIE_SENTADILLAS.push(['de_pie',.25,1.05],['sentadilla',.2,.95])
SERIE_SENTADILLAS.push(['de_pie',7])
const SERIE_TIJERA=[]
for(let i=0;i<12;i++)SERIE_TIJERA.push(['de_pie',.04,.4],['tijera',.04,.4])
const ACTIVIDADES={
 estirar:[['de_pie',2],['cuadriceps',9,1.3],['de_pie',1.5],['cuadriceps2',9,1.3],['de_pie',2],['punta',8,1.6]],
 sentadillas:SERIE_SENTADILLAS,
 yoga:[['arbol',13,1.6],['de_pie',2.5,1.4],['guerrero',13,1.8],['de_pie',2.5,1.4],['arbol2',13,1.6],['de_pie',2.5,1.4],['guerrero2',13,1.8],['de_pie',2.5,1.4]],
 funcional:[...SERIE_TIJERA,['de_pie',3],...SERIE_SENTADILLAS.slice(0,-1),['de_pie',9]]
}
export function aplicarPose(av,P){aplicar(av,P,P,0)}
export function posar(av,actividad,t){
 const s=secuencia(ACTIVIDADES[actividad],t)
 aplicar(av,s[0],s[1],s[2])
}
// ---------- Accesorios ----------
// Colchoneta, conos de platillo y botella en una sola malla rehecha al cambiar
// los puestos; las pelotas en un InstancedMesh. Dos llamadas en total.
function piezaGeo(g,color,m){
 g=g.toNonIndexed();g.applyMatrix4(m)
 const n=g.attributes.position.count,c=new Float32Array(n*3),col=new T.Color(color)
 for(let i=0;i<n;i++){c[i*3]=col.r;c[i*3+1]=col.g;c[i*3+2]=col.b}
 g.setAttribute('color',new T.BufferAttribute(c,3))
 g.deleteAttribute('uv')
 return g
}
function pelotaGeo(){
 // La misma pelota de objetos.js: blanca con pentágonos oscuros.
 const pos=[],nor=[],col=[],v=new T.Vector3()
 const esfera=new T.SphereGeometry(.114,16,12).toNonIndexed(),p=esfera.attributes.position
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);pos.push(v.x,v.y,v.z);v.normalize();nor.push(v.x,v.y,v.z);col.push(.91,.9,.85)}
 const ico=new T.IcosahedronGeometry(1,0).attributes.position,vistos=new Set()
 for(let i=0;i<ico.count;i++){
  const a=new T.Vector3().fromBufferAttribute(ico,i).normalize(),id=a.toArray().map(x=>round(x*100)).join()
  if(vistos.has(id))continue
  vistos.add(id)
  const u=new T.Vector3(0,1,0).cross(a);if(u.lengthSq()<1e-6)u.set(1,0,0);u.normalize()
  const w=new T.Vector3().crossVectors(a,u),centro=a.clone().multiplyScalar(.116)
  const borde=[0,1,2,3,4].map(k=>a.clone().addScaledVector(u,.312*cos(k*PI/2.5)).addScaledVector(w,.312*sin(k*PI/2.5)).normalize().multiplyScalar(.116))
  for(let k=0;k<5;k++)for(const q of [centro,borde[k],borde[(k+1)%5]]){pos.push(q.x,q.y,q.z);v.copy(q).normalize();nor.push(v.x,v.y,v.z);col.push(.13,.18,.24)}
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('normal',new T.Float32BufferAttribute(nor,3))
 g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 return g
}

// ---------- Puestos de ejercicio en el pasto ----------
// Rejilla de 14 m sobre los dos parques: una de cada tres celdas tiene un
// puesto, con tipo y sitio estables (hash). Válido si cabe entero en el pasto,
// lejos de senderos, ciclorruta, agua, troncos y obstáculos.
const CELDA=14
// Plazoletas de adoquín del Parque de la 93 (parque.js), dibujadas sobre el pasto.
const PLAZOLETAS=[[402.6,-183.3,8.6,10.2],[502,-183.2,11.4,9.9]]
const TIPOS=[['estirar',1,1],['sentadillas',1,1],['yoga',1,1.1],['balon',2,0],['funcional',3,2.9]]
const PESOS=[2,2,2,3,2]
function dentro(r,x,z){
 let c=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[i],[u,v]=r[j]
  if((b>z)!==(v>z)&&x<(u-a)*(z-b)/(v-b)+a)c=!c
 }
 return c
}
function distSeg(x,z,r){
 let d=Infinity
 for(let i=1;i<r.length;i++){
  const [a,b]=r[i-1],[u,v]=r[i],dx=u-a,dz=v-b,l=dx*dx+dz*dz
  const t=l?max(0,min(1,((x-a)*dx+(z-b)*dz)/l)):0
  d=min(d,hypot(x-a-t*dx,z-b-t*dz))
 }
 return d
}

// La última instancia, para pruebas y capturas.
export let instancia=null
export function deportistas(){
 const grupos=[],estaciones=new Map(),reserva=new Map(),obstaculos=[],peatones=[]
 const tmp={x:0,z:0,u:0,v:0}
 let rutas=[],entorno=null,pastos=[],sendas=[],aguas=[],arboles=[],tiempo=0,proximaBusqueda=0,proximoGrupo=0
 let creados=0,iniciado=false
 // Avatares guardados por persona: se reutilizan, nunca se destruyen.
 function avatar(persona){
  let av=reserva.get(persona)?.pop()
  while(av?.fallo){creados--;av=reserva.get(persona)?.pop()}
  if(av){scene.add(av.raiz);return av}
  creados++
  const nuevo=protagonista(T,scene,{persona,sinEquipo:true})
  nuevo.listo.catch(e=>{nuevo.fallo=true;console.warn('Deportista',e)})
  nuevo.persona=persona
  return nuevo
 }
 function guardar(av){
  av.actualizar(0,{visible:false})
  scene.remove(av.raiz)
  if(av.fallo){creados--;return}
  if(!reserva.has(av.persona))reserva.set(av.persona,[])
  reserva.get(av.persona).push(av)
 }
 // La persona n de la lista; si ya hay muchos creados, la siguiente que
 // tenga un avatar libre guardado, para no crear otro.
 function elegir(n,evitar){
  const lleno=creados>=TOPE_TROTE+TOPE_PARQUE-2
  for(let i=0;i<PERSONAS.length;i++){
   const p=PERSONAS[(n+i)%PERSONAS.length]
   if(!evitar.has(p)&&(!lleno||reserva.get(p)?.length))return p
  }
  for(let i=0;i<PERSONAS.length;i++){const p=PERSONAS[(n+i)%PERSONAS.length];if(!evitar.has(p))return p}
  return PERSONAS[n%PERSONAS.length]
 }

 // Rutas y datos de los parques al cambiar el conjunto de celdas.
 function preparar(vecinas){
  entorno=vecinas
  const bordes=[],senderos=[]
  pastos=[];sendas=[];aguas=[];arboles=[]
  for(const d of vecinas){
   for(const r of d[4])if(r.length>1)bordes.push(r)
   for(const [t,r] of d[2]){
    const enCaja=r.some(([x,z])=>enParque(x,z))
    if(t===6||t===7)sendas.push(r)
    if(t===6&&enCaja&&r.length>1)senderos.push(r)
    if(enCaja&&(t===1||t===2))pastos.push(r)
    if(t===3||t===9||t===10)aguas.push(r)
   }
   for(const a of d[3])if(enParque(a[0],a[1]))arboles.push(a)
  }
  const anteriores=new Map(rutas.map(r=>[r.firma,r]))
  rutas=[]
  for(const c of NUCLEO){
   const r=anteriores.get('nucleo'+c[0])??trazar(c,CENTRO)
   r.firma='nucleo'+c[0];rutas.push(r)
  }
  for(const [lineas,carriles] of [[bordes,ACERA],[senderos,SENDA]])
   for(const c of encadenar(lineas,carriles===ACERA)){
    const firma=clave(c[0])+'|'+clave(c[c.length-1])+'|'+c.length
    const r=anteriores.get(firma)??trazar(c,carriles)
    if(r){r.firma=firma;rutas.push(r)}
   }
 }

 // ---------- Trote ----------
 const muestras=[]
 const anticipo=p=>p.seat?min(mobile?20:32,abs(p.v||0)*1.2):0
 function crearGrupo(p,inicial,cupo){
  const a=p.a+(p.aim||0),extra=anticipo(p)
  const ahora=tiempo,dx=sin(a),dz=-cos(a),cerca=inicial?6:24,lejos=RADIO-8
  // Muestras cada 4 m dentro del anillo de aparición; fuera de la vista si
  // están a menos de 48 m. Los parques pesan cinco veces más.
  muestras.length=0
  let total=0
  for(const r of rutas)for(let i=r.cerrada?0:6;i<=r.n-(r.cerrada?0:6);i+=4){
   const X=r.px[i]-p.x,Z=r.pz[i]-p.z,d2=X*X+Z*Z
   if(d2>(lejos+extra)**2||d2<cerca*cerca)continue
   const delante=X*dx+Z*dz>sqrt(d2)*.45
   if(delante?!inicial&&d2<(48+extra)**2:d2>lejos*lejos)continue
   total+=r.parque?5:1;muestras.push(r,i)
  }
  if(!total)return false
  for(let intento=0;intento<8;intento++){
   let x=Math.random()*total,k=0
   for(;k<muestras.length-2;k+=2)if((x-=muestras[k].parque?5:1)<0)break
   const r=muestras[k],s=muestras[k+1],P=punto(r,s,0,tmp)
   if(!r.cerrada&&(s<6||s>r.n-6))continue
   const m=libres(r,s)&libres(r,s+2)&libres(r,s-2)
   if(!m)continue
   if(grupos.some(g=>g.miembros.some(q=>hypot(q.x-P.x,q.z-P.z)<14)))continue
   let ocupado=false
   for(const o of obstaculos)if(!o.grupo&&hypot(o.x-P.x,o.z-P.z)<3.5)ocupado=true
   if(ocupado)continue
   const h=hash(round(P.x),round(P.z),ahora*10|0),cuantos=min(cupo,h%20<11?1:h%20<17?2:3)
   // Carriles: uno al centro libre; la pareja dos carriles al lado
   // (0,7 m en el andén); el tercero detrás.
   const carril=[2,1,3,0,4].find(k=>m>>k&1)
   const otro=[carril+2,carril-2].find(k=>k>=0&&k<5&&m>>k&1)
   const dir=h>>>5&1?1:-1,vel=2.5+((h>>>6)%11)*.1
   const g={ruta:r,vel,factor:1,miembros:[],salida:RADIO+6+extra},usadas=new Set()
   for(let i=0;i<cuantos;i++){
    const lado=i===1&&otro!==undefined?otro:carril
    const atras=i===0?0:i===1?(otro!==undefined?.25:1.6):(otro!==undefined?1.7:3.2)
    const persona=elegir(h>>>9+i*3,usadas);usadas.add(persona)
    const av=avatar(persona)
    const Q={av,orden:i,atras,ritmo:1,propio:1,s:s-dir*atras,dir,carril:lado,pref:lado,o:r.carriles[lado],a:0,x:P.x,z:P.z,y:0,nuevo:true,cada:0}
    g.miembros.push(Q)
   }
   grupos.push(g)
   return true
  }
  return false
 }
 function quitarGrupo(i){
  for(const q of grupos[i].miembros)guardar(q.av)
  grupos.splice(i,1)
 }
 const fondo=[]
 function obstaculo(x,z,grupo,q=null){
  const o=fondo[obstaculos.length]??(fondo[obstaculos.length]={x:0,z:0,grupo:null,q:null})
  o.x=x;o.z=z;o.grupo=grupo;o.q=q;obstaculos.push(o)
 }
 // Peatones de vida.js (userData.peaton), revisados cada 0,3 s.
 function buscarPeatones(){
  peatones.length=0
  for(const o of scene.children)if(o.userData.peaton)peatones.push(o)
 }
 const holgura=new Float32Array(5)
 function moverGrupo(g,dt,p){
  const r=g.ruta
  let lento=1,vuelta=false
  for(const q of g.miembros){
   // Carril: el preferido si está libre en los próximos 6 m y sin nadie
   // delante; si no, el libre más cercano; sin ninguno, el de más holgura.
   punto(r,q.s,0,tmp)
   let v=0
   for(let d=0;d<=6;d+=1.5)v|=~libres(r,q.s+q.dir*d)
   const fijos=v&31
   let ocupados=fijos
   holgura.fill(9)
   // cerca: el obstáculo más próximo en la línea por donde va ahora mismo.
   // Los del propio grupo solo cuentan si vienen de frente (tras una vuelta).
   let cerca=Infinity
   for(const o of obstaculos){
    if(o.grupo===g&&(o.q===q||o.q.dir===q.dir))continue
    const X=o.x-tmp.x,Z=o.z-tmp.z
    if(X*X+Z*Z>64)continue
    const delante=(X*tmp.u+Z*tmp.v)*q.dir,lat=-X*tmp.v+Z*tmp.u
    if(delante<-.6||delante>7)continue
    for(let k=0;k<5;k++){
     const h=abs(lat-r.carriles[k])
     if(h<.7)ocupados|=1<<k
     if(delante<4)holgura[k]=min(holgura[k],h)
    }
    if(abs(lat-q.o)<.62&&delante>-.2)cerca=min(cerca,delante)
   }
   // A la par de otro del grupo, a 0,6 m de donde va de verdad; si no cabe,
   // se queda atrás en fila y después alcanza su puesto.
   let roce=0,atras=Infinity
   for(const o of g.miembros){
    if(o===q||o.dir!==q.dir)continue
    const ds=(o.s-q.s)*q.dir
    if(o.orden<q.orden)atras=min(atras,ds)
    if(abs(ds)>1.3)continue
    for(let k=0;k<5;k++){
     const h=abs(r.carriles[k]-o.o)
     if(h<.62)ocupados|=1<<k
     holgura[k]=min(holgura[k],h)
    }
    if(o.orden<q.orden&&abs(q.o-o.o)<.6)roce=ds>0?-1:1
   }
   q.ritmo=roce<0?.82:roce>0?1.15:atras<Infinity&&atras>q.atras+.3?1.08:1
   if(ocupados>>q.carril&1){
    let mejor=-1
    for(const k of [q.pref,q.carril-1,q.carril+1,q.carril-2,q.carril+2,q.carril-3,q.carril+3])if(k>=0&&k<5&&!(ocupados>>k&1)){mejor=k;break}
    // Sin carril libre, el de más holgura (y frena más abajo si no basta).
    if(mejor<0)for(let k=0;k<5;k++)if(!(fijos>>k&1)&&holgura[k]>(mejor<0?holgura[q.carril]+.05:holgura[mejor]))mejor=k
    if(mejor>=0)q.carril=mejor
   }else if(q.carril!==q.pref&&!(ocupados>>q.pref&1))q.carril=q.pref
   // Mientras se aparta, frena; pegado a alguien, se detiene. Si lleva un
   // rato sin poder pasar (andén angosto, alguien de frente), el grupo da
   // la vuelta junto.
   // Cada uno frena por lo que tiene delante; el grupo, por lo del primero.
   // Así quien va a la par puede quedarse atrás y pasar en fila.
   const freno=cerca<1.4?0:cerca<3.2?.3:1
   q.propio+=(freno-q.propio)*(1-exp(-dt*(freno<q.propio?6:1.5)))
   if(!q.orden)lento=freno
   q.espera=cerca<3.2?(q.espera||0)+dt:0
   if(q.espera>(q.orden?5:2.4)+(g.vel*7%2))vuelta=true
   // Fin de una ruta abierta o muestra sin carriles: frena y el grupo da
   // la vuelta junto, para que nadie se cruce con los suyos.
   const fin=r.cerrada?Infinity:q.dir>0?r.n-2-q.s:q.s-2
   // Distancia real a la primera muestra sin carriles, medio metro antes.
   let muro=Infinity
   for(let k=q.dir>0?Math.ceil(q.s):floor(q.s),j=0;j<6;j++,k+=q.dir)if(!libres(r,k)){muro=abs(k-q.s)-.6;break}
   const borde=min(fin,muro)
   if(borde<.4)vuelta=true
   q.freno=.3+.7*paso((borde-.3)/4)
  }
  if(vuelta)for(const q of g.miembros){q.dir=-q.dir;q.espera=0}
  g.factor+=(lento-g.factor)*(1-exp(-dt*(lento<g.factor?6:1.5)))
  for(const q of g.miembros){
   let v=min(3.5,g.vel*min(g.factor,q.propio)*q.freno*q.ritmo)
   const destino=r.carriles[q.carril],o=q.o+max(-dt*1.1,min(dt*1.1,destino-q.o))
   // Último resguardo: el paso no puede acercarlo a menos de 0,55 m de nadie
   // ni meterlo en un obstáculo fijo; si no, solo se corre de lado, o espera.
   if(choca(r,q.s+q.dir*v*dt,o,q)){
    v=0
    if(!choca(r,q.s,o,q))q.o=o
    q.espera=(q.espera||0)+dt
   }else{q.s+=q.dir*v*dt;q.o=o}
   punto(r,q.s,q.o,tmp)
   const dx=tmp.x-q.x,dz=tmp.z-q.z
   const rumbo=q.nuevo||dx*dx+dz*dz<1e-8?atan2(tmp.u*q.dir,-tmp.v*q.dir):atan2(dx,-dz)
   q.a=q.nuevo?rumbo:q.a+envolver(rumbo-q.a)*min(1,dt*7)
   q.x=tmp.x;q.z=tmp.z
   q.y=r.suelo?altura(q.x,q.z)+r.suelo:sueloDePie(altura,q.x,q.z)
   q.v=v
   q.nuevo=false
  }
 }
 const prueba={x:0,z:0,u:0,v:0}
 function choca(r,s,o,q){
  punto(r,s,o,prueba)
  for(const b of obstaculos){
   if(b.q===q)continue
   const d1=hypot(b.x-prueba.x,b.z-prueba.z)
   if(d1<.55&&d1<hypot(b.x-q.x,b.z-q.z)-1e-4)return true
  }
  return !q.nuevo&&bloqueo(prueba.x,prueba.z,.25,null,false)&&!bloqueo(q.x,q.z,.25,null,false)
 }
 function animarMiembro(q,dt,p){
  const d=hypot(q.x-p.x,q.z-p.z)
  q.d=d
  // Lejos se anima a 30 o 15 cuadros por segundo; la raíz se mueve siempre.
  q.cada+=dt
  const salto=d>45?.066:d>24?.033:0
  if(q.cada>=salto){q.av.actualizar(q.cada,estado(q,q.v));q.cada=0}
  else q.av.raiz.position.set(q.x,q.y,q.z),q.av.raiz.rotation.y=PI-q.a
  sombra(q.av,d)
 }
 // Estado para protagonista.js, uno por persona y reutilizado.
 function estado(q,velocidad){
  const e=q.estado??(q.estado={x:0,y:0,z:0,a:0,velocidad:0,visible:true})
  e.x=q.x;e.y=q.y;e.z=q.z;e.a=q.a;e.velocidad=velocidad
  return e
 }
 // La sombra de contacto de protagonista.js no se recorta por la vista: solo cerca.
 function sombra(av,d){
  if(av.contacto===undefined&&av.medidas?.cadera)av.contacto=av.raiz.getObjectByName('Contacto')??null
  if(av.contacto)av.contacto.visible=d<12
 }

 // ---------- Parques ----------
 function valido(x,z,radio){
  if(!pastos.some(r=>dentro(r,x,z)))return false
  if(PLAZOLETAS.some(([a,b,w,h])=>abs(x-a)<w+radio&&abs(z-b)<h+radio))return false
  if(aguas.some(r=>dentro(r,x,z)||distSeg(x,z,r)<2))return false
  if(sendas.some(r=>distSeg(x,z,r)<1.2+radio))return false
  if(arboles.some(a=>(a[0]-x)**2+(a[1]-z)**2<(.9+radio)**2))return false
  if(calleCercana(x,z)[0]<0)return false
  return !bloqueo(x,z,.45+radio,null,false)
 }
 function puesto(i,j){
  const k=i+','+j
  if(estaciones.has(k))return estaciones.get(k)
  const h=hash(i,j,93)
  let e=null
  if(h%3===0){
   let n=(h>>>3)%PESOS.reduce((a,b)=>a+b),tipo=0
   while(n>=PESOS[tipo])n-=PESOS[tipo++]
   const [nombre,personas,radio]=TIPOS[tipo]
   for(let t=0;t<5&&!e;t++){
    const g=hash(i,j,t),x=(i+.15+(g%70)/100)*CELDA,z=(j+.15+((g>>>8)%70)/100)*CELDA,a=((g>>>16)%628)/100
    if(nombre==='balon'){
     // Dos personas a 7 m, toda la línea libre.
     const u=sin(a),v=-cos(a)
     if([-3.6,-2.7,-1.8,-.9,0,.9,1.8,2.7,3.6].every(s=>valido(x+u*s,z+v*s,.6)))e={tipo:nombre,x,z,a,personas,h:g}
    }else if(valido(x,z,radio))e={tipo:nombre,x,z,a,personas,h:g}
   }
  }
  estaciones.set(k,e)
  return e
 }
 const activas=[]
 let cambioAccesorios=true
 function actualizarParques(p,dt){
  // Puestos de las celdas cercanas. Una celda nueva se evalúa una sola vez.
  if(!pastos.length&&!activas.length)return
  if(tiempo>proximaSeleccion||hypot(p.x-selX,p.z-selZ)>4)seleccionar(p)
  for(const e of activas)moverEstacion(e,dt,p)
  if(cambioAccesorios)accesorios()
 }
 let proximaSeleccion=0,selX=Infinity,selZ=Infinity
 const candidatos=[],quedan=new Set()
 const alcance=e=>e.tipo==='balon'?4.2:e.tipo==='funcional'?3.6:1.6
 function seleccionar(p){
  proximaSeleccion=tiempo+.5;selX=p.x;selZ=p.z
  const a=p.a+(p.aim||0),ux=sin(a),uz=-cos(a),extra=anticipo(p)
  let radio=RADIO_PARQUE+extra
  for(const e of activas)radio=max(radio,e.radio||0)
  const i0=floor((p.x-radio)/CELDA),i1=floor((p.x+radio)/CELDA)
  const j0=floor((p.z-radio)/CELDA),j1=floor((p.z+radio)/CELDA)
  candidatos.length=0
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){
   const cx=(i+.5)*CELDA,cz=(j+.5)*CELDA
   if(!enParque(cx,cz))continue
   const e=puesto(i,j)
   if(!e)continue
   e.d=hypot(e.x-p.x,e.z-p.z)
   const delante=(e.x-p.x)*ux+(e.z-p.z)*uz>e.d*.45
   e.radio=max(e.activa?e.radio||0:0,RADIO_PARQUE+(delante?extra:0))
   if(e.d<e.radio)candidatos.push(e)
  }
  candidatos.sort((a,b)=>a.d-b.d+(b.activa?8:0)-(a.activa?8:0))
  // Sin encimarse: cada puesto ocupa su radio (la pelota, 4 m a cada lado).
  // A lo sumo dos pelotas.
  let cupo=TOPE_PARQUE,balones=0
  quedan.clear()
  for(const e of candidatos){
   if(e.personas>cupo||e.tipo==='balon'&&balones>=2)continue
   let libre=true
   for(const o of quedan)if(hypot(o.x-e.x,o.z-e.z)<alcance(o)+alcance(e)+1){libre=false;break}
   if(libre){cupo-=e.personas;quedan.add(e);if(e.tipo==='balon')balones++}
  }
  for(let i=activas.length-1;i>=0;i--){
   const e=activas[i]
   if(quedan.has(e))continue
   for(const q of e.gente)guardar(q.av)
   e.gente=null;e.activa=false;activas.splice(i,1);cambioAccesorios=true
  }
  for(const e of quedan)if(!e.activa)activar(e)
 }
 function activar(e){
  e.activa=true;activas.push(e);cambioAccesorios=true
  const usadas=new Set(),u=sin(e.a),v=-cos(e.a)
  e.gente=[]
  e.suelo=altura(e.x,e.z)+.14
  const mujeres=PERSONAS.filter(p=>p.startsWith('mujer'))
  for(let i=0;i<e.personas;i++){
   const persona=e.tipo==='yoga'&&mujeres.length?mujeres[(e.h>>>4)%mujeres.length]:elegir((e.h>>>5)+i*7,usadas)
   usadas.add(persona)
   // Funcional: dos lado a lado y quien dirige al frente, mirándolos.
   let x=e.x,z=e.z,a=e.a
   if(e.tipo==='balon'){const s=i?3.5:-3.5;x+=u*s;z+=v*s;a=e.a+(i?PI:0)}
   if(e.tipo==='funcional'){
    const lado=i===2?0:i?-1.1:1.1,frente=i===2?1.8:-1.2
    x+=-v*lado+u*frente;z+=u*lado+v*frente
    if(i===2)a=e.a+PI
   }
   e.gente.push({av:avatar(persona),x,z,a,y:altura(x,z)+.14,t:((e.h>>>11)%997)/31+(e.tipo==='funcional'?0:i*3.7),cada:0})
  }
  if(e.tipo==='balon')e.pelota={t:0,de:0,x:e.gente[0].x,z:e.gente[0].z,q:new T.Quaternion()}
 }
 function moverEstacion(e,dt,p){
  for(const q of e.gente){
   q.t+=dt
   const d=hypot(q.x-p.x,q.z-p.z)
   q.cada+=dt
   if(q.cada<(d>40?.066:d>22?.033:0)&&q.listo)continue
   q.av.actualizar(q.cada,estado(q,0))
   if(huesos(q.av)){
    q.listo=true
    if(e.tipo==='balon')posarBalon(e,q)
    else posar(q.av,e.tipo==='funcional'?'funcional':e.tipo,q.t)
   }
   q.cada=0
   sombra(q.av,d)
  }
  if(e.tipo==='balon')moverPelota(e,dt)
 }
 // Pase: rueda 7 m en 1,5 s, el otro la controla, espera y la devuelve.
 const CICLO=3.4
 function posarBalon(e,q){
  const yo=e.gente.indexOf(q),t=e.pelota.t,patea=e.pelota.de===yo
  const s=patea?t:t-1.5
  let A=POSES.de_pie,B=A,f=0
  const pie=(e.h>>>2)&1?'':'2'
  if(patea&&t<.55){
   const x=t/.55
   if(x<.6){B=POSES['atras'+pie];f=paso(x/.6)}
   else{A=POSES['atras'+pie];B=POSES['patada'+pie];f=paso((x-.6)/.4)}
  }
  else if(patea&&t<1.2){A=POSES['patada'+pie];B=POSES.de_pie;f=paso((t-.55)/.65)}
  else if(!patea&&s>-.5&&s<.9){A=POSES.de_pie;B=POSES['control'+pie];f=s<.1?paso((s+.5)/.6):1-paso((s-.3)/.6)}
  aplicar(q.av,A,B,f)
 }
 function moverPelota(e,dt){
  const b=e.pelota,[A,B]=b.de?[e.gente[1],e.gente[0]]:[e.gente[0],e.gente[1]]
  b.t+=dt
  if(b.t>=CICLO){b.t-=CICLO;b.de=1-b.de;return}
  // Sale con el golpe (t=.42) y frena al llegar; queda frente al pie del otro.
  const u=sin(A.a),v=-cos(A.a),L=hypot(B.x-A.x,B.z-A.z)-.7
  const x=paso(min(1,max(0,(b.t-.42)/1.55)))
  const s=.35+L*(1-(1-x)**1.6)
  const X=A.x+u*s,Z=A.z+v*s,dx=X-b.x,dz=Z-b.z,giro=hypot(dx,dz)/.114
  if(giro>1e-5){v1.set(dz,0,-dx).normalize();q1.setFromAxisAngle(v1,giro);b.q.premultiply(q1)}
  b.x=X;b.z=Z
 }
 let mallaAccesorios=null,pelotas=null
 const materialAccesorios=new T.MeshStandardMaterial({vertexColors:true,roughness:.85})
 function accesorios(){
  cambioAccesorios=false
  const piezas=[],m=new T.Matrix4(),r=new T.Matrix4()
  const colchoneta=new T.BoxGeometry(.62,.012,1.85),cono=new T.CylinderGeometry(.035,.1,.055,10,1,true),botella=new T.CylinderGeometry(.034,.036,.22,10)
  const tapa=new T.CylinderGeometry(.018,.018,.03,8),bolso=new T.CylinderGeometry(.15,.15,.52,12).rotateZ(PI/2).scale(1,.85,1)
  for(const e of activas){
   const u=sin(e.a),v=-cos(e.a),y=e.suelo,ponerEn=(g,c,x,yy,z,a=e.a)=>{
    m.makeRotationY(-a);m.setPosition(x,yy,z);piezas.push(piezaGeo(g,c,m))
   }
   if(e.tipo==='yoga')ponerEn(colchoneta,[0x6a4c93,0x2a7f8f,0x9a3b54][e.h%3],e.x,y+.006,e.z)
   if(e.tipo==='funcional'){
    for(const [a,b] of [[-2.6,-2.2],[2.6,-2.2],[-2.6,2.6],[2.6,2.6],[0,-2.9],[0,3.3]])
     ponerEn(cono,[0xf2a71b,0xe8521f][(a>0)+(b>0)&1],e.x+v*-a+u*b,y+.027,e.z+u*a+v*b)
   }
   if(e.tipo!=='balon'&&e.tipo!=='funcional'&&e.h&4){
    const x=e.x-v*1.1+u*.5,z=e.z+u*1.1+v*.5
    ponerEn(botella,0x3d8fd1,x,y+.11,z);ponerEn(tapa,0x1d1f22,x,y+.235,z)
   }
   if(e.tipo==='funcional'){
    const x=e.x-v*3.4,z=e.z+u*3.4
    ponerEn(bolso,0x26303c,x,y+.125,z,e.a+.4);ponerEn(botella,0xe9eef0,x+.3,y+.11,z+.2)
   }
  }
  if(mallaAccesorios){scene.remove(mallaAccesorios);mallaAccesorios.geometry.dispose();mallaAccesorios=null}
  if(piezas.length){
   const g=new T.BufferGeometry()
   for(const k of ['position','normal','color']){
    let n=0
    for(const p of piezas)n+=p.attributes[k].array.length
    const a=new Float32Array(n);n=0
    for(const p of piezas){a.set(p.attributes[k].array,n);n+=p.attributes[k].array.length}
    g.setAttribute(k,new T.BufferAttribute(a,3))
   }
   g.computeBoundingSphere()
   mallaAccesorios=new T.Mesh(g,materialAccesorios)
   mallaAccesorios.name='Accesorios de deporte';mallaAccesorios.receiveShadow=true
   mallaAccesorios.matrixAutoUpdate=false
   scene.add(mallaAccesorios)
  }
  for(const p of piezas)p.dispose()
  for(const g of [colchoneta,cono,botella,tapa,bolso])g.dispose()
 }
 const matriz=new T.Matrix4(),unos=new T.Vector3(1,1,1)
 function dibujarPelotas(){
  if(!pelotas){
   if(!activas.some(e=>e.pelota))return
   pelotas=new T.InstancedMesh(pelotaGeo(),new T.MeshPhongMaterial({vertexColors:true,shininess:14,specular:0x282c30}),2)
   pelotas.name='Balones de deporte';pelotas.frustumCulled=false
   scene.add(pelotas)
  }
  let n=0
  for(const e of activas){
   if(!e.pelota||n>=2)continue
   v1.set(e.pelota.x,e.suelo+.114,e.pelota.z)
   pelotas.setMatrixAt(n++,matriz.compose(v1,e.pelota.q,unos))
  }
  pelotas.count=n
  pelotas.visible=n>0
  pelotas.instanceMatrix.needsUpdate=true
 }

 let genteAntes
 function actualizar(dt,p,vecinas){
  tiempo+=dt
  if(vecinas&&vecinas!==entorno){
   // Una consulta por distancia puede repetir las mismas celdas.
   if(entorno&&entorno.length===vecinas.length&&vecinas.every((d,i)=>entorno[i]===d))entorno=vecinas
   else preparar(vecinas)
  }
  if(!entorno)return
  if(tiempo>proximaBusqueda){buscarPeatones();proximaBusqueda=tiempo+.3}
  // Obstáculos de este cuadro: peatones visibles, el jugador y los trotadores.
  obstaculos.length=0
  for(const o of peatones)if(o.visible&&o.parent)obstaculo(o.position.x,o.position.z,null)
  if(!p.seat)obstaculo(p.x,p.z,null)
  for(const g of grupos)for(const q of g.miembros)obstaculo(q.x,q.z,g,q)
  for(let i=grupos.length-1;i>=0;i--){
   const g=grupos[i]
   let lejos=true
   for(const q of g.miembros)if(hypot(q.x-p.x,q.z-p.z)<=g.salida)lejos=false
   if(lejos)quitarGrupo(i)
  }
  let gente=0
  for(const g of grupos)gente+=g.miembros.length
  // Cerca de los parques el tope completo; en el resto de andenes, el 40 %.
  let cercaParque=false
  for(const [a,b,c,d] of PARQUES)if(p.x>a-60&&p.x<b+60&&p.z>c-60&&p.z<d+60)cercaParque=true
  const meta=Math.ceil((cercaParque?TOPE_TROTE:TOPE_TROTE*.4)*(p.gente??1))
  // Al caer la noche se van los que sobran; después nadie desaparece a la vista.
  if(genteAntes!==p.gente){
   genteAntes=p.gente
   while(gente>meta&&grupos.length){gente-=grupos.at(-1).miembros.length;quitarGrupo(grupos.length-1)}
  }
  // Al empezar se llena de una vez (el primer cuadro aún no se ha visto);
  // después aparece un grupo cada 0,7 s, lejos o fuera de la vista.
  if(gente<meta-1&&tiempo>proximoGrupo){
   const lleno=!iniciado
   for(let k=0;k<(lleno?8:1)&&gente<meta-1;k++){
    if(!crearGrupo(p,lleno,meta-gente))break
    gente+=grupos[grupos.length-1].miembros.length
   }
   proximoGrupo=tiempo+.7
  }
  iniciado=true
  for(const g of grupos){moverGrupo(g,dt,p);for(const q of g.miembros)animarMiembro(q,dt,p)}
  actualizarParques(p,dt)
  dibujarPelotas()
 }
 return instancia={actualizar,grupos,activas,get rutas(){return rutas},get creados(){return creados}}
}
