// Lo que hace un buen conductor. Carga después de abrir y lo usa transito.js.
// Devolverse donde se acaba la calle: adelante a la izquierda, reversa a la derecha, y otra vez, hasta quedar en el
// carril contrario sin pasarse de los bordillos.
export {muestraCiclo,prefiereCiclorruta,rutaCiclo} from './bicisCiclorruta.js'
const {sin,cos,min,max,abs,hypot,atan2,PI}=Math
const RADIO=4.3,EJE=1.2,PASO=.15,VUELO=.75
/** Poses [x,z,a,sentido] desde la del carro. eje: {x,z,u,v} de la calzada; ancho: del centro al bordillo. null si no cabe. */
export function mediaVuelta(q,eje,ancho){
 const m=q.contorno,L=m?.largo??2.24,W=m?.ancho??.96,C=m?.centro??0
 if(L>2.7)return null
 const lateral=(x,z)=>(z-eje.z)*eje.u-(x-eje.x)*eje.v
 // Las llantas no se montan al andén: por delante y por detrás sólo asoma el parachoques.
 const tope=max(ancho+.2,2.05),libre=(x,z,a,s)=>{
  const u=sin(a),v=-cos(a),f=s>0?L-C-VUELO:-L-C+VUELO
  return [-W,W].every(w=>{const X=x+u*f-v*w,Z=z+v*f+u*w,l=lateral(X,Z);return abs(l)<=tope||abs(l)<abs(lateral(x-u*s*PASO+u*f-v*w,z-v*s*PASO+v*f+u*w))})
 }
 const {x,z,a}=q
 let s=1,avance=0
 // Ángulo que falta para quedar de regreso, girando siempre a la izquierda.
 let falta=a-atan2(-eje.u,eje.v);falta=((falta%(2*PI))+2*PI)%(2*PI)
 if(falta<PI*.5||falta>PI*1.3)return null
 const poses=[],girar=([x,z,a],s)=>{
  const A=a-PASO/RADIO/2,b=a-PASO/RADIO,g=s*PASO
  return [x-sin(a)*EJE+sin(A)*g+sin(b)*EJE,z+cos(a)*EJE-cos(A)*g-cos(b)*EJE,b,s]
 }
 // De frente hasta quedar de regreso, si la calle da el ancho.
 const cerrar=(p,falta)=>{const l=[];for(;falta>.001;falta-=PASO/RADIO){p=girar(p,1);if(!libre(...p))return null;l.push(p)}return l}
 let p=[x,z,a,1],listo=false
 for(let tandas=0,pasos=0;tandas<11&&pasos<400;pasos++){
  const fin=(s<0||!poses.length)&&cerrar(p,falta)
  if(fin){poses.push(...fin);listo=true;break}
  const n=girar(p,s)
  if(falta<.03)return null
  if(!libre(...n)){if(poses.at(-1)?.[3]!==s)return null;s=-s;tandas++;continue}
  p=n;falta-=PASO/RADIO;poses.push(p)
 }
 if(!listo)return null
 for(const [x,z,a] of poses)avance=max(avance,(x+sin(a)*(L-C)-q.x)*eje.u+(z-cos(a)*(L-C)-q.z)*eje.v)
 return {poses,avance}
}
/** Punto de la ruta de regreso más próximo a la última pose: {d,lado}, con lado a la derecha del carril. */
export function empalme(posicion,r,[x,z]){
 let mejor=null,menor=Infinity
 for(let d=0;d<Math.min(r.l-1,90);d+=.25){
  const [X,Z,A]=posicion(r,d),e=hypot(x-X,z-Z)
  if(e<menor){menor=e;mejor={d,lado:(x-X)*cos(A)+(z-Z)*sin(A),error:abs((x-X)*sin(A)-(z-Z)*cos(A))}}
 }
 return mejor&&menor<3.5&&mejor.error<.5?mejor:null
}

// Turno en las esquinas sin semáforo: entra quien no se cruza con otro que ya va adentro y cabe completo al otro lado.
// r.paso={desde,hasta,s}: el cruce que tiene por delante o en curso; r.turno, si ya le toca.
const brazos=n=>n.brazos??=new Set([...n.salidas.map(s=>s.b),...n.entradas.map(s=>s.a)]).size
const BOCA=7.6,CERCA=2.7,LARGA=12
function muestras(posicion,r,a,b){
 const l=[]
 for(let d=max(a,r.pasos[0].inicio);d<=b&&d<r.l;d+=1.6){const [x,z,g,h]=posicion(r,d);l.push([x,z,g,h])}
 return l
}
// Lo que ocupan dos carros según el ángulo entre ellos: girados necesitan casi un metro más que derechos.
const tocan=(x,z,a,X,Z,g)=>{
 const dx=X-x,dz=Z-z,c=abs(cos(g-a)),s=abs(sin(g-a))
 return abs(dx*cos(a)+dz*sin(a))<1.01*(1+c)+2.24*s&&abs(dx*sin(a)-dz*cos(a))<2.26*(1+c)+s
}
const cruza=(x,z,a,X,Z,g,cerca)=>cos(a-g)<-.85?tocan(x,z,a,X,Z,g):hypot(X-x,Z-z)<cerca
const chocan=(A,B)=>A.some(([x,z,a,h])=>B.some(([X,Z,g,H])=>abs(h-H)<2.4&&cruza(x,z,a,X,Z,g,CERCA)))
// Si por ese recorrido se le pega a un carro que está quieto.
const roza=(A,o)=>A.some(([x,z,a])=>tocan(x,z,a,o.x,o.z,o.a))
// En qué carril entra: el corrimiento respecto al eje de la calle.
const orillaDe=(posicion,r)=>{const {s}=r.paso,[x,z]=posicion(r,max(r.pasos[0].inicio,r.paso.desde));return (x-s.a.x)*s.v-(z-s.a.z)*s.u}
// En una ciega se guarda más distancia: el de adelante va a necesitar espacio para devolverse.
function enCiega(q,r,circulando){
 if(r.siguiente||r.corredor||r.l-r.d>60||borde(r.pasos.at(-1).s.b))return Infinity
 const u=sin(q.a),v=-cos(q.a);let tope=Infinity
 for(const o of circulando.keys()){
  const dx=o.x-q.x,dz=o.z-q.z,f=dx*u+dz*v
  if(o!==q&&f>0&&f<24&&abs(dx*v-dz*u)<2.2&&cos(o.a-q.a)>.5)tope=Math.min(tope,max(0,f-10.5))
 }
 return tope
}
/** Velocidad máxima por el turno de la próxima esquina y la distancia en las ciegas. */
export const turno=(q,r,circulando,...l)=>Math.min(esquina(q,r,circulando,...l),enCiega(q,r,circulando))
// Con una orilla parqueada, los dos sentidos se reparten lo que queda.
const angosta=s=>s.angosta??=s.carril<1||s.b.salidas.some(t=>t.b===s.a&&t.carril<1)
// Dos calzadas que se juntan en punta: se espera donde ya caben las dos, no en la punta, que tapa la salida.
const punta=s=>{
 if(s.punta===undefined){
  s.punta=0
  if(s.unico)for(const t of s.b.salidas)if(t.b!==s.a&&t.u*s.u+t.v*s.v<-.85)s.punta=max(s.punta,min(6,2.1/max(.1,abs(t.u*s.v-t.v*s.u))+2.24-BOCA))
 }
 return s.punta
}
function buscarPaso(r,extra){
 if(r.paso&&r.d>r.paso.hasta)r.paso=null
 if(!r.paso){
  r.turno=false;r.espera=0
  for(let k=r.i+1;k<r.pasos.length;k++){
   const {s,inicio}=r.pasos[k]
   if(inicio>r.d+34)return null
   const t=r.pasos[k-1].s
   // También en los codos cerrados: con carros parqueados no caben dos a la vez.
   if(brazos(s.a)<3&&t.u*s.u+t.v*s.v>.45||s.nivelRuta||s.subterraneo!==undefined)continue
   // Dos esquinas pegadas se pasan de una vez: en medio no cabe nadie esperando.
   let hasta=inicio+BOCA+extra
   for(let j=k+1;j<r.pasos.length&&r.pasos[j].inicio<min(hasta+BOCA+1,inicio+24);j++)if(brazos(r.pasos[j].s.a)>2)hasta=r.pasos[j].inicio+BOCA+extra
   // Con la orilla parqueada se va por el centro: esperar más atrás, sin tapar la salida.
   r.paso={desde:inicio-BOCA-extra-(!t.unico&&(angosta(t)||t.u*s.u+t.v*s.v<-.4)?3.2:punta(t)),hasta,s:t,sale:inicio};break
  }
 }
 return r.paso
}
/** Motos y bicis: con un carro en su turno que se les cruza, esperan en la misma línea. */
export function turnoLigero(q,r,circulando,posicion){
 r.d=q.d
 const p=buscarPaso(r,0)
 if(!p)return Infinity
 const falta=p.desde-r.d
 if(falta>12||falta<-1.5||p.s.tipo>1||q.hastaRojo<40)return Infinity
 if(!((r.veces=(r.veces||0)+1)%5)||r.cede===undefined){
  const mia=muestras(posicion,r,p.desde,p.hasta)
  r.cede=false
  for(const [o,b] of circulando)if(b.turno&&b.paso&&b.parado<6&&abs(o.x-q.x)<48&&abs(o.z-q.z)<48&&cos(o.a-q.a)<.7&&chocan(mia,muestras(posicion,b,b.d,b.paso.hasta))){r.cede=true;break}
 }
 return r.cede?max(0,falta*1.7):Infinity
}
function esquina(q,r,circulando,posicion,extra,dt){
 const p=buscarPaso(r,extra)
 if(!p)return Infinity
 const falta=p.desde-r.d
 if(r.turno)return Infinity
 // Con la avenida va la preferencia. Al que lo cogió adentro no se le para.
 if(r.d>p.sale-BOCA-extra+1.5||p.s.tipo>1){if(falta<14)r.turno=true;return Infinity}
 if(q.hastaRojo<40){r.espera=0;return Infinity}
 if(falta>max(3,r.v*r.v/9+2))return Infinity
 if(r.v<.5)r.espera+=dt
 if((r.mirar=(r.mirar??0)-dt)<=0){
  r.mirar=.1
  const mia=muestras(posicion,r,p.desde,p.hasta),sigue=muestras(posicion,r,p.sale+2,p.hasta+3)
  let libre=true
  for(const [o,b] of circulando){
   if(o===q||abs(o.x-q.x)>48||abs(o.z-q.z)>48||abs((o.nivel||0)-(q.nivel||0))>2.4)continue
   // Si al otro lado hay alguien quieto, esperar afuera.
   if(b.v<.8&&r.espera<LARGA&&sigue.some(([x,z,a])=>hypot(x-o.x,z-o.z)<3&&cos(a-o.a)>.3)){libre=false;break}
   const misma=b.paso&&b.paso.s.a.x===p.s.a.x&&b.paso.s.a.z===p.s.a.z&&b.paso.s.b.x===p.s.b.x&&b.paso.s.b.z===p.s.b.z
   if(!b.paso)continue
   // Dos en paralelo no entran juntos a una cuadra donde sólo cabe uno.
   if(misma&&(!b.turno||abs(orillaDe(posicion,r)-orillaDe(posicion,b))<1.2))continue
   // Con una orilla parqueada, el que espera puede tapar la salida: ese pasa primero.
   if(!b.turno&&b.v<.8&&b.paso.desde-b.d<4&&r.espera<25&&roza(mia,o)){libre=false;break}
   if(!b.turno&&!(b.espera>r.espera+3&&b.v<.5))continue
   // Tras un buen rato basta con que no esté atravesado: pudo quedarse esperando a otro.
   if(b.turno?chocan(mia,muestras(posicion,b,b.d-2,r.espera<LARGA?b.paso.hasta:b.d+6))&&
    // Al que viene detrás no se le espera: no puede pasar hasta que uno salga.
    !(roza(muestras(posicion,b,b.d+2,b.paso.hasta),q)&&!roza(mia,o)):r.espera<12&&(s=>chocan(mia,s)&&!roza(s,q))(muestras(posicion,b,b.paso.desde,b.paso.hasta))){libre=false;break}
  }
  if(libre){r.turno=true;return Infinity}
 }
 // Los de atrás hacen fila, no lo adelantan.
 if(falta<4)q.enFila=true
 return falta<.05?0:Math.min(Math.sqrt(9*falta),falta*1.7)
}
// Trompa con trompa dentro del cruce: el que tiene campo atrás retrocede, espera ahí y deja salir al otro.
export function retirada(q,r,circulando,posicion,libre){
 if(!r.paso||r.parado<4||r.reversa||r.maniobra)return null
 const mia=muestras(posicion,r,r.d+.5,r.d+5)
 for(const [o,b] of circulando){
  if(o===q||b.parado<3||b.reversa||abs(o.x-q.x)>9||abs(o.z-q.z)>9||!roza(mia,o)||!roza(muestras(posicion,b,b.d+.5,b.d+5),q))continue
  const suya=muestras(posicion,b,b.d,b.d+13)
  for(const m of [3.5,5,7,9]){
   const d=r.d-m
   if(d<r.pasos[0].inicio+1)break
   const [x,z,a]=posicion(r,d)
   if(roza(suya,{x,z,a}))continue
   if(!libre(d))break
   r.paso.desde=d;r.turno=false;r.espera=0
   return {d,retorno:{}}
  }
 }
 return null
}
// Donde termina lo cargado la calle puede seguir en la cuadra vecina: ahí nadie se devuelve.
const borde=n=>[n.x,n.z+115].some(v=>abs(((v%256)+256)%256-128)<1.5)
// Al fondo de una ciega el carro se devuelve. Los que hacen fila detrás no esperan: dan la vuelta donde están.
export function devolverse(q,r,p,dt,{circulando,salidas,ruta,posicion,pasoLibre,mover}){
 let w=r.vuelta
 if(!w){
  const falta=r.l-r.d,{s}=r.pasos[r.i]
  if(falta>45||r.v>3||falta>7&&(r.parado<1.5||q.enFila)||(r.pensar=(r.pensar??0)-dt)>0)return false
  r.pensar=.4
  if(borde(r.pasos.at(-1).s.b)||s.nivelRuta||s.subterraneo!==undefined)return false
  const t=salidas(s).find(t=>t.b.x===s.a.x&&t.b.z===s.a.z&&!t.nivelRuta)
  const m=t&&mediaVuelta(q,{x:s.a.x,z:s.a.z,u:s.u,v:s.v},s.ancho)
  if(!m||falta<m.avance-(r.parado>2?3:1))return false
  for(const [o,b] of circulando){
   const d=hypot(o.x-q.x,o.z-q.z)
   if(o!==q&&(b.vuelta&&d<14||d<16&&b.v>1&&cos(o.a-q.a)<-.5))return false
  }
  const regreso=ruta(t,0,r.semilla+1),e=empalme(posicion,regreso,m.poses.at(-1))
  if(!e||m.poses.some(([x,z,a],i)=>i%3===2&&!pasoLibre(q,p,x,z,a,q.nivel)))return false
  w=r.vuelta={poses:m.poses,k:0,regreso,e,pausa:0}
 }
 const i=Math.floor(w.k),a=w.poses[i],b=w.poses[i+1]
 if(!b){
  const {pasos,l,i,siguiente,usados}=w.regreso
  Object.assign(r,{pasos,l,i,siguiente,usados,d:w.e.d,orilla:w.e.lado,finCarril:undefined,maniobra:null,explorar:0,decidido:-1,suelto:-1,parado:0,v:1.8,vuelta:null,paso:null})
  return true
 }
 r.v=Math.min(2.4,r.v+dt*2)
 // Entre el cambio y la reversa el carro se detiene un momento.
 if(a[3]!==b[3]&&w.pausa<.35){w.pausa+=dt;r.v=q.marcha=0;return true}
 if(a[3]===b[3])w.pausa=0
 const k=Math.min(w.poses.length-1,w.k+dt*r.v/.15),j=Math.floor(k),c=w.poses[j],e=w.poses[j+1]??c,f=k-j
 const [x,z,g]=c.map((n,o)=>n+(e[o]-n)*f)
 if(r.parado>6)w.roce=w.k+14
 if(!pasoLibre(q,p,x,z,g,q.nivel,w.k<(w.roce??-1))){r.v=q.marcha=0;r.parado+=dt;return true}
 w.k=k;r.parado=0;mover(q,x,z,g);q.marcha=c[3]*r.v
 return true
}
