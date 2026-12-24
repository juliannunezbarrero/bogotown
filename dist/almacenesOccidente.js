// Grandes almacenes sueltos del occidente y la Calle 80, cada uno con su huella, su fachada y su parqueadero:
// Alkosto de la 68, Éxito de la 80, Jumbo y Easy con Decathlon al lado, Makro, PriceSmart,
// la hilera de La Esperanza, Easy de la Boyacá, Homecenter de Castilla y los Éxito de la 114 y de Las Américas. Los logos y el mobiliario están en
// almacenesMarcas.js; las huellas, en almacenesOccidenteDatos.js; las rejas, en
// source/predios/cerramientos/almacenesOccidente.json.
import {borde,centro,desde,entre,herramientas,horario,recta} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {cargarPagina} from './relieve.js'
import {A68,E80,E68,EB,HC,LE,predios,pisosDe,lotes,carriles} from './almacenesOccidenteDatos.js'
import {marcas,celdaDe,dentro,dibujarLote,nave,ventanal,franjas,ponerEnMuro,corralCarritos,filaCarritos,
 logoAlkosto,logoExito,logoJumbo,logoEasy,logoMakro,logoDecathlon,logoSmartFit,logoPriceSmart,logoHomecenter,logoConstructor,logoElefantes,logoDollarcity,
 frase,mover} from './almacenesMarcas.js'
const {hypot,sin,cos,max,min,abs,floor,round,ceil,atan2,PI:PI_}=Math
const blanco='#e6e7e4',hierro='#4a4f52',rojo=marcas.alkosto.color,ladrillo='#a5644a'
const azar=(a,b)=>{const h=sin(a*12.9898+b*78.233)*43758.5453;return h-floor(h)}
const len=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
export const parqueaderos=lotes
const pisos=lotes.flatMap(l=>l.pisos),huellas=Object.entries(predios).filter(([,p])=>p)
const celdaDePredio=new Map(huellas.map(([id,p])=>[+id,celdaDe(centro(p))]))
// -14_6 y -36_-3 no dibujan nada: ahí guarda el catastro dos predios cuya huella nueva cae en la celda de al lado.
export const celdasAlmacenes=[...new Set(['-14_6','-36_-3',...celdaDePredio.values(),...pisos.map(p=>celdaDe(centro(p))),...lotes.flatMap(l=>l.cajones.map(c=>celdaDe([c.x,c.z])))])]
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
export const sustituye=id=>celdaDePredio.has(id)
const aLinea=(p,r)=>r.reduce((m,a,i)=>{const b=r[(i+1)%r.length],u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((p[0]-a[0])*u+(p[1]-a[1])*v)/(u*u+v*v||1)));return min(m,hypot(p[0]-a[0]-u*t,p[1]-a[1]-v*t))},1e9)
// El predio conserva su número con la huella corregida; así ningún otro sistema le pone edificio encima.
export function arboladoOnce(id,d){
 if(!celdasAlmacenes.includes(id)||d[2].some(z=>z[3]==='almacenes'))return
 const antes=new Map(d[1].map(p=>[p[0],p]))
 d[1]=d[1].filter(p=>!(p[0] in predios))
 for(const [n,celda] of celdaDePredio)if(celda===id){
  const v=antes.get(n);d[1].push([n,pisosDe[n]??v?.[1]??2,v?.[2]??6,horario(predios[n]).map(q=>[...q]),[]])
 }
 d[3]=d[3].filter(([x,z])=>!pisos.some(p=>dentro(p,x,z))&&!huellas.some(([,p])=>dentro(p,x,z)||aLinea([x,z],p)<1.6))
 const previo=d[0].sinAnden
 d[0].sinAnden=(x,z)=>previo?.(x,z)||pisos.some(p=>dentro(p,x,z))
 d[2].push([5,[],'mapa','almacenes'])
}
// Borde a→b con la cara hacia el lado contrario del punto c.
const frente=(a,b,c)=>{const e=borde(a,b);return (a[0]-c[0])*e.uz-(a[1]-c[1])*e.ux>0?e:borde(b,a)}
const nivelDe=(k,p)=>k.altura(...p)+.18,pieDe=(k,p)=>min(...p.map(q=>k.altura(...q)))-.4
const bordes=p=>p.map((a,i)=>borde(a,p[(i+1)%p.length]))
// La cara de una caja que mira igual que el borde e.
const lado=(p,e)=>bordes(horario(p)).reduce((m,f)=>f.ux*e.ux+f.uz*e.uz>m.ux*e.ux+m.uz*e.uz?f:m)
const caja=(k,p,y,h,c,t=c,m='solid')=>k.prisma(horario(p),y,h,c,t,m)

const dibujos={
 // ---------- Alkosto de la 68: edificio de parqueaderos y frente norte abierto ----------
 *2213119676(k){
  const p=horario(predios[2213119676]),L=bordes(p),y=nivelDe(k,[-3440,1512]),pie=pieDe(k,p),F=4,h=3.1,c=centro(p)
  // Adentro, penumbra; cada piso es una losa blanca con baranda de lámina gris.
  caja(k,p.map(q=>entre(q,c,.045)),pie,y+F*h-pie-.5,'#2b2d2f');yield
  for(let i=1;i<=F;i++){
   const g=y+i*h;k.prisma(p,g-.38,.38,blanco,i===F?'#b9b7b0':'#55585a');yield
   for(const e of L){
    if(e.largo<1)continue
    k.paño(e,0,e.largo,g,.95,'#8d9294','solid',-.12)
    k.b.face('solid',[k.punto(desde(e,0,-.14),g),k.punto(desde(e,e.largo,-.14),g),k.punto(desde(e,e.largo,-.14),g+.95),k.punto(desde(e,0,-.14),g+.95)],'#7d8284')
   }
   yield
  }
  if(k.n)for(const e of L){const m=max(1,round(e.largo/7.5));for(let j=0;j<=m;j++){const q=desde(e,min(e.largo-.3,max(.3,e.largo*j/m)),-.6);k.rod(q,q,pie,y+F*h,.2,rojo)}yield}
  if(k.n===2)for(const e of L)if(e.largo>1){k.rod(desde(e,0,-.1),desde(e,e.largo,-.1),y+F*h+1.5,y+F*h+1.5,.03,hierro);for(let u=1;u<e.largo;u+=4)k.rod(desde(e,u,-.1),desde(e,u,-.1),y+F*h+.9,y+F*h+1.5,.025,hierro)}
  yield
  // Torre gris de la escalera con el aviso, vestíbulo de vidrio y marquesina roja de la entrada de carros.
  const e=frente([-3425.2,1510],[-3462.3,1530],c),U=u=>len(e.a,[-3425.2,1510])<.1?u:e.largo-u
  const T=recta(e,U(5.4),-3.6,10.8,8.4),t=lado(T,e);caja(k,T,pie,y+17.4-pie,'#77797a','#8d8f8f');ponerEnMuro(k,t,t.largo/2,y+10.6,1.9,logoAlkosto(k.n))
  const v=recta(e,U(14.4),-3,7.2,7),w=lado(v,e);caja(k,v,y,14.6,'#9fb0b3','#b8bcbb',k.n?'glass':'solid');yield
  if(k.n)for(let i=0;i<=5;i++)k.paño(w,0,w.largo,y+i*2.8,.12,blanco,'solid',.06)
  caja(k,recta(e,U(8.5),1.9,17,3.6),y+4.7,1.1,'#c93e3f','#b83236');yield
  if(k.n)for(const u of [2,8,15]){const q=desde(e,U(u),3.2);k.rod(q,q,y-.6,y+4.7,.22,'#c93e3f')}
  yield* frenteNorte(k)
 },
 // ---------- Jumbo y Easy de la Calle 80 ----------
 *2212636169(k){
  const y=nivelDe(k,[-3790,206])+.8,p=predios[2212636169]
  const {L}=yield* nave(k,{p,h:10.4,muro:'#c3c0b8',techo:'#e4e5e2',zocalo:'#6d5b50',y})
  yield* franjas(k,[[-3840,172],[-3718,220],[-3672,112],[-3806,76]],y+9.52,34,.14,'#c8cac8')
  if(k.n===2)for(const e of L){if(e.largo<14)continue;for(let u=5;u<e.largo-1;u+=5)k.paño(e,u-.04,u+.04,y,9.5,'#9c9a93','solid',.02);k.paño(e,0,e.largo,y+9.5,.9,'#5a463b','solid',.06);yield}
  // Los dos cuerpos pardos al lado de la entrada.
  for(const [a,b] of [[[-3846.4,176.4],[-3813.3,189.3]],[[-3767.8,207.5],[-3713.3,227.8]]]){const e=frente(a,b,[-3750,140]);k.paño(e,0,e.largo,y-1.2,11.6,'#54443b','solid',.08);yield}
  // Patio de carga hacia la Calle 90: portones.
  const c=frente([-3712,100.7],[-3782.8,73.1],[-3760,150]);if(k.n)for(let i=0;i<5;i++){k.paño(c,8+i*12,12.4+i*12,y-.4,4.4,'#7e8588','solid',.05);k.paño(c,7.6+i*12,12.8+i*12,y+4,.3,'#d0a92f','solid',.08)}
  yield
 },
 *2212636170(k){
  // Entrada: caja en damero sobre vitrina, elevada por gradas, con los dos discos.
  const p=predios[2212636170],y=nivelDe(k,[-3790,206])+.8,e=frente([-3813.1,201],[-3767.1,219.1],[-3790,195]),W=e.largo,H=11.6
  yield* nave(k,{p,h:H,muro:'#b9b2ab',techo:'#d9dad7',zocalo:'#5a463b',antepecho:.5,y})
  ventanal(k,e,.6,W-.6,y+.1,4.3,{paso:3.4,vidrio:'#3e4c50',salida:.12});yield
  k.paño(e,0,W,y+4.4,H-4.4,'#b7b0a9','solid',.3);k.paño(e,0,W,y+4.35,.18,'#8c8781','solid',.34)
  if(k.n){
   // Damero de láminas: pardas y ocres en los extremos, blancas y grises hacia los discos.
   const F=k.n===2?9:4,C=k.n===2?35:14,a=W/C,h=(H-4.7)/F
   for(let i=0;i<C;i++){for(let j=0;j<F;j++){
    const d=abs((i+.5)/C-.5)*2,r=azar(i+1,j+7),q=azar(i+31,j+3)
    const c=r<d*d*1.05?(q<.55?'#4d3a30':'#d3aa3e'):r<.3+d*.2?(q<.3?'#d3aa3e':'#e4e3df'):q<.35?'#cfcac4':null
    if(c)k.paño(e,i*a+.03,(i+1)*a-.03,y+4.6+j*h+.03,h-.06,c,'solid',.32)
   }if(i%7===6)yield}
  }
  ponerEnMuro(k,e,W/2+5.2,y+4.15,3.45,logoJumbo(k.n),.42);ponerEnMuro(k,e,W/2-5.2,y+4.15,3.75,logoEasy(k.n),.42);yield
  if(!k.n)return
  // Plataforma con jardinera y gradas a los lados.
  const pie=k.altura(...desde(e,W/2,3))
  caja(k,recta(e,W/2,1.6,W,3.2),pie-.5,y-pie+.5,'#75685f','#b4b0a8');caja(k,recta(e,W/2,3.7,W-18,1.1),pie-.5,y-pie+.75,'#4d4038','#5f7a3c')
  if(k.n===2)for(let u=9.8;u<W-9.5;u+=1.5)caja(k,recta(e,u,3.7,1.3,.8),y+.2,.35+azar(u,3)*.3,'#8d9a35','#a5ae44')
  yield
  for(const u of [4.6,W-4.6])for(let i=0;i<4;i++)caja(k,recta(e,u,3.4+i*.34,6.5,.36),pie-.4,(y-pie)*(1-(i+1)/5)+.4,'#a9a59c')
  for(const h of [.5,1])k.rod(desde(e,8.6,4.3),desde(e,W-8.6,4.3),y+h,y+h,.035,'#aab0b2')
  const q=desde(e,14,1.9);yield* filaCarritos(k,q,atan2(e.uz,e.ux),8,marcas.jumbo.manija,y-k.altura(...q))
 },
 // ---------- Decathlon y Smart Fit, en la esquina de la 69T ----------
 *2212636160(k){
  const p=predios[2212636160],y=nivelDe(k,[-3908,198])+.7,c=centro(p),gris='#a9adb0'
  yield* nave(k,{p,h:8.6,muro:gris,techo:'#d3d6d4',zocalo:'#8a8e90',y})
  yield* franjas(k,[[-3946,178],[-3906,196],[-3880,134],[-3928,119]],y+7.72,7,.5,'#aeb3b2')
  // Torre de la esquina: frente ochavado con listones de madera y el aviso.
  const T=[[-3903.4,194],[-3903.2,197.4],[-3910.4,202.2],[-3916.6,199.4],[-3919,195.6],[-3911,189]],pie=pieDe(k,T),m=frente([-3903.2,197.4],[-3910.4,202.2],c),W=m.largo
  caja(k,T,pie,y+11.6-pie,'#b4b8ba','#c2c5c5');caja(k,recta(m,W/2,-15,4.4,4.4),y+7,10.5,'#a6abae');yield
  k.paño(m,.5,W-.5,y+4,7.2,'#7c4a37','solid',.12)
  if(k.n===2)for(let u=.7;u<W-.6;u+=.36)k.paño(m,u,u+.17,y+4,7.2,'#94604a','solid',.2)
  ponerEnMuro(k,m,W/2,y+4.5,1.62,logoDecathlon(k.n),.26)
  k.paño(m,.9,W-.9,y,3.3,'#22282b',k.n?'glass':'solid',.12);caja(k,recta(m,W/2,1.1,W+1,2.4),y+3.4,.42,'#8f9598');yield
  if(k.n){for(let i=0;i<4;i++)caja(k,recta(m,W/2,.9+i*.35,W-1,1.8),pie,y-pie-.02-i*.18,'#b5b1a7');yield}
  // Costado de la 69T: paneles de cada local. El del fondo azul cambió de inquilino en 2025 y va sin nombre.
  const e=frente([-3904.5,196.2],[-3877.6,133],c),sur=len(e.a,[-3904.5,196.2])<1,U=(a,b)=>sur?[a,b]:[e.largo-b,e.largo-a]
  for(const [a,b,h0,h1,col,q] of [[9,17,4.4,8.8,'#26272b','negro'],[9,17,1.6,4.3,'#e9e7e6','rosa'],[17.5,38,3.6,9,'#1d62bd',''],[38.5,62,0,9.6,'#d9622a','naranja']]){
   const [u,v]=U(a,b);k.paño(e,u,v,y+h0,h1-h0,col,'solid',.22)
   if(k.n&&q==='rosa')for(const g of [u,v-.3])k.paño(e,g,g+.3,y+h0,h1-h0,'#c12f55','solid',.26)
   if(q==='negro')ponerEnMuro(k,e,(u+v)/2,y+5,1.75,logoSmartFit(k.n),.26)
   if(q==='naranja'){ponerEnMuro(k,e,(u+v)/2,y+4.6,2.2,logoSmartFit(k.n),.26);if(k.n)ventanal(k,e,u+2,v-2,y+.3,3,{paso:3,cruces:0,salida:.26})}
   yield
  }
  if(k.n){
   const [u,v]=U(1,38);caja(k,recta(e,(u+v)/2,1.3,v-u,2),pie,y+3-pie,'#a3a7a9','#70767a');const f=borde(desde(e,0,2.3),desde(e,e.largo,2.3))
   for(const r of [[9,16],[24,36]]){const [s,t]=U(...r);ventanal(k,f,s,t,y+.4,2.2,{paso:2.3,cruces:0,salida:.04})}
   yield
  }
  // Mural de la Calle 80: fondo verde oscuro con hojas y manchas.
  const s=frente([-3917.4,196.5],[-3950.6,181.8],c);k.paño(s,1.5,s.largo-1,y-.6,3.9,'#22383c','solid',.06)
  if(k.n===2)for(let i=0;i<34;i++){
   const u=2.4+azar(i,1)*(s.largo-6),v=y-.3+azar(i,2)*2.7,w=.7+azar(i,3)*2,h=.25+azar(i,4)*.8,q=(a,b)=>k.punto(desde(s,u+a,.075+i*.002),v+b)
   k.b.face('solid',[q(w,h*.4),q(w*.45,0),q(0,h*.7),q(w*.6,h)],['#2f8f72','#58b08a','#7e3b52','#9a4a35','#4a6f8c','#c0a548','#19262b'][i%7]);if(i%12===11)yield
  }
 },
 // ---------- Makro: proa de vidrio bajo dos planos blancos ----------
 *2211673600(k){
  const p=horario(predios[2211673600]),y=nivelDe(k,[-4312,-216])+.8,pie=pieDe(k,p),B=9.4,A=15.4,N=26,P0=[-4293.5,-223.4],mur='#d9dad6',L=bordes(p)
  const toca=e=>len(e.a,P0)<.1||len(e.q,P0)<.1,alSur=e=>desde(e,e.largo/2,8)[1]>desde(e,e.largo/2,0)[1]
  for(const e of L)if(!toca(e)){k.paño(e,0,e.largo,pie,y+B-pie,mur);yield}
  for(const e of L.filter(toca)){
   // u se mide desde la proa, a lado y lado.
   const de=len(e.a,P0)<.1,W=e.largo,X=(u,s=0)=>desde(e,de?u:W-u,s),Z=u=>y+13.9*(1-u/N)
   // Las caras se escriben como las ve quien mira con la proa a su derecha si de; si no, al revés.
   const cara=(m,pts,col,s=0)=>{const r=pts.map(([u,h])=>k.punto(X(u,s),h));k.b.face(m,de?r:r.reverse(),col)}
   cara(k.n?'glass':'solid',[[N,y],[0,y],[0,Z(0)]],'#5d747d');cara('solid',[[N,pie],[0,pie],[0,y+.02],[N,y+.02]],'#b8b6ae')
   cara('solid',[[N,y],[0,Z(0)],[0,y+A],[N,y+B]],mur);cara('solid',[[W,pie],[N,pie],[N,y+B],[W,y+B]],mur);yield
   if(k.n===2){
    for(let u=2;u<N;u+=2.2)cara('solid',[[u+.06,y],[u-.06,y],[u-.06,Z(u)],[u+.06,Z(u)]],'#c5cccd',.06)
    for(let h=3;h<13;h+=3){const f=N*(1-h/13.9);cara('solid',[[f,y+h],[0,y+h],[0,y+h+.1],[f-.2,y+h+.1]],'#c5cccd',.06)}
    yield
   }
   ponerEnMuro(k,e,de?22.5:W-22.5,y+5.4,1.9,logoMakro(k.n),.16);yield
   // Hacia la Calle 80, jardín vertical sobre franja roja y ventanal; hacia el canal, muro liso.
   if(!alSur(e))continue
   const [u,v]=de?[33,W-.5]:[.5,W-33]
   k.paño(e,u,v,y+3.9,5.4,'#4f6b33','solid',.25);caja(k,recta(e,(u+v)/2,.7,v-u,1.4),y+3.1,.8,marcas.makro.color);k.paño(e,u,v,y+.2,2.9,'#46575e',k.n?'glass':'solid',.08)
   if(k.n===2)for(let i=0;i<60;i++){const w=.8+azar(i,8)*1.8,a=u+azar(i,5)*(v-u-w);k.paño(e,a,a+w,y+4+azar(i,6)*4.4,.5+azar(i,9)*.6,['#5d7d38','#3f5a2b','#74913f','#486b3b'][i%4],'solid',.28+i*.0015);if(i%20===19)yield}
   yield
  }
  // Cubierta: la proa sube desde el quiebre. Encima, las franjas de verdes que se ven en la aérea.
  const G=e=>desde(e,len(e.a,P0)<.1?N:e.largo-N),[s,n]=[L.find(e=>toca(e)&&alSur(e)),L.find(e=>toca(e)&&!alSur(e))],a=G(s),b=G(n)
  k.piso(p.flatMap(q=>len(q,P0)<.1?(len(s.a,P0)<.1?[b,a]:[a,b]):[q]),'#c9cdc8',()=>y+B-.05);k.piso([a,b,P0],'#8f979b',q=>y+(len(q,P0)<.1?A:B)-.05);yield
  if(k.n)for(let i=0;i<16;i++){
   const x0=-4377+i*3.4,x1=x0+3,lim=x=>[max(-259,-259.6+(x+4364)*.513)+2.5,min(-184,x>-4343.9?-183.7-(x+4343.9)*.788:-188+(x+4367.9)*.179)-2.5],[m0,M0]=lim(x0),[m1,M1]=lim(x1)
   k.piso([[x0,m0],[x1,m1],[x1,M1],[x0,M0]],['#a8c84a','#2f6b58','#c5d977','#4a8a5c','#dfe3d6','#8fb83f'][i%6],()=>y+B+.06);if(i%6===5)yield
  }
 },
 // Torre de oficinas detrás de Makro: prisma de vidrio azul con caras quebradas.
 *2999218001(k){
  const p=horario(predios[2999218001]),y=nivelDe(k,[-4400,-190]),H=62,pie=pieDe(k,p),c=centro(p),L=bordes(p),T=p.map((q,i)=>entre(q,c,i%2?.1:-.02)),m=k.n?'glass':'solid',F=k.n===2?17:6
  for(let i=0;i<4;i++){
   const a=p[i],b=p[(i+1)%4],A=T[i],B=T[(i+1)%4]
   // Cada cara gira de abajo a arriba: dos triángulos con tono distinto.
   k.b.face(m,[k.punto(b,y),k.punto(a,y),k.punto(A,y+H)],'#7f9db0');k.b.face(m,[k.punto(b,y),k.punto(A,y+H),k.punto(B,y+H)],'#8fabbc')
   k.paño(L[i],0,L[i].largo,pie,y+4.4-pie,'#5c6468','solid',.05);yield
   if(k.n)for(let f=1;f<F;f++){const t=f/F,e=borde(entre(a,A,t),entre(b,B,t));k.paño(e,0,e.largo,y+H*t,.16,'#c9d6dc','solid',.14)}
   yield
  }
  k.piso(T,'#a4adb1',()=>y+H);caja(k,T.map(q=>entre(q,centro(T),.3)),y+H,3.2,'#7d8a92','#8f999d')
 },
 // ---------- PriceSmart de la Calle 26 con 71A: bodega a dos aguas detrás de un frente de vidrio y concreto ----------
 *2999218002(k){
  const y=nivelDe(k,[-5160,3990]),c=[-5120,4030],arena='#c9b98f',tono='#4d5b69',pie=pieDe(k,predios[2999218002])
  // Nave: alero a 8,2 m y cumbrera a 13,4.
  const a=[-5137.6,3988.4],b=[-5021.8,4028],d=[-5039.2,4077.8],f=[-5154.8,4038.3],A=8.2,Z=13.4
  for(const [p,q,m] of [[a,b,0],[d,f,0],[b,d,1],[f,a,1]]){
   const e=frente(p,q,c);k.paño(e,0,e.largo,pie,y+A-pie,arena);if(k.n)k.paño(e,0,e.largo,pie,y+1.7-pie,tono,'solid',.05)
   if(m)k.b.face('solid',[k.punto(e.q,y+A),k.punto(e.a,y+A),k.punto(entre(e.a,e.q,.5),y+Z)],arena)
   if(k.n===2)for(let u=6;u<e.largo;u+=6)k.paño(e,u-.06,u+.06,y+1.7,A-1.7,'#b3a47c','solid',.04)
   yield
  }
  const g=entre(a,f,.5),h=entre(b,d,.5),alza=p=>y+(len(p,g)<.1||len(p,h)<.1?Z:A)
  for(const q of [[a,b,h,g],[g,h,d,f]])k.piso(q,'#c4c6c1',alza);yield
  // Paneles solares en filas sobre los dos faldones.
  if(k.n)for(const [p,q,r,t] of [[a,b,h,g],[f,d,h,g]])for(let i=0;i<4;i++){
   const X=(u,v)=>entre(entre(p,q,u),entre(t,r,u),v),v0=.14+i*.2,v1=v0+.13,H=v=>y+A+(Z-A)*v+.14,Q=[X(.12,v0),X(.9,v0),X(.9,v1),X(.12,v1)]
   k.piso(Q,'#26344a',z=>H(min(len(z,Q[0]),len(z,Q[1]))<.05?v0:v1));yield
  }
  // Cuerpos bajos: el del andén de carga y el del norte.
  for(const [p,H] of [[[[-5043.1,4076.4],[-5049.5,4094.6],[-5072.1,4096.6],[-5080.1,4093.9],[-5070.4,4065.9]],7.6],[[[-5132.4,3982.3],[-5117.7,3987.3],[-5120.2,3994.4],[-5135,3989.6]],5]]){caja(k,p,pie,y+H-pie,arena,'#c4c6c1');yield}
  // Frente de dos pisos: columnas de concreto, antepecho azul y vidrio corrido arriba.
  const w=[[-5152.3,3975.5],[-5132.4,3982.3],[-5154.6,4046.6],[-5167.1,4043.3],[-5159.2,4020.8],[-5167.1,4018.1]];caja(k,w,pie,y+7.8-pie,'#a8a496','#bfc1bd');yield
  for(const e of bordes(horario(w))){
   if(e.largo<7||desde(e,e.largo/2,1)[0]>-5139)continue
   const m=max(1,round(e.largo/6.4)),W=e.largo/m
   k.paño(e,0,e.largo,y+4.7,2.8,'#46565e',k.n?'glass':'solid',.06);k.paño(e,0,e.largo,y+3.1,1.6,tono,'solid',.05);k.paño(e,0,e.largo,y+.8,2.2,'#6b716f','solid',.05);k.paño(e,0,e.largo,y+7.5,.5,arena,'solid',.16)
   if(k.n)for(let i=0;i<=m;i++){k.paño(e,max(0,i*W-.25),min(e.largo,i*W+.25),y-.2,7.7,'#b5b1a3','solid',.14);if(k.n===2&&i<m){for(let j=1;j<5;j++)k.paño(e,i*W+W*j/5-.04,i*W+W*j/5+.04,y+4.7,2.8,'#c7cac8','solid',.1);for(let u=i*W+.5;u<(i+1)*W-.4;u+=.45)k.paño(e,u,u+.1,y+.8,2.2,'#cfc8ac','solid',.09)}}
   yield
  }
  const s=frente(f,a,c);ponerEnMuro(k,s,s.largo/2,y+8.8,1.75,logoPriceSmart(k.n),.1)
 },
 // ---------- Los 3 Elefantes, Animal's y Éxito en La Esperanza ----------
 *2209248784(k){
  const p=predios[2209248784],y=nivelDe(k,LE(45,3)),c=[-5710,5000],crema='#e3d49c',teja='#8a8e8a'
  const {L}=yield* nave(k,{p,h:5.2,muro:crema,techo:teja,zocalo:'#a89f86',remate:'#b9bdbd',y})
  yield* franjas(k,[[-5703,4943],[-5656,4953],[-5678,5041],[-5722,5031]],y+4.35,9,.7,'#a7aba6')
  // Cenefa de lámina por todo el borde y pasillo cubierto sobre columnas hacia el parqueadero.
  if(k.n)for(const e of L)k.paño(e,0,e.largo,y+4.1,1.5,'#b3b8ba','solid',.1)
  const e=frente(LE(0),LE(94.4),c),W=e.largo,U=u=>len(e.a,LE(0))<1?u:W-u,f=borde(desde(e,0,3.4),desde(e,W,3.4))
  caja(k,recta(e,W/2,1.75,W,3.5),y+3.05,.22,'#8f9596');k.paño(f,0,W,y+3.9,2,'#b3b8ba','solid',-2.2);yield
  if(k.n){
   for(let i=0;i<=15;i++){const q=desde(e,.4+(W-.8)*i/15,3.2);k.rod(q,q,y-.4,y+3.05,.08,'#c9cccb')}yield
   for(let i=0;i<13;i++)k.paño(e,2.5+i*7,7.6+i*7,y+.35,2.3,i%4===1?'#6a6f70':'#3d4a4e',i%4===1?'solid':'glass',.08)
  }
  const letrero=(u,ancho,color,logo,s,h=.35)=>{const a=U(u);k.paño(f,a-ancho/2,a+ancho/2,y+4,1.8,color,'solid',-2.12);ponerEnMuro(k,f,a,y+4+h,s,logo,-2.06)}
  letrero(23,13.5,'#1f7a4a',k.n?frase('animals','#f1f3ee',{w:.62,x:.66,g:.19,aire:.05}):[],1,.5)
  letrero(65.4,8.4,marcas.exito.color,logoExito(k.n),1,.2);letrero(71.5,3.4,'#d9432f',[],1)
  ponerEnMuro(k,f,U(48.5),y+4.1,1.7,logoElefantes(k.n),-2);yield
  // Costado de la Calle 23, con los elefantes sobre el muro crema y la vitrina de mascotas.
  const s=frente([-5678.7,5041.6],[-5720,5032],c),V=u=>len(s.a,[-5678.7,5041.6])<1?u:s.largo-u
  k.paño(s,V(11)-6,V(11)+6,y+.5,2.6,'#8fb7bd',k.n?'glass':'solid',.07);k.paño(s,V(11)-7,V(11)+7,y+3.15,.8,'#1f7a4a','solid',.09)
  ponerEnMuro(k,s,V(34),y+1.4,1.25,logoElefantes(k.n),.1)
 },
 // ---------- Easy de la Boyacá ----------
 *2209269268(k){
  const p=predios[2209269268],y=nivelDe(k,EB(36,-10)),c=[-5745,6330],R='#c8323a',crema='#d9cfa6',H=9
  const {L}=yield* nave(k,{p,h:H,muro:crema,techo:'#9aa09c',zocalo:'#b7ad88',remate:R,y})
  yield* franjas(k,[[-5776,6300],[-5789,6399],[-5730,6411],[-5706,6287]],y+H-.85,13,.35,'#b4b9b4')
  for(const e of L){
   if(e.largo<12)continue
   k.paño(e,0,e.largo,y+4.1,H-4.1,R,'solid',.12);if(k.n<2)continue
   for(let u=3;u<e.largo;u+=6)k.paño(e,u-.05,u+.05,y,4.1,'#b8ae88','solid',.03);yield
   for(let u=2;u<e.largo-1;u+=2.6)k.paño(e,u,u+1,y+4.6,1,'#7f2229','solid',.14);yield
  }
  // Bóveda de lámina sobre la entrada.
  const A=EB(.8,-20.6),B=EB(72,-20.6),w=22,m=k.n===2?10:k.n?6:3,V=(i,q)=>{const t=PI_*i/m;return [desde(borde(A,B),q,-(w/2-w/2*cos(t))),y+H-.6+3.6*sin(t)]},l=len(A,B)
  for(let i=0;i<m;i++){const [a,h]=V(i,0),[b,g]=V(i,l),[d,f]=V(i+1,l),[z,j]=V(i+1,0),q=[k.punto(a,h),k.punto(b,g),k.punto(d,f),k.punto(z,j)];k.b.face('solid',q,'#b9b29a');k.b.face('solid',q.reverse(),'#8f8a76');for(const [u,s] of [[0,1],[l,0]]){const r=[k.punto(V(i,u)[0],V(i,u)[1]),k.punto(V(i+1,u)[0],V(i+1,u)[1]),k.punto(V(m/2,u)[0],y+H-.7)];k.b.face('solid',r,'#a68b5e');k.b.face('solid',r.reverse(),'#a68b5e')}if(i%3===2)yield}
  // Vitrina, estibas bajo la cubierta y la cubierta roja sobre columnas.
  const n=frente(EB(1,-20.5),EB(71,-20.5),c);if(k.n){ventanal(k,n,3,n.largo-3,y+.2,3.6,{paso:4,salida:.16});yield}
  const Q=(a,b,u,v)=>[EB(a,u),EB(b,u),EB(b,v),EB(a,v)]
  caja(k,Q(0,73,-20.4,0),y+5.4,2.7,R,'#a9aeab');yield
  if(k.n)for(let i=0;i<5;i++)for(const v of [-1.2,-14]){const q=EB(1.4+i*17.4,v);caja(k,Q(1+i*17.4,1.8+i*17.4,v-.4,v+.4),k.altura(...q)-.3,y+5.4-k.altura(...q)+.3,'#c2b17d')}
  if(k.n===2)for(let i=0;i<7;i++){const v=-11+(i%2)*3.2,a=EB(38+i*4.4,v);caja(k,Q(36.6+i*4.4,39.6+i*4.4,v-1.2,v+1.2),k.altura(...a),1.4+(i*7%3)*.7,'#b08a5a','#c09a68')}
  yield
  const norte=frente(EB(0,0),EB(73,0),c),X=u=>len(norte.a,EB(0,0))<1?u:norte.largo-u
  const web=n=>n?[...mover(frase('easy','#f3d02c',{w:.62,x:.64,g:.2,aire:.04}),-2.2,0),...mover(frase('.com.co','#f3f3f1',{w:.52,x:.54,g:.16,aire:.05}),1.2,0)]:[]
  ponerEnMuro(k,norte,X(43),y+6.2,1.5,web(k.n),.08);ponerEnMuro(k,norte,X(67),y+5.6,1.15,logoEasy(k.n),.08);yield
  // Lema sobre placa clara: en la cubierta y en el costado de la Boyacá.
  const lema=k.n===2?[...mover(frase('Todo para','#f3f3f1',{w:.5,x:.5,g:.12,aire:.05}),-6.6,0),...mover(frase('construir remodelar y decorar.','#f3d02c',{w:.5,x:.5,g:.12,aire:.05}),3.2,0)]:[]
  const o=frente([-5779.8,6310.1],[-5783.3,6361.3],c),oc=frente(EB(73,0),EB(73,-20.4),c)
  if(k.n){k.paño(o,o.largo/2-11,o.largo/2+11,y+6.3,1.5,'#d8414a','solid',.17);ponerEnMuro(k,o,o.largo/2,y+6.65,.98,lema,.2);k.paño(oc,2,18.4,y+5.9,1.5,'#d8414a','solid',.06);ponerEnMuro(k,oc,10.2,y+6.35,.74,lema,.09)}
 },
 // ---------- Homecenter y Constructor de Castilla ----------
 *2205312521(k){
  const p=predios[2205312521],y=nivelDe(k,HC(35,2)),c=[-7930,7290],H=11.4,celeste=marcas.homecenter.color
  yield* nave(k,{p,h:H,muro:'#cfd2d0',techo:'#e8eae8',zocalo:'#8f9596',y});yield* franjas(k,[[-7962,7248],[-7880,7273],[-7898,7336],[-7980,7311]],y+H-.86,5,.35,'#b2b7b5')
  const e=frente(HC(0),HC(70),c),W=e.largo,U=(a,b)=>len(e.a,HC(0))<1?[a,b]:[W-b,W-a],tramo=(a,b,h0,h1,col,m='solid',s=.25)=>k.paño(e,...U(a,b),y+h0,h1-h0,col,m,s)
  // De sur a norte: patio Constructor amarillo, franja celeste, Homecenter blanco y remate celeste.
  tramo(0,30,-.4,H+.2,marcas.homecenter.segundo);tramo(30,38,-.4,H+.6,celeste,'solid',.5);tramo(38,66,6.7,H+.2,'#eceeeb');tramo(38,66,-.4,4.3,'#e4e6e3');tramo(66,W,-.4,H+.6,celeste,'solid',.5);yield
  tramo(38,66,6.2,6.7,celeste,'solid',.6);tramo(38,66,4.3,6.2,'#5f8087',k.n?'glass':'solid',.2)
  const m=(a,b)=>{const [u,v]=U(a,b);return (u+v)/2}
  ponerEnMuro(k,e,m(0,30),y+6.7,3.2,logoConstructor(k.n),.3);ponerEnMuro(k,e,m(38,66),y+6.95,2.75,logoHomecenter(k.n),.3);yield
  if(!k.n)return
  for(const [a,b,h] of [[2,8,6],[2,8,2.6],[16,27,5.6]])tramo(a,b,h,h+.7,'#33302a','solid',.28)
  for(let i=1;i<14;i++)tramo(38+i*2-.05,38+i*2+.05,4.3,6.2,'#dfe3e2','solid',.28)
  // Entradas: persianas del patio y puertas de la tienda con marquesina.
  tramo(9,14,0,4.2,'#6d6a5c','solid',.3);tramo(59,64.5,0,3.3,'#2e393d','glass',.3);tramo(44,57,1.3,4,'#8b7b6d','solid',.3)
  {const [u,v]=U(58,65.5);caja(k,recta(e,(u+v)/2,1.7,v-u,2.8),y+3.4,.35,celeste)}yield
  const q=desde(e,m(52,57),2.2);yield* filaCarritos(k,q,atan2(e.uz,e.ux),9,marcas.homecenter.manija)
  yield* corralCarritos(k,HC(70,13),-1.28,'homecenter');yield* corralCarritos(k,HC(72,31),-1.28,'homecenter')
 },
 // ---------- Éxito y Easy de la Calle 80 con carrera 114: caja baja de ladrillo ----------
 *2203485697(k){
  const p=predios[2203485697],E=[-9153.8,-656.2],y=nivelDe(k,[-9150,-652]),c=[-9200,-745],H=7.4,am=marcas.exito.color
  const {L}=yield* nave(k,{p,h:H,muro:ladrillo,material:'ladrilloFoto',techo:'#e6e7e3',zocalo:'#85503d',remate:'#8b8f8f',y})
  yield* franjas(k,[[-9112,-757],[-9256,-832],[-9290,-798],[-9156,-660]],y+H-.86,16,.16,'#c6cac7')
  // Esquina de la Calle 78B: panel amarillo a los dos lados y el nombre hacia la calle.
  const s=frente(E,[-9239.7,-700.4],c),o=frente(E,[-9108,-758],c),de=(e,u)=>len(e.a,E)<1?u:e.largo-u,tira=(e,a,b,h0,h1,col,z=.2)=>k.paño(e,min(de(e,a),de(e,b)),max(de(e,a),de(e,b)),y+h0,h1-h0,col,'solid',z)
  tira(s,-.2,13,.4,H-.3,am);tira(o,-.2,8,.4,H-.3,am);ponerEnMuro(k,s,de(s,6),y+2,2.5,logoExito(k.n),.3);yield
  if(k.n)for(const e of [s,o])for(let i=1;i<4;i++)tira(e,.1,e===s?13:8,.4+i*1.7,.46+i*1.7,'#c9a30d',.23)
  // Puertas blancas, cornisa y entrada amarilla del extremo norte.
  tira(o,22,31,.1,4.4,'#e3e5e2');tira(o,33,36.5,.1,4.4,'#e3e5e2');tira(o,96,111,.1,H+.8,am,.6);if(k.n)k.paño(o,min(de(o,99),de(o,108)),max(de(o,99),de(o,108)),y,3.4,'#2d363a','glass',.65);ponerEnMuro(k,o,de(o,103.5),y+4.4,1.9,logoExito(k.n),.7);yield
  for(const e of L)if(e.largo>40)k.paño(e,0,e.largo,y+H-.5,.5,'#a9adab','solid',.08)
  if(!k.n)return
  // Seto podado alrededor del prado de la esquina.
  const N=(a,b)=>[E[0]+.41*a+.912*b,E[1]-.912*a+.41*b],S=(a,b)=>[E[0]-.889*a-.4575*b,E[1]-.4575*a+.889*b],seto=[S(70,9),S(6,9),S(-3,9.5),N(-6,8),N(0,9),N(80,9)]
  for(let i=1;i<seto.length;i++){const a=seto[i-1],b=seto[i],m=ceil(len(a,b)/12);for(let j=0;j<m;j++){const r=borde(entre(a,b,j/m),entre(a,b,(j+1)/m)),h=k.altura(...entre(r.a,r.q,.5));caja(k,recta(r,r.largo/2,0,r.largo+.3,1.1),h-.8,1.9,'#5d5135','#5f6f3d');if(j%6===5)yield}}
  yield
 },
 // ---------- Éxito de Las Américas ----------
 *2211317249(k){
  const p=predios[2211317249],y=nivelDe(k,[-4680,8318]),c=[-4705,8245],gris='#9a9fa2',H=8.8,am=marcas.exito.color
  yield* nave(k,{p,h:H,muro:gris,techo:'#dfe0db',zocalo:'#d5d6d2',y})
  // Diez naves con lucernario entre una y otra.
  yield* franjas(k,[[-4779,8178],[-4750,8325],[-4642,8292],[-4662,8170]],y+H-.86,10,1.7,'#8b908c')
  const e=frente([-4717.2,8317.2],[-4646.1,8303.8],c),W=e.largo,U=u=>len(e.a,[-4717.2,8317.2])<1?u:W-u,T=(a,b,h0,h1,col,z=.12,m='solid')=>k.paño(e,min(U(a),U(b)),max(U(a),U(b)),y+h0,h1-h0,col,m,z)
  T(11,24.5,2.6,8,'#d8a92e');T(12.5,23,3.6,7.2,'#dfd44a',.2);T(25.3,33.6,2.8,7.6,marcas.easy.color);ponerEnMuro(k,e,U(29.4),y+3.5,1.75,logoEasy(k.n),.2);ponerEnMuro(k,e,U(20.6),y+5.6,.75,logoExito(k.n),.3);yield
  // Machón de ladrillo y el cuerpo amarillo de Dollarcity con sus tres vanos.
  caja(k,recta(e,U(37.5),1,7,3.4),y-1,11.4,ladrillo,'#8b8f8f','ladrilloFoto');caja(k,recta(e,U(56),.6,30,2.4),y-1,H+1.4,'#a7abad','#c3c6c4');yield
  const f=borde(desde(e,min(U(41),U(71)),1.8),desde(e,max(U(41),U(71)),1.8)),D=(a,b)=>U(0)<1?[a,b]:[30-b,30-a],V=(a,b,h0,h1,col,m='solid',z=.1)=>k.paño(f,...D(a,b),y+h0,h1-h0,col,m,z)
  V(1.5,29,.9,7.2,am);{const [a,b]=D(8.5,14);ponerEnMuro(k,f,(a+b)/2,y+5.5,1.35,logoDollarcity(k.n),.16)}
  if(k.n)for(const a of [6.5,13.5,20.5]){V(a,a+5.2,.2,4.8,'#4b5a60','glass',.16);V(a,a+5.2,2.7,2.85,'#b9bdbd','solid',.2)}
  yield
  if(k.n)for(const [a,b] of [[5,9.5],[14,21]])T(a,b,.2,2.3,'#dfe1de',.16)
  yield* franjasCostado(k,frente([-4783.5,8168.6],[-4750.9,8334.8],c),y,H)
 },
 *2999218004(k){
  // Cubo amarillo de la entrada, girado hacia la avenida, con el nombre sobre el vano.
  const p=predios[2999218004],y=nivelDe(k,[-4630,8300]),e=frente([-4627,8290.5],[-4637.5,8304.5],[-4641,8290]),W=e.largo,H=12.6,am=marcas.exito.color
  const {L}=yield* nave(k,{p,h:H,muro:am,techo:'#6c7173',zocalo:'#dcdcd6',remate:'#d9b20f',y})
  if(k.n===2)for(const a of L)for(let i=1;i<9;i++)k.paño(a,0,a.largo,y+i*1.4,.05,'#d0a90e','solid',.03)
  k.paño(e,W/2-4.4,W/2+4.4,y,7.2,'#2c3336',k.n?'glass':'solid',.1);ponerEnMuro(k,e,W/2,y+7.6,3.5,logoExito(k.n),.22);yield
  if(!k.n)return
  k.paño(e,W/2-4.4,W/2+4.4,y+3.3,.35,'#a4a8a8','solid',.16);for(let i=1;i<5;i++)k.paño(e,W/2-4.4+i*1.76-.04,W/2-4.4+i*1.76+.04,y+3.65,3.5,'#a4a8a8','solid',.16)
  const q=p.map(a=>entre(a,centro(p),.28));for(let i=0;i<4;i++)k.b.face('glass',[k.punto(q[(i+1)%4],y+H-.8),k.punto(q[i],y+H-.8),k.punto(centro(p),y+H+3.4)],'#5a6468')
  const r=desde(e,W/2+7,1.8);yield* filaCarritos(k,r,atan2(e.uz,e.ux),7,marcas.exito.manija)
 },
 *2999218003(k){
  // Easy: vidrio corrido bajo una cenefa de persianas metálicas, sobre plataforma con baranda.
  const p=predios[2999218003],y=nivelDe(k,[-4600,8282])+.6,c=[-4570,8225],H=8
  yield* nave(k,{p,h:H,muro:'#b9bdbf',techo:'#e2e3df',zocalo:'#8f9290',y});yield* franjas(k,[[-4645,8185],[-4628,8276],[-4545,8252],[-4552,8180]],y+H-.86,13,.4,'#bfc4c1')
  for(const [a,b] of [[[-4627,8286],[-4589.6,8277.9]],[[-4589.6,8277.9],[-4564.5,8268.8]]]){
   const e=frente(a,b,c),W=e.largo;ventanal(k,e,.3,W-.3,y+.1,5,{paso:3,cruces:2,vidrio:'#3c4b52',salida:.1});yield
   k.paño(e,0,W,y+5.3,2.8,'#80868a','solid',.5);if(k.n===2)for(let i=0;i<9;i++)k.paño(e,0,W,y+5.4+i*.3,.14,'#d5d9da','solid',.56)
   if(!k.n)continue
   caja(k,recta(e,W/2,2.2,W,4.2),pieDe(k,[desde(e,0,4),desde(e,W,4)]),y-pieDe(k,[desde(e,0,4),desde(e,W,4)])-.1,'#aaa79d','#c1b7a8')
   for(const h of [.45,.95])k.rod(desde(e,0,4.2),desde(e,W,4.2),y+h,y+h,.035,'#aeb4b6');for(let u=0;u<=W;u+=W/round(W/3))k.rod(desde(e,min(u,W),4.2),desde(e,min(u,W),4.2),y-.1,y+.97,.04,'#aeb4b6')
   yield
  }
 }
}
// Muro largo de lámina con pilastras.
function* franjasCostado(k,e,y,H){if(k.n)for(let u=4,i=0;u<e.largo;u+=16.5,i++){k.paño(e,u,u+.6,y-.5,H+.4,'#7e8386','solid',.2);if(i%5===4)yield}}
// Alkosto hacia la Calle 74A: tres pisos de parqueadero abierto bajo las oficinas, con pórticos rojos y escalera blanca.
function* frenteNorte(k){
 const e=frente([-3430.6,1306.8],[-3337.1,1350.5],[-3400,1400]),y=nivelDe(k,[-3385,1326]),W=e.largo,h=3.3
 k.paño(e,1,W-1,y-.6,13.4,'#26292b','solid',.45);yield
 for(let i=1;i<4;i++){caja(k,recta(e,W/2,1.35,W-2,1.8),y+i*h-.35,.35,'#d8d9d5','#6d7071');if(k.n)for(const g of [.35,.95])k.rod(desde(e,1,2.2),desde(e,W-1,2.2),y+i*h+g,y+i*h+g,.035,'#9ca1a3');yield}
 caja(k,recta(e,W/2,1.5,W-1,2.2),y+12.8,.8,'#c9cbc9','#aeb1b0')
 if(!k.n)return
 for(let i=0,m=round((W-3)/8.4);i<=m;i++){caja(k,recta(e,1.5+(W-3)*i/m,2.1,.55,.7),y-.8,13.6,'#b8382f');if(i%4===3)yield}
 for(const [u,j] of [[W*.3,2],[W*.72,2],[W*.16,1]])k.paño(e,u-3.9,u+3.9,y+j*h+.9,2.9,'#a03038','solid',2.52)
 // Escalera blanca de dos tramos, cerrada en lámina.
 const Q=(u,s,g)=>k.punto(desde(e,u,s),y+g),t=[[W*.5,12.6],[W*.5+8,6.6],[W*.5+13,6.6],[W*.5+17,0]]
 for(let i=1;i<4;i++){const [a,g]=t[i-1],[b,f]=t[i];k.b.face('solid',[Q(b,3.7,f),Q(a,3.7,g),Q(a,3.7,g+2.6),Q(b,3.7,f+2.6)],'#dcdedd');k.b.face('solid',[Q(b,3.7,f+2.6),Q(a,3.7,g+2.6),Q(a,2.5,g+2.6),Q(b,2.5,f+2.6)],'#eceded');k.b.face('solid',[Q(b,2.5,f),Q(a,2.5,g),Q(a,3.7,g),Q(b,3.7,f)],'#a9acac')}
 yield
}
// Lo que se agrega a los dos que ya tenían modelo desde fotos.
const agregados=[
 [A68(61,20),function*(k){yield* corralCarritos(k,A68(60.5,16),-1.25,'alkosto');yield* corralCarritos(k,A68(60.5,25),-1.25,'alkosto')}],
 [[-3084,692],function*(k){
  // Éxito de la 80: marco metálico con el panel amarillo y cubo de vidrio de la esquina.
  const e=frente([-3034.54,716.27],[-3114.74,684.01],[-3095,760]),U=x=>(x[0]-e.a[0])*e.ux+(x[1]-e.a[1])*e.uz,y=nivelDe(k,[-3084,694]),w=10.4,u=U([-3084,697])
  caja(k,recta(e,u,1.9,w,2.6),y-.6,11.2,'#9aa0a3','#b4b8b9');const f=borde(desde(e,u-w/2,3.2),desde(e,u+w/2,3.2))
  k.paño(f,.5,w-.5,y+2.2,6.6,marcas.exito.color,'solid',.06);ponerEnMuro(k,f,w/2,y+3.7,2.3,logoExito(k.n),.12);yield
  if(k.n)for(let i=0;i<=7;i++)k.paño(f,.5+(w-1.1)*i/7,.6+(w-1.1)*i/7,y+8.9,1.6,'#6f7679','solid',.08)
  const c=recta(e,U([-3057,708]),2.4,9,5.4);caja(k,c,y-.4,11.4,'#8ea1a6','#b9bdbb',k.n?'glass':'solid');yield
  if(k.n)for(const a of bordes(horario(c))){const m=round(a.largo/1.8);for(let i=0;i<=4;i++)k.paño(a,0,a.largo,y+i*2.7,.12,'#6d7477','solid',.05);for(let i=0;i<=m;i++){const t=a.largo*i/m;k.paño(a,max(0,t-.05),min(a.largo,t+.05),y-.4,11.4,'#6d7477','solid',.06)}}
  yield* corralCarritos(k,E80(57,-22),.38,'exito')
 }],
 [E68(58.5,17),function*(k){yield* corralCarritos(k,E68(58.5,14),-1.16,'exito')}]
]

// Carril de asfalto con bordillo y cebra delante de la entrada.
function* carril(k,s,celda){
 for(const [w,l,cebras] of carriles){
  for(let i=1;i<l.length;i++){
   const a=l[i-1],b=l[i];if(celdaDe(entre(a,b,.5))!==celda)continue
   if(k.n)s.strip(a,b,w+.7,.19,'#b9b6ad','paving',true);s.strip(a,b,w,.2,'#b3b3b7','road',true);yield
  }
  if(k.n)for(const [[x,z],g,m] of cebras)if(celdaDe([x,z])===celda)for(let j=0;j<8;j++){const t=(j-3.5)*.9,q=[x+cos(g)*t,z+sin(g)*t],v=[-sin(g)*m/2,cos(g)*m/2];s.strip([q[0]-v[0],q[1]-v[1]],[q[0]+v[0],q[1]+v[1]],.45,.222,'#e4e4dc','solid',true)}
 }
}
export function* dibujar(b,t,n,_d,altura,T,mats){
 if(!celdasAlmacenes.includes(t.id))return
 const k={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n)
 for(const [id,celda] of celdaDePredio)if(celda===t.id){yield* dibujos[id](k);yield}
 for(const [p,f] of agregados)if(celdaDe(p)===t.id){yield* f(k);yield}
 yield* carril(k,s,t.id)
 for(const l of lotes)yield* dibujarLote(k,s,l,t.id,mats)
}
