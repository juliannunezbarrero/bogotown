// La gente de TransMilenio fuera de la estación: quien viene por el andén, sube
// el puente o cruza la cebra y entra, y quien sale y se pierde en la ciudad.
// Cada persona va sobre un camino de caminosTM.js en coordenadas del camino:
// `s`, metros desde la boca, y `l`, metros a un costado. Así no se puede salir
// del tablero ni pisar la calzada fuera de una cebra, y cuesta muy poco.
import {caminosTM} from './caminosTM.js'
import {ACERA,cotaPiso,olvidarRasante,sueloSalida} from './pisoTM.js'
import {salidasElevadas} from './crucesZonas.js'
import {revisionRelieve} from './relieve.js'
import {aforoTM} from './pasosTM.js'
const {abs,atan2,ceil,cos,exp,floor,hypot,max,min,sin,sqrt,PI}=Math
const giro=a=>atan2(sin(a),cos(a))
export const ESTACION=0,PUENTE=1,ANDEN=2,CALZADA=3
// Estados propios; los demás están en pasajerosTM.js.
export const FUERA=10,PARADO=11,SEESFUMA=12
// Cotas sobre el MDT: el andén y la calzada que pisan los peatones de vida.js.
export const ALTO=[ACERA,0,.289,.19],CUERPO=.62,CIERRE=.45
// Más allá de esto una persona mide unos 14 píxeles y entra o sale desvaneciéndose.
export const LEJOS=75

// Lo que ocupa una estación con sus puentes, para prepararla antes de que se vean.
const extensiones=new WeakMap()
export function extensionTM(e){
 let c=extensiones.get(e);if(c)return c
 extensiones.set(e,c=[...e.caja])
 for(const [,ramas] of caminosTM[e.id]??[])for(const [,fin,q] of ramas)if(!fin)for(let i=0;i<q.length;i+=3){const x=e.x+q[i]/10,z=e.z+q[i+1]/10;c[0]=min(c[0],x);c[1]=min(c[1],z);c[2]=max(c[2],x);c[3]=max(c[3],z)}
 return c
}
// ---- Caminos -------------------------------------------------------------------
// Generador: caminos de una estación, uno por destino, con el desnivel del
// puente ya medido cada metro: {boca,hasta,X,Z,S,H,V,K,Nx,Nz,n,largo,cruces,alto,pie}.
// `hasta` es la otra boca cuando el camino es un transbordo entre plataformas.
export function* rutasTM(e,altura,puente){
 const salida=[]
 for(const [boca,ramas] of caminosTM[e.id]??[]){
  const pieza=e.piezas[e.entradas[boca]?.[5]];if(!pieza)continue
  for(const [padre,fin,puntos] of ramas){
   if(!fin)continue
   const cadena=[puntos];for(let k=padre;k>=0;k=ramas[k][0])cadena.unshift(ramas[k][2])
   const X=[],Z=[],H=[],K=[]
   cadena.forEach((q,c)=>{for(let i=0;i<q.length-(c<cadena.length-1?3:0);i+=3){
    const x=e.x+q[i]/10,z=e.z+q[i+1]/10
    if(X.length&&hypot(x-X.at(-1),z-Z.at(-1))<.05){H[H.length-1]=min(H.at(-1),(q[i+2]>>2)/10);K[K.length-1]=q[i+2]&3;continue}
    X.push(x);Z.push(z);H.push((q[i+2]>>2)/10);K.push(q[i+2]&3)
   }})
   const n=X.length;if(n<3||!puente&&K.includes(PUENTE))continue
   // Por el centro de la boca: a los lados hay taquilla y columnas.
   // Una cebra mide 2,3 m o más: siempre caben dos de frente.
   for(let i=0;i<n;i++)if(K[i]===ESTACION)H[i]=min(H[i],.65);else if(K[i]===CALZADA)H[i]=max(H[i],.5)
   const S=[0],Nx=[],Nz=[],T=[]
   for(let i=1;i<n;i++){const l=hypot(X[i]-X[i-1],Z[i]-Z[i-1]);S.push(S[i-1]+l);T.push([(X[i]-X[i-1])/l,(Z[i]-Z[i-1])/l])}
   // Normal a la derecha de quien sale. En las vueltas no llega al inglete: la
   // punta de afuera es la cuña de la losa y la gente redondea la esquina.
   for(let i=0;i<n;i++){
    const a=T[max(0,i-1)],b=T[min(n-2,i)],u=-a[1]-b[1],v=a[0]+b[0],l=hypot(u,v)||1,k=min(1.1,2/l)
    Nx.push(u/l*k);Nz.push(v/l*k)
   }
   // Ancho en cada punto: se va cerrando desde antes de lo angosto, aunque
   // haya tramos muy cortos de por medio.
   const V=cerrar(H,S)
   const cruces=[]
   for(let i=0;i<n-1;i++)if(K[i]===CALZADA){const c=cruces.at(-1);if(c&&S[i]-c[1]<1.1)c[1]=S[i+1];else cruces.push([S[i],S[i+1]])}
   const hasta=fin>1?fin-2:-1
   const R={boca,hasta,pieza,final:hasta<0?pieza:e.piezas[e.entradas[hasta][5]],X,Z,S,H,V,K,Nx,Nz,T,n,largo:S[n-1],cruces,alto:null,sobre:0,pie:0,cerca:1e9,peso:1}
   if(K.includes(PUENTE)){
    const i0=K.indexOf(PUENTE),i1=K.lastIndexOf(PUENTE)+1
    R.alto=new Float32Array(ceil(S[i1]-S[i0])*2+1);R.desde=S[i0];R.pie=S[i1]
    if((yield* medirTablero(e,R,altura,puente))>3)continue
   }else R.pie=cruces.at(-1)?.[1]??2
   // Hasta aquí va por encima de un puente vial: la estación está arriba.
   const arriba=salidasElevadas[e.id]
   if(arriba){const [x,z]=arriba.at(-1);let m=1e9;for(let i=0;i<n;i++){const d=hypot(X[i]-x,Z[i]-z);if(d<m){m=d;R.sobre=S[i]}}}
   salida.push(R);yield
  }
 }
 // Quien tiene muchos destinos desde la misma boca no acapara la gente.
 for(const R of salida)R.peso=1/sqrt(salida.filter(o=>o.boca===R.boca).length)
 return salida
}
function cerrar(H,S){
 const n=H.length,V=H.map((h,i)=>min(H[max(0,i-1)],H[min(i,n-2)]))
 for(let i=1;i<n;i++)V[i]=min(V[i],V[i-1]+(S[i]-S[i-1])*CIERRE)
 for(let i=n-2;i>=0;i--)V[i]=min(V[i],V[i+1]+(S[i+1]-S[i])*CIERRE)
 return V
}
// Desnivel del tablero sobre el terreno cada medio metro: sirve para nacer a
// mitad de camino y para saber que no tiene cortes. Devuelve cuántos encontró.
function* medirTablero(e,R,altura,puente){
 const lugar=[0,0],alto=R.alto
 R.suelo=R.X.map((x,i)=>altura(x,R.Z[i]))
 punto(R,R.desde,0,tramoDe(R,R.desde),lugar)
 let y=cotaPiso(e,R.pieza,lugar[0],lugar[1],altura),roto=0
 for(let j=0;j<alto.length;j++){
  const s=min(R.pie,R.desde+j*.5+.02);punto(R,s,0,tramoDe(R,s),lugar)
  const g=altura(lugar[0],lugar[1]),v=puente.piso(lugar[0],lugar[1],y-g);if(v>0)y=g+v;else roto++
  alto[j]=y-g
  if(j%40===39)yield
 }
 return roto
}
export function tramoDe(R,s,i=0){
 while(i<R.n-2&&s>R.S[i+1])i++
 while(i>0&&s<R.S[i])i--
 return i
}
export function punto(R,s,l,i,r){
 const t=(s-R.S[i])/(R.S[i+1]-R.S[i]),k=1-t
 r[0]=R.X[i]*k+R.X[i+1]*t+(R.Nx[i]*k+R.Nx[i+1]*t)*l
 r[1]=R.Z[i]*k+R.Z[i+1]*t+(R.Nz[i]*k+R.Nz[i+1]*t)*l
 return r
}
// Medio ancho para caminar. Se cierra con tiempo antes de un tramo más angosto.
export function anchoEn(R,s,i){
 return max(R.K[i]===ESTACION?.06:.3,min(R.H[i],R.V[i]+(s-R.S[i])*CIERRE,R.V[i+1]+(R.S[i+1]-s)*CIERRE))
}
const desnivel=(R,s)=>{const t=max(0,min(R.alto.length-1,(s-R.desde)*2)),i=min(R.alto.length-2,floor(t));return R.alto[i]+(R.alto[i+1]-R.alto[i])*(t-i)}
const eje=[0,0]
// Cota absoluta de los pies. En el puente manda el piso del jugador; en la cuña
// de una vuelta, que no es de ningún tramo, la del centro del tablero.
export function cotaCamino(e,R,s,i,x,z,altura,puente,previa){
 const k=R.K[i],g=s<R.sobre?sueloSalida(e,altura)(x,z):altura(x,z)
 if(k===ESTACION)return cotaPiso(e,i?R.final:R.pieza,x,z,altura)
 if(k===PUENTE){
  const h=puente.piso(x,z,previa===undefined?desnivel(R,s):previa-g)
  if(h&&abs(h-desnivel(R,s))<.4)return g+h
  punto(R,s,0,i,eje);return altura(eje[0],eje[1])+desnivel(R,s)
 }
 const lado=(j,d)=>R.K[j]===PUENTE?[desnivel(R,R.S[j<i?i:j]),d/.5]:R.K[j]===ESTACION?[ALTO[0],d/.5]:[(ALTO[R.K[j]]+ALTO[k])/2,d/.22]
 // Sobre un puente vial no hay bordillo: el andén va al ras de la losa.
 let y=s<R.sobre?ALTO[CALZADA]:ALTO[k]
 const a=s-R.S[i],b=R.S[i+1]-s
 if(i&&a<.5&&R.K[i-1]!==k){const [h,t]=lado(i-1,a);if(t<1)y=h+(y-h)*t}
 else if(i<R.n-2&&b<.5&&R.K[i+1]!==k){const [h,t]=lado(i+1,b);if(t<1)y=h+(y-h)*t}
 return g+y
}
// ¿Alcanza a cruzar de A a B antes de que llegue algún carro o bus?
// `nivel` es la altura de la cebra sobre el terreno: sólo estorban los que van a esa altura.
export function hayPaso(A,B,vel,vehiculos,espera=0,nivel=0){
 const X=B[0]-A[0],Z=B[1]-A[1],l=hypot(X,Z)||1,u=X/l,v=Z/l
 for(const {lista,tm} of vehiculos)for(const c of lista){
  const x=c.x-A[0],z=c.z-A[1]
  if(abs(x)>75||abs(z)>75||c.obj?.visible===false||c.disponible===false||abs((c.nivel??c.offset??0)-nivel)>1.5)continue
  const marcha=c.marcha??c.v??0,w=marcha<0?-1:1,h=sin(c.a)*w,k=-cos(c.a)*w,rapidez=abs(marcha),cruz=h*v-k*u
  const medio=tm?9.4:c.contorno?.largo??2.2
  if(abs(cruz)<.3){ // va a lo largo de la cebra: solo estorba si ya está encima
   const a=x*u+z*v,b=abs(x*v-z*u);if(b<2.4&&a>-1&&a<l+1)return false
   continue
  }
  // c + h·t = A + u·a
  const t=(u*z-v*x)/cruz,a=x*u+z*v+(h*u+k*v)*t
  if(a<-1.7||a>l+1.7||t<-medio-.8)continue
  // Quieto: no se pasa por encima, ni justo adelante de quien puede arrancar.
  if(rapidez<.4){if(abs(t)<medio+.5||t>0&&t<medio+4&&espera<5)return false;continue}
  const llega=(t-medio-.7)/rapidez,sale=(t+medio+.7)/rapidez,entra=max(0,a-2.4)/vel-.2,libra=(a+1.9)/vel+.5
  if(llega<(espera>18&&!tm?min(libra,2.6):libra)&&sale>entra)return false
 }
 return true
}

// ---- Vida --------------------------------------------------------------------------
// `m` trae lo que comparte con pasajerosTM.js: {r,altura,puente,revision,jugador,
// nacer,morir,posar,poseMarcha,poseQuieta,animar,entrar,movil}
export function afueraTM(m){
 const {r,altura,puente,jugador,nacer,morir,posar,poseMarcha,poseQuieta,animar}=m
 const oculto=(x,z)=>{const u=x-jugador.x,v=z-jugador.z,d=u*u+v*v;return d>LEJOS*LEJOS||d>200&&u*jugador.u+v*jugador.v<-4}
 const lugar=[0,0],A=[0,0],B=[0,0],cerca=[],cruzando=[],tope=m.movil?30:96
 // Cuánta gente se quiere en el camino de cada boca. En un puente con sus rampas,
 // de 8 a 15 personas a mediodía y hasta 30 en pico; la del andén va aparte y en
 // proporción. Las bocas lejos del jugador se conforman con menos.
 function metas(st,hora){
  const n=aforoTM(st.e,hora),dia=min(1,n/12);let total=0
  for(const c of st.bocas){
   const cerca=c.rutas.reduce((d,R)=>min(d,R.cerca),1e9),k=max(.4,min(1,1.35-cerca/140))
   c.meta=(c.puente?min(30,6*dia+.2*n)*c.razon:min(26,6*dia+.32*n)*c.razon/sqrt(c.nivel))*k;total+=c.meta
  }
  if(total>tope)for(const c of st.bocas)c.meta*=tope/total
 }
 function* preparar(st){
  // Solo sirven las bocas por las que el plano deja entrar a esperar.
  const {bocas,lugares}=st.plano,abre=i=>{const b=bocas.find(b=>b.i===i);return b&&lugares.some(l=>l.zona===b.zona&&l.k>=0)}
  st.revision=m.revision?.()??revisionRelieve
  st.rutas=(yield* rutasTM(st.e,altura,puente)).filter(R=>abre(R.boca)&&(R.hasta<0||abre(R.hasta)))
  st.deCalle=st.rutas.filter(R=>R.hasta<0)
  // En la boca se camina por donde no hay taquilla ni columnas.
  for(const R of st.rutas){
   let h=0;while(h<R.H[0]&&[-1,1].every(g=>{punto(R,.05,g*(h+.05),0,lugar);return st.plano.holgura(lugar[0],lugar[1])>=0}))h+=.05
   if(h<R.H[0]){R.H[0]=h;R.V=cerrar(R.H,R.S)}
  }
  st.porBoca=new Map();for(const R of st.rutas){if(!st.porBoca.has(R.boca))st.porBoca.set(R.boca,[]);st.porBoca.get(R.boca).push(R)}
  st.bocas=[...st.porBoca].map(([i,rutas])=>{const p=rutas.filter(R=>R.alto);return {i,rutas,calle:rutas.filter(R=>R.hasta<0),puente:p.length>0,razon:p.length?p.reduce((t,R)=>t+R.largo,0)/p.reduce((t,R)=>t+R.pie,0):min(1,rutas.reduce((t,R)=>t+R.largo,0)/rutas.length/90),meta:0,van:0,vienen:0}})
  // `razon`: con puente, recorrido completo sobre lo que ocupa el puente; a ras, un camino corto lleva menos gente.
  const nivel=st.bocas.filter(c=>!c.puente).length;for(const c of st.bocas)c.nivel=nivel
 }
 function acercar(st){ // distancia del jugador a cada camino, de vez en cuando
  for(const R of st.rutas){
   let d=1e9
   for(let i=0;i<R.n-1;i++){const u=R.X[i+1]-R.X[i],v=R.Z[i+1]-R.Z[i],t=max(0,min(1,((jugador.x-R.X[i])*u+(jugador.z-R.Z[i])*v)/(u*u+v*v)));d=min(d,hypot(R.X[i]+u*t-jugador.x,R.Z[i]+v*t-jugador.z))}
   R.cerca=d
  }
 }
 // La gente se reparte entre todos los caminos, con más por donde está el jugador.
 function sortear(l){
  let t=0;for(const R of l)t+=R.peso*(1+3*exp(-R.cerca/45))
  t*=r();for(const R of l)if((t-=R.peso*(1+3*exp(-R.cerca/45)))<=0)return R
  return l[l.length-1]
 }
 function subirse(q,st,R,s,sentido){
  q.st=st;q.afuera=true;st.fuera.push(q)
  // Cada quien termina en un punto distinto del final del camino.
  q.R=R;q.s=s;q.g=sentido;q.tope=R.largo-(R.hasta<0?.3+max(0,min(9,R.largo-R.pie-2))*r():.12)
  q.seg=tramoDe(R,s);q.carril=r();q.par=null;q.estado=FUERA;q.demora=0;q.traba=0;q.cruza=null;q.plazo=0;q.paso=0
  q.revisa=0;q.ex=q.ez=0;q.quieto=q.permiso=0;q.cola=false;q.destino=0;q.frena=9;q.plazo=.2*r()
  return q
 }
 const carrilDe=(q,w)=>w*(.24+.64*q.carril)
 function poner(st,R,s,sentido){
  const q=subirse(nacer(),st,R,s,sentido),i=q.seg
  q.l=sentido*carrilDe(q,anchoEn(R,s,i));punto(R,s,q.l,i,lugar);q.x=lugar[0];q.z=lugar[1]
  q.y=cotaCamino(st.e,R,s,i,q.x,q.z,altura,puente)
  q.a=atan2(R.T[i][0]*sentido,R.T[i][1]*sentido);q.v=q.vel;q.pose=poseMarcha(q);q.cambio=1;q.fase=r()
  return q
 }
 const despejado=(st,x,z,d)=>{for(const o of st.fuera)if(abs(o.x-x)<d&&abs(o.z-z)<d)return false;return true}
 // Uno de cada cinco va acompañado y conversa hombro a hombro.
 function acompañar(st,q){
  if(r()>.2||anchoEn(q.R,q.s,q.seg)<.6)return
  const o=poner(st,q.R,q.s,q.g);o.par=q;o.vel=q.vel;o.carril=q.carril=.95;o.l=q.l=q.g*carrilDe(q,anchoEn(q.R,q.s,q.seg))
  o.l-=q.g*.6;o.alfa=q.alfa;punto(o.R,o.s,o.l,o.seg,lugar);o.x=lugar[0];o.z=lugar[1];if(q.celular&&q.pose!==poseMarcha(q))q.pose=poseMarcha(q)
 }
 // Reparto inicial por todos los caminos, en los dos sentidos.
 function* poblar(st,hora,aLaVista){
  if(!st.rutas.length)return
  acercar(st)
  metas(st,hora);let paso=0
  for(const c of st.bocas)for(let i=0,n=Math.round(c.meta),ya=0;i<n*3&&ya<n;i++){
   // Repartidos por tramos iguales del recorrido, para que ningún trecho quede vacío.
   const R=sortear(c.rutas),s=.8+(R.largo-1.6)*((ya+r())/n),k=tramoDe(R,s)
   if(paso++%6===5)yield
   if(R.K[k]===CALZADA)continue
   punto(R,s,0,k,lugar)
   if(!(aLaVista()||oculto(lugar[0],lugar[1]))||!despejado(st,lugar[0],lugar[1],1.3))continue
   const antes=st.fuera.length;acompañar(st,poner(st,R,s,r()<.5||R.hasta>=0?1:-1));ya+=st.fuera.length-antes
  }
 }
 // Alguien que viene de la ciudad: nace al final de un camino, sin que se vea.
 function llega(st,c){
  const R=sortear(c.calle)
  for(let i=0;i<3;i++){
   const s=i?R.pie+(R.largo-R.pie)*(.3+.7*r()):R.largo-.3-.8*r(),k=tramoDe(R,s);punto(R,s,0,k,lugar)
   if(R.K[k]===ANDEN&&oculto(lugar[0],lugar[1])&&despejado(st,lugar[0],lugar[1],1.2)){const q=poner(st,R,s,-1);q.alfa=0;acompañar(st,q);return true}
  }
  return false
 }
 // Quien pasó la boca sigue por el puente o la cebra hacia un destino.
 function sacar(st,q,boca){
  const l=st.porBoca.get(boca);if(!l)return false
  const R=sortear(l),x=q.x,z=q.z,u=R.T[0][0],v=R.T[0][1],s=max(.02,min(.5,(x-R.X[0])*u+(z-R.Z[0])*v)),a=q.a
  subirse(q,st,R,s,1);q.l=max(-R.H[0],min(R.H[0],-(x-R.X[0])*v+(z-R.Z[0])*u))
  punto(R,s,q.l,0,lugar);q.ex=x-lugar[0];q.ez=z-lugar[1];q.a=a;q.ruta=null
  return true
 }
 function pulso(st,dt,hora){
  st.reloj-=dt;if(st.reloj>0||!st.rutas.length)return
  st.reloj=.35+.5*r();acercar(st)
  metas(st,hora)
  for(const c of st.bocas)c.van=c.vienen=0
  let van=0,total=0
  for(const q of st.fuera){const c=st.bocas.find(c=>c.i===q.R.boca);if(q.g>0){c.van++;van++}else c.vienen++}
  for(const q of st.gente)if(q.estado===2&&q.fin===2){const c=st.bocas.find(c=>c.i===q.boca);if(c)c.van++}
  // Se atiende la boca más corta de gente en cada sentido.
  const falta=aforoTM(st.e,hora)*.87-st.gente.length;let a=null,b=null
  for(const c of st.bocas){
   total+=c.meta
   if(c.calle.length&&c.vienen<c.meta*.52+max(0,min(6,falta*.3))&&(!a||c.meta-2*c.vienen>a.meta-2*a.vienen))a=c
   if(c.van<c.meta*.48&&(!b||c.meta-2*c.van>b.meta-2*b.van))b=c
  }
  st.sobran=st.llena=van>total*.6;st.pide=b?b.i:-1
  if(a)llega(st,a)
 }
 // El relieve llega por páginas y los tableros se asientan con él: volver a
 // medir los que cambiaron, por tandas. Si no, la gente queda en la cota vieja.
 function* asentar(st){
  olvidarRasante(st.e)
  for(const R of st.rutas){
   if(!R.alto||R.X.every((x,i)=>abs(altura(x,R.Z[i])-R.suelo[i])<.03))continue
   yield* medirTablero(st.e,R,altura,puente)
   for(const q of st.fuera)if(q.R===R)q.y=undefined
   yield
  }
 }
 function revisar(st){
  const v=m.revision?.()??revisionRelieve
  if(st.revision!==v){st.revision=v;st.asiento=asentar(st)}
  if(!st.asiento)return
  const hasta=performance.now()+.3
  do{if(st.asiento.next().done){st.asiento=null;break}}while(performance.now()<hasta)
 }
 // ---- Un paso ---------------------------------------------------------------------
 function andar(st,q,dt,calle,gente,cuadro){
  const R=q.R,g=q.g;let i=q.seg=tramoDe(R,q.s,q.seg)
  const hx=R.T[i][0]*g,hz=R.T[i][1]*g,rx=-hz,rz=hx,w=anchoEn(R,q.s,i),c=q.l*g,k=R.K[i]
  let v=q.vel
  // Pendiente: subiendo se acorta el paso.
  if(k===PUENTE&&q.pend)v*=1-min(.3,abs(q.pend)*(q.pend>0?1.5:.6))
  const par=q.par;let lugarPar=0
  if(par){
   // Van hombro a hombro mientras quepan; donde no, cada uno sigue por su cuenta.
   lugarPar=par.l*g-.6
   if(!par.vivo||par.R!==R||!par.afuera||par.g!==g||lugarPar<-w-.05||(par.x-q.x)**2+(par.z-q.z)**2<.2)q.par=null
   else{const falta=(par.s-q.s)*g;v=max(0,(par.v||0)+max(-.6,min(.3,falta*.9)));if(par.v<.05&&abs(falta)<.12)v=0}
  }
  // ---- Los demás. De lejos basta con mirar a los lados cada pocos cuadros.
  cerca.length=0
  const cada=q.d2<500?1:q.d2<2200?2:4,piensa=(cuadro+q.id)%cada===0||q.traba>0
  let destino=q.destino,frena=q.frena
  if(piensa){
   destino=par&&q.par?lugarPar:carrilDe(q,w);frena=9
   // La lista de quienes andan cerca se rehace cada tercera vez que se mira.
   const l=q.veci??=[]
   if(--q.revisa<=0||q.revisa>3){q.revisa=3;l.length=0;for(const o of gente)if(o!==q){const x=o.x-q.x,z=o.z-q.z;if(x*x+z*z<25)l.push(o)}}
   for(const o of l)if(o.afuera&&o.vivo&&o!==par&&o.par!==q){const x=o.x-q.x,z=o.z-q.z;if(x*x+z*z<16&&abs(o.y-q.y)<1.7)cerca.push(o)}
   if(q.s<5||R.hasta>=0&&q.s>R.largo-5)for(const o of st.gente){const x=o.x-q.x,z=o.z-q.z;if(x*x+z*z<9)cerca.push(o)}
   if(k===ANDEN&&q.d2<1600&&calle?.peatones)for(const o of calle.peatones){const x=o.px-q.x,z=o.pz-q.z;if(x*x+z*z<12)cerca.push({x:o.px,z:o.pz,v:0,a:0})}
   if(q.d2<16&&!(abs(jugador.y-q.y)>1.7))cerca.push(jugador)
   let desvio=null,prox=9,frente=false,cola=false
   // Con el paso trancado un rato, cada quien pide permiso y pasa de medio lado.
   const terco=q.permiso>0
   for(let j=0;j<cerca.length;j++){
    const o=cerca[j],x=o.x-q.x,z=o.z-q.z,al=ALFRENTE[j]=x*hx+z*hz,lat=ALLADO[j]=x*rx+z*rz
    if(al<-.2||abs(lat)>1.2)continue
    const suya=SUYA[j]=(o.v||0)*(sin(o.a||0)*hx+cos(o.a||0)*hz)
    if(al>.2&&suya<-.2)frente=true
   }
   for(let j=0;j<cerca.length;j++){
    const o=cerca[j],al=ALFRENTE[j],lat=ALLADO[j],suya=SUYA[j]
    if(al<-.2||abs(lat)>.68)continue
    if(suya<.25){
     const lado=lat>.24?-1:1;let n=c+lat+lado*CUERPO
     if(abs(n)>w)n=abs(c+lat-lado*CUERPO)<=w?c+lat-lado*CUERPO:max(-w,min(w,n))
     if(al<prox){prox=al;desvio=n}
     if(al<.95&&abs(lat)<.42){if(al>.2&&o.cola&&o.g===g)cola=true;if(!terco||cola)frena=min(frena,al<.5?0:.3)}
    }else if((al>.02||al>-.02&&o.id<q.id)&&al<1.9&&abs(lat)<.5){
     // Más lento adelante: pasar por la izquierda si no viene nadie; si no, seguirlo.
     const n=c+lat-CUERPO
     if(suya<v-.06&&!frente&&n>=-w&&al<prox){prox=al;desvio=n}
     if(!terco)frena=min(frena,max(0,suya+(al-.8)*1.3))
    }
   }
   if(desvio!==null&&!(par&&prox>1.6))destino=desvio
   q.destino=destino;q.frena=frena;q.cola=cola
  }else if(par&&q.par)destino=lugarPar
  // ---- La calzada
  let esperaCruce=false
  if(k!==CALZADA||!q.cruza){
   q.cruza=null
   for(const cr of R.cruces){
    const d=g>0?cr[0]-q.s:q.s-cr[1];if(d<-.3||d>1.6)continue
    // El primero en llegar decide; quien acompaña cruza con su pareja.
    if((q.plazo-=dt)<=0){
     q.plazo=.25;punto(R,cr[g>0?0:1],0,tramoDe(R,cr[g>0?0:1],i),A);punto(R,cr[g>0?1:0],0,tramoDe(R,cr[g>0?1:0],i),B)
     q.verde=par&&par.R===R?par.cruza===cr||par.verde:hayPaso(A,B,q.vel*1.1,calle?.vehiculos??[],q.demora,q.s<R.sobre?q.y-altura(q.x,q.z):0)
    }
    if(q.verde&&d<.75)q.cruza=cr
    else if(!q.verde){esperaCruce=d<.7;frena=min(frena,max(0,(d-.38)*1.6))}
    break
   }
  }else v*=1.1
  if(q.cruza&&(g>0?q.s>q.cruza[1]:q.s<q.cruza[0]))q.cruza=null
  q.demora=esperaCruce?q.demora+dt:max(0,q.demora-dt);if(esperaCruce)q.cola=true
  // Un carro del jugador que se viene encima por el andén.
  if(calle?.conduce&&q.d2<120){
   const x=q.x-jugador.x,z=q.z-jugador.z,f=(x*jugador.u+z*jugador.v)*(calle.conduce<0?-1:1)
   if(f>0&&f<3.8+abs(calle.conduce)*.8&&abs(x*jugador.v-z*jugador.u)<2.2&&k!==CALZADA)frena=0
  }
  v=min(v,frena)
  q.v=v>q.v?min(v,q.v+dt*1.7):max(v,q.v-dt*4.5)
  const lateral=(.12+.42*max(q.v,q.estado===FUERA&&!esperaCruce?.35:.1))*dt
  let l=c+max(-lateral,min(lateral,destino-c));l=max(-max(w,abs(c)-lateral),min(max(w,abs(c)-lateral),l))
  let s=q.s+g*q.v*dt
  // ---- Final del camino y boca
  if(g>0&&s>R.largo-.05)s=R.largo-.05
  if(g<0&&s<.02)s=.02
  i=tramoDe(R,s,i);punto(R,s,l*g,i,lugar)
  const ex=q.ex,ez=q.ez
  if(ex||ez){const f=exp(-dt*3);q.ex*=f;q.ez*=f;if(abs(q.ex)+abs(q.ez)<.004)q.ex=q.ez=0}
  let x=lugar[0]+q.ex,z=lugar[1]+q.ez
  // Nadie se pega a otro: se espera, y si no hay cómo, se pasa de lado.
  let choca=false
  const roza=q.permiso>0?0:.152
  for(const o of cerca){const X=o.x-x,Z=o.z-z,U=o.x-q.x,V=o.z-q.z,d=X*X+Z*Z;if(d<roza&&d<U*U+V*V-1e-7){choca=true;break}}
  if(choca){
   q.v=max(0,q.v-dt*6);q.traba+=dt;s=q.s;i=q.seg;q.ex=ex;q.ez=ez;punto(R,s,l*g,i,lugar);x=lugar[0]+q.ex;z=lugar[1]+q.ez
   for(const o of cerca){const X=o.x-x,Z=o.z-z,U=o.x-q.x,V=o.z-q.z,d=X*X+Z*Z;if(d<roza&&d<U*U+V*V-1e-7){x=q.x;z=q.z;l=c;break}}
  }else q.traba=max(0,q.traba-dt*.6)
  q.quieto=q.cola||q.v>.12?0:q.quieto+dt;q.permiso-=dt
  if(q.quieto>1.4){q.quieto=0;q.permiso=1.8}
  const dx=x-q.x,dz=z-q.z,paso=hypot(dx,dz)
  q.s=s;q.l=l*g;q.seg=i;q.x=x;q.z=z
  let y=cotaCamino(st.e,R,s,i,x,z,altura,puente,q.y)
  // En la esquina de una rampa doble la cota se alcanza andando, no de un salto.
  if(q.y!==undefined&&abs(y-q.y)<1){const d=.03+paso*1.1;y=max(q.y-d,min(q.y+d,y))}
  if(paso>.002&&dt&&q.y!==undefined){const p=max(-.2,min(.2,(y-q.y)/paso));q.pend+=(p-q.pend)*min(1,dt*5)}
  q.y=y;q.lado=0
  const rumbo=q.v>.15&&paso>.003?atan2(dx,dz):atan2(hx,hz)
  q.a=giro(q.a+giro(rumbo-q.a)*min(1,dt*(q.v>.15?7:4)))
  // En el bordillo se mira a los dos lados.
  if(esperaCruce&&q.vistazo>1.2)q.vistazo=.6+.6*r(),q.mira=q.mira>0?-1:1
  q.activo=!!q.cruza&&R.K[i]===CALZADA
  q.nivel=s<R.sobre?y-altura(x,z):0
  if(q.activo)cruzando.push(q)
  // Tras una descarga grande, quien ya va por el andén y no se ve no hace falta.
  if(g>0&&st.sobran&&s>R.pie+20&&oculto(x,z)){st.sobran=false;morir(q);return}
  const adentro=g<0?s<=.12&&!q.ex:R.hasta>=0&&s>=q.tope
  if(adentro){
   // Se cede el paso a quien está justo en la boca.
   if(q.demora<4&&st.gente.some(o=>!o.marco&&abs(o.x-x)<.42&&abs(o.z-z)<.42)){q.demora+=dt+dt;q.v=0;q.cola=true}
   else m.entrar(st,q)
  }else if(g>0&&R.hasta<0&&s>=q.tope)terminar(q)
 }
 // Se acabó el camino. Si lo están mirando de cerca se queda ahí como quien
 // espera a alguien, y si no lo dejan de mirar se devuelve por donde vino.
 function terminar(q){
  if(oculto(q.x,q.z)){q.estado=SEESFUMA;return}
  q.estado=PARADO;q.t=14+16*r();q.v=0
 }
 function detenerse(q,dt){
  q.v=0;q.t-=dt
  const R=q.R,i=q.seg,mira=atan2(R.Nx[i],R.Nz[i])
  if(q.pose>=m.ANDA)posar(q,poseQuieta(q))
  q.a+=giro(mira-q.a)*min(1,dt*2)
  if(oculto(q.x,q.z))q.estado=SEESFUMA
  else if(q.t<0){q.estado=FUERA;q.g=-1;q.traba=0;q.cruza=null}
 }
 function actualizar(estaciones,dt,calle,cuadro=0){
  cruzando.length=0;todos.length=0
  for(const st of estaciones)if(st.listo){revisar(st);st.puerta.length=0;for(const q of st.fuera){todos.push(q);if(q.s<4||q.R.hasta>=0&&q.s>q.R.largo-4)st.puerta.push(q)}}
  for(const st of estaciones)if(st.listo)for(let i=st.fuera.length-1;i>=0;i--){
   const q=st.fuera[i];if(!q)continue
   if(q.estado===SEESFUMA){
    // A espaldas del jugador se va de una vez; a lo lejos, desvaneciéndose.
    q.activo=false;q.v=0
    if((q.alfa-=dt/.5)<=0||q.d2<LEJOS*LEJOS&&oculto(q.x,q.z))morir(q)
    continue
   }
   if(q.alfa<1)q.alfa=min(1,q.alfa+dt/.5)
   if(q.estado===PARADO)detenerse(q,dt)
   else{
    andar(st,q,dt,calle,todos,cuadro)
    if(!q.vivo||!q.afuera)continue
    if(q.v<.1){if((q.paso+=dt)>.3)posar(q,q.celular&&q.demora>2?m.CELULAR:0)}
    else{q.paso=0;if(q.v>.18&&q.pose<m.ANDA)posar(q,poseMarcha(q))}
   }
   animar(q,dt)
  }
 }
 const todos=[],ALFRENTE=[],ALLADO=[],SUYA=[]
 return {preparar,poblar,sacar,pulso,actualizar,cruzando}
}
