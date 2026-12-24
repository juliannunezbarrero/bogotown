// Teatros del resto de la ciudad: Cafam de Bellas Artes, El Ensueño, Villa Mayor y Patria.
// Medidas contra foto de calle y aérea. Convenciones y herramientas, las de teatrosChapinero.js.
import {taller,frente,en,arco,rect,palosMedios,letrero,prisma,barrotes,cotaDe,pisoEn} from './teatrosChapinero.js'
import {minusculas,pincel} from './letraMinuscula.js'
const predios={'-9_2':[1431180109],'-10_1':[159284471],'-23_56':[2208904752],'-9_47':[2215327233,2215327234,2215327235],'5_-6':[1325069044]}
export const celdasTeatros=Object.keys(predios)
export const prediosTeatros=Object.values(predios).flat()
export const sustituye=(id,sector)=>predios[sector]?.includes(id)??false

// ------------------------------------------------------------------ Piezas que faltaban
const suaves={...minusculas(.13),T:palosMedios.T,C:palosMedios.C}
// Trazo de pincel sobre un frente.
const trazo=(k,w,c,p,g,z,cerrado=false)=>pincel(q=>k.cara(w,'solid',c,q,z),p,g,cerrado)
// Línea de fachada que dobla: cada punto trae su normal, y todo se arma con franjas entre dos separaciones y dos alturas.
function linea(puntos){
 const L=puntos.slice(1).map((q,i)=>{const p=puntos[i],l=Math.hypot(q[0]-p[0],q[1]-p[1]);return [-(q[1]-p[1])/l,(q[0]-p[0])/l]})
 return puntos.map((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i)],x=a[0]+b[0],z=a[1]+b[1],q=2/(x*x+z*z);return {p,n:[x*q,z*q]}})
}
const fuera=(q,s)=>[q.p[0]+q.n[0]*s,q.p[1]+q.n[1]*s]
function franja(k,L,Y,m,c,s0,y0,s1,y1,i0=0,i1=L.length-1){
 for(let i=i0;i<i1;i++){
  const a=fuera(L[i],s0),b=fuera(L[i+1],s0),d=fuera(L[i+1],s1),e=fuera(L[i],s1),dy=y1-y0,ds=s1-s0,n=L[i].n
  k.poli(m,c,[[a[0],Y+y0,a[1]],[b[0],Y+y0,b[1]],[d[0],Y+y1,d[1]],[e[0],Y+y1,e[1]]],n[0]*dy,-ds,n[1]*dy)
 }
}
// Pintura del piso pegada al terreno: polígono convexo de tres o cuatro puntos, a h sobre el suelo.
const tapete=(k,m,c,p,h)=>k.poli(m,c,p.map(([x,z])=>[x,k.altura(x,z)+h,z]),0,1,0)
function anillo(k,m,c,o,r0,r1,h,N,a0=0,a1=2*Math.PI){
 const q=(r,a)=>[o[0]+Math.cos(a)*r,o[1]+Math.sin(a)*r]
 for(let i=0;i<N;i++){const a=a0+(a1-a0)*i/N,e=a0+(a1-a0)*(i+1)/N;tapete(k,m,c,r0?[q(r0,a),q(r1,a),q(r1,e),q(r0,e)]:[o,q(r1,a),q(r1,e)],h)}
}

// ------------------------------------------------------------------ Teatro de Bellas Artes de Cafam
const cafamS=frente([-2412,313.3],[-2397.6,300.2]),cafamN=frente([-2397.6,300.2],[-2394.3,280.5])
const giroCafam=N=>{const a=en(cafamS,4.6),e=en(cafamN,-4.85),c=[-2397.6,300.2];return Array.from({length:N+1},(_,i)=>{const u=i/N;return [0,1].map(j=>a[j]*(1-u)**2+2*c[j]*u*(1-u)+e[j]*u*u)})}
const frenteCafam=[2,2,6].map(N=>linea([[-2412,313.3],...giroCafam(N),[-2394.3,280.5]]))
const andenCafam=frente(en(cafamS,4,5),en(cafamN,-4,5))
const avisoCafam=frente([-2348.2,308.3],[-2356.7,322.5])
const plazaCafam=[-2380,300.3]
function* dibujarCafam(k,lote){
 const {n}=k,fino=n===2,Y=k.cota(andenCafam),L=frenteCafam[n],U=L.length-1,S={f:cafamS,y:Y},N={f:cafamN,y:Y},P=.6
 const blanco='#dcdcd8',gris='#c3c4c1',piedra='#b7ab94'
 // Cuerpo bajo del foyer: costados y fondo por el lote; el frente curvo va aparte.
 const resto=[[-2394.3,280.5],[-2398.8,277.2],[-2433.2,271],[-2434.7,279.7],[-2441.3,285.7],[-2417.6,311.6],[-2412,313.3]]
 for(let i=0;i<resto.length-1;i++){const a=resto[i],e=resto[i+1];k.poli('cement',blanco,[[a[0],Y-1,a[1]],[e[0],Y-1,e[1]],[e[0],Y+5.9,e[1]],[a[0],Y+5.9,a[1]]],-(e[1]-a[1]),0,e[0]-a[0])}
 prisma(k,[...L.map(q=>q.p),...resto.slice(1,-1)],Y+5.9,Y+5.9,'cement',blanco,'cement','#8d918f',[...Array(U+6).keys()])
 // Sala en abanico, con la cubierta gris que sube hacia el escenario, y la concha blanca de atrás.
 {
  const a=[-2409.5,305.5],e=[-2399.5,296.4],c=[-2398.6,284],d=[-2421.2,276],g=[-2433.4,289.6],h=(p,y)=>[p[0],Y+y,p[1]],m=[-2404.8,302.2]
  const muro=(p,q,y0,y1)=>k.poli('cement','#8f9492',[h(p,5.9),h(q,5.9),h(q,y1),h(p,y0)],-(q[1]-p[1]),0,q[0]-p[0])
  muro(a,e,9.6,9.6);muro(e,c,9.6,9.6);muro(c,d,9.6,12);muro(d,g,12,12);muro(g,a,12,9.6)
  k.poli('cement','#7d827f',[h(a,9.6),h(e,9.6),h(d,12),h(g,12)],0,1,0);k.poli('cement','#7d827f',[h(e,9.6),h(c,9.6),h(d,12)],0,1,0)
  prisma(k,[[-2423,275.5],[-2432.6,274],[-2434.2,279.9],[-2439.6,285.6],[-2434.6,290.6]],Y+5.9,Y+10.6,'cement','#e3e3df','cement','#d4d5d2')
 }
 yield
 // Banda alta: paneles lisos al centro y persiana de lamas a los lados, sobre una viga blanca.
 franja(k,L,Y,'cement',gris,.12,3.3,.12,3.95);franja(k,L,Y,'solid',blanco,.05,3.95,.05,7.4,1,U-1)
 for(const i of [1,U-1]){const q=L[i],a=fuera(q,.05),e=fuera(q,-5),v=i===1?[-cafamS.d[0],-cafamS.d[1]]:cafamN.d;k.poli('solid',blanco,[[a[0],Y+5.9,a[1]],[e[0],Y+5.9,e[1]],[e[0],Y+7.4,e[1]],[a[0],Y+7.4,a[1]]],v[0],0,v[1])}
 franja(k,L,Y,'cement','#9b9f9d',.05,7.4,-5,7.4,1,U-1)
 const persiana=[[S,-cafamS.l/2,4.6],[N,-4.85,cafamN.l/2]]
 for(const [w,a,e] of persiana){
  k.panel(w,'solid','#3a4146',a,e,3.95,5.9,.0)
  if(fino){
   k.panel(w,'solid',blanco,a,e,5.72,5.9,.3)
   const M=Math.round((e-a)/.42)
   for(let i=0;i<M;i++){const t=a+.1+i*(e-a-.2)/M;k.cara(w,'solid','#d5d6d3',[[t,4.0],[t+.17,4.0],[t+.24,5.74],[t+.07,5.74]],.24);k.poli('solid','#a9adab',[k.P(w,t,4,.04),k.P(w,t,4,.24),k.P(w,t+.07,5.74,.24),k.P(w,t+.07,5.74,.04)],-w.f.d[0],0,-w.f.d[1])}
   k.techo(w,'solid',blanco,[[a,5.9,0],[e,5.9,0],[e,5.9,.3],[a,5.9,.3]])
   k.fondo(w,'solid','#8b908e',[[a,3.95,0],[e,3.95,0],[e,3.95,.3],[a,3.95,.3]])
  }
 }
 // Primer piso: siete puertas de vidrio en la curva; a los lados ventanas, taquilla con mostrador y muro blanco.
 franja(k,L,Y,'glass','#2f3a40',-.35,P,-.35,3.3,1,U-1)
 for(const [w,q] of [[S,-1],[N,1]]){
  // u va del extremo de la curva hacia afuera.
  const T=u=>w===S?4.6-u:-4.85+u,pan=(m,c,u,v,y0,y1,s)=>k.panel(w,m,c,Math.min(T(u),T(v)),Math.max(T(u),T(v)),y0,y1,s),F=w.f.l/2+(w===S?4.6:4.85)
  pan('cement',blanco,0,F,-1,3.3,0)
  pan('glass','#39464b',.25,4.2,P+(n?0:.2),3.1,.02)
  pan('glass','#39464b',7.6,11.2,P+.35,2.95,.02);pan('glass','#5d7276',11.4,F,P,3.1,.02)
  if(fino){
   pan('cement',blanco,2.4,4.2,P,P+1.05,.06)
   for(const u of [.25,2.4,4.2,7.6,8.8,10,11.2,12.6,13.9])pan('solid','#5f6668',u-.04,u+.04,u<5?P:P+.35,3.05,.05)
   pan('solid','#5f6668',7.6,11.2,P+.95,P+1,.05);k.caja(w,'solid','#e6e6e2',Math.min(T(2.35),T(4.25)),Math.max(T(2.35),T(4.25)),P+1.05,P+1.12,0,.42)
   pan('difusorVirrey','#8f8468',2.6,4.0,2.75,3.0,.04)
  }
  // Marquesina de vidrio del extremo.
  if(fino){const a=k.P(w,T(8.2),3.05,0),e=k.P(w,T(F),3.05,0),d=k.P(w,T(F),3.2,2.3),g=k.P(w,T(8.2),3.2,2.3);k.poli('glass','#8fb0ae',[a,e,d,g],0,1,0);k.poli('glass','#8fb0ae',[a,e,d,g],0,-1,0);for(const u of [8.2,(8.2+F)/2,F])k.vara(w,'#8c9294',[T(u),3.03,0],[T(u),3.18,2.3],.035)}
 }
 yield
 if(fino)franja(k,L,Y,'difusorVirrey','#e9dfc4',-.33,2.98,-.33,3.14,2,U-2)
 if(n){
  // Parales y manijas de las puertas, y plafones encendidos de noche.
  if(fino)for(let i=1;i<U;i++){const a=fuera(L[i],-.33);k.poli('solid','#c9ccca',[[a[0]-L[i].n[1]*.05,Y+P,a[1]+L[i].n[0]*.05],[a[0]+L[i].n[1]*.05,Y+P,a[1]-L[i].n[0]*.05],[a[0]+L[i].n[1]*.05,Y+3.3,a[1]-L[i].n[0]*.05],[a[0]-L[i].n[1]*.05,Y+3.3,a[1]+L[i].n[0]*.05]],L[i].n[0],0,L[i].n[1])}
  // Gradas de piedra: descanso oscuro y cuatro contrahuellas.
  franja(k,L,Y,'solid','#4a5054',2.6,P,-.35,P,1,U-1);franja(k,L,Y,'solid','#4a5054',2.6,P,0,P,0,1);franja(k,L,Y,'solid','#4a5054',2.6,P,0,P,U-1,U)
  const G=fino?4:1
  for(let i=0;i<G;i++){const s=2.6+i*.36,y=P-i*P/G;franja(k,L,Y,'cement',piedra,s,i===G-1?-.6:y-P/G,s,y);if(i<G-1)franja(k,L,Y,'cement',piedra,s+.36,y-P/G,s,y-P/G)}
  if(fino)for(const i of [0,U]){const a=fuera(L[i],0),e=fuera(L[i],2.6),v=i?cafamN.d:[-cafamS.d[0],-cafamS.d[1]];k.poli('cement',piedra,[[a[0],Y-.6,a[1]],[e[0],Y-.6,e[1]],[e[0],Y+P,e[1]],[a[0],Y+P,a[1]]],v[0],0,v[1])}
 }
 if(fino){
  // Riel de luces sobre la viga, con sus brazos.
  for(let i=1;i<U-1;i++){const q=L[i],e=L[i+1],a=fuera(q,.4),d=fuera(e,.4),h=Y+4.05;b2(k,'#54595b',[a[0],h,a[1]],[d[0],h,d[1]],.025)}
  for(let i=1;i<U;i+=2){const a=fuera(L[i],.1),e=fuera(L[i],.42);b2(k,'#54595b',[a[0],Y+3.7,a[1]],[e[0],Y+4.05,e[1]],.03);const l={f:frente([e[0]-L[i].n[1]*.12,e[1]+L[i].n[0]*.12],[e[0]+L[i].n[1]*.12,e[1]-L[i].n[0]*.12]),y:Y};k.caja(l,'difusorVirrey','#d8d8d2',-.12,.12,3.9,4.02,-.06,.08)}
  // Baranda de acero de la rampa norte.
  for(const y of [1.05,1.45])k.vara(N,'#a4a9aa',[2.8,y,2.5],[9.8,y,2.5],.025);for(let i=0;i<5;i++)k.vara(N,'#a4a9aa',[2.8+i*1.75,P,2.5],[2.8+i*1.75,1.45,2.5],.025)
 }
 // Aviso: cuadro azul con el nombre a pincel y «Teatro» sobre vidrio gris.
 {
  const t=1.05,w=N,s=.16;if(fino)k.caja(w,'solid','#8f9da1',t-.76,t+.76,1.78,3.34,.05,s-.01);k.panel(w,'solid','#164a94',t-.68,t+.68,2.38,3.22,s)
  if(fino){
   const c='#f1f3f3',z=s+.012,q=p=>p.map(([x,y])=>[t+(x-1)*.6,2.56+y*.5]),v=p=>trazo(k,w,c,q(p),.052,z)
   v([[.36,.88],[.25,1],[.1,.86],[.02,.5],[.07,.16],[.2,.02],[.38,.14]]);v([[.42,0],[.58,.92],[.72,0]]);v([[.47,.34],[.7,.34]])
   v([[.99,.98],[.9,1.06],[.84,.9],[.84,0]]);v([[.74,.5],[1.0,.52]])
   v([[1.02,0],[1.2,.92],[1.33,0]]);v([[1.08,.34],[1.3,.34]]);v([[1.42,0],[1.5,.92],[1.68,.3],[1.86,.92],[1.98,0]])
   letrero(fino?{...k,n:1}:k,w,suaves,'Teatro',t,1.92,.34,s,z,'#eef1f1',{sep:.07,pareja:true})
  }
 }
 yield
 // Plazoleta: adoquín oscuro con arcos claros, franja amarilla de la entrada, franja gris y rosetón.
 if(fino){
  const o=plazaCafam,h=.2
  anillo(k,'solid','#4b4e53',o,0,7,h,16)
  anillo(k,'solid','#4b4e53',o,7,14.2,h,28)
  for(const r of [8.6,13.2])anillo(k,'solid','#c9c4b6',o,r,r+.4,h+.05,28)
  const cinta=(c,a,e,d,g,M,y)=>{for(let i=0;i<M;i++){const f=(p,q,u)=>[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u],u=i/M,v=(i+1)/M;tapete(k,'solid',c,[f(a,d,u),f(e,g,u),f(e,g,v),f(a,d,v)],y)}}
  cinta('#c9a65a',[-2391.9,304.8],[-2387.2,297],[-2369,310],[-2366.3,306.4],7,h+.07);cinta('#a7a6a2',[-2380.2,313.9],[-2376.9,315.2],[-2371.4,292.6],[-2367.5,293.8],6,h+.085)
  anillo(k,'solid','#3f4347',o,2.2,4.7,h+.1,20);anillo(k,'solid','#c9c4b6',o,4.4,4.75,h+.115,20);anillo(k,'solid','#d9b43c',o,0,2.2,h+.115,14)
  // Cuatro cupos azules junto al sendero oriental.
  for(const p of [[-2388.6,257.9],[-2386.5,262.1],[-2377.6,279.3],[-2375.7,282.9]]){const u=[2.67,-1.25],v=[.95,1.95];tapete(k,'solid','#2f6fb5',[[p[0]-u[0]-v[0],p[1]-u[1]-v[1]],[p[0]+u[0]-v[0],p[1]+u[1]-v[1]],[p[0]+u[0]+v[0],p[1]+u[1]+v[1]],[p[0]-u[0]+v[0],p[1]-u[1]+v[1]]],h)}
 }
}
function b2(k,c,a,e,r){const w={f:{o:[0,0],d:[1,0],n:[0,1]},y:0};k.vara(w,c,[a[0],a[1],a[2]],[e[0],e[1],e[2]],r)}
// Muro del nombre al fondo de la plazoleta: hastial de aletas grises, torre blanca y seto.
function* dibujarAvisoCafam(k){
 if(!k.n)return
 const fino=k.n===2,f=avisoCafam,w={f,y:k.cota(f)},A=f.l/2,blanco='#dedcd3'
 k.caja(w,'cement',blanco,-A,A,-1,1.35,-1.1,0)
 k.cara(w,'cement',blanco,[[-A,1.35],[A,1.35],[2.2,3.3],[-2.2,3.3]],0);k.poli('cement','#7f8584',[k.P(w,-A-.3,1.3,.25),k.P(w,-2.2,3.35,.25),k.P(w,-2.2,3.35,-1.3),k.P(w,-A-.3,1.3,-1.3)],-.4,1,0);k.poli('cement','#7f8584',[k.P(w,A+.3,1.3,.25),k.P(w,2.2,3.35,.25),k.P(w,2.2,3.35,-1.3),k.P(w,A+.3,1.3,-1.3)],.4,1,0)
 if(fino)k.poli('cement',blanco,[k.P(w,-A,1.35,-1.1),k.P(w,A,1.35,-1.1),k.P(w,2.2,3.3,-1.1),k.P(w,-2.2,3.3,-1.1)],-f.n[0],0,-f.n[1]);k.poli('cement',blanco,[k.P(w,-A,-1,-1.1),k.P(w,A,-1,-1.1),k.P(w,A,1.35,-1.1),k.P(w,-A,1.35,-1.1)],-f.n[0],0,-f.n[1])
 k.caja(w,'cement',blanco,-1.6,1.6,1.3,6.6,-1.3,-.05);k.poli('cement',blanco,[k.P(w,-1.6,1.3,-1.3),k.P(w,1.6,1.3,-1.3),k.P(w,1.6,6.6,-1.3),k.P(w,-1.6,6.6,-1.3)],-f.n[0],0,-f.n[1])
 if(fino)letrero({...k,n:1},w,suaves,'Teatro Cafam',2.2,.5,.95,0,.03,'#45494b',{sep:.07,pareja:true})
 if(fino){
  k.panel(w,'solid','#6d7172',-6.6,-3.6,.62,.68,.02);k.panel(w,'solid','#6d7172',-6.2,-4,.86,.92,.02)
  for(let i=0;i<14;i++)k.copa({...w},-A+.6+i*(2*A-1.2)/13,.05,.95,.3)
 }
}
// Bloque de oficinas y clínica que abraza el teatro: concreto blanco, cintas de ventanas y lamas en las testas.
const alasCafam=[34,35,36,39,40,41],testas=[35,40]
function* dibujarSedeCafam(k,ring){
 const {n}=k,m=[-2420,272],Y=k.altura(...m)+.1,H=19.8,alto=3.3
 prisma(k,ring,Y-2,Y+H,'cement','#d3d3ce','cement','#7c827f')
 if(!n)return
 yield
 for(let i=0;i<ring.length;i++){
  const a=ring[i],e=ring[(i+1)%ring.length],l=Math.hypot(e[0]-a[0],e[1]-a[1]);if(l<7)continue
  const cerca=alasCafam.includes(i);if(n===1&&!cerca)continue
  let f=frente(a,e);const g=giro(ring);if(g>0)f=frente(e,a)
  const w={f,y:Y},A=f.l/2-.5
  for(let j=1;j<6;j++){
   const y=j*alto+.95;k.panel(w,'glass','#2f373b',-A,A,y,y+1.75,.05)
   if(n===2&&cerca){const M=Math.round(2*A/(testas.includes(i)?1.25:2.6));for(let q=0;q<=M;q++){const t=-A+q*2*A/M;k.cara(w,'solid','#dfdfda',[[t-.1,y-.1],[t+.1,y-.1],[t+.1,y+1.85],[t-.1,y+1.85]],.5);k.poli('solid','#b5b8b5',[k.P(w,t-.1,y-.1,.05),k.P(w,t-.1,y-.1,.5),k.P(w,t-.1,y+1.85,.5),k.P(w,t-.1,y+1.85,.05)],-f.d[0],0,-f.d[1]);k.poli('solid','#b5b8b5',[k.P(w,t+.1,y-.1,.05),k.P(w,t+.1,y-.1,.5),k.P(w,t+.1,y+1.85,.5),k.P(w,t+.1,y+1.85,.05)],f.d[0],0,f.d[1])}}
  }
  if(cerca)k.panel(w,'glass','#39444a',-A,A,.6,3,.05)
 }
}
const giro=r=>r.reduce((s,p,i)=>{const q=r[(i+1)%r.length];return s+p[0]*q[1]-q[0]*p[1]},0)

// ------------------------------------------------------------------ Teatro El Ensueño, con el colegio
const mayusculas={...palosMedios,'Á':[palosMedios.A[0],[...palosMedios.A[1],[.36,1.1,.5,1.3,.12]],[]],'Í':[palosMedios.I[0],[...palosMedios.I[1],[.08,1.1,.22,1.3,.12]],[]],B:[.66,[[.12,0,.12,1,.165],[.12,.92,.34,.92,.165],[.12,.51,.36,.51,.15],[.12,.08,.36,.08,.165]],[],[[.34,.72,.2,.2,-90,90,.165],[.36,.29,.22,.21,-90,90,.165]]],'Ñ':[palosMedios.N[0],[...palosMedios.N[1],[.2,1.2,.58,1.2,.13]],[]]}
const E={a:[-5833.9,14322.5],b:[-5837.6,14327.1],c:[-5842.3,14332.9],d:[-5843,14349.3],e:[-5842.5,14352],f:[-5826.3,14363.9],g:[-5813,14374.8],h:[-5794.1,14390.1],i:[-5763.2,14352.3],j:[-5795.5,14358.5],l:[-5823.4,14332.2],m:[-5809.2,14314.7],p:[-5821.9,14304.4]}
const torreE=frente(E.a,E.b),norteE=frente(E.b,E.c),oesteE=frente(E.c,E.d),surE=frente(E.e,E.f),escenaE=frente(E.f,E.g),alaE=frente(E.g,E.h),plazaE=frente(E.l,E.a),portalE=frente(E.m,E.l),bardaE=frente(E.p,E.m)
const teatroE=[E.a,E.b,E.c,E.d,E.e,E.f,E.g,E.j,E.l],alaSurE=[E.g,E.h,E.i,[-5781,14339.5],E.j]
const colegioE=[E.l,E.m,[-5802.2,14306.2],[-5799.8,14303.2],[-5772.4,14269.7],[-5785.1,14259.3],[-5778.1,14250.8],[-5744.7,14278.1],[-5750.7,14285.4],[-5751.6,14284.6],[-5762.9,14298.6],[-5764,14297.7],[-5768.5,14303.2],[-5765.1,14306],[-5760,14299.6],[-5747.3,14310],[-5759.1,14324.6],[-5774.2,14312.3],[-5769,14306],[-5770.5,14304.7],[-5783,14319.9],[-5785.7,14317.7],[-5788,14320.5],[-5762.1,14341.6],[-5767.8,14348.5],E.i,[-5781,14339.5],[-5799.8,14324],[-5813.7,14340.4]]
const alaPlazaE=[E.m,E.p,[-5814.9,14295.9],[-5802.2,14306.2]]
const suavesN=minusculas(.15),colegio={...suavesN,C:palosMedios.C,E:palosMedios.E,I:palosMedios.I,D:palosMedios.D,'.':[.2,[[.1,0,.1,.14,.14]],[]],l:[.22,[[.11,0,.11,1,.15]],[]],u:[.62,[[.105,.28,.105,.72,.15],[.515,0,.515,.72,.15]],[],[[.31,.28,.205,.205,180,360,.15]]],'ñ':[.62,[...suavesN.n[1],[.16,.9,.46,.9,.12]],[],suavesN.n[3]],g:[.64,[[.53,.0,.53,.72,.15]],[],[[.3,.36,.23,.29,0,360,.15],[.3,-.0,.23,.2,190,360,.15]]]}
// Emblema: caja escénica en perspectiva sobre los cerros. W es el ancho; claro dibuja las crestas.
function emblema(k,w,t,y,W,s,c,claro){
 const H=W*.58,q=(u,v)=>[t+(u-.5)*W,y+v*H],g=W*.022
 for(const p of [[[0,.3],[0,1],[1,1],[1,.3]],[[.26,.45],[.26,.72],[.74,.72],[.74,.45]],[[0,1],[.26,.72]],[[1,1],[.74,.72]]])trazo(k,w,c,p.map(a=>q(...a)),g,s)
 k.lamina(w,'solid',c,[[0,0],[1,0],[1,.33],[.86,.44],[.72,.4],[.6,.56],[.5,.44],[.4,.46],[.28,.56],[.16,.42],[0,.34]].map(a=>q(...a)),s)
 if(claro)for(const p of [[[.02,.12],[.2,.28],[.36,.16],[.52,.27]],[[.42,.08],[.62,.32],[.78,.18],[.98,.24]]])trazo(k,w,claro,p.map(a=>q(...a)),g*.55,s+.004)
}
function* dibujarEnsueno(k){
 const {n}=k,fino=n===2,Y=k.cota(oesteE)-.25,w=f=>({f,y:Y}),L='ladrilloFoto',piedra='#b99f7c',cem='#b5b1a6',vidrio='#93b3bd',osc='#22282c',negro='#1f2224'
 // Volúmenes: sala con vidriera, caja de la tramoya, ala de camerinos y colegio.
 const muro=(f,m,c,y0,y1,t0=-f.l/2,t1=f.l/2,s=0)=>k.panel(w(f),m,c,t0,t1,y0,y1,s)
 muro(torreE,L,piedra,-2,12.15,undefined,undefined,.12);for(const l of [-1,1])k.costado(w(torreE),L,piedra,[l*torreE.l/2,-.3],[l*torreE.l/2,.12],-2,12.15,l,0)
 muro(surE,L,piedra,-1.5,11.75,-surE.l/2,-3);muro(surE,'concretoFoto',cem,-1.5,11.4,-3,surE.l/2);muro(frente(E.d,E.e),L,piedra,-1.5,11.75)
 muro(plazaE,L,piedra,-2,11.75)
 muro(frente(E.j,E.l),'concretoFoto',cem,-3,11.4)
 for(const t of k.T.ShapeUtils.triangulateShape(teatroE.map(p=>new k.T.Vector2(...p)),[]))k.poli('cement','#7f8a72',t.map(i=>[teatroE[i][0],Y+11.4,teatroE[i][1]]),0,1,0)
 {
  // Sala: cubierta gris de dos aguas que asoma sobre el antepecho; tramoya de piedra de 17,6 m.
  const r=[[-5839,14338],[-5826.5,14329.5],[-5811.5,14345],[-5829,14359.5],[-5838,14352.5]];prisma(k,r,Y+11.4,Y+14,'cement','#a59c89','cement','#8d979b')
  const e=[E.f,E.g,[-5799.5,14359.5],[-5813,14347]];prisma(k,e,Y-2,Y+17.6,L,piedra,'cement','#dcdcd8')
  prisma(k,alaSurE,Y-3,Y+10.2,L,piedra,'cement','#76846a')
  prisma(k,colegioE,Y-4,Y+7.6,L,'#b39b7b','cement','#cfd0cb');prisma(k,alaPlazaE,Y-4,Y+4.6,L,'#b39b7b','cement','#7d8b70')
 }
 yield
 // Vidriera de tres pisos sobre la esquina: franjas de vidrio celeste, viga de concreto y primer piso transparente.
 for(const f of [norteE,oesteE]){
  const v=w(f),A=f.l/2
  k.panel(v,'concretoFoto',cem,-A,A,10.6,11.75,.06);k.panel(v,'concretoFoto',cem,-A,A,2.65,3.45,.1)
  k.panel(v,'glass',vidrio,-A,A,3.45,10.6,0);k.panel(v,'glass',osc,-A,A,.3,2.65,-.7);k.panel(v,'concretoFoto',cem,-A,A,-2,.3,0)
  if(!n)continue
  for(const y of [5.8,6.4,8.6,9.25])k.panel(v,'solid','#3d4a50',-A,A,y-.03,y+.03,.012)
  if(fino){
   k.fondo(v,'cement','#8e8b83',[[-A,2.65,-.7],[A,2.65,-.7],[A,2.65,.1],[-A,2.65,.1]]);k.techo(v,'cement','#8b8a84',[[-A,.3,-.7],[A,.3,-.7],[A,.3,0],[-A,.3,0]])
   const N=Math.round(2*A/1.35);for(let i=1;i<N;i++){const t=-A+i*2*A/N;for(const [a,e] of [[3.45,5.8],[6.4,8.6],[9.25,10.6]])k.panel(v,'solid','#7f9ba4',t-.012,t+.012,a,e,.01)}
   k.panel(v,'difusorVirrey','#8a7f66',-A+.3,A-.3,2.5,2.62,-.68)
   for(let i=0;i<=(f===oesteE?6:3);i++){const t=-A+.05+i*(2*A-.1)/(f===oesteE?6:3);k.panel(v,'solid',negro,t-.035,t+.035,.3,2.65,-.67)}
   for(let i=0;i<(f===oesteE?4:2);i++){const t=-A+1.6+i*(f===oesteE?4.4:4);k.caja(v,'solid','#4a4f51',t-.03,t+.03,11.3,11.36,.06,.6);k.caja(v,'difusorVirrey','#c9ccc9',t-.17,t+.17,11.12,11.34,.5,.62)}
  }
 }
 if(fino){
  // Tras el vidrio: hojas blancas con aspa, y los discos rojos.
  const v=w(oesteE);for(const [a,e] of [[-3.4,-.6],[0,.95],[5.2,6.3]]){k.panel(v,'solid','#d9dcda',a,e,.35,2.3,-.66);const M=Math.max(1,Math.round((e-a)/.95));for(let i=0;i<M;i++){const x=a+i*(e-a)/M,z=a+(i+1)*(e-a)/M;trazo(k,v,'#9ea5a5',[[x,.35],[z,2.3]],.02,-.65);trazo(k,v,'#9ea5a5',[[x,2.3],[z,.35]],.02,-.65);k.panel(v,'solid','#8f9696',z-.02,z,.35,2.3,-.648)}}
  for(const t of [2.95,-5.3])k.lamina(v,'solid','#a32638',arco(t,1.0,.62,.62,0,360,14).slice(0,-1),-.655)
  // Aviso blanco sobre el vidrio de la esquina norte.
  const c='#e6e9ea',z=w(norteE),s=-.65;k.panel(z,'solid','#2b2c36',-2.0,2.4,.35,2.6,-.665);emblema(k,z,.15,1.5,1.55,s,c,'#2b2c36')
  const q={...k,n:1};letrero(q,z,palosMedios,'TEATRO',.15,1.2,.15,s,s,c,{sep:.16,pareja:true});letrero(q,z,mayusculas,'EL ENSUEÑO',.15,.82,.27,s,s,c,{sep:.1,pareja:true});k.panel(z,'solid',c,-.95,1.25,.6,.65,s);k.panel(z,'solid',c,-1.1,-.42,1.26,1.28,s);k.panel(z,'solid',c,.72,1.4,1.26,1.28,s)
  // Muro verde de la esquina.
  k.caja(z,'solid','#2e3d25',3.2,3.95,.3,2.65,-.6,-.1);for(let i=0;i<34;i++){const t=3.2+.75*((i*7)%11)/10,y=.5+2.1*i/33,r=.2;k.cara(z,'solid',['#4d6b32','#3c5728','#6b8440','#8a6a2c'][i%4],[[t-r,y],[t,y-r*.8],[t+r,y+.05],[t,y+r]],-.08+.05*(i%3))}
 }
 yield
 // Torre: emblema, nombre y escudo de la Alcaldía Mayor.
 {
  const v=w(torreE),s=.14,q=k,negro='#1e2123'
  if(fino){
   emblema(k,v,.02,8.25,1.75,s,negro,piedra);letrero(q,v,mayusculas,'EL ENSUEÑO',.05,7.62,.24,s-.01,s+.03,negro,{sep:.5,pareja:true});letrero(q,v,palosMedios,'TEATRO',.05,7.32,.13,s-.01,s+.015,negro,{sep:.22,pareja:true})
   // Escudo: águila de alas abiertas en campo recortado, dentro de una orla de granadas.
   const y=5.35,e=p=>p.map(([a,b])=>[.02+a*.44,y+b*1.02])
   trazo(k,v,negro,e([[-1,1],[1,1],[1,.28],[.55,.06],[0,0],[-.55,.06],[-1,.28]]),.075,s,true)
   k.lamina(v,'solid',negro,e([[0,.1],[.14,.24],[.4,.22],[.28,.36],[.66,.48],[.5,.54],[.74,.72],[.44,.68],[.4,.84],[.16,.66],[.12,.86],[-.12,.86],[-.16,.66],[-.4,.84],[-.44,.68],[-.74,.72],[-.5,.54],[-.66,.48],[-.28,.36],[-.4,.22],[-.14,.24]]),s)
   const r={...k,n:1};letrero(r,v,mayusculas,'ALCALDÍA MAYOR',.02,5.08,.13,s,s,negro,{sep:.07,pareja:true});letrero(r,v,mayusculas,'DE BOGOTÁ D.C.',.02,4.88,.13,s,s,negro,{sep:.07,pareja:true})
   for(const t of [-1.25,1.4]){k.vara(v,negro,[t,12.1,.12],[t,11.5,.55],.02);k.caja(v,'difusorVirrey','#c9ccc9',t-.17,t+.17,11.1,11.45,.45,.6)}
  }
  if(n)k.caja(v,'cement','#6f6a60',-torreE.l/2-.05,torreE.l/2+.05,12.15,12.27,-.3,.2)
 }
 // Puerta del público, del lado de la plazoleta.
 if(n){const v=w(plazaE);k.panel(v,'glass',osc,-1,6.4,-1.1,2.2,.02);k.panel(v,'concretoFoto',cem,-1.4,6.8,2.2,2.9,.12);if(fino){for(let i=0;i<=5;i++)k.panel(v,'solid',negro,-1+i*1.48-.03,-1+i*1.48+.03,-1.1,2.2,.05);k.fondo(v,'cement','#8e8b83',[[-1.4,2.2,0],[6.8,2.2,0],[6.8,2.2,.12],[-1.4,2.2,.12]]);k.panel(v,'difusorVirrey','#e3d8bb',-.8,6.2,2.02,2.15,.05)}}
 // Costado de la Transversal 70C: concreto con franja clara, puerta, ventanas angostas y el emblema grande de la tramoya.
 if(fino){
  const v=w(surE);k.panel(v,'solid','#cfcdc6',.6,1.7,-1,11.2,.012);for(const y of [3.6,7.2])k.panel(v,'solid','#8f8c84',-3,6.8,y-.02,y+.02,.012);k.panel(v,'solid','#54585a',1.9,2.8,-.3,1.8,.02)
  for(const y of [1.2,4.2,8.2])k.panel(v,'glass','#7f939a',7.6,9.4,y,y+2.3,.02)
  const u=w(escenaE),negro='#20252a';emblema(k,u,-.1,13.3,3.7,.03,negro,piedra);letrero(k,u,mayusculas,'EL ENSUEÑO',0,12.55,.46,.0,.05,negro,{sep:.46,pareja:true});letrero(k,u,palosMedios,'TEATRO',0,11.85,.26,0,.03,negro,{sep:.22,pareja:true})
  for(const [t,y] of [[-6,8],[-.4,8.2],[6.2,8.6]])k.caja(u,'difusorVirrey','#c9ccc9',t-.2,t+.2,y,y+.25,.2,.42)
 }
 if(n){
  // Ala de camerinos: portón negro, ventanas corridas y cornisa de concreto.
  const v=w(alaE),A=alaE.l/2;k.panel(v,L,piedra,-A,-7.2,10.2,11.3,0);k.panel(v,'solid',negro,-A+.15,-7.9,-.4,1.95,.02);k.panel(v,'concretoFoto',cem,-7.1,A,9.2,10.25,.35)
  for(const y of [7.1,9.95])k.panel(v,'glass',osc,-A+.2,-8,y,y+.4,.03)
  for(let i=0;i<3;i++){const t=-6.9+i*6.35;k.panel(v,'glass','#5b676b',t+.3,t+5.7,2.95,5.05,.03);k.panel(v,'solid',negro,t+.3,t+5.7,-.4,2.25,.02);k.panel(v,'concretoFoto',cem,t,t+6.2,2.3,2.9,.12);if(fino){k.panel(v,'concretoFoto',cem,t,t+6.2,5.1,5.7,.12);for(const u of [.6,4.4])k.panel(v,'glass',osc,t+u,t+u+1,6.65,8.75,.03);for(let j=0;j<=6;j++)k.panel(v,'solid',negro,t+.3+j*.9-.025,t+.3+j*.9+.025,2.95,5.05,.05);k.panel(v,'solid',negro,t+.3,t+5.7,4.4,4.46,.05)}}
 }
 yield
 // Portal del colegio: rejas de madera, viga y ventanas angostas; barda de tablas con su pilar.
 if(n){
  const v=w(portalE),A=portalE.l/2,G=-1.1;k.panel(v,'solid','#5e3d29',-A+.3,A-.2,G-.6,2.2,.03);k.panel(v,'concretoFoto',cem,-A,A,2.2,3.3,.35)
  const z=w(bardaE),B=bardaE.l/2;k.panel(z,'solid','#5a4334',-B,B,G-.8,3.1,.05);k.caja(z,L,piedra,-7,-3.9,G-.8,7,-.1,.35)
  if(fino){
   for(let i=0;i<=8;i++)k.panel(v,'solid','#3b2619',-A+.3+i*(2*A-.5)/8-.05,-A+.3+i*(2*A-.5)/8+.05,G-.6,2.2,.05);for(const y of [-.2,1.1])k.panel(v,'solid','#3b2619',-A+.3,A-.2,y-.05,y+.05,.052)
   for(const [a,e] of [[-.3,3],[3.8,7.5],[-2.1,-1.2]])k.panel(v,'glass',osc,a,e,5.6,6.25,.02);k.panel(v,'glass',osc,-3,-2.4,3.5,6.25,.02)
   letrero({...k,n:1},v,colegio,'Colegio El Ensueño I.E.D.',-6.1,3.95,.34,.02,.02,'#2b2723',{sep:.08,pareja:true,inclina:.2})
   for(let y=G+.1;y<3;y+=.34)k.panel(z,'solid','#47342a',-3.9,B,y,y+.07,.06)
   for(let y=G+.1;y<3;y+=.34)k.panel(z,'solid','#47342a',-B,-7,y,y+.07,.06)
  }
  // Ventanas del colegio hacia sus patios y la calle.
  if(fino)for(let i=2;i<colegioE.length;i++){const a=colegioE[i],e=colegioE[(i+1)%colegioE.length],l=Math.hypot(e[0]-a[0],e[1]-a[1]);if(l<10)continue;let f=frente(a,e);if(giro(colegioE)>0)f=frente(e,a);for(const y of [.6,4])k.panel(w(f),'glass','#4c5a60',-l/2+.8,l/2-.8,y,y+1.7,.04)}
 }
 if(!fino)return
 // Plazoleta de arena que comparte con el colegio.
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){const [a,e,d,g]=[[-5831.5,14298.2],[-5842.3,14313.4],[-5828.6,14326.4],[-5815.6,14314.9]],q=(u,v)=>[0,1].map(x=>(a[x]*(1-u)+e[x]*u)*(1-v)+(g[x]*(1-u)+d[x]*u)*v);tapete(k,'solid','#c9ae82',[q(i/4,j/4),q((i+1)/4,j/4),q((i+1)/4,(j+1)/4),q(i/4,(j+1)/4)],.2)}
 // Jardín: prado, reja negra de tres barras y setos.
 const prado=(f,t0,t1,s0,s1,M)=>{for(let i=0;i<M;i++){const a=t0+(t1-t0)*i/M,e=t0+(t1-t0)*(i+1)/M;tapete(k,'grass','#8aa35e',[en(f,a,s0),en(f,e,s0),en(f,e,s1),en(f,a,s1)],.2)}}
 prado(oesteE,-9,8.4,.05,5.6,5);prado(norteE,-3.7,4.2,.05,6,3);prado(torreE,-2.9,3,.2,5,2);prado(surE,-9.6,10,.05,4.6,5);prado(escenaE,-8.4,6.6,.05,4,4)
 {
  const p=[en(norteE,-2,5),en(norteE,4,5.2),en(oesteE,-7,4.6),en(oesteE,8,4.6),en(surE,-9,1.2)]
  for(let i=0;i<p.length-1;i++){
   const [a,e]=[p[i],p[i+1]],l=Math.hypot(e[0]-a[0],e[1]-a[1]),M=Math.max(1,Math.round(l/2.4)),q=(u,h)=>{const x=a[0]+(e[0]-a[0])*u,z=a[1]+(e[1]-a[1])*u;return [x,k.altura(x,z)+h,z]}
   for(let j=0;j<=M;j++)b2(k,negro,q(j/M,.1),q(j/M,1.25),.03);for(const h of [.45,.72,.98,1.22])for(let j=0;j<M;j++)b2(k,negro,q(j/M,h),q((j+1)/M,h),.018)
  }
  for(let i=0;i<13;i++){const c=en(oesteE,-7+i*1.15,1.7+.8*(i%3)),g={f:frente([c[0]-1,c[1]],[c[0]+1,c[1]]),y:k.altura(...c)};k.copa(g,0,.45,0,.42+.12*(i%2))}
  for(let i=0;i<7;i++){const c=en(torreE,-2.6+i*.95,2.6),g={f:frente([c[0]-1,c[1]],[c[0]+1,c[1]]),y:k.altura(...c)};k.copa(g,0,.5,0,.5)}
 }
}

// ------------------------------------------------------------------ Teatro Villa Mayor, su plazoleta y los dos salones vecinos
const villa=frente([-2373,11852.9],[-2386.2,11862.9]),plazaVilla=en(villa,0,6.6)
const naveVilla=[en(villa,-8.3),en(villa,8.3),en(villa,8.3,-33),en(villa,-8.3,-33)]
const crema='#c3a873',ladrilloV='#8d5540'
function* dibujarVilla(k){
 const {n}=k,fino=n===2,w={f:villa,y:k.cota(villa)},A=8.3,L='ladrilloFoto',m='concretoFoto',z=-1.25,cristal='#59676c'
 // Nave de ladrillo a dos aguas; el frente lleva marco de concreto crema y frontón.
 for(const l of [-1,1]){
  k.costado(w,L,ladrilloV,[l*A,0],[l*A,-33],-1.5,6.3,l,0)
  k.poli('cement','#6f7475',[k.P(w,l*8.85,7.1,.55),k.P(w,0,8.4,.55),k.P(w,0,8.4,-33.4),k.P(w,l*8.85,7.1,-33.4)],l*villa.d[0]*.15,1,l*villa.d[1]*.15)
  k.costado(w,m,'#a59c86',[l*8.85,.55],[l*8.85,-33.4],6.3,7.1,l,0)
  k.fondo(w,m,'#8c8574',[[l*A,6.3,.55],[l*8.85,6.3,.55],[l*8.85,6.3,-33.4],[l*A,6.3,-33.4]])
  if(fino)for(let i=0;i<6;i++){const s=-2-i*5.8;k.costado(w,m,crema,[l*(A+.14),s],[l*(A+.14),s-.5],-1.5,6.3,l,0);if(i<5)k.costado(w,'glass',cristal,[l*(A+.03),s-1.6],[l*(A+.03),s-4.6],4.4,5.6,l,0)}
 }
 k.poli(L,ladrilloV,[k.P(w,-A,-1.5,-33),k.P(w,A,-1.5,-33),k.P(w,A,7.1,-33),k.P(w,-A,7.1,-33)],-villa.n[0],0,-villa.n[1]);k.poli(L,ladrilloV,[k.P(w,-A,7.1,-33),k.P(w,A,7.1,-33),k.P(w,0,8.4,-33)],-villa.n[0],0,-villa.n[1])
 yield
 // Frontón con molduras.
 k.cara(w,m,'#b9ad92',[[-8.85,7.1],[-8.3,6.3],[8.3,6.3],[8.85,7.1]],.55);k.cara(w,m,'#b9ad92',[[-8.85,7.1],[8.85,7.1],[0,8.4]],.55)
 if(n)k.fondo(w,m,'#857f70',[[-A,6.3,z],[A,6.3,z],[A,6.3,.55],[-A,6.3,.55]])
 if(fino){
  for(const [y,h] of [[0,.1],[-.2,.07]])for(const l of [-1,1])k.cara(w,'solid','#5b5344',[[l*(8.85+y),7.1+y*.7],[0,8.4+y*.9],[0,8.4+y*.9-h],[l*(8.85+y),7.1+y*.7-h]],.57)
  k.panel(w,'solid','#8a7f68',-8.4,8.4,6.42,6.47,.57);k.panel(w,'solid','#8a7f68',-6.3,6.3,6.75,6.79,.57);for(const l of [-1,1])k.caja(w,m,crema,l*7.95-.45,l*7.95+.45,7.0,7.8,-.9,.1)
  k.vara(w,'#7d8284',[.2,8.3,.2],[.35,10.3,.2],.025)
 }
 // Marco del primer piso: machones, viga y zócalo.
 const pan=(c,a,e,y0,y1,s=0,q=m)=>k.panel(w,q,c,a,e,y0,y1,s)
 pan(crema,-A,A,3.8,4.35);pan(crema,-A,-7.7,-1.5,3.8);pan(crema,-3.2,-2.95,-1,3.8);pan(crema,1.3,1.6,-1,3.8);pan(crema,8.0,A,-1.5,3.8);pan(crema,-7.7,-3.2,-1.5,.7);pan(crema,-2.95,1.3,-1.5,.4)
 pan(cristal,-7.7,-3.2,.7,3.8,-.25,'glass');pan(cristal,-2.95,1.3,.4,3.8,-.5,'glass')
 pan(ladrilloV,1.6,8.0,-1.5,2.5,-.01,L);pan(crema,1.6,8.0,2.5,3.35,.03);pan('#6b3f30',1.6,8.0,3.35,3.8,-.01,L)
 // Segundo piso retirado detrás del balcón.
 pan(crema,-A,A,4.35,6.3,z);k.techo(w,m,'#9a927e',[[-A,4.35,z],[A,4.35,z],[A,4.35,0],[-A,4.35,0]])
 for(const l of [-1,1])k.caja(w,m,crema,l*7.95-.35,l*7.95+.35,4.35,6.3,z,-.02)
 if(n){
  pan(cristal,-7.1,-3.05,4.45,6.15,z+.03,'glass');pan(ladrilloV,-2.75,1.05,5.1,6.2,z+.03,L);pan(ladrilloV,1.38,6.1,4.4,6.2,z+.02,L);pan(cristal,2.25,5.55,4.45,6.15,z+.04,'glass');pan('#4d2f26',6.1,7.3,4.4,6.2,z+.03,L)
  // Gradas de la entrada.
  for(let i=0;i<(fino?2:1);i++)k.caja(w,m,'#bba992',-6.6,2.9,-1,.4-i*.2,0,1.5+i*.38)
 }
 if(fino){
  const n1={...k,n:1},c='#e3e7e6'
  for(const t of [-6.25,-5.4,-4.55,-3.7])k.panel(w,'solid','#23282a',t-.03,t+.03,4.45,6.15,z+.05);for(const y of [4.45,5.3,6.1])k.panel(w,'solid','#23282a',-7.1,-3.05,y,y+.05,z+.05)
  for(const t of [2.25,3.05,3.88,4.7,5.5])k.panel(w,'solid','#23282a',t,t+.05,4.45,6.15,z+.06)
  // Baranda de vidrio con parales de acero.
  k.vara(w,'#b9bdbc',[-8.05,5.35,-.12],[8.05,5.35,-.12],.03);for(let i=0;i<=11;i++){const t=-8.0+i*16/11;k.vara(w,'#b9bdbc',[t,4.35,-.12],[t,5.35,-.12],.022)}
  k.panel(w,'solid','#aeb4ae',-1.35,-.3,4.5,5.2,-.1);for(let i=0;i<5;i++)k.panel(w,'solid','#6e7673',-1.25,-.4,4.62+i*.11,4.65+i*.11,-.095)
  // Nombre en blanco sobre la vitrina y, adentro, telón rojo y luces.
  letrero(n1,w,palosMedios,'TEATRO VILLA MAYOR',-5.42,2.12,.3,-.23,-.23,c,{sep:.12,pareja:true});letrero(n1,w,mayusculas,'ALCALDÍA LOCAL DE ANTONIO NARIÑO',-5.4,1.93,.105,-.23,-.23,c,{sep:.1,pareja:true});k.panel(w,'solid',c,-7.25,-3.6,2.05,2.065,-.23)
  k.panel(w,'solid','#4a1a1d',-1.6,.7,1.1,3.4,-.48);k.panel(w,'difusorVirrey','#a89a78',-7.5,-3.4,3.62,3.74,-.23);k.panel(w,'difusorVirrey','#a89a78',-2.8,1.15,3.62,3.74,-.48)
  for(const t of [-2.93,-.86,-.8,1.24])k.panel(w,'solid','#3a4042',t,t+.05,.4,3.8,-.47);k.panel(w,'solid','#c3c9c8',-1.0,-.95,1.3,2.2,-.45);k.panel(w,'solid','#c3c9c8',-.7,-.65,1.3,2.2,-.45)
  for(const [a,e,y,s] of [[-7.7,-3.2,.7,-.25],[-2.95,1.3,.4,-.5]]){k.techo(w,m,crema,[[a,y,s],[e,y,s],[e,y,0],[a,y,0]]);k.costado(w,m,crema,[a,s],[a,0],y,3.8,1,0);k.costado(w,m,crema,[e,s],[e,0],y,3.8,-1,0);k.fondo(w,m,'#8c7a55',[[a,3.8,s],[e,3.8,s],[e,3.8,0],[a,3.8,0]])}
  // Rampa con baranda verde.
  k.poli(m,'#b3a58d',[k.P(w,2.9,.4,.05),k.P(w,8.6,-.02,.05),k.P(w,8.6,-.02,1.4),k.P(w,2.9,.4,1.4)],0,1,0);k.poli(m,'#a89a82',[k.P(w,2.9,-1,1.4),k.P(w,8.6,-1,1.4),k.P(w,8.6,-.02,1.4),k.P(w,2.9,.4,1.4)],villa.n[0],0,villa.n[1])
  for(const h of [.35,.68,1])k.vara(w,'#2f4a38',[2.95,.4+h,1.35],[8.6,h,1.35],.028);for(let i=0;i<=4;i++){const t=2.95+i*5.65/4,y=.4-i*.1;k.vara(w,'#2f4a38',[t,y,1.35],[t,y+1,1.35],.03)}
 }
}
// Plazoleta: rueda de cintas de ladrillo, radios y tres materas de cemento.
function* dibujarPlazaVilla(k){
 if(k.n<2)return
 const o=plazaVilla,c='#9c4f3a',h=.2,rayo=(a,e,g)=>{const l=Math.hypot(e[0]-a[0],e[1]-a[1]),x=-(e[1]-a[1])/l*g,z=(e[0]-a[0])/l*g,M=Math.ceil(l/3);for(let i=0;i<M;i++){const q=u=>[a[0]+(e[0]-a[0])*u,a[1]+(e[1]-a[1])*u],[p,r]=[q(i/M),q((i+1)/M)];tapete(k,'pavers',c,[[p[0]+x,p[1]+z],[p[0]-x,p[1]-z],[r[0]-x,r[1]-z],[r[0]+x,r[1]+z]],h)}}
 for(let i=0;i<6;i++)tapete(k,'concretoFoto','#aaa79d',[en(villa,-9+i*3,0),en(villa,-6+i*3,0),en(villa,-6+i*3,4),en(villa,-9+i*3,4)],.17)
 anillo(k,'pavers',c,o,5.8,6.05,h,28);anillo(k,'pavers',c,o,1.7,1.95,h,14)
 for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.atan2(villa.n[1],villa.n[0]),d=[Math.cos(a),Math.sin(a)];rayo([o[0]+d[0]*1.95,o[1]+d[1]*1.95],[o[0]+d[0]*(i>2&&i<6?11:i?5.8:4.4),o[1]+d[1]*(i>2&&i<6?11:i?5.8:4.4)],.11)}
 for(const t of [-5.4,0,5.4]){
  const p=en(villa,t,6.6),w={f:{...villa,o:p},y:k.altura(...p)+.18};k.caja(w,'concretoFoto','#a8a59b',-.45,.45,-.3,.85,-.45,.45);for(const y of [.05,.3,.55])k.caja(w,'solid','#7f7c73',-.46,.46,y,y+.04,-.46,.46)
  for(const [y,r] of [[1.15,.36],[1.55,.28],[1.95,.18]])k.copa(w,0,y,0,r)
 }
}
// Salón comunal de ladrillo con cuerpo de piedra y techo verde; al occidente, nave de teja roja con hastial blanco.
function* dibujarSalones(k,verde,roja){
 const {n}=k,fino=n===2
 if(verde){
  const c=verde.reduce((a,p)=>[a[0]+p[0]/verde.length,a[1]+p[1]/verde.length],[0,0]),Y=k.altura(...c)+.1,f=frente(verde[1],verde[2]);prisma(k,verde,Y-1,Y+5.6,'ladrilloFoto','#9a5f45','cement','#5e8a66')
  const F=frente(verde[0],verde[3]),fr=F.n[1]<0?F:frente(verde[3],verde[0]),o=frente(verde[3],verde[2]),oe=o.n[0]<0?o:frente(verde[2],verde[3]),a={f:fr,y:Y},e={f:oe,y:Y},A=fr.l/2,B=oe.l/2
  k.caja(a,'ladrilloFoto','#7d7468',-A-.05,A+.05,-1,6.9,-6,.1)
  if(fino){for(const t of [-3.6,-1.2,2.6])for(const y of [.9,3.9])k.panel(a,'glass','#3c4649',t,t+1.3,y,y+1.2,.12);k.panel(a,'solid','#e6e4dd',.4,1.7,-.2,2.2,.12)
   for(let i=0;i<4;i++)for(const y of [1,3.8]){const t=-B+1.5+i*3.2;k.panel(e,'glass','#3c4649',t,t+1.1,y,y+1.2,.03)}}
 }
 if(roja){
  const [,,d,g,h,i]=roja,a=[-2404.1,11880.3],F=frente(a,h).n[1]<0?frente(a,h):frente(h,a),w={f:F,y:k.cota(F)},A=F.l/2,D=-34,Y=w.y,L='ladrilloFoto'
  for(const l of [-1,1]){k.costado(w,L,'#9a5f45',[l*A,0],[l*A,D],-1.5,4.2,l,0);k.poli('clay','#a4473c',[k.P(w,l*(A+.6),3.95,.3),k.P(w,0,6.5,.3),k.P(w,0,6.5,D-.3),k.P(w,l*(A+.6),3.95,D-.3)],l*F.d[0]*.4,1,l*F.d[1]*.4)
   if(fino)for(let j=0;j<7;j++){const s=-1-j*4.9;k.costado(w,'concretoFoto',crema,[l*(A+.15),s],[l*(A+.15),s-.45],-1.5,4,l,0);if(j<6){k.costado(w,'glass','#5b676b',[l*(A+.03),s-1.7],[l*(A+.03),s-3.3],1.1,2.7,l,0);k.costado(w,'solid','#dcd8cb',[l*(A+.05),s-2.47],[l*(A+.05),s-2.53],1.1,2.7,l,0)}}}
  for(const [s,v] of [[0,1],[D,-1]]){const p=[[-A,-1.5],[A,-1.5],[A,4.2],[-A,4.2]],q=[[-A,4.2],[A,4.2],[0,6.45]];for(const r of [p,q])k.poli('concretoFoto',v>0?'#d8d4c6':crema,r.map(([t,y])=>k.P(w,t,y,s)),F.n[0]*v,0,F.n[1]*v)}
  if(n)k.panel(w,L,'#9a5f45',-A,A,-1.5,1.1,.03)
  if(fino)for(const t of [-3.8,2.4])k.panel(w,'glass','#5b676b',t,t+1.5,1.5,2.9,.04)
 }
 yield
}

// ------------------------------------------------------------------ Teatro Patria, en el Cantón Norte
const patria=frente([1245.2,-1593.4],[1245.2,-1624.4]),navePatria=[[1185.6,-1601.8],[1186.3,-1620.8],[1231.2,-1619.5],[1240,-1619.4],[1240,-1597],[1227.2,-1597],[1227.4,-1600.6]]
function* dibujarPatria(k){
 const {n}=k,fino=n===2,w={f:patria,y:k.cota(patria)-.1},Y=w.y,F=1,blanco='#d9dbd9',pizarra='#59646a',pizarra2='#6d797e',S=-5,B=-9.5,acero='#a7a59e',rojizo='#5a2320'
 const vol=(t0,t1,y0,y1,s0,s1,m,c,mt='cement',ct='#8d8f8c')=>{k.panel(w,m,c,t0,t1,y0,y1,s1);k.costado(w,m,c,[t0,s0],[t0,s1],y0,y1,-1,0);k.costado(w,m,c,[t1,s0],[t1,s1],y0,y1,1,0);k.poli(m,c,[k.P(w,t0,y0,s0),k.P(w,t1,y0,s0),k.P(w,t1,y1,s0),k.P(w,t0,y1,s0)],-patria.n[0],0,-patria.n[1]);if(mt)k.techo(w,mt,ct,[[t0,y1,s0],[t1,y1,s0],[t1,y1,s1],[t0,y1,s1]])}
 // Nave a dos aguas, cuerpo retirado con friso de pizarra, caja blanca y foyer.
 // La nave es de ladrillo con machones crema y su cubierta baja hacia el fondo.
 const D0=-15,D1=-59,izq=s=>-8.1+(s-D0)/(D1-D0)*.95,der=s=>10.3+(s-D0)/(D1-D0)*1.5,baja=s=>(s-D0)/(D1-D0)*5.4,q=(t,y,s)=>k.P(w,t,y,s),d=patria.d,N=patria.n
 for(const [l,f] of [[-1,izq],[1,der]]){
  k.poli('ladrilloFoto','#945a44',[q(f(D0),-1.5,D0),q(f(D1),-1.5,D1),q(f(D1),12.2-baja(D1),D1),q(f(D0),12.2,D0)],d[0]*l,0,d[1]*l)
  k.poli('cement','#8f9291',[q(f(D0)+l*.3,12.1,B+.1),q(f(D1)+l*.3,6.7,D1-.2),q(2.3,9.2,D1-.2),q(1.1,14.6,B+.1)],d[0]*l*.3,1,d[1]*l*.3)
  if(fino)for(let i=0;i<=8;i++){const s=D0-.1-i*5.4,t=f(s)+l*.1;if(s>D1){k.costado(w,'concretoFoto',crema,[t,s],[t,s-.4],-1.5,12-baja(s),l,0);if(i<8&&i>1)k.costado(w,'concretoFoto',crema,[f(s)+l*.05,s-.4],[f(s-5.4)+l*.05,s-5.4],4.3,4.55,l,0)}}
 }
 k.poli('ladrilloFoto','#945a44',[q(izq(D1),-1.5,D1),q(der(D1),-1.5,D1),q(der(D1),6.8,D1),q(izq(D1),6.8,D1)],-N[0],0,-N[1]);k.poli('ladrilloFoto','#945a44',[q(izq(D1),6.8,D1),q(der(D1),6.8,D1),q(2.3,9.2,D1)],-N[0],0,-N[1])
 k.poli('cement',blanco,[q(-7.6,12.3,B),q(10,12.3,B),q(1.1,14.6,B)],N[0],0,N[1])
 vol(-7.85,10.1,6,12.35,-17,B,'cement',blanco);k.panel(w,'cement',pizarra,-7.85,10.1,11.2,12.35,B+.03)
 vol(-8.2,10.3,4.6,9.85,-17.5,S,'cement',blanco)
 vol(-12,10.3,-1.5,4.6,-17.5,S,'cement',blanco,null)
 // Losa del pórtico: borde de pizarra sobre filete blanco; da la vuelta por la Calle 106.
 vol(-14.7,14.7,4.5,5.55,-14,0,'cement',pizarra);vol(-14.6,14.6,4.13,4.5,-14,-.05,'solid','#e2e3e0',null);k.fondo(w,'cement','#b9b8b2',[[-14.6,4.13,-14],[14.6,4.13,-14],[14.6,4.13,-.05],[-14.6,4.13,-.05]])
 yield
 // Tarima y gradas de piedra negra.
 k.techo(w,'cement','#77797a',[[-14.7,F,-14],[14.7,F,-14],[14.7,F,.6],[-14.7,F,.6]])
 const G=fino?4:1;for(let i=0;i<G;i++)k.caja(w,'cement','#3d4346',-12.2,14.7+i*.36,-1,F-i*F/G,.2,.6+i*.36)
 k.costado(w,'cement','#3d4346',[14.7,-14],[14.7,.6],-1.5,F,1,0);k.costado(w,'cement','#3d4346',[-14.7,-14],[-14.7,.2],-1.5,F,-1,0);k.panel(w,'cement','#3d4346',-14.7,-12.2,-1.5,F,.2)
 // Laja amarilla, puertas de madera roja y paño gris.
 k.panel(w,'paving','#c3a878',-12,-3.7,F,4.13,S+.03);k.panel(w,'solid','#231a19',-3.7,5.35,F,4.13,S+.04);k.panel(w,'cement','#aab0b0',5.35,10.3,F,4.13,S+.03);k.panel(w,'cement','#4a5557',5.35,10.3,F,1.75,S+.06)
 for(let i=0;i<8;i++){const t=-12+i*3.61;k.vara(w,acero,[t,F,-.7],[t,4.13,-.7],fino?.21:.24)}
 if(n)for(let i=1;i<4;i++)k.vara(w,acero,[13.27,F,-.7-i*3.5],[13.27,4.13,-.7-i*3.5],fino?.21:.24)
 if(!fino)return
 for(let i=0;i<4;i++){const a=-3.45+i*2.2;k.panel(w,'solid',rojizo,a,a+1.9,F,3.35,S+.07);k.panel(w,'glass','#3a3436',a+.15,a+.87,1.5,3.15,S+.09);k.panel(w,'glass','#3a3436',a+1.03,a+1.75,1.5,3.15,S+.09);k.panel(w,'solid','#2a1211',a+.93,a+.97,F,3.35,S+.09);k.panel(w,'glass','#30383b',a,a+1.9,3.45,4.0,S+.07);for(const t of [a+.8,a+1.04])k.panel(w,'solid','#c0b48c',t,t+.05,1.9,2.4,S+.1)}
 for(let i=0;i<5;i++){const t=-11.5+i*1.55;k.panel(w,'glass','#30383b',t,t+.55,2.95,3.95,S+.05)}
 // Lajas irregulares y losas de pizarra por tonos.
 for(let i=0;i<46;i++){const t=-11.8+((i*37)%80)/10,y=1.1+((i*53)%28)/10,a=.22+.05*(i%4);if(y>2.6&&(t+11.5)%1.55<.75||t+a>-3.8)continue;k.cara(w,'solid',['#d2bb8d','#a88c5e','#b89c6b','#cdb27e'][i%4],[[t-a,y],[t-a*.2,y-a*.7],[t+a,y+.03],[t+a*.3,y+a*.6]],S+.045)}
 for(let i=0;i<34;i++){const t=-14.6+((i*61)%286)/10,y=4.55+.5*(i%2);k.panel(w,'solid',[pizarra2,'#4b555b','#75817f'][i%3],t,Math.min(14.7,t+1.1),y,y+.47,.012)}
 for(let i=0;i<14;i++){const t=-7.8+((i*47)%168)/10,y=11.25+.55*(i%2);k.panel(w,'solid',[pizarra2,'#4b555b','#c2b49a'][i%3],t,t+1.05,y,y+.5,B+.04)}
 // Nombre en verde sobre la pizarra.
 letrero(k,w,palosMedios,'TEATRO  PATRIA',.65,4.72,.54,.015,.09,'#2f7a45',{sep:.17,pareja:true})
 // Bastidor de la valla, vacío como en la foto, con sus paneles blancos.
 {const s=S+.35,[a,e,y0,y1]=[-6.3,7.85,6.6,9.8];for(const y of [y0,y1])k.panel(w,'solid','#24282a',a,e,y-.06,y+.06,s);k.panel(w,'solid','#24282a',a,1.8,8.2,8.26,s);for(const t of [a,-5.2,-3.85,-2.05,-.5,.8,2.0,3.7,6.6,e])k.panel(w,'solid','#24282a',t-.04,t+.04,y0,y1,s);k.panel(w,'solid','#e9ebea',a,e,y0,y1,S+.08);for(const t of [a,-2.05,3.7,e])k.vara(w,'#24282a',[t,y1,s],[t,y1,S],.03)}
 for(const t of [-6.9,-5.9,-5,6.2,7.4,8.4])k.panel(w,'glass','#30383b',t,t+.45,10.4,10.65,B+.03)
 // Plafones del pórtico y reflectores del nombre.
 for(let i=0;i<7;i++){const t=-10.2+i*3.61;k.fondo(w,'difusorVirrey','#e8dcc0',[[t-.25,4.12,-2.9],[t+.25,4.12,-2.9],[t+.25,4.12,-2.4],[t-.25,4.12,-2.4]])}
 for(const t of [-1.6,.65,2.9]){k.vara(w,'#54595b',[t,5.55,-.1],[t,5.75,.55],.02);k.caja(w,'difusorVirrey','#c9ccc9',t-.15,t+.15,5.62,5.78,.5,.72)}
 yield
 // Plazoleta de ladrillo con su murete, y el monumento del medallón.
 for(let i=0;i<5;i++)for(let j=0;j<2;j++){const z=-1624.5+i*4.4,x=1246.6+j*2.7;tapete(k,'pavers','#a5654e',[[x,z],[x+2.7,z],[x+2.7,z+4.4],[x,z+4.4]],.2)}
 const m={f:frente([1252.2,-1602.4],[1252.2,-1624.6])};m.y=k.cota(m.f)-.15;for(const [a,e] of [[-11.1,-3.5],[2.5,11.1]])k.caja(m,'ladrilloFoto','#8f5a46',a,e,-.6,.55,-.4,0)
 const o={f:frente([1250.4,-1598.6],[1250.4,-1601.4]),y:k.altura(1250.4,-1600)+.15};k.caja(o,'cement','#4d5356',-2.1,2.1,-.4,.25,-1.6,1.1);k.caja(o,'solid','#2c2f33',-.75,.75,.25,2.7,-.6,.3);k.poli('solid','#2c2f33',[k.P(o,-.75,.25,-.6),k.P(o,.75,.25,-.6),k.P(o,.75,2.7,-.6),k.P(o,-.75,2.7,-.6)],-1,0,0)
 for(const [r,c,s] of [[.98,'#6d5a34',-.12],[.8,'#a58a4e',-.1],[.3,'#6d5a34',-.09]])k.lamina(o,'solid',c,arco(0,3.65,r,r,0,360,18).slice(0,-1),s);k.lamina({...o,f:frente([1250.4,-1601.4],[1250.4,-1598.6])},'solid','#6d5a34',arco(0,3.65,.98,.98,0,360,18).slice(0,-1),.13);k.lamina(o,'solid','#8f9395',arco(0,1.75,.28,.33,0,360,12).slice(0,-1),.32)
}

// ------------------------------------------------------------------ Reparto, choques y pisos
export function* dibujar(b,t,n,datos,altura,T){
 if(!predios[t.id])return
 suelo=altura
 const k=taller(b,altura,T,n),lote=new Map(datos[1].map(p=>[p[0],p[3]]))
 if(t.id==='-9_2'&&lote.has(1431180109)){yield* dibujarCafam(k);yield* dibujarAvisoCafam(k)}
 if(t.id==='-23_56'&&lote.has(2208904752))yield* dibujarEnsueno(k)
 if(t.id==='-9_47'){if(lote.has(2215327234)){yield* dibujarVilla(k);yield* dibujarPlazaVilla(k)}yield* dibujarSalones(k,lote.get(2215327233),lote.get(2215327235))}
 if(t.id==='5_-6'&&lote.has(1325069044))yield* dibujarPatria(k)
 if(t.id==='-10_1'&&lote.has(159284471))yield* dibujarSedeCafam(k,lote.get(159284471))
}
const huellas={2208904752:[teatroE,alaSurE,colegioE,alaPlazaE],2215327234:[naveVilla],1325069044:[navePatria]}
export const huellasNacional=id=>huellas[id]
export function murosInstitucionales(id,caja){
 const pon=(f,t,s,a,l)=>{const p=en(f,t,s);caja(p[0],p[1],a,l,Math.atan2(f.d[1],f.d[0]))}
 if(id==='-9_2'){pon(avisoCafam,0,-.5,avisoCafam.l,1.3);pon(cafamN,6.3,2.5,7,.12)}
}
let suelo=null
const terrazas=[[andenCafam,andenCafam,-5.8,5.6,-7,-1.4,.6,4,.36],[cafamS,andenCafam,-9.75,4.6,0,2.6,.6,4,.36],[cafamN,andenCafam,-4.85,10,0,2.6,.6,4,.36],[villa,villa,-6.6,2.9,-.4,1.5,.4,2,.38],[patria,patria,-12.2,14.7,-5,.6,.9,4,.36],[patria,patria,10.3,14.7,-14,-5,.9,1,.36]]
export const pisoMuelle=(x,z)=>suelo?pisoEn(terrazas,suelo,x,z):null
// Árbol del mapa que la foto no muestra: caía sobre la rueda de la plazoleta de Villa Mayor.
const talados={'-9_47':[[-2386.9,11853.9]]}
export function arboladoOnce(id,d){const t=talados[id];if(t)d[3]=d[3].filter(([x,z])=>!t.some(q=>Math.hypot(q[0]-x,q[1]-z)<.6))}
// Para la prueba: puertas, letreros [nombre, color, placa, frente, ancho], lo que sale del lote y las gradas.
export const accesos=[['Teatro Cafam',[-2396.4,300.4]],['El Ensueño, por la plazoleta',en(plazaE,2.5,.8)],['Colegio El Ensueño',en(portalE,0,.8)],['Teatro Villa Mayor',en(villa,-.8,.7)],['Teatro Patria',en(patria,.8,-4.2)]]
export const letrerosTeatros=[['Aviso Cafam','#f1f3f3','#164a94',cafamN,[1,1.4]],['Muro Teatro Cafam','#45494b','#dedcd3',avisoCafam,[6,8.4]],['El Ensueño, torre','#1e2123','#b99f7c',torreE,[2.4,3.1]],['El Ensueño, tramoya','#20252a','#b99f7c',escenaE,[4.4,5.8]],['TEATRO VILLA MAYOR','#e3e7e6','#59676c',villa,[3.3,4.4]],['TEATRO PATRIA','#2f7a45','#59646a',patria,[5.6,7]]]
export const salientes=[[cafamS,-10,14,0,4.2],[cafamN,-14,10.3,0,4.2],[avisoCafam,-9,9,-2,1.6],[frente([-2410,300.3],[-2350,300.3]),-16,16,-62,62],[oesteE,-14,14,-1,7],[norteE,-10,8,-1,7],[torreE,-4,4,-1,6],[surE,-12,12,-1,5],[escenaE,-9,9,-1,4.5],[bardaE,-9,9,-1,.6],[plazaE,-8,8,-1,2],[portalE,-13,13,0,32],[villa,-9.5,9.5,-35,3.6],[villa,-13,13,0,19],[frente([-2414.5,11888.2],[-2404.1,11880.3]),-8,8,-1,1],[patria,-16,18,-60,7.2]]
export const subidas=[['Teatro Cafam',[-2396.6,300.6],.3,[-2388.5,302]],['Teatro Villa Mayor',en(villa,-1,.8),.2,en(villa,-1,4)],['Teatro Patria',en(patria,0,-2),.5,en(patria,0,3)]]
// Tope de triángulos propios por celda: lejos, media distancia y cerca.
export const topes={'-9_2':[120,250,7000],'-10_1':[250,450,8600],'-23_56':[210,430,8000],'-9_47':[160,520,9000],'5_-6':[320,700,9000]}
