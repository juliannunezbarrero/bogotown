// Poses de la gente de la ciclovía. Se calculan una sola vez, al cargar, con las medidas de cada persona y de su bicicleta: así
// los pies caen en los pedales y las manos en los puños sin guardar un archivo de animación por cada pareja. Cada pose son 17
// matrices de 3×4 en metros. La persona mira hacia −z, su derecha es +x y el piso está en y=0.
const {sin,cos,sqrt,hypot,min,max,abs,PI,atan2,acos}=Math
const PADRE=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15],G=PI/180
export const HUESOS=17
const resta=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],suma=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k]
const punto=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const uno=a=>{const l=hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l]},recto=(a,n)=>uno(suma(a,n,-punto(a,n)))
// Matrices de giro por filas.
const por=(A,B)=>{const C=Array(9);for(let r=0;r<3;r++)for(let c=0;c<3;c++)C[3*r+c]=A[3*r]*B[c]+A[3*r+1]*B[3+c]+A[3*r+2]*B[6+c];return C}
const girar=(A,v)=>[A[0]*v[0]+A[1]*v[1]+A[2]*v[2],A[3]*v[0]+A[4]*v[1]+A[5]*v[2],A[6]*v[0]+A[7]*v[1]+A[8]*v[2]]
const IGUAL=[1,0,0,0,1,0,0,0,1]
export const rx=t=>{const c=cos(t),s=sin(t);return [1,0,0,0,c,-s,0,s,c]},ry=t=>{const c=cos(t),s=sin(t);return [c,0,s,0,1,0,-s,0,c]},rz=t=>{const c=cos(t),s=sin(t);return [c,-s,0,s,c,0,0,0,1]}
const eje=(n,t)=>{const [x,y,z]=n,c=cos(t),s=sin(t),k=1-c;return [c+x*x*k,x*y*k-z*s,x*z*k+y*s,y*x*k+z*s,c+y*y*k,y*z*k-x*s,z*x*k-y*s,z*y*k+x*s,c+z*z*k]}
// Giro que lleva la pareja (a,b) de vectores perpendiculares a (c,d).
const llevar=(a,b,c,d)=>{const e=cruz(a,b),f=cruz(c,d),M=Array(9);for(let i=0;i<3;i++)for(let j=0;j<3;j++)M[3*i+j]=c[i]*a[j]+d[i]*b[j]+f[i]*e[j];return M}
const lerp=(a,b,t)=>a+(b-a)*t
const suave=(a,b,x)=>{const t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)}

export function esqueleto(rep,agarre){
 const L=(a,b)=>hypot(...resta(rep[a],rep[b]))
 const e={rep,agarre,alto:rep[4][1]/1.6,muslo:L(11,12),canilla:L(12,13),brazo:L(5,6),antebrazo:L(6,7)}
 e.pierna=e.muslo+e.canilla
 return e
}
class Pose{
 constructor(e){this.e=e;this.J=e.rep.map(p=>[...p]);this.R=e.rep.map(()=>IGUAL)}
 // Coloca un hueso con su giro: su lugar sale del padre.
 poner(i,R){const p=PADRE[i],{rep}=this.e;this.R[i]=R;if(p>=0)this.J[i]=suma(this.J[p],girar(this.R[p],resta(rep[i],rep[p])))}
 seguir(i){this.poner(i,this.R[PADRE[i]])}
 // Dos huesos hasta `meta`; `polo` es hacia dónde sale el codo o la rodilla. `bisagra` es el eje en reposo.
 estirar(a,meta,polo,bisagra){
  const {rep}=this.e,b=a+1,c=a+2,l1=hypot(...resta(rep[b],rep[a])),l2=hypot(...resta(rep[c],rep[b]))
  this.J[a]=suma(this.J[PADRE[a]],girar(this.R[PADRE[a]],resta(rep[a],rep[PADRE[a]])))
  let d=resta(meta,this.J[a]),l=hypot(...d);const alcance=(l1+l2)*.9985;d=uno(d);l=max(abs(l1-l2)+.01,min(alcance,l))
  const p=recto(polo,d),x=(l1*l1-l2*l2+l*l)/(2*l),h=sqrt(max(0,l1*l1-x*x)),codo=suma(suma(this.J[a],d,x),p,h),fin=suma(this.J[a],d,l)
  const u=uno(resta(codo,this.J[a])),v=uno(resta(fin,codo)),eje=uno(cruz(p,d))
  const u0=uno(resta(rep[b],rep[a])),v0=uno(resta(rep[c],rep[b]))
  this.R[a]=llevar(u0,recto(bisagra,u0),u,recto(eje,u));this.J[b]=codo
  this.R[b]=llevar(v0,recto(bisagra,v0),v,recto(eje,v));this.J[c]=fin
  return v
 }
 guardar(sale,o){
  const {rep}=this.e
  for(let i=0;i<17;i++){
   const R=this.R[i],t=suma(this.J[i],girar(R,rep[i]),-1)
   for(let r=0;r<3;r++){sale[o++]=R[3*r];sale[o++]=R[3*r+1];sale[o++]=R[3*r+2];sale[o++]=t[r]}
  }
 }
}
// La mano alrededor de un tubo: `g` centro del tubo, `t` hacia dónde queda el pulgar. Devuelve el giro de la mano y la muñeca.
function empuñar(P,a,g,t,polo,alza=.35){
 const {rep,agarre}=P.e,s=rep[a][0]>0?1:-1,d0=uno(resta(rep[a+2],rep[a+1])),t0=recto([0,0,-1],d0),n0=[-abs(d0[1])*s,-abs(d0[0]),0]
 let muñeca=suma(g,[0,.02,.09]),R=IGUAL
 const bis=[...cruz(d0,[0,0,-1])]
 for(let k=0;k<4;k++){
  const v=P.estirar(a,muñeca,polo,bis),d=recto(uno(suma(v,[0,1,0],alza)),t)
  R=llevar(d0,t0,d,t)
  muñeca=resta(g,girar(R,suma([d0[0]*agarre[0],d0[1]*agarre[0],d0[2]*agarre[0]],n0,agarre[1])))
 }
 P.estirar(a,muñeca,polo,bis)
 torcer(P,a,R)
}
// La mitad del giro de la mano la hace el antebrazo: la muñeca no se estrangula.
function torcer(P,a,R){
 const {rep}=P.e,d=uno(resta(P.J[a+2],P.J[a+1])),d0=uno(resta(rep[a+2],rep[a+1])),t0=recto([0,0,-1],d0)
 const u=recto(girar(P.R[a+1],t0),d),v=recto(girar(R,t0),d);let g=atan2(punto(cruz(u,v),d),punto(u,v))
 P.R[a+1]=por(eje(d,g*.6),P.R[a+1]);P.R[a]=por(eje(uno(resta(P.J[a+1],P.J[a])),g*.12),P.R[a])
 P.R[a+2]=R
}
const manoLibre=(P,a,meta,polo,d,t)=>{
 const {rep}=P.e,d0=uno(resta(rep[a+2],rep[a+1])),t0=recto([0,0,-1],d0);d=uno(d)
 P.estirar(a,meta,polo,cruz(d0,[0,0,-1]));torcer(P,a,llevar(d0,t0,d,recto(t,d)))
}
// Tobillo que deja la bola del pie en `p`, con la punta `baja` radianes.
const RODILLA=[-1,0,0]
function pie(P,a,p,baja,abre=0,polo=null,suela=0){
 const {rep,alto}=P.e,s=rep[a][0]>0?1:-1,R=por(ry(-s*abre),rx(-baja)),t=rep[a+2],bola=[0,-t[1]-suela,-.118*alto]
 P.estirar(a,resta(p,girar(R,bola)),polo??[s*.1,0,-1],RODILLA);P.R[a+2]=R
}
// Al detenerse: cuánto empinar el pie izquierdo para que llegue al piso en `p` y cuánto queda faltando.
function alcanzar(e,cadera,p,abre,tope){
 const h=[cadera[0]-abs(e.rep[11][0]),cadera[1],cadera[2]];let baja=.1,falta=0
 for(;;baja+=.05){
  const t=resta(p,girar(por(ry(abre),rx(-baja)),[0,-e.rep[13][1],-.118*e.alto])),l=hypot(...resta(t,h))
  falta=l-e.pierna*.99;if(falta<=0||baja>=tope)return [baja,max(0,falta*l/max(.3,h[1]-t[1]))]
 }
}
function tronco(P,cadera,pelvis,espalda,{ladeo=0,vuelta=0,mira=0,cabeza=0,cuello=.5}={}){
 P.J[0]=cadera;P.R[0]=por(rz(ladeo),por(ry(vuelta),rx(-pelvis)))
 P.poner(1,por(rz(ladeo*.4),por(ry(vuelta*.3),rx(-lerp(pelvis,espalda,.55)))))
 P.poner(2,por(rz(-ladeo*.5),por(ry(-vuelta*.6),rx(-espalda))))
 P.poner(3,por(ry(mira*.4),rx(-lerp(espalda,cabeza,cuello))))
 P.poner(4,por(ry(mira),rx(-cabeza)))
}

// ---- En bicicleta. `b` son las anclas de equipo.md en metros reales; `k` el tamaño de la persona frente a la bici.
export function tallaBici(e,b){
 // Con el pedal abajo la pierna queda casi estirada.
 const [,sy,sz]=b.sillin,[by,bz]=b.biela,abajo=hypot(sy+.02-(by-b.largoBiela),sz-bz+.02)
 const pierna=e.pierna*.972+e.rep[13][1]*.93-.085*e.alto*.96
 return max(.6,min(1.05,abajo/pierna))
}
// Hacia dónde queda el pulgar derecho en el puño del manubrio.
function haciaPulgar(b){
 const v=uno(b.ejePuno);return (abs(v[2])+max(0,v[1])>.75?v[2]>.2||v[1]<0:v[0]>0)?v.map(x=>-x):v
}
export function ciclista(e,b,k,f,{de='pedalea',lado=1}={}){
 const P=new Pose(e),a=2*PI*f,esc=v=>v.map(x=>x/k),[,sy,sz]=b.sillin,[by,bz]=b.biela,L=b.largoBiela
 const base=b.tronco*G,parado=de==='sube',quieto=de==='espera'
 const pelvis=parado?base+.12:base*.62+.05,balanceo=parado?.05*sin(a):.014*sin(a)
 // Cadera sobre el sillín. De pie, adelante y arriba, y se corre hacia el pedal que baja.
 const isquion=.088*e.alto,centro=resta(e.rep[0],[0,e.rep[11][1],e.rep[11][2]])
 let c=esc([0,sy,sz]);c=[parado?.03*sin(a)*lado:.006*sin(a),c[1]+isquion*cos(pelvis)*.97,c[2]-isquion*sin(pelvis)*.8]
 if(parado){c[1]+=.085+.018*cos(2*a);c[2]-=.17}
 if(quieto){c[1]-=.055;c[2]-=.2}
 // Si la pierna no alcanza el pedal de abajo, se sienta un poco más bajo.
 const falta=hypot(sy+.02-(by-L),sz-bz+.02)/k-(e.pierna*.985+e.rep[13][1]*.93-isquion*.96);if(!parado&&!quieto&&falta>0)c[1]-=min(.05,falta)
 // Pie de cada lado: dónde va la bola, cuánto baja la punta y a qué distancia queda el tobillo de la cadera.
 const pisa=u=>{const fp=(u>0?f:f+.5)%1,baja=parado?.3+.12*cos(2*PI*(fp-.7)):.15+.17*cos(2*PI*(fp-.78));return [esc([u*(u<0?b.pedalIzq??b.pedalX:b.pedalX),by+u*L*cos(a)+(b.altoPedal??.012),bz-u*L*sin(a)]),baja]}
 if(!quieto)for(let v=0;v<8;v++){
  let baja=0
  for(const u of [1,-1]){
   const [p,punta]=pisa(u),R=rx(-punta),t=resta(p,girar(R,[0,-e.rep[13][1],-.118*e.alto])),h=[c[0]+u*abs(e.rep[11][0]),c[1],c[2]],l=hypot(...resta(t,h)),sobra=l-e.pierna*(parado?.985:.995)
   if(sobra>0)baja=max(baja,sobra*l/max(.3,h[1]-t[1]))
  }
  if(!baja)break;c[1]-=baja
 }
 // Detenido se baja del sillín lo que haga falta para pisar.
 const t=.12,piso=esc([-.33*cos(t)*k,.33*sin(t)*k+.004,sz-.2]),[empina,sobra]=quieto?alcanzar(e,c,piso,.25,.3):[0,0];c[1]-=min(.14,sobra)
 const cadera=suma(c,girar(rx(-pelvis),[0,centro[1],centro[2]]))
 // La espalda se inclina lo necesario para que los brazos lleguen con el codo apenas doblado.
 const puños=[b.punoDer,b.punoIzq].map(esc),brazo=e.brazo+e.antebrazo,flexion=b.tronco>36?.93:b.tronco>20?.94:.955
 let lo=pelvis*.6,hi=1.35
 const op={ladeo:balanceo,vuelta:.03*sin(a),cabeza:b.tronco>36?.2:.06,cuello:.55}
 const [D,I]=e.rep[5][0]>0?[5,8]:[8,5],PD=D===5?11:14,PI_=25-PD
 for(let i=0;i<18;i++){
  const m=(lo+hi)/2;tronco(P,cadera,pelvis,m,op)
  const h=suma(P.J[2],girar(P.R[2],resta(e.rep[D],e.rep[2]))),d=hypot(...resta(suma(puños[0],[0,.045,.085]),h))
  if(d>brazo*flexion)lo=m;else hi=m
 }
 tronco(P,cadera,pelvis,(lo+hi)/2,op)
 const pulgar=haciaPulgar(b),espejo=[-pulgar[0],pulgar[1],pulgar[2]],polo=s=>b.tronco>36?[s*.35,-1,.25]:[s*.75,-1,.45]
 if(de==='bebe'){
  const boca=suma(P.J[4],girar(P.R[4],[0,.045*e.alto,-.115*e.alto])),q=suma(boca,[.05,-.075,-.07])
  manoLibre(P,D,suma(q,[.045,-.05,.02]),[.8,-.7,.1],[-.35,.75,-.35],[-.5,.1,.8])
 }else if(de==='saluda'){
  const h=suma(P.J[2],girar(P.R[2],resta(e.rep[D],e.rep[2]))),v=.16*sin(4*PI*f)
  manoLibre(P,D,suma(h,[.24+v*.5,.36,-.2]),[1,-.5,.2],[v*1.6,1,-.12],[-1,0,.1])
 }else empuñar(P,D,puños[0],pulgar,polo(1),b.tronco>36?.15:.35)
 empuñar(P,I,puños[1],espejo,polo(-1),b.tronco>36?.15:.35)
 for(const [h,s] of [[PD,1],[PI_,-1]]){
  if(quieto&&s<0){
   // El pie izquierdo en el piso; la bicicleta se ladea hacia ese lado (lo hace quien la dibuja).
   pie(P,h,piso,empina,.25);continue
  }
  const [p,punta]=pisa(s);pie(P,h,p,quieto?.05:punta,.09,[s*.09+.03*s*cos(a),0,-1])
 }
 return P
}
// En moto: sentado, manos en los puños y pies en los estribos o el piso. Quieto baja el pie izquierdo al suelo.
export function motorista(e,b,{quieto=false}={}){
 const P=new Pose(e),[,sy,sz]=b.sillin,pelvis=.08,isquion=.088*e.alto,centro=resta(e.rep[0],[0,e.rep[11][1],e.rep[11][2]])
 const c=[quieto?-.03:0,sy+isquion*.97,sz-isquion*sin(pelvis)*.8],[py,pz]=b.pies,t=.07,piso=[-.25*cos(t),.25*sin(t)+.004,min(pz,sz-.1)],[empina,sobra]=quieto?alcanzar(e,c,piso,.2,.6):[0,0]
 c[1]-=min(.06,sobra)
 const cadera=suma(c,girar(rx(-pelvis),[0,centro[1],centro[2]]))
 const puños=[b.punoDer,b.punoIzq],brazo=(e.brazo+e.antebrazo)*.9,D=e.rep[5][0]>0?5:8,op={cabeza:.05,cuello:.55}
 let lo=-.05,hi=1.1
 for(let i=0;i<18;i++){
  const m=(lo+hi)/2;tronco(P,cadera,pelvis,m,op)
  const h=suma(P.J[2],girar(P.R[2],resta(e.rep[D],e.rep[2])));if(hypot(...resta(suma(puños[0],[0,.045,.085]),h))>brazo)lo=m;else hi=m
 }
 tronco(P,cadera,pelvis,(lo+hi)/2,op)
 const pulgar=haciaPulgar(b)
 for(const h of [5,8]){const u=e.rep[h][0]>0?1:-1;empuñar(P,h,puños[u>0?0:1],[u*pulgar[0],pulgar[1],pulgar[2]],[u*.7,-1,.35],.25)}
 for(const h of [11,14]){
  const u=e.rep[h][0]>0?1:-1
  if(quieto&&u<0)pie(P,h,piso,empina,.2,[-.25,.2,-1])
  else pie(P,h,[u*b.pieX,py,pz],.04,.1,[u*.16,.3,-1])
 }
 return P
}
// Quien cayó de la bicicleta o la moto: la cadera donde iba, el cuerpo flojo, brazos adelante y piernas a medio estirar. El giro hasta
// el piso lo pone rodantes.js.
export function tendido(e,b){
 const P=new Pose(e),[,sy,sz]=b.sillin,A=e.alto,centro=resta(e.rep[0],[0,e.rep[11][1],e.rep[11][2]]),c=[0,sy+.085*A,sz-.02]
 tronco(P,suma(c,girar(rx(-.1),[0,centro[1],centro[2]])),.1,.3,{vuelta:.15,cabeza:.25,mira:.2})
 for(const h of [5,8]){const u=e.rep[h][0]>0?1:-1,o=suma(P.J[2],girar(P.R[2],resta(e.rep[h],e.rep[2])));manoLibre(P,h,suma(o,[-u*.03,-.2*A,-(u>0?.38:.3)*A]),[u*.25,-1,.3],[0,-.2,-1],[-u,.3,0])}
 for(const h of [11,14]){const u=e.rep[h][0]>0?1:-1;pie(P,h,[u*.12,c[1]-(u>0?.74:.62)*A,c[2]-(u>0?.12:.34)*A],.5,.15,[u*.15,0,-1])}
 return P
}
// Lo que hace quien cayó hasta volver a montarse, con la cadera siempre donde la tenía al ir sentado: así una pose pasa a la otra
// sin saltar. El giro del cuerpo, su altura y su lugar en la calle los pone rodantes.js.
export const PASOS=12,CAIDA={tendido:0,tirado:1,agachado:2,paso:3}
const enSillin=(e,b)=>[0,b.sillin[1]+.085*e.alto,b.sillin[2]-.02]
function erguido(e,c,pelvis,espalda,op){
 const P=new Pose(e),centro=resta(e.rep[0],[0,e.rep[11][1],e.rep[11][2]])
 tronco(P,suma(c,girar(rx(-pelvis),centro)),pelvis,espalda,op)
 return P
}
const hombro=(P,h)=>suma(P.J[2],girar(P.R[2],resta(P.e.rep[h],P.e.rep[2])))
// Altura de la cadera de pie y en cuclillas.
export const alturaDePie=e=>e.pierna*.97+e.rep[13][1],alturaAgachado=e=>e.pierna*.5+e.rep[13][1]
// De espaldas en el piso: brazos abiertos y una rodilla algo recogida.
export function tirado(e,b){
 const c=enSillin(e,b),A=e.alto,P=erguido(e,c,.03,.02,{vuelta:.06,cabeza:.1,mira:.35})
 for(const h of [5,8]){const u=e.rep[h][0]>0?1:-1;manoLibre(P,h,suma(hombro(P,h),[u*(u>0?.4:.27)*A,(u>0?.02:-.36)*A,.03]),[u*.3,-1,.1],[u*.6,u>0?.3:-1,0],[0,.4,-1])}
 for(const h of [11,14]){const u=e.rep[h][0]>0?1:-1;pie(P,h,[u*.17,c[1]-(u>0?.98:.86)*(e.pierna+e.rep[13][1]),c[2]-(u>0?.05:.12)*A],.45,.35,[u*.35,0,-1])}
 return P
}
// En cuclillas, con las manos en el piso para levantarse.
export function agachado(e,b){
 const c=enSillin(e,b),A=e.alto,piso=c[1]-alturaAgachado(e),P=erguido(e,c,.75,1,{cabeza:.35})
 for(const h of [5,8]){const u=e.rep[h][0]>0?1:-1;manoLibre(P,h,[u*.2*A,piso+.09,c[2]-.5*A],[u*.6,.2,.6],[0,-1,-.4],[-u,0,-.2])}
 for(const h of [11,14]){const u=e.rep[h][0]>0?1:-1;pie(P,h,[u*.12,piso+.01,c[2]+(u>0?-.26:.06)*A],u>0?.05:.6,.12,[u*.25,.2,-1])}
 return P
}
// Caminando adolorido: paso corto, espalda algo doblada y poco braceo. `f` va de 0 a 1 en dos pasos.
export const ZANCADA=.3
export const dePie=(e,b)=>caminante(e,b,.25,0)
export function caminante(e,b,f,anda=1){
 const c=enSillin(e,b),A=e.alto,a=2*PI*f,H=alturaDePie(e),piso=c[1]-H,sube=.012*cos(2*a)
 const P=erguido(e,[c[0]+.012*sin(a),c[1]+sube-.012,c[2]],.06,.2,{vuelta:.07*cos(a),cabeza:.16,ladeo:.02*sin(a)})
 for(const h of [11,14]){
  const u=e.rep[h][0]>0?1:-1,q=(f+(u>0?0:.5))%1,vuela=q>.5,k=vuela?(q-.5)*2:q*2
  // La primera mitad pisa y se va quedando atrás; la segunda vuelve adelante levantado.
  const z=vuela?lerp(ZANCADA,-ZANCADA,k*k*(3-2*k)):lerp(-ZANCADA,ZANCADA,k),alza=vuela?sin(PI*k):0
  pie(P,h,[u*.09,piso+.012+.085*alza*anda,c[2]+(z*anda-.118)*A],vuela?.55*(1-k)*anda:.35*suave(.7,1,k),.12,[u*.08,0,-1])
 }
 for(const h of [5,8]){
  const u=e.rep[h][0]>0?1:-1,v=cos(a)*u
  manoLibre(P,h,suma(hombro(P,h),[u*.07*A,-.5*A,(v*.17-.06)*A]),[u*.3,-.1,1],[0,-1,-.25],[-u*.5,0,-1])
 }
 return P
}
// El niño que va en la silla: sentado, piernas adelante y manos en la barra.
export function sentado(e,s,k,f){
 const P=new Pose(e),t=2*PI*f,esc=v=>v.map(x=>x/k),A=esc(s.asiento),M=s.manos&&esc(s.manos)
 const centro=resta(e.rep[0],[0,e.rep[11][1],e.rep[11][2]]),c=suma([0,A[1]+.075*e.alto,A[2]-.01],girar(rx(.12),[0,centro[1],centro[2]]))
 tronco(P,c,-.12,.06+.02*sin(t),{ladeo:.02*sin(t),mira:.35*sin(t),cabeza:.05})
 for(const h of [11,14]){const u=e.rep[h][0]>0?1:-1,p=s.pies?esc([u*abs(s.pies[0]),s.pies[1],s.pies[2]]):[u*.1,c[1]-.3*e.alto,c[2]-.27*e.alto];pie(P,h,[p[0],p[1],p[2]-.02],.12,.1,[u*.3,.5,-1])}
 for(const h of [5,8]){const u=e.rep[h][0]>0?1:-1,g=M?[u*max(.05,abs(M[0])),M[1],M[2]]:[u*.09,c[1]+.12,c[2]-.22];empuñar(P,h,g,[-u,0,0],[u*.8,-1,.2])}
 return P
}
// ---- A pie, con los giros horneados del personaje del juego. `g` cuadro de `giros`, `c` cadera en largos de pierna.
export function aPie(e,giros,g,caderas,c,{correa=0}={}){
 const P=new Pose(e),pie0=e.rep[13][1]
 for(let i=0;i<17;i++){
  const o=(g*17+i)*4,x=-giros[o]/32767,y=giros[o+1]/32767,z=-giros[o+2]/32767,w=giros[o+3]/32767
  const R=[1-2*(y*y+z*z),2*(x*y-w*z),2*(x*z+w*y),2*(x*y+w*z),1-2*(x*x+z*z),2*(y*z-w*x),2*(x*z-w*y),2*(y*z+w*x),1-2*(x*x+y*y)]
  if(i)P.poner(i,R);else{P.R[0]=R;P.J[0]=[-caderas[4*c]*e.pierna,caderas[4*c+1]*e.pierna+max(pie0*.8,caderas[4*c+3]),0]}
 }
 // Correa del perro: la mano derecha adelante y abajo.
 if(correa){const D=e.rep[5][0]>0?5:8,h=suma(P.J[2],girar(P.R[2],resta(e.rep[D],e.rep[2])));manoLibre(P,D,suma(h,[.1,-.4*e.alto,-.26*e.alto]),[.5,-.2,1],[-.05,-.55,-.85],[-1,.1,0])}
 return P
}
// ---- Patín en línea: impulso hacia afuera con una pierna mientras la otra rueda; los brazos cruzan.
export function patinador(e,f,alto=.1){
 const P=new Pose(e),a=2*PI*f,s=sin(a),A=e.alto,x=.085*s*A
 // s>0: carga sobre la derecha, empuja la izquierda.
 const c=[x,(e.pierna*.875+e.rep[13][1]+alto-.015*cos(2*a)),.06*A]
 tronco(P,c,.42,.68,{ladeo:-.05*s,vuelta:.16*s,cabeza:.12,mira:0})
 for(const h of [11,14]){
  const u=e.rep[h][0]>0?1:-1,q=(f+(u>0?0:.5))%1
  // 0–.5 apoya bajo el cuerpo; .5–.8 empuja afuera y atrás; .8–1 vuelve levantado.
  const emp=suave(.36,.74,q)*(1-suave(.8,1,q)),alza=suave(.7,.82,q)*(1-suave(.9,1,q))
  pie(P,h,[u*(.05+.34*emp)*A+x*(1-emp)*.8,alto+.11*alza+.004,(-.1+.33*emp)*A],.02+.35*alza,.1+.42*emp,[u*(.12+.2*emp),0,-1])
 }
 for(const h of [5,8]){
  const u=e.rep[h][0]>0?1:-1,q=s*u,o=suma(P.J[2],girar(P.R[2],resta(e.rep[h],e.rep[2])))
  manoLibre(P,h,suma(o,[u*(.1+.12*max(0,q))*A-u*.12*max(0,-q)*A,(-.4+.13*abs(q))*A,(q*.36+.02)*A]),[u*.5,-.2,1],[-u*.1,-.7,q*.7-.4],[-u*.6,.2,-.6])
 }
 return P
}
// ---- Patineta: de lado sobre la tabla; media vuelta impulsa con el pie de atrás y media rueda.
export function patineta(e,f,alto=.11){
 const P=new Pose(e),A=e.alto,emp=suave(.02,.12,f)*(1-suave(.46,.58,f)),q=max(0,min(1,(f-.1)/.36)),giro=lerp(1.15,.35,emp)
 const c=[.02,(e.pierna*lerp(.9,.84,emp)+e.rep[13][1]+alto),lerp(.02,-.1,emp)*A],R=ry(-giro)
 P.J[0]=c;P.R[0]=por(R,rx(-lerp(.12,.35,emp)))
 P.poner(1,por(ry(-giro*.8),rx(-lerp(.15,.42,emp))));P.poner(2,por(ry(-giro*.6),rx(-lerp(.16,.5,emp))))
 P.poner(3,por(ry(-giro*.25),rx(-.15)));P.poner(4,rx(-.1))
 const D=e.rep[11][0]>0?11:14,I=25-D
 // Pie izquierdo adelante sobre la tabla; el derecho atrás o empujando en el piso.
 pie(P,I,[0,alto,-.2],0,lerp(-1.15,-.25,emp),[lerp(.9,.2,emp),0,-1])
 const barre=emp>0?lerp(-.18,.5,q):0,vuelo=emp*suave(.8,1,q)*.12+(1-emp)*0
 pie(P,D,[lerp(.0,.2,emp),lerp(alto,.004+vuelo,emp),lerp(.24,barre,emp)*A],emp*suave(.5,1,q)*.6,lerp(1.2,.12,emp),[lerp(1,.15,emp),0,-1])
 for(const h of [5,8]){
  const u=e.rep[h][0]>0?1:-1,o=suma(P.J[2],girar(P.R[2],resta(e.rep[h],e.rep[2]))),v=emp*sin(PI*q)*u
  manoLibre(P,h,suma(o,girar(R,[u*.2*A,-.42*A,(-.12+.25*v)*A])),girar(R,[u*.6,-.2,1]),girar(R,[u*.12,-.85,-.4]),girar(R,[-u*.4,0,-1]))
 }
 return P
}
