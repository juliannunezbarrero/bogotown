// La gente de TransMilenio: espera en los vagones, camina entre torniquetes y
// puertas, baja y sube de los buses y viaja en ellos. Aquí solo hay reglas y
// posiciones; el dibujo está en figurasTM.js, el plano a pie en pasosTM.js y el
// camino entre la boca y la ciudad en afueraTM.js.
//
//   const gente=pasajerosTM(T,scene,altura,{puente}),abordo=ocupantesBus(gente)
//   abordo.actualizar(p,dt,buses,hora)          // después de mover los buses
//   gente.actualizar(p,dt,detenidos,hora,calle) // simula y dibuja a todos
//
// detenidos: [{id,pieza,lado,x,z,a,b?,abierta,resta?,bus?}]. `bus` es el vehículo
// (con él, quien sube queda de ocupante); `resta`, los segundos de puerta abierta.
// puente: pasarelas(...), para pisar los tableros. calle: {vehiculos:[{lista,tm}],
// peatones,conduce}, lo que mira quien va por la acera o espera para cruzar.
import {cotaPiso,contiene,estacionesTM,piezaEn} from './pisoTM.js'
import {ANDA,CICLO,FILAS_GENTE,POSE,faseTimon,figurasTM} from './figurasTM.js'
import {PUENTE,afueraTM,extensionTM} from './afueraTM.js'
import {aforoTM,azar,planoCompleto,planoTM} from './pasosTM.js'
import {puertasBus} from './articulado.js'
import {mobile} from './telefono.js'
import {PISO_BUS,conductorBus,puestosBus} from './interiorArticulado.js'
const {abs,atan2,cos,exp,floor,hypot,max,min,sin,sqrt,PI}=Math
const giro=a=>atan2(sin(a),cos(a))
export const SEPARA=.40
const ESPERA=1,CAMINA=2,SUBE=3,BORDO=4,OCUPA=5,BAJA=6,SALE=7,SEVA=8,ALISTA=9,ARTISTA=11
const RADIO=130,CUPO=58,CUPO_FUERA=54,CUPO_BUS=80,PASILLO=-.3
const lineal=h=>[h>>16,h>>8&255,h&255].map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4})
const tela=(l,k=1)=>l.map(h=>[...lineal(h).map(v=>v*k),1])
// Ropa de clima frío: mandan negro, gris y azul; los colores vivos son pocos.
const ARRIBA=tela([0x23252a,0x23252a,0x2c2f36,0x3c4148,0x54585e,0x7a7d80,0x27324a,0x2f4368,0x1f3b36,0x47503a,0x5a2730,0x7a2f33,0x6b4e36,0x9c8a6c,0xb9b2a4,0xcfcac0,0x3f6480,0x8a6a2e,0x74445e])
const ABAJO=tela([0x1f2125,0x25272c,0x2b3547,0x2f3d55,0x34486a,0x4a6186,0x6d86a6,0x3b3d42,0x5a5a58,0x5d4b38,0x82735a])
const BOLSOS=[0x2a2c31,0x26314a,0x3a3d42,0x3a1d22,0x24382f,0x3f4652,0x5a4632].map(lineal)
const PROPIO=[0,0,0,0]

// Personas en espera a una hora, sin tocar la escena: [{x,y,z,a,pieza,tipo}].
const planos=new WeakMap()
export function plazasTM(e,altura,hora=.5){
 let c=planos.get(e);if(!c||c.altura!==altura)planos.set(e,c={altura,plano:planoCompleto(e,altura,false)})
 return repartir(c.plano,Math.round(aforoTM(e,hora)*.87)).map(q=>({x:q.x,y:q.y,z:q.z,a:q.a,pieza:q.pieza,tipo:q.tipo}))
}
function repartir(plano,n,p){
 const r=azar(plano.e.id*31+7),l=[]
 // Con jugador, se llenan primero los vagones de su lado.
 const nota=i=>{const q=plano.lugares[i];return q.gana*(1+1.4*exp(-hypot(q.x-p.x,q.z-p.z)/70))}
 let orden=plano.orden
 if(p){const v=new Map(orden.map(i=>[i,nota(i)]));orden=[...orden].sort((a,b)=>v.get(b)-v.get(a))}
 for(let vuelta=0;vuelta<3&&l.length<n;vuelta++)for(const i of orden){
  const q=plano.lugares[i]
  if(l.length>=n)break
  if(!q.apartado&&r()<.72){q.apartado=true;l.push(q)}
 }
 for(const q of l)q.apartado=false
 return l
}

export function pasajerosTM(T,scene,altura,opciones={}){
 const movil=opciones.movil??mobile
 const figuras=opciones.figuras??figurasTM(T,scene,{movil,...opciones.dibujo})
 const r=azar(opciones.semilla??20261221),K=figuras.claves.length
 const activas=[],libres=[],todas=[],buses=new Map(),cand=[],lista=[]
 const cuenta={suben:0,bajan:0,vuelven:0}
 const jugador={x:1e9,z:1e9,u:0,v:-1,vx:0,vz:0}
 let hora=.5,reloj=0,llegada=0,cuadros=0,ms=0,peorMs=0,corte=RADIO,corteFuera=RADIO,dibuja=0,cercanos=0
 const cupo=movil?30:CUPO,cupoFuera=movil?22:CUPO_FUERA,cupoBus=movil?24:CUPO_BUS
 // ---- Personas ---------------------------------------------------------------
 function nacer(){
  let q=libres.pop()
  if(!q){q={id:todas.length};todas.push(q)}
  const mayor=r()<.22,w=[1,1,1,1,.55,.5];let s=r()*w.slice(0,K).reduce((a,b)=>a+b,0),m=0
  while(m<K-1&&(s-=w[m])>0)m++
  Object.assign(q,{vivo:true,m,x:0,y:0,z:0,a:0,pend:0,lado:0,pose:0,fase:r(),antes:0,faseAntes:0,cambio:1,cabeza:0,mira:0,vistazo:r()*4,
   escala:.955+.085*r(),ancho:.965+.075*r(),alfa:1,borde:1,brillo:.93+.14*r(),
   sup:r()<.16?PROPIO:ARRIBA[floor(r()*ARRIBA.length)],inf:r()<.2?PROPIO:ABAJO[floor(r()*ABAJO.length)],
   morral:r()<.36,bolso:BOLSOS[floor(r()*BOLSOS.length)],celular:r()<.42,curioso:r()<.55,ritmo:.85+.3*r(),
   estado:0,st:null,lugar:null,ruta:null,i:0,fin:0,v:0,vel:(1.12+.3*r())*(mayor?.86:1),t:0,traba:0,meta:null,pieza:null,dx:0,dz:0,
   bus:null,puesto:null,puerta:null,robado:false,seBaja:false,paso:0,tramo:null,marco:null,lx:0,ly:0,lz:0,enLista:q.enLista||false,d2:0,
   revisa:0,afuera:false,activo:false,R:null,s:0,l:0,g:1,seg:0,par:null,boca:-1})
  return q
 }
 const quitar=(l,q)=>{const i=l.indexOf(q);if(i>=0){l[i]=l.at(-1);l.pop()}}
 function morir(q){
  if(!q.vivo)return
  q.vivo=false;soltar(q)
  if(q.puesto){q.puesto.quien=null;q.puesto=null}
  if(q.bus){const l=q.bus.gente,i=l.indexOf(q);if(i>=0)l.splice(i,1);q.bus=null}
  if(q.st){quitar(q.afuera?q.st.fuera:q.st.gente,q);q.st=null}
  q.marco=q.par=null;q.activo=false;if(!q.enLista)libres.push(q)
 }
 const soltar=q=>{if(q.lugar){q.banca=q.lugar.tipo===2;if(q.lugar.quien===q)q.lugar.quien=null;q.lugar=null}}
 const apartar=(q,l)=>{soltar(q);q.lugar=l;l.quien=q}
 function posar(q,p){if(q.pose===p)return;q.antes=q.pose;q.faseAntes=q.fase;q.pose=p;q.cambio=0;q.fase=p>=ANDA?.04:r()}
 function poseQuieta(q){
  if(q.lugar?.tipo===1)return q.celular?POSE.recostadoCelular:POSE.recostado
  if(q.lugar?.tipo===2)return q.celular?POSE.sentadoCelular:POSE.sentado
  const k=r()
  if(q.celular&&k<.72)return POSE.celular
  if(q.morral&&k>.7)return POSE.correa
  return [POSE.izquierda,POSE.derecha,POSE.cruzados,POSE.bolsillos,POSE.parado,POSE.izquierda,POSE.derecha][floor(r()*7)]
 }
 const poseMarcha=q=>q.celular&&q.id%3===0?POSE.marchaCelular:POSE.marcha
 function animar(q,dt){
  if(q.pose>=ANDA)q.fase=(q.fase+q.v*dt/((figuras.modelos[q.m]?.zancada??1.3)*q.escala))%1
  else q.fase=(q.fase+dt/CICLO*q.ritmo)%1
  if(q.cambio<1)q.cambio=min(1,q.cambio+dt/.42)
  if((q.vistazo-=dt)<0){q.vistazo=1.5+5*r();q.mira=r()<.4?0:(r()-.5)*1.3}
  let meta=q.pose===POSE.celular||q.pose===POSE.sentadoCelular||q.pose===POSE.recostadoCelular||q.pose===POSE.marchaCelular?q.mira*.15:q.mira
  if(q.d2<6.5&&!q.marco&&(q.curioso||q.d2<1.1)){const g=giro(atan2(jugador.x-q.x,jugador.z-q.z)-q.a);if(abs(g)<1.9)meta=max(-1.1,min(1.1,g))}
  q.cabeza+=(meta-q.cabeza)*min(1,dt*4)
 }
 // Cota del piso y pendiente de la planta en la posición actual.
 function asentar(q,pendiente){
  const e=q.st.e
  if(!q.pieza||!contiene(q.pieza.puntos,q.x,q.z))q.pieza=piezaEn(e,q.x,q.z)??q.pieza
  if(!q.pieza)return
  q.y=cotaPiso(e,q.pieza,q.x,q.z,altura)
  if(pendiente){
   const u=sin(q.a),v=cos(q.a),c=(x,z)=>cotaPiso(e,q.pieza,x,z,altura)-q.y
   q.pend=max(-.16,min(.16,c(q.x+u*.35,q.z+v*.35)/.35));q.lado=max(-.16,min(.16,c(q.x+v*.2,q.z-u*.2)/.2))
  }
 }
 // ---- Pasos ------------------------------------------------------------------
 const vecinos=[],ABANICO=[0,-.3,.3,-.62,.62,-.95,.95,-1.35,1.35,-1.9,1.9]
 // Quién anda cerca se busca en toda la estación unas ocho veces por segundo;
 // entre una y otra basta la lista corta de cada persona.
 function rodear(q){
  const l=q.veci??=[]
  if(reloj>=q.revisa||reloj<q.revisa-.2){
   q.revisa=reloj+.12;l.length=0
   for(const o of q.st.gente)if(o!==q&&!o.marco){const x=o.x-q.x,z=o.z-q.z;if(x*x+z*z<5.8)l.push(o)}
  }
  vecinos.length=0
  for(const o of l)if(o.st===q.st&&!o.afuera&&!o.marco){const x=o.x-q.x,z=o.z-q.z;if(x*x+z*z<3.4)vecinos.push(o)}
  for(const o of q.st.puerta){const x=o.x-q.x,z=o.z-q.z;if(x*x+z*z<3.4)vecinos.push(o)}
 }
 function choca(q,x,z,margen){
  for(const o of vecinos){const d=hypot(o.x-x,o.z-z);if(d<margen&&d<hypot(o.x-q.x,o.z-q.z)-1e-6)return true}
  const d=hypot(jugador.x-x,jugador.z-z)
  return d<.58&&d<hypot(jugador.x-q.x,jugador.z-q.z)
 }
 // Un paso hacia (X,Z) sin tocar a nadie. suelo<0 permite arrimarse a un muro;
 // recto anula el rodeo (torniquete y vano). Devuelve la distancia restante.
 function mover(q,X,Z,dt,{suelo=-.06,recto=false,separa=SEPARA}={}){
  const dx=X-q.x,dz=Z-q.z,d=hypot(dx,dz)
  if(d<.004)return 0
  const plano=q.st.plano,meta=q.vel*(q.estado===SUBE?1.2:1)*min(1,.3+d*1.6),v=min(meta,q.v+dt*2.6),s=min(d,v*dt),rumbo=atan2(dx,dz)
  rodear(q)
  const aqui=recto?1:min(suelo,plano.holgura(q.x,q.z))-.002
  let mejor=9,g=0,ok=false
  for(const k of recto?[0]:ABANICO){
   if(abs(k)>=mejor)break
   const u=sin(rumbo+k),w=cos(rumbo+k),x=q.x+u*s,z=q.z+w*s
   if(choca(q,x,z,separa)||!recto&&(plano.holgura(x,z)<aqui||!plano.dentro(x,z)))continue
   // Mirada corta al frente: preferir el lado por donde se puede seguir.
   const l=min(d,.55),a=q.x+u*l,b=q.z+w*l
   const c=abs(k)+(recto?0:(choca(q,a,b,separa+.04)?.7:0)+(plano.holgura(a,b)<suelo?.8:0))
   if(c<mejor){mejor=c;g=k;ok=true}
  }
  if(!ok){q.v=max(0,q.v-dt*5);q.traba+=dt;return d}
  q.v=v;q.traba=max(0,q.traba-dt*.5)
  const h=rumbo+g;q.x+=sin(h)*s;q.z+=cos(h)*s
  if(d>.08)q.a+=giro(h-q.a)*min(1,dt*8)
  return hypot(X-q.x,Z-q.z)
 }
 // Sigue la ruta por el plano: apunta lo más lejos que ve en línea recta.
 function seguir(q,dt){
  const R=q.ruta,plano=q.st.plano,n=R.length/3
  if(q.i>=n)return true
  const tipo=R[q.i*3+2]
  if(tipo===2){ // dentro del torniquete: derecho y sin rodeos
   if(mover(q,R[q.i*3],R[q.i*3+1],dt,{recto:true,separa:.42})<.1)q.i++
   return false
  }
  if((q.t-=dt)<0||q.meta===null){
   q.t=q.d2>1600?.5:.22;let k=q.i
   const tope=min(n-1,q.i+11);let ultimo=q.i
   for(let j=q.i;j<=tope;j++){ultimo=j;if(R[j*3+2])break}
   for(k=ultimo;k>q.i;k--)if(plano.recto(q.x,q.z,R[k*3],R[k*3+1],.02)||k===q.i+1&&plano.recto(q.x,q.z,R[k*3],R[k*3+1],-.1))break
   q.i=k;q.meta=k
  }
  const x=R[q.i*3],z=R[q.i*3+1],boca=R[q.i*3+2]
  if(boca){
   // Fila para el torniquete: quien llega de segundo espera a un paso del primero.
   const mia=hypot(x-q.x,z-q.z)
   if(mia<3.4&&mia>.12)for(const o of q.st.gente)if(o!==q&&o.estado===CAMINA&&o.ruta&&o.ruta[o.i*3+2]===boca&&abs(o.ruta[o.i*3]-x)<.1&&abs(o.ruta[o.i*3+1]-z)<.1){
    const suya=hypot(o.x-x,o.z-z)
    if((suya<mia||suya===mia&&o.id<q.id)&&hypot(o.x-q.x,o.z-q.z)<.72){q.v=max(0,q.v-dt*5);return false}
   }
  }
  let d=mover(q,x,z,dt)
  if(boca){
   // Si lo empujaron más allá de la entrada, no se devuelve a buscarla.
   const u=(R[q.i*3+3]-x)/2.1,w=(R[q.i*3+4]-z)/2.1,a=(q.x-x)*u+(q.z-z)*w
   if(a>.1&&a<1.6&&abs((q.x-x)*w-(q.z-z)*u)<.4)d=0
   // Pasar la tarjeta al entrar; salir es de largo. Uno a la vez.
   if(d<.12){
    const X=R[q.i*3+3],Z=R[q.i*3+4]
    for(const o of q.st.gente)if(o!==q&&o.ruta&&o.estado===CAMINA&&o.ruta[o.i*3+2]===2&&hypot(o.ruta[o.i*3]-X,o.ruta[o.i*3+1]-Z)<2.3&&hypot((o.x-x-X+x),(o.z-Z))<2.4&&abs((o.x-x)*(Z-z)-(o.z-z)*(X-x))/2.1<.5){q.v=0;return false}
    q.paso+=dt;q.v=max(0,q.v-dt*4)
    if(q.paso>(boca===1?.55:.12)){if(boca!==2)oido((x+R[q.i*3+3])/2,(z+R[q.i*3+4])/2,boca===1);q.paso=0;q.i++;q.meta=null}
   }
  }else if(d<.3){q.i++;q.meta=null}
  return false
 }
 // Pasos por el torniquete de este cuadro, para sonidosTM.js.
 const tarjetas=[]
 function oido(x,z,entra){if(tarjetas.length<6)tarjetas.push({x,z,entra})}
 function trazar(q,destino){
  const {plano}=q.st,A=celdaDe(plano,q.x,q.z),ruta=plano.camino(A,destino,r)
  if(!ruta)return false
  q.ruta=ruta;q.i=0;q.meta=null;q.t=0;q.paso=0;q.traba=0;q.estado=CAMINA
  if(q.pose<ANDA)posar(q,poseMarcha(q))
  return true
 }
 function celdaDe(plano,x,z){
  const c=plano.celda(x,z);if(c>=0&&plano.zona[c]>=0)return c
  let mejor=-1,dm=1e9
  for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const k=c+j*plano.n+i;if(k<0||k>=plano.total||plano.zona[k]<0)continue;const d=hypot(plano.cx(k)-x,plano.cz(k)-z);if(d<dm){dm=d;mejor=k}}
  return mejor
 }
 const LUGAR=1,BOCA=2
 function irALugar(q,l){
  const antes=q.lugar;q.fin=LUGAR
  if(l.k<0||!trazar(q,l.k))return false
  if(antes){antes.quien=null;q.banca=antes.tipo===2}
  q.lugar=l;l.quien=q;return true
 }
 function irASalida(q,boca=-1){
  const {plano}=q.st,c=celdaDe(plano,q.x,q.z);if(c<0)return false
  let l=plano.bocas.filter(b=>b.zona===plano.zona[c]);if(!l.length)return false
  // Por donde se llega a la calle, si se puede.
  const calle=l.filter(b=>q.st.porBoca?.has(b.i));if(calle.length)l=calle
  l.sort((a,b)=>hypot(a.x-q.x,a.z-q.z)-hypot(b.x-q.x,b.z-q.z))
  // Con una boca pedida, por esa o por ninguna: puede dar a otra plataforma.
  const b=boca<0?l[l.length>1&&r()<.3?1:0]:l.find(b=>b.i===boca)
  if(!b)return false
  if(!trazar(q,b.k))return false
  soltar(q);q.fin=BOCA;q.boca=b.i;return true
 }
 function buscarLugar(st,zona,cerca=null,lejosDe=null){
  const {plano}=st,l=plano.lugares;let mejor=null,nota=-1
  for(let i=0;i<26;i++){
   // Sorteo cargado hacia los sitios más buscados: arma grupos frente a las puertas.
   const q=l[plano.orden[floor(r()**1.7*l.length)]]
   if(q.quien||q.zona!==zona||q.k<0)continue
   let n=q.gana+.25*r()
   if(cerca)n-=hypot(q.x-cerca.x,q.z-cerca.z)*(cerca.peso??.012)
   if(lejosDe&&hypot(q.x-lejosDe.x,q.z-lejosDe.z)<9)n-=1
   if(n>nota){nota=n;mejor=q}
  }
  return mejor
 }
 function colocar(q,l){ // solo fuera de la vista
  apartar(q,l);q.x=l.x;q.z=l.z;q.y=l.y;q.a=l.a;q.pieza=q.st.e.piezas[l.pieza];q.estado=ESPERA;q.v=0;q.t=4+20*r()
  q.pose=poseQuieta(q);q.cambio=1;asentar(q,true)
 }
 const oculto=(x,z)=>{const u=x-jugador.x,v=z-jugador.z,d=u*u+v*v;return d>9000||d>200&&u*jugador.u+v*jugador.v<-4}
 // ---- De la calle a la estación --------------------------------------------------
 const afuera=afueraTM({r,altura,puente:opciones.puente,revision:opciones.revision,jugador,nacer,morir,posar,poseMarcha,poseQuieta,animar,entrar:deLaCalle,movil,ANDA,CELULAR:POSE.celular})
 function deLaCalle(st,q){
  const boca=q.g>0?q.R.hasta:q.R.boca,b=st.plano.bocas.find(b=>b.i===boca)
  quitar(st.fuera,q);q.afuera=q.activo=false;q.par=null;q.lado=0;q.revisa=0;q.boca=boca;entrar(st,q);q.pieza=st.e.piezas[b.pieza]
  const l=buscarLugar(st,b.zona,r()<.6?jugador:null)??st.plano.lugares.find(l=>!l.quien&&l.zona===b.zona&&l.k>=0)
  if(l&&irALugar(q,l))return
  // Sin un sitio libre se devuelve por el mismo camino.
  quitar(st.gente,q);if(!afuera.sacar(st,q,boca)){st.gente.push(q);q.estado=SEVA}
 }
 // ---- Estación ---------------------------------------------------------------
 // Los vecinos se enteran de inmediato de quien llega.
 function entrar(st,q){q.st=st;for(const o of st.gente)if(abs(o.x-q.x)<3&&abs(o.z-q.z)<3)o.revisa=0;st.gente.push(q);return q}
 function* preparar(st){
  st.plano=yield* planoTM(st.e,altura);yield
  const n=aforoTM(st.e,hora),sitios=repartir(st.plano,Math.round(n*.87),jugador);yield
  for(const [i,l] of sitios.entries()){if(!l.quien)colocar(entrar(st,nacer()),l);if(i%10===9)yield}
  // Caminantes ya repartidos por sus rutas.
  const plano=st.plano
  for(let i=0,k=max(1,Math.round(n*.13));i<k;i++){
   if(i%2)yield
   const b=plano.bocas[floor(r()*plano.bocas.length)];if(!b)break
   const l=buscarLugar(st,b.zona);if(!l)continue
   const q=entrar(st,nacer());q.x=b.x;q.z=b.z;q.pieza=st.e.piezas[b.pieza]
   const sale=r()<.45
   if(sale){q.x=plano.cx(l.k);q.z=plano.cz(l.k);q.fin=BOCA;if(!trazar(q,b.k)){morir(q);continue}}
   else if(!irALugar(q,l)){morir(q);continue}
   // Punto de la ruta fuera de torniquetes y separado de los demás.
   const R=q.ruta,m=R.length/3;let puesto=false
   for(let j=0;j<8&&!puesto;j++){
    const h=floor(r()*m*.9)
    if(R[h*3+2]||h&&R[h*3-1])continue
    const x=R[h*3],z=R[h*3+1]
    if(st.gente.every(o=>o===q||hypot(o.x-x,o.z-z)>.6)&&plano.cajas.every(c=>hypot(c[0]-x,c[1]-z)>1.4)&&plano.holgura(x,z)>=0){q.x=x;q.z=z;q.i=h;puesto=true}
   }
   if(!puesto){morir(q);continue}
   q.v=q.vel;q.pose=poseMarcha(q);q.cambio=1;q.fase=r();q.a=atan2(R[min(m-1,q.i+2)*3]-q.x,R[min(m-1,q.i+2)*3+1]-q.z);asentar(q,true)
  }
  yield
  yield* afuera.preparar(st)
  // Al cargar o al llegar de un salto en el mapa, todos ya van por su camino.
  yield* afuera.poblar(st,hora,()=>reloj-llegada<6)
 }
 function pulso(st,dt){
  st.t-=dt;if(st.t>0)return
  const n=aforoTM(st.e,hora),{plano,gente}=st
  let quietos=0,andan=0
  for(const q of gente){if(q.estado===ESPERA)quietos++;else if(q.estado===CAMINA)andan++}
  // Paso de fondo: quien entra, quien sale y quien se cambia de puerta.
  st.t=max(.25,min(3,26/(n+6)))*(.6+.8*r())
  const falta=n*.87-quietos-gente.filter(q=>q.estado===CAMINA&&q.fin===LUGAR).length
  // Mantener también gente que se va: alguien que acababa de bajar y descansaba.
  if(st.pide>=0&&quietos>n*.4){
   const l=gente.filter(q=>q.estado===ESPERA&&q.lugar);let q=null
   for(let i=0;i<3&&l.length;i++){const o=l[floor(r()*l.length)];if(!q||o.d2>q.d2)q=o}
   if(q)irASalida(q,st.pide)
  }
  // Llena de más: que salgan los que sobran, sin esperar turno.
  if(falta< -n*(st.llena?.4:.12)&&st.porBoca.size){const q=gente[floor(r()*gente.length)];if(q?.estado===ESPERA&&q.lugar)irASalida(q);return}
  if(andan>=max(2,n*.24)+max(0,falta*.6))return
  const k=r()
  if(falta>0&&(k<.8||falta>n*.3)){
   const b=plano.bocas[floor(r()*plano.bocas.length)];if(!b||st.porBoca.has(b.i)&&!oculto(b.x,b.z))return
   if(gente.some(o=>hypot(o.x-b.x,o.z-b.z)<.8)||hypot(jugador.x-b.x,jugador.z-b.z)<1.3)return
   const l=buscarLugar(st,b.zona,r()<.75?jugador:null);if(!l)return
   const q=entrar(st,nacer());q.x=plano.cx(b.k);q.z=plano.cz(b.k);q.pieza=st.e.piezas[b.pieza];q.alfa=0
   if(!irALugar(q,l)){morir(q);return}
   q.a=atan2(q.ruta[min(3,q.ruta.length/3-1)*3]-q.x,q.ruta[min(3,q.ruta.length/3-1)*3+1]-q.z);asentar(q,true)
   return
  }
  // Alrededor del jugador debe sentirse el movimiento de la hora: alguien que
  // espera lejos y sin verse se pasa a un sitio cercano que tampoco se ve.
  const cerca=gente.filter(q=>q.estado===ESPERA&&q.d2<900).length
  if(cerca<min(34,3+n*.3)&&st.lejos<4){
   const q=gente.find(q=>q.estado===ESPERA&&q.lugar&&q.d2>3600&&oculto(q.x,q.z))
   if(q)for(let i=0;i<4;i++){
    const l=buscarLugar(st,q.lugar.zona,{x:jugador.x-jugador.u*20,z:jugador.z-jugador.v*20,peso:.06})
    if(l&&hypot(l.x-jugador.x,l.z-jugador.z)<45&&oculto(l.x,l.z)&&gente.every(o=>hypot(o.x-l.x,o.z-l.z)>.45)){colocar(q,l);st.t=min(st.t,.4);return}
   }
  }
  // Falta mucha gente lejos o a espaldas: completar sin que se vea.
  if(falta>n*.12)for(let i=0;i<4;i++){const l=buscarLugar(st,floor(r()*3));if(l&&oculto(l.x,l.z)&&gente.every(o=>hypot(o.x-l.x,o.z-l.z)>.45)){colocar(entrar(st,nacer()),l);break}}
  if(k>.62||falta< -n*.08){
   const q=gente[floor(r()*gente.length)];if(!q||q.estado!==ESPERA||!q.lugar)return
   if(falta<0||r()<.4)irASalida(q)
   else{const l=buscarLugar(st,q.lugar.zona,null,q);if(l)irALugar(q,l)}
  }
 }
 function vivir(st,dt){
  const {gente}=st
  for(let i=gente.length-1;i>=0;i--){
   const q=gente[i];if(!q)continue
   if(q.alfa<1&&q.estado!==SEVA)q.alfa=min(1,q.alfa+dt/.4)
   const e=q.estado
   if(e===ESPERA)esperar(q,dt)
   else if(e===CAMINA){
    if(seguir(q,dt))llegar(q,dt)
    if(q.vivo&&!q.afuera){if(q.banca&&st.plano.holgura(q.x,q.z)>0)q.banca=false;asentar(q,(cuadros+q.id)%9===0);if(q.traba>6)destrabar(q)}
   }else if(e===SUBE)subir(q,dt)
   else if(e===SALE)salir(q,dt)
   else if(e===SEVA){q.alfa-=dt/.35;if(q.alfa<=0){morir(q);continue}}
   if(!q.vivo||q.marco||q.afuera)continue
   // Quien queda quieto a mitad de camino descansa los pies.
   if(e!==ESPERA){const p=q.v<.12&&q.traba>.35?POSE.parado:q.v>.2&&q.pose<ANDA?poseMarcha(q):-1;if(p>=0)posar(q,p)}
   animar(q,dt)
  }
 }
 function llegar(q,dt){
  if(q.fin===BOCA){
   // Salen de a uno: se deja andar un paso al que acaba de cruzar la boca.
   if((q.paso+=dt)<3&&q.st.fuera.some(o=>o.s<1.6&&abs(o.x-q.x)<.6&&abs(o.z-q.z)<.6)){q.v=0;return}
   quitar(q.st.gente,q)
   if(!afuera.sacar(q.st,q,q.boca)){q.st.gente.push(q);q.estado=SEVA}
   return
  }
  const l=q.lugar;if(!l){if(!irASalida(q))q.estado=SEVA;return}
  // Último tramo: la silla queda dentro del mueble y se entra sin rodeos.
  const d=mover(q,l.x,l.z,dt,{suelo:-.12,recto:l.tipo===2&&hypot(l.x-q.x,l.z-q.z)<.9,separa:.375})
  if(d<.015){q.x=l.x;q.z=l.z;q.v=0;q.estado=ESPERA;q.ruta=null;q.t=5+22*r();q.pieza=q.st.e.piezas[l.pieza];posar(q,poseQuieta(q));asentar(q,true)}
 }
 function destrabar(q){
  q.traba=3
  if(q.ruta?.[q.i*3+2]===2)return // en el torniquete solo cabe esperar
  if(q.fin===LUGAR){const l=buscarLugar(q.st,q.lugar?.zona??0,null,null);if(l){if(irALugar(q,l))return}}
  if(oculto(q.x,q.z))q.estado=SEVA
  else if(q.ruta&&q.i<q.ruta.length/3){q.meta=null;q.t=0;for(let k=q.i;k>max(0,q.i-6);k--)if(!q.ruta[k*3+2])q.i=k}
 }
 function esperar(q,dt){
  const l=q.lugar
  if(l&&abs(giro(l.a-q.a))>.01)q.a+=max(-dt*2.6,min(dt*2.6,giro(l.a-q.a)))
  if((q.t-=dt)<0){q.t=9+26*r();if(!l)irASalida(q);else if(l.tipo===0)posar(q,poseQuieta(q))}
  // Se corre un poco si el jugador le pasa encima y vuelve cuando se aleja.
  if(l&&(q.d2<1.4||q.dx||q.dz)){
   const x=q.x-jugador.x,z=q.z-jugador.z,d=sqrt(x*x+z*z)||1,f=l.tipo===2?0:max(0,1-d)*.55
   const tx=f>0?max(-.34,min(.34,q.dx+x/d*f)):0,tz=f>0?max(-.34,min(.34,q.dz+z/d*f)):0,k=min(1,dt*(f>0?5:1.5))
   const nx=q.dx+(tx-q.dx)*k,nz=q.dz+(tz-q.dz)*k,X=l.x+nx,Z=l.z+nz
   rodear(q)
   if(!vecinos.some(o=>{const d=hypot(o.x-X,o.z-Z);return d<.4&&d<hypot(o.x-q.x,o.z-q.z)})&&q.st.plano.holgura(X,Z)>-.1){
    q.dx=abs(nx)<.002&&!f?0:nx;q.dz=abs(nz)<.002&&!f?0:nz;q.x=l.x+q.dx;q.z=l.z+q.dz;asentar(q,false)
   }
  }else if((cuadros+q.id)%240===0)asentar(q,true)
 }
 // ---- Buses en la puerta -------------------------------------------------------
 // Cuerpos del articulado: matrices en el mundo del frente y de la cola.
 const sintetica=(x,y,z,a)=>{const c=cos(a),s=sin(a);return [c,0,s,0,0,1,0,0,-s,0,c,0,x,y,z,1]}
 function marcos(b){
  const v=b.bus,g=v.modelo?.grupo??v.grupo
  if(g){
   // Matrices locales: la del mundo es la del cuadro anterior y dejaría a la
   // gente un paso atrás del bus en marcha.
   const k=g.children[0];g.updateMatrix();k.updateMatrix()
   b.cola??=k.matrix.clone();b.cola.multiplyMatrices(g.matrix,k.matrix)
   b.marcos[0]=g.matrix.elements;b.marcos[1]=b.cola.elements
  }else{const y=(v.y??altura(v.x,v.z)+(v.offset||0)+.188);b.marcos[0]=sintetica(v.x,y,v.z,v.a);b.marcos[1]=sintetica(v.x,y,v.z,v.b??v.a)}
 }
 function registrar(bus,ahora=hora){
  let b=buses.get(bus)
  if(!b){
   b={bus,gente:[],marcos:[null,null],puestos:puestosDe(bus).map((p,i)=>({...p,i,quien:null})),visto:reloj,dibuja:false}
   buses.set(bus,b);marcos(b)
   // Ocupación según la hora: de 10 en la noche a 28 en el pico.
   const n=min(b.puestos.length-2,Math.round(10+18*min(1,max(0,(aforoTM({viajes:466,piezas:[]},ahora)/12-.1)/1.5))*(.8+.35*r())))
   const orden=b.puestos.slice().sort((p,q)=>(q.sentado?.55:0)+r()-(p.sentado?.55:0)-r())
   for(const p of orden.slice(0,n)){const q=nacer();embarcar(q,b,p);acomodar(q)}
   b.conductor=bus.tomado?null:sentarConductor(b,figuras)
  }
  b.visto=reloj;return b
 }
 let lugaresBus=opciones.puestos??null
 function puestosDe(bus){return bus.puestos??lugaresBus??puestosBus}
 function embarcar(q,b,p){q.bus=b;q.puesto=p;p.quien=q;b.gente.push(q)}
 function acomodar(q){
  const p=q.puesto;q.lx=p.x;q.ly=p.y;q.lz=p.z;q.a=PI-p.a;q.estado=OCUPA;q.v=0;q.tramo=null;q.marco=q.bus.marcos[p.cuerpo];q.cuerpo=p.cuerpo
  posar(q,poseBus(q))
 }
 // Sentado o agarrado de la baranda; con las manos arriba mientras dura un atraco.
 function poseBus(q){
  if(q.bus.susto)return q.puesto.sentado?POSE.sentadoManos:POSE.manosArriba
  return q.puesto.sentado?(q.celular?POSE.sentadoCelular:POSE.sentado):q.id&1?POSE.baranda:POSE.barandaZurda
 }
 const aLocal=(E,x,z)=>{const u=x-E[12],v=z-E[14],l=E[0]*E[0]+E[2]*E[2],k=E[8]*E[8]+E[10]*E[10];return [(u*E[0]+v*E[2])/l,(u*E[8]+v*E[10])/k]}
 // Bajan entre 2 y 6, menos si la estación o la salida ya están más llenas que de costumbre.
 const cabida=st=>st&&(st.llena||st.gente.length>aforoTM(st.e,hora)*1.15)?1.4:min(5,2+(st?.gente.length??20)/14)
 // Antes de parar, quienes se bajan se levantan y se arriman a su puerta.
 function alistar(b){
  const v=b.bus,p=v.r?.paradas?.[v.indice],falta=v.porLlegar??(p?p.d-v.d:NaN)
  if(!(falta>.5&&falta<46)){if(!(falta<=.5)&&!v.p)b.alistados=null;return}
  if(b.alistados)return
  const lado=p?.lado??v.ladoParada??-1,n=min(b.gente.length,2+floor(r()*cabida(activas.find(s=>v.x>s.e.caja[0]-60&&v.x<s.e.caja[2]+60&&v.z>s.e.caja[1]-60&&v.z<s.e.caja[3]+60)))),libres=puertasBus.map((z,i)=>i).sort(()=>r()-.5)
  b.alistados=[]
  for(let i=0;i<n;i++){
   const zl=puertasBus[libres[i%libres.length]],cuerpo=zl>0?1:0,turno=floor(i/libres.length);let mejor=null,dm=1e9
   for(const q of b.gente)if(q.estado===OCUPA&&q.puesto.cuerpo===cuerpo){const k=abs(q.lz-zl)+(q.puesto.sentado?.6:0);if(k<dm){dm=k;mejor=q}}
   if(!mejor)continue
   const q=mejor,x=turno?PASILLO:lado*.62,z=zl+(turno?.0:.0)
   q.estado=ALISTA;q.destino=zl;q.paso=0;q.t=1.2*r();q.tramo=[[PASILLO,q.lz],[PASILLO,zl],[x,z]];b.alistados.push(q)
  }
 }
 // Llegó un bus con puertas: casar sus vanos con los de la estación.
 function atracar(st,d){
  const a=d.a,b=d.b??d.bus?.b??a,l=[]
  for(const zl of puertasBus){
   const cuerpo=zl>0?1:0,g=cuerpo?b:a,c=cos(g),s=sin(g)
   for(const lado of d.lado===1||d.lado===-1?[d.lado,-d.lado]:[-1,1]){
    const X=d.x+lado*1.29*c-zl*s,Z=d.z+lado*1.29*s+zl*c
    let mejor=null,dm=1.15
    for(const w of st.plano.puertas){if(d.pieza!=null&&w.pieza!==d.pieza&&st.e.piezas[d.pieza])continue;const k=hypot(w.x-X,w.z-Z);if(k<dm&&(sin(w.a)*(d.x-w.x)-cos(w.a)*(d.z-w.z))>0){dm=k;mejor=w}}
    if(mejor){l.push({w:mejor,nx:sin(mejor.a),nz:-cos(mejor.a),zl,lado,cuerpo,bajan:0,fila:0,cruza:null,X,Z});break}
   }
  }
  const par={d,puertas:l,t:0,suben:0,bus:d.bus?registrar(d.bus):null,abierto:true}
  if(!l.length)return par
  // Bajan de 2 a 6, los que están más cerca de cada puerta.
  if(par.bus){
   let ya=0
   for(const q of par.bus.gente)if(q.estado===ALISTA){
    const w=l.find(w=>w.zl===q.destino)??l.reduce((a,b)=>abs(a.zl-q.lz)<abs(b.zl-q.lz)?a:b)
    ya++;q.estado=BAJA;q.puerta=w;q.par=par;w.bajan++;q.t=.05+.5*(w.bajan-1);q.paso=0;q.tramo=[[w.lado*.75,w.zl]]
    if(abs(q.lz-w.zl)>.5||q.cuerpo!==w.cuerpo)q.tramo.unshift([PASILLO,q.lz],[PASILLO,w.zl])
   }
   par.bus.alistados=null
   const n=ya?0:min(2+floor(r()*cabida(st)),par.bus.gente.length)
   for(let i=0,j=floor(r()*l.length);i<n;i++,j++){
    const w=l[j%l.length];let mejor=null,dm=1e9
    for(const q of par.bus.gente)if(q.estado===OCUPA&&q.puesto.cuerpo===w.cuerpo){const k=abs(q.lz-w.zl)+(q.puesto.sentado?1.2:0);if(k<dm){dm=k;mejor=q}}
    if(!mejor)continue
    const q=mejor;q.estado=BAJA;q.puerta=w;q.par=par;w.bajan++;q.t=.1+.45*(w.bajan-1)+.3*r()
    q.tramo=[[PASILLO,q.lz],[PASILLO,w.zl],[w.lado*.75,w.zl]];q.paso=0
   }
  }
  // Suben de 2 a 8 de los que esperan frente a esas puertas.
  const zona=l[0].w.pieza,espera=st.gente.filter(q=>q.estado===ESPERA&&q.lugar?.pieza===zona)
  const nota=new Map(espera.map(q=>[q,min(...l.map(w=>hypot(w.w.x-q.x,w.w.z-q.z)))+1.5*r()]))
  espera.sort((p,q)=>nota.get(p)-nota.get(q))
  const cupoLibre=par.bus?par.bus.puestos.filter(p=>!p.quien).length:9
  const n=min(espera.length,cupoLibre,st.gente.length<aforoTM(st.e,hora)*.8?2:2+Math.round(r()*2+min(4,espera.length*.16)))
  for(const q of espera.slice(0,n)){
   if(nota.get(q)>9)break
   // La puerta más cercana, descontando fila y gente por bajar.
   const costo=w=>hypot(w.w.x-q.x,w.w.z-q.z)+w.fila*1.7+w.bajan*.9,w=l.reduce((a,b)=>costo(a)<=costo(b)?a:b)
   w.fila++
   if(par.bus){const p=libreCerca(par.bus,w);if(!p)break;q.reserva=p;p.quien=q}
   q.estado=SUBE;q.puerta=w;q.par=par;q.paso=0;q.t=.3+.5*r();q.turno=w.fila;q.lateral=hypot(w.w.x-w.nz*.6-q.x,w.w.z+w.nx*.6-q.z)<hypot(w.w.x+w.nz*.6-q.x,w.w.z-w.nx*.6-q.z)?1:-1
  }
  return par
 }
 function libreCerca(b,w){
  let mejor=null,dm=1e9
  for(const p of b.puestos)if(!p.quien){const k=abs(p.z-w.zl)+(p.cuerpo!==w.cuerpo?7:0)+(p.sentado?0:.8)+r();if(k<dm){dm=k;mejor=p}}
  return mejor
 }
 const abierta=d=>d.abierta===undefined||d.abierta===true||d.abierta>.7
 const alcanza=par=>par.abierto&&abierta(par.d)&&!(par.d.resta<.6)
 function regresar(q){ // no alcanzó a subir
  cuenta.vuelven++
  if(q.reserva){q.reserva.quien=null;q.reserva=null}
  q.puerta=null;q.par=null;q.estado=CAMINA;q.fin=LUGAR;q.ruta=[];q.i=0;q.traba=0
  if(!q.lugar&&!irASalida(q))q.estado=SEVA
 }
 function subir(q,dt){
  const w=q.puerta,par=q.par
  if(!alcanza(par)&&q.paso<2){regresar(q);return}
  if((q.t-=dt)>0&&q.paso===0)return
  if(q.paso===0){
   // Hacer fila a un lado del vano mientras bajan los demás.
   const atras=.78+.42*(floor((q.turno-1)/2)),lx=w.w.x-w.nx*atras-w.nz*q.lateral*.52,lz=w.w.z-w.nz*atras+w.nx*q.lateral*.52
   const d=mover(q,lx,lz,dt,{suelo:-.12,separa:.375})
   const mio=hypot(q.x-w.w.x,q.z-w.w.z),primero=!q.st.gente.some(o=>o!==q&&o.estado===SUBE&&o.puerta===w&&o.paso===0&&o.t<=0&&hypot(o.x-w.w.x,o.z-w.w.z)+(o.turno-q.turno)*.01<mio)
   if(primero&&w.bajan===0&&!w.cruza&&(d<.45||q.traba>.5||mio<1.15)){q.paso=1;w.cruza=q}
   asentar(q,false);return
  }
  if(q.paso===1){
   // Al centro del vano, por dentro del andén.
   const d=mover(q,w.w.x-w.nx*.5,w.w.z-w.nz*.5,dt,{suelo:-.4,separa:.36})
   if(d<.2||q.traba>1&&d<.5){soltar(q);q.paso=2;if(w.cruza===q)w.cruza=null}
   asentar(q,false);if(q.paso<2)return
  }
  if(q.paso===2){
   const d=mover(q,w.w.x+w.nx*.12,w.w.z+w.nz*.12,dt,{recto:true,separa:.355})
   if(d<.06){
    if(w.cruza===q)w.cruza=null
    if(!par.bus){q.estado=SEVA;return} // sin interior: se pierde tras el vano
    abordar(q,par.bus,w)
   }else if(q.traba>3){if(w.cruza===q)w.cruza=null;q.paso=0;q.traba=0;if(!q.lugar){const l=buscarLugar(q.st,q.st.plano.zona[celdaDe(q.st.plano,q.x,q.z)]??0,q);if(l)apartar(q,l)}regresar(q)}
  }
 }
 function abordar(q,b,w){
  const st=q.st,i=st.gente.indexOf(q);st.gente[i]=st.gente.at(-1);st.gente.pop();q.st=null
  marcos(b);const E=b.marcos[w.cuerpo],p=q.reserva;q.reserva=null
  ;[q.lx,q.lz]=aLocal(E,q.x,q.z);q.ly=PISO_BUS;q.a=giro(q.a+atan2(E[2],E[0]));q.marco=E;q.cuerpo=w.cuerpo;q.pend=q.lado=0
  if(!p||p.quien!==q){morir(q);return}
  cuenta.suben++
  embarcar(q,b,p);q.estado=BORDO;q.paso=0;q.par=null;q.puerta=null
  q.tramo=[[w.lado*.75,w.zl],[PASILLO,w.zl]]
  if(p.cuerpo!==w.cuerpo)q.tramo.push([0,w.cuerpo?.2:-.2,p.cuerpo])
  q.tramo.push([PASILLO,p.z],[p.x,p.z])
 }
 function recorrer(q,dt){ // por dentro del bus, en coordenadas del cuerpo
  const t=q.tramo[q.paso];if(!t)return true
  const x=t[0]-q.lx,z=t[1]-q.lz,d=hypot(x,z),s=min(d,q.v*dt);q.v=min(1.25,q.v+dt*3)
  if(d<.03+s){
   q.lx=t[0];q.lz=t[1];q.paso++
   if(t[2]!==undefined){q.cuerpo=t[2];q.lz=-q.lz;q.marco=q.bus.marcos[q.cuerpo]}
   return !q.tramo[q.paso]
  }
  q.lx+=x/d*s;q.lz+=z/d*s;q.a+=giro(atan2(x,z)-q.a)*min(1,dt*9)
  return false
 }
 function viajar(b,dt){
  if(b.conductor)conducir(b.conductor,b.bus,dt)
  for(let i=b.gente.length-1;i>=0;i--){
   const q=b.gente[i]
   if(q.estado===BORDO){
    if(q.pose<ANDA)posar(q,POSE.marcha)
    if(recorrer(q,dt))acomodar(q)
   }else if(q.estado===ARTISTA){
    if(q.tramo){
     if(q.pose<ANDA)posar(q,POSE.marcha)
     if(recorrer(q,dt)){
      q.tramo=null;q.v=0
      if(q.seBaja){morir(q);continue}
      q.a=q.rumbo;posar(q,q.gesto)
     }
    }
   }else if(q.estado===ALISTA){
    if((q.t-=dt)<0&&q.tramo){if(q.pose<ANDA)posar(q,POSE.marcha);if(recorrer(q,dt)){q.tramo=null;q.v=0;posar(q,q.id&1?POSE.baranda:POSE.parado)}}
   }else if(q.estado===BAJA){
    const w=q.puerta,par=q.par
    if(!alcanza(par)){ // cerraron: se queda en el bus
     w.bajan--;q.par=q.puerta=null;q.estado=BORDO;q.paso=0;q.tramo=[[PASILLO,q.lz],[PASILLO,q.puesto.z],[q.puesto.x,q.puesto.z]];continue
    }
    if((q.t-=dt)<0){
     const final=q.paso===q.tramo.length-1
     if(final&&(w.cruza&&w.cruza!==q||par.st.gente.some(o=>hypot(o.x-w.w.x+w.nx*.35,o.z-w.w.z+w.nz*.35)<.46))){q.v=0;posar(q,POSE.parado)}
     else{
      if(q.pose<ANDA)posar(q,POSE.marcha)
      if(final)w.cruza=q
      if(recorrer(q,dt))desembarcar(q,b,w,par)
     }
    }
   }
   if(q.vivo&&q.marco)animar(q,dt)
  }
 }
 function desembarcar(q,b,w,par){
  const E=b.marcos[q.cuerpo],st=par.st
  q.x=E[12]+E[0]*q.lx+E[8]*q.lz+E[4]*q.ly;q.z=E[14]+E[2]*q.lx+E[10]*q.lz+E[6]*q.ly;q.y=E[13]+E[5]*q.ly+E[1]*q.lx+E[9]*q.lz
  q.a=giro(q.a-atan2(E[2],E[0]));q.marco=null;q.puesto.quien=null;q.puesto=null
  b.gente.splice(b.gente.indexOf(q),1);q.bus=null;q.tramo=null
  cuenta.bajan++
  entrar(st,q);q.pieza=st.e.piezas[w.w.pieza];q.estado=SALE;q.paso=0;q.traba=0
 }
 function salir(q,dt){
  const w=q.puerta
  const d=mover(q,w.w.x-w.nx*(q.paso?1.05:.5),w.w.z-w.nz*(q.paso?1.05:.5),dt,{recto:!q.paso||q.traba>1,suelo:-.4,separa:.355})
  if(!q.paso){const y=cotaPiso(q.st.e,q.pieza,w.w.x,w.w.z,altura);q.y+=(y-q.y)*min(1,dt*7);if(d<.1){q.paso=1;w.bajan--;if(w.cruza===q)w.cruza=null}return}
  asentar(q,false)
  if(d<.25||q.traba>1.6){
   if(w.cruza===q)w.cruza=null
   q.par=q.puerta=null
   const z=q.st.plano.zona[celdaDe(q.st.plano,q.x,q.z)]??-1,l=r()<(q.st.llena?.85:.26)?buscarLugar(q.st,z,null,q):null
   if(l&&irALugar(q,l))return
   if(!irASalida(q)){const l=buscarLugar(q.st,z);if(!l||!irALugar(q,l)){q.estado=ESPERA;q.t=9;posar(q,POSE.parado)}}
  }
 }
 function puertasAbiertas(st,detenidos,dt){
  for(const d of detenidos){
   if(d.estacion!==undefined&&d.estacion!==st.e.id||d.x<st.e.caja[0]-9||d.x>st.e.caja[2]+9||d.z<st.e.caja[1]-9||d.z>st.e.caja[3]+9)continue
   let par=st.pares.get(d.id)
   if(!par){if(!abierta(d)||d.resta<2.5)continue;st.pares.set(d.id,par=atracar(st,d));par.st=st;if(!par.puertas.length)par.vacio=true}
   par.d=d;par.visto=cuadros
  }
  for(const [id,par] of st.pares){
   if(par.visto===cuadros)continue
   par.abierto=false;par.t+=dt
   if(par.t>1.5)st.pares.delete(id)
  }
 }
 // ---- Cuadro --------------------------------------------------------------------
 const lejosDe=(e,p)=>{const [a,b,c,d]=extensionTM(e);return hypot(max(a-p.x,0,p.x-c),max(b-p.z,0,p.z-d))}
 function activar(p,dt){
  for(let i=activas.length-1;i>=0;i--){
   const st=activas[i],[a,b,c,d]=st.e.caja,f=hypot(max(a-p.x,0,p.x-c),max(b-p.z,0,p.z-d)),g=lejosDe(st.e,p);st.lejos=f
   // Quien camina al lado del jugador no se borra: se espera a que se pierda de vista.
   if(g>RADIO+45&&(g>RADIO+170||!st.fuera.some(q=>!oculto(q.x,q.z)))){while(st.gente.length)morir(st.gente.at(-1));while(st.fuera.length)morir(st.fuera.at(-1));activas.splice(i,1)}
  }
  if(cuadros%20===1||!activas.length&&cuadros%4===0){
   let mejor=null,dm=RADIO+(activas.length?0:35)
   if(activas.length<2)for(const e of estacionesTM){
    if(!e.abierta||activas.some(s=>s.e===e))continue
    // Los puentes salen de la estación: se cuenta desde sus pies. A igual
    // distancia gana la estación que está más cerca.
    const f=lejosDe(e,p)+hypot(e.x-p.x,e.z-p.z)*.01;if(f<dm){dm=f;mejor=e}
   }
   if(mejor)activas.push({e:mejor,plano:null,listo:false,obra:null,gente:[],fuera:[],puerta:[],rutas:[],deCalle:[],porBoca:new Map(),bocas:[],pide:-1,llena:false,reloj:0,pares:new Map(),t:0,lejos:dm})
  }
  // Un plano a la vez, por tandas.
  const st=activas.find(s=>!s.listo)
  if(st){
   st.obra??=preparar(st)
   const hasta=performance.now()+(opciones.tanda??(dibuja?1.2:4))
   do{if(st.obra.next().done){st.obra=null;st.listo=true;break}}while(performance.now()<hasta)
   return false
  }
  return true
 }
 let invitados=null
 function elegir(p){
  // Todas las visibles, de cerca a lejos; el orden casi no cambia entre cuadros.
  let n=0
  for(let i=0;i<cand.length;i++){const q=cand[i];if(q.calle?figuras.calle.includes(q):q.vivo&&(q.st||q.bus?.dibuja&&!q.bus.oculto))cand[n++]=q;else{q.enLista=false;if(!q.vivo&&!q.calle&&q.estado!==CONDUCE)libres.push(q)}}
  cand.length=n
  for(const st of activas)for(const l of [st.gente,st.fuera])for(const q of l)if(!q.enLista){q.enLista=true;cand.push(q)}
  // Gente de la calle que trae otro módulo (chapineroVida.js): la misma lista y el mismo dibujo, con su propio cupo.
  const calle=figuras.calle??[]
  for(const q of calle)if(!q.enLista){q.enLista=true;cand.push(q)}
  for(const b of buses.values())if(b.dibuja&&!b.oculto)for(const q of b.conductor?[...b.gente,b.conductor]:b.gente){
   const E=q.marco=b.marcos[q.cuerpo??0]
   q.x=E[12]+E[0]*q.lx+E[4]*q.ly+E[8]*q.lz;q.y=E[13]+E[1]*q.lx+E[5]*q.ly+E[9]*q.lz;q.z=E[14]+E[2]*q.lx+E[6]*q.ly+E[10]*q.lz
   if(!q.enLista){q.enLista=true;cand.push(q)}
  }
  for(const q of cand){const x=q.x-p.x,z=q.z-p.z;q.d2=x*x+z*z}
  for(let i=1;i<cand.length;i++){const q=cand[i];let j=i-1;while(j>=0&&cand[j].d2>q.d2){cand[j+1]=cand[j];j--}cand[j+1]=q}
  let a=0,b=0,f=0,nc=0,nm=0,ultimo=0,ultimoFuera=0,k=0,abierto=true,abiertoFuera=true
  // Los que van sobre un puente a la vista apartan su puesto; el andén usa el resto.
  let enPuente=0
  for(const q of cand)if(q.afuera&&q.R.K[q.seg]===PUENTE&&q.d2<RADIO*RADIO&&((q.x-p.x)*jugador.u+(q.z-p.z)*jugador.v>-6||q.d2<=120))enPuente++
  let puestoPuente=min(enPuente,cupoFuera-6),puestoAnden=cupoFuera-puestoPuente
  for(const q of cand){
   if(q.d2>RADIO*RADIO)break
   if(q.d2>120&&(q.x-p.x)*jugador.u+(q.z-p.z)*jugador.v<-6)continue
   if(q.calle){lista[k++]=q;if(nm===0&&nc<figuras.CERCA&&q.d2<64)nc++;else if(nm<figuras.MEDIA&&q.d2<400)nm++;continue}
   if(q.marco){if(b>=cupoBus&&q!==q.bus.conductor)continue;b++;q.borde=1}
   else if(q.afuera){
    // Cupo propio: una estación llena no deja el puente vacío.
    if(q.R.K[q.seg]===PUENTE){if(puestoPuente--<=0)continue;q.borde=1}
    else{
     if(f>=puestoAnden){abiertoFuera=false;continue}
     f++;ultimoFuera=sqrt(q.d2);q.borde=max(0,min(1,(corteFuera-ultimoFuera)/4))
    }
   }
   else{
    if(a>=cupo){abierto=false;continue}
    a++;ultimo=sqrt(q.d2);q.borde=max(0,min(1,(corte-ultimo)/4))
   }
   lista[k++]=q
   if(nm===0&&nc<figuras.CERCA&&q.d2<64)nc++
   else if(nm<figuras.MEDIA&&q.d2<400)nm++
  }
  // Gente de la plaza vecina (zonaTVida.js): va en el mismo lote, de cerca a lejos.
  if(invitados?.length){
   lista.length=k;for(const q of invitados)if(k<FILAS_GENTE)lista[k++]=q
   lista.sort((a,b)=>a.d2-b.d2);nc=nm=0
   for(const q of lista)if(nm===0&&nc<figuras.CERCA&&q.d2<64)nc++;else if(nm<figuras.MEDIA&&q.d2<400)nm++;else break
  }
  // El borde del cupo se desvanece en 4 m en vez de saltar.
  const meta=abierto?RADIO:ultimo;corte+=(meta-corte)*(meta<corte?.25:.04)
  const metaFuera=abiertoFuera?RADIO:ultimoFuera;corteFuera+=(metaFuera-corteFuera)*(metaFuera<corteFuera?.25:.04)
  lista.length=k;dibuja=k
  cercanos=figuras.dibujar(lista,k,nc,nm,p.x,(lista[0]?.y??altura(p.x,p.z))+0,p.z,k?sqrt(lista[k-1].d2)+4:1)
  for(const b of buses.values())relevar(b,figuras)
 }
 function actualizar(p,dt,detenidos=[],h=hora,calle=null){
  // Al reactivar el audio no reproducir validaciones de cuadros anteriores.
  tarjetas.length=0
  const t0=performance.now()
  hora=h;dt=min(dt,.1);reloj+=dt;cuadros++
  const a=(p.a??0)+(p.aim||0);if(hypot(p.x-jugador.x,p.z-jugador.z)>45)llegada=reloj
  jugador.x=p.x;jugador.z=p.z;jugador.y=altura(p.x,p.z)+(p.nivel??NaN);jugador.u=sin(a);jugador.v=-cos(a)
  const listo=activar(p,dt)
  if((activas.length||buses.size||figuras.calle?.length)&&!figuras.completo)figuras.construir(opciones.tanda??(dibuja?1.2:4))
  for(const st of activas)if(st.listo){puertasAbiertas(st,detenidos,dt);pulso(st,dt);vivir(st,dt);afuera.pulso(st,dt,hora)}
  afuera.actualizar(activas,dt,calle,cuadros)
  for(const [k,b] of buses){
   if(b.conductor&&(b.bus.tomado||reloj-b.visto>2.5)){b.conductor.vivo=false;b.conductor=null}
   if(reloj-b.visto>2.5&&!b.gente.some(q=>q.estado===BAJA)){while(b.gente.length)morir(b.gente.at(-1));buses.delete(k);continue}
   if(b.dibuja)alistar(b)
   if(b.dibuja||b.gente.some(q=>q.estado!==OCUPA)){marcos(b);viajar(b,dt)}
  }
  if(activas.length||buses.size||figuras.calle?.length)elegir(p)
  else if(dibuja){cercanos=dibuja=0;figuras.ocultar()}
  const t=performance.now()-t0;ms+=(t-ms)*.05;if(cuadros>200)peorMs=max(peorMs*.999,t)
 }
 // Sólo viajeros visibles y quietos del mismo piso. Siempre se puede
 // retroceder y los que suben/bajan nunca taponan la puerta.
 function bloqueo(x,z,radio=.24,y){
  for(let i=0;i<cercanos;i++){
   const q=lista[i]
   if(q.d2>4)break
   if(q.estado!==ESPERA||!q.st||q.alfa<.65||abs(q.y-y)>.45)continue
   const dx=q.x-x,dz=q.z-z,d2=dx*dx+dz*dz
   if(d2<(radio+.13)**2&&d2<q.d2)return true
  }
  return false
 }
 // ---- Turno del jugador (conductorTM.js) ----------------------------------------
 // Cuántos faltan por bajar y por subir en la detención de ese bus; null mientras no casan las puertas.
 const paso={bajan:0,suben:0,vacio:false}
 function embarque(bus){
  const b=buses.get(bus);if(!b)return null
  for(const st of activas){
   const par=st.pares.get(bus.turno);if(!par)continue
   paso.bajan=paso.suben=0;paso.vacio=!!par.vacio
   for(const q of b.gente)if(q.estado===BAJA)paso.bajan++
   for(const q of st.gente)if(q.estado===SUBE&&q.par===par)paso.suben++
   return paso
  }
  return null
 }
 // Deja libre un puesto: su dueño camina a otro.
 function correr(b,p){
  const q=p.quien;if(!q)return
  if(q.estado!==OCUPA){p.quien=null;return}
  const n=libreCerca(b,{zl:p.z,cuerpo:p.cuerpo})
  if(!n){morir(q);return}
  p.quien=null;q.puesto=n;n.quien=q;q.estado=BORDO;q.paso=0;q.v=0
  q.tramo=[[PASILLO,q.lz]]
  if(n.cuerpo!==p.cuerpo)q.tramo.push([0,p.cuerpo?.2:-.2,n.cuerpo])
  q.tramo.push([PASILLO,n.z],[n.x,n.z])
 }
 // Quien canta o vende: entra por la puerta de al lado, se planta en el pasillo y no cuenta como pasajero.
 function artista(bus,{m=0,z=-3.05,gesto=POSE.guitarra,ritmo=1,puerta=-1.76}={}){
  const b=buses.get(bus);if(!b)return null
  const cuerpo=z>0?1:0,p=b.puestos.reduce((a,o)=>o.cuerpo===cuerpo&&!o.sentado&&abs(o.x)<.2&&(!a||abs(o.z-z)<abs(a.z-z))?o:a,null)
  if(p)correr(b,p)
  const q=nacer(),x=p?.x??.1
  Object.assign(q,{m:m%K,bus:b,puesto:p,cuerpo,marco:b.marcos[cuerpo],lx:-.75,ly:PISO_BUS,lz:puerta,estado:ARTISTA,gesto,ritmo,morral:false,celular:false,seBaja:false,
   rumbo:2.55,tramo:[[PASILLO,puerta],[PASILLO,p?.z??z],[x,p?.z??z]],paso:0,pose:POSE.marcha})
  if(p)p.quien=q
  b.gente.push(q);return q
 }
 function despedir(q,puerta=-1.76){
  if(!q?.vivo||q.seBaja)return
  q.seBaja=true;q.v=0;q.paso=0;q.tramo=[[PASILLO,q.lz],[PASILLO,puerta],[-.95,puerta]]
 }
 function asustar(bus,si){
  const b=buses.get(bus);if(!b||!!b.susto===si)return
  b.susto=si
  for(const q of b.gente)if(q.estado===OCUPA)posar(q,poseBus(q))
 }
 // Un pasajero de pie deja de serlo: en su lugar aparece quien atraca (enemigos.js). Devuelve dónde estaba.
 function relevo(bus,z=-3){
  const b=buses.get(bus);let q=null
  if(b)for(const o of b.gente)if(o.estado===OCUPA&&!o.puesto.sentado&&(!q||abs(o.lz-z)<abs(q.lz-z)))q=o
  const lugar={cuerpo:q?.cuerpo??(z>0?1:0),x:q?.lx??.1,z:q?.lz??z}
  if(q)morir(q)
  return lugar
 }
 // El pasajero más cercano a z que todavía no han robado.
 function victima(bus,z){
  const b=buses.get(bus);let q=null
  if(b)for(const o of b.gente)if(o.estado===OCUPA&&!o.robado&&(!q||abs(o.lz-z)<abs(q.lz-z)))q=o
  return q
 }
 const estado=()=>{
  const n={estaciones:activas.length,personas:0,esperan:0,caminan:0,llegan:0,seVan:0,suben:0,bajan:0,buses:buses.size,ocupantes:0}
  for(const s of activas)for(const q of s.gente){n.personas++;if(q.estado===ESPERA)n.esperan++;else if(q.estado===CAMINA)n.caminan++;else if(q.estado===SUBE)n.suben++;else if(q.estado===SALE)n.bajan++}
  for(const s of activas)for(const q of s.fuera)if(q.g<0)n.llegan++;else n.seVan++
  for(const b of buses.values())for(const q of b.gente){n.ocupantes++;if(q.estado===BAJA)n.bajan++;else if(q.estado===BORDO)n.suben++}
  return {...n,ms:+ms.toFixed(3),peorMs:+peorMs.toFixed(3),...figuras.estado?.()}
 }
 return {actualizar,bloqueo,estado,figuras,get ocioso(){return !activas.length&&!buses.size},activas,tarjetas,buses,cruzando:afuera.cruzando,cuenta,registrar,marcos,mallas:figuras.mallas,embarque,artista,despedir,asustar,relevo,victima,
  usarPuestos(l){lugaresBus=l},invitar(l){invitados=l}}
}

// Gente dentro de los buses cercanos: hasta 4 a menos de 60 m. Comparte modelos,
// poses y lotes con `gente`, así que no agrega llamadas de dibujo.
export function ocupantesBus(gente,{puestos,alcance=60,maximo=4}={}){
 if(puestos)gente.usarPuestos(puestos)
 const cerca=[]
 function actualizar(p,dt,vehiculos=[],hora=.5){
  cerca.length=0
  for(const v of vehiculos){
   if(v.disponible===false||'modelo' in v&&!v.modelo?.grupo.visible&&!v.servicio)continue
   const d=hypot(v.x-p.x,v.z-p.z)-(gente.buses.get(v)?.dibuja?6:0)
   if(d<alcance+14){v.dTM=d;cerca.push(v)}
  }
  cerca.sort((a,b)=>a.dTM-b.dTM)
  for(const b of gente.buses.values())b.dibuja=false
  for(let i=0;i<cerca.length&&i<maximo+1;i++){const b=gente.registrar(cerca[i],hora);b.dibuja=i<maximo&&cerca[i].dTM<alcance
   // Desde el parabrisas el bus propio no se dibuja: su gente sigue viajando, sin verse.
   b.oculto=!!cerca[i].servicio&&!cerca[i].modelo?.grupo.visible}
 }
 return {actualizar,cuantos:v=>gente.buses.get(v)?.gente.length??0}
}

// ---- Conductores ---------------------------------------------------------------
// Uno por bus, siempre el mismo para el mismo turno: no espera, no baja ni cuenta
// como pasajero (va en b.conductor y no en b.gente). Uniforme sobrio: camisa
// clara o chaqueta azul oscura, y pantalón oscuro. [modelo, prenda, peso]
const CONDUCE=10
const CAMISA=tela([0xb4c3d2,0xc9ced0,0x9fb3c6]),CHAQUETA=tela([0x232c40,0x2b3038]),PANTALON=tela([0x1d2230,0x24262b])
// Son personas que nunca salen de pasajeros: nadie a bordo repite al conductor.
const PLANTA=[['oficina06',CAMISA,.57],['oficinaf01',CHAQUETA,.43]]
// No sale de nacer(): gastaría el sorteo de los pasajeros y volvería a su reserva.
function sentarConductor(b,figuras){
 const r=azar((b.bus.turno??0)*97+13),{cuerpo,x,y,z,a}=conductorBus;for(let i=0;i<3;i++)r()
 const nombres=figuras.todas??figuras.claves,hay=PLANTA.filter(p=>nombres.includes(p[0]));let s=r()*hay.reduce((t,p)=>t+p[2],0),i=0
 while(i<hay.length-1&&(s-=hay[i][2])>0)i++
 const [quien,telas]=hay[i]??[nombres[0],CAMISA]
 // Sin variar la talla: las manos están medidas contra el timón.
 return {id:-1,vivo:true,enLista:false,d2:0,st:null,puesto:null,m:nombres.indexOf(quien),escala:1,ancho:1,alfa:1,borde:1,pend:0,lado:0,brillo:.96+.08*r(),sup:telas[floor(r()*telas.length)],inf:PANTALON[floor(r()*2)],
  bolso:PROPIO,morral:false,estado:CONDUCE,bus:b,cuerpo,lx:x,ly:y,lz:z,a:PI-a,marco:b.marcos[cuerpo],pose:POSE.conduciendo,cambio:1,
  cabeza:0,mira:0,vistazo:4*r(),t:60*r(),timon:0,fase:faseTimon(0)}
}
// Las manos siguen el aro según lo doblado que va el bus, con correcciones
// pequeñas en marcha. Mira al frente; de vez en cuando, y al cerrar, al espejo.
function conducir(q,v,dt){
 const rueda=(v.v??0)>.3,doblez=giro((v.b??v.a)-v.a);q.t+=dt
 const meta=1.5*doblez+(rueda?.045*sin(q.t*1.1)+.025*sin(q.t*2.7):0)
 q.timon+=(max(-.5,min(.5,meta))-q.timon)*min(1,dt*2.6);q.fase=faseTimon(q.timon)
 if((q.vistazo-=dt)<0){const mira=q.mira!==0;q.mira=mira?0:rueda?(sin(q.t*7)>-.2?.62:-.45):.72;q.vistazo=mira?3+3*abs(sin(q.t*3)):.9+(rueda?0:1.2)}
 q.cabeza+=(q.mira+.5*q.timon-q.cabeza)*min(1,dt*5)
}
// La silueta del casco cede el puesto en el mismo cuadro en que se dibuja la
// persona, y vuelve en cuanto el bus sale del grupo de los cercanos.
function relevar(b,figuras){
 b.bus.modelo?.conductor?.(b.bus.tomado||b.dibuja&&b.conductor&&figuras.listo?.(b.conductor.m)?0:1)
}
