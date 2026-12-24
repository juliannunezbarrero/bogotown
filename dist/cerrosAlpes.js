// Cerros de los Alpes y Reserva de la Sierra, en la ladera de la Calle 121 a la 127: vías privadas, torres, portería y bosque.
// Las fichas salen de source/cerrosAlpes/datos.py.
// Sólo exteriores por tipo de edificio. Las piezas comunes son de barriosLadera.js; aquí van la torre de balcones corridos y la portería.
import * as datos from './cerrosAlpesDatos.js'
import {barrio,construir as comun,pie,talanquera} from './barriosLadera.js'
import {dibujarParques} from './parques.js'
import {pieles} from './casasPieles.js'
import {dentro,lados,pinceles} from './pinceles.js'
const {max,min,round,ceil,floor,atan2,hypot}=Math
const LAD='ladrilloFoto',BAJOS=3,PISO=2.95
const ADOQUIN=['pavers',0xb9998c,2.6],PIEDRA=['paving',0xb9b3a2,3.4]
// La 121 es de adoquín salvo la rampa que llega a la portería, de concreto y asfalto; la de Reserva de la Sierra, de laja.
export function pisoVia(nombre,x,z){
 if(nombre==='Vía interna')return x>1375&&z>-3570?ADOQUIN:z< -3570&&x<1430?PIEDRA:null
 return nombre==='Calle 121'&&x>1366.7&&(z>-3165||z< -3284+(x-1390)*1.05)?ADOQUIN:null
}
// Suelo de pasto dentro de los linderos; arriba, en toda la cuadra, como antes de que tuviera vías.
const lomas=new Set(['6_-13','7_-13','7_-12','6_-14'])
export const pradoBase=id=>lomas.has(id)?()=>true:(x,z,m)=>[-m,m].every(u=>[-m,m].every(v=>datos.prado.some(r=>dentro(r,x+u,z+v))))
// La cota del primer piso es la más alta al pie: las torres están sobre un plano cortado en la ladera.
export const primerPiso=(altura,ring)=>{let h=-1e9;for(let i=0;i<ring.length;i+=2){const j=(i+2)%ring.length;h=max(h,altura(ring[i],ring[i+1]),altura((ring[i]+ring[j])/2,(ring[i+1]+ring[j+1])/2))}return h+.15}
export function construir(b,n,f,k,altura,T,mats){(f[0]==='torre'?torre:f[0]==='pabellon'?pabellon:comun)(b,n,f,k,altura,T,mats)}
function torre(b,n,[,op,N,ring,cod],k,altura,T,mats){
 const piso=primerPiso(altura,ring),cuenta={n:(k*7)%50},{rgb,pon,lado,caja}=pinceles(b,altura,T,piso,cuenta),S=lados(ring),muro=rgb(op.c),sombra=muro.clone().multiplyScalar(.45),alfajia=muro.clone().multiplyScalar(1.12)
 const oscuro=rgb('#24282a'),teja=rgb('#b9694a'),gris=rgb('#a39d92'),VID='#56656a',tope=N*PISO+.3,serie=k%3,LISO=[0,-2,0,-2,0,-2,0,-2],liso=n===2?LAD:'urbano'
 S.forEach((l,i)=>{
  const h=lado(l),{L}=l,base=pie(altura,l)[0]-piso-.5,F=cod[i],largo=i%2===0
  if(!F){h.cara(liso,muro,0,L,base,tope);return}
  if(n<2||F<2&&largo){ventanas(h,L,base);if(largo&&n)for(let p=1;p<=N;p++)franja(h,L,p*PISO-.4,p<N?.98:.7);return}
  h.cara(LAD,muro,0,L,base,tope)
  if(largo)balcones(h,L,F,i);else{culata(h,L,i);nucleo(l,i)}
 })
 techo()
 // Una pieza, con las ventanas del sombreador.
 function ventanas({P},L,base){const B=max(1,round(L/3.4)),a=(2+serie)*1024+256+128,v=N*512+4*16+.25;pon('urbano',[P(0,base),P(0,0),P(L,0),P(L,base)],muro,LISO);pon('urbano',[P(0,0),P(0,tope),P(L,tope),P(L,0)],muro,[a,v,a,v+N,a+B,v+N,a+B,v])}
 // Antepecho corrido visto de lejos: una cara, y de cerca también su canto de arriba.
 function franja({P,tapa},L,y,al){pon(liso,[P(.5,y,.7),P(.5,y+al,.7),P(L-.5,y+al,.7),P(L-.5,y,.7)],muro,n===2?[0,0,0,al/3,L/3,al/3,L/3,0]:LISO);if(n===2)tapa(LAD,alfajia,.5,L-.5,y+al,0,.7)}
 // Balcones hondos de lado a lado entre machones, con antepecho de ladrillo y baranda negra; abajo, portones y vestíbulo de vidrio.
 function balcones({cara,cristal,repisa},L,F,i){
  const m=max(1,round(L/13)),g=L/m
  for(let j=0;j<m;j++)for(let p=0;p<N;p++){
   const a=j*g+.8,e=(j+1)*g-.8,y=p*PISO+.1,corto=(p+j*2+serie)%4===0?1.9:0
   if(!p&&i===2&&F>=2){for(let q=0;q<3;q++){const w=(e-a)/3;if(q===1&&!j){cristal(a+w+.2,a+2*w-.2,.05,2.5,.04,'#4d5b61')}else cara('solid',rgb('#4b4f50'),a+q*w+.25,a+(q+1)*w-.25,-.1,2.35,.03)}if(!j)repisa(LAD,muro,a+(e-a)/3-.6,a+2*(e-a)/3+.6,2.6,3.3,2.3,alfajia);continue}
   cristal(a,e-corto,y+.05,y+2.4,.04,VID)
   if(p)repisa(LAD,muro,a-.35,e+.35-corto,y-.45,y+.5,1.6,alfajia)
   if(p){cara('solid',oscuro,a-.35,e+.35-corto,y+.92,y+.98,1.54);if(p<BAJOS)cara('solid',oscuro,a-.35,e+.35-corto,y+.7,y+.73,1.54)}
   if(corto)cristal(e-1.3,e-.3,y+.8,y+2.1,.04,VID)
  }
 }
 // Culata: ventana corrida que dobla la esquina del valle, una columna de ventanas y otra de huecos chicos detrás del núcleo.
 function culata({cristal},L,i){
  const t=(s,w)=>i===1?[s,s+w]:[L-s-w,L-s]
  for(let p=0;p<N;p++){const y=p*PISO+.1;cristal(...t(.12,2.6),y+1.25,y+1.95,.04,VID);cristal(...t(L*.3,1.5),y+.75,y+2.1,.04,VID);if(p%3!==1)cristal(...t(L*.84,.75),y+1,y+1.75,.04,VID)}
 }
 // Núcleo de ladrillo que sobresale de la culata desde media altura y remata sobre la cubierta.
 function nucleo(l,i){const y=floor(N*.42)*PISO,s=i===1?l.L*.58:l.L*.42,o=-.3;caja(LAD,muro,l.x+l.u*s+l.v*o,l.z+l.v*s-l.u*o,y,l.L*.2,tope+3.1-y,2.8,atan2(l.v,l.u))}
 // Terraza hacia el valle y faldón de teja que baja hacia el cerro.
 function techo(){
  const q=i=>[ring[2*i],ring[2*i+1]],me=(a,e,f)=>[a[0]+(e[0]-a[0])*f,a[1]+(e[1]-a[1])*f],[A,B,C,D]=[q(0),q(1),q(2),q(3)],M=me(A,D,.46),Q=me(B,C,.46),alto=tope+2.3,bajo=tope+.1,m=n===2?'concretoFoto':'urbano'
  const cara=(m,p,c,arriba,uv)=>{const v=p.map(([[x,z],y])=>[x,piso+y,z]),N=(v[1][2]-v[0][2])*(v[2][0]-v[0][0])-(v[1][0]-v[0][0])*(v[2][2]-v[0][2]);if(arriba&&N<0)v.reverse();pon(m,v,c,uv??(m==='urbano'?LISO.slice(0,2*p.length):v.flatMap(a=>[a[0]/3,a[2]/3])))}
  cara(m,[[A,tope],[B,tope],[Q,tope],[M,tope]],gris,1);cara(m,[[M,alto],[Q,alto],[C,bajo],[D,bajo]],teja,1)
  const s=lado({x:M[0],z:M[1],u:(Q[0]-M[0])/S[0].L,v:(Q[1]-M[1])/S[0].L});s.cara(liso,muro,0,S[0].L,tope,alto);if(n===2)s.cristal(.8,S[0].L-.8,tope+.15,alto-.35,.04,VID)
  const F=hypot(C[0]-Q[0],C[1]-Q[1]);cara(liso,[[Q,tope],[Q,alto],[C,bajo]],muro,0,n===2?[0,0,0,.77,F/3,0]:undefined);cara(liso,[[D,bajo],[M,alto],[M,tope]],muro,0,n===2?[F/3,0,0,.77,0,0]:undefined)
 }
}
// Pabellón de un piso: vidrio de lado a lado bajo una losa gruesa de ladrillo que vuela.
function pabellon(b,n,[,op,,ring],k,altura,T){
 const piso=primerPiso(altura,ring),cuenta={n:k},{rgb,lado,planta}=pinceles(b,altura,T,piso,cuenta),muro=rgb(op.c),V=.8,m=n===2?LAD:'urbano',Y=op.h+.9,ancho=[]
 lados(ring).forEach(l=>{
  const {L}=l,h=lado(l),base=pie(altura,l)[0]-piso-.5,p=h.P(-V,0,V);ancho.push(p[0],p[2])
  if(n===2){h.cara(LAD,muro,0,L,base,.15);h.cristal(0,L,.15,op.h,.0,'#5d7072');const c=max(1,round(L/2.4));for(let j=0;j<=c;j++)h.cara('solid',rgb('#c9ccc8'),max(0,L*j/c-.05),min(L,L*j/c+.05),.15,op.h,.03);h.cara(m,muro,-V,L+V,op.h,Y,V);h.cielo('solid',rgb('#cfd0c9'),-V,L+V,op.h,0,V)}
  else{const q=[0,-2,0,-2,0,-2,0,-2];b.face('urbano',[h.P(0,base),h.P(0,op.h),h.P(L,op.h),h.P(L,base)].map(([x,y,z])=>[x,y-altura(x,z),z]),rgb('#4c5a5c'),q);b.face('urbano',[h.P(-V,op.h,V),h.P(-V,Y,V),h.P(L+V,Y,V),h.P(L+V,op.h,V)].map(([x,y,z])=>[x,y-altura(x,z),z]),muro,q)}
 })
 planta(ancho,Y,n===2?'concretoFoto':'urbano',rgb(op.t))
}
// Muro de piedra bajo que sigue el terreno entre dos puntos (portería, oct 2017).
function muro(b,n,[x,z,X,Z,h],T,mats){
 if(!n)return;const L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,Q=(s,y,o)=>[x+u*s+v*o,y,z+v*s-u*o],piel=n===2&&mats.pielPopular,[col,E]=pieles.laja,m=piel?'pielPopular':n===2?'concretoFoto':'solid',c=new T.Color(piel?'#c9b48f':'#8a7a5c'),U=(l,y)=>{const q=[0,-.4,0,y,l,y,l,-.4];return piel?q.map((v,i)=>i%2?v/E:col*128+64+v/E):q.map(v=>v/3)}
 b.face(m,[Q(0,-.4,.17),Q(0,h,.17),Q(L,h,.17),Q(L,-.4,.17)],c,U(L,h));if(n<2)return
 b.face(m,[Q(L,-.4,-.17),Q(L,h,-.17),Q(0,h,-.17),Q(0,-.4,-.17)],c,U(L,h));b.face(m,[Q(0,h,.17),Q(0,h,-.17),Q(L,h,-.17),Q(L,h,.17)],c,U(L,-.06))
 for(const [s,k] of [[0,1],[L,-1]]){const q=[Q(s,-.4,-.17),Q(s,h,-.17),Q(s,h,.17),Q(s,-.4,.17)];b.face(m,k>0?q:q.reverse(),c,U(.34,h))}
}
// Farol verde de dos o tres globos (portería, oct 2017).
function farol(b,n,[x,z,g],T){
 if(!n)return;const c=new T.Color('#2f4a3d'),w=new T.Color('#eeece2');b.rod('solid',c,[x,.1,z],[x,3.3,z],.08,.05,n===2?6:3);if(n<2)return
 for(let i=0;i<g;i++){const a=g<3?i*Math.PI:i*Math.PI-.6,r=i<2?.42:0,X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r,y=i<2?3.15:3.45;if(r)b.rod('solid',c,[x,2.95,z],[X,y,Z],.03,.03,4);b.rod('solid',w,[X,y,Z],[X,y+.17,Z],.09,.18,7);b.rod('solid',w,[X,y+.17,Z],[X,y+.34,Z],.18,.08,7)}
}
// Bordillo bajo de concreto entre el adoquín y el prado, donde la vía no tiene andén: una cara inclinada por lado, sólo de cerca.
function bordillo(b,vias,T){
 const c=new T.Color('#8f8b81'),uv=[0,0,0,.1,1,.1,1,0],toca=(x,z,yo)=>vias.some(v=>v!==yo&&v[3].some((p,i)=>{if(!i)return false;const [a,e]=v[3][i-1],u=p[0]-a,w=p[1]-e,t=max(0,min(1,((x-a)*u+(z-e)*w)/(u*u+w*w||1)));return hypot(x-a-u*t,z-e-w*t)<v[0]/100+.1}))
 for(const v of vias){
  const [ancho,,nombre,r]=v,q=[],w=ancho/100;if(nombre!=='Vía interna'&&nombre!=='Calle 121'||r.some(([x,z])=>pisoVia(nombre,x,z)!==ADOQUIN||z>-3165))continue
  for(let i=0;i<r.length;i++){const a=r[max(0,i-1)],e=r[min(r.length-1,i+1)],p=r[i],n=(o,s)=>{const L=hypot(s[0]-o[0],s[1]-o[1])||1;return [(s[0]-o[0])/L,(s[1]-o[1])/L]},A=i?n(a,p):n(p,e),B=i<r.length-1?n(p,e):A,x=A[0]+B[0],z=A[1]+B[1],L=hypot(x,z),k=min(1.4,2/L);q.push([...p,x/L*k,z/L*k])}
  for(let i=1;i<q.length;i++){const [a,e]=[q[i-1],q[i]],m=max(1,round(hypot(e[0]-a[0],e[1]-a[1])/4.5)),f=(j,o,y)=>{const t=j/m,h=k=>a[k]+(e[k]-a[k])*t;return [h(0)-h(3)*o,y,h(1)+h(2)*o]}
   for(let j=0;j<m;j++)for(const s of [1,-1]){const M=f(j+.5,s*(w+.1),0);if(toca(M[0],M[2],v))continue;const p=[f(j,s*(w-.04),.19),f(j,s*(w+.15),.32),f(j+1,s*(w+.15),.32),f(j+1,s*(w-.04),.19)];b.face('solid',s>0?p.reverse():p,c,uv)}}
 }
}
const {edificios,reemplazos}=datos,resto=barrio({arboles:datos.arboles,talanqueras:datos.talanqueras,muros:datos.muros,muebles:datos.muebles}),quita=Object.fromEntries(Object.entries(reemplazos).map(([c,l])=>[c,new Set(l)]))
export const celdasCerrosAlpes=[...new Set([edificios,datos.arboles,datos.muros].flatMap(o=>Object.keys(o)))]
export const sustituye=(id,c)=>!!quita[c]?.has(id)
export function arboladoOnce(id,d){
 resto.arboladoOnce(id,d);d[0].tonoPasto??=0x688967
 // El piso ya es pasto: la mancha de bosque encima lo repetía y en la ladera pesaba más que las torres. En el mapa sigue saliendo.
 for(const z of d[2])if(z[2]==='ladera'||z[0]===2&&lomas.has(id))z[2]='mapa'
}
export function murosInstitucionales(id,rect){
 resto.murosInstitucionales(id,rect)
 for(const [x,z] of datos.globos[id]??[])rect(x,z,.24,.24,0)
}
export function* dibujar(b,t,n,d,altura,T,mats){
 const l=edificios[t.id]??[];for(let i=0;i<l.length;i++){construir(b,n,l[i],i,altura,T,mats);if(i%2)yield}
 if(n===2){bordillo(b,d[0],T);yield}
 for(const g of datos.globos[t.id]??[])farol(b,n,g,T)
 for(const q of datos.muros[t.id]??[])muro(b,n,q,T,mats)
 for(const q of datos.talanqueras[t.id]??[])talanquera(b,n,q,T)
 yield* dibujarParques(b,t.id,n,altura,datos.muebles[t.id]??[])
}
