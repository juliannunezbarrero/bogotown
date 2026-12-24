// Hitos de Kennedy y el occidente: bibliotecas El Tunal y El Tintal, Monumento a las Banderas
// y Universidad Distrital, sede Bosa Porvenir.
// Plantas de Construcción (Catastro), OSM y aéreas; fachadas de fotos. Las piezas están en hitosOccidentePiezas.js.
import {marco,registro,celdaDe,enCaja,redondo,rect,BRI,CON} from './hitosOccidentePiezas.js'
import {altura} from './relieve.js'
const {max,min,hypot,ceil,sin,cos,PI,abs,round}=Math

const ladrillo='#c27554',junta='#7d4431',concreto='#bdb9ad',piso='#a9988c',vidrio=0x3d4c55,gris='#8f928c',blanco='#e9eae5',negro='#24282a',acero='#c9cccb',letra='#ebece7',teja='#a3563c'

// Escudo de Bogotá: campo azul, centro de oro y águila negra. s es su eje.
function escudo(f,s,y,a,d){
 const q=(c,p,D)=>f.b.face('solid',p.map(([u,v])=>f.Q(s+u*a,y+v*a,d+D)),c)
 q('#27477f',[[-.38,.2],[.38,.2],[.38,1],[-.38,1]],0);q('#27477f',[[-.38,.2],[0,0],[.38,.2]],0)
 q('#e3b93a',[[-.27,.27],[.27,.27],[.27,.9],[-.27,.9]],.01);q('#e3b93a',[[-.27,.27],[0,.12],[.27,.27]],.01)
 q('#17191a',[[-.05,.24],[.05,.24],[.09,.72],[-.09,.72]],.02)
 for(const k of [-1,1])q('#17191a',k>0?[[.05,.45],[.21,.36],[.24,.78],[.07,.68]]:[[-.05,.45],[-.07,.68],[-.24,.78],[-.21,.36]],.02)
 q('#17191a',[[-.05,.7],[.05,.7],[.03,.84],[-.03,.84]],.02)
}
// Emblema de BibloRed: libro abierto visto de frente, con las hojas en línea y el lomo al centro.
function libro(f,s,y,a,d,c){
 for(const k of [-1,1])for(const p of [[[0,0],[-.47,.24],[-.47,.8],[-.36,.74],[0,.36]],[[-.36,.74],[-.32,.98],[0,.5]],[[-.2,.76],[-.12,1.02],[0,.66]]])for(let i=1;i<p.length;i++){
  const [A,B]=[p[i-1],p[i]],l=hypot(B[0]-A[0],B[1]-A[1]),u=-(B[1]-A[1])/l*.032,v=(B[0]-A[0])/l*.032
  const q=[[A[0]-u,A[1]-v],[B[0]-u,B[1]-v],[B[0]+u,B[1]+v],[A[0]+u,A[1]+v]].map(([x,z])=>f.Q(s-k*x*a,y+z*a,d));f.b.face('solid',k>0?q.reverse():q,c)
 }
 f.letrero('BIBLORED',s,y-.3*a,.17*a,d,c,{mayor:1,fino:.12})
}
const hiladas=(f,y0,y1,s=0,w=f.L)=>{for(let y=1.35;y<y1-.25;y+=1.35)if(y>y0)f.pa('solid',junta,s,y,w,.05,.012)}

// ---------- Biblioteca Pública Gabriel García Márquez, El Tunal ----------
// u va del oriente (0) al occidente (-45) y v de norte a sur, desde la esquina nororiental de la huella.
export const TUNAL=marco(-2303.4,14207.6,.8833,-.4689)
const predioTunal=2215364102,bajo=6.9,alto=10.6
export const cuerposTunal={
 auditorio:[-27,-14,-15.9,.1],cubo:[-45,-27,0,12],norte:[-27,-9.5,0,17.1],ala:[-40,-30.5,17.1,77],nave:[-30.5,-9.5,17.1,73],
 oriente:[-9.5,0,0,33],fondo:[-9.5,-3.2,33,57.5],oriente2:[-9.5,0,57.5,90],corredor:[-17,-9.5,73,90],sur:[-30,-14,90,117],sur2:[-14,-7,90,111.5]
}
// Fuentes de la plaza oriental, como están en la cartografía del parque.
const fuentesTunal=[[[-2279.9,14230.6],[-2289.8,14235.7],[-2293.4,14228.6],[-2283.5,14223.6]],[[-2274.4,14263.7],[-2278.4,14256.5],[-2274,14254.1]],[[-2269.6,14261.2],[-2269,14251.4],[-2265.1,14258.9]]].map(r=>r.map(TUNAL.local))
const bancasTunal=[[2.6,56],[2.6,53.8],[4,55],[5.6,56.4],[4,30.4],[2.6,31.4],[5.4,31.6],[3.4,28.6],[-46.6,3],[-46.6,5],[-46.6,7],[-47.8,16],[-47.8,18.2]]
const postesTunal=[[12,30],[12,48],[12,64],[-47,10.6],[-34,88],[-44,100],[-20,-22]]
// Gradas: rellano de arriba [u0,u1,v0,v1], hacia dónde bajan [du,dv] y dónde queda el suelo de abajo.
const gradasTunal=[[-28.4,-27,13.8,17,-1,0,[-33,15]],[-18.4,-17,73.2,89.8,-1,0,[-22,82]],[-37,-33.4,77,78.2,0,1,[-35,81]]]
const cotaTunal=()=>max(altura(...TUNAL.p(3,45)),altura(...TUNAL.p(-33,15)),altura(...TUNAL.p(-20,82)))+.24

function luminaria(k,u,v){
 k.poste('solid',negro,[u,v,0],[u,v,6],.085,6,.05)
 if(k.n<2)return
 k.poste('solid',negro,[u-.9,v,4.7],[u,v,4.45],.05,4);k.poste('solid',negro,[u,v,4.45],[u+.9,v,4.7],.05,4)
 for(const s of [-.7,.7])k.mueble('solid','#d9dbd8',u+s,v,.5,.2,4.62,.07)
}
// Cajón de quiebrasoles: fondo oscuro, lamas inclinadas de concreto y parales dobles.
function quiebrasoles(k,f,s,y,w,a,lamas,paso){
 const {n}=k
 f.pa('solid','#2b3032',s,y,w,a,.02)
 if(!n)return f.pa('solid','#7f827c',s,y+a*.1,w,a*.8,.04)
 const N=n===2?lamas:round(lamas/2),p=a/N,c='#a3a59c'
 for(let i=0;i<N;i++){
  const y0=y+p*i+p*.1,y1=y0+p*.62
  k.b.face('solid',[f.Q(s,y0,.42),f.Q(s+w,y0,.42),f.Q(s+w,y1,.2),f.Q(s,y1,.2)],c)
  k.b.face('solid',[f.Q(s,y1,.2),f.Q(s+w,y1,.2),f.Q(s+w,y1,.03),f.Q(s,y1,.03)],c)
 }
 for(let u=s;u<=s+w+.01;u+=w/round(w/paso))f.saliente('solid',c,min(s+w-.28,max(s,u-.14)),y,.28,a,.46)
}
function* bibliotecaTunal(k){
 const {n,cara,prisma,tapa}=k,C=cuerposTunal,H=bajo
 const muro=(f,y1,h=[],s0=0,s1=f.L)=>{f.muro(BRI,ladrillo,-2.6,y1,h,s0,s1);if(n===2){let s=s0;for(const [a,,w] of [...h,[s1,0,0]].sort((p,q)=>p[0]-q[0])){hiladas(f,0,y1,s,a-s);s=a+w}}}
 // Auditorio: caja ciega de ladrillo; en la cara norte, el nombre sobre una banca corrida.
 prisma(rect(...C.auditorio),-2.6,H,BRI,ladrillo,teja,f=>{muro(f,H);return true})
 let f=cara([C.auditorio[1],C.auditorio[2]],[C.auditorio[0],C.auditorio[2]])
 f.saliente(BRI,ladrillo,1,-1.6,f.L-2,2.05,.6)
 if(n){
  if(n===2){f.letrero('BIBLIOTECA PÚBLICA',f.L/2,4.5,.52,.06,acero);f.letrero('GABRIEL GARCÍA MÁRQUEZ',f.L/2,3.75,.4,.06,acero);escudo({...f,b:k.b},1.6,4,1,.05)}
  f=cara([C.auditorio[0],C.auditorio[2]],[C.auditorio[0],0]);f.pa('steel','#7b8386',2.2,-.2,1.1,2.3,.04)
 }
 yield
 // Cubo noroccidental, con sus dos ventanales y el tragaluz cilíndrico.
 f=cara([-27,0],[-45,0]);muro(f,H,[[5.2,1.1,5.2,4.5]]);f.vidriera(5.2,1.1,5.2,4.5,-.25,1.3,.9)
 f=cara([-45,0],[-45,12]);muro(f,H)
 if(n===2){f.letrero('BIBLIOTECA PÚBLICA',7.4,3.75,.5,.06,letra);f.letrero('GABRIEL GARCÍA MÁRQUEZ',7.4,3.05,.38,.06,letra)}
 f=cara([-45,12],[-27,12]);muro(f,H,[[3.6,.9,4.6,4.8]]);f.pa(CON,concreto,3.6,0,4.6,.9,.03);f.vidriera(3.6,.9,4.6,4.8,-.25,1.15,.95)
 tapa(rect(...C.cubo),H,'solid','#8c8f88')
 k.barra('solid',blanco,[-40.4,6,H],[-40.4,6,H+1.1],2.2,n===2?14:8);tapa(redondo(-40.4,6,2.2,n===2?14:8),H+1.1,'solid','#6d7b80')
 // Entrada occidental: puertas entre el cubo y el ala, bajo un dintel de ladrillo.
 f=cara([-27,12],[-27,17.1]);muro(f,H,[[.35,0,4.4,5.2]]);f.vidriera(.35,0,4.4,5.2,-.3,1.47,1.05);f.puerta(1.4,0,2.3,2.3,-.18)
 f.saliente('solid',blanco,1.2,2.35,2.7,.2,.5,-.3)
 tapa(rect(...C.norte),H,'solid','#8c8f88')
 yield
 // Ala occidental: torres de ladrillo en las esquinas y una pantalla de quiebrasoles de 48 m.
 f=cara([-40,17.1],[-40,77]);muro(f,alto,[[5.6,.5,48.6,8.8]]);quiebrasoles(k,f,5.6,.5,48.6,8.8,15,6.08)
 f=cara([-30.5,17.1],[-40,17.1]);muro(f,alto,[[3.2,3,3.1,6.5]]);f.pa(CON,concreto,3.2,9.5,3.1,1.1,.02);f.vidriera(3.2,3,3.1,6.5,-.2,1.5,1.1);f.saliente(CON,concreto,3,2.3,3.5,.7,.7)
 yield
 f=cara([-40,77],[-30.5,77]);muro(f,alto,[[3.2,-2.6,3.1,12]]);f.pa(CON,concreto,3.2,-2.6,3.1,2.6,-.2);f.vidriera(3.2,3,3.1,6.4,-.3,1.55,1.1);f.puerta(3.4,0,2.7,2.3,-.25);f.pa(CON,concreto,3.2,2.3,3.1,.7,-.2)
 f.saliente(CON,concreto,2.9,2.4,3.7,.55,.9,-.25);f.pa(CON,concreto,3.2,9.4,3.1,1.2,.02)
 // Rellanos de la escalera que se ve por el vidrio.
 if(n===2)for(const y of [5.2,7.4])f.pa('solid','#dedfd9',3.25,y,3,.28,-.2)
 muro(cara([-30.5,77],[-30.5,73]),alto)
 tapa(rect(...C.ala),alto,'solid','#9b9c96')
 yield
 // Nave central: vidrio en lo alto, alero blanco y claraboya en arco.
 f=cara([-30.5,73],[-9.5,73])
 f.pa(CON,concreto,0,-2.6,f.L,3.1);f.vidriera(0,.5,f.L,2.4,.02,1.6,1.2);f.pa('solid','#a9adab',0,2.9,f.L,1.3,.03);f.vidriera(0,4.2,f.L,3,.02,1.75,1);f.pa(CON,concreto,0,7.2,f.L,1.4,.03)
 const N=[-28.6,-6,3.4,71.4]
 const nave=rect(...N);nave.push(nave[0])
 for(let i=0;i<4;i++){
  const g=cara(nave[i],nave[i+1]),y=i===2?H:i===0?8.6:alto
  g.vidriera(0,y,g.L,11.9-y,0,2,1.3)
  if(n===2)for(let s=0;s<=g.L;s+=g.L/round(g.L/6))g.saliente('solid',blanco,min(g.L-.3,s),y,.3,11.9-y,.22)
  if(n)g.pa('solid','#8b9294',0,11,g.L,.85,.09)
 }
 yield
 const A=[-31.6,-1.8,.3,74.2]
 prisma(rect(...A),11.9,12.25,'solid',blanco,'#dde2dc');tapa(rect(...A),11.9,'solid','#d9dbd5',true)
 const K=n===2?10:n?6:4,arco=t=>[-28+t*23.5,12.25+1.75*(1-(2*t-1)**2)],luz=t=>t>.24&&t<.76
 for(let i=0;i<K;i++){
  const [u0,y0]=arco(i/K),[u1,y1]=arco((i+1)/K),t=(i+.5)/K
  for(const [v0,v1,cristal] of [[3,14,0],[14,23.5,1],[23.5,37,0],[37,62,1],[62,71.5,0]]){
   const c=cristal&&luz(t),q=[k.P(u0,v1,y0),k.P(u1,v1,y1),k.P(u1,v0,y1),k.P(u0,v0,y0)]
   if(c)b9(k,q);else k.b.face('solid',q,i%2?'#d7ddd6':'#dfe4dd')
   if(c&&n===2)for(let v=v0;v<=v1;v+=(v1-v0)/round((v1-v0)/2.4))k.b.rod('solid',blanco,k.P(u0,v,y0+.06),k.P(u1,v,y1+.06),.05,.05,4)
  }
  k.b.face('glass',[k.P(u0,71.5,12.25),k.P(u1,71.5,12.25),k.P(u1,71.5,y1),k.P(u0,71.5,y0)].filter((p,j,r)=>hypot(...p.map((x,z)=>x-r[(j+3)%4][z]))>.02),0x4a585f)
  k.b.face('glass',[k.P(u1,3,12.25),k.P(u0,3,12.25),k.P(u0,3,y0),k.P(u1,3,y1)].filter((p,j,r)=>hypot(...p.map((x,z)=>x-r[(j+3)%4][z]))>.02),0x4a585f)
 }
 yield
 // Fachada oriental: franja alta de cajones, portal hundido, nombre y puerta sur.
 f=cara([0,90],[0,0])
 const S=v=>90-v,franja=[1.5,6.35,87,2.1]
 f.muro(BRI,ladrillo,-2.6,6.35,[[2,0,21.5,4.9],[S(57.5),-2.6,24.5,7.5]]);f.pa(BRI,ladrillo,0,8.45,90,alto-8.45);f.pa(BRI,ladrillo,0,6.35,1.5,2.1);f.pa(BRI,ladrillo,88.5,6.35,1.5,2.1)
 f.pa('solid','#23282a',...franja,-.6)
 for(let i=0;i<14;i++){
  const s=1.5+i*87/14,w=87/14
  f.pa('solid',gris,s,6.35,.32,2.1,.03);f.pa('solid',gris,s+w-.32,6.35,.32,2.1,.03)
  if(!n)continue
  f.saliente('solid','#9fa29b',s+.32,6.35,w-.64,.26,.03,-.6);f.pa('solid','#9fa29b',s+.32,8.2,w-.64,.25,.03)
  if(n===2){f.saliente('solid','#8a8d86',s+.32,7.2,w-.64,.16,-.05,-.6);f.pa('solid','#9fa29b',s+w/2-.09,6.35,.18,2.1,-.05)}
  if(i===6)yield
 }
 if(n===2){hiladas(f,0,6.3,23.5,9);hiladas(f,0,6.3,57,33);f.pa('solid',junta,0,9.6,90,.05,.012)}
 // Portal: 24,5 m de ancho y 3,2 de fondo, con marco de concreto alrededor de las puertas.
 f.vano(BRI,ladrillo,S(57.5),-2.6,24.5,7.5,3.2,'#4a342b')
 k.b.face('solid',[f.Q(S(57.5),0,-3.2),f.Q(S(57.5),0,.02),f.Q(S(33),0,.02),f.Q(S(33),0,-3.2)],'#a86c56')
 f.pa(BRI,ladrillo,S(57.5),-2.6,24.5,2.6,.02)
 f.vidriera(S(57.5),0,24.5,4.9,-3.15,1.75,.98)
 f.saliente(CON,concreto,S(57.5)+5.5,0,3.2,3.5,-2.5,-3.1);f.saliente(CON,concreto,S(57.5)+16,0,3.2,3.5,-2.5,-3.1);f.saliente(CON,concreto,S(57.5)+8.7,2.55,7.3,.95,-2.5,-3.1)
 f.puerta(S(57.5)+8.7,0,7.3,2.5,-2.9,6)
 yield
 // Costado sur de la fachada: puerta secundaria, muro de concreto y vidrios altos.
 f.vano(BRI,ladrillo,2,0,21.5,4.9,.35);f.pa(CON,concreto,2,0,17,2.6,-.3);f.vidriera(2,2.6,17,2.3,-.32,1.9,1.15);f.vidriera(19,0,4.5,4.9,-.3,1.5,1.2);f.puerta(20.4,0,1.7,2.3,-.2);f.saliente(CON,'#cfcdc4',19.9,2.45,2.8,.55,.7,-.3)
 if(n){
  if(n===2){f.letrero('BIBLIOTECA PÚBLICA',28,2.75,.5,.07,acero);f.letrero('GABRIEL GARCÍA MÁRQUEZ',28,2.02,.4,.07,acero);escudo({...f,b:k.b},24.5,2.1,.85,.05);libro({...f,b:k.b},31.8,2.2,.75,.04,'#5b3325')}
  if(n===2)libro({...f,b:k.b},S(31.6),1.5,.7,.05,'#c9b99a');f.saliente('steel','#b9bcba',25.6,.15,4.6,.3,.12)
 }
 muro(cara([0,0],[-9.5,0]),alto);muro(cara([-9.5,90],[0,90]),alto)
 f=cara([-9.5,0],[-14,0]);muro(f,H)
 muro(cara([-9.5,0],[-9.5,3.4]),alto,[],0,3.4)
 tapa(rect(-9.5,0,0,90),alto,'solid','#a8a79d')
 yield
 // Frente a la plaza sur: planta baja vidriada bajo una rejilla y dos pisos de concreto retrocedidos.
 f=cara([-9.5,73],[-9.5,90])
 f.pa(CON,concreto,0,4.1,11.5,5.2);f.pa(BRI,ladrillo,11.5,4.1,5.5,6.5);f.pa(BRI,ladrillo,0,9.3,11.5,1.3)
 for(let i=0;i<3;i++){f.vidriera(.5+i*3.7,7,3.1,2,.03,3,1);f.vidriera(.5+i*3.7,4.5,3.1,1.2,.03,3,1.2)}
 f=cara([-17,73],[-17,90]);f.pa(CON,concreto,0,-2.6,17,6.7)
 for(let i=0;i<3;i++)f.vidriera(.5+i*5.5,.55,5,2.6,.03,1.65,.9)
 f.puerta(7.4,0,2.2,2.5,.12);f.saliente('solid','#8d918c',0,3.7,17,.16,1.1)
 tapa(rect(...C.corredor),4.1,'solid','#77797a')
 // Bloque sur, con el acceso rehundido en su esquina.
 f=cara([-17,90],[-30,90]);muro(f,H,[[1.2,0,5.2,4]]);f.vano(BRI,ladrillo,1.2,0,5.2,4,1.4);f.vidriera(1.2,0,5.2,4,-1.3,1.3,1);f.puerta(2.8,0,2,2.4,-1.2)
 f=cara([-30,90],[-30,117]);muro(f,H,[[17.5,.4,8.5,4]]);f.vano(CON,concreto,17.5,.4,8.5,4,.7);f.pa('solid','#4a5154',17.5,.4,8.5,4,-.65);f.pa(CON,concreto,0,-2.6,17.5,3,.03)
 if(n){for(const y of [1.2,2,2.8])f.saliente('solid',gris,17.6,y,8.3,.12,-.15,-.6);if(n===2)escudo({...f,b:k.b},7.5,3.1,1.1,.05)}
 for(const [a,c] of [[[-30,117],[-14,117]],[[-14,117],[-14,111.5]],[[-14,111.5],[-7,111.5]],[[-7,111.5],[-7,90]]]){
  f=cara(a,c);const h=f.L>12?[[f.L/2-3,1.6,6,1.7]]:[];muro(f,H,h);if(h.length)f.vidriera(...h[0],-.2,1.5,1.7)
 }
 tapa(rect(...C.sur),H,'solid','#8c8f88');tapa(rect(...C.sur2),H,'solid','#8c8f88')
 k.barra('solid',blanco,[-23,99,H],[-23,99,H+1.1],3.3,n===2?16:8);tapa(redondo(-23,99,3.3,n===2?16:8),H+1.1,'solid','#7c898e')
 yield
}
const b9=(k,q)=>k.b.face('glass',q,0x4a5b64)
function* plazasTunal(k){
 const {n}=k
 // Oriente, norte y sur en tableta de ladrillo con cintas de concreto.
 for(const r of [[0,24,24,70],[-30,12,-30,-15.9],[-14,12,-15.9,24],[-52,-31.6,12.2,17],[-48,-30,77,117],[-30,-18.6,78,90]])k.piso(...r,piso)
 k.piso(-40,-30.5,77,78.5,piso);yield
 for(const u of [8,16])k.piso(u,u+.6,24,70,'#c9c6bc','paving',.212,9)
 for(const v of [33,46,57.5])k.piso(0,24,v,v+.6,'#c9c6bc','paving',.213,9)
 k.piso(-48,-30,103,103.5,'#c9c6bc','paving',.212,9)
 yield
 // Gradas: bajan del nivel de las puertas al de la plaza.
 for(const g of gradasTunal){
  const [u0,u1,v0,v1,du,dv,ref]=g,a=altura(...TUNAL.p(...ref))+.2-k.base,N=min(9,max(1,ceil(-a/.16))),H=-a/N
  for(let i=0;i<N;i++){
   const e=i*.36,w=u1-u0+abs(du)*e,l=v1-v0+abs(dv)*e
   k.caja('pavers',i%2?'#97877c':piso,(u0+u1+du*e)/2,(v0+v1+dv*e)/2,w,l,a-.4,(N-i)*H+.4-.002*(i+1))
  }
 }
 // Rampa al lado norte de la entrada occidental.
 {const a=altura(...TUNAL.p(-34,13))+.2-k.base,q=(u,v,y)=>k.P(u,v,y)
  k.b.face('pavers',[q(-34,13.8,a+.01),q(-28.4,13.8,.01),q(-28.4,12.1,.01),q(-34,12.1,a+.01)],piso,[0,.7,2.4,.7,2.4,0,0,0])
  k.b.face(BRI,[q(-34,13.8,a-.4),q(-28.4,13.8,a-.4),q(-28.4,13.8,.01),q(-34,13.8,a+.01)],ladrillo)
  k.b.face('pavers',[q(-28.4,13.8,.01),q(-27,13.8,.01),q(-27,12.1,.01),q(-28.4,12.1,.01)],piso)}
 yield
 // Fuentes: brocal de concreto y agua adentro.
 for(const r of fuentesTunal){
  const c=[0,1].map(i=>r.reduce((s,p)=>s+p[i],0)/r.length),d=r.map(([u,v])=>{const l=hypot(u-c[0],v-c[1]);return [u-(u-c[0])/l*.75,v-(v-c[1])/l*.75]})
  const signo=r.reduce((s,[a,b],i)=>{const [e,f]=r[(i+1)%r.length];return s+a*f-e*b},0)>0
  for(let i=0;i<r.length;i++){
   const j=(i+1)%r.length,z=signo?[j,i]:[i,j],[A,B]=z.map(q=>r[q]),[D,E]=z.map(q=>d[q])
   k.b.face('cement',[k.S(...A,.1),k.S(...B,.1),k.S(...B,.62),k.S(...A,.62)],concreto)
   k.b.face('cement',[k.S(...A,.62),k.S(...B,.62),k.S(...E,.62),k.S(...D,.62)],'#d2cfc6')
   k.b.face('cement',[k.S(...E,.2),k.S(...D,.2),k.S(...D,.62),k.S(...E,.62)],concreto)
  }
  k.tapa(d,.44,k.agua?'estanque':'solid',k.agua?'#a9b9a4':'#75836f',false,k.S)
  if(n===2)for(let i=0;i<r.length;i++){
   const [u,v]=d[i],a=[u+(c[0]-u)*.15,v+(c[1]-v)*.15],e=[u+(c[0]-u)*.75,v+(c[1]-v)*.75]
   for(let t=0;t<5;t++){const p=x=>[a[0]+(e[0]-a[0])*x,a[1]+(e[1]-a[1])*x,.5+3.4*x*(1-x)];k.poste('solid','#e4edf0',p(t/5),p((t+1)/5),.022,3)}
  }
 }
 yield
 if(!n)return
 for(const [u,v] of bancasTunal)k.mueble('cement','#c5c1b6',u,v,.75,.75,.2,.5)
 for(const [u,v] of postesTunal)luminaria(k,u,v)
 yield
}

// ---------- Biblioteca Pública El Tintal, Manuel Zapata Olivella (antigua planta de basuras) ----------
// u sigue la fachada larga de occidente a oriente y v sale hacia el sur; la plaza queda en v negativo.
export const TINTAL=marco(-8392.3,8532.3,.8805,.474)
const claro='#e6e6e0',sombra='#a9aaa5',lateral='#c9cac4',fondoTintal=-27.3,altoTintal=11.4,tableroTintal=4.7,rampaTintal=[49.2,59.8,-101,-39.5]
export const cuerposTintal={nave:[0,101,fondoTintal,0],enlace:[45,59,-29.5,fondoTintal],vestibulo:[38.5,63.5,-39.5,-29.3],lucernario:[63.5,66,-39.5,-29.3]}
const palmasTintal=[[2.6,-122.2],[12.5,-129.9],[19.8,-137.3],[19.1,-111.3],[28.2,-116.4],[38.3,-121.6],[48,-127.5],[23.7,-93.7],[33.5,-96.5],[44,-99.5],[66.2,-114.2],[76.9,-118.3],[86.5,-121.9],[70.7,-100.9],[82.4,-103.1],[92.1,-106.3],[16,-51.6],[27.6,-50.9],[25.9,-43.4],[38.3,-50.4],[21.6,-67.5],[32,-68.2],[42.5,-68],[36,-76.5],[44,-78],[84,-74.5],[94.5,-74.5],[70.5,-58.6],[81,-58.4],[91,-58],[75.5,-42.6]]
const plazaTintal=[[-4.8,-45.1],[-6.2,-70.6],[1.6,-71],[4.7,-99.2],[-1.2,-122.2],[2.6,-141.5],[93.5,-138.7],[98.7,-135.1],[104,-80],[105,-52.8],[88,-41],[88,-27.4],[17.3,-27.4],[17.3,-45.1]]
const bancasTintal=[[29.5,-86.5],[84.5,-97.5],[80,-66.5],[82,-51]].flatMap(([u,v])=>[[-2.5,1.6],[0,1.6],[2.5,1.6],[-2.9,-1.4],[-.4,-1.4],[2.1,-1.4]].map(([a,b])=>[u+a,v+b]))
const cajasTintal=[[54.5,-86],[54.3,-68.4],[54,-50.6]]
const postesTintal=[[48.3,-62],[60.7,-70],[12,-84],[70,-84],[100,-96],[8,-60],[90,-46]]
const cotaTintal=()=>max(altura(...TINTAL.p(14,-30)),altura(...TINTAL.p(80,-30)))+.25
const pieRampa=()=>altura(...TINTAL.p(54.5,-101))+.2-cotaTintal()
// La rampa es maciza hasta v=-78; de ahí al vestíbulo es un puente sobre tres pilas y se pasa por debajo.
const abierta=-78,pilasRampa=[-73,-61,-49]
const nivelRampa=v=>{const a=pieRampa();return a+(tableroTintal-a)*min(1,(v+101)/61.5)}
// Concha de concreto: frente recto que se recoge en curva hasta el muro.
function concha(k,f,s,w){
 const {n,b}=k,N=n===2?6:n?3:2,p=[[1.9,11.9],[1.9,9.5]]
 for(let i=1;i<=N;i++){const t=i/N*PI/2;p.push([1.9*cos(t),9.5-3.4*sin(t)])}
 for(let i=1;i<p.length;i++){
  const [d,y]=p[i-1],[e,z]=p[i];b.face(CON,[f.Q(s,z,e),f.Q(s+w,z,e),f.Q(s+w,y,d),f.Q(s,y,d)],claro,[0,z/3,w/3,z/3,w/3,y/3,0,y/3])
  b.face('solid',[f.Q(s,y,0),f.Q(s,z,0),f.Q(s,z,e),f.Q(s,y,d)].slice(0,e<.01?2:4).concat(e<.01?[f.Q(s,y,d)]:[]),lateral)
  b.face('solid',[f.Q(s+w,y,d),f.Q(s+w,z,e),f.Q(s+w,z,0),f.Q(s+w,y,0)].filter((_,j)=>e>.01||j!==1),lateral)
 }
 b.face(CON,[f.Q(s,11.9,1.9),f.Q(s+w,11.9,1.9),f.Q(s+w,11.9,0),f.Q(s,11.9,0)],'#c9c9c3')
 if(n)f.pa('solid','#6f726f',s,11.86,w,.1,1.93)
}
// Lucarna en diente de sierra: vidrio parado al occidente y lámina que baja al oriente.
function lucarna(k,u){
 const y=altoTintal+.15,v0=-19.6,v1=-8.2,q=(a,e,h)=>k.P(u+a,e,y+h),c='#cfe0d6'
 k.b.face('glass',[q(.1,v0,0),q(.1,v1,0),q(.5,v1-.9,3.1),q(.5,v0+.9,3.1)],0x4e6068,[3,-1024,4,-1024,4,-1023,3,-1023])
 k.b.face('solid',[q(.5,v0+.9,3.1),q(.5,v1-.9,3.1),q(3.1,v1-.9,3.2),q(3.1,v0+.9,3.2)],'#dfeae3')
 k.b.face('solid',[q(3.1,v0+.9,3.2),q(3.1,v1-.9,3.2),q(7.5,v1,0),q(7.5,v0,0)],c)
 for(const [e,i] of [[v0,1],[v1,-1]]){
  const t=[[q(.1,e,0),q(.5,e+.9*i,3.1),q(3.1,e+.9*i,3.2),q(3.1,e,0)],[q(3.1,e,0),q(3.1,e+.9*i,3.2),q(7.5,e,0)]]
  for(const r of t)k.b.face('solid',i>0?r:r.reverse(),'#b9cdc2')
 }
 if(k.n<2)return
 for(let j=0;j<=6;j++){const t=j/6;k.b.rod('solid',blanco,q(.06,v0+(v1-v0)*t,0),q(.46,v0+.9+(v1-v0-1.8)*t,3.1),.05,.05,4)}
 k.b.rod('solid',blanco,q(.2,v0+.3,1.1),q(.2,v1-.3,1.1),.05,.05,4)
 // Costillas de la lámina.
 for(let j=1;j<9;j++){const t=j/9;k.b.rod('solid','#a9c0b4',q(3.1,v0+.9+(v1-v0-1.8)*t,3.22),q(7.5,v0+(v1-v0)*t,.03),.035,.035,3)}
}
function* bibliotecaTintal(k){
 const {n,cara,tapa,b}=k,H=altoTintal,V=fondoTintal
 const blanca=(f,y1,h=[],s0=0,s1=f.L)=>{f.muro(CON,claro,-2,y1,h,s0,s1);if(n===2&&!h.length)for(const y of [2.7,5.4,8.1])f.pa('solid',sombra,s0,y,s1-s0,.03,.012)}
 // Testeros: dos ventanas hondas, una sobre otra.
 for(const [a,c] of [[[0,V],[0,0]],[[101,0],[101,V]]]){
  const f=cara(a,c);f.muro(CON,claro,-2,7.1,[[8,2.9,11.2,1.9]]);f.muro(CON,claro,7.1,H,[[8,7.1,11.2,3]])
  for(const [y,h] of [[2.9,1.9],[7.1,3]]){f.vano(CON,lateral,8,y,11.2,h,1.5,'#8f908b');f.b=b;b.face('solid',[f.Q(8,y,-1.5),f.Q(8,y,0),f.Q(19.2,y,0),f.Q(19.2,y,-1.5)].reverse(),blanco);f.vidriera(8,y,11.2,h,-1.45,1.6,h===3?1.9:3)}
  if(n===2)for(const y of [2.7,5.4,8.1,10.7]){f.pa('solid',sombra,0,y,7.9,.03,.012);f.pa('solid',sombra,19.3,y,f.L-19.3,.03,.012)}
 }
 yield
 // Frente a la plaza: tramos de 8,2 m entre pilastras, con vidrieras y ventanas redondas alternadas.
 let f=cara([101,V],[0,V])
 const S=u=>101-u
 const tramo=(u,tipo)=>{
  const s=S(u+8.2),w=8.2
  if(tipo===1){f.muro(CON,claro,-2,H,[[s+.9,0,6.4,4.7]],s,s+w);f.vidriera(s+.9,0,6.4,4.7,-.35,1.07,1.17,'#a9a794');f.vano(CON,claro,s+.9,0,6.4,4.7,.35);f.puerta(s+3.1,0,2,2.2,-.25)}
  else{
   f.pa(CON,claro,s,-2,w,H+2);f.pa(CON,'#bdbcb4',s+.9,0,6.4,4.7,.02)
   const N=n===2?20:10,c=(r,d,col,t=0)=>{for(let i=0;i<N;i++){const a=i/N*2*PI,e=(i+1)/N*2*PI,q=(x,g)=>f.Q(s+4.1+g*cos(x),2.35+g*sin(x),d);if(t)b.face('solid',[q(a,t),q(a,r),q(e,r),q(e,t)],col);else b.face('glass',[q(a,.001),q(a,r),q(e,r)],col,[0,0,1,0,1,1])}}
   c(1.7,.06,0x34414a);c(2,.12,blanco,1.68)
   if(n)for(const g of [-.55,.55]){f.pa('solid',blanco,s+4.1+g-.03,.75,.06,3.2,.09);f.pa('solid',blanco,s+2.5,2.35+g-.03,3.2,.06,.09)}
  }
  concha(k,f,s+.75,6.7);f.saliente(CON,claro,s-.6,-2,1.2,H+1.8,.7)
 }
 blanca(f,H,[],S(9.5),101);[1,2,1,2].forEach((t,i)=>tramo(9.5+i*8.2,t));f.saliente(CON,claro,S(9.5)-.6,-2,1.2,H+1.8,.7);yield
 blanca(f,H,[],S(60),S(42.3));[2,1,1].forEach((t,i)=>tramo(60+i*8.2,t));blanca(f,H,[],0,S(84.6))
 if(n){
  const rotulo='#2b2c2b'
  const o={mayor:1,fino:.11}
  if(n===2){f.letrero('BIBLIOTECA PÚBLICA',7.4,4.72,.6,.05,rotulo,o);f.letrero('EL TINTAL',7.4,3.86,.6,.05,rotulo,o);f.letrero('MANUEL ZAPATA OLIVELLA',7.4,3.2,.42,.05,rotulo,o);libro({...f,b},14.2,4.1,1.1,.05,rotulo)}
 }
 yield
 // Fachada sur: nueve conchas y ventanas bajas.
 f=cara([0,0],[101,0]);blanca(f,H,[],0,9.5);blanca(f,H,[],83.3,101)
 for(let i=0;i<9;i++){
  const s=9.5+i*8.2,medio=i===4
  f.muro(CON,claro,-2,H,medio?[[s+.9,.3,6.4,10]]:[[s+.9,1.4,6.4,1.7]],s,s+8.2)
  if(medio)f.vidriera(s+.9,.3,6.4,10,-.3,1.6,1.7);else{f.vidriera(s+.9,1.4,6.4,1.7,-.3,1.6,1.7);concha(k,f,s+.75,6.7)}
  f.saliente(CON,claro,s-.6,-2,1.2,H+1.8,.7);if(i%3===2)yield
 }
 // Cubiertas, siete lucarnas y la linterna ovalada del centro.
 tapa(rect(0,101,V,0),H,'solid','#8f938f')
 for(const [a,c] of [[3,42],[59.5,96]]){const y=H+.12;k.prisma(rect(a,c,-24,-3.2),H,y,'solid','#d8dad4','#eceee9')}
 for(let i=0;i<4;i++)lucarna(k,4+i*8.1);for(let i=0;i<3;i++)lucarna(k,62+i*8.1)
 yield
 const oval=(u0,u1,v0,v1,r,m)=>[[u1-r,v1-r,0],[u1-r,v0+r,-1],[u0+r,v0+r,-2],[u0+r,v1-r,-3]].flatMap(([u,v,q])=>Array.from({length:m+1},(_,i)=>{const t=(.5+q-i/m)*PI/2+0;return [u+r*cos(t),v+r*sin(t)]}))
 const O=oval(43.6,56.8,-20,-7,4,n===2?5:2);k.prisma(O,H,H+1.5,'glass',0x4a5b63,null);k.prisma(oval(43.1,57.3,-20.5,-6.5,4.4,n===2?5:2),H+1.5,H+2.1,'solid',claro,'#9da19c')
 if(n)for(let i=0;i<O.length;i+=n===2?1:3)k.barra('solid',blanco,[...O[i],H],[...O[i],H+1.5],.06,4)
 yield
 // Vestíbulo del segundo piso, redondo al occidente, donde llega la rampa.
 const h=10.4,M=n===2?12:6,arco=Array.from({length:M+1},(_,i)=>{const t=-PI/2-i/M*PI;return [43.6+5.1*cos(t),-34.4+5.1*sin(t)]})
 for(let i=0;i<M;i++)cara(arco[i],arco[i+1]).pa(CON,claro,0,-2,hypot(arco[i][0]-arco[i+1][0],arco[i][1]-arco[i+1][1]),h+2)
 f=cara([63.5,-39.5],[43.6,-39.5]);f.muro(CON,claro,-2,tableroTintal,[[.6,0,17.6,3]]);f.muro(CON,claro,tableroTintal,h,[[.6,tableroTintal,17.6,4.4]]);f.vidriera(.6,0,17.6,3,-.25,1.47,1.5,'#a9a794');f.vano(CON,claro,.6,0,17.6,3,.25);f.puerta(9,0,2.2,2.3,-.12);f.vidriera(.6,tableroTintal,17.6,4.4,-.25,1.9,2.2,'#b9b7a4');f.vano(CON,claro,.6,tableroTintal,17.6,4.4,.25);f.puerta(7.8,tableroTintal,2.6,2.2,-.12)
 cara([43.6,-29.3],[63.5,-29.3]).pa(CON,claro,0,-2,19.9,h+2)
 tapa([...arco,[63.5,-29.3],[63.5,-39.5]],h,'solid','#8f938f')
 k.prisma(rect(63.5,66,-39.5,-29.3),-2,h+.5,CON,claro,claro);tapa(rect(64,65.6,-37.8,-31),h+.53,'glass',0x4a5b63)
 k.prisma(rect(45,59,-29.5,V),-2,h,CON,claro,'#8f938f')
 yield
 if(!n)return
 // Rampa peatonal: tablero de tableta, sardineles, antepechos, baranda de tres tubos y tres jardineras huecas.
 const [a,c,v0,v1]=rampaTintal,y=nivelRampa,F2=(u,v,d)=>k.P(u,v,y(v)+d)
 // Los tramos se parten donde acaba el macizo.
 const cortes=[...Array.from({length:n===2?5:3},(_,i,r)=>v0+(abierta-v0)*i/(n===2?5:3)),...Array.from({length:(n===2?8:4)+1},(_,i)=>abierta+(v1-abierta)*i/(n===2?8:4))],N=cortes.length-1
 for(let i=0;i<N;i++){
  const p=cortes[i],q=cortes[i+1],F=(u,v,d=0)=>k.P(u,v,y(v)+d),uv=[a*.42,q*.42,c*.42,q*.42,c*.42,p*.42,a*.42,p*.42]
  b.face('pavers',[F(a,q),F(c,q),F(c,p),F(a,p)],'#aca498',uv)
  for(const [u,s] of [[a,-1],[c,1]]){
   const g=u+s*.45,r=s<0?[[u,q],[u,p]]:[[u,p],[u,q]],o=s<0?[[g,p],[g,q]]:[[g,q],[g,p]]
   b.face('solid',[F(...r[0]),F(...r[1]),F(...r[1],.32),F(...r[0],.32)],'#b98f7a')
   b.face('solid',s<0?[F(g,q,.32),F(u,q,.32),F(u,p,.32),F(g,p,.32)]:[F(u,q,.32),F(g,q,.32),F(g,p,.32),F(u,p,.32)],'#c79b85')
   // Costado: muro macizo al comienzo y viga de borde en el puente.
   const pie=v=>v<abierta+.1?k.P(g,v,-1.2):F(g,v,-.85),puente=(p+q)/2>abierta
   b.face(CON,[puente?F(...o[0],-.85):pie(o[0][1]),puente?F(...o[1],-.85):pie(o[1][1]),F(...o[1],.32),F(...o[0],.32)],puente?'#b7b2a6':claro)
   if(puente){const e=g-s*.5;b.face('solid',s<0?[F(e,p,-.85),F(e,q,-.85),F(e,q,-.4),F(e,p,-.4)].reverse():[F(e,p,-.85),F(e,q,-.85),F(e,q,-.4),F(e,p,-.4)],'#8f8b81');b.face('solid',s<0?[F(g,p,-.85),F(e,p,-.85),F(e,q,-.85),F(g,q,-.85)]:[F(e,p,-.85),F(g,p,-.85),F(g,q,-.85),F(e,q,-.85)],'#8f8b81')}
  }
  // Cara de abajo del tablero.
  if((p+q)/2>abierta)b.face('solid',[F(a-.4,p,-.4),F(c+.4,p,-.4),F(c+.4,q,-.4),F(a-.4,q,-.4)],'#9b978c')
  if(i%4===3)yield
 }
 // Estribo, vigas y pilas anchas con capitel.
 cara([a-.45,abierta],[c+.45,abierta]).pa(CON,'#c6c2b7',0,-1.2,c-a+.9,y(abierta)+.85)
 if(n===2)for(let u=a+2;u<c-.5;u+=2.2){const e=[-.18,.18].map(d=>[F2(u+d,abierta,-.85),F2(u+d,v1,-.85),F2(u+d,v1,-.4),F2(u+d,abierta,-.4)]);b.face('solid',e[0],'#8f8b81');b.face('solid',[...e[1]].reverse(),'#8f8b81');b.face('solid',[F2(u-.18,abierta,-.85),F2(u+.18,abierta,-.85),F2(u+.18,v1,-.85),F2(u-.18,v1,-.85)],'#8f8b81')}
 for(const v of pilasRampa){
  const t=y(v)-.85,m=(a+c)/2,q=(w,d,h)=>[[m-w,v+d,h],[m+w,v+d,h],[m+w,v-d,h],[m-w,v-d,h]],l=[q(2.6,.55,-1),q(2.8,.55,max(.4,t-1.1)),q(4.7,.6,t-.35),q(4.7,.6,t)]
  for(let j=1;j<l.length;j++)for(let i=0;i<4;i++){const h=(i+1)%4;b.face(CON,[k.P(...l[j-1][i]),k.P(...l[j-1][h]),k.P(...l[j][h]),k.P(...l[j][i])],'#bab5a9')}
 }
 for(const [u,s] of [[a-.22,-1],[c+.22,1]]){
  const muro=v0+14,F=(v,d,e=0)=>k.P(u+e,v,y(v)+d)
  for(const [e,g] of [[-.13,-1],[.13,1]]){const q=[F(v0,.3,e),F(muro,.3,e),F(muro,1.15,e),F(v0,1.15,e)];b.face('cement',g<0?q:q.reverse(),'#b3b1a8')}
  b.face('cement',[F(v0,1.15,.13),F(v0,1.15,-.13),F(muro,1.15,-.13),F(muro,1.15,.13)].reverse(),'#c9c7be')
  b.face('cement',[F(v0,.0,-.13),F(v0,.0,.13),F(v0,1.15,.13),F(v0,1.15,-.13)].reverse(),'#b3b1a8')
  for(const d of [.58,.9,1.24])k.b.rod('solid','#d9d8d0',F(muro,d),F(v1+.3,d),.055,.055,n===2?5:4)
  for(let v=muro+1;v<v1;v+=n===2?2.3:5)k.b.rod('solid','#70726f',F(v,.3),F(v,1.28),.07,.07,4)
 }
 yield
 for(const [u,v] of cajasTintal){
  const l=[1.6,3.3],y0=y(v-3.3)-.1,y1=y(v)+.95
  k.prisma(rect(u-l[0],u+l[0],v-l[1],v+l[1]),y0,y1,'cement','#c4c2ba',null)
  for(const [p,q,r,t] of [[-1.6,1.6,-3.3,-2.95],[-1.6,1.6,2.95,3.3],[-1.6,-1.25,-2.95,2.95],[1.25,1.6,-2.95,2.95]])tapa(rect(u+p,u+q,v+r,v+t),y1,'cement','#bab8af')
  tapa(rect(u-1.25,u+1.25,v-2.95,v+2.95),y1-.3,'solid','#3b4436')
 }
}
// Quien entra por el pie de la rampa va por el tablero; quien llega de lado pasa por debajo. Con r es la consulta de
// choque de espacio.js: null hace que estorbe lo elevado.
let arribaTintal=true,pasoTintal=null
function nivelTintal(u,v,r){
 if(r)return (arribaTintal?u<49.6||u>59.4||cajasTintal.some(([a,c])=>abs(u-a)<2.2&&abs(v-c)<3.9):v<abierta+.5||pilasRampa.some(c=>abs(v-c)<1.2&&abs(u-54.5)<3.4))?null:0
 const dentro=u>rampaTintal[0]&&u<rampaTintal[1]&&v>-101.3,salto=!pasoTintal||hypot(u-pasoTintal[0],v-pasoTintal[1])>4
 if(!dentro)arribaTintal=false
 else if(salto||v< -90)arribaTintal=true
 pasoTintal=[u,v]
 return dentro&&arribaTintal?nivelRampa(max(-101,v)):null
}
function* plazaTintalDibujo(k){
 const {n}=k
 k.pisoLibre(plazaTintal,'#b3aca0');yield
 // Cintas grises que cruzan la plaza y la terraza de la primera puerta.
 for(const v of [-119,-103,-87.5,-71.5,-54])for(const [a,c] of [[6,48.6],[60.4,100]])k.piso(a,c,v,v+.35,'#a7a59d','paving',.212,9)
 k.piso(9.4,17.3,-34,-27.4,'#a59c91','pavers',.22);yield
 if(!n)return
 for(const [u,v] of palmasTintal)k.fenix(u,v,1.7+(round(u*3)%4)*.25,4+(round(v)%3)*.25)
 yield
 for(const [u,v] of bancasTintal)k.poste('cement','#dcdad2',[u,v,.18],[u,v,.62],.62,n===2?10:6,.66)
 for(const [u,v] of bancasTintal)k.b.rod('cement','#e6e4dc',k.S(u,v,.62),k.S(u,v,.625),.66,.01,n===2?10:6)
 for(const [u,v] of postesTintal){
  k.poste('solid','#4a4f52',[u,v,.1],[u,v,8],.1,6,.07)
  if(n===2)for(const s of [-1,1]){k.poste('solid','#4a4f52',[u,v,7.2],[u+s*1.1,v,8.5],.045,4);k.mueble('solid','#5a5f61',u+s*1.4,v,.7,.22,8.45,.1)}
 }
 // Muro bajo inclinado al lado de la rampa.
 {const A=[64,-97],B=[73,-72],q=(p,y,e)=>k.S(p[0]+e*.94,p[1]-e*.34,y)
  for(const [e,g] of [[-.15,1],[.15,-1]]){const t=[q(A,.1,e),q(B,.1,e),q(B,.55,e),q(A,2.3,e)];k.b.face('cement',g>0?t:t.reverse(),'#9fa3a0')}
  k.b.face('cement',[q(A,2.3,-.15),q(B,.55,-.15),q(B,.55,.15),q(A,2.3,.15)],'#c9c7be');k.b.face('cement',[q(A,.1,-.15),q(A,.1,.15),q(A,2.3,.15),q(A,2.3,-.15)],'#9fa3a0')}
 yield
}

// ---------- Monumento a las Banderas ----------
// Montículo redondo con veinte astas sobre grupos de mujeres con manto (Alonso Neira Martínez, 1948) y una en la cima.
export const BANDERAS=marco(-7104.1,9369.5,1,0)
const astas=[[-7141.6,9363.6],[-7137.9,9352.5],[-7130.4,9342.7],[-7120.7,9336.3],[-7109.8,9332.7],[-7097.7,9333.1],[-7086.8,9336.4],[-7077.3,9343.9],[-7070.1,9353.3],[-7067.2,9364.2],[-7066.7,9376],[-7071.1,9386.8],[-7078,9396.5],[-7087.5,9403.7],[-7099.2,9407],[-7110.5,9406.1],[-7121.8,9403.8],[-7131.4,9396],[-7137.7,9386.5],[-7141.7,9375.3]].map(BANDERAS.local)
const cima=3.4,rCima=9,rJardin=31,rAnillo=42.4,rPie=45
// La cota sale del pie y no del centro: el relieve de IDECA ya trae el montículo y se sumaba dos veces.
const cotaBanderas=()=>{let s=0;for(let a=0;a<8;a++)s+=altura(...BANDERAS.p(rPie*cos(a*PI/4),rPie*sin(a*PI/4)));return s/8+1.1}
const pieBanderas=(u,v)=>altura(...BANDERAS.p(u,v))+.2-cotaBanderas()
// Alto del suelo a r metros del centro: cima plana, ladera, anillo de las astas y gradas hasta el terreno.
function nivelBanderas(u,v){
 const r=hypot(u,v)
 if(r>rPie)return null
 return r<rCima?cima:r<rJardin?cima*(1-(r-rCima)/(rJardin-rCima)):r<rAnillo?0:pieBanderas(u,v)*(r-rAnillo)/(rPie-rAnillo)
}
function asta(k,u,v,y,alto){
 const {n,barra}=k,c='#d9cda9',p=(a,r)=>[u+r*cos(a),v+r*sin(a)]
 if(!n){barra('solid',c,[u,v,y-.6],[u,v,y+3.3],.8,4,.6);barra('solid','#8e9496',[u,v,y+3.3],[u,v,y+alto],.17,3,.08);return}
 barra('cement','#cfcbbf',[u,v,y-.8],[u,v,y+.14],2.6,n===2?14:8);k.tapa(redondo(u,v,2.6,n===2?14:8),y+.14,'cement','#d5d1c5')
 barra('cement','#c2bdaf',[u,v,y+.14],[u,v,y+.7],1.9,n===2?10:6,1.05);k.tapa(redondo(u,v,1.05,n===2?10:6),y+.7,'cement','#cfcabb')
 if(n===2)for(let i=0;i<5;i++){
  // Figura: manto que cae, torso, cabeza y un brazo que sostiene el capitel.
  const a=i*2*PI/5+u,[x,z]=p(a,.52),[X,Z]=p(a+.55,.5)
  barra('solid',c,[x,z,y+.7],[x,z,y+1.75],.3,5,.17);barra('solid','#e2d7b6',[x,z,y+1.75],[x,z,y+2.15],.17,5,.21);barra('solid','#cdbf98',[x,z,y+2.18],[x,z,y+2.42],.11,5,.1);barra('solid','#e2d7b6',[x,z,y+2.05],[X,Z,y+2.55],.06,3)
 }
 barra('solid','#c9bc95',[u,v,y+.7],[u,v,y+2.5],n===2?.36:.7,6,n===2?.36:.55)
 barra('solid',c,[u,v,y+2.45],[u,v,y+2.75],.5,8,.78);barra('solid','#e2d7b6',[u,v,y+2.75],[u,v,y+2.9],.8,8);k.tapa(redondo(u,v,.8,8),y+2.9,'solid','#e2d7b6')
 barra('solid',c,[u,v,y+2.9],[u,v,y+3.25],.42,8,.62);k.tapa(redondo(u,v,.62,8),y+3.25,'solid','#e2d7b6')
 barra('steel','#a9afb0',[u,v,y+3.2],[u,v,y+alto],.16,n===2?7:5,.07);barra('solid','#7e8587',[u,v,y+alto],[u,v,y+alto+.3],.12,5,.05)
}
const muralBanderas=[[31,-39],[53,-47],[69,-57],[74,-50],[58,-36],[44,-25]]
const palmasBanderas=[[17,-47.5],[-3,-61.5],[-14.5,-59.5],[-36,-52],[49,-17],[62.5,-3.5],[58.5,6.5],[-65.5,-10.5],[-66.5,2],[-61,24],[-54,35.5],[-62,-43.5]]
function* monumentoBanderas(k){
 const {n,b,P,tapa}=k,M=n===2?2:1,q=(r,a,y)=>P(r*cos(a),r*sin(a),y),anillo=(r0,y0,r1,y1,a,e,m,c)=>b.face(m,[q(r1,a,y1),q(r0,a,y0),q(r0,e,y0),q(r1,e,y1)],c,[r1*a*.25,r1*.25,r1*a*.25,r0*.25,r1*e*.25,r0*.25,r1*e*.25,r1*.25])
 // Veinte caminos de tableta clara y veinte eras de prado con flores.
 for(let i=0;i<20;i++){
  const c=(178.8+i*18)*PI/180
  for(const [a,e,m,col] of [[c-.09,c+.09,'grass','#a9bd84'],[c+.09,c+PI/10-.09,'paving','#e3cdb0']])for(let j=0;j<M;j++){
   const f=t=>rCima+(rJardin-rCima)*t,y=t=>cima*(1-t);anillo(f(j/M),y(j/M),f((j+1)/M),y((j+1)/M),a,e,m,col)
  }
  // Flores rosadas por manchas: ramitos de triángulos parados sobre el prado.
  if(n===2)for(let j=0;j<5;j++){
   const r=12+((i*7+j*4)%18),a=c+(((i*3+j*5)%7)-3)*.02
   for(let t=0;t<9;t++){
    const g=t*2.4,x=r*cos(a)+cos(g)*(.2+t*.09),z=r*sin(a)+sin(g)*(.2+t*.09),y=nivelBanderas(x,z),w=.17;b.face('solid',[P(x-w*sin(g),z+w*cos(g),y),P(x+w*sin(g),z-w*cos(g),y),P(x+.05*cos(g),z+.05*sin(g),y+.3)],t%3?'#c2398a':t%2?'#4f6d35':'#e06fae',[0,0,1,0,1,1])
   }
  }
  if(i%5===4)yield
 }
 tapa(redondo(0,0,rCima,n===2?24:12),cima,'paving','#c9c5bb')
 // Anillo de las astas y gradas; hacia el sur bajan con el terreno.
 const N=n===2?40:20,T=n===2?6:n?3:1
 for(let i=0;i<N;i++){
  const a=i/N*2*PI,e=(i+1)/N*2*PI;anillo(rJardin,0,rAnillo,0,a,e,'grass','#c2bd92')
  const y=t=>pieBanderas(rPie*cos(t),rPie*sin(t)),ya=y(a),ye=y(e)
  for(let j=0;j<T;j++){
   const r0=rAnillo+(rPie-rAnillo)*j/T,r1=rAnillo+(rPie-rAnillo)*(j+1)/T,h=t=>[ya*t/T,ye*t/T],[h0,g0]=h(j),[h1,g1]=h(j+1)
   if(n===2){
    b.face('cement',[q(r0,e,g0),q(r0,a,h0),q(r0,a,h1),q(r0,e,g1)].reverse(),'#8f8c83');b.face('cement',[q(r1,a,h1),q(r0,a,h1),q(r0,e,g1),q(r1,e,g1)],'#b5b1a6')
   }else b.face('cement',[q(r1,a,h1),q(r0,a,h0),q(r0,e,g0),q(r1,e,g1)],'#a5a298')
  }
  if(i%10===9)yield
 }
 for(const [i,[u,v]] of astas.entries()){asta(k,u,v,0,17.5);if(i%5===4)yield}
 // Asta de la cima, sobre un basamento escalonado de piedra.
 for(const [r,y,h,s] of [[4.6,0,.45,4.2],[3.4,.45,.9,2.5],[1.7,1.35,1.2,1.5],[1.25,2.55,1.1,1.1]]){k.barra('cement','#a7a196',[0,0,cima+y],[0,0,cima+y+h],r,n===2?10:6,s);tapa(redondo(0,0,s,n===2?10:6),cima+y+h,'cement','#b9b4a8')}
 k.barra('steel','#a9afb0',[0,0,cima+3.6],[0,0,cima+20],.18,n?7:3,.08)
 yield
 // Plazoleta pintada hacia la estación.
 k.pisoLibre(muralBanderas,'#a9a49c','paving',.215)
 if(!n)return
 for(const [u,v,r,c] of [[40,-34,4,'#3f9b6b'],[47,-38,3,'#d9574a'],[52,-42,3.6,'#4c9fd0'],[60,-45,3,'#e0a03c'],[66,-51,2.6,'#8d5fa8']]){k.pisoLibre(redondo(u,v,r,n===2?14:8),c,'solid',.23);if(n===2)k.pisoLibre(redondo(u,v,r*.55,10),'#ece6d6','solid',.24)}
 for(const [u,v] of palmasBanderas)k.fenix(u,v,1.5+(round(u)&1)*.4,3.9)
}

// ---------- Universidad Distrital, sede Bosa Porvenir ----------
// u se aleja de la Calle 52 Sur, a la que dan los testeros de los tres bloques; v cruza de un lote al otro.
export const PORVENIR=marco(-11131.6,10631.1,-.588,.809)
const altoBloque=14.4,panel='#b4b5b1',lama='#6e4333',ranuras=['#e5623c','#c9c936','#df5a35','#e5623c','#cfcf3d']
// Placas grises trabadas con ranuras de color.
function placas(k,f,s0,s1,y0,y1,semilla=0){
 const {n}=k,w=s1-s0
 f.pa('cement',panel,s0,y0,w,y1-y0)
 if(!n)return
 if(n===2)for(let u=s0+.95,i=0;u<s1-.3;u+=.95,i++)for(let y=max(.1,y0)+(i%2)*1.5;y<y1;y+=3)f.pa('solid','#8b8c88',u,y,.03,min(1.5,y1-y),.008)
 if(n===2)for(let y=1.6;y<y1-.3;y+=1.5)if(y>y0)f.pa('solid','#94958f',s0,y,w,.025,.008)
 for(let j=0,y=max(1,y0+.8);y<y1-.8;y+=1.55,j++)for(let u=s0+.9+((j*2.3+semilla)%3.6),i=0;u<s1-2.2;u+=6.2+((i+j)%3)*1.1,i++){
  const a=1.6+((i*3+j*2+semilla)%4)*.28;if(u+a>s1-.25)continue
  if(n===2)f.pa('solid','#4a4d4d',u-.06,y-.06,a+.12,.5,.015);f.pa('solid',ranuras[(i*2+j+semilla)%5],u,y,a,.38,.03)
 }
}
// Costado largo: vidrio en el primer piso, cielo raso rojo y lamas verticales en los tres de arriba.
function lamas(k,f,s0,s1,cerrado){
 const {n,b}=k,w=s1-s0,y0=4.1,y1=13.1
 f.pa('cement','#cfcfc9',s0,-1.5,w,2.1);if(cerrado)f.pa('cement','#c3c3bd',s0,.6,w,3);else f.vidriera(s0,.6,w,3,-.02,2.2,1.5,'#dfe1df')
 f.pa('solid','#c5482f',s0,3.6,w,.5,.03);f.pa('solid','#262b2e',s0,y0,w,y1-y0)
 if(n)for(const y of [4.1,7.1,10.1])f.saliente('cement','#c9c9c3',s0,y,w,.35,.12)
 if(!n){f.pa('solid',lama,s0,4.6,w,8.2,.05);return}
 const paso=n===2?.85:3.4,g=n===2?.2:1.6
 for(let i=0,u=s0+.2;u<s1-g;u+=paso,i++){
  if(n===2&&(i*7)%11===3)continue
  const c=i%3?lama:'#7d4e3c',d=.62;f.pa('solid',c,u,y0+.1,g,y1-y0-.1,d)
  if(n===2){b.face('solid',[f.Q(u,y0+.1,.12),f.Q(u,y0+.1,d),f.Q(u,y1,d),f.Q(u,y1,.12)],'#5b372a');b.face('solid',[f.Q(u+g,y0+.1,d),f.Q(u+g,y0+.1,.12),f.Q(u+g,y1,.12),f.Q(u+g,y1,d)],'#5b372a')}
 }
}
function* bloque(k,{largo:L,ancho:W,nucleo,semilla,cerrado}){
 const {n,cara,tapa,barra,b}=k,H=altoBloque,a=L/2,e=W/2
 // Testero de la calle: placas y, en los bloques grandes, la escalera hundida de concreto con sus vidrios.
 let f=cara([-a,-e],[-a,e])
 if(nucleo){
  const [n0,n1]=nucleo;placas(k,f,0,n0,-1.5,H,semilla);placas(k,f,n1,W,-1.5,H,semilla+2)
  f.vano('cement','#9fa09b',n0,-1.5,n1-n0,H+2.3,1.6);f.pa('cement','#bdbdb6',n0,-1.5,n1-n0,H+2.3,-1.55);b.face('cement',[f.Q(n0,H+.8,-1.6),f.Q(n1,H+.8,-1.6),f.Q(n1,H+.8,-6),f.Q(n0,H+.8,-6)],'#a9aaa5')
  for(let i=0;i<4;i++)for(const [s,w] of [[n0+.2,1.1],[n1-2.1,1.9]])f.vidriera(s,.7+i*3.3,w,2.5,-1.5,1,1.3,'#d4d6d3')
 }else placas(k,f,0,W,-1.5,H,semilla)
 yield
 f=cara([-a,e],[a,e]);placas(k,f,0,6.2,-1.5,H,semilla+1);lamas(k,f,6.2,L-.6,cerrado==='norte');f.pa('cement','#c6c6c0',6.2,13.1,L-6.2,H-13.1,.6);b.face('cement',[f.Q(6.2,13.1,0),f.Q(L,13.1,0),f.Q(L,13.1,.6),f.Q(6.2,13.1,.6)],'#a6a7a2')
 yield
 f=cara([a,-e],[-a,-e]);placas(k,f,L-6.2,L,-1.5,H,semilla+3);lamas(k,f,.6,L-6.2,cerrado==='sur');f.pa('cement','#c6c6c0',0,13.1,L-6.2,H-13.1,.6);b.face('cement',[f.Q(0,13.1,0),f.Q(L-6.2,13.1,0),f.Q(L-6.2,13.1,.6),f.Q(0,13.1,.6)],'#a6a7a2')
 for(const s of [L*.3,L*.6]){f.puerta(s,0,2.4,2.5,.05)}
 cara([-a,e],[a,e]).puerta(L*.45,0,2.4,2.5,.05)
 yield
 // Testero del parque: terrazas de vidrio entre losas, con marco de vigas arriba.
 f=cara([a,e],[a,-e]);f.pa('cement','#c3c3bd',0,-1.5,W,2.1);f.pa('cement',panel,0,.6,2.4,H-.6);f.pa('cement',panel,W-2.4,.6,2.4,H-.6)
 for(let i=0;i<4;i++){f.vidriera(2.4,.6+i*3.3,W-4.8,2.7,-.02,2,1.4,'#dfe1df');f.saliente('cement','#c9c9c3',2.4,3.3+i*3.3,W-4.8,.6,.7)}
 f.pa('cement','#c6c6c0',2.4,13.8,W-4.8,H-13.8,.1);if(n)f.pa('solid','#c9c936',3.2,12,2.2,.38,.03)
 // Cubierta con claraboyas y equipos; la última franja queda abierta entre vigas.
 tapa(rect(-a,a-5.5,-e,e),H,'solid','#8fa0a3');tapa(rect(a-5.5,a,-e,e),H-1,'solid','#4e5558')
 if(n)for(let v=-e+.3;v<=e;v+=(W-.6)/5)k.caja('cement','#d2d3cd',a-2.75,v,5.5,.4,H-1,1)
 for(const [u,v,w,d] of [[-.2,-.2,.16,.2],[.05,.05,.2,.16],[.25,-.15,.12,.24]]){k.prisma(rect(u*L-w*L/2,u*L+w*L/2,v*W-d*W/2,v*W+d*W/2),H,H+.45,'solid','#c9d0cf','#8cc4cc')}
 k.caja('cement','#b9bab5',-a+9,e*.3,6,5,H,2.4);if(n===2)for(const [u,v] of [[-a+1,-e+1],[-a+1,e-1],[0,0]])barra('steel','#7d8486',[u,v,H],[u,v,H+3.2],.04,4)
 yield
}
function* patioPorvenir(k){
 const {n}=k
 k.piso(-47,47,-9,28,'#c9c5bb','paving',.2);k.piso(-56,-47,-3,6,'#c9c5bb','paving',.2);yield
 // Gradería beige y cancha oscura del costado occidental.
 for(let i=0;i<4;i++)k.caja('cement',i%2?'#d9cbb0':'#cfc0a4',18+i*2.6,-24,2.6,34,-.4,.4+i*.45)
 k.piso(-10,16,-42,-9,'#d3cfc5','paving',.2);k.piso(30.5,44,-41,-12,'#4c5453','road',.2)
 if(n)for(const [u0,u1,v0,v1] of [[31,43.5,-40.6,-40.5],[31,43.5,-12.6,-12.5],[31,31.1,-40.5,-12.6],[43.4,43.5,-40.5,-12.6],[31,43.5,-26.6,-26.5]])k.piso(u0,u1,v0,v1,'#e4e2d8','paint',.216,8)
 if(n===2)for(let v=-38;v<-12;v+=6.5)for(const u of [-6,4])k.mueble('cement','#bdb9ae',u,v,2,.5,.2,.45)
}

// ---------- Registro ----------
// puertas: punto de la calle o del andén y punto frente a la hoja, en el marco del sitio.
export const coloresLetrero=[acero,letra,'#2b2c2b','#27477f','#5b3325']
export const sitios=[{nombre:'Biblioteca El Tunal',m:TUNAL,predios:[predioTunal],celda:celdaDe(TUNAL.p(-20,45)),cota:cotaTunal,cuerpos:cuerposTunal,arma:function*(k){yield* bibliotecaTunal(k);yield* plazasTunal(k)}},
 {nombre:'Biblioteca El Tintal',m:TINTAL,predios:[2204644869],celda:'-33_34',celdas:['-33_34','-32_34','-33_33','-32_33'],cota:cotaTintal,cuerpos:cuerposTintal,arma:function*(k){yield* bibliotecaTintal(k);yield* plazaTintalDibujo(k)},
pisar:[46,63,-104.5,-36],nivel:nivelTintal,
  puertas:[[[13,-60],[13.4,-28.2]],[[54.5,-125],[54.5,-90]],[[56.7,-125],[57.6,-40.4]],[[40,-55],[57,-55]],[[34,-40],[30,-28.4]]],
  // Bolardos, sardineles y jardineras de la rampa: u, v, ancho y largo.
  muebles:[...[49,51.2,53.4,55.6,57.8,60].map(u=>[u,-102,.22,.22]),[48.97,-89.6,.5,23],[60.03,-89.6,.5,23],[54.5,-86,3.2,6.6],...bancasTintal.map(([u,v])=>[u,v,1.1,1.1]),...postesTintal.map(([u,v])=>[u,v,.2,.2]),...palmasTintal.map(([u,v])=>[u,v,.9,.9]),[68.5,-84.5,.4,26.6,-.345]],
  // Barandas y jardineras del puente, que estorban arriba; estribo y pilas, abajo.
  elevados:[[48.97,-58.6,.5,39],[60.03,-58.6,.5,39],[54.3,-68.4,3.2,6.6],[54,-50.6,3.2,6.6],[54.5,-79,10,1.6],...pilasRampa.map(v=>[54.5,v,5.8,1.2])],
  libres:[[-6,105,-141,-27],[-3,104,0,4]],plaza:[[0,106,-141,0]]}]
sitios[0].muebles=[...bancasTunal.map(([u,v])=>[u,v,.75,.75]),...postesTunal.map(([u,v])=>[u,v,.2,.2])]
// Árboles bajos de copa redonda y matas de la plaza sur; arbustos al pie de los muros. Alto y especie del arbolado.
sitios[0].copas=[...[82,90,98,107].map(v=>[-49.8,v,3.2,2]),...[79,84.5,87.5,93,95.5,101,104.5,110,113.5,116.5].map(v=>[-49.4,v,1.1,8]),...[20,24,29,35,42,50,57,66,72].map(v=>[-41.8,v,1.5,8]),...[[-46.4,1.5],[-46.6,9.6],[-31,-2.5],[-37,-2]].map(q=>[...q,1.5,8])]
sitios[0].puertas=[[[22,46],[-2.4,45]],[[-51,15],[-27.6,14.6]],[[-40,86],[-17.8,81.5]],[[22,69],[.8,69]]]
sitios[0].libres=[[-34,-27,11,18],[0,3,30,60],[-31,-17,73,90],[3,14,25,34],[0,14,55,69]]
{
 // Ronda al pie de las gradas: detiene a los carros y deja subir a pie.
 const ronda=Array.from({length:24},(_,i)=>[44.7*cos(i*PI/12),44.7*sin(i*PI/12),12.1,.5,i*PI/12+PI/2])
 sitios.push({nombre:'Monumento a las Banderas',m:BANDERAS,predios:[],celda:celdaDe(BANDERAS.p(0,0)),celdas:['-28_37','-28_36'],cota:cotaBanderas,arma:monumentoBanderas,quitar:[[1,[-34,34,-34,34]],[6,[-46,46,-46,46]]],
  muebles:[...astas.map(([u,v])=>[u,v,1.7,1.7,PI/4]),[0,0,4.6,4.6],...palmasBanderas.map(([u,v])=>[u,v,.9,.9])],elevados:ronda,libres:[[-45,45,-45,45]],
  pisar:[-48,48,-48,48],nivel:nivelBanderas,puertas:[[[52,-36],[7,-4]],[[0,-50],[0,-6]]]})
}
{
 const pieza=(u0,u1,v0,v1,o)=>({p:[(u0+u1)/2,(v0+v1)/2],choca:[[0,0,u1-u0,v1-v0]],arma:k=>bloque(k,{largo:u1-u0,ancho:v1-v0,...o})})
 sitios.push({nombre:'Universidad Distrital, Porvenir',m:PORVENIR,predios:[2201216519,2201482854],celdas:['-43_42','-44_42'],
  partes:[pieza(1.5,89.5,3,48,{nucleo:[22,31],semilla:1,cerrado:'norte'}),pieza(1.5,90.5,-73,-47,{nucleo:[9,17],semilla:2}),pieza(1,37.5,-107,-82,{semilla:0}),{p:[48,-76],arma:patioPorvenir}],
  zonas:[[1,[[-9,-1],[92,-1],[92,95],[3,95],[-9,86]]],[1,[[-9,-131],[93.5,-131],[93.5,-46],[-9,-46]]],[1,[[-9,-29],[94,-29],[94,-2.4],[-9,-2.4]]]],
  puertas:[[[-16,-78],[30,-77.5]],[[-16,-78],[27.6,-74.4]]],
  libres:[[-2,93,-110,-44],[-2,92,0,51],[38,92,-120,-82]],
  copas:[[-6,-52,5,3],[-6,-60,6,1],[-6,-68,5,2],[-6,-90,5,1],[-6,-99,6,3],[-6,4,5,2],[-6,12,6,1],[-6,40,5,3],[-6,60,7,1],[20,60,6,2],[45,64,7,3],[70,58,6,1],[84,72,7,2],[-5,-120,7,1],[20,-126,6,3],[60,-126,7,2],[88,-126,6,1]]})
}
// Rellano, pasos o rampa: la cota baja en línea recta desde el borde del rellano.
function nivelTunal(u,v){
 if(enCaja([u,v],[-34,-27,12.1,13.8]))return u>-28.4?0:(u+28.4)/5.6*(cotaTunal()-altura(...TUNAL.p(-34,13))-.2)
 for(const [u0,u1,v0,v1,du,dv] of gradasTunal){
  const a=du?u0-u:v-v1
  if((du?v>v0&&v<v1&&u<u1:u>u0&&u<u1&&v>v0)&&a<3.3)return -max(0,a+.18)/.36*.15
 }
 return enCaja([u,v],[-3.2,.3,33,57.5])?0:null
}
Object.assign(sitios[0],{pisar:[-38,1,11,83],nivel:nivelTunal})
export const {celdasHitos,sustituye,huellasCentro,murosInstitucionales,arboladoOnce,pisoMuelle,prepararCelda,dibujar}=registro(sitios)
