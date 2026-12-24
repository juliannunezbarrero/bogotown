// Porterías de los conjuntos de la zona C, cada una según su foto de fotos de calle. El origen es el centro del acceso
// sobre el lindero; s crece hacia la derecha de quien llega y d hacia la calle (todo va con d negativo, adentro).
// `libre` es el tramo sin reja y `portones` los vanos vehiculares que abre source/salitre/cerramientos_c.mjs.
import {registrarRampas,rampaDibujo,muretes} from './rampaSotano.js'
import {lad,con,sol,vid,met,negro,marco,ventana,baranda,seto,matera,globo} from './salitreCPiezas.js'
const {cos,sin,PI,floor,round,hypot,atan2}=Math,ladrillo=0xb5674a,piedra=0xc9bb9d,crema=0xd8d1bf,R=30
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
function equipo(b,p,n,altura){
 const [x,z]=p.en,[u,v]=p.eje,k=marco(b,[x-u*R,z-v*R],[x+u*R,z+v*R],altura(x,z),altura),X=s=>R+s,choques=[]
 k.m=R
 const q={n,k,X,choques,
  c(m,c,s0,s1,y0,y1,d0,d1,t){k.bo(m,c,X(s0),y0,s1-s0,y1-y0,d0,d1,t);if(y0<1.3&&y1>.95)choques.push([s0,s1,d0,d1])},
  v(s,y,w,h,d,hojas=2,m=negro,tono=0x57646a){ventana(k,X(s),y,w,h,tono,d,n,m,hojas)},
  p(m,c,s,y,w,h,d){k.pa(m,c,X(s),y,w,h,d)},
  r(s0,d0,s1,d1,h=1,y=0){baranda(k,[[X(s0),d0],[X(s1),d1]],y,h,n)},
  j(s0,s1,d0,d1,h=.55,c=ladrillo){matera(k,X(s0),s1-s0,d0,d1,h,c,n);choques.push([s0,s1,d0,d1])},
  poste(s,d,y0,y1,r=.1,c=0x8f9493){k.va(c,[X(s),y0,d],[X(s),y1,d],r,n===2?8:5);if(y0<1)choques.push([s-r,s+r,d-r,d+r])},
  gradas(s0,s1,N,d,h=.15){for(let i=0;i<N;i++)k.bo('paving',i%2?0xa9745f:0xb27d67,X(s0),0,s1-s0,(N-i)*h,d+i*.36,d+(i+1)*.36)},
  piso(s0,s1,d0,d1,c=0xb27d67){k.losa('paving',c,[[X(s0),.215,d1],[X(s1),.215,d1],[X(s1),.215,d0],[X(s0),.215,d0]])},
  // Piñón y tejado a dos aguas con el caballete perpendicular a la calle.
  tejado(s0,s1,y,z,d0,d1,c,muro=ladrillo){
   const m=(s0+s1)/2,A=X(s0-.25),B=X(s1+.25),M=X(m),e=.12
   for(const [d,o] of [[d1-.2,1],[d0+.2,0]]){const g=[k.P(X(s0),y,d),k.P(X(s1),y,d),k.P(M,z-e,d)];k.cara(lad,muro,o?g:g.reverse(),[0,0,(s1-s0)/3,0,(s1-s0)/6,(z-y)/3])}
   k.losa(con,c,[[A,y-e,d1],[M,z,d1],[M,z,d0],[A,y-e,d0]]);k.losa(con,c,[[M,z,d0],[M,z,d1],[B,y-e,d1],[B,y-e,d0]])
  },
  // Bóveda de cañón corrida hacia la calle.
  boveda(s0,s1,y,f,d0,d1,c){
   const m=(s0+s1)/2,w=(s1-s0)/2,N=n===2?10:6,g=i=>[X(m-w*cos(i*PI/N)),y+f*sin(i*PI/N)]
   for(let i=0;i<N;i++){const [a,e]=g(i),[h,j]=g(i+1);k.doble(sol,c,[[a,e,d1],[h,j,d1],[h,j,d0],[a,e,d0]]);k.cara(sol,0x6d7a76,[k.P(X(m),y,d1-.1),k.P(h,j,d1-.1),k.P(a,e,d1-.1)],[0,0,1,0,1,1])}
  },
  t(texto,s,y,ancho,alto,g,c,d){k.texto(texto,X(s),y,ancho,alto,g,c,d)}
 }
 return q
}
const cabezal=(q,s0,s1,y,d)=>q.c(con,0xc3bba5,s0,s1,y,y+.22,d-.4,d+.12)
// Rampa al sótano de San Sebastián. Desde la calle se ve bajar entre los muretes; la boca y la caída son supuestas,
// con las medidas de El Refugio.
function bajada(q,p){
 const r=p.rampa,{n,k,X}=q;rampaDibujo(k,r,n,{ladrillo,tapa:0x9b5341,dintel:0x9b5341,alturas:[[1.05,.55],[1.05,.55]]})
 q.c(lad,ladrillo,r.s-2.7,r.s+2.7,.5,1.15,-8.5,r.muro);q.c(con,0xaaa89f,r.s-2.7,r.s+2.7,.1,.5,-11.6,-8.5)
 q.choques.push([r.s-2.7,r.s+2.7,-11.6,r.muro]);for(const [s,d,w,l] of muretes(r))q.choques.push([s-w/2,s+w/2,d-l/2,d+l/2])
 for(const t of [-1,1])for(let i=0,N=n===2?5:2;i<N;i++){const f=e=>[r.s+t*(2.5+3.4*(e/N)**2),-1.15+.95*e/N],[a,c]=f(i),[g,h]=f(i+1);k.doble(lad,ladrillo,[[X(a),0,c],[X(g),0,h],[X(g),.55,h],[X(a),.55,c]])}
}
export const puertas=[
 {nombre:'Puerto Madero',en:[-3702.2,5643],eje:[-.619,.785],libre:[1.6,14.6],portones:[[-2.2,6]],hacer(q){
  // Viga de ladrillo sobre el portón y pabellón bajo de antepechos azules.
  q.c(lad,ladrillo,-6.4,-5.5,0,3.7,-.9,-.05);q.c(lad,ladrillo,1.6,2.6,0,4.4,-7,-.05)
  q.c(lad,0x9e5740,-6.4,2,3.1,3.75,-.85,-.1);q.c(lad,ladrillo,2.6,14.4,0,4.2,-7.4,-.5);q.c(con,0x6480a6,2.5,14.5,4.2,4.5,-7.5,-.35)
  for(const s of [3.4,7.2,11]){q.c(con,0x6480a6,s,s+2.7,.7,1.4,-.5,.0-.1);q.v(s+.1,1.45,2.5,1.7,-.1,3,0x6480a6);q.c(con,0x6480a6,s,s+2.7,3.2,3.5,-.5,-.1)}
 }},
 {nombre:'Punta del Este',en:[-3540.1,5685.6],eje:[.338,-.941],libre:[-9.4,9.4],portones:[[-12.6,5.2],[12.6,5.2]],hacer(q){
  q.c(con,crema,-6.5,3,0,3.7,-13,-7.5);q.c(lad,0x9c5238,3,9.4,0,7.6,-16,-9);q.c(lad,0x9c5238,-9.4,-6.5,0,3.7,-13,-9)
  q.c(con,crema,-3.6,3.6,3.1,3.65,-7.5,-3.2);for(const s of [-3.1,3.1])q.c(con,crema,s-.22,s+.22,0,3.1,-3.8,-3.35)
  q.p(vid,0x4f5b5f,-3,.15,6,2.75,-7.44);q.v(-6,1,2.4,1.5,-7.45,3);q.r(-6.4,-7.4,9,-7.4,1,3.7)
  q.piso(-1.6,1.6,-7.4,-.1);for(const [a,c] of [[-9.2,-1.8],[1.8,9.2]])q.j(a,c,-3,-.4,.62,0xa0553b)
  q.c(sol,0xe6e3da,4.6,7.4,.9,2.1,-1.7,-1.45);q.poste(1.9,-4.6,0,9.5,.05)
 }},
 {nombre:'San Carlos de Bariloche',en:[-3528.1,5706],eje:[-.336,.942],libre:[1.2,1.21],portones:[[0,2.2]],hacer(q){
  // Pabellón de esquina en curva con cornisa crema.
  const N=q.n===2?8:4,c=[7.6,-7.4],r=5.6,a=i=>PI*1.02*i/N
  for(let i=0;i<N;i++){
   const [x0,y0,x1,y1]=[c[0]-r*cos(a(i)),c[1]+r*.8*sin(a(i)),c[0]-r*cos(a(i+1)),c[1]+r*.8*sin(a(i+1))]
   q.k.cara(lad,ladrillo,[q.k.P(q.X(x0),0,y0),q.k.P(q.X(x1),0,y1),q.k.P(q.X(x1),3.4,y1),q.k.P(q.X(x0),3.4,y0)],[i*.8,0,i*.8+.8,0,i*.8+.8,1.1,i*.8,1.1])
   q.k.cara(con,0xe0d3b0,[q.k.P(q.X(x0),3.1,y0+.1),q.k.P(q.X(x1),3.1,y1+.1),q.k.P(q.X(x1),3.5,y1+.1),q.k.P(q.X(x0),3.5,y0+.1)])
   if(i%2===1)q.k.cara(vid,0x4f5b5f,[q.k.P(q.X(x0),1,y0+.06),q.k.P(q.X(x1),1,y1+.06),q.k.P(q.X(x1),2.6,y1+.06),q.k.P(q.X(x0),2.6,y0+.06)])
   q.k.cara(con,0xb3a68a,[q.k.P(q.X(c[0]),3.5,c[1]),q.k.P(q.X(x0),3.5,y0),q.k.P(q.X(x1),3.5,y1)],[0,0,1,0,1,1])
  }
  q.choques.push([2.4,12.8,-7.4,-3.4]);q.j(3,7,-2.2,-.6,.4)
 }},
 {nombre:'Louisiana',en:[-3190.1,5832.4],eje:[.4,-.916],libre:[4.2,4.21],portones:[[0,6.4]],hacer(q){
  q.c(lad,0xa8674a,-4.3,-3.6,0,3,-.9,-.1);q.c(lad,0xa8674a,3.6,4.3,0,3,-.9,-.1)
  q.c(lad,ladrillo,4.4,7.6,0,3,-4.6,-.9);q.c(con,0xa9a9a2,4.1,7.9,3,3.25,-4.9,-.6);q.v(4.9,1.05,2.2,1.4,-.85,2);q.piso(-3,3,-5,-.1)
 }},
 {nombre:'Karanday',en:[-3216.7,5902.5],eje:[.34,-.94],libre:[-8.6,1.1],portones:[[4.7,6.6]],hacer(q){
  q.c(con,0xc9c0a6,-8.6,-.7,2.95,3.95,-4.6,-.5);q.c(con,0xc9c0a6,1.1,8.7,2.95,3.95,-1.4,-.5);q.c(lad,ladrillo,-.7,1.1,0,5.7,-2.6,-.3);q.c(lad,ladrillo,8.6,11,0,3.95,-2.2,-.5)
  q.c(lad,ladrillo,-8.6,-7.4,0,2.95,-4.6,-.6);q.p(vid,0x4f5b5f,-7.4,.1,6.7,2.85,-3.9);for(let s=-7.4;s<-.8;s+=1.65)q.p(sol,negro,s,.1,.07,2.85,-3.85)
  q.piso(-7.4,-.7,-3.9,-.1);q.t('KARANDAY',9.8,3.05,1.5,.24,.04,0x2f5b3a,-.47)
 }},
 {nombre:'San Sebastián de los Andes',en:[-3409.7,5793.7],eje:[-.945,-.327],libre:[-7.2,14.6],portones:[],rampa:{s:-.9},hacer(q){
  // Rampa que baja al sótano entre muretes abiertos en curva, pérgola de arcos detrás y placa blanca con el nombre.
  bajada(q,this);for(const s of [-5.6,-2.2,1.4])q.c(lad,ladrillo,s,s+.6,0,2.9,-12.4,-11.8);q.c(lad,0x9b5341,-5.8,2.2,2.9,3.5,-12.5,-11.7)
  q.boveda(-1.6,1.4,2.35,.55,-12.4,-11.82,0x9b5341);q.c(lad,ladrillo,-5.6,-2.2,0,2.9,-15,-12.4);q.v(-4.9,1.1,2,1.3,-12.35,2)
  q.c(lad,ladrillo,7,14.4,0,.75,-3.2,-.8);seto(q.k,q.X(7.2),7,-2.9,-1.9,.75,.6,q.n)
  q.c(con,0xe9e6dc,8,13.6,.8,2.25,-1.5,-1.3);q.t('San',9.1,1.78,.62,.36,.05,0x1f1d1c,-1.27);q.t('Sebastián de los Andes',10.8,1.22,4.7,.42,.05,0x1f1d1c,-1.27)
 }},
 {nombre:'San Sebastián de los Andes',en:[-3425.95,5869.4],eje:[.9533,.302],libre:[-7.2,7.2],portones:[],rampa:{s:0},hacer(q){
  // Entrada de la Calle 22B: la misma rampa, con la garita de tres ventanas al fondo y setos a los lados.
  bajada(q,this);q.c(lad,ladrillo,-3.4,1.6,0,2.8,-14,-11.8);for(const s of [-2.9,-1.4,.2])q.v(s,1.25,.95,.85,-11.75,1)
 }},
 {nombre:'Loira Real',en:[-3145,5876.6],eje:[.919,.394],libre:[-7.6,2.4],portones:[[5,4.8]],hacer(q){
  q.c(lad,0xc07c55,-7.6,2.4,0,5.4,-9,-3.4);q.c(con,0xdad6cb,-5.6,.6,2.9,3.35,-3.6,-1.9);q.p(vid,0x4b565a,-4.6,.1,4.4,2.75,-3.35);q.c(lad,0xc07c55,2.4,8,3.1,5.4,-9,-3.4)
  for(const s of [-6.6,-2.6,3.8])q.v(s,3.75,1.7,1.2,-3.36);q.j(-7.4,-2.2,-2.6,-.5,.5);q.j(-.2,2.2,-1.6,-.5,.5);q.piso(-2.1,-.3,-3.3,-.1)
  for(const s of [-5.3,.3])q.poste(s,-2.1,0,2.9,.07)
 }},
 {nombre:'Torres del Obelisco',en:[-3078.9,5986.2],eje:[.95,.312],libre:[-1.3,-1.29],portones:[[2.6,6]],hacer(q){
  q.c(lad,0xb58366,-5.6,-2,0,2.7,-7.2,-4);q.tejado(-5.6,-2,2.7,3.9,-7.4,-3.8,0x8c6a58,0xb58366);q.v(-4.7,1,1.8,1.2,-3.95)
  q.c(sol,0x2c3438,-5.4,-2.2,.55,1.65,-1.2,-1.05);q.piso(-.4,5.6,-8,-.1);globo(q.k,q.X(-1.7),2.5,-.9);q.poste(-1.7,-.9,0,2.35,.04,negro)
 }},
 {nombre:'Conjunto Monserrate',en:[-3022.2,6060.3],eje:[-.951,-.309],libre:[-7.6,3.4],portones:[[6.6,5]],hacer(q){
  q.c(lad,0xa85b45,-7.6,3.4,0,3.5,-9.5,-2.2);q.tejado(-7.2,-3,3.5,5.5,-9.6,-1.7,0xb77963,0xa85b45);q.tejado(-1.4,2.8,3.5,5.5,-9.6,-1.7,0xb77963,0xa85b45)
  for(const s of [-6.1,-.3]){q.v(s,1.2,2,1.5,-1.85,2);q.c(lad,0xa85b45,s-1.1,s+3.1,0,3.5,-2.2,-1.9)}
  q.c(con,0xb77963,-3.6,-.9,2.7,2.95,-2.2,-.8);q.p(sol,0x5b3323,-3,.1,1.5,2.3,-2.15);q.piso(-3.4,-1,-2.2,-.1);q.j(-7.4,-3.7,-1.5,-.5,.4)
 }},
 {nombre:'Reserva del Salitre',en:[-2922.6,6176.6],eje:[.943,.333],libre:[4.4,4.41],portones:[[0,7.4]],hacer(q){
  for(const s of [-4.4,4])q.c(con,0xe3e3df,s,s+.45,0,2.9,-1,-.45);q.c(con,0xe3e3df,-4.7,4.8,2.9,3.2,-2.6,-.2)
  q.c(con,0xe3e3df,4.5,7.6,0,2.7,-4.4,-1);q.c(con,0xb5b8b6,4.3,7.8,2.7,2.95,-4.7,-.8);q.v(5,1,2.1,1.3,-.95);q.piso(-3.6,3.6,-6,-.1)
 }},
 {nombre:'Plaza del Sol',en:[-3170.6,5954.6],eje:[.945,.327],libre:[-3.4,12.6],portones:[[-6.4,5]],hacer(q){
  // Escalinata, murete de ladrillo y voladizo inclinado sobre un solo apoyo.
  q.c(lad,ladrillo,2.2,12.6,0,2.5,-1,-.5);q.gradas(-3.2,2.1,5,-3.4);q.c('paving',0xb27d67,-3.2,2.1,0,.75,-9,-3.4)
  q.c(con,0xd2ccbd,-4.4,3.8,4.1,4.3,-8.4,-1.4);q.c(sol,0x9b6b46,-4.2,3.6,4,4.1,-8.2,-1.6);q.poste(.9,-3.9,.7,4,.14,0x8f9493);q.poste(-3,-7,.7,4,.14)
  q.p(vid,0x4f5b5f,-2.4,.8,4,2.6,-6);q.r(-3.1,-1.7,-3.1,-3.3,.95,.3);q.j(3,8,-2.6,-1.2,1)
 }},
 {nombre:'Parque de Cádiz',en:[-3083.3,6092.8],eje:[.326,-.945],libre:[-5.2,2.6],portones:[[5.4,4.8]],hacer(q){
  q.c(lad,ladrillo,-5.2,-1.6,0,2.7,-7,-1);q.c(lad,ladrillo,1.6,2.6,0,2.7,-7,-1);q.boveda(-1.9,2.9,2.7,1.15,-7.4,-.5,0x6fa58f);q.boveda(-5.4,-1.9,2.7,.8,-7.2,-.8,0x6fa58f)
  q.p(vid,0x4b565a,-1.5,.1,3,2.5,-3);q.v(-4.6,1,2.2,1.3,-.95);q.piso(-1.5,1.5,-3,-.1)
 }},
 {nombre:'Parque Barcelona',en:[-3182.9,6006],eje:[-.95,-.311],libre:[-9.2,6.4],portones:[],hacer(q){
  q.c(lad,0xad5c44,-9.2,-2.4,0,4.6,-10,-1.2);q.c(lad,0xad5c44,3.4,6.4,0,4.6,-10,-2.6);q.c(lad,0xad5c44,-2.4,3.4,3.2,5.6,-10,-3.4)
  cabezal(q,-9.3,-2.4,4.6,-1.2);cabezal(q,3.4,6.5,4.6,-2.6);q.p(vid,0x4f5b5f,-2.3,.1,5.6,3,-6);q.v(-1.4,3.6,3.8,1.5,-3.35,4);q.v(4,1.3,1.7,1.5,-2.55)
  q.k.doble(sol,0xe4ddc6,[[q.X(-2.6),2.9,-3.4],[q.X(3.4),2.9,-3.4],[q.X(3.4),2.45,-.9],[q.X(-2.6),2.45,-.9]]);for(const s of [-2.4,3.2])q.poste(s,-1.1,0,2.5,.05)
  q.piso(-2.4,3.4,-6,-.1)
 }},
 {nombre:'Calle 22B # 59-31',en:[-3289,5972.7],eje:[-.949,-.315],libre:[-8.6,9.4],portones:[],hacer(q){
  q.c(lad,0xbe7555,-8.6,-6,0,5.8,-10,-2);q.c(lad,0xbe7555,3.2,9.4,0,5.8,-10,-2.6);q.c(lad,0xbe7555,-6,3.2,3.3,5.8,-10,-2.6);q.p(vid,0x4b565a,-6,.1,9.2,3,-3.2)
  for(const s of [-3,-.2,1.6])q.c(lad,0xbe7555,s-.25,s+.25,0,3.3,-3.2,-2.7)
  q.c(con,0xdad0b4,-6.4,3,3.15,3.85,-2.6,-1.3);q.t('CALLE 22 B # 59-31',-1.7,3.32,5.6,.34,.07,0x26282a,-1.27)
  q.v(-4.6,4.3,3,1.1,-2.55,3);q.v(4.2,3.8,4.6,1.4,-2.55,4);q.c(con,0x3a3c3c,3.4,9.4,2.9,3.05,-2.6,-1.1);q.p(vid,0x4b565a,4,.3,4.8,2.3,-2.54)
  q.piso(-6,3.2,-5.6,-.1);q.j(-8.4,-5.9,-1.7,-.5,.45);q.j(4,9.2,-1,-.4,.45)
 }},
 {nombre:'Plazuela de Toscana',en:[-3422.8,5928.8],eje:[-.963,-.269],libre:[-7.4,4.6],portones:[[7.6,5]],hacer(q){
  q.c(lad,0xa85842,-7.4,4.6,0,3.7,-10,-3);q.tejado(-3.6,4.2,3.7,6.2,-10.4,-1.6,0x9a5a48,0xa85842);q.c(lad,0xa85842,-7.4,-3.6,3.7,4.6,-10,-3)
  q.c(lad,0xa85842,-3.5,-2.9,0,3.7,-2.4,-1.8);q.c(lad,0xa85842,3.5,4.1,0,3.7,-2.4,-1.8);q.c(con,0xc9c0a6,-2.9,3.5,3,3.7,-2.3,-1.9);q.p(vid,0x4b565a,-2.6,.1,5.8,2.9,-2.95)
  q.v(-6.6,1.3,2,1.6,-2.95);q.gradas(-2.9,3.5,2,-1.7);q.poste(-3.9,-1,0,3,.05,negro);globo(q.k,q.X(-3.9),3.15,-1);q.j(-7.2,-4.4,-2.2,-.6,.45)
 }},
 {nombre:'Coral',en:[-3656.4,5846.7],eje:[-.952,-.307],libre:[-8.6,8.6],portones:[[-11.6,4.8]],hacer(q){
  // Explanada con gradas anchas, materas de ladrillo y pabellón bajo con el nombre al fondo.
  q.gradas(-5,5,3,-6.4);q.c('paving',0xb27d67,-8.4,8.4,0,.45,-14,-6.4)
  q.c(lad,0xb46c47,-8.4,-2.6,0,3.3,-17,-14);q.c(lad,0xb46c47,2.6,8.4,0,3.3,-17,-14);q.c(lad,0xb46c47,-2.6,2.6,2.75,3.6,-17,-13.6);q.c(con,0x9f9f97,-8.6,8.6,3.3,3.5,-17.2,-13.7)
  q.boveda(-2.6,2.6,3.6,.55,-17,-13.6,0x8a4a36);q.p(vid,0x59666b,-2.6,.45,5.2,2.3,-15);for(const s of [-7.6,-4.6,3.2,6.2])q.v(s,1.25,1.7,1.3,-13.95)
  q.t('CORAL',0,2.95,1.7,.42,.085,0x3a2a24,-13.56)
  for(const [a,c] of [[-8.4,-5.2],[5.2,8.4]]){q.j(a,c,-6.2,-3.4,.75,0xb46c47);q.j(a,c,-2.8,-.5,.5,0xb46c47)}
  for(const s of [-5.1,5.1])q.poste(s,-3,0,8.5,.045,negro);q.piso(-5,5,-5.3,-.1)
 }},
 {nombre:'Loira',en:[-3734.95,5871],eje:[.287,-.958],libre:[-10.2,10.4],portones:[[-13,4.4]],hacer(q){
  // Dos cuerpos de ladrillo y, entre ellos, la viga de concreto con la dirección. Ocupa la huella de Catastro.
  q.c(lad,0xb06443,-10,-4.4,0,4.7,-8.4,1.1);q.c(lad,0xb06443,4.4,10.1,0,4.7,-8.2,1.1);q.c(lad,0x9d583b,-4.4,4.4,3.9,4.4,-8.3,-1.2)
  q.c(con,0xaaa79c,-5.2,5,3.05,3.85,-1.2,1.6);q.t('CRA 65 Nº 22A43',-.1,3.27,5.4,.36,.075,0x232526,1.63)
  q.p(vid,0x4b565a,-4.4,.1,8.8,2.95,-1.2);for(let s=-4.4;s<4.5;s+=1.46)q.p(sol,0xb6b8b3,s-.03,.1,.06,2.95,-1.16);q.v(-8.2,1.6,.9,1.1,1.12,1)
  q.j(-4.2,-1.4,-.2,1,.55,0xb06443);q.j(1.4,4.2,-.2,1,.55,0xb06443);q.piso(-1.3,1.3,-1.2,1.1)
 }},
 {nombre:'Átika',en:[-3880.6,5686.7],eje:[-.956,-.293],libre:[4.2,13.4],portones:[[0,7.2,'talanquera']],hacer(q){
  // Local de una planta bajo cornisa oscura, a la derecha de la entrada de carros.
  q.c(lad,0xb5633f,4.4,13.4,0,3.5,-9,-1.4);q.c(sol,0x3d3632,4.2,13.6,2.7,3.5,-9.2,-.9);q.p(vid,0x4b565a,5,.2,7.8,2.4,-1.35);for(let s=5;s<13;s+=1.95)q.p(sol,negro,s-.03,.2,.07,2.4,-1.3)
  q.c(lad,0xb5633f,-7.4,-4.4,0,2.9,-5,-1.6);q.c(con,0xd9cba6,-7.6,-4.2,2.9,3.2,-5.2,-1.3);q.v(-6.9,1,2,1.3,-1.55);q.piso(-3.6,3.6,-9,-.1,0x9c9a92)
 }},
 {nombre:'Salitre Alto',en:[-3738.9,6082.8],eje:[-.284,.959],libre:[-9.4,3.4],portones:[],hacer(q){
  // Pabellón de travertino con losa volada.
  q.c(con,piedra,-3,3.4,0,3.3,-8,-1.6);q.c(con,piedra,-9.4,-8.6,0,3.3,-8,-1.6);q.c(con,0xd9cdb2,-10,4,3.3,3.95,-8.6,-.6);q.p(vid,0x353b3e,-8.6,.1,5.6,3.1,-4.2)
  for(let s=-8.6;s<-3;s+=1.4)q.p(sol,negro,s-.03,.1,.07,3.1,-4.15);q.c(con,0xa89a7b,-.9,2,1.2,1.65,-1.65,-1.5);q.piso(-8.6,-3,-4.2,-.1,0x9a9a94)
 }},
 {nombre:'Torres de Salitre Alto',en:[-3761.6,6094.1],eje:[.316,-.949],libre:[-8.4,7.4],portones:[],hacer(q){
  // Pórtico de piedra con celosía de madera y vidrio oscuro.
  const p=0x9c937f;q.c(con,p,-8.4,-6.4,0,3.9,-8.5,-1);q.c(con,p,5.6,7.4,0,3.9,-8.5,-1);q.c(con,0x8b8370,-8.6,7.6,3.9,4.35,-8.8,-.7);q.p(vid,0x2e3437,-6.4,.1,12,3.8,-3)
  for(const [a,c] of [[-1.7,0],[3.7,5.6]])for(let y=.25;y<3.8;y+=q.n===2?.24:.9)q.p(sol,0x9b5c36,a,y,c-a,q.n===2?.15:.6,-2.9)
  for(const s of [-6.4,-4.2,0,1.85,3.7])q.p(sol,negro,s,.1,.09,3.8,-2.88);q.p(sol,negro,-6.4,2.6,12,.09,-2.88)
  q.r(-1.8,-1,5.4,-1,.95,.2);seto(q.k,q.X(-6.2),4,-1.9,-1.2,0,.8,q.n,0x5b7a45);q.piso(-6.4,5.6,-3,-.1,0x9a9a94)
 }},
 {nombre:'Parque Central Ciudad Salitre',en:[-3563.3,6086.4],eje:[.353,-.936],libre:[-2,6.4],portones:[[-6,7,'talanquera']],hacer(q){
  q.gradas(-1.6,3.6,4,-3.6);q.c('paving',0xb5b3ab,-1.6,3.6,0,.6,-10,-3.6);q.c(con,0xe2e2dd,-2,-1.6,0,1,-9,-.6);q.c(con,0xe2e2dd,3.6,6.4,0,3,-10,-3)
  q.c(con,0xcfd2d0,-2.4,4.2,3.2,3.5,-10,-2.6);q.p(vid,0x4b565a,-1.6,.6,5.2,2.6,-8);for(const s of [-1.4,3.3])q.poste(s,-3,.4,3.2,.09,0xbfc2c0)
  q.p(sol,0x33453a,3.8,.5,2.5,2.2,-2.95);q.c(con,0xe2e2dd,-11.6,-9.8,0,2.7,-6,-2.6);q.v(-11.4,1,1.4,1.2,-2.55)
 }},
 {nombre:'Quintas de Salitre Alto',en:[-3578.3,6144.8],eje:[.302,-.953],libre:[-7.6,7.6],portones:[],hacer(q){
  // Casa puente de ladrillo sobre el acceso: portón negro, pórtico abierto y cuatro ventanas de marco claro.
  q.c(lad,0xb5603f,-7.4,-6.6,0,3,-15,-1);q.c(lad,0xb5603f,-.4,.4,0,3,-2,-1);q.c(lad,0xb5603f,6,7.2,0,3,-15,-1);q.c(lad,0xb5603f,-7.4,7.2,3,6.9,-15,-1)
  for(const s of [-6,-2.5,1,4.6]){q.k.cu(con,0xe0ddd5,q.X(s-.3),3.95,2.1,2.2,-1.05,-.82);q.v(s,4.25,1.5,1.6,-.82)}
  q.p(sol,0x17191a,-6.6,.05,6.2,2.6,-1.6);if(q.n===2)for(let y=.3;y<2.6;y+=.3)q.p(sol,0x34383a,-6.6,y,6.2,.05,-1.57)
  q.choques.push([-6.6,-.4,-1.8,-1.5]);q.piso(-6.6,6,-15,-.1,0x9c9a92);q.j(.6,3.4,-2,-.6,.75,0xb5603f);q.r(.5,-5,6.5,-5,2.2)
  for(let i=0;i<6;i++)q.c(sol,negro,-3+i*1.3,-2.85+i*1.3,8.3,8.5,-7.5,-3);for(const s of [-3,3.5])for(const d of [-7.2,-3.2])q.poste(s+.1,d,6.9,8.3,.07,negro)
 }},
 {nombre:'Arboleda del Salitre',frente:20,en:[-3370,6166.5],eje:[.05,-.9987],libre:[-8.2,6],portones:[],hacer(q){
  // Marquesina de concreto sobre dos carriles con talanquera, junto al hotel (agosto de 2017).
  q.c(con,0xc4c1b4,-8.2,6,3.7,4.4,-5,-.6);q.c(lad,0xb9694a,-8.2,-6.8,0,3.7,-4.6,-1);q.c(lad,0xb9694a,5,6,0,3.7,-4.6,-1);q.c(con,0xd5d3c9,-1.3,.1,0,2.9,-4.2,-1.4);q.v(-1.1,1,1,1.3,-1.36)
  for(const [s,t] of [[-6.6,1],[.4,1]]){q.c(sol,0xd9b23c,s,s+.35,0,1.05,-1,-.65);for(let i=0;i<6;i++)q.k.va(i%2?0xf0efe9:0xc2352b,[q.X(s+.2+i*.32*t),1.05+i*.72,-.82],[q.X(s+.2+(i+1)*.32*t),1.05+(i+1)*.72,-.82],.04,5)}
 }}
]
for(const p of puertas)if(p.rampa)Object.assign(p.rampa,{en:p.en,eje:p.eje,medio:2.3,arriba:-.4,abajo:-6.6,boca:-8.78,muro:-8.2,caida:1.6,fondo:2.7})
registrarRampas('Parqueadero San Sebastián de los Andes','-13_23',puertas.flatMap(p=>p.rampa??[]))
for(const p of puertas){
 const lim=p.libre,[u,v]=p.eje
 p.id=celdaDe(p.en)
 // Rectángulo que ocupa la portería, con holgura para las copas.
 p.tapa=(x,z)=>{const a=x-p.en[0],b=z-p.en[1],s=a*u+b*v,d=-a*v+b*u;return s>lim[0]-2&&s<lim[1]+2&&d>(p.rampa?-15:-13)&&d<(p.frente??1)||p.portones.some(([c,w])=>Math.abs(s-c)<w/2+1&&d>-8&&d<3)}
}
export function* dibujarPorterias(b,T,id,n,altura){
 for(const p of puertas)if(p.id===id){p.hacer(equipo(b,p,n,altura));yield}
}
// Choques: los mismos cuerpos que se dibujan, sin los que quedan por encima de la cabeza ni las gradas.
const nada={face(){},box(){},rod(){}}
export function murosPorterias(id,rect){
 for(const p of puertas)if(p.id===id){
  const q=equipo(nada,p,0,()=>0);p.hacer(q)
  for(const [a,c,e,f] of q.choques){const [x,z]=q.k.xz(R+(a+c)/2,(e+f)/2);rect(x,z,c-a,Math.abs(f-e),q.k.giro)}
 }
}
