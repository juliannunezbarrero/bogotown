// Centro Comercial Portoalegre, Cra. 58 con calle 137B: frente blanco de hastiales (arcos, puntas y escalonados) con paños azules,
// cubiertas azules a lo largo de cada hastial, torre del cine y pérgola curva sobre la entrada de carros.
// La huella es la del edificio (OpenStreetMap); el predio de Catastro llega hasta el andén e incluye el parqueadero de adelante.
import {cupo} from './cupos.js'
import {arco,cinta,palabra,inclinar,mover,placa,disco,poner} from './almacenesMarcas.js'
const celda='-15_-16',predio=2212595200
const {hypot,cos,sin,PI,max}=Math
const huella=[[-3823.6,-4394],[-3816.6,-4271.8],[-3765.4,-4275],[-3771.7,-4384.2],[-3795.2,-4382.8],[-3795.9,-4395.8]]
export const sustituye=(id,sector)=>id===predio&&sector===celda
export function huellasHayuelos(id){if(id===predio)return [huella]}
const setos=[[-3743.6,-4281,-3744.4,-4300],[-3745.6,-4324,-3747.4,-4352],[-3747.8,-4358,-3749.2,-4378]]
export function murosInstitucionales(id,rect){
 if(id===celda)for(const [x,z,X,Z] of setos)rect((x+X)/2,(z+Z)/2,hypot(X-x,Z-z),1.1,Math.atan2(Z-z,X-x),0,false)
}
export function arboladoOnce(id,d){
 if(id!==celda||d[2].some(z=>z[3]==='portoalegre'))return
 d[2].push([5,[[-3764.8,-4277],[-3770.8,-4383],[-3751.5,-4384],[-3746,-4277.5]],'asfalto','portoalegre'])
 d[3]=d[3].filter(([x,z])=>!(x>-3772&&x<-3749&&z>-4383&&z<-4276))
}
// Dos filas de carros en batería entre la fachada y la jardinera.
export const parqueaderos=[{id:'predio.portoalegre',cupos:Array.from({length:62},(_,i)=>{const k=i%31,f=i<31,z=-4282-k*3.1,x=(f?-3762.4:-3752)-k*.176;return cupo(x,z,f?-PI/2:PI/2,{ocupado:(i*17+5)%23<16})}).filter((_,i)=>i<31||i-31<6||i-31>14)}]
const blanco='#eceef0',azul='#5a80ae',techo='#44709f',vidrio='#4a5a62',persiana='#4d3f36'
// --- Logos, trazados sobre foto (Cra. 58 # 137A-54, ene 2025) ---
function logoPortoalegre(){
 // Siete casitas en abanico, de atrás hacia adelante, y el nombre a pincel en curva.
 const casa=(c,x,w,h,giro,capa)=>[[c,[[-w/2,0],[w/2,0],[w/2,h*.78],[-w/2,h*.78]],capa],[c,[[-w/2,h*.78],[w/2,h*.78],[0,h]],capa]].map(([c,p,k])=>[c,p.map(([u,v])=>[x+u*cos(giro)+v*sin(giro),1.15+.16*x*x+v*cos(giro)-u*sin(giro)]),k])
 const o=[...casa('#e8642c',-1.05,.34,.8,-.5,1),...casa('#e8542c',1.05,.34,.8,.5,1),...casa('#2f6fd0',-.72,.44,1.2,-.3,2),...casa('#6a3a86',.72,.44,1.2,.3,2),...casa('#d5458c',0,.62,1.62,0,3),...casa('#8fc63f',-.42,.44,.92,-.14,4),...casa('#f0b92c',.42,.44,.92,.14,4)]
 const P=[ // letra: trazos en una caja de alto 1
  [[[.1,0],[.18,1]],[[0,.92],[.35,1.08],[.6,.85],[.45,.55],[.14,.48]]],
  [[[.28,.55],[.06,.4],[.08,.12],[.3,0],[.5,.2],[.48,.45],[.28,.55]]],
  [[[.08,.55],[.12,0]],[[.12,.35],[.3,.56],[.46,.5]]],
  [[[.24,.95],[.18,.12],[.34,0],[.48,.08]],[[0,.6],[.5,.66]]],
  [[[.28,.55],[.06,.4],[.08,.12],[.3,0],[.5,.2],[.48,.45],[.28,.55]]],
  [[[.46,.5],[.2,.55],[.04,.25],[.2,.02],[.44,.25],[.48,.55],[.5,.1],[.62,.02]]],
  [[[.12,1.05],[.1,.1],[.24,0]]],
  [[[.06,.28],[.42,.36],[.36,.55],[.14,.5],[.06,.2],[.24,0],[.48,.1]]],
  [[[.46,.5],[.2,.55],[.04,.28],[.2,.05],[.42,.25],[.48,.55],[.44,-.3],[.2,-.42],[.04,-.28]]],
  [[[.08,.55],[.12,0]],[[.12,.35],[.3,.56],[.46,.5]]],
  [[[.06,.28],[.42,.36],[.36,.55],[.14,.5],[.06,.2],[.24,0],[.5,.12]]]]
 let x=-1.66;const paso=[.36,.29,.27,.27,.29,.33,.17,.29,.31,.27,.3]
 P.forEach((l,i)=>{const m=x+.14,g=m*.24;for(const t of l)for(const q of cinta(t.map(([u,v])=>[x+u*.52*cos(g)-v*.6*sin(g),.28+.12*m*m+v*.6*cos(g)+u*.52*sin(g)]),.085))o.push(['#262527',q,1]);x+=paso[i]})
 return o
}
function logoCine(){
 // Dos ces enlazadas, con filete claro, y el nombre de trazo redondo.
 const s=[...arco(-.62,2.5,.62,.62,35,285,11),[-.12,2.05],[.12,2.55],...arco(.62,2.2,.62,.62,140,-10,7).slice(0,0)]
 const izq=[...arco(-.62,2.5,.62,.62,40,300,12)],der=[...arco(.62,2.2,.62,.62,160,-0,0).slice(0,0),...arco(.62,2.2,.62,.62,320,60,12)]
 const union=[izq.at(-1),[.02,2.28],der.at(-1)],o=[]
 for(const [g,c,k] of [[.42,'#2e3150',1],[.05,'#8d92ad',2]])for(const t of [izq,der,union])for(const q of cinta(t,g))o.push([c,q,k])
 const C=[arco(.3,.42,.3,.42,50,310,8)],I=[[[0,0],[0,.84]]],N=[[[0,0],[0,.55],...arco(.26,.55,.26,.29,180,0,6),[.52,0]]],E=[[...arco(.3,.42,.3,.42,60,300,8)],[[.02,.42],[.46,.42]]],O=[arco(.38,.42,.38,.42,0,360,12)],L=[[[0,.84],[0,.12],[.1,0],[.42,0]]],M=[[[0,0],[0,.6],...arco(.19,.62,.19,.22,180,0,4),[.38,.1],[.38,.62],...arco(.57,.62,.19,.22,180,0,4),[.76,0]]],B=[[[0,0],[0,.84],[.3,.84],[.44,.66],[.3,.46],[0,.46]],[[.3,.46],[.48,.24],[.32,0],[0,0]]],A=[[[0,0],[0,.5],...arco(.27,.5,.27,.34,180,0,6),[.54,0]],[[0,.32],[.54,.32]]]
 let x=0;const l=[[C,.62],[I,.2],[N,.74],[E,.7],[0,.3],[C,.68],[O,.96],[L,.56],[O,.96],[M,.98],[B,.68],[I,.2],[A,.54]],total=l.reduce((a,q)=>a+q[1],0)
 for(const [t,w] of l){if(t)for(const p of t)for(const q of cinta(p.map(([u,v])=>[(x+u-total/2)*.56,v*.62+.35]),.075))o.push(['#2e3150',q,1]);x+=w}
 return o
}
function logoOlimpica(){
 // Banda roja, gota blanca con la llama azul y naranja, y el nombre en negrilla inclinada.
 const gota=(c,k,x,y,z)=>[...disco(c,x,y,.46*k,12,z),[c,[[x-.42*k,y+.15*k],[x+.42*k,y+.15*k],[x+.1*k,y+.95*k]],z]]
 return [placa('#d8232e',-9.6,9.6,0,1.7),...gota('#ffffff',1,-4.6,.62,1),...gota('#2a55b0',.74,-4.6,.6,2),...gota('#ee7a26',.42,-4.55,.5,3),...mover(inclinar(palabra('OLIMPICA','#ffffff',{w:.86,h:1.02,g:.27}),.2),.6,.34,1,1)]
}
export function* dibujar(b,t,n,d,altura,T){
 if(t.id!==celda)return
 const A=[-3765.5,-4277],B=[-3771.6,-4383],L=hypot(B[0]-A[0],B[1]-A[1]),u=(B[0]-A[0])/L,v=(B[1]-A[1])/L,Y=altura(-3768,-4330)+.1,rgb=c=>new T.Color(c)
 // s hacia la derecha de quien mira desde la 58; o hacia la calle.
 const P=(s,y,o=0)=>{const x=A[0]+u*s-v*o,z=A[1]+v*s+u*o;return [x,Y+y-altura(x,z),z]}
 const cara=(m,c,p,uv)=>b.face(m,p,rgb(c),uv??(p.length===3?[0,0,1,0,.5,1]:[0,0,1,0,1,1,0,1]))
 const poli=(c,p,o,m='solid')=>{for(const t of T.ShapeUtils.triangulateShape(p.map(q=>new T.Vector2(...q)),[])){const g=t.map(i=>p[i]);if((g[1][0]-g[0][0])*(g[2][1]-g[0][1])-(g[1][1]-g[0][1])*(g[2][0]-g[0][0])<0)g.reverse();cara(m,c,g.map(([s,y])=>P(s,y,o)))}}
 const rect=(c,a,e,l,h,o,m)=>cara(m??'solid',c,[P(a,l,o),P(e,l,o),P(e,h,o),P(a,h,o)])
 const costado=(c,s,o0,o1,l,h,der)=>{const p=[P(s,l,o1),P(s,l,o0),P(s,h,o0),P(s,h,o1)];cara('solid',c,der?p:p.reverse())}
 const alto=6.2,H=4.4
 const contorno={
  punta:w=>[[0,0],[w,0],[w,.8],[w/2+.6,H],[w/2-.6,H],[0,.8]],
  arco:w=>[[0,0],[w,0],...arco(w/2,.5,w/2,H-.7,0,180,10)],
  escalon:w=>{const p=[[0,0],[w,0]];for(let i=0;i<5;i++){const x=w-i*w*.085;p.push([x,.8+i*.72],[x-w*.085,.8+i*.72])}for(let i=4;i>=0;i--){const x=i*w*.085;p.push([x+w*.085,.8+i*.72],[x,.8+i*.72])}return p}}
 // Cubierta azul acanalada detrás de cada hastial, hasta el fondo del edificio.
 const cumbre=(s0,w,base,f0,f1,forma,h)=>{const p=forma==='arco'?arco(w/2,.35,w/2,h-.7,0,180,n?6:4):[[w,.5],[w/2,h-.3],[0,.5]];for(let i=1;i<p.length;i++){const [a,y]=p[i-1],[e,z]=p[i];b.face('urbano',[P(s0+a,base+y,f0),P(s0+a,base+y,f1),P(s0+e,base+z,f1),P(s0+e,base+z,f0)],rgb(techo),[0,-9,0,-9,hypot(e-a,z-y)*1.6,-8,hypot(e-a,z-y)*1.6,-8])}}
 function hastial(s0,w,tipo,pinta,o){
  poli(blanco,contorno[tipo](w).map(([s,y])=>[s0+s,alto+y]),o)
  cumbre(s0,w,alto,o-.02,-46,tipo,H)
  if(!n||tipo==='punta'&&w===11)return
  const m=s0+w/2
  if(pinta)poli(azul,(tipo==='arco'?[[w*.1,.1],[w*.9,.1],...arco(w/2,.5,w*.4,H-1.5,0,180,8)]:[[w*.08,.1],[w*.92,.1],[w*.92,.6],[w/2+.5,H-.9],[w/2-.5,H-.9],[w*.08,.6]]).map(([s,y])=>[s0+s,alto+y]),o+.03)
  for(const g of [-1,1]){const q=tipo==='arco'?[[g*.12,.9],...arco(0,.9,w*.24,1.9,g>0?0:180,90,4),[g*.12,2.8]]:[[g*.12,.9],[g*w*.27,.9],[g*w*.2,1.5],[g*.12,3]];poli(vidrio,q.map(([s,y])=>[m+s,alto+y]),o+.06)}
  if(n===2){const [x,y,z]=P(m,alto+H-.1,o-.25);b.box('solid',rgb(blanco),x,y+.45,z,.5,1.5,1.1,0);b.box('solid',rgb(blanco),x,y+1.3,z,.4,.4,.7,0)}
 }
 const serie=[['arco',1],['escalon',0],['punta',1],['arco',0],['punta',1],['arco',1],['punta',1],['escalon',0],['logo',0],['escalon',0],['arco',1],['punta',1]],ancho=serie.map(([k])=>k==='logo'?11:8.65),k=(L-11)/(11*8.65)
 let s=0
 for(const [i,[tipo,pinta]] of serie.entries()){
  const logo=tipo==='logo',w=logo?11:ancho[i]*k,o=logo?2.6:0
  // Primer piso: vitrinas entre columnas, y encima la franja de avisos.
  rect(blanco,s,s+w,-1.2,alto,o)
  if(logo){costado(blanco,s,0,o,-1.2,alto+.8,false);costado(blanco,s+w,0,o,-1.2,alto+.8,true)}
  if(n){const r=logo?1:2;for(let j=0;j<r;j++)rect(vidrio,s+.5+j*(w-.5)/r,s+(j+1)*(w-.5)/r,.15,3.5,o+.04,'glass')}
  if(n===2)for(let j=0;j<3;j++)rect('#d9dadb',s+.5+(w-1)*j/2-.05,s+.5+(w-1)*j/2+.05,.15,3.5,o+.07)
  hastial(s,w,logo?'punta':tipo,pinta&&!logo,o)
  if(logo&&n){rect('#3a4750',s+1.4,s+w-1.4,4,6.3,o+.09,'glass')}
  if(logo)poner(b,n?logoPortoalegre():[],(a,h,z)=>P(s+w/2+a,h,o+.12+z),0,alto+.35,1.35)
  s+=w;if(i%3===2)yield
 }
 const w=8.65*k
 poner(b,n?logoOlimpica():[placa('#d8232e',-9.6,9.6,0,1.7)],(a,h,z)=>P(a,h,.12+z),w+.1,4.15,w*1.98/19.2)
 // Torre del cine y su cuerpo menor: muro blanco, arco azul con persianas y cubierta abovedada.
 for(const [a,e,o,f,h,g] of [[w*5.75,w*8.1,-3.5,-28,17.6,3.2],[w*4.6,w*5.7,-6,-26,14.4,2.2]]){
  const m=(a+e)/2,r=(e-a)/2
  poli(blanco,[[a,alto],[e,alto],[e,h],...arco(m,h,r,g,0,180,10),[a,h]],o)
  if(n){poli(azul,[[a+.3,h-.3],[e-.3,h-.3],...arco(m,h,r-.35,g-.4,8,172,9)],o+.04)
   const c=n===2?(r>6?4:2):0;for(let j=0;j<c;j++){const x0=m+(j-c/2)*r*.42+.15,x1=x0+r*.42-.3,y=x=>h+(g-.8)*Math.sqrt(max(0,1-((x-m)/(r-.6))**2));poli(persiana,[[x0,h],[x1,h],[x1,y(x1)],[x0,y(x0)]],o+.08)}}
  costado(blanco,a,f,o,alto,h,false);costado(blanco,e,f,o,alto,h,true)
  const p=arco(m,h,r,g,0,180,n?8:5);for(let i=1;i<p.length;i++){const [q,y]=p[i-1],[z,x]=p[i];b.face('urbano',[P(q,y,o-.02),P(q,y,f),P(z,x,f),P(z,x,o-.02)],rgb(techo),[0,-9,0,-9,2,-8,2,-8])}
  if(n<2)continue
  const [x,y,z]=P(m,h+g+.6,o-.3);b.box('solid',rgb(blanco),x,y,z,.6,1.6,1.1,0)
 }
 if(n){const m=w*6.45;poner(b,logoCine(),(a,h,z)=>P(m+a,h,-3.4+z),0,13.1,1.12);rect('#17191d',w*7.05,w*7.98,13,16.8,-3.36);rect('#2b3f63',w*7.1,w*7.93,13.15,16.65,-3.33)}
 yield
 // Los otros costados: muro blanco con remate azul, sin vitrinas.
 for(let i=0;i<huella.length;i++){
  if(i===2)continue
  const [x,z]=huella[i],[X,Z]=huella[(i+1)%huella.length],q=(m,c,l,h,o=0)=>{const D=hypot(X-x,Z-z),nx=(Z-z)/D*o,nz=-(X-x)/D*o,g=[[x,z],[X,Z]].map(([a,e])=>[a+nx,e+nz]);const p=[[g[0],l],[g[0],h],[g[1],h],[g[1],l]].map(([[a,e],y])=>[a,Y+y-altura(a,e),e]);b.face(m,p,rgb(c),[0,0,0,1,1,1,1,0])}
  q('solid',blanco,-1.6,alto+.7);if(n)q('solid',azul,alto-.5,alto+.2,.05)
 }
 for(const t of T.ShapeUtils.triangulateShape(huella.map(q=>new T.Vector2(...q)),[])){const g=t.map(i=>huella[i]);if((g[1][0]-g[0][0])*(g[2][1]-g[0][1])-(g[1][1]-g[0][1])*(g[2][0]-g[0][0])>0)g.reverse();b.face('urbano',g.map(([x,z])=>[x,Y+alto+.4-altura(x,z),z]),rgb('#7d93ab'),[0,-2,0,-2,0,-2])}
 // Fondo de los hastiales, que se ve por encima de Accanto.
 for(const o of [-46])cara('solid',blanco,[P(L,alto,o),P(0,alto,o),P(0,alto+.9,o),P(L,alto+.9,o)])
 if(!n)return
 yield
 // Pérgola curva sobre la entrada de carros y jardineras contra el andén.
 const c=[-3752,-4312],R=5.2,Q=(a,o)=>[c[0]+o,altura(...c)+.2+4.9*sin(a)-altura(c[0]+o,c[1]+R*cos(a)),c[1]+R*cos(a)],N=n===2?10:6
 for(let i=0;i<N;i++){const a=PI*(.06+.88*i/N),e=PI*(.06+.88*(i+1)/N);for(const g of [0,1]){const p=[Q(a,-4.5),Q(a,4.5),Q(e,4.5),Q(e,-4.5)];b.face('solid',g?p.reverse():p,rgb(g?'#b8b3a4':'#cfcabb'),[0,0,1,0,1,1,0,1])}
  if(n===2)for(const o of [-4.5,4.5]){const y=q=>[q[0],q[1]-.55,q[2]],p=Q(a,o),q=Q(e,o);b.rod('solid',rgb('#85888a'),y(p),y(q),.05,.05,4);b.rod('solid',rgb('#85888a'),p,y(q),.03,.03,3)}}
 for(const o of [-4.4,4.4])for(const g of [-1,1])b.rod('solid',rgb('#85888a'),[c[0]+o,0,c[1]+g*R*.98],[c[0]+o,1.4,c[1]+g*R*.98],.09,.09,5)
 for(const [x,z,X,Z] of setos){const l=hypot(X-x,Z-z),g=Math.atan2(Z-z,X-x);b.box('grass',rgb('#7d9a5c'),(x+X)/2,.45,(z+Z)/2,l,.95,1,g);if(n===2)b.box('grass',rgb('#d8c348'),(x+X)/2-1.3,.3,(z+Z)/2,l*.8,.6,1,g)}
}
