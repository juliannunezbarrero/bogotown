// Accesos de la T1 · guion: quién llega, quién se va y en qué carro.
// Simulación pura, sin Three. Cada carro y cada persona corre un generador que
// cede el turno una vez por cuadro, así cada ciclo se lee de corrido.
import {salidas,llegadas,CEDA,TAXIS,bahiasSalidas,bahiasLlegadas,filaTaxi,alPuesto,espera,entreBahias,aPuerta,adentro,desdeEquipaje,aBahia,aFila,aPie,puertaCerca,puertasDe,deBus,cotaPie,PISO1,PISO2} from './elDoradoAccesoVias.js'
import {FICHAS,PINTURA,COLOR,flota} from './elDoradoAccesoFichas.js'
const {PI,sin,cos,min,max,hypot,atan2,abs,floor,ceil,sqrt}=Math
const suave=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const giroA=(a,b)=>atan2(sin(b-a),cos(b-a))

export function crearGuion(movil=false,semilla=20261221){
 let sem=semilla;const azar=()=>(sem=sem*16807%2147483647)/2147483647,entre=(a,b)=>a+(b-a)*azar(),uno=l=>l[floor(azar()*l.length)]
 const sortear=b=>{const l=b.puertas;let a=azar()*l.reduce((s,q)=>s+q[1],0);for(const [p,w] of l)if((a-=w)<=0)return p;return l[0][0]}
 const mitad=n=>movil?ceil(n/2):n
 const sim={t:0,dt:0,cuadro:0,movil,carros:[],personas:[],taxis:[],cola:[],pedidos:[],externos:[],jugador:{u:1e5,v:0,y:0,auto:false},
  // acceso() pone la cota del piso y si un punto cae dentro del cuadro.
  nivelEn:(u,v,r,s,carril)=>carril.deck?6.2:0,cota:null,enCuadro:()=>true,atendidos:false,marco:0,controles:0,
  cuenta:{bajaron:0,subieron:0,ciclosSalidas:0,ciclosLlegadas:0,taxisCargados:0,taxisVacios:0,taxisNuevos:0,tandas:0,aTaxi:0,aRecogida:0,aPie:0}}
 const bahias=[...bahiasSalidas,...bahiasLlegadas].map(b=>({...b,libre:true}))
 const deSalidas=bahias.filter(b=>b.carril===salidas),deLlegadas=bahias.filter(b=>b.carril===llegadas)
 // Lejos de verdad, o al menos a 150 m y fuera del cuadro.
 const lejos=(u,v)=>{const d=hypot(u-sim.jugador.u,v-sim.jugador.v);return d>230||d>150&&!sim.enCuadro(u,v)}
 function* pausa(s){for(let t=0;t<s;t+=sim.dt)yield}
 function* hasta(c,limite=Infinity){for(let t=0;t<limite;t+=sim.dt){if(c())return true;yield}return false}

 // --- Personas ---------------------------------------------------------------
 const nueva=(q,grupo)=>{const p={q,grupo,u:0,v:0,y:-50,a:0,alfa:0,vel:0,anim:'quieto',maleta:0,dentro:null,visto:-9,congelado:0,guion:null,libre:true,paso:1.1+azar()*.3,lado:(azar()-.5)*1.4};sim.personas.push(p);return p}
 const ocultar=p=>{p.dentro=p.asiento=p.coche=null;p.y=-50;p.alfa=0;p.vel=0;p.maleta=0;p.calzada=false}
 const pisar=p=>{p.y=cotaPie(p.u,p.v,p.y>2)}
 const mirarA=(p,a,k=8)=>{p.a+=giroA(p.a,a)*min(1,sim.dt*k)}
 function estorbo(p,r){
  let m=9;const c=cos(r),s=sin(r)
  const ver=(u,v)=>{const x=u-p.u,z=v-p.v;if(abs(x)>1.5||abs(z)>1.5)return;const f=x*c+z*s;if(f>.05&&abs(x*s-z*c)<.4)m=min(m,f)}
  for(const o of sim.personas)if(o!==p&&!o.dentro&&o.alfa>0&&abs(o.y-p.y)<1)ver(o.u,o.v)
  if(abs(sim.jugador.y-p.y)<1.2)ver(sim.jugador.u,sim.jugador.v)
  return m
 }
 // Camina por los puntos y cede el paso a quien tenga delante, sin trabarse.
 function* andar(p,puntos,rapido=1){
  p.anim='quieto'
  for(let i=0;i<puntos.length;i++){
   const [U,V]=puntos[i],ultimo=i===puntos.length-1
   for(let terco=0;;){
    const x=U-p.u,z=V-p.v,d=hypot(x,z);if(d<(ultimo?.07:.5))break
    const r=atan2(z,x),e=estorbo(p,r);let meta=p.paso*rapido*(ultimo?min(1,.3+d*1.1):1)
    if(e<.9&&terco<2.2){meta*=max(0,(e-.35)/.55);terco+=sim.dt}else if(e>=.9)terco=max(0,terco-sim.dt)
    p.vel+=max(-4*sim.dt,min(2.6*sim.dt,meta-p.vel))
    const g=giroA(p.a,r);p.a+=g*min(1,sim.dt*6)
    const paso=min(d,p.vel*sim.dt*max(.25,cos(g)));p.u+=cos(r)*paso;p.v+=sin(r)*paso;pisar(p)
    yield
   }
  }
  p.vel=0
 }
 // Punto del carro: x hacia la derecha, z hacia atrás.
 const enCarro=(V,x,z)=>[V.u-sin(V.r)*x-cos(V.r)*z,V.v+cos(V.r)*x-sin(V.r)*z]
 const asientoDe=(V,k)=>{
  const F=V.F,alza=min(V.bus?.95:.6,max(-.06,F.h-1.5))
  if(k<0)return [V.bus?-.72:-.37,V.bus?F.p[0][0]+.55:V.modelo==='sprinter'?-1.35:V.modelo==='h1'?-.85:-F.b*.06-.02,alza]
  if(V.bus||V.modelo==='sprinter')return [k%2?-.62:.62,(V.bus?-2.4:-.1)+floor(k/2)*.95,alza]
  if(V.modelo==='h1')return [k%2?-.42:.42,.35+floor(k/2)*.85,alza]
  const atras=F.b-.52;return [...[[.37,atras],[-.37,atras],[.37,-F.b*.06-.02],[0,atras]][k%4],alza]
 }
 function seguir(p){const V=p.dentro,[x,z,h]=p.asiento;[p.u,p.v]=enCarro(V,x,z);p.y=V.y+h;p.a=V.r;p.vel=0}
 const sentar=(p,V,k)=>{p.dentro=V;p.asiento=asientoDe(V,k);p.alfa=1;p.anim='sentado';p.calzada=false;seguir(p)}
 const umbral=V=>(V.F.p[0][0]+V.F.p.at(-1)[0])/2+(V.F.corre?0:.12)
 // Entre el asiento y el andén, por la puerta abierta.
 function* cruzar(p,V,k,baja){
  const F=V.F,z=umbral(V),A=asientoDe(V,k),fuera=[F.w+(F.corre?.5:.62),z,0],vano=[F.w-.2,z,A[2]*.5]
  const [fu,fv]=enCarro(V,...fuera);fuera[2]=cotaPie(fu,fv,V.y>2)-V.y
  p.dentro=null;p.calzada=false
  for(const [a,b] of baja?[[A,vano],[vano,fuera]]:[[fuera,vano],[vano,A]]){
   const seg=max(.45,hypot(a[0]-b[0],a[1]-b[1])/1.05)
   for(let t=0;t<seg;t+=sim.dt){
    const e=suave(t/seg);[p.u,p.v]=enCarro(V,a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e);p.y=V.y+a[2]+(b[2]-a[2])*e
    mirarA(p,V.r+(baja?PI/2:b===A?0:-PI/2),6);p.anim=(baja?a===A&&t/seg<.5:b===A&&t/seg>.55)?'sentado':'sube';yield
   }
  }
  if(baja){[p.u,p.v]=enCarro(V,fuera[0],z);pisar(p);p.anim='quieto'}else sentar(p,V,k)
 }
 // Rodea la esquina, espera el baúl abierto y mete o saca la maleta.
 function* alBaul(p,V,k,saca){
  const F=V.F
  if(saca)yield* andar(p,[enCarro(V,F.w+.75,umbral(V)+.95),enCarro(V,F.w+.6,F.z1+.25)])
  else yield* andar(p,[enCarro(V,F.w+.6,F.z1+.3)])
  yield* hasta(()=>!V.enBaul||V.enBaul===p,9);V.enBaul=p;p.calzada=true
  yield* andar(p,[enCarro(V,.2,F.z1+.62)]);yield* hasta(()=>V.baul>.9,4)
  p.anim='carga';const seg=entre(1.4,2.6)
  for(let t=0;t<seg;t+=sim.dt){mirarA(p,V.r);if(t>seg*.55)p.maleta=saca?1:0;yield}
  p.maleta=saca?1:0;yield* andar(p,[enCarro(V,F.w+.55,F.z1+.35)]);p.calzada=false;if(V.enBaul===p)V.enBaul=null
 }
 // Baja del carro, saca la maleta, a veces se despide y entra por su puerta.
 function* llegar(p,V,k,b){
  yield* pausa(.4+k*(V.bus?1.7:1.4));yield* hasta(()=>V.puerta>.85&&!V.enPuerta);V.enPuerta=p
  yield* cruzar(p,V,k,true)
  const suelta=()=>{if(V.enPuerta===p)V.enPuerta=null}
  if(!V.F.q){p.maleta=p.lleva?1:0;yield* andar(p,[enCarro(V,V.F.w+1.5,umbral(V)-.8-k*.3)]);suelta()}
  else if(p.lleva){suelta();yield* alBaul(p,V,k,true)}
  else{yield* andar(p,[enCarro(V,V.F.w+1.3+k*.4,umbral(V)-.8)]);suelta()}
  if(V.despide&&!V.abrazo){
   const o=V.despide;yield* hasta(()=>!o.dentro&&o.enSitio,9)
   yield* andar(p,[enCarro(V,V.F.w+1.6,umbral(V)+.85)]);V.abrazo=true
   for(let t=0;t<3.8;t+=sim.dt){mirarA(p,atan2(o.v-p.v,o.u-p.u));p.anim=t>2.8?'saluda':'abrazo';yield}
   V.despedido=true
  }
  p.fuera=true;sim.cuenta.bajaron++
  const puerta=V.porPuerta;yield* andar(p,aPuerta(b,puerta,p.u,p.v,p.lado*.8))
  // En el umbral la persona cambia de dueño. Si nadie la toma, sigue sola.
  p.entrega={puerta:puerta.num[2],nivel:2};yield;yield
  yield* andar(p,adentro(puerta).map(([u,v],i,l)=>i>l.length-4||u<-60?[u,v]:[u+p.lado*.4,v+p.lado*.4]))
 }
 function* despedir(p,V,k){
  yield* pausa(1);yield* hasta(()=>V.puerta>.85&&!V.enPuerta);V.enPuerta=p;yield* cruzar(p,V,k,true)
  yield* andar(p,[enCarro(V,V.F.w+1.6,umbral(V)-.1)]);V.enPuerta=null;p.enSitio=true
  yield* hasta(()=>{const o=V.viajeros.find(o=>o!==p);mirarA(p,atan2(o.v-p.v,o.u-p.u),4);p.anim=V.abrazo?'abrazo':'espera';return V.despedido},40)
  p.anim='saluda';yield* pausa(2);yield* andar(p,[enCarro(V,V.F.w+(V.F.corre?.5:.62),umbral(V))]);yield* cruzar(p,V,k,false);p.fuera=true
  yield* hasta(()=>!V.activo)
 }
 const corrido=(l,d)=>l.map(([u,v],i)=>i<l.length-1?[u+d,v+d*.4]:[u+d*.7,v])
 // Sale de detrás del muro del fondo de equipaje, cuando nadie mira hacia allá.
 function* nacer(p,ruta,k){
  const [u,v]=ruta[0],norte=v<-30
  yield* hasta(()=>!sim.solo&&(!sim.enCuadro(u,v)||hypot(u-sim.jugador.u,v-sim.jugador.v)>58))
  p.u=u+(norte?p.lado*2:-azar()*3);p.v=v+(norte?-azar()*3:p.lado*1.5);p.y=PISO1;p.a=norte?PI/2:0;p.alfa=1;p.maleta=azar()<(k<2?.84:.15)?1:0
 }
 function* subir(p,V,k){
  const F=V.F,grande=!F.q
  yield* pausa(.2+k*(grande?1.4:.7))
  if(!grande&&p.maleta)yield* alBaul(p,V,k,false)
  yield* andar(p,[enCarro(V,F.w+1.25,umbral(V)+(grande?0:.3))]);yield* hasta(()=>V.puerta>.85&&!V.enPuerta);V.enPuerta=p
  yield* andar(p,[enCarro(V,F.w+(F.corre?.5:.62),umbral(V))]);yield* cruzar(p,V,k,false)
  V.enPuerta=null;p.maleta=0;p.fuera=true;V.subidos++;sim.cuenta.subieron++
  yield* hasta(()=>!V.activo)
 }
 // Zona de aplicaciones, vans y buses: espera en su bahía con el celular.
 function* irse(p,pedido,k,ruta){
  let b=pedido.origen
  if(ruta){yield* pausa(k*.7);yield* nacer(p,ruta,k);yield* andar(p,corrido(ruta.slice(1),p.lado*.2))}
  yield* andar(p,aBahia(b,pedido.puerta,espera(b,k)));p.enSitio=true
  const pose=uno(['celular','celular','espera','quieto'])
  for(;;){
   const destino=pedido.bahia
   if(destino&&destino!==b){
    p.enSitio=false;yield* andar(p,entreBahias(b,destino,k));b=destino;p.enSitio=true;continue
   }
   if(destino&&pedido.coche?.listo)break
   const f=b.eje==='u'?PI/2:0;mirarA(p,pose==='celular'?f+p.lado*.4:f-1.2+p.lado*.3,3);p.anim=pose;yield
  }
  yield* subir(p,pedido.coche,k)
 }
 // --- Fila de personas de los taxis ------------------------------------------
 const R=[0];for(let i=1;i<filaTaxi.length;i++)R.push(R[i-1]+hypot(filaTaxi[i][0]-filaTaxi[i-1][0],filaTaxi[i][1]-filaTaxi[i-1][1]))
 const enFila=s=>{let i=1;while(i<R.length-1&&R[i]<s)i++;const t=min(1,max(0,(s-R[i-1])/(R[i]-R[i-1]))),a=filaTaxi[i-1],b=filaTaxi[i];return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,atan2(b[1]-a[1],b[0]-a[0])]}
 function* tomarTaxi(p,g,k,ruta,desde=[]){
  if(ruta){yield* pausa(k*.6);yield* nacer(p,ruta,k);yield* andar(p,corrido(ruta.slice(1),p.lado*.2))}
  else yield* andar(p,[...desde,filaTaxi[0]])
  // El primero del grupo guarda el puesto de los suyos, que vienen al lado.
  if(!g.enCola){g.enCola=true;g.orden=sim.ordenes=(sim.ordenes??0)+1;for(const o of g.personas){o.s=0;sim.cola.push(o)}}
  const pose=uno(['celular','espera','quieto','quieto'])
  while(!g.coche){
   const i=sim.cola.indexOf(p),puesto=R.at(-1)-i*.98,delante=i?sim.cola[i-1].s-.86:Infinity
   const falta=min(puesto,delante)-p.s,meta=falta>.05?min(1.15,falta*1.5+.12):0
   p.vel+=max(-4*sim.dt,min(2.4*sim.dt,meta-p.vel));if(falta<=.05)p.vel=0
   p.s=max(0,p.s+p.vel*sim.dt);const [u,v,r]=enFila(p.s),d=hypot(u-p.u,v-p.v),paso=min(d,(p.vel+.6)*sim.dt)
   if(d>1e-3){p.u+=(u-p.u)/d*paso;p.v+=(v-p.v)/d*paso}
   pisar(p);mirarA(p,r,5);p.anim=pose;p.enSitio=p.vel<.05&&d<.1;yield
  }
  yield* pausa(k*.35);yield* andar(p,alPuesto[g.coche.puesto]);yield* subir(p,g.coche,k)
 }
 const libres=grupo=>sim.personas.filter(p=>p.libre&&p.grupo===grupo&&!p.ajena)
 const tomar=(p,guion)=>{
  p.libre=p.fuera=p.enSitio=p.fin=false;p.coche=null
  p.guion=(function*(){yield* guion;if(!p.dentro&&p.alfa>0)for(let t=0;t<.8;t+=sim.dt){p.alfa=1-t/.8;yield}ocultar(p);p.libre=p.fin=true})()
  return p
 }
 // Listo si ya cumplió, o si lleva rato sin responder (asustado o caído).
 const cumplio=p=>p.fuera||p.congelado>14||p.libre

 // --- Carros -----------------------------------------------------------------
 const O={},P={}
 const lado=(V,s)=>{const m=V.man;return m?m.d0+(m.d1-m.d0)*suave((s-m.s0)/(m.s1-m.s0)):V.d}
 function pose(V,s,o){
  V.carril.en(s,O);const d=lado(V,s),q=(lado(V,s+.4)-lado(V,s-.4))/.8
  o.u=O.u-sin(O.r)*d;o.v=O.v+cos(O.r)*d;o.r=O.r+atan2(q,1);return o
 }
 const vestir=(V,tipo)=>{
  V.tipo=tipo;V.modelo=uno(flota(tipo,movil));const F=V.F=FICHAS[V.modelo];V.largo=F.z1-F.z0;V.bus=V.largo>8;V.centro=(F.z0+F.z1)/2;V.w=F.w
  V.color=COLOR[tipo]??uno(PINTURA);V.placa=floor(azar()*8);V.circulos=[]
  const l=V.largo/2-F.w*.93,n=max(3,ceil(V.largo/F.w*.72));for(let i=0;i<n;i++)V.circulos.push(V.centro-l+2*l*i/(n-1))
  V.formas=V.circulos.map(z=>[0,z,F.w]);for(const z of [F.z0+.28,F.z1-.28])for(const x of [.28-F.w,F.w-.28])V.formas.push([x,z,.28])
 }
 const quieto=e=>e.vel<.1
 // Cuánto quedaría libre si el carro corriera a la distancia d del eje en l metros.
 function probar(V,l,d,alcance,fijas){const m=V.man;V.man={s0:V.s,s1:V.s+l,d0:lado(V,V.s),d1:d};const x=espacio(V,alcance,fijas);V.man=m;return x}
 // Un vehículo ajeno quieto no se va a mover: se frena lejos y se rodea por el otro
 // carril, como a cualquier carro mal parqueado. Antes el primero lo rozaba, se
 // detenía para siempre y trancaba el andén completo.
 // Antes de cambiarse mira atrás y al lado, a quien ya viene por el otro carril.
 const vieneAlguien=V=>{
  const mira=(u,v,vel,largo)=>{const x=u-V.u,z=v-V.v,f=x*cos(V.r)+z*sin(V.r),d=-x*sin(V.r)+z*cos(V.r);return d<-.5&&d>-4.2&&f<(V.largo+largo)/2+3&&f>-((V.largo+largo)/2+3+vel*2.4)}
  return sim.carros.some(W=>W!==V&&W.activo&&W.carril===V.carril&&mira(W.u,W.v,W.vel,W.largo))||sim.externos.some(e=>abs(e.nivel-V.nivel)<=2.4&&!quieto(e)&&mira(e.u,e.v,e.vel,4.4))
 }
 function rodear(V){
  if(V.man||V.parqueo||V.d>.1||(sim.cuadro+V.id)%6)return
  if(V.esquiva){
   if(probar(V,8,0,22,true)>=21&&probar(V,8,0,10)>=9.5){V.man={s0:V.s,s1:V.s+8,d0:V.d,d1:0};V.esquiva=false}
   if(!(V.trabado>2)||V.man)return
  }
  else if(!(V.fija<16)||V.meta-V.s<V.fija+4)return
  if(vieneAlguien(V))return
  for(const d of [-.8,-1.5,-2.2,-2.9])if(d<V.d-.3)for(const l of [9,6.5])if(probar(V,l,d,24,true)>=23&&probar(V,l,d,11)>=10.4){V.man={s0:V.s,s1:V.s+l,d0:V.d,d1:d};V.esquiva=true;return}
 }
 // Una bahía no sirve con un carro ajeno adentro, en su entrada o en su salida.
 const tapada=b=>sim.externos.some(e=>{
  if(abs(e.nivel-(b.carril.deck?6.2:0))>2.4||!quieto(e))return false
  const x=e.u-b.u,z=e.v-b.v,f=x*cos(b.r)+z*sin(b.r),d=b.d-x*sin(b.r)+z*cos(b.r);return d>-1.9&&d<b.d+1.95&&f>-b.largo/2-13&&f<b.largo/2+8
 })
 // Metros libres antes de que la carrocería toque algo por su recorrido. Cada carro
 // son varios círculos a lo largo y uno pequeño en cada esquina.
 // Con fijas, mira sólo los vehículos ajenos quietos, y con más margen: se planea
 // con holgura y se pasa con lo justo.
 function espacio(V,alcance,fijas=false){
  if(fijas&&!sim.externos.length)return alcance
  const obst=[],R0=alcance+V.largo+8,apuro=V.trabado>20?-.4:0
  const pon=(u,v,r,q,sobra)=>{const c=cos(r),s=sin(r);for(const [x,z,w] of q.formas)obst.push([u-s*x-c*z,v+c*x-s*z,w+sobra])}
  const cerca=W=>abs(W.u-V.u)<R0&&abs(W.v-V.v)<R0
  // Tras veinte segundos trabado contra otro de los nuestros se pasa más apretado.
  if(!fijas)for(const W of sim.carros){
   if(W===V||!W.activo||!cerca(W))continue
   const mismo=W.carril===V.carril;if(!mismo&&!(W.s>(W.carril===salidas?CEDA.linea:CEDA.cruce-20)&&V.s>(V.carril===salidas?CEDA.linea:CEDA.cruce)-40))continue
   pon(W.u,W.v,W.r,W,.07+apuro)
   // A quien se está incorporando adelante se le cede el carril completo.
   if(W.man&&W.man.d1===0&&mismo&&W.s>V.s+1&&!V.man){V.carril.en(W.s,P);pon(P.u,P.v,P.r,W,.07+apuro)}
  }
  for(const e of sim.externos)if(abs(e.nivel-V.nivel)<=2.4&&cerca(e)&&(!fijas||quieto(e)))for(const z of e.circulos)obst.push([e.u-cos(e.r)*z,e.v-sin(e.r)*z,e.w+(!quieto(e)?.12:fijas?.2:.02)])
  if(!fijas)for(const p of sim.personas)if(p.calzada&&!p.dentro&&cerca(p)&&abs(p.y-V.y)<2)obst.push([p.u,p.v,.33])
  const j=sim.jugador;if(!fijas&&!j.auto&&abs(j.y-V.y)<2.2&&cerca(j))obst.push([j.u,j.v,.65])
  if(!obst.length)return alcance
  const toca=(s,l)=>{pose(V,s,P);const c=cos(P.r),n=sin(P.r);for(const [x,z,w] of V.formas){const U=P.u-n*x-c*z,W=P.v+c*x-n*z;for(const o of l){const a=U-o[0],b=W-o[1],r=w+o[2];if(a*a+b*b<r*r)return true}}return false}
  // A lo que ya está dentro del margen se le exige la lámina, sin margen. Sólo se
  // descarta lo que ya se está tocando de verdad: así nadie queda trabado.
  const l=[];for(const o of obst)if(!toca(V.s,[o]))l.push(o);else{const e=[o[0],o[1],o[2]-.09];if(!toca(V.s,[e]))l.push(e)}
  for(let d=.35;d<alcance;d+=d<4?.35:.9)if(toca(V.s+d,l))return d
  return alcance
 }
 function mover(V){
  const dt=sim.dt;let meta=min(11,V.carril.velocidad(V.s+3),V.carril.velocidad(V.s+11)*1.2)
  if(V.man)meta=min(meta,V.bus?3.2:3.9)
  if(V.s>V.carril.zona[0]&&V.s<V.carril.zona[1])meta=min(meta,V.bus?5.6:6.4)
  V.fija=(sim.cuadro+V.id)%3&&V.fija!==undefined?V.fija-V.vel*dt:V.man?99:espacio(V,20,true);rodear(V)
  if(V.fija<19&&!V.man&&!V.esquiva)meta=min(meta,sqrt(4.4*max(0,V.fija-6)))
  const falta=V.meta-V.s;meta=falta<=.03?0:min(meta,sqrt(3.4*max(0,falta-.02))+.12)
  if(meta>.01){
   // El barrido se repite cuadro de por medio; entre uno y otro se descuenta lo andado.
   V.libre=(sim.cuadro+V.id)%2||V.man||V.vel<2?espacio(V,V.vel*V.vel/4.4+5.5):V.libre-V.vel*dt
   meta=min(meta,sqrt(4.4*max(0,V.libre-1.2)))
  }
  const antes=V.vel;V.vel+=max(-5.2*dt,min((V.bus?1.1:1.9)*dt,meta-V.vel));if(meta===0&&V.vel<.15||V.vel<0)V.vel=0
  V.freno=V.vel<antes-.35*dt||V.vel<.05
  const paso=min(V.vel*dt,max(0,falta));V.s+=paso;V.giro=(V.giro+paso/V.F.r)%(2*PI);V.quieto=V.vel<.05?V.quieto+dt:0;V.trabado=V.vel<.05&&!V.parqueo&&falta>2&&V.libre<1.4?(V.trabado??0)+dt:0
  if(V.man&&V.s>=V.man.s1-.02){V.d=V.man.d1;V.man=null}
  // El empujón que le dé el jugador se corrige al volver a rodar.
  const k=min(1,paso*.12);V.du-=V.du*k;V.dv-=V.dv*k
  V.puerta+=max(-dt/.75,min(dt/.75,V.puertaMeta-V.puerta));V.baul+=max(-dt/.9,min(dt/.9,V.baulMeta-V.baul))
  ubicar(V)
 }
 function ubicar(V){
  pose(V,V.s+1.6,P);const r=P.r;pose(V,V.s,P)
  V.volante+=(max(-.5,min(.5,giroA(P.r,r)*1.7))-V.volante)*min(1,sim.dt*7)
  V.u=P.u+V.du;V.v=P.v+V.dv;V.r=P.r
  if(sim.cota)V.y=sim.cota(V)
  else{V.nivel=sim.nivelEn(V.u,V.v,V.r,V.s,V.carril);V.y=V.carril.deck?PISO2:PISO1}
 }
 // Hueco en el carril de paso para reincorporarse sin cerrarle a nadie.
 function hueco(V,l=8){
  for(const W of sim.carros)if(W!==V&&W.activo&&W.carril===V.carril&&(abs(lado(W,W.s))<1.7||W.man)){
   const d=W.s-V.s;if(d>-(2+W.vel*3+(V.largo+W.largo)/2)&&d<(V.largo+W.largo)/2+2.5)return false
  }
  if(probar(V,l,0,9.5)<9)return false
  for(const e of sim.externos)if(abs(e.nivel-V.nivel)<=2.4){
   const x=e.u-V.u,z=e.v-V.v,f=x*cos(V.r)+z*sin(V.r),l=abs(x*sin(V.r)-z*cos(V.r));if(f<4&&f>-(5+e.vel*2.2)&&l<3.6)return false
  }
  return true
 }
 function cabe(V,s){
  V.carril.en(s,P);const {u,v,r}=P,nivel=sim.nivelEn(u,v,r,s,V.carril)
  return !sim.carros.some(W=>W!==V&&W.activo&&abs(W.nivel-nivel)<=2.4&&hypot(W.u-u,W.v-v)<(V.largo+W.largo)/2+5)&&
   !sim.externos.some(e=>abs(e.nivel-nivel)<=2.4&&hypot(e.u-u,e.v-v)<V.largo/2+7)
 }
 // Entra por donde la calzada se pierde de vista.
 function* entrar(V){
  yield* hasta(()=>sim.cuadro%5===V.id%5&&cabe(V,2)&&(V.carril.en(2,P),lejos(P.u,P.v)))
  Object.assign(V,{activo:true,s:2,d:0,man:null,vel:7,meta:Infinity,puerta:0,baul:0,puertaMeta:0,baulMeta:0,dir:0,parqueo:false,listo:false,subidos:0,enPuerta:null,enBaul:null,abrazo:false,despedido:false,despide:null,apura:false,quieto:0,trabado:0,fija:99,esquiva:false,du:0,dv:0,volante:0,libre:0,nacio:sim.t})
  ubicar(V);sentar(V.chofer,V,-1);V.chofer.libre=false
 }
 // Sigue por la salida y se retira cuando ya no se le puede ver.
 function* perderse(V){
  V.meta=Infinity;V.dir=0
  if(V.carril===salidas){
   V.meta=CEDA.linea;yield* hasta(()=>V.s>CEDA.linea-22)
   yield* hasta(()=>!sim.carros.some(W=>W.activo&&W.carril===llegadas&&W.s>CEDA.cruce-26-W.vel*3&&W.s<CEDA.cruce+14));V.meta=Infinity
  }
  yield* hasta(()=>V.s>V.carril.zona[1]+30&&lejos(V.u,V.v)||V.s>V.carril.largo-4)
  V.activo=false;V.chofer.libre=true;ocultar(V.chofer);yield
 }
 const orillar=(V,s,d,l)=>{V.man={s0:s-l,s1:s-.35,d0:V.d,d1:d}}
 // Para una recogida, el grupo sólo cambia de puesto dentro del mismo andén.
 function alternativa(b,desde,pedido){
  const opciones=pedido?deLlegadas:deSalidas,origen=pedido?.origen
  let mejor=null
  for(const o of opciones){
   if(!o.libre||o.tipo!==b.tipo||o.s<desde||origen&&(o.eje!==origen.eje||abs(o.s-origen.s)>35)||tapada(o))continue
   if(!mejor||(origen?abs(o.s-origen.s)<abs(mejor.s-origen.s):o.s<mejor.s))mejor=o
  }
  return mejor
 }
 function* parquear(V,b,pedido=null){
  const l=V.largo>6?13:9.4
  while(b){
   V.meta=b.s;yield* hasta(()=>V.s>b.s-l-24)
   while(!tapada(b)){
    if(V.s>b.s-.12&&V.vel===0){V.dir=0;V.parqueo=true;V.esquiva=false;return b}
    V.dir=1
    if(V.s>b.s-l-.5&&!V.man&&V.d!==b.d)orillar(V,b.s,b.d,l)
    yield
   }
   // Sale desde su posición lateral efectiva, incluida una entrada a medio hacer.
   V.d=lado(V,V.s);V.man=null;V.meta=Infinity;V.dir=0
   b.libre=true
   b=alternativa(b,V.s+l+12,pedido);V.bahia=b
   if(b)b.libre=false
   if(pedido)pedido.bahia=b
   else if(b)V.porPuerta=sortear(b)
   if(V.d>.01){
    V.meta=V.s;V.dir=-1
    let salida
    yield* hasta(()=>{
     if(vieneAlguien(V))return false
     for(const d of [0,-1,-2])for(const largo of [8,5,3]){
      if(probar(V,largo,d,largo+2)>=largo+2&&probar(V,largo,d,largo+2,true)>=largo+2){
       salida={s0:V.s,s1:V.s+largo,d0:V.d,d1:d};return true
      }
     }
     return false
    })
    V.man=salida;V.esquiva=salida.d1<0;V.meta=Infinity
    yield* hasta(()=>!V.man);V.dir=0
   }
  }
  return null
 }
 function* reincorporar(V,l=V.largo>6?13:9.4){
  V.parqueo=false;V.dir=-1;yield* pausa(1.1);
  // Si hay un carro ajeno quieto adelante, sale más cerrado; si ni así cabe, espera.
  const sale=()=>{for(const k of V.largo>6?[l]:[l,7,5.6])if(hueco(V,min(k,8))&&probar(V,k,0,k+5,true)>=k+4.4){l=k;return true}return false}
  if(!(yield* hasta(sale,45)))while(probar(V,l,0,l+5,true)<l+4.4&&!(yield* hasta(sale,20)));
  V.man={s0:V.s,s1:V.s+l,d0:V.d,d1:0};V.meta=Infinity;const s=V.s
  yield* hasta(()=>V.s>s+l*.8);V.dir=0
  return s
 }
 // Salidas: trae pasajeros, los deja y se va.
 function* deSalida(V,tipos){
  yield* pausa(V.id*2.3)
  for(;;){
   let b=null,gente=[]
   yield* hasta(()=>{
    if(sim.cuadro%7!==V.id%7||!cabe(V,2))return false
    const tipo=uno(tipos),cs=deSalidas.filter(b=>b.libre&&!tapada(b)&&b.tipo===(tipo==='bus'?'bus':tipo==='van'?'van':'carro'))
    if(!cs.length)return false
    const n=tipo==='bus'?3+floor(azar()*3):tipo==='van'?2+floor(azar()*2):azar()<.5?1:azar()<.7?2:3,l=libres('S').slice(0,n);if(l.length<min(n,2)&&l.length<n)return false
    b=uno(cs);gente=l;vestir(V,tipo);return true
   })
   b.libre=false;V.bahia=b;V.porPuerta=sortear(b);V.viajeros=gente;gente.forEach(p=>{p.libre=false;p.fuera=false})
   yield* entrar(V)
   V.despide=V.tipo==='particular'&&gente.length>1&&azar()<.65?gente.at(-1):null
   gente.forEach((p,k)=>{p.lleva=azar()<.88;sentar(p,V,p===V.despide?2:k)})
   b=yield* parquear(V,b)
   // Sin bahía posible sigue de largo con su gente, como quien da otra vuelta.
   if(!b){yield* perderse(V);gente.forEach(p=>{ocultar(p);p.libre=true});continue}
   yield* pausa(.7)
   V.puertaMeta=1;if(V.F.q&&gente.some(p=>p.lleva&&p!==V.despide))V.baulMeta=1
   gente.forEach((p,k)=>tomar(p,p===V.despide?despedir(p,V,2):llegar(p,V,k,b)))
   yield* hasta(()=>gente.every(cumplio),110)
   V.puertaMeta=0;V.baulMeta=0;V.demora=azar()<.14
   yield* pausa(V.demora?70:entre(10,42));if(V.demora)yield* hasta(()=>V.apura,40);V.demora=false
   const s=yield* reincorporar(V);yield* hasta(()=>V.s>s+14);b.libre=true;V.bahia=null
   yield* perderse(V);sim.cuenta.ciclosSalidas++
  }
 }
 let porEntrar=0
 // Taxi de Llegadas: hace fila, carga y se va; otro ocupa su puesto al final.
 function* deTaxi(V){
  yield* pausa(V.id%20*1.2)
  for(;;){
   // Se cuentan también los que están por entrar; el orden lo da la calzada.
   yield* hasta(()=>sim.taxis.length+porEntrar<TAXIS.cupo+2&&cabe(V,2))
   porEntrar++;vestir(V,'taxi');V.puesto=TAXIS.cupo;V.cargando=false;V.viajeros=[]
   yield* entrar(V);porEntrar--;sim.taxis.push(V);sim.cuenta.taxisNuevos++
   const seguirPuesto=()=>{
    const i=sim.taxis.indexOf(V),n=i?sim.taxis[i-1].puesto+1:0;if(n<V.puesto)V.puesto=n
    V.meta=V.puesto<TAXIS.cupo?TAXIS.puestos[V.puesto]:TAXIS.entra-6
   }
   yield* hasta(()=>{seguirPuesto();if(V.s>TAXIS.entra-24)V.dir=1;return V.s>TAXIS.entra})
   V.man={s0:V.s,s1:V.s+TAXIS.largo,d0:V.d,d1:TAXIS.d};yield* hasta(()=>{seguirPuesto();return !V.man});V.dir=0
   while(!V.grupo){
    // Con un puesto de carga vacío más adelante, el primero de los que esperan
    // sale al carril de paso y lo ocupa, como lo manda el despachador real.
    let salto=-1
    yield* hasta(()=>{
     seguirPuesto();const quieto=V.vel===0&&V.meta-V.s<.15;V.libreParaCargar=V.puesto<TAXIS.carga&&quieto
     if(V.grupo)return true
     if(quieto&&V.puesto===TAXIS.carga&&V.quieto>.6&&sim.cola.length)for(let j=0;j<TAXIS.carga-1&&salto<0;j++)if(!sim.taxis.some(W=>W.puesto===j)&&hueco(V))salto=j
     return salto>=0
    })
    if(salto<0)break
    const i=sim.taxis.indexOf(V);sim.taxis.splice(i,1);V.puesto=salto;const j=sim.taxis.findIndex(W=>W.puesto>salto);sim.taxis.splice(j<0?i:j,0,V)
    const s=TAXIS.puestos[salto];V.dir=-1;V.man={s0:V.s,s1:V.s+8,d0:V.d,d1:0};V.meta=s;yield* hasta(()=>!V.man)
    V.dir=1;yield* hasta(()=>V.s>s-8.3);orillar(V,s,TAXIS.d,8);yield* hasta(()=>!V.man);V.dir=0
   }
   const g=V.grupo;V.libreParaCargar=false;V.cargando=true;V.parqueo=true;V.meta=V.s;V.viajeros=g.personas
   V.puertaMeta=1;if(g.personas.some(p=>p.maleta))V.baulMeta=1
   V.listo=true;yield* hasta(()=>g.personas.every(cumplio),100)
   yield* pausa(.5);V.puertaMeta=V.baulMeta=0;yield* pausa(entre(1.4,3));V.listo=false
   const s=yield* reincorporar(V,8.6);sim.taxis.splice(sim.taxis.indexOf(V),1)
   sim.cuenta[V.subidos?'taxisCargados':'taxisVacios']++;V.grupo=null;V.cargando=false;yield* hasta(()=>V.s>s+12)
   yield* perderse(V)
  }
 }
 // Llegadas: recoge el pedido de su bahía. Los buses pasan aunque no haya nadie.
 function* deRecogida(V,tipos){
  yield* pausa(V.id%20*3)
  for(;;){
   let p=null
   yield* hasta(()=>{
    if(!cabe(V,2))return false
    p=sim.pedidos.find(o=>{
     if(o.coche||!tipos.includes(o.tipo)||sim.t<=o.pide)return false
     if(!o.bahia){
      o.bahia=alternativa(o.origen,0,o)
      if(!o.bahia){o.pide=sim.t+2;return false}
      o.bahia.libre=false
     }
     return true
    })
    if(!p&&(tipos[0]==='alimentador'||tipos[0]==='dual')&&sim.t>(V.turno??0)){const b=deLlegadas.find(b=>b.tipo===tipos[0]&&b.libre&&!tapada(b));if(b)p=pedir(b,tipos[0],[])}
    return p
   })
   p.coche=V;vestir(V,p.tipo);V.viajeros=p.personas;V.bahia=p.bahia
   yield* entrar(V)
   if(!(yield* parquear(V,p.bahia,p))){
    p.coche=null;V.viajeros=[]
    if(!p.personas.length)sim.pedidos.splice(sim.pedidos.indexOf(p),1)
    yield* perderse(V);continue
   }
   yield* pausa(.6);p.cerrado=true
   V.puertaMeta=1;if(V.F.q&&p.personas.some(p=>p.maleta))V.baulMeta=1
   V.listo=true;const t=sim.t;yield* hasta(()=>p.personas.every(cumplio),130);if(V.bus)yield* hasta(()=>sim.t-t>18)
   yield* pausa(.6);V.puertaMeta=V.baulMeta=0;yield* pausa(entre(1.6,4));V.listo=false
   const s=yield* reincorporar(V);yield* hasta(()=>V.s>s+14);p.bahia.libre=true;sim.pedidos.splice(sim.pedidos.indexOf(p),1);V.bahia=null
   yield* perderse(V);sim.cuenta.ciclosLlegadas++;V.turno=sim.t+entre(20,50)
  }
 }
 function pedir(bahia,tipo,personas){const p={bahia,origen:bahia,puerta:sortear(bahia),tipo,personas,coche:null,cerrado:false,pide:sim.t+entre(4,26)};bahia.libre=false;sim.pedidos.push(p);return p}

 // --- Demanda: los vuelos salen en tandas -------------------------------------
 const tam=()=>{const a=azar();return a<.42?1:a<.76?2:a<.92?3:4}
 function grupoTaxi(personas,ruta,desde){const g={personas,coche:null,enCola:false};personas.forEach((p,k)=>{p.g=g;tomar(p,tomarTaxi(p,g,k,ruta,desde))});return g}
 // La mayoría sale por la puerta de la fila; unos cuantos, por la de la curva.
 const deFila=puertaCerca(1,0,28),deCurva=puertasDe[1].find(p=>p.v>-10&&p.v<10)
 const rutaTaxi=()=>{const p=deCurva&&azar()<.25?deCurva:deFila;return [...desdeEquipaje(p),...aFila(p)]}
 function* vuelosTaxi(){
  yield* pausa(3)
  for(;;){
   // Los pasajeros que entrega GENTE cuentan para la tanda: la fila no se desborda.
   sim.cuenta.tandas++;let n=max(3,floor(entre(15,21)*(movil?.55:1))-floor(invitadosHace(45)*.6)-sim.cola.length)
   while(n>0){const l=libres('T').slice(0,min(n,tam()));if(l.length){grupoTaxi(l,rutaTaxi());n-=l.length}yield* pausa(l.length?entre(.8,2.6):2)}
   // Goteo entre un vuelo y el otro, que deja vaciar la fila.
   for(const fin=sim.t+entre(135,180);sim.t<fin;){yield* pausa(entre(36,62));if(sim.cola.length>5||invitadosHace(60)>3)continue;const l=libres('T').slice(0,tam());if(l.length)grupoTaxi(l,rutaTaxi())}
  }
 }
 function* vuelosRecogida(){
  for(;;){
   let n=mitad(floor(entre(4,8)))
   while(n-->0){
    const cs=deLlegadas.filter(b=>b.libre&&!tapada(b));if(!cs.length){yield* pausa(4);continue}
    const b=uno(cs),k=deBus(b)?3+floor(azar()*3):b.tipo==='van'?2+floor(azar()*2):tam(),l=libres('A').slice(0,k)
    if(l.length){const p=pedir(b,b.tipo==='carro'?azar()<.6?'aplicacion':'particular':b.tipo,l);l.forEach((q,i)=>tomar(q,irse(q,p,i,desdeEquipaje(p.puerta))))}
    yield* pausa(entre(1.5,6))
   }
   yield* pausa(entre(25,60))
  }
 }
 // El despachador le da taxi al primer grupo que ya llegó al frente.
 function* despachador(p){
  p.u=5.75;p.v=19.3;p.y=PISO1;p.a=PI;p.alfa=1;p.libre=false
  for(;;){
   p.anim='guardia';const g=sim.cola[0]?.g,V=sim.taxis.find(V=>V.libreParaCargar&&!V.grupo)
   mirarA(p,g?atan2(sim.cola[0].v-p.v,sim.cola[0].u-p.u):PI/2,3)
   if(g&&V&&g.personas.every(o=>R.at(-1)-o.s<g.personas.length*.98+1.2||o.congelado>10)){
    p.anim='asigna';for(let t=0;t<entre(.9,1.6);t+=sim.dt){mirarA(p,atan2(V.v-p.v,V.u-p.u),5);yield}
    if(V.libreParaCargar&&sim.cola[0]?.g===g){V.grupo=g;g.coche=V;sim.cola.splice(0,g.personas.length)}
   }
   yield
  }
 }
 // Policía del andén de Salidas: ronda y apura a quien se demora en la bahía.
 function* policia(p){
  p.u=150;p.v=-24.4;p.y=PISO2;p.a=0;p.alfa=1;p.libre=false
  for(let i=0;;i++){
   const V=sim.carros.find(V=>V.activo&&V.demora&&!V.apura&&V.bahia?.eje==='u')
   if(V){
    const [u,v]=enCarro(V,V.w+1,-.35);yield* andar(p,[[u+(p.u>u?2:-2),-24.2],[u,v]],1.15);p.anim='habla'
    for(let t=0;t<3.4;t+=sim.dt){mirarA(p,atan2(V.v-p.v,V.u-p.u));p.anim=t>2.2?'saluda':'habla';yield}
    V.apura=true;yield* andar(p,[[p.u-1.5,-24.4]])
   }else{
    const u=[176,144,108,74,108,144][i%6];yield* rondar(p,u);p.anim='guardia';for(let t=0;t<7;t+=sim.dt){mirarA(p,PI/2+sin(sim.t*.35)*.7,2);if(sim.carros.some(V=>V.activo&&V.demora&&!V.apura&&V.bahia?.eje==='u'))break;yield}
   }
  }
 }
 function* rondar(p,u){const g=andar(p,[[u,-24.4]],.8);while(!g.next().done){if(sim.carros.some(V=>V.activo&&V.demora&&!V.apura&&V.bahia?.eje==='u'))return;yield}}
 function* fijo(p,u,v,y,a,anim){p.u=u;p.v=v;p.y=y;p.a=a;p.alfa=1;p.libre=false;for(;;){p.anim=anim;mirarA(p,a+sin(sim.t*.3+u)*.45,2);yield}}

 // --- Reparto ----------------------------------------------------------------
 const guiones=[vuelosTaxi(),vuelosRecogida()]
 const carro=(guion,...x)=>{const V={id:sim.carros.length,activo:false,u:1e5,v:1e5,r:0,y:0,s:0,d:0,vel:0,giro:0,volante:0,viajeros:[],circulos:[],carril:guion===deSalida?salidas:llegadas,du:0,dv:0};V.F=FICHAS.logan2;V.largo=4.4;V.w=.9;V.chofer=nueva(null,'C');V.chofer.ajena=true;V.guion=guion(V,...x);sim.carros.push(V)}
 for(let i=0;i<mitad(22);i++)carro(deSalida,i===0?['bus']:i===1?['van']:i%4===2?['taxi']:i%4===3?['aplicacion']:['particular'])
 for(let i=0;i<mitad(16);i++)carro(deTaxi)
 for(let i=0;i<mitad(9);i++)carro(deRecogida,['aplicacion','particular'])
 carro(deRecogida,['van']);carro(deRecogida,['alimentador']);if(!movil)carro(deRecogida,['dual'])
 for(let i=0;i<mitad(44);i++)nueva(null,'S')
 for(let i=0;i<mitad(40);i++)nueva(null,'T')
 for(let i=0;i<mitad(24);i++)nueva(null,'A')
 for(const g of [despachador,policia,p=>fijo(p,113.5,-23.4,PISO1,PI/2,'guardia'),p=>fijo(p,182,-23.6,PISO1,1.2,'asigna')]){const p=nueva(null,'personal');p.chaleco=g===policia?'policia':'amarillo';p.ajena=true;p.guion=g(p)}

 // --- Un paso ----------------------------------------------------------------
 const copiar=(p,q)=>{q.u=p.u;q.v=p.v;q.y=p.y;q.a=p.a;q.alfa=p.alfa;q.maleta=p.maleta}
 sim.paso=dt=>{
  sim.dt=dt;sim.t+=dt;sim.cuadro++
  for(const g of guiones)g.next()
  for(const V of sim.carros){V.guion.next();if(V.activo)mover(V)}
  for(const p of sim.personas){
   if(p.dentro){seguir(p);if(p.q)copiar(p,p.q)}
   // Quien está asustado, caído o en manos de GENTE no recibe control: su
   // guion espera. Los que van sentados siguen con el carro.
   const suelto=sim.atendidos&&p.q&&!p.dentro&&p.visto<sim.marco-1
   p.congelado=suelto&&!p.entrega?p.congelado+dt:0
   if(!suelto)p.guion?.next()
  }
  for(const g of [...sim.personas])if(g.invitada&&g.fin)sim.personas.splice(sim.personas.indexOf(g),1)
 }
 // Lo que elDoradoGente.js llama en cada cuadro por cada persona.
 sim.control=(p,q,nombre)=>{
  p.visto=sim.marco;sim.controles++
  if(q.vuelve){q.vuelve=false;q.entra=undefined;p.entrega=null;ocultar(p);p.libre=true;p.guion=null}
  if(p.entrega&&!q.entra)q.entra=p.entrega
  if(p.libre&&q.entra){q.entra=undefined;p.entrega=null}
  p.q=q;if(p.alfa>0||q.alfa>0)copiar(p,q);q.anim=nombre(p.anim);return p.vel
 }
 // Alguien de GENTE que sale por una puerta de Llegadas a tomar transporte.
 // Nunca se queda en el umbral: fila de taxis, recogida o, si todo está lleno, a pie.
 function* irAPie(p,P){yield* andar(p,aPie(P));p.anim='celular';yield* hasta(()=>!sim.enCuadro(p.u,p.v)||hypot(p.u-sim.jugador.u,p.v-sim.jugador.v)>105)}
 const recientes=[]
 sim.recibir=(q,{puerta,nivel})=>{
  if(nivel!==1)return null
  const pareja=q.pareja??q.pareja2??q.junto,otro=pareja&&sim.personas.find(p=>p.q===pareja&&p.invitada&&!p.dentro)
  const p=nueva(q,'invitada');Object.assign(p,{invitada:true,ajena:true,u:q.u,v:q.v,y:PISO1,a:q.a,alfa:1,maleta:q.maleta??0,visto:sim.marco})
  const P=puertasDe[1].find(o=>o.num[1]===puerta)??puertaCerca(1,q.u,q.v),sur=P.v>-28&&P.v<60;recientes.push(sim.t)
  if(otro?.g&&!otro.g.coche&&otro.g.personas.length<4){
   const g=otro.g,k=g.personas.push(p)-1;p.g=g;if(g.enCola){p.s=0;sim.cola.splice(sim.cola.indexOf(otro)+1,0,p)}
   tomar(p,tomarTaxi(p,g,k,null,aFila(P)));sim.cuenta.aTaxi++;return p
  }
  let o=otro&&sim.pedidos.find(o=>o.personas.includes(otro)&&!o.cerrado&&o.personas.length<4)
  if(!o&&!(otro&&!otro.g)&&sur&&sim.cola.length<mitad(16)){grupoTaxi([p],null,aFila(P));sim.cuenta.aTaxi++;return p}
  if(!o&&!otro){const b=deLlegadas.filter(b=>b.libre&&!tapada(b)&&b.tipo==='carro'&&(sur||P.v>=60)===(b.eje==='v')).sort((a,b)=>hypot(a.u-P.u,a.v-P.v)-hypot(b.u-P.u,b.v-P.v))[0];if(b){o=pedir(b,azar()<.6?'aplicacion':'particular',[]);o.puerta=P}}
  if(o){const k=o.personas.push(p)-1;tomar(p,irse(p,o,k,null));sim.cuenta.aRecogida++;return p}
  tomar(p,irAPie(p,P));sim.cuenta.aPie++;return p
 }
 const invitadosHace=s=>{while(recientes.length&&recientes[0]<sim.t-200)recientes.shift();return recientes.filter(t=>t>sim.t-s).length}
 return Object.assign(sim,{bahias,entre,azar,nueva,ocultar,lejos,lado,R,CARROS:sim.carros.length})
}
