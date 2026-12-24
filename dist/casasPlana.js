// Recetas de casa popular en lo plano fuera de Bosa: Patio Bonito, Corabastos, Tunjuelito, La Coruña,
// Engativá, Suba y Santa Librada. Lo que cambia de una a otra es el enchape, la reja, el color del
// ribete y tres piezas propias: el balcón metido, el antepecho calado y la bodega de mercado.
// Ver source/casas/README.md.
import {piezas} from './casasPiezas.js'
import {pieles} from './casasPieles.js'
import {popular} from './casasBase.js'
const {min,max,floor,round,hypot,abs}=Math
const pinta=new Set(['panete','pelado','graniplast'])
// Todo el azar va aquí, una sola vez por casa: el frente no sortea y así no cambia al acercarse.
function vestir(q,{r,pisos,lote,predio}){
 q.lote=lote
 const {ribete,balcon,calado,bajante}=q.B.plana,a=[r(),r(),r(),r(),r(),r()]
 // Una agrupación de tres pisos no es una bodega.
 if(q.tipo==='bodega'&&pisos>1&&predio[2]<5)Object.assign(q,{tipo:'bloque',bajo:['tolete','#fff1e4'],alto:['tolete','#fff1e4'],muro:['tolete','#f2e6dc'],techo:'eternit'})
 q.azar=a[5];q.alta=nave(q,predio[3])
 // La piel viaja 64 vueltas por capa: en un paño muy largo el ladrillo se saldría a la capa vecina.
 if(lote>420){
  const R=predio[3],largo=max(...R.map(([x,z],i)=>hypot(R[(i+1)%R.length][0]-x,R[(i+1)%R.length][1]-z)))
  q.arriba=q.muro
  if(largo>28*min(...[q.bajo,q.alto,q.muro].map(m=>pieles[m[0]][1])))q.bajo=q.alto=q.muro=['cemento','#e4e0d8']
  return
 }
 // Ribete: zócalo, placa, pilastras y recerco de un mismo color fuerte.
 if(a[0]<ribete.parte&&pinta.has(q.bajo[0]))Object.assign(q,{ribete:ribete.colores[floor(a[1]*ribete.colores.length)],zocalo:null}),q.recerco=q.fuerte=q.ribete,q.placa='color'
 q.balcon=pisos>1&&q.vuelo>0&&a[2]<balcon;q.calado=a[3]<calado;q.bajante=a[4]<bajante
}
// Las naves de Corabastos miden 90 por 22 m y Catastro las cuenta como un piso: aquí suben a 6.2 m.
const NAVE=6.2,nave=(q,ring)=>q.tipo==='bodega'&&q.B.plana.mercado&&q.lote>700&&ring.length===4
function subirNave({b,n,T,q,ring,techo,col,plano,H}){
 const l=ring.map(([x,z],i)=>{const [X,Z]=ring[(i+1)%4];return hypot(X-x,Z-z)}),i=l[0]>l[1]?0:1,p=k=>ring[(i+k)%4],R=NAVE+1.7,W=l[(i+1)%4],m=(a,c)=>[(a[0]+c[0])/2,H(R),(a[1]+c[1])/2],r1=m(p(1),p(2)),r0=m(p(3),p(0)),[piel,tono]=q.arriba,c=col(tono),oscuro=new T.Color('#33383b')
 for(let k=0;k<4;k++){
  const [x,z]=p(k),[X,Z]=p(k+1),L=l[(i+k)%4],u=(X-x)/L,v=(Z-z)/L
  for(let j=0,K=Math.ceil(L/24);j<K;j++){const f=t=>[x+u*L*t,z+v*L*t],[ax,az]=f(j/K),[ex,ez]=f((j+1)/K),w=L/K;plano(piel,[[ex,H(techo),ez],[ex,H(NAVE),ez],[ax,H(NAVE),az],[ax,H(techo),az]],c,[w,techo,w,NAVE,0,NAVE,0,techo])}
  // Franja de ventilación bajo el alero.
  if(n&&!(k%2))b.face('solid',[[X+v*.03,H(NAVE-.95),Z-u*.03],[X+v*.03,H(NAVE-.2),Z-u*.03],[x+v*.03,H(NAVE-.2),z-u*.03],[x+v*.03,H(NAVE-.95),z-u*.03]],oscuro,[0,0,0,1,1,1,1,0])
 }
 for(const [a,e,r] of [[p(1),p(2),r1],[p(3),p(0),r0]])plano(piel,[[a[0],H(NAVE),a[1]],[e[0],H(NAVE),e[1]],r],c,[0,NAVE,W,NAVE,W/2,R])
 const D=hypot(W/2,R-NAVE),A=l[i],t=col('#ffffff')
 const K=Math.ceil(A/24),en=(a,e,f)=>[a[0]+(e[0]-a[0])*f,H(NAVE),a[1]+(e[1]-a[1])*f],alto=(a,e,f)=>[a[0]+(e[0]-a[0])*f,a[1],a[2]+(e[2]-a[2])*f]
 for(let k=0;k<K;k++)for(const [a,e,g,h] of [[p(0),p(1),r0,r1],[p(3),p(2),r0,r1]]){const f=k/K,j=(k+1)/K,w=A/K;plano(q.techo,[en(a,e,f),en(a,e,j),alto(g,h,j),alto(g,h,f)],t,[0,0,w,0,w,D,0,D])}
}
// Bodega: portones altos, luces enrejadas arriba y, en el mercado, muelle, marquesina y local abierto.
function bodega({n,q,L,techo,alta,principal,cara,poner,losa,plano,P,col,lejos,andenEn,cotas:{ANDEN}}){
 const mercado=q.B.plana.mercado,y0=ANDEN+andenEn(L/2),paso=mercado?4.2:7.5,m=max(1,round(L/paso)),g=L/m,alto=min(3.1,(alta?NAVE:techo)-y0-.55),muelle=mercado&&principal&&g>2?.32:0
 for(let j=0;j<m;j++){
  const s=(j+.5)*g,k=(j*7+floor(q.azar*97))%5
  if(principal||mercado&&k<3){
   if(mercado)poner(k===1||k===3?'tpl_0':k===4?'c5':'c4',s,y0+muelle,lejos,min(3.4,g-.7),min(alto,2.9))
   else{poner(['gpl_4','gpl_7','c4','gpl_2','gpl_6'][(k+j)%5],s,y0,lejos,min(4,g-1.6),alto);if(n&&g>5)poner('pl_p3',s-g/2+.75,y0,lejos,.95,2.15)}
  }else if(n)poner('vpl_3',s,max(y0+1.4,techo-1.3),lejos,min(3.2,g-.8),.85)
 }
 if(!n||!principal)return
 const Y=min((alta?NAVE:techo)-.7,y0+muelle+min(alto,2.9)+.06)
 if(mercado){
  if(n===2)losa(0,L,y0-.1,muelle+.1,.95,col('#e4e0d8'),'cemento')
  plano('zinc',[P(.1,Y,1.3),P(.1,Y+.3,.02),P(L-.1,Y+.3,.02),P(L-.1,Y,1.3)],col('#ffffff'),[0,0,0,1.3,L,1.3,L,0]);plano('zinc',[P(L-.1,Y-.02,1.3),P(L-.1,Y+.28,.02),P(.1,Y+.28,.02),P(.1,Y-.02,1.3)],col('#77756f'),[0,0,0,1.3,L,1.3,L,0])
  for(let j=0,k=max(1,round(L/13));j<k;j++)poner(j%2?'apl_'+(1+floor(q.azar*3)):'apl_4',(j+.5)*L/k,Y-.12,1.33,2.8,.55)
 }
 if(n===2)for(let j=0;j<=m;j++){const s=min(L-.16,max(.16,j*g));cara('cemento',col('#e4e0d8'),s-.16,s+.16,0,alta?NAVE:techo+.02,.03)}
}
function frente(c){
 const {n,q,L,A,E,vuelo,pisos,techo,antepecho,cara,poner,col,andenEn,cotas:{ANDEN,PISO1,PISO}}=c
 if(q.tipo==='bodega'){bodega({...c,alta:q.alta});return true}
 if(q.tipo==='bloque'||!n||L<2.4)return
 const y1=ANDEN+PISO1,w=E-A,vanos=max(1,round(w/3.7)),paso=w/vanos
 if(q.balcon&&paso>2.3){
  // El hueco es una sombra pintada detrás de la ventana; la baranda queda a ras del muro.
  const s=A+(floor(q.azar*vanos)+.5)*paso,m=min(paso/2-.16,1.6),t=col(q.abajo).multiplyScalar(.5),f=t.clone().multiplyScalar(.45)
  for(let k=1;k<pisos;k++){const y=y1+(k-1)*PISO;cara('panete',[t,f,f,t],s-m,s+m,y+.09,y+2.34,vuelo+.008);poner('bpl_b',s,y+.09,vuelo+.115,m*2,1.0)}
 }
 if(n<2)return
 if(q.ribete){
  const t=col(q.ribete),y=min(andenEn(.1),andenEn(L-.1));cara('panete',t,0,L,y-.25,ANDEN+.62,.016)
  for(const s of [0,L-.17])cara('panete',t,s,s+.17,ANDEN+.62,pisos>1?y1-.13:techo+antepecho,.016)
 }
 if(q.calado&&q.techo==='terraza'){const k=max(1,round(w/2.6)),g=w/k;for(let j=0;j<k;j++)poner('bpl_c',A+(j+.5)*g,techo+antepecho+.07,vuelo,g,.72)}
 if(q.bajante){const t=col('#d9dad5'),s=q.azar<.5?.1:L-.2;cara('solid',t,s,s+.1,andenEn(s)+.2,y1-.1,.07);if(pisos>1)cara('solid',t,s,s+.1,y1-.14,techo+antepecho,vuelo+.075)}
}
// Techo de las naves, y murales en culatas que dan a la calle o a un lote vacío.
function casa(c){
 const {b,n,T,q,ring,frentes,piso,altura,vecino,id,H}=c
 if(q.alta){subirNave(c);return true}
 if(n<2||q.azar>q.B.plana.mural)return
 const [a,g,e,k,W,h,f]=piezas.bpl_m,N=ring.length
 for(let i=0;i<N;i++){
  if(frentes.includes(i))continue
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%N],L=hypot(X-x,Z-z);if(L<5.4)continue
  const u=(X-x)/L,v=(Z-z)/L,s=L*.5,mx=x+u*s,mz=z+v*s;if(vecino(mx+v*.35,mz-u*.35,id)||vecino(mx+v*2.6,mz-u*2.6,id))continue
  const y=.35+min(.2,max(-1.5,altura(mx,mz)-piso)),P=(t,y)=>[x+u*t+v*.035,H(y),z+v*t-u*.035]
  b.face('carpinteria'+f,[P(s-W/2,y),P(s-W/2,y+h),P(s+W/2,y+h),P(s+W/2,y)],new T.Color('#ffffff'),[e,1-g,e,1-k,a,1-k,a,1-g]);return
 }
}
const base={...popular,familia:'-plana',vestir,frente,casa,fijas:{},calzadas:{local:[['pl_asfalto',6],['losas',4]],principal:[['pl_asfalto',1]]},plana:{ribete:{parte:.2,colores:['#2f6b5e','#8a4a44','#4f6f94']},balcon:.1,calado:.05,bajante:.15,mural:.5}}
const con=(b,d)=>({...b,...d,plana:{...b.plana,...d.plana}})
// Patio Bonito y Dindalito: verdes y azules con ribete oscuro, balcón metido con reja de telaraña,
// ladrillo delineado en blanco, bloque claro a la vista, garaje gris y comercio en media cuadra.
const planaPatio=con(base,{
 acabados:{1:[['obra',7],['pelado',2],['panete',2]],2:[['panete',30],['graniplast',8],['pl_bloqueClaro',11],['tolete',15],['quemado',5],['pl_delineado',6],['pintado',9],['juntaBlanca',4],['laja',4],['obra',12]],3:popular.acabados[3]},
 medianeras:[['pl_bloqueClaro',5],['bloque',4],['cemento',2]],
 claros:['#cdc0a2','#d9d3be','#c3d3ae','#b9cfb4','#d8cba6','#d8b48c','#c9c6ba'],vivos:['#a9bd94','#8bb09e','#5f8aa6','#c9a468','#bf8d68','#93b4be','#b07663'],parteViva:.48,
 puertas:['pl_p0','p4','p0','pl_p6','p5','pl_p0','pl_p4'],garajes:['gpl_0','gpl_5','g3','gpl_4','g1','gpl_0','g6','gpl_2'],rejas:['vpl_2','v0','vpl_3','v3','v1'],ventanales:['upl_0','u0','u2','upl_3','u1','upl_1','u4','u1'],ventanas:['s0','s3','spl_0','s1'],
 laminas:[['terraza',40],['eternit',36],['zinc',24]],cobertizo:.32,
 locales:[['t0',3],['tpl_0',1],['c0',4],['cpl_0',.7],['c2',2],['cpl_1',.7]],avisos:[0,1,'apl_0',5,8,4,'apl_3',6,3,10,12,7],
 fijas:{'Carrera 87C':'pl_asfalto','Calle 5B Sur':'pl_asfalto','Calle 42F Sur':'pl_asfalto'},
 andenes:[['anden',6],['cemento',3],['tablon',2.4],['damero',.6]],
 franjas:{parte:.24,juegos:[['#a24a46','#4c7358'],['#c2a24a','#45454a'],['#a24a46','#cfccc2','#4c7358']]},
 plana:{ribete:{parte:.42,colores:['#3a6660','#4a6f56','#4a637c','#84503e','#434c50']},balcon:.32,calado:.3,bajante:.12,mural:.35}})
// Alrededores de Corabastos: bodega con muelle y marquesina, y casa con depósito abajo.
const planaMercado=con(planaPatio,{
 bodegas:[['pl_bloqueClaro',2],['tolete',5],['cemento',2],['panete',2]],
 garajes:['gpl_4','gpl_7','gpl_0','gpl_4','gpl_6'],puertas:['pl_p3','pl_p0','p4','pl_p6'],
 locales:[['tpl_0',5],['c0',3],['c2',2],['cpl_0',1],['cpl_1',1],['t0',1]],avisos:['apl_0','apl_1','apl_2','a10','apl_3','a5','a7','apl_1','a8'],
 calzadas:{local:[['losas',4],['pl_asfalto',5]],principal:[['pl_asfalto',1]]},andenes:[['anden',5],['cemento',5],['tablon',.6]],
 plana:{mercado:true,mural:.6}})
// Tunjuelito, San Carlos, Fátima y San Benito: lotes anchos de los sesenta, uno o dos pisos, pañete
// pardo con ribete gris azul, portón blanco con luces arriba y sardinel rojo y blanco.
const planaTunjuelito=con(base,{
 acabados:{1:[['pelado',4],['obra',4],['panete',3]],2:[['panete',30],['graniplast',14],['tolete',24],['pl_naranja',7],['pintado',9],['tableta',5],['laja',4],['pelado',4],['obra',3]],3:popular.acabados[3]},
 claros:['#b9ab8c','#c7b996','#a99f88','#cfc6ae','#b0a692','#d3cbb8'],vivos:['#6b8fa8','#a8604e','#98a57e','#b69a7a','#6a8292','#a05a50'],parteViva:.3,
 puertas:['p0','pl_p3','pl_p6','p2','p1','pl_p1','p4'],garajes:['gpl_2','gpl_2','g0','gpl_7','g5','gpl_4','g1','g3'],rejas:['vpl_3','v0','v2','vpl_3','v1'],ventanales:['u3','u0','u1','upl_2','u2'],ventanas:['s1','s2','s0'],
 volado:{parte:.7,min:.38,max:.62},alero:.72,cobertizo:.18,laminas:[['terraza',22],['eternit',62],['zinc',16]],
 fijas:{'Carrera 12D':'pl_asfalto','Carrera 18B':'losas','Carrera 37':'pl_asfalto'},
 calzadas:{local:[['pl_asfalto',6],['losas',4]],principal:[['pl_asfalto',1]]},andenes:[['anden',8],['cemento',4],['tablon',1.2]],
 franjas:{parte:.6,juegos:[['#a24a46','#cfccc2'],['#a24a46','#cfccc2'],['#a24a46','#cfccc2','#4c7358']]},
 plana:{ribete:{parte:.4,colores:['#4a5462','#5b4a44','#3f5a6e','#7a3f38']},balcon:.05,calado:.06,bajante:.2,mural:.5}})
// La Coruña, Chircal y Arborizadora: casa pareja de dos pisos forrada en listón gris o ladrillo blanco,
// con recerco negro y puerta de tableros.
const planaCoruna=con(base,{
 acabados:{1:[['obra',4],['panete',4]],2:[['pl_listonGris',17],['pl_listonCrema',7],['pintado',15],['tolete',22],['laja',7],['panete',18],['mosaico',4],['pl_naranja',6]],3:[['pl_listonGris',4],['pl_blanco',2],['laja',2]]},
 pintado:['#e2e1dc','#dcdad2','#e2e1dc','#c9c6bc','#58a3ac','#c4745a'],vivos:['#5f9fa8','#6b8aa6','#bd9474','#8f9ca0'],parteViva:.28,claros:['#dcdad2','#c9c4b6','#b9b8b4','#d6cfba'],
 puertas:['pl_p1','pl_p1','p0','pl_p4','p4'],garajes:['g1','gpl_1','g5','g1','gpl_4','gpl_2'],rejas:['vpl_3','v0','vpl_0','v1'],ventanales:['upl_2','u3','u0','upl_2','u1'],ventanas:['spl_1','s1','s2'],
 recercos:{parte:.55,colores:['#2b2c2f','#34363a','#e6e0d2']},volado:{parte:.55,min:.3,max:.5},alero:.75,
 fijas:{'Calle 58G Sur':'pl_asfalto'},calzadas:{local:[['pl_asfalto',6],['losas',3]],principal:[['pl_asfalto',1]]},andenes:[['anden',8],['cemento',3],['tablon',1],['baldosa',.4]],
 franjas:{...popular.franjas,parte:.12},plana:{ribete:{parte:.2,colores:['#2b2c2f','#3c4a50']},balcon:.03,calado:.04,bajante:.45,mural:.4}})
// Engativá y Villas del Dorado: tres y cuatro pisos en listón crema y piedra, vidrio azul espejado, reja
// blanca de laberinto y los contadores enjaulados junto a la puerta.
const planaEngativa=con(base,{
 acabados:{1:[['obra',7],['panete',3]],2:[['pl_listonCrema',15],['pl_piedra',7],['tolete',18],['panete',20],['graniplast',11],['obra',8],['juntaBlanca',6],['mosaico',5],['baldosa',3],['laja',4]],3:[['pl_listonCrema',4],['tableta',2],['pl_piedra',2],['laja',2]]},
 claros:['#d8cdb4','#cfc6b8','#d9c8bc','#c4bba8','#dcd8cc'],vivos:['#c99a6a','#b9785c','#9fb0a4','#d0a098','#c7a85e'],parteViva:.25,
 puertas:['p0','pl_p4','p6','p1','pl_p0','p4'],garajes:['gpl_1','gpl_6','g1','gpl_1','g7','g3','gpl_0'],rejas:['vpl_1','v3','vpl_1','v0','v1'],ventanales:['upl_1','u1','u4','upl_1','u0','upl_2'],ventanas:['s3','s1','s3','spl_1'],
 volado:{parte:.94,min:.5,max:.8},laminas:[['terraza',48],['eternit',38],['zinc',14]],
 fijas:{'Carrera 112A':'pl_asfalto'},calzadas:{local:[['pl_asfalto',6],['losas',4]],principal:[['pl_asfalto',1]]},andenes:[['anden',6],['cemento',4],['tablon',1.5],['baldosa',.6]],
 franjas:{parte:.45,juegos:[['#a24a46','#cfccc2','#4c7358'],['#a24a46','#cfccc2'],['#c2a24a','#45454a']]},
 plana:{ribete:{parte:.12,colores:['#7a4a3c','#5b6a70','#8a5a5a']},balcon:.08,calado:.05,bajante:.2,mural:.4}})
// Rincón, Aures, La Gaitana y Lisboa: calles de cinco metros entre muros de ladrillo, primer piso en
// cemento o piedra, enchape blanco, marcos verdes o negros con reja de rombo y bajantes a la vista.
const planaSuba=con(base,{
 acabados:{1:[['obra',8],['pelado',1],['panete',1]],2:[['tolete',26],['pl_naranja',18],['quemado',5],['panete',18],['graniplast',9],['pl_blanco',5],['obra',14],['pl_piedra',3],['juntaBlanca',4]],3:[['pl_blanco',3],['pl_naranja',4],['tolete',4],['laja',2]]},
 medianeras:[['bloque',6],['pl_bloqueClaro',3],['cemento',2],['tolete',2]],
 claros:['#d6cba8','#cdc8b8','#c9c2a6','#b9bda6','#dcd6c4'],vivos:['#a9b070','#a8503f','#bd8f5e','#7f9f8c','#8f4a52'],parteViva:.27,
 puertas:['pl_p5','pl_p2','pl_p4','p0','p3','pl_p6'],garajes:['gpl_3','gpl_5','g6','gpl_1','g2','gpl_3','g5'],rejas:['vpl_0','v1','v0','vpl_3','vpl_0'],ventanales:['upl_4','upl_2','u1','u2','upl_1','upl_2','u0','u1'],ventanas:['spl_1','s2','s1','s3'],
 volado:{parte:.92,min:.45,max:.7},placas:[['blanca',5],['canto',3],['muro',3],['gris',4]],
 fijas:{'Calle 131':'losas','Calle 128C':'losas','Calle 132 Bis':'losas','Calle 134':'losas'},calzadas:{local:[['losas',8],['pl_asfalto',2]],principal:[['pl_asfalto',2],['losas',1]]},
 andenes:[['anden',5],['cemento',5],['pl_guijarro',1.2],['tablon',1.4]],franjas:{...popular.franjas,parte:.08},
 plana:{ribete:{parte:.24,colores:['#3f5f50','#3c5247','#6a5242','#74464a','#4a4e50']},balcon:.16,calado:.04,bajante:.5,mural:.45}})
// Santa Librada, La Aurora y La Marichuela: azul con recerco rosado, ladrillo barnizado de rojo con
// ventana crema de cuadritos, ocres y andén de tablón rojo sobre calle de losas.
const planaLibrada=con(base,{
 acabados:{1:[['obra',7],['pelado',2],['panete',3]],2:[['pl_rojo',15],['panete',34],['tolete',19],['pintado',13],['graniplast',5],['obra',10],['pl_naranja',4]],3:popular.acabados[3]},
 pintado:['#a05a4e','#b59c6c','#965046','#bda678','#6883a0','#c9bfa6'],
 claros:['#d8cba6','#c9b98e','#d6cfba','#d9bf94'],vivos:['#56789f','#6a8fb5','#c19c5a','#a85a4b','#6f9f98','#bd8369','#56789f'],parteViva:.6,
 puertas:['pl_p6','p3','pl_p6','p1','p0','pl_p3'],garajes:['gpl_2','g1','g5','g4','g0','gpl_5'],rejas:['vpl_2','vpl_2','v0','v2','v1'],ventanales:['upl_3','upl_3','u0','u1','u3'],ventanas:['spl_0','s0','s1'],
 recercos:{parte:.45,colores:['#b57f7c','#c9b46a','#e0d8c0','#4f6f94']},volado:{parte:.8,min:.4,max:.62},
 fijas:{'Calle 73C Sur':'losas'},calzadas:{local:[['losas',8],['pl_asfalto',2]],principal:[['losas',1],['pl_asfalto',2]]},
 andenes:[['tablon',6],['anden',5],['cemento',3],['damero',.8]],franjas:{...popular.franjas,parte:.3},
 plana:{ribete:{parte:.34,colores:['#b08886','#84524a','#566f8c','#bfa36c','#7a6350']},balcon:.1,calado:.08,bajante:.15,mural:.6}})
export const recetas={planaPatio,planaMercado,planaTunjuelito,planaCoruna,planaEngativa,planaSuba,planaLibrada}
