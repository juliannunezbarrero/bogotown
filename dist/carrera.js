const {sin,cos,PI,min,max,exp,sqrt,atan2}=Math
const vuelta=2*PI
const paso=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const mezcla=(a,b,t)=>a+(b-a)*t

// Bordes de la suela respecto al tobillo, en metros, del zapato de casual-man.
// Las personas realistas pasan el perfil de su suela, medido en la malla
// (protagonista.js). La altura del tobillo se lee de los huesos.
const zapatoViejo={talon:-.08076,punta:.20292}
// Referencia humana, no del modelo: cadera (trocánter) a 0.92 m del piso en
// un hombre de 1.75-1.80 m. La zancada escala con la raíz de la pierna.
const pierna0=.92

function avanceEnElAire(t){
 const aceleracion=.184,frenado=.194,total=1-(aceleracion+frenado)*.5
 if(t<aceleracion)return t*t/(2*aceleracion*total)
 if(t>1-frenado)return 1-(1-t)**2/(2*frenado*total)
 return (t-aceleracion*.5)/total
}

// Zancada (dos pasos) en metros según la velocidad, para la pierna de referencia.
// Caminar: 1.48 m a 1.4 m/s (≈113 pasos/min). Correr: cadencia 134+11·v
// pasos/min, ajuste de Fukuchi et al. 2017 (PeerJ 5:e3298) de 2.5 a 4.5 m/s:
// 161 a 2.41 m/s y 192 a 5.25 m/s.
export const zancadaCaminar=v=>1.25*sqrt(max(v,.35))
export const zancadaCorrer=v=>120*max(v,1.6)/(134+11*max(v,1.6))

// Punto de la suela que toca el piso con el pie girado r (punta abajo
// positivo): el del perfil que maximiza z·sin r − y·cos r. perfil: [[z,y],…]
// respecto al tobillo, y negativa. Con los dos bordes de una suela plana es el
// pivote de talón o de punta; con una suela curva (punta levantada, talón
// redondo) el contacto rueda por ella y el pie no flota al despegar.
export function apoyoSuela(perfil){
 const contacto=[0,0]
 return r=>{
  const s=sin(r),c=cos(r)
  let mejor=-Infinity
  for(const p of perfil){
   const h=p[0]*s-p[1]*c
   if(h>mejor){mejor=h;contacto[0]=p[0];contacto[1]=p[1]}
  }
  return contacto
 }
}

export function crearCarrera(T,cadera,lados,{talon,punta,perfil}=zapatoViejo){
 const pies=lados.map(({tibia,pie})=>({
  A:tibia.position.length(),B:pie.position.length(),
  ejeMuslo:tibia.position.clone().normalize(),ejeTibia:pie.position.clone().normalize(),
  x:0,y:0,z:0,r:0,giro:0,subir:0,brazo:0,vuelo:0
 }))
 // Altura del tobillo y de la articulación de la cadera en reposo.
 const [{muslo,tibia,pie}]=lados
 const suela=cadera.position.y+muslo.position.y+tibia.position.y+pie.position.y
 const talla=(cadera.position.y+muslo.position.y)/pierna0,escala=sqrt(talla)
 // Al correr el tobillo va al 71% de su separación en reposo (7.2 cm en casual-man).
 const ancho=.708*Math.abs(muslo.position.x+tibia.position.x+pie.position.x)
 const estado={fase:0,ciclo:0,ritmo:0,andar:0,correr:0,intensidad:0,angulo:0,x:0,y:0,z:0,pitch:0,yaw:0,roll:0,suela}
 const contacto=apoyoSuela(perfil??[[talon,-suela],[punta,-suela]])
 const coxis=new T.Vector3(),direccion=new T.Vector3(),rodilla=new T.Vector3(),canilla=new T.Vector3()
 const inversa=new T.Quaternion(),rotMuslo=new T.Quaternion(),rotTibia=new T.Quaternion(),rotPie=new T.Quaternion()
 const euler=new T.Euler()
 let velocidadMedia=null

 // desde: fase de quien ya venía caminando en otra malla (figurasSala.js). Sigue el mismo paso, a la misma velocidad.
 function avanzar(dt,velocidad,suspension=0,lateral=0,frontal=1,desde){
  velocidad=max(0,velocidad)
  velocidadMedia??=desde===undefined?0:velocidad
  velocidadMedia+=(velocidad-velocidadMedia)*(1-exp(-dt*(velocidad>velocidadMedia?13:10)))
  const v=velocidadMedia
  // Se camina hasta ~1.8 m/s y se trota desde ~2.3 m/s (transición humana
  // 1.9-2.2 m/s, Hreljac et al. 2001). s va del trote suave a 5.25 m/s.
  const andar=paso(v/1.1),correr=paso((v-1.75)/.6),s=paso((v-2.4)/2.85)
  const ciclo=escala*mezcla(zancadaCaminar(v),zancadaCorrer(v),correr)
  // Cada ciclo cubre dos pasos. Durante el apoyo, cada metro que avanza
  // la raíz resta un metro en la trayectoria de la suela.
  const fase=((desde??estado.fase)+velocidad*dt*(1-suspension)/ciclo)%1
  // Apoyo de cada pie como fracción del ciclo: 0.40 trotando (vuelo corto)
  // a 0.30 a 5.25 m/s (contacto ≈0.19 s). La cadera baja al 45% del apoyo.
  const apoyo=mezcla(.4,.3,s),angulo=((fase+.75)%1)*vuelta
  const rebote=-cos(2*angulo-.9*apoyo*vuelta),reboteContacto=-cos(.9*apoyo*vuelta)
  estado.fase=fase;estado.ciclo=ciclo;estado.ritmo=v;estado.andar=andar;estado.correr=correr;estado.intensidad=s;estado.angulo=angulo
  estado.x=.017*cos(angulo-.46)
  // Oscilación de ~6.5 cm. La altura sale de la pierna que toca el piso con
  // la rodilla a 15°, así la cadera no cae de golpe al apoyar ni al despegar.
  // El pie apoya 15-25 cm delante de la cadera.
  const onda=.032*talla,adelante=.338*apoyo
  const tocar=sqrt(((pies[0].A+pies[0].B)*cos(.13))**2-(ciclo*adelante-.04)**2)
  const baja=suela+tocar-muslo.position.y-onda*(1+reboteContacto)
  estado.y=baja+onda*(1+rebote)
  estado.z=.037+.009*rebote
  estado.pitch=mezcla(.06,.09,s)+.015*rebote
  estado.yaw=-mezcla(.09,.12,s)*cos(angulo+.045)
  estado.roll=mezcla(.034,.045,s)*cos(angulo-.57)
  // Altura del talón en el recobro: la rodilla llega a ~95° trotando y
  // ~125° a 5.25 m/s (Fukuchi 2017: 94° a 2.5 m/s, 119° a 4.5 m/s).
  const alto=mezcla(.25,.55,s)*talla,recoger=mezcla(.05,.14,s)*talla
  const despegue=mezcla(.8,1.05,s)

  for(const {i,k} of lados){
   const p=(fase+.75+i*.5)%1,q=max(0,(p-apoyo)/(1-apoyo))
   const pie=pies[i],arco=sin(PI*q)
   // Durante el recobro el tobillo pasa primero bajo la cadera, luego
   // la rodilla guía el gesto. El término se anula con derivada cero al apoyar.
   const z=ciclo*(adelante-p+avanceEnElAire(q))-recoger*arco*arco*(1-q)
   // Contacto casi plano (mediopié), rodar sobre la punta hasta despegar.
   const c=p/apoyo
   const r=q>0?despegue+.08*paso(q/.22)-(despegue+.14)*paso((q-.24)/.66):-.06*(1-paso(c/.24))+despegue*paso((c-.4)/.6)
   const [base,bajo]=contacto(r)
   const retroceso=base*(1-cos(r))-bajo*sin(r),giro=.064*k
   // Arranque y frenada del tobillo con la rodilla aún flexionada.
   pie.subir=q>0?alto*arco**1.56*(1-q)+.8*q*exp(-9*q)+.6*(1-q)*exp(-11*(1-q)):0
   // En desplazamiento lateral abrir la zancada sin cruzar las rodillas.
   const lado=max(-ancho*.82,min(.24,-k*z*lateral))
   pie.x=k*(ancho+.013*arco*arco+lado)+retroceso*sin(giro)
   pie.y=base*sin(r)-bajo*cos(r)+pie.subir
   pie.z=z*frontal+retroceso*cos(giro)
   pie.r=r;pie.giro=giro;pie.vuelo=q
   pie.brazo=cos(p*vuelta+.59)
  }
  return estado
 }

 function alcance({i,muslo}){
  const pie=pies[i]
  coxis.copy(muslo.position).applyQuaternion(cadera.quaternion)
  const x=pie.x-cadera.position.x-coxis.x,z=pie.z-cadera.position.z-coxis.z
  const maximo=sqrt(max(0,(pie.A+pie.B-.003)**2-x*x-z*z))
  // En suspensión, doblar la pierna para absorber el límite de alcance.
  // Una transición cuadrática evita bajar de golpe toda la pelvis por un
  // tobillo que aún no toca el suelo. La suela plantada permanece fija.
  if(pie.subir>0){
   const exceso=estado.y+coxis.y-pie.y-maximo+.014
   const f=.04,alzar=(exceso< -f?0:exceso>f?exceso:(exceso+f)**2/(4*f))*paso(pie.subir/.012)
   pie.y+=alzar
   pie.subir+=alzar
  }
  return pie.y-coxis.y+maximo
 }

 function resolver({i,muslo,tibia,pie},peso){
  if(peso<.0001)return
  const muestra=pies[i],{A,B}=muestra
  coxis.copy(muslo.position).applyQuaternion(cadera.quaternion).add(cadera.position)
  direccion.set(muestra.x,muestra.y,muestra.z).sub(coxis)
  const largo=min(A+B-.0001,max(Math.abs(A-B)+.0001,direccion.length()))
  direccion.normalize()
  const desdeCadera=(A*A-B*B+largo*largo)/(2*largo)
  // Polo sagital perpendicular al segmento cadera-tobillo. Proyectar +Z
  // sobre el segmento casi horizontal hacía que la rodilla saltara hacia
  // fuera al recoger el talón. La flexión se mantiene en el plano YZ.
  rodilla.set(0,direccion.z,-direccion.y)
   .setLength(sqrt(max(0,A*A-desdeCadera*desdeCadera))).addScaledVector(direccion,desdeCadera)
  canilla.copy(direccion).multiplyScalar(largo).sub(rodilla).normalize()
  // En el recobro el pie sigue a la canilla (tobillo de -15° a +5°) en vez
  // de conservar su ángulo con el suelo; si no, la punta se clava en la tibia.
  const q=muestra.vuelo,seguir=q>0?paso(q/.12)*(1-paso((q-.62)/.3)):0
  const r=mezcla(muestra.r,atan2(-canilla.z,-canilla.y)+mezcla(.26,-.09,paso(q/.5)),seguir)
  rotMuslo.setFromUnitVectors(muestra.ejeMuslo,rodilla.normalize())
  inversa.copy(rotMuslo).invert()
  rotTibia.setFromUnitVectors(muestra.ejeTibia,canilla.applyQuaternion(inversa))
  // Las tres orientaciones se establecen en el espacio de sus padres.
  rotPie.setFromEuler(euler.set(r,muestra.giro,0,'YXZ'))
   .premultiply(inversa.copy(rotMuslo).multiply(rotTibia).invert())
  rotMuslo.premultiply(inversa.copy(cadera.quaternion).invert())
  muslo.quaternion.slerp(rotMuslo,peso)
  tibia.quaternion.slerp(rotTibia,peso)
  pie.quaternion.slerp(rotPie,peso)
 }

 return {avanzar,pies,alcance,resolver,suela}
}
