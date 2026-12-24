// Cementerios del norte oriental: Jardines de Paz (oficinas, capilla de la aguja y prados), Panteón Militar y Mausoleo de la
// Policía Nacional. Se hacen con sobriedad: lápidas sin nombre, sin entierros ni dolientes. Datos: norteOrientalCementeriosDatos.js;
// celdas nuevas y copas: source/norteOriental/; cerramientos: source/norteOriental/rejas.mjs.
import {borde,centro,desde,entre,herramientas,recta} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {cargarPagina} from './relieve.js'
import {piso} from './norteOriental.js'
import {sede,cara,caja,celdaDe,dentro,lote,palabra} from './almacenesMarcas.js'
import {predios,pisosDe,plaza,parqueos,camino,entrada,cauces,estanque,recientes,prados,formaciones,mojones,astas} from './norteOrientalCementeriosDatos.js'
const {min,max,round,hypot,cos,sin,PI,abs}=Math
const blanco='#eceeec',sombra='#c9cdcc',rojo='#a2503f',oscuro='#3b4246'
const lotes=parqueos.map((q,i)=>lote({id:'cementerios'+i,pisos:[q.p],filas:[[...q.fila,0]],raya:'#e4e4dc'}))
export const parqueaderos=lotes
const redondo=(r,n=20)=>Array.from({length:n},(_,i)=>[plaza.c[0]+r*cos(i*2*PI/n),plaza.c[1]+r*sin(i*2*PI/n)])
const S=sede({predios,pisos:pisosDe,lotes,nombre:'cementeriosNorte',quitar:[redondo(14.8),camino,entrada],
 otras:[...new Set([...prados,...formaciones.map(f=>f.p)].flatMap(p=>puntosDe(p,40)).concat(astas,recientes.flatMap(l=>l.flatMap((p,i)=>i?[.05,.35,.65,.95].map(t=>entre(l[i-1],p,t)):[]))).map(celdaDe))]})
export const celdasCementerios=S.celdas,sustituye=S.sustituye
// La losa base asomaba más oscura entre los polígonos de pasto, con el borde recto: va del mismo verde.
export function arboladoOnce(id,d){S.arboladoOnce(id,d);if(!/_-4[56]$/.test(id))d[0].tonoPasto=0x99d49d}
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180).catch(()=>{})))) // al oriente se acaba el relieve
}
function puntosDe(p,paso){const X=p.map(q=>q[0]),Z=p.map(q=>q[1]),l=[];for(let x=min(...X);x<max(...X);x+=paso)for(let z=min(...Z);z<max(...Z);z+=paso)if(dentro(p,x,z))l.push([x,z]);return l}
const azar=(x,z,k)=>{const h=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return h-Math.floor(h)}
const nivelDe=(k,p)=>k.altura(...p)+.18,pieDe=(k,p)=>min(...p.map(q=>k.altura(...q)))-.4
const hoja=(k,q,c)=>k.b.face('solid',q,c) // el material se ve por las dos caras
/** Placa vertical de perfil libre: [salida, altura] de adentro hacia afuera y su grueso. */
function aleta(k,o,[u,v],perfil,y,g,color){
 const P=(r,h,s)=>k.punto([o[0]+u*r-v*s*g/2,o[1]+v*r+u*s*g/2],y+h)
 for(let i=1;i<perfil.length;i++){
  const [r0,R0,h0]=perfil[i-1],[r1,R1,h1]=perfil[i]
  for(const s of [-1,1]){const q=[P(r0,h0,s),P(R0,h0,s),P(R1,h1,s),P(r1,h1,s)];k.b.face('solid',s>0?q:q.reverse(),color)}
  k.b.face('solid',[P(R0,h0,1),P(R0,h0,-1),P(R1,h1,-1),P(R1,h1,1)],sombra);k.b.face('solid',[P(r0,h0,-1),P(r0,h0,1),P(r1,h1,1),P(r1,h1,-1)],sombra)
 }
 const [r,R,h]=perfil.at(-1);k.b.face('solid',[P(r,h,1),P(R,h,1),P(R,h,-1),P(r,h,-1)],blanco)
}
const dibujos={
 // ---------- Jardines de Paz: oficinas ----------
 *2212017665(k){const p=predios[2212017665],y=nivelDe(k,[-3992,-10874]);caja(k,p,pieDe(k,p),y+3.5-pieDe(k,p),blanco,'#6b6a66');const f=cara(k,p[0],p[3],centro(p),y);if(!k.n)return
  for(let u=1.2;u<f.W-2;u+=k.n===2?3:6)f.vidrio(u,u+2.2,.4,2.6,.05,oscuro);f.caja(.3,.5,.4,1.6,-.4,4.1,blanco);yield},
 *2999250003(k){const p=predios[2999250003],y=nivelDe(k,[-3992,-10886]);caja(k,p,pieDe(k,p),y+6.4-pieDe(k,p),blanco,'#d3d6d4');const f=cara(k,p[0],p[3],centro(p),y);if(!k.n)return
  f.vidrio(5,8,3.9,5.4,.05,oscuro);f.paño(3.6,5.4,0,2.5,'#2b3033',.05);f.paño(7.4,12.4,0,2.6,'#2b3033',.05);if(k.n<2)return
  // Escalera de afuera al segundo piso.
  for(let i=0;i<8;i++)f.caja(1+i*.32,.7,.34,1.2,-.4,.35+i*.36,'#c8c9c5');f.paño(.6,3.8,2.8,3.7,blanco,1.32);f.caja(7,.8,11,1.4,2.75,2.95,'#7a5a42');yield},
 *2999250004(k){const p=predios[2999250004],y=nivelDe(k,[-3972,-10880]);caja(k,p,pieDe(k,p),y+3.4-pieDe(k,p),'#dfe1df','#d3d6d4');yield},
 // ---------- Capilla: bloque blanco y aguja de 24 m ----------
 *2212488705(k){
  const p=predios[2212488705],y=nivelDe(k,[-3777,-10922]),pie=pieDe(k,p);caja(k,p,pie,y+6.2-pie,blanco,'#c6cbcb');yield
  aleta(k,[-3764.5,-10921.8],[-.886,-.464],[[-.8,13,-.6],[-.8,8.6,3],[-.8,5,6.5],[-.8,2.8,11],[-.7,1.4,17],[-.5,.5,24.5]],y,1.1,blanco)
  if(!k.n)return
  const f=cara(k,p[8],p[9],centro(p),y);f.paño(3,7,0,2.7,'#5d3a30',.06);f.vidrio(9,15,1.2,3.4,.05,oscuro);if(k.n<2)return
  // Pérgola de la entrada, con lona roja, y la cruz.
  const e=borde([-3786,-10927],[-3794,-10911]);caja(k,recta(e,9,0,18,3.4),y+2.5,.12,'#8a4038');for(const u of [.5,6,12,17.5])for(const s of [-1.5,1.5]){const q=desde(e,u,s);k.rod(q,q,k.altura(...q),y+2.5,.06,oscuro)}
  k.rod([-3764.4,-10921.8],[-3764.4,-10921.8],y+24.4,y+26.4,.07,blanco);k.rod([-3764,-10921.6],[-3764.8,-10922],y+25.7,y+25.7,.07,blanco);yield
 },
 // ---------- Panteón Militar: basamento blanco y tres aletas que suben ----------
 *2212488704(k){
  const p=predios[2212488704],o=[-3906.5,-10739.5],y=nivelDe(k,[-3904,-10752]),pie=pieDe(k,p)-y,H=3.2;caja(k,p,y+pie,H-pie,blanco,'#cfae98');yield
  const curva=(L,T)=>{const l=[];for(const t of k.n===2?[0,.12,.26,.42,.62,.8]:k.n?[0,.2,.5]:[0]){const h=H+(T-H)*t,R=1.9+(L-1.9)*(1-min(1,t/.8))**2.6;l.push([.7,R,h])}l.push([.8,1.7,T]);return l}
  for(const [u,v,L,T] of [[-.985,-.17,10.4,16.5],[.99,-.1,10.4,14.6],[.03,1,12.6,18.6]])aleta(k,o,[u,v],curva(L,T),y,.95,blanco)
  if(!k.n)return
  const f=cara(k,p[1],p[2],o,y);yield
  // Escalinata de ladrillo hacia el prado y la fuente redonda del fondo.
  if(k.n===2)for(let i=0;i<8;i++)f.caja(5.5,3.2-i*.4,5,.42,pie,.4+i*.4,rojo,'#b4604d');else f.caja(5.5,1.7,5,3.4,pie,1.6,rojo)
  for(const [a,b,u] of [[p[4],p[5],4],[p[6],p[7],5],[p[3],p[4],3.4],[p[7],p[0],3.6]]){const g=cara(k,a,b,o,y);g.vidrio(u-.6,u+.6,.2,2.4,.05,'#6a4f2f')}
  const c=[-3903.6,-10758.3],R=(r,n)=>Array.from({length:n},(_,i)=>[c[0]+r*cos(i*2*PI/n),c[1]+r*sin(i*2*PI/n)]);caja(k,R(3.6,10),y-.5,.95,blanco);if(k.n===2)caja(k,R(2.8,10),y+.4,.08,'#34548f');yield
 }
}
// ---------- Mausoleo de la Policía Nacional ----------
function* mausoleo(k,s){
 const [x,z]=plaza.c,y=nivelDe(k,plaza.c)
 const anillo=(a,b,h,c,m='paving')=>{const n=k.n===2?24:12,P=(r,i)=>[x+r*cos(i*2*PI/n),z+r*sin(i*2*PI/n)];for(let i=0;i<n;i++)s.ground(a?[P(a,i),P(b,i),P(b,i+1),P(a,i+1)]:[[x,z],P(b,i),P(b,i+1)],h,c,m,k.n===2)}
 anillo(0,10.4,.24,'#d9b49c');anillo(10.4,12.6,.24,'#e9e7e0');anillo(12.6,14,.24,'#d2a58c');yield
 if(k.n){yield* piso(k,s,camino,.23,'#dcc3b0');yield* piso(k,s,entrada,.2,'#b3b3b7','road')}
 // Lona blanca en estrella: puntas arriba sobre mástiles inclinados y centro más alto.
 const o=[x-2,z+.4],E=(r,a)=>[o[0]+r*cos(a),o[1]+r*sin(a)],a0=-1.13,A=i=>a0+i*2*PI/5
 for(let i=0;i<5;i++){
  const t=E(10.4,A(i)),m=E(4.1,A(i)+PI/5),n=E(4.1,A(i)-PI/5),c=k.punto(o,y+4.9),h=i%2?3.3:4.2
  hoja(k,[c,k.punto(n,y+4),k.punto(t,y+h)],blanco);hoja(k,[c,k.punto(t,y+h),k.punto(m,y+4)],'#e2e5e4')
  if(k.n)k.rod(E(11.2,A(i)),t,k.altura(...E(11.2,A(i))),y+h+.2,.09,'#80878a')
 }
 yield
 if(k.n<2)return
 // Seto bajo alrededor de la plaza, salvo el camino.
 for(let i=0;i<20;i++){const a=i*PI/10,p=[x+14.5*cos(a+PI/20),z+14.5*sin(a+PI/20)];if(hypot(p[0]+3485.4,p[1]+11394)<4)continue;k.b.box('solid','#4a5b34',p[0],y+.35-k.altura(...p),p[1],.7,.75,4.4,a+PI/20)}
 yield
 // Bancas de piedra a los lados del camino y arco de la entrada con el nombre de la institución.
 for(const q of [[-3490,-11391.4],[-3480.4,-11394.6]])k.b.box('solid','#e6e6e1',q[0],y+.4-k.altura(...q),q[1],2,.8,1.6,.38)
 const e=borde([-3478.6,-11363.8],[-3469.8,-11367.4]),L=e.largo,Y=nivelDe(k,desde(e,L/2)),n=10,Q=(t,h)=>[desde(e,L*t),Y+3.1+h*sin(PI*t)]
 for(const u of [0,L])k.rod(desde(e,u),desde(e,u),Y-.4,Y+3.2,.09,'#5a6064')
 for(let i=0;i<n;i++)for(const h of [.9,1.6]){const [p,a]=Q(i/n,h),[q,b]=Q((i+1)/n,h);k.rod(p,q,a,b,.05,'#5a6064')}
 // Letras doradas caladas, apoyadas en el arco: se leen desde la vía.
 const l=palabra('POLICIA NACIONAL','#b8963e',{w:.26,h:.44,g:.085})
 for(const [c,p] of l){
  const q=p.map(([a,b])=>{const u=L/2+a,t=max(0,min(1,u/L));return k.punto(desde(e,u,-.06),Y+3.14+.9*sin(PI*t)+b+.05)}),m=p.reduce((t,[a,b],i)=>{const [g,h]=p[(i+1)%p.length];return t+a*h-g*b},0)
  if(abs(m)>1e-5)k.b.face('solid',m>0?q:q.reverse(),c)
 }
 yield
}
// ---------- Canal de Torca y estanque: taludes que suben a un borde y agua oscura al fondo ----------
// El agua es la de los lagos del juego (mats.estanque: ondas y reflejo del cielo) sobre un lecho opaco, y corta el talud más abajo del borde.
const AGUA='#26322c',HONDA='#141b18',ESPEJO=.245,TALUD='#77766c'
const gris=f=>[[0x7d,16],[0x8c,8],[0x88,0]].reduce((s,[v,d])=>s|round(v+(255-v)*f)<<d,0)
function* cauce(k,id,[eje,R,w]){
 // [distancia al eje, alto]: berma de pasto, talud de concreto (o de pasto, en la quebrada) y espejo.
 const perfil=[[R+3.2,.1],[R,.78],[w,.2]],canal=R>8
 for(let i=1;i<eje.length;i++){
  const [a,b]=eje[i-1],l=hypot(eje[i][0]-a,eje[i][1]-b),u=(eje[i][0]-a)/l,v=(eje[i][1]-b)/l,m=max(1,round(l/(k.n===2?8:k.n?24:60)))
  for(let j=0;j<m;j++){
   const p=l*j/m,q=l*(j+1)/m;if(celdaDe([a+u*(p+q)/2,b+v*(p+q)/2])!==id)continue
   const P=(t,o,y)=>[a+u*t-v*o,y,b+v*t+u*o]
   // Lecho y espejo, de la misma planta para que el relieve no los cruce.
   const W=w+(R-w)*.09,lamina=y=>[P(p,W,y),P(q,W,y),P(q,-W,y),P(p,-W,y)];k.b.face('solid',lamina(.2),canal?HONDA:AGUA)
   // En el canal de concreto, más oscura; en su último tramo se aclara hasta la de la quebrada.
   if(k.agua){const c=t=>canal?i<eje.length-1?0x7d8c88:gris(t/l):0xffffff;k.b.face('estanque',lamina(ESPEJO),[c(p),c(q),c(q),c(p)])}
   for(const g of [-1,1])for(let e=1;e<perfil.length;e++){
    const [A,h]=perfil[e-1],[B,f]=perfil[e],c=[P(p,g*A,h),P(q,g*A,h),P(q,g*B,f),P(p,g*B,f)],pasto=e===1||!canal
    k.b.face(pasto?'grass':'solid',g>0?c:c.reverse(),pasto?'#99d49d':TALUD)
   }
  }
  yield
 }
 // Boca del tramo cubierto: muro de cabezal con dos vanos oscuros, aletas, baranda y el terraplén de pasto que tapa el cajón.
 const [[a,b],[c,d]]=eje;if(!canal||celdaDe(eje[0])!==id)return
 const l=hypot(c-a,d-b),u=(c-a)/l,v=(d-b)/l,P=(t,o,y)=>[a+u*t-v*o,y,b+v*t+u*o],Q=(t,o)=>{const q=P(t,o,0);return [q[0],q[2]]},base=k.altura(a,b),C='#8a887d'
 caja(k,[Q(-.5,-R-.6),Q(-.5,R+.6),Q(0,R+.6),Q(0,-R-.6)],base-.5,1.95,C,'#9c9a8f')
 if(k.n)for(const g of [-1,1])k.b.face('solid',[P(.03,g*.35,.2),P(.03,g*3.1,.2),P(.03,g*3.1,1.02),P(.03,g*.35,1.02)],'#15191a')
 // Terraplén: de la corona del muro baja al prado en siete metros, y a los lados.
 const T=[[-.5,-R-.6,1.42],[-.5,R+.6,1.42],[-7.5,R+1.5,.1],[-7.5,-R-1.5,.1]],G=q=>k.b.face('grass',q.map(e=>P(...e)),'#99d49d')
 G([T[0],T[3],T[2],T[1]]);G([[-.5,-R-.6,1.42],[0,-R-4,.1],[-7.5,-R-1.5,.1]]);G([[-.5,R+.6,1.42],[-7.5,R+1.5,.1],[0,R+4,.1]])
 if(k.n===2){const z=base+1.45;for(let i=0;i<=8;i++){const q=Q(-.25,-R+i*R/4);k.rod(q,q,z,z+1.05,.045,'#5b6266')}for(const h of [.55,1.05])k.rod(Q(-.25,-R),Q(-.25,R),z+h,z+h,.04,'#5b6266')}
}
function* laguna(k,s){
 const c=centro(estanque),n=estanque.length,Q=(p,t)=>entre(c,p,t)
 for(const t of k.T.ShapeUtils.triangulateShape(estanque.map(q=>new k.T.Vector2(...q)),[])){
  s.ground(t.map(i=>Q(estanque[i],.86)),.2,AGUA,'solid',k.n===2)
  if(k.agua)s.ground(t.map(i=>Q(estanque[i],.86)),ESPEJO,0xffffff,'estanque',k.n===2)
 }
 const giro=estanque.reduce((t,[x,z],i)=>{const [u,v]=estanque[(i+1)%n];return t+x*v-z*u},0)>0
 for(let i=0;i<n;i++)for(const [a,h,b,f] of [[1.12,.1,.98,.66],[.98,.66,.78,.19]]){
  // Por tramos, con el mismo ajuste al relieve que lleva el agua: así el borde queda siempre por encima de ella.
  const p0=estanque[i],q0=estanque[(i+1)%n],m=k.n===2?Math.ceil(hypot(q0[0]-p0[0],q0[1]-p0[1])/7):1,E=j=>entre(p0,q0,j/m),V=(e,r,y)=>{const o=Q(e,r);return [o[0],y+(k.n===2?s.cota(o):0),o[1]]}
  for(let j=0;j<m;j++){const p=E(j),q=E(j+1),o=[V(p,a,h),V(q,a,h),V(q,b,f),V(p,b,f)];k.b.face('grass',giro?o.reverse():o,'#99d49d')}
 }
 yield
}
const cruz=(k,q,h)=>{const y=k.altura(...q);k.b.box('solid',blanco,q[0],h/2,q[1],.35,h,.35,.5);k.b.box('solid',blanco,q[0],h*.74,q[1],h*.42,.33,.35,.5);return y}
function* bandera(k,[x,z,c]){
 const y=k.altura(x,z),h=c[0]===c[2]&&c[0]===c[1]?8.4:9.2,P=(u,v)=>k.punto([x+u*.86,z-u*.5],y+h-v-.12*u);k.rod([x,z],[x,z],y,y+h+.2,.05,'#b9bdbc');if(!k.n)return
 let v=0;for(const [i,g] of (c[0]==='#f0c52e'?[1,.5,.5]:[.67,.67,.67]).entries()){hoja(k,[P(.05,v+g),P(2.9,v+g),P(2.9,v),P(.05,v)],c[i]);v+=g}yield
}
const aEje=(x,z,l)=>{let m=1e9;for(let i=1;i<l.length;i++){const [a,b]=l[i-1],u=l[i][0]-a,v=l[i][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));m=min(m,hypot(x-a-u*t,z-b-v*t))}return m}
/** Asfalto parejo, sin grietas ni parches (ciudad.js y suelos.js). */
export const viaNueva=(x,z)=>recientes.some(l=>aEje(x,z,l)<4.2)
function aVia(x,z,vias){let m=1e9;for(const [w,,,l] of vias)for(let i=1;i<l.length;i++){const [a,b]=l[i-1],u=l[i][0]-a,v=l[i][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)));m=min(m,hypot(x-a-u*t,z-b-v*t)-w/100)}return m}
const TOPE=760,FLOR=['#c9524a','#e0b84a','#d9d6e6','#b86a9c','#e8e6df']
/** Lápidas a ras de suelo, con alguna flor. Cerca de las vías van en hileras seguidas; más adentro, salteadas. */
function* sepulturas(k,s,id,d){
 const [i,j]=id.split('_').map(Number),X=i*256-128,Z=j*256-243,quitar=Object.values(predios).filter(Boolean),sendas=d[2].filter(q=>q[0]>=6&&q[0]<=8&&q[1].length>1).map(q=>q[1]),l=[]
 for(const p of prados)for(let a=-80;a<160;a++)for(let b=-80;b<160;b++){
  // Retícula girada 24°, como las hileras de árboles.
  const x=X+(a*2.6*.914-b*3.7*.407),z=Z+(a*2.6*.407+b*3.7*.914);if(x<X+1||z<Z+1||x>X+255||z>Z+255||!dentro(p,x,z))continue
  const h=aVia(x,z,d[0]),r=azar(x,z,1);if(h<4.6||r>(h<26?.62:.1))continue
  if(d[3].some(q=>abs(q[0]-x)<1.3&&abs(q[1]-z)<1.3)||quitar.some(q=>dentro(q,x,z))||sendas.some(q=>aEje(x,z,q)<2.6))continue;l.push([h,x,z,r])
 }
 l.sort((a,b)=>a[0]-b[0]);let n=0;const y=d[2].some(q=>q[0]===1&&q[1].length)?.165:.1 // el pasto pintado va más alto que el piso base
 for(const [,x,z,r] of l.slice(0,TOPE)){
  const g=.914,c=.407,q=(a,b,w,v)=>[[a-w,b-v],[a+w,b-v],[a+w,b+v],[a-w,b+v]].map(([u,o])=>[x+u*g-o*c,z+u*c+o*g])
  s.ground(q(0,0,.33,.24),y+.02*r,r<.2?'#8f918d':r<.42?'#c9cac5':'#b3aca0','solid',true);if(azar(x,z,2)<.34)s.ground(q(.1,-.42,.2,.13),y+.07,FLOR[n%5],'solid',true);if(++n%60===0)yield
 }
}
/** Lápidas blancas en formación. A media distancia cada hilera es una sola franja. */
function* formacion(k,id,f){
 const [u,v]=f.u,o=centro(f.p),R=70,w=.24;let n=0
 for(let a=-R;a<R;a+=f.hilera){
  let desdeS=null,ultimo=null;const linea=[]
  for(let b=-R;b<R;b+=f.paso){const x=o[0]+u*b-v*a,z=o[1]+v*b+u*a;if(dentro(f.p,x,z)&&celdaDe([x,z])===id){desdeS??=[x,z];ultimo=[x,z];linea.push([x,z])}}
  if(k.n===2)for(const [x,z] of linea){const y=k.altura(x,z),q=[[x-u*w,z-v*w],[x+u*w,z+v*w]];hoja(k,[k.punto(q[0],y),k.punto(q[1],y),k.punto(q[1],y+.72),k.punto(q[0],y+.72)],'#f0f1ee');if(++n%80===0)yield}
  else if(k.n&&linea.length>2&&(round((a+R)/f.hilera)%4===0))hoja(k,[k.punto(desdeS,k.altura(...desdeS)),k.punto(ultimo,k.altura(...ultimo)),k.punto(ultimo,k.altura(...ultimo)+.4),k.punto(desdeS,k.altura(...desdeS)+.4)],'#ccd3c4')
 }
 yield
}
export function murosInstitucionales(id,rect){
 for(const [a,b] of mojones){const l=hypot(b[0]-a[0],b[1]-a[1]),m=round(l/6);for(let i=0;i<=m;i++){const q=entre(a,b,i/m);if(celdaDe(q)===id)rect(...q,.3,.3,0)}}
 for(const q of astas)if(celdaDe(q)===id)rect(q[0],q[1],.2,.2,0)
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!celdasCementerios.includes(t.id))return
 const k={...herramientas(b,altura,T),T,n,agua:!!mats?.estanque},s=tools(b,altura,T,n)
 for(const [id,celda] of S.deId)if(celda===t.id){yield* dibujos[id](k);yield}
 if(celdaDe(plaza.c)===t.id)yield* mausoleo(k,s)
 for(const q of cauces)yield* cauce(k,t.id,q)
 if(celdaDe(centro(estanque))===t.id)yield* laguna(k,s)
 for(const l of lotes){for(const p of l.pisos)if(celdaDe(centro(p))===t.id)yield* piso(k,s,p,l.suelo,l.tono,'road');if(n===2)for(const c of l.cajones)if(celdaDe([c.x,c.z])===t.id)for(const r of c.rayas)s.strip(...r,.11,l.suelo+.02,l.raya,'solid',true);yield}
 for(const f of formaciones)if(celdaDe(centro(f.p))===t.id||f.p.some(q=>celdaDe(q)===t.id))yield* formacion(k,t.id,f)
 if(n)for(const q of astas)if(celdaDe(q)===t.id)yield* bandera(k,q)
 if(n<2)return
 yield* sepulturas(k,s,t.id,d)
 for(const [a,c] of mojones){
  const l=hypot(c[0]-a[0],c[1]-a[1]),m=round(l/6);let previo=null
  for(let i=0;i<=m;i++){const q=entre(a,c,i/m);if(celdaDe(q)!==t.id){previo=null;continue}b.box('solid',blanco,q[0],.42,q[1],.26,.84,.26,.4);b.box('solid',blanco,q[0],.92,q[1],.34,.14,.34,.4)
   if(previo){const o=entre(previo,q,.5),y=[previo,o,q].map(e=>altura(...e));k.rod(previo,o,y[0]+.72,y[1]+.45,.02,'#4b4f52');k.rod(o,q,y[1]+.45,y[2]+.72,.02,'#4b4f52')}previo=q}
  yield
 }
 for(const [q,h] of [[[-3931.7,-10837],3.4],[[-3920.7,-10798.6],4.6]])if(celdaDe(q)===t.id)cruz(k,q,h)
}
