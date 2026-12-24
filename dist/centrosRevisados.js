// Revisión de los centros comerciales que ya tenían modelo: lo que estaba mal se rehace aquí y lo demás se deja en su
// módulo. Las plantas están en centrosRevisadosDatos.js y lo que se vio de cada uno.
import {borde,centro,desde,entre,herramientas,horario,recta} from './nacional.js'
import {tools} from './parquesSalitre.js'
import {explanada} from './predioPolicia.js'
import {cargarPagina} from './relieve.js'
import {giroOriente,portalOriente} from './parqueColina.js'
import {arco,caja,cara,celdaDe,cinta,dentro,dibujarLote,frase,franjas,inclinar,lados,mover,palabra,placa,sede} from './almacenesMarcas.js'
import {chile,colina,dorado,hacienda,idCentroSuba,idGraderia,idImperial,idImperialNorte,imperial,lotes,santafe,suba,titan,unicentro} from './centrosRevisadosDatos.js'
const {min,max,round,cos,sin,sqrt,PI}=Math
const vidrio='#4b636c',claro='#e2e3df',junta='#c3c6c4',azul='#8ea6ba',acero='#8f979a',negro='#26282b',ocre='#cfb98f',ladrillo='#c0805c',rojo='#c5303a'
export const parqueaderos=lotes
const mias={[idImperial]:'-31_-19',[idImperialNorte]:'-31_-20',[idCentroSuba]:'-25_-16'}
export const sustituye=(id,celda)=>mias[id]===celda
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}

// ---------- Piezas ----------
const nivel=(k,p)=>k.altura(...p)+.18
/** Volumen liso desde lo más hondo del borde, con cubierta plana. */
function cuerpo(k,p,y,h,muro,techo,material='solid'){
 const q=horario(p),pie=min(y,...q.map(c=>k.altura(...c)))-.4
 for(const e of lados(q))k.paño(e,0,e.largo,pie,y+h-pie,muro,material)
 k.piso(q,techo,()=>y+h)
}
/** Bóveda de cañón de a hasta b: media luz w, flecha f y franjas alternas de lámina y vidrio. */
function* boveda(k,[a,b,w,f],y,[c1,c2],paso=5){
 const e=borde(a,b),m=k.n===2?6:k.n?4:2,N=k.n===2?max(2,round(e.largo/paso)):1
 const P=(u,i)=>{const t=PI*i/m;return k.punto(desde(e,u,-w*cos(t)),y+f*sin(t))}
 for(let j=0;j<N;j++){
  const u=e.largo*j/N,v=e.largo*(j+1)/N
  for(let i=0;i<m;i++)k.b.face('solid',[P(u,i),P(v,i),P(v,i+1),P(u,i+1)],j%2?c2:c1)
  if(j%4===3)yield
 }
 for(const u of [0,e.largo])for(let i=0;i<m/2;i++){const q=[P(u,i),P(u,i+1),P(u,m-i-1),P(u,m-i)];if(i*2+1===m)q.splice(2,1);k.b.face('solid',u?q:q.reverse(),c1)}
}
/** Cubierta a dos aguas de a hasta b. */
function dosAguas(k,[a,b,w],y,f,color,tapa=color){
 const e=borde(a,b),L=e.largo,p=(u,v,h)=>k.punto(desde(e,u,v),y+h)
 k.b.face('solid',[p(0,-w,0),p(L,-w,0),p(L,0,f),p(0,0,f)],color)
 k.b.face('solid',[p(L,w,0),p(0,w,0),p(0,0,f),p(L,0,f)],color)
 if(k.n){k.b.face('solid',[p(0,w,0),p(0,-w,0),p(0,0,f)],tapa);k.b.face('solid',[p(L,-w,0),p(L,w,0),p(L,0,f)],tapa)}
}

// ---------- Logos: piezas convexas dibujadas a mano (formato de almacenesMarcas.js) ----------
/** BODYTECH: letras anchas inclinadas y su flecha, en blanco sobre negro. Mide 11,6 × 2. */
export function logoBodytech(n=2){
 const b='#f4f5f5',o=[placa(negro,-5.8,5.8,0,2)]
 if(!n)return o
 o.push(...mover(inclinar(palabra('BODYTECH',b,{w:.86,h:.98,g:.27,r:.2,aire:.09}),.2),.55,.5,1,1))
 o.push([b,[[-5.45,1.5],[-4.35,1.5],[-4.75,1.18],[-5.2,1.18]],1],[b,[[-4.35,1.5],[-4.85,.5],[-5.2,.5],[-4.75,1.18]],1])
 return o
}
/** PLAYLAND: letras blancas con sombra azul que suben y bajan; la A es un aro con el triángulo de reproducir. Mide 6 × 1,5. */
export function logoPlayland(n=2){
 const b='#f3f4f6',o=[]
 if(!n)return [placa('#5a4a8c',-3,3,.2,1.2)]
 for(const [i,c] of [...'PLYLAND'].entries()){const u=[-2.55,-1.85,-.3,.4,1.05,1.75,2.5][i],h=.2+(i%2)*.1;o.push(...mover(palabra(c,'#2d5fa8',{w:.44,h:.86,g:.27,r:.14}),u+.05,h-.05),...mover(palabra(c,b,{w:.44,h:.86,g:.21,r:.14}),u,h,1,1))}
 o.push(...mover(cinta(arco(0,0,.38,.38,0,342,n===2?14:8),.16,true).map(q=>['#d2456d',q]),-1.1,.68,1,1),['#f1b62a',[[-1.24,.42],[-.84,.68],[-1.24,.94]],2])
 return o
}
/** Lili Pink: blanco sobre magenta. Mide 7 × 1,7. */
export function logoLiliPink(n=2){
 const o=[placa('#c2187a',-3.5,3.5,0,1.7)]
 if(n)o.push(...mover(frase('Lili Pink','#fbeef5',{w:.6,x:.6,g:.17,aire:.08}),0,.42,1,1))
 return o
}

// ---------- Plaza Imperial ----------
const panelImperial=(k,f)=>{
 f.paño(0,f.W,-3,1,azul,.1)
 if(k.n<2)return
 for(const v of [2.9,4.9,7,8.7])f.paño(0,f.W,v,v+.05,junta,.03)
 for(let u=4;u<f.W;u+=8)f.paño(u,u+.05,1,9.6,junta,.03)
}
function* galeriaImperial(k){
 const {galeria,almacen,bovedas,blancos,paneles}=imperial,c=[-7920,-4990],y=nivel(k,[-7833,-4990]),H=9.6
 cuerpo(k,galeria,y,H,claro,'#76865c');yield
 // La nave del sur: bloque ocre entre marcos de concreto claro, zócalo azul y alero oscuro.
 const h=7.4;cuerpo(k,almacen,y,h,ocre,'#cfcabd','concretoFoto');yield
 yield* franjas(k,[[-7990,-4932],[-7990,-4838],[-7871,-4836],[-7871,-4930]],y+h+.03,k.n===2?9:4,.3,'#aeaaa0')
 for(const [a,b] of [[[-7866.7,-4892.4],[-7868.2,-4834.1]],[[-7868.2,-4834.1],[-7999.5,-4836.3]]]){
  const f=cara(k,a,b,c,y);f.paño(0,f.W,-3,1.3,azul,.12);f.caja(f.W/2,.45,f.W,.9,h-.35,h+.25,'#4a4c4c')
  if(k.n)for(let u=0,i=0;u<=f.W;u+=k.n===2?6.6:13.2,i++){f.paño(max(0,u-.28),min(f.W,u+.28),1.3,h-.3,'#d9d6cc',.1);if(k.n===2&&i%2)f.paño(u+1.2,u+3.6,.25,.75,'#5a6b7b',.15)}
  if(k.n===2)f.paño(0,f.W,5.3,5.75,'#d9d6cc',.09)
  yield
 }
 // Costado de la Carrera 107.
 for(const [a,b] of [[[-7995.9,-5039],[-7997,-4935]],[[-8003.4,-5084.3],[-8004.3,-5039.1]]]){const f=cara(k,a,b,c,y);f.paño(0,f.W,-3,1.2,azul,.1);if(k.n===2)for(let u=5;u<f.W-5;u+=9)f.paño(u,u+4.5,6.4,7.8,vidrio,.08)}
 yield
 // Avenida: u corre de norte a sur. Panel blanco con dilataciones sobre zócalo azul.
 const f=cara(k,[-7836.2,-5082.1],[-7836.2,-4905.4],c,y)
 panelImperial(k,f)
 f.paño(0,13,4.6,7.2,'#59696f',.08);if(k.n===2)for(let u=1.6;u<13;u+=1.9)f.paño(u,u+.06,4.6,7.2,'#aeb5b6',.11)
 f.logo(5,2.75,1,logoLiliPink,.12);if(k.n)f.paño(1.5,8.5,.95,2.7,'#7a3454',.1)
 yield
 // Óvalo de Bodytech: el extremo redondo queda al norte y la cola baja hacia el sur.
 const u0=14.5,L=32,z=1.5,curva=s=>sqrt(max(0,1-((.3-s)/.3)**2)),arriba=s=>s<.3?9.4+5.4*curva(s):14.8-4.6*((s-.3)/.7)**1.5,abajo=s=>s<.3?9.4-5.4*curva(s):4
 const N=k.n===2?14:k.n?8:5,S=i=>(i/N)**1.35,Q=(s,h,v)=>k.punto(f.en(u0+L*s,v),y+h)
 // Las caras se ordenan para que miren a la avenida, sin importar hacia dónde corre el borde.
 const pinta=(m,col,l,frente)=>{const n=[1,2].map(i=>l[i].map((v,j)=>v-l[0][j])),w=[n[0][1]*n[1][2]-n[0][2]*n[1][1],n[0][2]*n[1][0]-n[0][0]*n[1][2],n[0][0]*n[1][1]-n[0][1]*n[1][0]];k.b.face(m,w.reduce((t,v,i)=>t+v*frente[i],0)<0?[...l].reverse():l,col)}
 const afuera=[f.e.uz,0,-f.e.ux]
 for(let i=0;i<N;i++){
  const a=S(i),b=S(i+1),g=i?[Q(a,abajo(a),z),Q(a,arriba(a),z),Q(b,arriba(b),z),Q(b,abajo(b),z)]:[Q(0,9.4,z),Q(b,arriba(b),z),Q(b,abajo(b),z)]
  pinta(k.n?'glass':'solid','#5d7a80',g,afuera)
  // Marco de aluminio: canto hacia el muro y ceja hacia la calle.
  for(const [h,d] of [[arriba,1],[abajo,-1]]){
   pinta('solid','#a9b0b2',[Q(a,h(a),0),Q(a,h(a),z+.35),Q(b,h(b),z+.35),Q(b,h(b),0)],[0,d,0])
   if(k.n)pinta('solid',acero,[Q(a,h(a)-d*.5,z+.35),Q(a,h(a),z+.35),Q(b,h(b),z+.35),Q(b,h(b)-d*.5,z+.35)],afuera)
  }
  if(k.n===2&&i)k.b.rod('solid','#cfd6d6',Q(a,abajo(a),z+.06),Q(a,arriba(a),z+.06),.05,.05,3)
 }
 if(k.n===2)for(const h of [5.7,7.4,9.2,11])k.b.rod('solid','#cfd6d6',Q(.31-.3*sqrt(1-((h-9.4)/5.4)**2),h,z+.06),Q(h>10.2?.8:1,h,z+.06),.045,.045,3)
 yield
 f.caja(u0+L,.8,.4,1.6,4,10.2,acero);f.logo(u0+16,5.5,1.18,logoBodytech,z+.3);f.paño(u0+3,u0+L,1.6,3.2,'#3c464a',.1);yield
 // Entrada de vidrio de Playland, más baja, y el resto del panel.
 const v0=u0+L;f.vidrio(v0,v0+15,.1,8,.14,'#4c6a6c');if(k.n===2){for(let u=v0;u<=v0+15;u+=2.5)f.paño(u,u+.08,.1,8,'#aeb9b8',.18);for(const h of [3,5.4])f.paño(v0,v0+15,h,h+.08,'#aeb9b8',.18)}
 f.logo(v0+7.5,3.4,.95,logoPlayland,.3);if(k.n)f.caja(v0+7.5,.7,15.6,1.4,8,8.35,'#4a5254')
 // Entrada del sur, en el retranqueo frente a la plazoleta.
 const g=cara(k,[-7859.8,-4905.7],[-7836.2,-4905.4],c,y);g.vidrio(1,18,-.1,5.6,.1,'#435a60');g.caja(9.5,1.4,19,2.8,5.6,6.1,'#3c4042');if(k.n===2)for(let u=1;u<=18;u+=2.4)g.paño(u,u+.08,-.1,5.6,'#aeb5b6',.14)
 yield
 // Cubierta: patios verdes con bóvedas de lámina blanca y vidrio, y losas blancas con paneles solares.
 for(const q of blancos)k.piso(horario(q),'#eceeec',()=>y+H+.35)
 for(const [i,q] of bovedas.entries())if(k.n||i<2)yield* boveda(k,q,y+H,['#dfe3e2','#8ba0a6'],i?5.5:7)
 if(k.n===2)for(const [a,b] of paneles)for(let i=0;i<4;i++){const e=borde(entre(a,b,i/4+.02),entre(a,b,(i+1)/4-.02));k.piso(horario(recta(e,e.largo/2,0,e.largo,5.6)),'#27313f',()=>y+H+.8)}
}
function* norteImperial(k){
 const p=imperial.norte,c=[-7910,-5140],y=nivel(k,[-7828,-5145]),H=9.6
 cuerpo(k,p,y,H,claro,'#76865c');k.piso(horario([[-7988,-5104.5],[-7895,-5102.6],[-7893.7,-5173.9],[-7936.6,-5174.8],[-7988,-5176.3]]),'#bdb8ac',()=>y+H+.05);yield
 for(const [i,j] of [[1,2],[0,1],[2,3],[11,0]]){
  const f=cara(k,p[i],p[j],c,y);panelImperial(k,f)
  if(k.n&&i===1){f.paño(8,f.W-8,6.2,7.8,'#59696f',.08);f.paño(20,f.W-20,1,3.4,'#59696f',.12)}
  yield
 }
 // Patio de vidrio hundido entre los jardines de la cubierta.
 k.piso(horario(imperial.patio),'#3d5058',()=>y+H+.12)
}

// ---------- Centro Suba ----------
function* centroSuba(k,q){
 const c=[-6310,-4222],y=nivel(k,[-6360,-4275]),H=7.4,verde='#7f9a86',otro='#8aa58f'
 cuerpo(k,q,y,H,ladrillo,'#5d6460','ladrilloFoto');yield
 for(const e of lados(horario(q))){
  k.paño(e,0,e.largo,y+H-.35,.4,'#7a4a36','solid',.12)
  // Ventanas cuadradas bajo el alero, de a dos.
  if(k.n&&e.largo>14)for(let u=4;u<e.largo-3;u+=k.n===2?5:10)for(const d of k.n===2?[0,1.7]:[0])k.paño(e,u+d,u+d+1.15,y+5.35,1.05,'#3c4a50','solid',.1)
 }
 yield
 // Portones rojos: el 7 de la Calle 145 y el de la plazoleta, con su pantalla.
 const f=cara(k,[-6406.1,-4263.4],[-6298.1,-4284.5],c,y),g=cara(k,[-6295,-4269.7],[-6253,-4239.5],c,y)
 f.caja(46,.45,8.4,.9,-.8,4.7,rojo);f.vidrio(43.2,48.8,-.1,3.3,.95,'#2f3a3f');if(k.n===2)for(const u of [45,46.9])f.paño(u,u+.1,-.1,3.3,'#2a2c2e',1)
 if(k.n)f.logo(46,5.05,1,()=>[placa('#eceae4',-.8,.8,0,.9),[negro,[[-.24,.66],[.26,.66],[.26,.8],[-.24,.8]],1],[negro,[[-.17,.1],[.02,.1],[.26,.66],[.08,.66]],1]],.14)
 f.paño(58,71,2.6,6.2,'#cf6a6d',.14)
 g.caja(22,.6,10.5,1.2,-.8,6.6,rojo);g.vidrio(18.6,25.4,-.1,3,1.25,'#2f3a3f');g.paño(18.6,25.4,3.5,5.9,'#1f3b3d',1.28)
 if(k.n===2)for(const u of [20.9,23])g.paño(u,u+.1,-.1,3,'#2a2c2e',1.3)
 yield
 // Bloque alto del occidente y la malla de cubiertas verdes.
 const b=suba.bloque;cuerpo(k,b,y,H+4.4,ladrillo,'#8fae7e','ladrilloFoto');if(k.n)k.piso(horario([entre(b[0],b[1],.45),b[1],b[2],entre(b[3],b[2],.45)]),'#a9c596',()=>y+H+4.45)
 for(const [i,a] of suba.aguas.entries())if(k.n||i%3===0){dosAguas(k,a,y+H,2.1,i%4?verde:otro,'#5f7265');if(i%6===5)yield}
 const {borde:r,centro:m}=suba.pentagono;for(let i=0;i<r.length;i++){const j=(i+1)%r.length;k.b.face('solid',[k.punto(r[j],y+H),k.punto(r[i],y+H),k.punto(m[i],y+H+3.4),k.punto(m[j],y+H+3.4)],i%2?verde:otro)}
 k.piso(horario(m),'#dfe2de',()=>y+H+3.4)
 // Linterna de vidrio sobre la plaza central.
 const [o,R]=suba.linterna,N=k.n?8:6,V=i=>[o[0]+R*cos(i*2*PI/N),o[1]+R*sin(i*2*PI/N)]
 for(let i=0;i<N;i++){k.b.face(k.n?'glass':'solid',[k.punto(V(i+1),y+H),k.punto(V(i),y+H),k.punto(o,y+H+5)],i%2?'#7b6f63':'#8c7d6e');if(k.n===2)k.rod(V(i),o,y+H+.1,y+H+5.05,.09,'#cdd3d1')}
}
/** Plazoleta de la Carrera 91: tres gradas largas y baranda oscura contra el jardín. */
function* plazoletaSuba(k,s){
 yield* explanada(s,suba.plazoleta,.2,'#b9afa0','paving')
 if(k.n<2)return
 const e=borde([-6240.5,-4286.5],[-6246,-4267.5]);for(let i=0;i<3;i++)caja(k,recta(e,e.largo/2,.2+i*.42,e.largo,.42),k.altura(...desde(e,e.largo/2,0))-.2,.34+.16*(2-i),'#9c9283')
 const g=borde([-6290.5,-4275.5],[-6268,-4259.5]);for(const h of [.35,1.15])k.rod(g.a,g.q,k.altura(...g.a)+h,k.altura(...g.q)+h,.03,'#2f3234')
 for(let u=0;u<=g.largo;u+=1.4){const q=desde(g,u);k.rod(q,q,k.altura(...q),k.altura(...q)+1.2,.025,'#2f3234')}
 // Carpa de feria y tres postes de luz.
 const c=[-6258.5,-4290],y=k.altura(...c)+.2,P=[[-1.5,-1.5],[1.5,-1.5],[1.5,1.5],[-1.5,1.5]].map(([x,z])=>[c[0]+x,c[1]+z])
 for(const [i,q] of P.entries()){const w=P[(i+1)%4];k.rod(q,q,y,y+2.3,.04,'#d9dcdc');k.b.face('solid',[k.punto(w,y+2.2),k.punto(q,y+2.2),k.punto(c,y+3.3)],'#c5303a');if(i!==1){const l=[k.punto(w,y+.1),k.punto(q,y+.1),k.punto(q,y+2.2),k.punto(w,y+2.2)];k.b.face('solid',l,'#8a6fb0');k.b.face('solid',[...l].reverse(),'#7b629e')}}
 for(const q of [[-6271,-4277],[-6250,-4283],[-6262,-4296]]){const h=k.altura(...q);k.rod(q,q,h,h+6.5,.07,'#5b6063');k.b.box('solid','#d9dcdb',q[0],6.5,q[1],.9,.14,.35,.4)}
}

// ---------- Unicentro ----------
/** Claraboya en zigzag, losas blancas y equipos sobre la cubierta que dibuja unicentro.js. */
function* techoUnicentro(k){
 const y=k.altura(-186,-3020)+.15+11.7,vid='#8fb0ad'
 for(const q of unicentro.blancos){k.piso(horario(q),'#d9dbda',()=>y+.7);if(k.n===2)for(const e of lados(horario(q)))k.paño(e,0,e.largo,y,.7,'#c3c6c4')}
 for(const a of k.n?unicentro.aguas:unicentro.aguas.slice(1,4)){
  dosAguas(k,a,y,3.4,vid,'#7e9d9a')
  if(k.n===2){const e=borde(a[0],a[1]);for(let u=0;u<=e.largo;u+=4.4)for(const s of [-1,1])k.rod(desde(e,u,s*a[2]),desde(e,u),y+.08,y+3.48,.05,'#dfe5e3')}
  yield
 }
 for(const [o,r] of k.n?unicentro.piramides:[]){const p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[o[0]+a*r,o[1]+b*r]);for(let i=0;i<4;i++)k.b.face('solid',[k.punto(p[(i+1)%4],y),k.punto(p[i],y),k.punto(o,y+5.4)],i%2?vid:'#7e9d9a')}
 // Equipos de aire en hileras cortas, lejos del borde.
 if(k.n===2)for(const [x,z,g] of [[-214,-3085,2],[-236,-3078,3],[-198,-3050,2],[-150,-3060,3],[-132,-3076,2],[-172,-3010,3],[-150,-3015,2],[-128,-3010,3],[-118,-2975,2],[-165,-2950,3],[-178,-2915,3],[-150,-2905,2],[-205,-3110,3],[-186,-3090,2]])for(let i=0;i<g;i++)k.b.box('solid',i%2?'#a9adac':'#8f9493',x+i*2.6,y+.65-k.altura(x+i*2.6,z+i*1.3),z+i*1.3,1.9,1.3,1.5,-.42)
 yield
}
/** Entrada oriental: gradería ancha con banderas, materas blancas y cebra hacia el parqueadero. */
function* graderiaUnicentro(k){
 for(const [j,[a,b]] of unicentro.gradas.entries()){
  const e=borde(a,b),y=max(k.altura(...a),k.altura(...b)),L=e.largo
  // v positivo mira al parqueadero: la grada más baja queda de ese lado.
  const N=k.n===2?5:k.n?2:1,d=4.2/N;for(let i=0;i<N;i++)caja(k,recta(e,L/2,-(i+.5)*d,L,d),y-.5,.5+(i+1)*1.7/N,'#8d6f60','#a58877')
  caja(k,recta(e,L/2,-4.5,L,.5),y-.5,2.9,'#e9e8e3');if(k.n)caja(k,recta(e,L/2,-5.2,L-.6,.9),y-.5,3.2,'#4f6b3a','#5f7d45')
  yield
  if(k.n===2)for(let u=1.6,i=0;u<L;u+=3.3,i++){const q=desde(e,u,-4.5),c=['#c5303a','#eef0f1','#e07b32'][(i+j)%3],w=desde(e,u+1,-4.3);k.rod(q,q,y+2.3,y+6,.04,'#c9cccb');for(const f of [[q,w],[w,q]])k.b.face('solid',[k.punto(f[0],y+4.4),k.punto(f[1],y+4.2),k.punto(f[1],y+5.7),k.punto(f[0],y+5.9)],c)}
  // Materas blancas escalonadas a los lados del paso.
  if(k.n)for(let i=0;i<3;i++){const m=recta(e,j?-1:L+1,-.6-i*1.5,1.3,1.3);caja(k,m,y-.4,1+i*.35,'#eeede8');if(k.n===2)caja(k,recta(e,j?-1:L+1,-.6-i*1.5,.9,.9),y+.5+i*.35,.5,'#5c7a42')}
  if(k.n)k.piso(horario(recta(e,L/2,1.3,L+3,2.6)),'#a8553f',q=>k.altura(...q)+.23,k.n===2?'pavers':'solid')
  yield
 }
}
export function murosInstitucionales(id,rect){
 const pon=(x,z,w,d,g=0)=>{if(celdaDe([x,z])===id)rect(x,z,w,d,g)}
 for(const p of titan.palmas)pon(...p,1.8,1.8)
 for(const p of colina.palmas)pon(...p,.4,.4)
 pon(-6258.5,-4290,3.1,3.1)
 // Marcos de piedra de Titán, y columnas y aleta de Santafé.
 {const e=borde([-4162.1,46],[-4173.2,77.3]),g=Math.atan2(e.uz,e.ux),W=e.largo;for(const [u,d] of [[1.6,3.4],[17.4,3.4],[19,2.6],[29.9,2.6]])pon(...desde(e,W-u,d/2),1.2,d,g)}
 {const e=borde([-3630.9,-8583.3],[-3673.7,-8570]),g=Math.atan2(e.uz,e.ux);for(const u of [12,18,24])pon(...desde(e,u,3),.5,.5,g);pon(...desde(e,9.05,1.2),.9,2.8,g)}
 for(const [x,z,g] of santafe.bancas)pon(x,z,2.6,.7,g)
 for(const p of portalOriente)pon(...p,.7,8.6,giroOriente)
 if(id==='0_-11')for(const [a,b] of unicentro.gradas){const e=borde(a,b);rect(...desde(e,e.largo/2,-2.8),e.largo,5.6,Math.atan2(e.uz,e.ux))}
}
/** Marquesina de vidrio entre la Quince y la puerta principal. */
function* marquesinaUnicentro(k){
 const [a,b,w]=unicentro.galeria,y=max(k.altura(...a),k.altura(...b))+4.3,e=borde(a,b)
 dosAguas(k,[a,b,w],y,.9,'#8fb3b0');k.piso(horario(recta(e,e.largo/2,0,e.largo,2*w)),'#b9cfcc',()=>y-.05,'solid',true)
 if(k.n)for(let u=1.5;u<e.largo;u+=k.n===2?7.4:14.8)for(const s of [-1,1]){const q=desde(e,u,s*(w-.2));k.rod(q,q,k.altura(...q),y+.05,.11,'#c9cfce')}
 yield
}

// ---------- Parque La Colina ----------
/** Cubierta: linterna blanca en arco, dos tambores, el pico de vidrio de la entrada y los cuartos de equipos. */
function* techoColina(k){
 const y=k.altura(-4230.4,-4807)+21.6,{linterna:{fuera:f,dentro:d},tambores,blancos,vidrio:{borde:r,pico}}=colina,claro='#e9ebe9'
 const V=(p,h)=>k.punto(p,y+h),muro=(a,b,h,c)=>k.b.face('solid',[V(b,0),V(a,0),V(a,h),V(b,h)],c)
 for(let i=1;i<f.length;i++){k.b.face('solid',[V(f[i-1],3),V(f[i],3),V(d[i],3),V(d[i-1],3)],claro);muro(f[i],f[i-1],3,'#c9cdcc');muro(d[i-1],d[i],3,'#c9cdcc')}
 muro(f[0],d[0],3,'#c9cdcc');muro(d[5],f[5],3,'#c9cdcc');yield
 const N=k.n===2?20:10;if(k.n)for(const o of tambores){const q=Array.from({length:N},(_,i)=>[o[0]+12.6*cos(i*2*PI/N),o[1]+12.6*sin(i*2*PI/N)]);k.prisma(q,y,3.6,'#c4c8c6',claro);if(k.n===2)k.piso(horario(q.map(p=>entre(o,p,.55))),'#d6d2cc',()=>y+3.65)}
 yield
 for(const [i,q] of blancos.entries())if(k.n)k.prisma(q,y,i<2?1.4:3.4,'#cfd2d0',claro)
 const h=horario(r);for(let i=0;i<h.length;i++)k.b.face(k.n?'glass':'solid',[V(h[(i+1)%h.length],.2),V(h[i],.2),V(pico,3.6)],i%2?'#5f868c':'#6f959a')
 if(k.n===2)for(const [x,z,g] of [[-4205,-4745,3],[-4196,-4760,2],[-4185,-4790,2],[-4212,-4852,3],[-4222,-4868,2],[-4170,-4715,2]])for(let i=0;i<g;i++)k.b.box('solid',i%2?'#8e9594':'#7a8180',x+i*4.4,y+.7-k.altura(x+i*4.4,z),z,3.2,1.4,2,.15)
 yield
}
/** Plaza de concreto, senderos de ladrillo, juegos y materas del parque de la entrada. */
function* parqueColina(k,s,id){
 const mio=p=>celdaDe(p)===id
 if(mio(centro(colina.plaza))){
  yield* piso(k,s,colina.plaza,.2,'#c8c1b3','paving')
  if(k.n===2){
   // Ondas más oscuras del piso y bancas de concreto en curva.
   const a=[-4100,-4792],b=[-4080,-4746];for(let j=0;j<4;j++)for(let i=0;i<10;i++){const p=t=>{const u=t/10,w=3.2*sin(u*2*PI+j);return [a[0]+(b[0]-a[0])*u+(j-1.5)*8+w,a[1]+(b[1]-a[1])*u+(j-1.5)*2.6]},m=p(i),q=p(i+1);if([m,q].every(v=>dentro(colina.plaza,...v)))s.strip(m,q,.55,.225,'#a69c8b','paving',true)}
   for(const [x,z] of [[-4101,-4770],[-4092,-4784],[-4086,-4757],[-4094,-4750]])for(let i=0;i<4;i++){const t=-.5+i*.33,g=t+PI/2;k.b.box('solid','#bcb4a4',x+5*cos(t),.42,z+5*sin(t),1.75,.46,.55,g)}
  }
 }
 for(const [w,l] of colina.senderos)for(let i=1;i<l.length;i++)if(mio(entre(l[i-1],l[i],.5))){s.strip(l[i-1],l[i],w,.19+(i%2)*.004,'#b0634b',k.n===2?'pavers':'solid',k.n===2);yield}
 for(const [o,r,c] of colina.juegos)if(mio(o)){
  const N=k.n===2?18:10,q=Array.from({length:N},(_,i)=>[o[0]+r*cos(i*2*PI/N),o[1]+r*sin(i*2*PI/N)]);yield* piso(k,s,horario(q),.21,c,'solid')
  if(k.n===2){
   // Torre con techo, puente de barandas, rodadero y pasamanos.
   const y=k.altura(...o)+.2,R=(a,b,h,g,t,col)=>k.rod([o[0]+a[0],o[1]+a[1]],[o[0]+b[0],o[1]+b[1]],y+h,y+g,t,col)
   for(const [x,z] of [[-1,-1],[1,-1],[1,1],[-1,1]])R([x,z],[x,z],0,3.2,.07,'#c5303a')
   caja(k,[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z])=>[o[0]+x,o[1]+z]),y+1.5,.12,'#d9a92b');for(let i=0;i<4;i++){const t=i*PI/2+PI/4,V=a=>k.punto([o[0]+1.7*cos(a),o[1]+1.7*sin(a)],y+3.2);k.b.face('solid',[V(t+PI/2),V(t),k.punto(o,y+4.3)],'#2f6db0')}
   for(const d of [-.35,.35])R([1,d],[4.2,d],1.6,.25,.06,'#d9a92b');R([1,0],[4.2,0],1.52,.2,.3,'#e2b534')
   for(const d of [-.6,.6]){R([-1,d],[-5,d],2.1,2.1,.05,'#2f6db0');R([-5,d],[-5,d],0,2.1,.06,'#2f6db0')}for(let i=0;i<8;i++)R([-1.4-i*.48,-.6],[-1.4-i*.48,.6],2.1,2.1,.03,'#d8dcdc')
  }
  yield
 }
 if(k.n)for(const [i,p] of colina.palmas.entries())if(mio(p)){palma(k,p,5.6+i*.7,i);yield}
}
/** Palma: estípite y hojas arqueadas de dos tramos. */
function palma(k,p,h,i=0){
 const y=k.altura(...p),N=k.n===2?9:5;k.rod(p,p,y,y+h,.17,'#8f8069')
 for(let j=0;j<N;j++){
  const t=j*2*PI/N+i,A=k.punto(p,y+h),l=(r,w,g)=>[-1,1].map(s=>k.punto([p[0]+r*cos(t)-s*w*sin(t),p[1]+r*sin(t)+s*w*cos(t)],y+h+g)),[a,b]=l(1.5,.42,.65),[c,d]=l(2.9,.12,-.5)
  for(const g of [[A,a,b],[a,c,d,b]]){k.b.face('solid',g,'#6f7f45');k.b.face('solid',[...g].reverse(),'#5d6d3a')}
 }
}

// ---------- Avenida Chile ----------
/** Cine Colombia: dos ces enlazadas y el nombre, en blanco sobre negro. Mide 4 × 3. */
export function logoCineColombia(n=2){
 const b='#f1f1ee',o=[placa(negro,-2,2,0,3)],m=n===2?12:6
 if(!n)return o
 for(const x of [-.4,.42])o.push(...cinta(arco(x,1.98,.52,.52,50,310,m),.2).map(q=>[b,q,1]))
 if(n===2)o.push(...mover(palabra('CINE COLOMBIA',b,{w:.2,h:.34,g:.07,r:.08,aire:.055}),0,.62,1,1))
 return o
}
/** Frente de la 72: vitrinas, piedra clara, vidrio entre láminas perforadas y la terraza de baranda roja. */
function* frenteChile(k){
 const [a,b]=chile.frente,y=nivel(k,[515,2266]),f=cara(k,a,b,[512,2230],y),W=f.W,piedra='#d9d6cd',lamina='#c3c8c8'
 // Todo queda por delante del muro que había: 1,1 m, sin tocar el andén.
 const z=1.1,volumen=(u,v,h0,h1,c,d=z)=>f.caja((u+v)/2,d/2-.2,v-u,d+.4,h0,h1,c)
 if(k.n){volumen(0,W,-.6,.7,'#8f8a80');volumen(0,W,.7,5.4,'#39474d');volumen(0,W,5.4,7.2,piedra)}else volumen(0,W,-.6,7.2,'#7d8486');yield
 if(k.n===2){for(let u=.6;u<W-1;u+=3.1){f.paño(u,u+.14,.7,5.4,'#c9cbc8',z+.05);if(round(u)%4<2)f.paño(u+.5,u+2.7,1,4.6,round(u)%3?'#6b8790':'#b8a78c',z+.02)}f.paño(0,W,4.7,4.85,'#c9cbc8',z+.05)}
 yield
 // Pantalla de publicidad de la esquina oriental, apagada, y lámina perforada encima.
 volumen(0,20,7.2,16.4,lamina);f.paño(1,19,7.7,13.9,'#23292d',z+.12);if(k.n===2){for(const h of [7.6,13.9])f.paño(.9,19.1,h,h+.12,acero,z+.16);for(let u=1.5;u<20;u+=1.5)f.paño(u,u+.05,14.1,16.3,'#a4abab',z+.04)}
 volumen(20,26,7.2,14.6,'#e9e7e1');f.logo(23,7.9,1.25,logoCineColombia,z+.05);yield
 // Paño de vidrio con sus dos franjas de lámina.
 volumen(26,47,7.2,18.6,'#75868c');f.paño(26.3,46.7,9.9,16.4,'#8ea3a9',z+.06,k.n?'glass':'solid')
 for(const [h0,h1] of [[7.4,9.9],[16.4,18.6]]){f.paño(26,47,h0,h1,lamina,z+.1);if(k.n===2)for(let u=26.6;u<47;u+=1.2)f.paño(u,u+.28,h0+.25,h1-.25,'#dfe2e1',z+.13)}
 if(k.n===2){for(let u=26.3;u<47;u+=1.7)f.paño(u,u+.07,9.9,16.4,'#c9cfd0',z+.1);for(const h of [11.5,13.1,14.8])f.paño(26.3,46.7,h,h+.06,'#c9cfd0',z+.1)}
 volumen(47,W,7.2,14.4,'#b9bfbf');if(k.n)for(let u=48;u<W-3;u+=5.2)f.paño(u,u+4.4,7.9,13.4,lamina,z+.06);yield
 // Terraza: alero y baranda rojos.
 if(k.n)for(const [u,v,h] of [[.2,26,16.4],[47,W-.2,14.4]]){f.caja((u+v)/2,-1.6,v-u,3.4,h+2.6,h+3,'#b3262f');if(k.n===2){for(let q=u+.5;q<v;q+=4)f.caja(q,-.3,.14,.14,h,h+2.6,'#d9dad6');f.paño(u,v,h+.9,h+1,'#b3262f',.6)}}
 // Bóveda plateada entre las torres y torre oriental de vidrio azul.
 yield* boveda(k,chile.boveda,k.altura(515,2235)+14.3,['#b9bfc2','#a6adb1'],6)
 const t=horario(chile.torre),yt=k.altura(...centro(t))+13,H=29;k.prisma(t,yt,H,k.n?'#4d7fb0':'#55799c','#dfe1de',k.n?'glass':'solid')
 if(k.n)for(const e of lados(t))for(let h=k.n===2?3.3:9.9;h<=H;h+=k.n===2?3.3:9.9)k.paño(e,0,e.largo,yt+h-.35,.35,'#8fb0c9','solid',.05)
 if(k.n===2)for(const e of lados(t))for(let u=0;u<=e.largo;u+=2.6)k.paño(e,max(0,u-.05),min(e.largo,u+.05),yt,H,'#9dbbd0','solid',.07)
}

// ---------- Titán ----------
const letraTitan=c=>()=>palabra(c,'#f1f0ea',{w:1.25,h:1.9,g:.42,r:.3})
/** Costado de la 80: placas de piedra, ventanales en cuña con filo rojo y los cubos verdes con las letras del nombre. */
function* surTitan(k,s){
 const y=k.altura(-4282,-24),c=[-4200,20],piedra='#d3c5ad',canto='#b9ab95',H=15.9,L=titan.sur
 for(let i=1;i<L.length;i++){
  const f=cara(k,L[i-1],L[i],c,y);f.caja(f.W/2,-.35,f.W,.7,1.1,H+.5,piedra);f.paño(0,f.W,-.9,1.1,'#45423f',-.12)
  if(k.n===2)for(let h=2.3;h<H;h+=1.15)f.paño(0,f.W,h,h+.05,canto,.03)
  yield
 }
 for(const [i,p] of titan.cubos.entries()){
  // Una cara recta por el quiebre: el ventanal se angosta hacia arriba.
  const j=max(1,L.findIndex(q=>q[0]>p[0]+.1)),d=borde(L[j-1],L[j]),q=n=>[p[0]+d.ux*n,p[1]+d.uz*n],f=cara(k,q(-4.4),q(4.4),c,y),P=(u,h,v)=>k.punto(f.en(u,v),y+h)
  const cuña=(b0,b1,t0,t1,h0,h1,col,v,m='solid')=>{const l=[P(b0,h0,v),P(b1,h0,v),P(t1,h1,v),P(t0,h1,v)];k.b.face(m,l,col)}
  cuña(.6,8,2.6,6.2,.9,H+.55,'#a8323a',.34);cuña(1.1,7.8,3,6.1,.9,H+.55,k.n?'#7f9a9b':'#6d8788',.4,k.n?'glass':'solid')
  if(k.n===2)for(let h=2.7;h<H;h+=1.9){const t=(h-.9)/(H-.35);cuña(1.1+1.9*t,7.8-1.7*t,1.1+1.9*t,7.8-1.7*t,h,h+.09,'#cfd6d3',.45)}
  f.caja(4.5,-.9,3.3,3.3,H+.3,H+3.7,'#8a9a4e','#74833f');f.logo(4.5,H+1,1,letraTitan('TITAN'[i]),.8)
  yield
 }
 // Portal de la plazoleta: marcos de piedra con el interior rojo.
 const g=cara(k,[-4173.2,77.3],[-4162.1,46],c,y),m=(u,v,h,d)=>{g.caja(u+.6,d/2,1.2,d,-.8,h,piedra);g.caja(v-.6,d/2,1.2,d,-.8,h,piedra);g.caja((u+v)/2,d/2,v-u,d,h-1.2,h,piedra);if(k.n){g.caja(u+1.32,d/2,.24,d-.3,-.5,h-1.2,'#7d2630');g.caja(v-1.32,d/2,.24,d-.3,-.5,h-1.2,'#7d2630');g.caja((u+v)/2,d/2,v-u-2.4,d-.3,h-1.42,h-1.2,'#7d2630')}g.vidrio(u+1.2,v-1.2,0,h-1.3,.12,'#48565a')}
 g.caja(g.W/2,-.35,g.W,.8,0,H+.5,piedra);m(1,18,12.4,3.4);yield;m(18.4,30.5,6.4,2.6)
 if(k.n===2){for(let h=2.3;h<H;h+=1.15)g.paño(18.6,g.W,max(h,6.6),max(h,6.6)+.05,canto,.08);for(let u=2.6;u<17;u+=2.4)g.paño(u,u+.1,0,11,'#b9c0bf',.17);for(const h of [3.4,7.2])g.paño(2.2,16.8,h,h+.1,'#b9c0bf',.17);for(let u=20;u<29.5;u+=2.4)g.paño(u,u+.1,0,5,'#b9c0bf',.17)}
 yield
 // Muro que cierra la plazoleta, con Bodytech.
 const w=cara(k,[-4163.6,42.1],[-4114.4,55.1],c,y);w.caja(w.W/2,-.3,w.W,.8,-1.2,H+.5,piedra);if(k.n===2)for(let h=1.2;h<H;h+=1.15)w.paño(0,w.W,h,h+.05,canto,.13)
 w.logo(15,11.4,.95,n=>n?mover(inclinar(palabra('BODYTECH','#2b2c2e',{w:.86,h:.98,g:.27,r:.2,aire:.09}),.2),0,0):[placa('#2b2c2e',-4.6,4.6,0,.9)],.16);w.paño(28,46,8.6,10,'#b3262f',.16);w.vidrio(30,44,.1,3.6,.16,'#48565a')
 yield
}
function* techoTitan(k){
 const y=k.altura(-4282,-24)+15.95,domo=(o,r,h)=>{const N=k.n===2?12:8,V=(i,q,g)=>k.punto([o[0]+q*cos(i*2*PI/N),o[1]+q*sin(i*2*PI/N)],y+g);for(let i=0;i<N;i++){k.b.face('solid',[V(i+1,r,0),V(i,r,0),V(i,r*.62,h*.75),V(i+1,r*.62,h*.75)],i%2?'#e9ecec':'#8fa6b3');k.b.face('solid',[V(i+1,r*.62,h*.75),V(i,r*.62,h*.75),k.punto(o,y+h)],i%2?'#dde2e3':'#a5b7c1')}}
 for(const p of titan.patios)k.piso(horario(p),'#7a5a4c',()=>y+.06)
 if(k.n)for(const [o,r,h] of titan.domos){domo(o,r,h);yield}
 k.prisma(horario(titan.bloque),y,3.6,'#d6cfc2','#eceeec')
 if(k.n)for(const [x,z] of titan.lentes)k.piso(horario(Array.from({length:12},(_,i)=>{const a=5*cos(i*PI/6),b=2.8*sin(i*PI/6);return [x+.889*a+.4579*b,z-.4579*a+.889*b]})),'#6c8593',()=>y+3.65)
 if(k.n===2)for(const [x,z,g] of [[-4232,-30,4],[-4222,-46,4],[-4210,30,3],[-4236,12,3],[-4150,-60,3],[-4168,-70,3]])for(let i=0;i<g;i++)k.b.box('solid',i%2?'#a3a8a6':'#8c9290',x+i*3.4,y+.7-k.altura(x+i*3.4,z+i*2.2),z+i*2.2,2.4,1.4,1.8,.57)
 yield
}
/** Plazoleta de ladrillo de la 80 con sus palmas, materas y bancas. */
function* plazaTitan(k,s){
 yield* piso(k,s,titan.plaza,.205,'#b5654a',k.n===2?'pavers':'solid')
 if(k.n)for(const [i,p] of titan.palmas.entries()){palma(k,p,6.5+i%3,i);if(k.n===2)caja(k,recta(borde([p[0]-1,p[1]],[p[0]+1,p[1]]),1,0,1.8,1.8),k.altura(...p),.5,'#a59c8d','#5d7a45')}
 if(k.n===2)for(const [x,z,g] of [[-4156,76,.3],[-4148,78,.3],[-4140,78,-.6],[-4134,80,1.2]]){k.b.box('solid','#8a6a50',x,.66,z,2.2,.09,.55,g);for(const d of [-.8,.8])k.b.box('solid','#6d6a64',x+d*cos(g),.42,z+d*sin(g),.16,.42,.5,g)}
 yield
}

// ---------- Santafé ----------
function* techoSantafe(k){
 const y=k.altura(-3690,-8688)+16.2
 for(const [i,[a,b,w]] of santafe.bovedas.entries())if(k.n||i%3===1){
  yield* boveda(k,[a,b,w,3.4],y,i===9?['#e4e6e4','#d3d7d6']:['#c5c2bb','#b6b4ae'],11)
  // Lucernario angosto sobre el lomo.
  if(k.n===2&&i!==9){const e=borde(a,b);caja(k,recta(e,e.largo/2,0,e.largo*.8,2.2),y+3.1,.8,'#8d9a9b','#a9bcc0')}
 }
 if(k.n===2)for(const [x,z,g] of [[-3640,-8740,4],[-3615,-8725,3],[-3700,-8740,3],[-3660,-8700,3],[-3600,-8690,3],[-3745,-8640,3]])for(let i=0;i<g;i++)k.b.box('solid',i%2?'#b3b6b2':'#999e9b',x+i*4,y+.8-k.altura(x+i*4,z),z,2.8,1.6,2,-.31)
 yield
}
function* plazaSantafe(k,s){
 yield* piso(k,s,santafe.plaza,.2,'#b8705a',k.n===2?'pavers':'solid')
 if(!k.n)return
 for(const l of santafe.setos)for(let i=1;i<l.length;i++){const e=borde(l[i-1],l[i]);caja(k,recta(e,e.largo/2,0,e.largo,1.3),k.altura(...entre(l[i-1],l[i],.5)),.85,'#8d8a35','#a8a03c')}
 if(k.n===2){
  for(const [x,z,g] of santafe.bancas){k.b.box('solid','#b9b2a4',x,.45,z,2.6,.45,.7,g)}
  for(const p of [[-3652,-8556],[-3643,-8544],[-3629,-8553]]){const y=k.altura(...p);k.rod(p,p,y,y+9,.1,'#c08a3a');for(const t of [0,2.1,4.2])k.b.box('solid','#5b5e60',p[0]+.5*cos(t),8.9,p[1]+.5*sin(t),.7,.35,.35,t)}
 }
 yield
}

// ---------- Hacienda Santa Bárbara ----------
/** Losas blancas, claraboyas, terraza de teja y equipos sobre el cuerpo nuevo que dibuja hacienda.js. */
function* techoHacienda(k){
 const y=k.altura(1190,-2510)+15.2
 for(const q of hacienda.blancos)k.prisma(horario(q),y,1.2,'#cfd0cb','#eff0ed')
 if(!k.n)return
 for(const q of hacienda.grises)k.prisma(horario(q),y,.7,'#8f9596','#aab0b1')
 k.prisma(horario(hacienda.teja),y,1.4,'#b86a55','#b5614d');yield
 for(const a of hacienda.aguas){dosAguas(k,a,y+.45,2.4,'#7f9a97','#6f8885');if(k.n===2){const e=borde(a[0],a[1]);for(let u=0;u<=e.largo;u+=3)for(const s of [-1,1])k.rod(desde(e,u,s*a[2]),desde(e,u),y+.5,y+2.9,.05,'#d9dedb')}}
 if(k.n===2)for(const [x,z,g] of [[1150,-2512,3],[1172,-2500,2],[1212,-2538,3],[1240,-2545,3],[1256,-2520,2]])for(let i=0;i<g;i++)k.b.box('solid',i%2?'#b1b0a8':'#93968f',x+i*3,y+1.1-k.altura(x+i*3,z+i*.5),z+i*.5,2,1.3,1.6,.13)
 yield
}

// ---------- Dorado Plaza ----------
function* frenteDorado(k,s){
 yield* piso(k,s,dorado.prado,.2,'#6f8a4a','grass')
 if(k.n===2)for(let i=1;i<dorado.seto.length;i++){const e=borde(dorado.seto[i-1],dorado.seto[i]);for(let u=0;u<=e.largo;u+=2.4){const q=desde(e,u);k.rod(q,q,k.altura(...q),k.altura(...q)+1.7,.03,'#3a3f41')}for(const h of [.4,1.65])k.rod(e.a,e.q,k.altura(...e.a)+h,k.altura(...e.q)+h,.025,'#3a3f41')}
 yield
}

// ---------- Armado ----------
/** Piso conforme de cerca y en triángulos grandes a media distancia. */
function* piso(k,s,p,h,c,m='road'){
 if(k.n===2){yield* explanada(s,p,h,c,m);return}
 for(const t of k.T.ShapeUtils.triangulateShape(p.map(q=>new k.T.Vector2(...q)),[]))s.ground(t.map(i=>p[i]),h,c,m)
}
const S=sede({predios:{[idGraderia]:null},lotes,nombre:'centrosRevisados',otras:['0_-11','-1_-11','-16_-18','-16_-19','2_9','-16_0','-14_-33','5_-10'],quitar:[suba.plazoleta,...unicentro.asfalto,colina.plaza,titan.plaza,santafe.plaza,dorado.prado]})
export const celdasRevisadas=[...new Set([...Object.values(mias),...S.celdas])]
export function arboladoOnce(id,d){
 const listo=d[2].some(z=>z[3]==='centrosRevisados')
 S.arboladoOnce(id,d)
 if(listo)return
 // El parque de La Colina: fuera los senderos grises del mapa, que no coinciden, y dentro sus árboles.
 if(id==='-16_-18'||id==='-16_-19'){
  d[2]=d[2].filter(z=>z[0]!==6||!dentro(colina.parque,...centro(z[1])))
 }
 for(const l of [colina.arboles,santafe.arboles,dorado.arboles])for(const [i,p] of l.entries())if(celdaDe(p)===id&&!d[3].some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<4))d[3].push([...p,7+i%4,1+i%3,1+i%2])
}
export function* dibujar(b,t,n,d,altura,T){
 if(!celdasRevisadas.includes(t.id))return
 const k={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n)
 for(const [id,,,q] of d[1]){
  if(!sustituye(id,t.id))continue
  if(id===idImperial)yield* galeriaImperial(k)
  if(id===idImperialNorte)yield* norteImperial(k)
  if(id===idCentroSuba)yield* centroSuba(k,q)
  yield
 }
 if(celdaDe(centro(suba.plazoleta))===t.id)yield* plazoletaSuba(k,s)
 if(t.id==='-16_-18')yield* techoColina(k)
 if(t.id==='-16_-18'||t.id==='-16_-19')yield* parqueColina(k,s,t.id)
 if(t.id==='2_9')yield* frenteChile(k)
 if(t.id==='5_-10')yield* techoHacienda(k)
 if(t.id==='-16_0'){yield* surTitan(k,s);yield* techoTitan(k)}
 if(celdaDe(centro(titan.plaza))===t.id)yield* plazaTitan(k,s)
 if(t.id==='-14_-33')yield* techoSantafe(k)
 if(celdaDe(centro(santafe.plaza))===t.id)yield* plazaSantafe(k,s)
 if(celdaDe(centro(dorado.prado))===t.id)yield* frenteDorado(k,s)
 if(t.id==='-1_-11'){yield* techoUnicentro(k);yield* marquesinaUnicentro(k)}
 if(t.id==='0_-11'){yield* graderiaUnicentro(k);if(n===2){const [a,c]=unicentro.cebra,e=borde(a,c);for(let u=.4;u<e.largo;u+=1.1)s.strip(desde(e,u,-2.6),desde(e,u,2.6),.55,.225,'#e4e4dc','solid',true)}yield}
 for(const p of unicentro.asfalto)if(celdaDe(centro(p))===t.id)yield* piso(k,s,p,.18,'#8a8a89')
 for(const l of lotes){
  if(n)for(const p of l.pisos)if(celdaDe(centro(p))===t.id)yield* piso(k,s,p,l.suelo,l.tono)
  yield* dibujarLote(k,s,{...l,pisos:[],postes:n===2?l.postes:[]},t.id,null)
 }
}
