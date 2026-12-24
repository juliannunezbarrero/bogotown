// Terminal de Transporte de Bogotá, Diagonal 23 # 69-60. Fachadas vistas en fotos de calle (julio de 2024):
// ladrillo en damero café y naranja, cenefa de lámina gris, pilares en rombo con el número del módulo,
// torre de ladrillo con pendón y plazoleta de losa roja. Las cubiertas, los patios triangulares y la
// disposición de los buses salen de la ortofoto; no hay foto de calle del costado de los andenes.
import {area,firme,eje,desde,herramientas} from './distritoCAN.js'
import {letrero,letras as basicas} from './caiVirrey.js'
import {explanada} from './predioPolicia.js'
import {tools} from './parquesSalitre.js'
import {dibujarBuses,murosBuses} from './salitreDBuses.js'
import {patio,bordillos,andenes} from './salitreDPatio.js'
import {sinGrano} from './salitreCPiezas.js'
const {hypot,cos,sin,PI,max,min,round,floor,ceil,atan2}=Math

// Cota de la cara alta del bordillo del patio, sobre el terreno.
const BORDILLO=.3
export const terminal=2210764288
// Talleres, taquillas y cubiertas del patio: Catastro los trae como casas de un piso.
export const galpones=new Set([2210260480+1,2210260482,2210260483,2210260484,2210260485,2210260486,2210260487,2210260488,2210260489,2210260490,
 2210260491,2210260492,2210260493,2210260494,2210260495,2210260496,2210260497,2210764289,2210764290,2210764291,2210768384,2210768385,2210768386])
const celdaDe=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
const lamina='#93a0aa',junta='#79858f',columna='#8d99a4',oscuro='#26292b',marco='#aeb9c1',tapa='#d6d3ca'
const cafe='#6a4c3b',naranja='#a9623f',mezcla='#82553f',blanco='#eef0ef'
const colores={1:'#e0a626',2:'#2f5fa8',3:'#c2302b',4:'#2e8b4a',5:'#9a4c86'}
const azulLetrero='#1f4f96'
export const ALTO=6.9 // corona de los muros; las cubiertas arrancan aquí

// Letras de trazo: ancho y polilíneas en una caja de alto 1. La minúscula mide 0,68.
const arco=(x,y,r,R,a,e,n=8)=>Array.from({length:n+1},(_,i)=>{const t=(a+(e-a)*i/n)*PI/180;return [x+r*cos(t),y+R*sin(t)]})
const o=[.56,arco(.28,.34,.22,.34,0,360,16)],a=[.54,[[.48,.66],[.48,0]],arco(.26,.33,.21,.33,0,360,14)]
const tilde=(g,x)=>[g[0],...g.slice(1),[[x-.05,g===a?.78:1.1],[x+.13,g===a?.98:1.28]]]
export const tabla={...basicas,o,a,'á':tilde(a,.26),'Á':tilde(basicas.A,.36),
 r:[.38,[[.07,0],[.07,.66]],[[.07,.4],...arco(.29,.4,.22,.26,180,75,6)]],m:[.84,[[.07,0],[.07,.66]],[[.07,.42],...arco(.24,.44,.17,.22,180,0,8),[.41,0]],[[.41,.42],...arco(.59,.44,.18,.22,180,0,8),[.77,0]]],
 n:[.54,[[.07,0],[.07,.66]],[[.07,.42],...arco(.27,.44,.2,.22,180,0,8),[.47,0]]],i:[.14,[[.07,0],[.07,.66]],[[.07,.86],[.07,.98]]],
 g:[.54,[[.48,.66],[.48,-.1],...arco(.26,-.08,.22,.2,0,-160,8)],arco(.26,.33,.21,.33,0,360,14)],t:[.36,[[.14,.94],[.14,.14],...arco(.25,.14,.11,.14,180,290,5)],[[0,.64],[.32,.64]]],
 s:[.44,[...arco(.22,.5,.17,.16,40,250,9),...arco(.22,.17,.18,.17,70,-150,9)]],d:[.54,[[.48,1],[.48,0]],arco(.26,.33,.21,.33,0,360,14)],u:[.54,[[.07,.66],[.07,.22],...arco(.27,.22,.2,.22,180,360,8),[.47,.66]]],
 B:[.62,[[.06,0],[.06,1],[.34,1],...arco(.34,.76,.22,.24,80,-90,7),[.06,.52]],[[.34,.52],...arco(.34,.26,.25,.26,80,-90,7),[.06,0]]],
 D:[.68,[[.06,0],[.06,1],[.3,1],...arco(.3,.5,.33,.5,80,-90,10),[.06,0]]],S:[.6,[...arco(.3,.74,.23,.26,35,250,10),...arco(.3,.25,.25,.25,70,-150,10)]],
 U:[.7,[[.06,1],[.06,.3],...arco(.35,.3,.29,.3,180,360,10),[.64,1]]],M:[.84,[[.06,0],[.06,1],[.42,.3],[.78,1],[.78,0]]],
 2:[.6,[...arco(.3,.72,.24,.28,165,-35,9),[.04,0],[.58,0]]],3:[.6,[...arco(.28,.75,.23,.25,150,-80,9)],[...arco(.28,.26,.26,.26,80,-150,10)]],
 5:[.6,[[.54,1],[.12,1],[.08,.55],...arco(.28,.32,.26,.32,115,-145,12)]]}
// Escribe sobre el plano v de un eje. Quien lee desde afuera avanza hacia −u.
export function texto(k,e,u,v,y,t,ancho,alto,grueso,color,m=tabla){
 letrero(k.b,t,(s,h)=>k.pt(desde(e,u-s,v),y+h),ancho,alto,grueso,color,[e.dz,0,-e.dx],m)
}
// Marca de La Terminal: una T en vuelo, con dos estelas celestes y el cuerpo azul.
function marca(k,e,u,v,y,h){
 const q=(p,c)=>k.cara(p.map(([s,t])=>k.pt(desde(e,u-s*h,v),y+t*h)),c)
 q([[-.62,.80],[.52,.80],[.60,1],[-.52,1]],'#3d9bd6');q([[-.42,.60],[.42,.60],[.50,.74],[-.34,.74]],'#1f6fb5')
 q([[-.18,0],[.06,0],[.40,.60],[.12,.60]],'#1d4f91')
}
function tablero(k,e,u,v,y,w,h,fondo=blanco){k.caja(e,u,v-.06,y,w,h,.12,fondo)}
function rotuloTerminal(k,e,u,v,y,w,h,num){
 tablero(k,e,u,v,y,w,h)
 const c=num?w*.28:0
 if(num){
  k.paño(e,u+w/2-c,y+.04,c-.04,h-.08,colores[num],v+.012)
  texto(k,e,u+w/2-c/2,v+.022,y+h*.2,String(num),h*.34,h*.6,h*.11,num===1?'#4b3313':'#f5f3ee')
 }
 const m=u-c/2
 marca(k,e,m+(w-c)*.33,v+.012,y+h*.3,h*.42)
 if(k.n<2)return
 texto(k,e,m-(w-c)*.1,v+.012,y+h*.46,'LA TERMINAL',(w-c)*.58,h*.24,h*.05,azulLetrero)
 texto(k,e,m-(w-c)*.2,v+.012,y+h*.16,'BOGOTÁ',(w-c)*.26,h*.16,h*.034,'#3d9bd6')
}
const azar=(i,j,s)=>{const h=sin(i*127.1+j*311.7+s*74.7)*43758.5453;return h-floor(h)}
// Damero: fondo café y bloques naranja. Lejos se ve el promedio.
function* damero(k,n,e,u,y,w,h,v,bw=.5,bh=.28,semilla=1){
 k.paño(e,u,y,w,h,n===2?cafe:mezcla,v,'ladrilloFoto')
 if(n<2)return
 const filas=round(h/bh),pasos=max(1,round(w/bw)),a=h/filas,b=w/pasos
 let c=0
 for(let j=0;j<filas;j++)for(let i=j%2;i<pasos;i++){
  if(azar(i,j,semilla)>.37)continue
  // Dos seguidos se dibujan como uno.
  const doble=i+1<pasos&&azar(i+1,j,semilla)<=.37
  k.paño(e,u+i*b+.012,y+j*a+.012,(doble?2:1)*b-.024,a-.024,naranja,v+.012);if(doble)i++
  if(++c%70===0)yield
 }
}
// Fachadas por tramo del contorno catastral (índice del lado).
const clase=i=>i<5?'muro':i<34?'plaza':i<36?'muro':i<42?'calle':i<46?'taxis':i<53?'muro':'andenes'
// Los módulos 4 y 5 tienen una galería sobre la Calle 22C: la huella llega hasta la cenefa y el muro va atrás.
const GALERIA=2.2
export function retirada(p){
 const e=area(p)>0?eje(p[39],p[40]):eje(p[40],p[39]),x=-e.dz*GALERIA,z=e.dx*GALERIA
 return p.map((q,i)=>i>=37&&i<=42?[q[0]+x,q[1]+z]:q)
}
// La corona es un plano que sigue la pendiente general del lote (unos 2 m de norte a sur).
function corona(k,p){
 const c=[0,1].map(i=>p.reduce((s,q)=>s+q[i]/p.length,0)),h=p.map(q=>k.fijo(q)),m=h.reduce((a,b)=>a+b)/h.length
 let xx=0,xz=0,zz=0,xh=0,zh=0
 p.forEach((q,i)=>{const x=q[0]-c[0],z=q[1]-c[1],d=h[i]-m;xx+=x*x;xz+=x*z;zz+=z*z;xh+=x*d;zh+=z*d})
 const D=xx*zz-xz*xz||1,A=(xh*zz-zh*xz)/D,B=(zh*xx-xh*xz)/D,plano=q=>m+A*(q[0]-c[0])+B*(q[1]-c[1])
 const falta=max(0,...p.map((q,i)=>h[i]-plano(q)))*.5
 return q=>plano(q)+falta+ALTO
}
function* fachada(k,n,e,tipo,i,H){
 const fin=desde(e,e.largo),techo=min(H(e.a),H(fin))
 k.cara([k.pt(fin,techo-.02),k.pt(e.a,techo-.02),k.pt(e.a,H(e.a)+.02),k.pt(fin,H(fin)+.02)],tipo==='calle'||tipo==='taxis'?'#6f787f':mezcla)
 const L=e.largo,y=k.fijo(desde(e,L/2),.1),base=min(y,k.fijo(e.a,0),k.fijo(desde(e,L),0))-.5
 k.paño(e,0,base,L,techo-base,mezcla,0,'ladrilloFoto')
 if(L<2)return
 const piso=max(k.fijo(e.a,.1),k.fijo(desde(e,L),.1),y)
 if(tipo==='muro'){
  if(n)yield* damero(k,n,e,0,y,L,techo-y,.02,.55,.3,i)
  if(L>9){k.paño(e,.6,piso+3,L-1.2,1.35,marco,.05);k.paño(e,.7,piso+3.12,L-1.4,1.1,oscuro,.065)
   if(n===2)for(let u=1.7;u<L-1;u+=1.35)k.paño(e,u,piso+3.12,.07,1.1,marco,.08)}
 }else if(tipo==='plaza'){
  k.paño(e,0,y-.1,L,3.15,oscuro,.03)
  if(n)yield* damero(k,n,e,0,piso+3.1,L,techo-piso-3.1,.05,.5,.28,i)
  if(n)k.caja(e,L/2,.2,piso+2.98,L,.16,.5,columna)
  const N=max(1,round(L/7.6))
  if(n&&L>4)for(let j=0;j<=N;j++)k.caja(e,min(L-.3,max(.3,j*L/N)),.28,y-.1,.5,3.2,.5,columna)
  if(n===2&&L>8)for(let j=0;j<N;j++){
   const u=(j+.5)*L/N;k.paño(e,u-1.5,y,3,2.4,'#4c5a62',.045,'glass')
   for(const s of [-1.5,-.03,1.44])k.paño(e,u+s,y,.06,2.4,marco,.06)
  }
 }else{
  // Cenefa de lámina sobre columnas, con el muro atrás: calle, taxis y andenes de buses.
  const vuelo=tipo==='calle'?GALERIA:tipo==='taxis'?2.3:1.5,cota=piso+(tipo==='andenes'?4.3:4.0),alto=1.65
  if(n&&tipo!=='andenes')yield* damero(k,n,e,0,y,L,2.75,.02,.55,.3,i)
  k.paño(e,0,tipo==='andenes'?y:piso+2.75,L,cota-(tipo==='andenes'?y:piso+2.75),oscuro,.03)
  if(n===2){
   const p=tipo==='andenes'?2.2:1.5
   for(let u=p;u<L-.3;u+=p)k.paño(e,u,tipo==='andenes'?y:piso+2.8,.07,cota-(tipo==='andenes'?y:piso+2.8),marco,.045)
   if(tipo==='andenes')for(let u=.6;u<L-3;u+=6.6)k.paño(e,u,y,1.9,1.05,mezcla,.05,'ladrilloFoto')
  }
  if(L<6)return
  // Sobre la cenefa arranca la cubierta: ahí no hay ladrillo.
  k.paño(e,0,cota,L,max(.1,techo-cota),'#6f787f',.045)
  k.caja(e,L/2,vuelo/2,cota,L,alto,vuelo,lamina)
  if(n===2)for(let u=1.2;u<L;u+=1.2)k.paño(e,u,cota+.03,.035,alto-.06,junta,vuelo+.012)
  if(n)for(let u=1.2,N=max(1,round((L-2.4)/7.6)),j=0;j<=N;j++)k.caja(e,u+j*(L-2.4)/N,vuelo-.35,y-.1,.5,cota-y+.1,.5,columna)
 }
 yield
}
// Lomos de las cubiertas: caballetes paralelos a los bordes de cada módulo, como en la ortofoto.
const lomos=[
 [[-5124,5338],[-5090,5392],8],[[-5110,5340.5],[-5086,5379],7],[[-5119,5328],[-5077,5298],8],[[-5106,5331.5],[-5076,5310],6],[[-5059,5318],[-5068,5364],8],
 [[-5069,5419],[-5083,5480],8],[[-5059.5,5422],[-5070,5468],7],[[-5077,5482],[-5006,5497.5],8],[[-5064,5473.5],[-5008,5486],7],[[-5055,5400],[-5014,5464],8],
 [[-4980,5505],[-4946,5557],8],[[-4968,5507],[-4944,5544],7],[[-4938,5552],[-4873,5510],8],[[-4937,5540],[-4893,5511.5],6],[[-4990,5474.5],[-4906,5493.5],8],
 [[-4892,5491.5],[-4826,5506],8],[[-4836.5,5526],[-4850,5647],9],[[-4811.5,5528],[-4839,5650],9],[[-4812,5505.5],[-4736,5519.5],9],[[-4757,5538],[-4782,5688],8]
]
const patios=[[[-5098,5337],[-5075,5322],[-5082,5362]],[[-5051,5428],[-5057,5465],[-5030,5468]],[[-4957,5503],[-4918,5507.5],[-4941,5521]]]
function* cubiertas(k,n,p,H){
 k.piso(p,H,'#5b5e60')
 if(n)for(const e of firme(p).map((q,i,r)=>eje(q,r[(i+1)%r.length])))if(e.largo>.4){
  const b=desde(e,e.largo),q=(p,v,h)=>k.pt([p[0]+v*e.dz,p[1]-v*e.dx],H(p)+h)
  k.cara([q(b,.08,-.06),q(e.a,.08,-.06),q(e.a,.08,.24),q(b,.08,.24)],tapa);k.cara([q(b,.08,.24),q(e.a,.08,.24),q(e.a,-.25,.24),q(b,-.25,.24)],tapa);k.cara([q(e.a,-.25,0),q(b,-.25,0),q(b,-.25,.24),q(e.a,-.25,.24)],tapa)
 }
 yield
 for(const [i,[a,b,w]] of lomos.entries()){
  const e=eje(a,b),L=e.largo,h=1.5,q=(u,v,t)=>{const p=desde(e,u,v);return k.pt(p,H(p)+t)},m=w/2
  // Un escalón de lámina y encima las dos aguas.
  for(const s of [-1,1]){
   const f=[q(0,s*m,0),q(L,s*m,0),q(L,s*m,.55),q(0,s*m,.55)],g=[q(0,s*m,.55),q(L,s*m,.55),q(L,0,h),q(0,0,h)]
   k.cara(s>0?f.reverse():f,'#3d4042');k.cara(s>0?g.reverse():g,i%2?'#66696b':'#707375')
   if(n===2)for(let u=5;u<L-2;u+=9.5){const c=[q(u,s*m*.92,.67),q(u+1.1,s*m*.92,.67),q(u+1.1,s*.4,h-.02),q(u,s*.4,h-.02)];k.cara(s>0?c.reverse():c,'#a5a9a8')}
  }
  k.cara([q(0,-m,0),q(0,-m,.55),q(0,0,h),q(0,m,.55)],'#3d4042');k.cara([q(0,-m,0),q(0,m,.55),q(0,m,0)],'#3d4042')
  k.cara([q(L,m,0),q(L,m,.55),q(L,0,h),q(L,-m,.55)],'#3d4042');k.cara([q(L,m,0),q(L,-m,.55),q(L,-m,0)],'#3d4042')
  if(i%5===4)yield
 }
 for(const t of patios){
  k.piso(t,q=>H(q)+.03,'#1d1f20')
  if(n)for(const e of firme(t).map((q,i,r)=>eje(q,r[(i+1)%3])))k.caja(e,e.largo/2,.15,H(desde(e,e.largo/2))-.1,e.largo+.3,.6,.3,'#8b8f91')
 }
 yield
}
// Marquesina de la Diagonal 23. El eje va del módulo 1 al 3 por el borde de la plazoleta.
export const frente=eje([-5012.78,5356.97],[-4944.2,5462.22]),frente3=eje([-4944.2,5462.22],[-4909.8,5469.99])
const rombos=[[-10,1],[-1,1,'1'],[8,1],[17,1],[26.5,2],[37.2,2],[46.8,2],[55.6,2],[64.6,2],[73.6,2,'2'],[82.6,2],[91.6,3],[100.6,3],[109.6,3],[118.6,3]]
const SALE=.9
export const pilares=[...rombos.map(([u,m,t])=>[...desde(frente,u,SALE),m,t]),[...desde(frente3,4.4,SALE),3,'3'],[...desde(frente3,24,SALE),3]]
const giroFrente=atan2(frente.dz,frente.dx),LADO=2.1,ALTOPILAR=5.4
function* marquesina(k,n,contorno){
 const c=[-4980,5420],y=k.fijo(c,.12)
 k.losa(contorno,y+3.35,1.6,lamina)
 if(n===2)for(const f of [frente,frente3])for(let u=1.2;u<f.largo;u+=1.2)k.paño(f,u,y+3.38,.035,1.54,junta,.02)
 yield
 for(const [i,[x,z,m,t]] of pilares.entries()){
  const pie=k.fijo([x,z],0),q=[0,1,2,3].map(j=>{const g=giroFrente+PI/2*j;return [x+LADO*Math.SQRT1_2*cos(g),z+LADO*Math.SQRT1_2*sin(g)]})
  for(const [j,e] of firme(q).map((a,i,r)=>eje(a,r[(i+1)%4])).entries()){
   if(n)yield* damero(k,n,e,0,pie-.3,e.largo,ALTOPILAR+.3,0,.35,.26,i*4+j);else k.paño(e,0,pie-.3,e.largo,ALTOPILAR+.3,mezcla,0,'ladrilloFoto')
   // Las dos caras que miran a la calle llevan el número en volumen.
   if(t&&e.dz*frente.dz+e.dx*frente.dx>.5)for(const v of n===2?[.05,.13,.2]:[.2])texto(k,e,e.largo/2,v,y+2.95,t,.95,1.75,.36,v<.2?'#5c4a20':colores[m])
  }
  k.piso(q,()=>pie+ALTOPILAR,colores[m]);yield
 }
 for(const [f,us] of [[frente,[3.5,12.5,21.8,31.8,42,51.2,60,69,78,87,96,105,114]],[frente3,[14,30]]])for(const u of us)for(const s of n?[-1.6,1.6]:[0]){
  const q=desde(f,u+s,-1.6);k.caja(f,u+s,-1.6,k.fijo(q,-.1),.55,y+3.4-k.fijo(q,-.1),.55,columna)
 }
 if(!n)return
 for(const v of n===2?[.05,.12]:[.12])texto(k,frente,42,v,y+3.68,'Terminal Bogotá',6.3,.86,.17,v<.1?'#12305d':azulLetrero)
 for(const v of n===2?[.05,.12]:[.12])texto(k,frente3,18,v,y+3.7,'Terminal Bogotá',5.6,.8,.15,v<.1?'#70201c':'#d0261f')
 yield
 rotuloTerminal(k,frente,3.6,.14,y+3.45,5.2,1.4,1);rotuloTerminal(k,frente,69.1,.14,y+3.45,5.2,1.4,2);rotuloTerminal(k,frente3,10.6,.14,y+3.45,5,1.4,3)
 yield
}
// Senderos cubiertos que cruzan la plazoleta, con columnas del color de cada módulo.
const senderos=[[[-5053,5352.5],[-5019.5,5357.6],1],[[-5016.5,5437],[-4984,5419.3],2],[[-4930.6,5480],[-4928,5473.5],3]]
export const torre={x:-4982,z:5450,w:4.4,d:3.5,alto:23}
const bogota=eje([-5012.5,5409],[-5010.5+3.6,5415.5])
function* plazoleta(k,n,contorno,franjas,altura){
 const t=tools(k.b,altura,k.T??null,n)
 yield* explanada(t,contorno,.198,'#c98f83','paving')
 if(n)for(const [a,b,w] of franjas)t.strip(a,b,w,w>1?.206:.211,w>1?'#aeaaa2':'#e2ded4','paving',true)
 yield
 for(const [a,b,m] of senderos){
  const e=eje(a,b),y=k.fijo(desde(e,e.largo/2),.1)
  // Losa delgada sobre dos vigas del color del módulo; columnas de 30 cm con dado de concreto, medidas en foto.
  k.caja(e,e.largo/2,0,y+3.2,e.largo,.14,3.2,m===1?'#e4d9b4':'#aeb6bb');if(n)for(const v of [-1.3,1.3])k.caja(e,e.largo/2,v,y+2.98,e.largo,.22,.2,colores[m])
  if(n)for(let u=.6,N=max(1,round((e.largo-1.2)/5)),j=0;j<=N;j++)for(const v of [-1.3,1.3]){const s=u+j*(e.largo-1.2)/N;k.caja(e,s,v,y-.1,.3,3.1,.3,colores[m]);k.caja(e,s,v,y-.1,.46,.5,.46,'#8f8d86')}
  yield
 }
 // Torre: fuste de ladrillo con la punta sesgada, ventana arriba y pendón a media altura.
 const f={...frente,a:[torre.x,torre.z]},y=k.fijo(f.a,0),{w,d,alto}=torre
 const esquinas=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([u,v])=>desde(f,u,v))
 for(const [i,e] of firme(esquinas).map((q,i,r)=>eje(q,r[(i+1)%4])).entries()){
  if(n)yield* damero(k,n,e,0,y-.3,e.largo,alto-1.6,0,.55,.42,40+i);else k.paño(e,0,y-.3,e.largo,alto-1.6,mezcla,0,'ladrilloFoto')
  const cumbre=q=>{const u=(q[0]-f.a[0])*f.dx+(q[1]-f.a[1])*f.dz;return y+alto-(u+w/2)/w*1.9}
  const q1=e.a,q2=desde(e,e.largo),s=y+alto-1.9
  k.cara([k.pt(q2,s-.01),k.pt(q1,s-.01),k.pt(q1,cumbre(q1)),k.pt(q2,cumbre(q2))],mezcla,'ladrilloFoto')
  if(!n)continue
  k.paño(e,.4,y+alto-3.3,e.largo-.8,1.15,'#33424a',.05,n<2?'solid':'glass')
  const l=min(e.largo-.3,3.4);tablero(k,e,e.largo/2,.2,y+9.4,l,4.1)
  marca(k,e,e.largo/2,.22,y+11.1,1.9);if(n===2)texto(k,e,e.largo/2,.22,y+10.25,'LA TERMINAL',l*.78,.5,.1,azulLetrero);if(n===2)texto(k,e,e.largo/2,.22,y+9.75,'BOGOTÁ',l*.42,.3,.06,'#3d9bd6')
  if(n===2)for(const h of [4,7.6,15,17])k.caja(e,e.largo/2,.05,y+h,.5,.5,.12,oscuro)
 }
 {const c=q=>y+alto-((q[0]-f.a[0])*f.dx+(q[1]-f.a[1])*f.dz+w/2)/w*1.9;k.piso(esquinas,q=>c(q),tapa)}
 if(n){
  const m=n===2?16:8,r=3.3
  for(let i=0;i<m;i++){const g=(i+.5)*2*PI/m,q=[torre.x+r*cos(g),torre.z+r*sin(g)];k.b.box('cement','#dcd9d0',q[0],k.fijo(q,.42)-altura(...q),q[1],2*PI*r/m+.12,.5,.35,g+PI/2)}
  for(const u of [-1.2,1.2]){const q=desde(f,u,0);k.rod(q,q,y+alto-1,y+alto+3,.04,'#8b8f91',4)}
  yield
  // Letras BOGOTÁ de la plazoleta, con la estrella naranja encima.
  const s=k.fijo(desde(bogota,3),.2)
  for(const v of n===2?[0,.18,.36,.54]:[.54])texto(k,bogota,bogota.largo/2,v,s,'BOGOTÁ',6.4,1.9,.44,v<.5?'#b9bbb9':'#f7f7f3')
  const c=desde(bogota,.7,.3),R=(j)=>j%2?.24:.6
  for(let j=0;j<10;j++){const p=i=>k.pt(desde(bogota,.7+R(i)*sin(i*PI/5),.56),s+2.7+R(i)*cos(i*PI/5));k.cara([k.pt(desde(bogota,.7,.56),s+2.7),p(j),p(j+1)],'#ee8a1d',undefined,[0,0,1,0,1,1]);k.cara([k.pt(desde(bogota,.7,.5),s+2.7),p(j+1),p(j)],'#ee8a1d',undefined,[0,0,1,0,1,1])}
  k.rod(c,c,s+1.9,s+2.4,.05,'#8b8f91',4);yield
  if(n<2)return
  // Banderas.
  const paños=[['#f2c51d','#f2c51d','#c8202b'],['#f2c51d','#2450a4','#c8202b'],['#f4f4ef','#f4f4ef','#23834a'],['#1f2f63','#1f2f63','#1f2f63']]
  for(const [i,cs] of paños.entries()){
   const q=desde(frente,27+i*2.1,-21),b=k.fijo(q,.2);k.rod(q,q,b,b+9,.05,'#c9cccb',5)
   for(const [j,color] of cs.entries())for(let h=0;h<3;h++){
    const g=s=>k.pt([q[0]-.55*s*frente.dz-.7*s*frente.dx+.1*sin(s*5),q[1]+.55*s*frente.dx-.7*s*frente.dz],b+8.8-.12*s)
    const A=g(h*.6),B=g(h*.6+.6),t=j*.42,r=[[A[0],A[1]-t-.42,A[2]],[B[0],B[1]-t-.42,B[2]],[B[0],B[1]-t,B[2]],[A[0],A[1]-t,A[2]]]
    k.cara(r,color);k.cara(r.slice().reverse(),color)
   }
  }
 }
 yield
}
// Galpones y taquillas del patio: muro claro y cubierta de lámina a dos aguas sobre su lado largo.
export function* galpon(k,n,p){
 const r=firme(p),e=r.map((q,i)=>eje(q,r[(i+1)%r.length])).reduce((a,b)=>b.largo>a.largo?b:a)
 const u=r.map(([x,z])=>(x-e.a[0])*e.dx+(z-e.a[1])*e.dz),v=r.map(([x,z])=>(x-e.a[0])*e.dz-(z-e.a[1])*e.dx)
 const U0=min(...u),U1=max(...u),V0=min(...v),V1=max(...v),y=max(...r.map(q=>k.fijo(q,.1))),h=(U1-U0)*(V1-V0)>250?4.6:3.2
 for(const s of r.map((q,i)=>eje(q,r[(i+1)%r.length])))if(s.largo>.05){k.paño(s,0,y-1,s.largo,h+1,'#b9b6ab');if(n===2&&s.largo>5)for(let t=1.4;t<s.largo-3;t+=5.4)k.paño(s,t,y,2.8,2.5,'#4d565a',.03)}
 const m=(V0+V1)/2,c=min(1.6,(V1-V0)*.14),q=(a,b,t)=>k.pt(desde(e,a,b),y+h+t)
 k.cara([q(U0-.4,V1+.4,0),q(U0-.4,m,c),q(U1+.4,m,c),q(U1+.4,V1+.4,0)],'#8d9294');k.cara([q(U0-.4,m,c),q(U0-.4,V0-.4,0),q(U1+.4,V0-.4,0),q(U1+.4,m,c)],'#7f8486')
 for(const [a,s] of [[U0,1],[U1,-1]]){const t=[q(a,V0,0),q(a,m,c),q(a,V1,0)];k.cara(s<0?t.reverse():t,'#a9a79d',undefined,[0,0,1,0,1,1])}
 yield
}
const peaje=[[-4764.84,5752.53],[-4759.02,5754.24],[-4754.05,5737.74],[-4759.89,5736.03]]
export function* dibujarTerminal(b,k,t,n,predios,altura,T,mats,datos){
 const p=predios.get(terminal)
 // De lejos todo el edificio va en el material liso, sin otras dos mallas en la cuadra.
 if(n===1){b=sinGrano(b,n);k=herramientas(b,altura,T)}
 if(p){
  k.T=T;k.n=n
  const techo=corona(k,p),r=area(p)>0,m=p.length,w=retirada(p)
  for(let i=0;i<m;i++){
   const e=r?eje(w[i],w[(i+1)%m]):eje(w[(i+1)%m],w[i])
   if(e.largo>.05)yield* fachada(k,n,e,clase(i),i,techo)
  }
  yield* cubiertas(k,n,p,techo)
  yield* plazoleta(k,n,datos.plaza,datos.franjas,altura)
  yield* marquesina(k,n,datos.marquesina)
  if(n){
   const lado=i=>r?eje(w[i],w[i+1]):eje(w[i+1],w[i])
   const calle=lado(39),y=max(k.fijo(w[39],.1),k.fijo(w[40],.1))+4.0,L=calle.largo
   rotuloTerminal(k,calle,L*.28,GALERIA+.08,y+.12,5.6,1.4,4);rotuloTerminal(k,calle,L*.72,GALERIA+.08,y+.12,5.6,1.4,5)
   yield
  }
 }
 if(t.id===celdaDe(...peaje[0])){
  const y=k.fijo([-4759.5,5745],5.2);k.losa(peaje,y,.7,'#f1f2ef')
  if(n)for(const q of datos.apoyosPeaje){const e={...frente,a:q};k.caja(e,0,0,k.fijo(q,-.1),.4,y-k.fijo(q,-.1),.4,'#d5d7d4')}
 }
 const piso=tools(b,altura,T,n)
 for(const [i,m] of (patio[t.id]??[]).entries()){
  // Los cuadros sin huecos van enteros; los demás se triangulan con ellos.
  if(m.length===1)yield* explanada(piso,m[0],.176,'#b9b9bd','road')
  else{const v=m.map(c=>c.map(([x,z])=>new T.Vector2(x,z))),todos=m.flat();for(const f of T.ShapeUtils.triangulateShape(v[0],v.slice(1)))yield* explanada(piso,f.map(i=>todos[i]),.176,'#b9b9bd','road')}
  if(i%8===7)yield
 }
 for(const g of galpones)if(predios.has(g))yield* galpon(k,n,predios.get(g))
 for(const m of andenes[t.id]??[])yield* explanada(piso,m[0],BORDILLO-.01,'#c9d2dc','paving')
 if(n===2)for(const [i,[x,z,X,Z]] of (bordillos[t.id]??[]).entries()){
  // Sobresale del asfalto y tapa el canto de la losa de al lado, que va más baja.
  // Sólo la cara de arriba y los dos costados: la base y las puntas no se ven.
  const l=hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l,q=(f,s,y)=>[(f?X+u*.03:x-u*.03)+v*s,y,(f?Z+v*.03:z-v*.03)-u*s],h=BORDILLO+.02
  const [A,B,C,D]=[[0,-.08],[0,.08],[1,.08],[1,-.08]].map(([f,s])=>[q(f,s,.02),q(f,s,h)])
  for(const c of [[A[1],D[1],C[1],B[1]],[B[0],B[1],C[1],C[0]],[D[0],D[1],A[1],A[0]]])b.face('cement',c,'#bdbab0')
  if(i%24===23)yield
 }
 yield* dibujarBuses(b,t,n,altura,T,mats)
}
export function murosTerminal(id,rect){
 if(id===celdaDe(torre.x,torre.z)){
  rect(torre.x,torre.z,torre.w,torre.d,giroFrente,0,false)
  for(const [x,z] of pilares)rect(x,z,LADO,LADO,giroFrente+PI/4,0,false)
  const b=desde(bogota,bogota.largo/2,.27);rect(...b,6.4,.6,atan2(bogota.dz,bogota.dx),0,false)
 }
 murosBuses(id,rect)
}
