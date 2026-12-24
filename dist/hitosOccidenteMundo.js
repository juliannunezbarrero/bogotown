// Parque Mundo Aventura (Carrera 71D con Calle 1 Sur): entrada con su letrero, vías, plazas, atracciones, árboles.
// Planta: aérea de Esri y OSM. Formas y colores: fotos de 2015 a 2026 y panorámica aérea de julio de 2023. La malla está en source/predios/cerramientos/mundoAventura.json.
import {marco,registro,redondo,rect} from './hitosOccidentePiezas.js'
const {max,min,hypot,sin,cos,PI,abs,round,atan2,ceil}=Math

// u sigue hacia el oriente y v hacia el sur, donde queda la entrada. El eje de la avenida interior es u=92.
export const MUNDO=marco(-5400,9640,.929,-.37)
const azul='#2f7fc4',blanco='#eef0ee',gris='#9da3a6',negro='#2c3033',naranja='#ef7d2b',amarillo='#f5c92e',rosa='#e2568f',verde='#8dc63f',morado='#5d2f63',lima='#a9c938',rojo='#c73a35',tono=['#c73a35','#f5c92e','#2f7fc4','#8dc63f','#ef7d2b','#e2568f']

// Torre de celosía cuadrada: parales, anillos y diagonales.
function celosia(k,u,v,w,y0,y1,c,{r=.1,paso=3.2,w1=w}={}){
 const {n}=k,N=n===2?round((y1-y0)/paso):n?round((y1-y0)/paso/2):0
 const q=(i,y)=>{const t=(y-y0)/(y1-y0),a=(w+(w1-w)*t)/2;return [u+(i===1||i===2?a:-a),v+(i>1?a:-a),y]}
 for(let i=0;i<4;i++)k.barra('solid',c,q(i,y0),q(i,y1),n?r:r*2.2,4)
 for(let j=0;j<N;j++){
  const a=y0+(y1-y0)*j/N,e=y0+(y1-y0)*(j+1)/N
  for(let i=0;i<4;i++){k.barra('solid',c,q(i,e),q((i+1)%4,e),r*.6,3);k.barra('solid',c,q((i+j)%2?i:(i+1)%4,a),q((i+j)%2?(i+1)%4:i,e),r*.6,3)}
 }
}
// Carpa redonda de gajos de dos colores, con faldón.
function carpa(k,u,v,r,y,alto,a,c,N=16,faldon=.7){
 const M=k.n===2?N:8,p=i=>{const t=i/M*2*PI;return [u+r*cos(t),v+r*sin(t)]}
 for(let i=0;i<M;i++){
  const [A,B]=[p(i),p(i+1)],col=i%2?a:c
  k.b.face('solid',[k.P(...B,y),k.P(...A,y),k.P(u,v,y+alto)],col,[0,0,1,0,1,1])
  k.b.face('solid',[k.P(...A,y-faldon),k.P(...B,y-faldon),k.P(...B,y),k.P(...A,y)],col)
 }
}
// Disco: a menos de 20 cm es un piso y sigue el terreno; más arriba es una tapa a nivel.
const disco=(k,u,v,r,y,c,mat='solid',N=k.n===2?20:10)=>y<.2?k.pisoLibre(redondo(u,v,r,N),c,mat,.215+y*.3):k.tapa(redondo(u,v,r,N),y,mat,c)
// Galpón con muros y cubierta curva o a dos aguas.
function nave(k,w,d,h,techo,muro,{curva=0,rayas=null,abierta=false,cenefa='#e9ebe6'}={}){
 const {n,b}=k,N=curva&&n?6:2,a=-w/2,e=-d/2
 const y=t=>curva?h+curva*sin(PI*t):h+(t<.5?t:1-t)*w*.16
 for(let i=0;i<N;i++){
  const t=i/N,s=(i+1)/N,M=rayas&&n?6:1
  for(let j=0;j<M;j++){const v0=e+d*j/M,v1=e+d*(j+1)/M;b.face('steel',[k.P(a+w*t,v1,y(t)),k.P(a+w*s,v1,y(s)),k.P(a+w*s,v0,y(s)),k.P(a+w*t,v0,y(t))],rayas&&j%2?rayas:techo)}
  if(!abierta)for(const [v,g] of [[-e,1],[e,-1]]){const q=[k.P(a+w*t,v,h-.1),k.P(a+w*s,v,h-.1),k.P(a+w*s,v,y(s)),k.P(a+w*t,v,y(t))].filter((p,i,r)=>hypot(p[0]-r[(i+3)%4][0],p[1]-r[(i+3)%4][1],p[2]-r[(i+3)%4][2])>.02);if(q.length>2)b.face('solid',g>0?q:q.reverse(),muro,q.length===3?[0,0,1,0,1,1]:undefined)}
 }
 if(abierta){if(n)for(const u of [a+.3,-a-.3])for(let v=e+.4;v<=-e;v+=max(3,(d-.8)/round(d/5)))k.barra('solid',gris,[u,v,-.4],[u,v,h],.09,4)}
 else{
  k.prisma(rect(a,-a,e,-e),-2,h,'solid',muro,null)
  // Puerta en los testeros, franja de ventanas en los costados y una cenefa clara.
  if(n)for(const [A,B] of [[[a,-e],[-a,-e]],[[-a,-e],[-a,e]],[[-a,e],[a,e]],[[a,e],[a,-e]]]){
   const f=k.cara(A,B),testero=A[1]===B[1],p=min(3,f.L*.4)
   f.pa('solid',cenefa,0,h-.55,f.L,.45,.04)
   if(testero){f.pa('solid','#dfe2df',f.L/2-p/2-.12,0,p+.24,2.7,.04);f.pa('solid','#2d3438',f.L/2-p/2,0,p,2.58,.06)}
   else if(n===2)for(let u=1;u<f.L-2.6;u+=3.4){f.pa('solid','#dfe2df',u,1.1,2.3,1.3,.04);f.pa('glass',0x3a4850,u+.08,1.18,2.14,1.14,.06)}
  }
 }
}

// ---------- Letrero de la entrada: placa con dos aros y nombre, sobre una columna pintada con volutas ----------
// Las cotas salen de la foto de frente: 1 unidad = 100 píxeles; E la pasa a metros.
const E=.98
function letreroMundo(k){
 const {n,b}=k,f=k.cara([-6,0],[6,0]),X=x=>6+(x-6.7)*E,Y=y=>(13.55-y)*E
 const q=(c,p,d,cara=f)=>{for(const ids of k.T.ShapeUtils.triangulateShape(p.map(([x,y])=>new k.T.Vector2(x,-y)),[])){let t=ids.map(i=>p[i]);const [a,e,g]=t;if((e[0]-a[0])*(g[1]-a[1])-(e[1]-a[1])*(g[0]-a[0])>0)t=t.reverse();b.face('solid',t.map(([x,y])=>cara.Q(X(x),Y(y),d)),c,[0,0,1,0,1,1])}}
 const curva=(cx,cy,rx,ry,a0,a1,N)=>Array.from({length:N+1},(_,i)=>{const t=(a0+(a1-a0)*i/N)*PI/180;return [cx+rx*cos(t),cy-ry*sin(t)]})
 const N=n===2?24:10
 // Placa: dos óvalos unidos, con canto.
 const placa=[...curva(4.4,4.15,2.35,2.18,75,315,N),[6.45,5.3],[7.55,5.35],[7.6,5.9],...curva(8.35,4.1,1.82,1.82,-90,125,N),[7.1,2.75],[6.3,2.6],[5.24,2.42]]
 q('#e6e7e9',placa,.5);q('#8d8f94',[...placa].map(([x,y])=>[13.4-x,y]),-.5+1e-3,k.cara([6,0],[-6,0]).L?{Q:(s,y,d)=>f.Q(12-s,y,d)}:f)
 for(let i=0;i<placa.length;i++){const [A,B]=[placa[(i+1)%placa.length],placa[i]];if(hypot(A[0]-B[0],A[1]-B[1])>.02)b.face('solid',[f.Q(X(A[0]),Y(A[1]),-.5),f.Q(X(B[0]),Y(B[1]),-.5),f.Q(X(B[0]),Y(B[1]),.5),f.Q(X(A[0]),Y(A[1]),.5)],'#5b4a63')}
 // Aros de colores.
 const aro=(cx,cy,R,r,t0,t1,c0,c1,d,fin=1)=>{
  const M=max(2,round(abs(t1-t0)/(n===2?15:36)))
  for(let i=0;i<M;i++){
   const g=t=>t0+(t1-t0)*t/M,e=t=>fin+(1-fin)*(t/M),A=g(i)*PI/180,B=g(i+1)*PI/180,p=(t,R,k)=>[cx+(r[0]+(R[0]-r[0])*k)*cos(t),cy-(r[1]+(R[1]-r[1])*k)*sin(t)]
   const o=[p(A,R,0),p(A,R,1),p(B,R,1),p(B,R,0)]
   b.face('solid',(t1>t0?o:[...o].reverse()).map(([x,y])=>f.Q(X(x),Y(y),d)),i<M/2?c0:c1)
  }
 }
 aro(4.45,4.05,[2.05,1.85],[1.45,1.42],76,165,'#f6dc33','#f4a62f',.62);aro(4.45,4.05,[2.05,1.85],[1.45,1.42],167,255,'#e65f9d','#d9478f',.62);aro(4.45,4.05,[2.05,1.85],[1.5,1.5],255,345,'#c93a86','#a82c79',.62)
 aro(8.0,4.05,[1.62,1.5],[1.3,1.25],168,92,'#8fc73e','#6fbf4a',.62);aro(8.0,4.05,[1.62,1.5],[1.2,1.2],90,8,'#49b96b','#2fb7a0',.62);aro(8.0,4.05,[1.62,1.5],[1.2,1.2],6,-102,'#2aa9dc','#1d8fce',.62)
 if(n){
  const o={romano:false,grueso:.235,aire:.07}
  if(n===2){f.letrero('mundo',X(4.86),Y(3.85),.42*E,.6,'#1674b8',o);f.letrero('aventura',X(6.12),Y(4.72),.62*E,.6,'#1b8fd2',o)}
  else{q('#1674b8',[[3.4,3.45],[6.3,3.45],[6.3,3.85],[3.4,3.85]],.6);q('#1b8fd2',[[3.4,4.1],[8.8,4.1],[8.8,4.72],[3.4,4.72]],.6)}
 }
 // Columna de volutas.
 const cuerpo=[[5.2,6.2],[4.7,7],[4.32,7.9],[4.3,8.8],[4.7,9.6],[5.1,10.2],[5.6,11],[5.4,11.5],[5.4,13.55],[8.2,13.55],[8.2,11.6],[7.8,10.9],[8,10.4],[8,9.6],[8.15,8.8],[8.5,8.3],[8.5,7.8],[8.65,6.9],[8.4,6],[7.4,5.4],[6,5.6]]
 q('#23387e',cuerpo,.34);q('#4b2a52',cuerpo.map(([x,y])=>[13.4-x,y]),-.34,{Q:(s,y,d)=>f.Q(12-s,y,d)})
 for(let i=0;i<cuerpo.length;i++){const [B,A]=[cuerpo[(i+1)%cuerpo.length],cuerpo[i]];b.face('solid',[f.Q(X(A[0]),Y(A[1]),-.34),f.Q(X(B[0]),Y(B[1]),-.34),f.Q(X(B[0]),Y(B[1]),.34),f.Q(X(A[0]),Y(A[1]),.34)],'#4b2a52')}
 q('#542b59',[[5.35,13.55],[8.25,13.55],[8.25,11.8],[7.95,11.2],[5.65,11.2],[5.35,11.8]],.4)
 q('#4f9f3c',[[5.5,6.2],[6.3,7],[6.45,8.1],[7.5,7.7],[6.6,6.3]],.36);q('#6bb8e0',[[5.25,6.4],[4.75,7.2],[4.42,8],[4.4,8.9],[4.72,8.9],[4.72,8],[5,7],[5.3,6.5]],.36)
 q('#f0922c',[[6.4,8.6],[7,8.15],[7.8,7.95],[8.3,8.7],[8,9.5],[7.95,10.5],[7.55,12.25],[7.4,12.25],[7.45,10.6],[6.9,9.85],[6.4,9.3]],.37);q('#f7d23a',[[7.8,8.5],[7.62,9.4],[7.95,10.3],[7.5,10.9],[7.75,9.8]],.38)
 q('#b9cf3a',[[7.7,7.85],[6.5,8.4],[5.85,9.05],[6,9.9],[6.5,10.8],[6.55,12.25],[6.85,12.25],[7.15,11],[6.8,10.3],[6.3,9.6],[6.15,9],[6.65,8.5],[7.75,8.05]],.39);q('#2c6fb5',[[6,10.85],[6.5,11.5],[6.25,12.25],[6.55,12.25],[6.68,11.3],[6.25,10.7]],.41)
 q('#e0452f',[[5.9,8],[5.4,9],[5.4,9.8],[5.8,9.8],[5.7,9],[6,8.1]],.38)
 for(const [x,y,r,c,e] of [[7.55,6.9,1.15,'#2766ae','#4f9ad6'],[7.65,7.38,.43,'#9db833','#c6d85a'],[6.1,5.9,.5,'#a9b23a','#c9cf62'],[5.65,7.65,.39,'#d63a2c','#f0874f'],[8.15,8.25,.41,'#d99322','#f6c84a'],[6.9,9.22,.51,'#8d4a86','#cf8fc0'],[5.68,10.4,.66,'#3f6db3','#86b3e2'],[4.8,9.5,.58,'#1f8fd0','#6cc5ee'],[8.77,9.5,.58,'#1f8fd0','#6cc5ee']]){
  const d=x<5||x>8.5?.62:.43,M=n===2?16:8;q(c,curva(x,y,r,r,0,360-360/M,M-1),d);if(n===2){aro(x,y,[r*.8,r*.8],[r*.66,r*.66],-60,200,e,e,d+.02);aro(x,y,[r*.48,r*.48],[r*.33,r*.33],100,360,e,e,d+.02)}
 }
 if(n===2)for(const [x,y,r] of [[5.12,8.43,.09],[5.35,8.3,.08],[5.3,8.62,.06],[7.28,8.43,.09],[7.47,8.6,.08],[7.2,8.62,.06],[6.95,11.3,.09],[8.3,6.6,.1],[7.1,7.05,.07],[6.2,6.6,.09],[5.45,6.82,.07],[6.02,8.17,.08]])q('#f4f6f8',curva(x,y,r,r,0,300,5),.45)
}
function* entrada(k){
 const {n,b,barra,cara,caja}=k
 letreroMundo(k);yield
 // Cubiertas livianas a los dos lados, con aviso de color y taquillas.
 for(const [s,u0,u1,c0,c1,dir] of [[-1,-19.6,-3.2,'#f59a35','#c9387b',['Taquilla','Entrada']],[1,2.9,18.6,'#7a3378','#4d255a',['Salida']]]){
  k.prisma(rect(u0,u1,-4.6,.3),3.25,3.42,'steel','#8f9699','#a6adb0');k.tapa(rect(u0,u1,-4.6,.3),3.24,'solid','#4a4f52',true)
  const f=cara([u0,.34],[u1,.34]),M=n===2?8:2
  const mezcla=t=>{const p=[1,3,5].map(i=>[c0,c1].map(c=>parseInt(c.slice(i,i+2),16)));return '#'+p.map(([a,e])=>round(a+(e-a)*t).toString(16).padStart(2,'0')).join('')}
  for(let i=0;i<M;i++)f.pa('solid',mezcla((i+.5)/M),f.L*i/M,3.3,f.L/M,.95,.02)
  if(n===2)dir.forEach((t,i)=>f.letrero(t,s<0?3.4+i*7.2:3.6,3.58,.36,.05,'#f8e04a',{romano:false,mixto:true,mayor:1.4,grueso:.2,aire:.1}))
  if(n)for(let u=u0+.4;u<=u1;u+=(u1-u0-.8)/4)for(const v of [-.2,-4.2])barra('solid','#4b2a52',[u,v,-.5],[u,v,3.25],.07,5)
 }
 // Casetas de taquilla al occidente y servicio al oriente.
 for(const [u0,u1,c] of [[-19.2,-12.4,'#e23f7d'],[10.6,18.2,'#533061']]){
  k.prisma(rect(u0,u1,-4.2,-.9),-1.5,2.95,'solid',c,'#6d7275');const f=cara([u0,-.9],[u1,-.9])
  if(n){for(let s=.5;s<f.L-1.5;s+=2.1){f.pa('solid','#d9dcdc',s,1,1.6,1.25,.03);f.pa('glass',0x33424b,s+.1,1.1,1.4,1.05,.05)}f.pa('solid',verde,.2,2.45,f.L-.4,.4,.05)}
 }
 yield
 // Reja verde limón con pasos libres junto al letrero, y torniquetes.
 if(n)for(const [u0,u1] of [[-12.2,-8.6],[5.8,10.4],[-4.4,-3]]){
  const N=n===2?ceil((u1-u0)/.28):4;for(let i=0;i<=N;i++)barra('solid',lima,[u0+(u1-u0)*i/N,-2.4,0],[u0+(u1-u0)*i/N,-2.4,2.3],i%6?.02:.05,i%6?3:4)
  for(const y of [.15,1.2,2.25])barra('solid',lima,[u0,-2.4,y],[u1,-2.4,y],.03,4)
 }
 if(n===2)for(const u of [-7.6,-6.2,3.5,4.9]){caja('steel','#b9bfc1',u,-2.4,.28,1.1,0,1);barra('steel','#dfe2e2',[u+.14,-2.4,.85],[u+.62,-2.4,.7],.03,4)}
 // Vallas negras del andén.
 if(n)for(let u=-16;u<16;u+=2.45)if(abs(u)>3.4){const g=cara([u,13],[u+2.2,13]);g.pa('solid','#232628',0,.15,2.2,.95);k.cara([u+2.2,12.98],[u,12.98]).pa('solid','#232628',0,.15,2.2,.95)}
}
// Plaza de la entrada y pasaje de comidas con cubiertas oscuras.
function* plaza(k){
 const {n}=k
 k.pisoLibre(rect(-20,20,-41,24.5),'#bdb6ab','paving',.2)
 for(let v=-38;v<24;v+=6)k.piso(-10,10,v,v+.5,'#b98a7a','paving',.213,8)
 yield
 if(!n)return
 const lista=['#c34b3c','#d98a35','#4f7fb5','#7a4f86']
 for(let i=0;i<10;i++)k.piso(-10+i*2,-8+i*2,12.4,12.9,lista[i%4],'paving',.217,4)
 for(const u of [-17,-12.5,-8,8.5,13,17.5]){k.poste('cement','#a9a79f',[u,22.4,.1],[u,22.4,.85],.15,6);k.poste('cement','#7d7b75',[u,22.4,.85],[u,22.4,.95],.17,6)}
}
// ---------- Atracciones ----------
// Torre de caída azul con la cabina abajo y el capitel naranja.
function gravedad(k){
 disco(k,0,0,8.6,.05,'#b56f55','solid');k.caja('solid','#2a73b8',0,0,4.6,4.6,0,.35)
 celosia(k,0,0,2.3,0,35.5,azul,{r:.14})
 k.barra('solid','#2f7fc4',[0,0,33.6],[0,0,34.8],2.3,k.n===2?12:8,2.9);k.barra('solid',naranja,[0,0,34.8],[0,0,36.6],2.9,k.n===2?12:8,3.3);k.barra('solid','#2f7fc4',[0,0,36.6],[0,0,38],3.3,k.n===2?12:8,3.1);disco(k,0,0,3.1,38,'#235f97')
 k.barra('solid','#d9dcdc',[0,0,26],[0,0,27],2.7,k.n===2?12:8)
 if(k.n)for(let i=0;i<12;i++){const t=i*PI/6;k.caja('solid',i%2?'#1f2f55':naranja,2.95*cos(t),2.95*sin(t),.5,.5,25.4,1.5,t)}
 for(const [v,c] of [[-7,amarillo],[7.2,amarillo]])k.caja('solid',c,0,v,9,.12,0,1)
}
// Sillas voladoras: mástil de celosía, espiral roja arriba y anillo con los asientos colgados.
function sillas(k){
 disco(k,0,0,10,.04,'#c9bda6','solid');celosia(k,0,0,1.7,0,21,azul,{r:.12})
 const N=k.n===2?16:8
 if(k.n)for(const [y,r] of [[21.4,1.1],[22.4,1.5],[23.4,1.3],[24.4,.8]])for(let i=0;i<N;i++){const a=i/N*2*PI,e=(i+1)/N*2*PI;k.barra('solid',rojo,[r*cos(a),r*sin(a),y],[r*cos(e),r*sin(e),y+1/N],.06,3)}
 k.barra('solid',rojo,[0,0,21],[0,0,25.4],.07,4)
 for(let i=0;i<12;i++){
  const t=i*PI/6,c=tono[i%6],p=(r,y)=>[r*cos(t),r*sin(t),y]
  k.barra('solid',c,p(1.1,13.6),p(6.4,12.6),.22,4,.1);if(!k.n)continue
  k.barra('solid','#c9ccca',p(6.4,12.6),p(6.4,6.4),.025,3);k.caja('solid',c,6.4*cos(t),6.4*sin(t),.6,.5,5.6,.8,t)
 }
 k.barra('solid','#f0e6c8',[0,0,11.6],[0,0,14.6],1.5,10,1.9)
}
// Tres mástiles grises unidos arriba, con sus zapatas.
function mastiles(k){
 for(const [u,v] of [[-9.5,-2],[0,10.5],[10.5,-7.5]]){
  const N=k.n===2?10:k.n?4:0,q=(i,t)=>{const a=.55*(1-t*.5);return [u*(1-t)+(i===0?-a:i===1?a:0),v*(1-t)+(i===2?a:-a*.6),36*t]}
  for(let i=0;i<3;i++)k.barra('solid','#aeb3b4',q(i,0),q(i,1),k.n?.09:.22,4)
  for(let j=0;j<N;j++)for(let i=0;i<3;i++)k.barra('solid','#aeb3b4',q(i,j/N),q((i+1)%3,(j+1)/N),.05,3)
  k.caja('cement','#bab8b0',u,v,2.4,2.4,-.8,1.1)
 }
 disco(k,0,0,1.1,36,'#8b9092','solid',8)
}
// Montaña rusa de estructura blanca: óvalo doble con la subida azul por el medio.
const pistaRusa=[[-9,6],[-12,8],[-14,9],[-14.5,12],[-13,15],[-10,18],[-7,18],[-2,16],[2,13],[5,11],[8,10.6],[10.5,8],[11.5,4],[10,0],[7,-2],[3,-1.6],[-2,2],[-5,4]]
function* rusa(k){
 const {n}=k,P=pistaRusa,N=P.length,y=i=>[8.6,7.4,5.4,4.6,5.8,6.8,6,4.4,3.6,4.8,6.4,7,6,4.6,3.8,5.2,7,8.2][i%N]
 for(let i=0;i<N;i++){
  const [a,c]=P[i],[e,g]=P[(i+1)%N],l=hypot(e-a,g-c),m=[-(g-c)/l*.55,(e-a)/l*.55]
  for(const s of [-1,1])k.barra('solid',s>0?'#e9efec':'#dfe6e3',[a+m[0]*s,c+m[1]*s,y(i)],[e+m[0]*s,g+m[1]*s,y(i+1)],.09,n===2?4:3)
  if(n)for(const h of n===2?[2.4]:[])k.barra('solid','#dfe6e3',[a,c,h],[e,g,h],.06,3)
  if(n===2){const t=.5;k.barra('solid','#dfe6e3',[a,c,0],[e,g,min(y(i),2.4)],.045,3);for(const t of [.2,.5,.8])k.barra('solid','#9fb0b4',[a+(e-a)*t-m[0],c+(g-c)*t-m[1],y(i)+(y(i+1)-y(i))*t],[a+(e-a)*t+m[0],c+(g-c)*t+m[1],y(i)+(y(i+1)-y(i))*t],.04,3)}
  k.barra('solid','#e9efec',[a,c,-.6],[a,c,y(i)],.11,4)
  if(i===8)yield
 }
 const A=[-9,5.4,.8],B=[10,1,8.8]
 for(const s of [-.5,.5])k.barra('solid',azul,[A[0],A[1]+s,A[2]],[B[0],B[1]+s,B[2]],.12,4)
 if(n){for(let t=.1;t<1;t+=n===2?.11:.3)k.barra('solid','#e9efec',[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,0],[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,A[2]+(B[2]-A[2])*t],.08,4)
  k.caja('solid',azul,-1,-1.2,7,2.6,.2,3);for(let j=0;j<3;j++)k.caja('solid',tono[j],-1+j*1.9-1.9,2.2,1.6,1.1,4.6,.7)}
}
// Tobogán de agua: torre en lo alto y canal azul de 70 m que cae a la laguna.
function* tobogan(k){
 const {n,b}=k,A=[20,-34,13],B=[-20,34,.5],M=n===2?14:6,l=hypot(40,68),x=[68/l*1.35,40/l*1.35],q=t=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,max(.5,A[2]*(1-t)**1.25+.5+(t>.45&&t<.62?.7*sin((t-.45)/.17*PI):0))]
 for(let i=0;i<M;i++){
  const p=q(i/M),e=q((i+1)/M),V=(o,s,d)=>k.P(o[0]+x[0]*s,o[1]+x[1]*s,o[2]+d)
  b.face('solid',[V(e,-1,0),V(e,1,0),V(p,1,0),V(p,-1,0)],'#3f9fd8')
  for(const s of [-1,1]){const w=[V(p,s,-.35),V(e,s,-.35),V(e,s,.75),V(p,s,.75)];b.face('solid',s>0?w.reverse():w,'#2478bd')}
  if(n&&p[2]>1.6)for(const s of [-1,1])k.barra('solid','#5a7f98',[p[0]+x[0]*s,p[1]+x[1]*s,-.6],[p[0]+x[0]*s,p[1]+x[1]*s,p[2]-.3],.1,4)
 }
 yield
 celosia(k,A[0]+1.4,A[1]-2.4,4.2,-.5,13.2,'#4c5154',{r:.13,paso:4.4});k.caja('solid','#3d4245',A[0]+1.4,A[1]-2.4,5.4,5.4,13.2,.3);k.caja('solid',azul,A[0]+1.4,A[1]-2.4,5.4,5.4,16.1,.35)
 if(n)for(const [s,t] of [[-1,-1],[1,-1],[1,1],[-1,1]])k.barra('solid',azul,[A[0]+1.4+s*2.5,A[1]-2.4+t*2.5,13.4],[A[0]+1.4+s*2.5,A[1]-2.4+t*2.5,16.1],.09,4)
 // Laguna de llegada.
 k.tapa([[-28,38],[-14,43],[-9,36],[-13,27],[-24,28]],.05,k.agua?'estanque':'solid',k.agua?'#9fc3cf':'#5d99ad',false,k.S)
}
// Río de barcas de la zona infantil: canal azul alrededor de una isla de arena, seto y vía redonda.
const rio=[[-14,-14],[-18,-7],[-21,-4],[-21,2],[-16,4],[-11,8],[-9,16],[-4,17],[2,12],[7,9],[8,2],[8,-6],[4,-9],[0,-4],[-5,-4],[-6,-11],[-7,-17],[-11,-17]]
function* infantil(k){
 const {n,b}=k
 disco(k,-6,0,30,.03,'#a8584a','solid',n===2?32:16);disco(k,-6,0,26.4,.06,'#6f7173','solid',n===2?32:16);disco(k,-6,0,20.8,.09,'#7ea24b','solid',n===2?28:14);k.pisoLibre(rio,'#d9c79c','solid',.25);yield
 for(let i=0;i<rio.length;i++){
  const p=rio[(i+rio.length-1)%rio.length],q=rio[i],r=rio[(i+1)%rio.length],s=rio[(i+2)%rio.length],w=(a,c,e)=>{const x=a[0]===undefined?0:e[0]-a[0],y=e[1]-a[1],l=hypot(x,y);return [-y/l*1.35,x/l*1.35]},m=w(p,q,r),o=w(q,r,s)
  const L=(t,g,h,y)=>k.S(t[0]+g[0]*h,t[1]+g[1]*h,y),cinta=(a,e,y,c)=>{const v=[L(q,m,a,y),L(q,m,e,y),L(r,o,e,y),L(r,o,a,y)];const [A,B,C]=v,up=(B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2])>0;b.face('solid',up?v:v.reverse(),c)}
  cinta(-1.25,1.25,.27,'#e4e2da');cinta(-1,1,.29,'#3aa2d6')
 }
 const M=n===2?24:12;for(let i=0;i<M;i++){if(i%12===3)continue;const a=i/M*2*PI,e=(i+1)/M*2*PI,q=(t,r,y)=>k.S(-6+r*cos(t),r*sin(t),y);b.face('solid',[q(a,20.8,.1),q(a,20.8,1),q(e,20.8,1),q(e,20.8,.1)],'#4d7434');b.face('solid',[q(a,20,1),q(e,20,1),q(e,20.8,1),q(a,20.8,1)],'#5c8a3d')}
 yield
 // Casas de madera, castillo de color y sombrillas blancas.
 for(const [u,v,w,d,h,c,t] of [[-13,-11,5,3.4,2.8,'#5a4a3a','#33302d'],[-1,-8.5,4,3,3.4,'#54483b','#33302d'],[-2,4,5,4,2.6,'#cfc9ba','#e8e8e4']]){k.caja('solid',c,u,v,w,d,0,h,.4);k.caja('solid',t,u,v,w+1,d+1,h,.3,.4)}
 if(!n)return
 for(const [u,v,r] of [[-25,27,3.6],[-18,32,3.2],[-34,20,3]]){k.barra('solid','#c9ccca',[u,v,0],[u,v,2.9],.1,5);k.barra('solid','#edeeea',[u,v,2.7],[u,v,4],r,n===2?12:7,.15)}
 for(let i=0;i<(n===2?12:6);i++){const t=PI*.95+i*.13*(n===2?1:2),u=-6+33*cos(t),v=33*sin(t),c=['#4fa3d4','#e2568f','#f5c92e','#e98a3a'][i%4];k.caja('solid',c,u,v,3.6,2.6,0,3+i%3*.7,t);k.barra('solid',i%2?'#d85a8f':'#d0453a',[u,v,3+i%3*.7],[u,v,5+i%3*.7],1.7,6,.05)}
}
// Domo rosado con pata de pulpo y mesa de colores.
function domo(k){const N=k.n===2?14:8,c='#d9698c';for(const [r,y,R,Y] of [[5.4,1.2,5,3],[5,3,3.2,4.6],[3.2,4.6,.05,5.3]])k.barra('solid',c,[0,0,y],[0,0,Y],r,N,R);disco(k,0,0,6.4,.05,'#8a6aa5');if(k.n)for(let i=0;i<N;i++){const t=i/N*2*PI;k.barra('solid','#f3e9d2',[5.3*cos(t),5.3*sin(t),0],[5.3*cos(t),5.3*sin(t),1.3],.09,4)}}
// Aviones giratorios: seis brazos azules con naves naranjas.
function aviones(k){
 disco(k,0,0,12.2,.05,'#b56f55');k.barra('solid',blanco,[0,0,0],[0,0,5.6],1.3,10,.8);k.barra('solid',naranja,[0,0,5.6],[0,0,7.2],.9,10,.2)
 for(let i=0;i<6;i++){const t=i*PI/3+.3,h=2.4+i%3*1.3,p=r=>[r*cos(t),r*sin(t)];k.barra('solid',azul,[...p(1),4.2],[...p(8),h+.6],.24,4);k.caja('solid',i%2?naranja:amarillo,...p(8.6),2.6,1,h,1,t);k.caja('solid',azul,...p(8.6),.8,3.2,h+.35,.16,t)}
 if(k.n)for(let i=0;i<(k.n===2?18:9);i++){const t=i/(k.n===2?18:9)*2*PI,e=(i+1)/(k.n===2?18:9)*2*PI;k.barra('solid','#7a4a3a',[12*cos(t),12*sin(t),1],[12*cos(e),12*sin(e),1],.05,3)}
}
// Rueda de radios con góndolas, casi a ras de piso.
function girador(k,o){
 const r=o.r??8.4,N=k.n===2?16:8;disco(k,0,0,r+1,.05,o.piso??'#c9bda6');k.barra('solid',o.eje??gris,[0,0,0],[0,0,3.4],.9,8,.5)
 for(let i=0;i<N;i++){const t=i/N*2*PI,p=[r*cos(t),r*sin(t)];k.barra('solid',o.brazo??'#d8dad8',[0,0,3],[...p,1.7],.11,4);k.caja('solid',o.colores[i%o.colores.length],...p,1.7,1.1,.6,1.1,t)}
}
// Barco pendular entre dos caballetes azules.
function pendular(k){
 disco(k,0,0,8,.04,'#8a5a4b');for(const v of [-3,3]){k.barra('solid',azul,[-5,v*1.3,0],[0,v,12],.28,5);k.barra('solid',azul,[5,v*1.3,0],[0,v,12],.28,5)}
 k.barra('solid','#e05a35',[0,-3.4,12],[0,3.4,12],.4,8);k.barra('solid','#e05a35',[0,0,12],[-4.6,0,3.2],.35,5);k.barra('solid','#e05a35',[0,0,12],[2.2,0,16.4],.4,5,.7)
 k.barra('solid','#2f7fc4',[-4.6,-2.6,3],[-4.6,2.6,3],.9,8);if(k.n)for(let i=0;i<5;i++)k.caja('solid',amarillo,-4.6,-2.2+i*1.1,1.9,.6,2,.8)
}
// Cono de paja del anfiteatro, sobre muro blanco.
function cono(k){const N=k.n===2?22:11;k.barra('solid','#e8e5db',[0,0,-1.5],[0,0,3.2],14.6,N);k.barra('solid','#7c6a55',[0,0,2.9],[0,0,8.6],16.8,N,2.2);k.barra('solid','#5e5043',[0,0,8.6],[0,0,9.9],2.4,k.n===2?12:8,1.2);if(k.n===2)for(let i=0;i<N;i++){const t=i/N*2*PI;k.barra('solid','#6b5b49',[16.8*cos(t),16.8*sin(t),2.98],[2.3*cos(t),2.3*sin(t),8.7],.09,3)}}
function carrusel(k,o){disco(k,0,0,o.r+.8,.06,'#8f8a82');carpa(k,0,0,o.r,o.y,o.alto,o.a,o.c);k.barra('solid',o.eje??'#e9c95a',[0,0,0],[0,0,o.y+.6],1.1,8);if(k.n)for(let i=0;i<(k.n===2?12:6);i++){const t=i/(k.n===2?12:6)*2*PI,u=(o.r-1)*cos(t),v=(o.r-1)*sin(t);k.barra('solid','#e8d9a5',[u,v,.1],[u,v,o.y-.2],.05,4);if(k.n===2)k.caja('solid',tono[i%6],(o.r-2)*cos(t+.2),(o.r-2)*sin(t+.2),1.2,.45,.6,.9,t+PI/2)}}
// Pista de karts: cinta gris con bordes y puesto blanco.
const karts=[[-10,-26],[-14,-16],[-7,-7],[5,-4],[8,-1],[-2,4],[-24,2],[-32,9],[-31,19],[-22,25],[2,26],[12,19],[21,10],[28,-2],[28,-14],[19,-22],[12,-27],[9,-19],[17,-12],[14,-3]]
function* pista(k){
 const {n,b}=k,p=karts,w=(i)=>{const a=p[max(0,i-1)],c=p[min(p.length-1,i+1)],l=hypot(c[0]-a[0],c[1]-a[1]);return [-(c[1]-a[1])/l*3.6,(c[0]-a[0])/l*3.6]}
 for(let i=1;i<p.length;i++){
  const [a,c]=[p[i-1],p[i]],[m,o]=[w(i-1),w(i)],T=n===2?3:1
  for(let j=0;j<T;j++){
   const t=j/T,s=(j+1)/T,q=(t,g)=>k.S(a[0]+(c[0]-a[0])*t+(m[0]+(o[0]-m[0])*t)*g,a[1]+(c[1]-a[1])*t+(m[1]+(o[1]-m[1])*t)*g,g===1||g===-1?.205:.205)
   const v=[q(t,-1),q(t,1),q(s,1),q(s,-1)],[A,B,C]=v,up=(B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2])>0;b.face('paving',up?v:v.reverse(),'#a5a7a6')
  }
  if(n)for(const g of [-1,1])b.rod('solid',(i+(g>0))%2?'#d6d4cc':'#c0392f',k.S(a[0]+m[0]*g,a[1]+m[1]*g,.45),k.S(c[0]+o[0]*g,c[1]+o[1]*g,.45),.2,.2,4)
 }
 yield
 k.caja('steel',blanco,-12,24.5,24,5.4,3.2,.25,-.2);if(n){for(const u of [-22,-12,-2])k.barra('solid',gris,[u,25-(u+12)*-.2-2,0],[u,25-(u+12)*-.2-2,3.2],.08,4);for(let i=0;i<4;i++){k.caja('solid',tono[i],2+i*2.6,-6.5+i*.6,1.7,1.1,.12,.5,.2)}}
}
// Mástil del columpio gigante, amarillo y morado.
function columpio(k){celosia(k,0,0,1.6,0,20,amarillo,{r:.11,w1:.9});for(const [u,v] of [[-4,3],[4,3],[0,-5]])k.barra('solid','#4a4fa0',[u,v,0],[0,0,10.5],.2,5);k.caja('solid','#2f7fc4',0,0,7,7,-.4,.5)}
const galpon=(w,d,h,techo,muro,o)=>k=>nave(k,w,d,h,techo,muro,o)
function graderia(k){const {n}=k;for(let i=0;i<(n?6:2);i++){const w=n?1.4:4.2;k.caja('cement','#bab7ae',-3.6+i*w+w/2,0,w,48,-1,1.4+i*(n?.5:1.5))}for(let v=-23;v<=23;v+=n===2?6.5:23)k.barra('solid',gris,[4.9,v,0],[4.9,v,7],.13,5);k.b.face('steel',[k.P(-5,25,6.2),k.P(6,25,7.2),k.P(6,-25,7.2),k.P(-5,-25,6.2)],'#eceeec')}
// Parqueadero de la Avenida Boyacá: asfalto, cajones y tres separadores.
function* parqueo(k){
 const {n}=k;k.piso(-29.6,29.6,k.v0,k.v1,'#8f9092','road',.2,8);yield
 if(!n)return
 for(const u of [-29,-14.6,0,14.6])for(let v=k.v0+3,i=0;v<k.v1-3;v+=n===2?2.6:13,i++){k.piso(u,u+5,v,v+.12,'#d8c56a','paint',.214,6);if(i%24===23)yield}
}


const caja=(w,d)=>({choca:[[0,0,w,d]]})
// Árboles: hileras y bosques del parque [u0,v0,u1,v1,separación,alto,especie] y sueltos.
const hileras=[[199,176,199,60,7.5,11,1],[193,172,193,66,9,10,2],[201,40,202,-92,8,11,1],[194,-20,197,-92,9,9,3],[197,-104,196,-190,9,10,1],[74,112,74,149,4.2,11,7],[107,118,107,150,4.6,10,7],[-54,30,-52,146,6,10,1],[-20,-92,68,-80,7,11,1],[-18,-85,62,-73,8,10,3],[-24,-50,-24,8,8,9,2],[14,18,26,14,6,10,1],[106,-88,100,-190,7,9,2],[180,-216,112,-206,9,9,1],[62,122,64,146,6,8,3],[-10,60,20,52,6,11,1],[158,50,166,62,6,9,2],[104,58,110,66,5,8,3],[150,-78,172,-60,7,8,2],[126,-150,118,-176,8,8,3]]
const copas=[...hileras.flatMap(([u,v,a,c,s,h,t],j)=>{const l=hypot(a-u,c-v),N=max(1,round(l/s));return Array.from({length:N+1},(_,i)=>[u+(a-u)*i/N+((i*7+j)%5-2)*.35,v+(c-v)*i/N+((i*5+j)%5-2)*.35,h*(.82+((i*3+j)%5)*.08),t])}),
 ...[[58,-60],[90,-56],[62,-20],[28,22],[70,14],[116,-52],[124,-22],[100,20],[66,68],[84,66],[-4,28],[-10,14],[156,-50],[168,-42],[150,-16],[158,6],[128,-72],[150,-140],[168,-160],[120,-110],[-30,112],[-40,130],[-16,140],[0,146]].map(([u,v],i)=>[u,v,7+i%4*1.3,1+i%3])]
// Lote del parque, sin el parqueadero ni la plaza de la entrada.
const lote=[[-58,150],[60,149],[60,179],[70,179],[70,112],[110,112],[110,179],[202,179],[203,44],[205,-96],[202,-198],[179,-219],[104,-217],[116,-195],[89,-80],[71,-76],[-20,-96],[-22,-75],[-55,-76],[-60,-54]]
const partes=[
 {p:[91,154],choca:[[.2,0,2.9,1.2],[-15.8,-2.5,6.8,3.4],[14.4,-2.5,7.6,3.4],[-10.4,-2.4,3.6,.2],[8.1,-2.4,4.6,.2],[-3.7,-2.4,1.4,.2]],arma:entrada},
 {p:[90,154],arma:plaza},
 {p:[70,45],...caja(4.6,4.6),arma:gravedad},{p:[112,29],choca:[[0,0,3,3]],arma:sillas},{p:[143.5,-93],choca:[[-9.5,-2,2.4,2.4],[0,10.5,2.4,2.4],[10.5,-7.5,2.4,2.4]],arma:mastiles},
 {p:[72,-51],choca:[[-1,8,27,19]],arma:rusa},{p:[158,-82],choca:[[21.4,-36.4,4.6,4.6]],arma:tobogan},{p:[153,107],choca:[[-9,0,34,36]],arma:infantil},{p:[117,84],...caja(9,9),arma:domo},
 {p:[47,-14],...caja(5,5),arma:aviones},{p:[13,-1],...caja(3,3),arma:girador,r:7.6,colores:tono,brazo:'#e6c64f'},{p:[139,-155],...caja(3,3),arma:girador,r:8.6,piso:'#a9b0b2',colores:['#39424a','#c73a35'],brazo:'#4a5257'},{p:[-21,35],...caja(3,3),arma:girador,r:5,colores:['#b064b5','#e2568f'],brazo:'#c9a3d0'},
 {p:[40,-69],...caja(10,8),arma:pendular},{p:[140,-125],...caja(26,26),arma:cono},{p:[126,5],...caja(12,12),arma:carrusel,r:7.4,y:4.6,alto:1.9,a:'#2d5f9e',c:'#eef0ee'},{p:[187,-147],...caja(16,16),arma:carrusel,r:10.6,y:4.4,alto:4,a:'#c23536',c:'#4a3a3c'},{p:[160,149],...caja(6,6),arma:carrusel,r:4.2,y:3.6,alto:1.8,a:'#d4453a',c:'#f0ece0'},
 {p:[38,100],arma:pista},{p:[57,92],choca:[[0,0,2,2]],arma:columpio},
 {p:[92,-2],...caja(26,26),arma:galpon(27,28,6.4,'#eff1ef','#5b8fc0',{curva:1.5})},{p:[50,22],giro:-.5,...caja(17,24),arma:galpon(18,25,5.6,'#e4e6d8','#3f86b8',{curva:1.4,rayas:'#6f8f62'})},{p:[111,-32],...caja(8,15),arma:galpon(8.6,15.5,3.6,'#9fcf3b','#7fae34',{curva:2.4})},
 {p:[120,-22],giro:.6,...caja(8,10),arma:galpon(8.5,10.5,3.8,'#62b4dc','#3a78a8')},{p:[80,33],giro:-.62,...caja(12,7),arma:galpon(13,7.5,3.6,'#2f74c0','#2b5587')},{p:[80,48],giro:.35,...caja(12,6),arma:galpon(12.5,6.5,3.6,'#28518f','#39424a')},{p:[78,81],...caja(7,11),arma:galpon(7.4,12,3.8,'#5bb4dc','#dcd6c8')},
 {p:[121,46],giro:.94,choca:[],arma:galpon(4.4,19,3.4,'#55595a',rojo,{abierta:true})},{p:[93.4,90],choca:[],arma:galpon(4.6,40,3.1,'#dfe4e6',gris,{curva:1.2,abierta:true})},{p:[78,131],choca:[],arma:galpon(7.5,31,3.6,'#565a5b',gris,{curva:1,abierta:true})},{p:[104,131],choca:[],arma:galpon(6.5,29,3.6,'#565a5b',gris,{curva:1,abierta:true})},
 {p:[-37,69],giro:-.16,...caja(24,46),arma:galpon(25,47,8,'#7d979c','#5e7378',{curva:5})},{p:[-42,-31],...caja(10,48),arma:graderia},{p:[-42,5],giro:.1,...caja(14,14),arma:galpon(14,15,6,'#2f66b8','#c0458c')},{p:[4,38],giro:-1.05,choca:[],arma:galpon(5,46,3.5,'#4c5052',gris,{abierta:true})},{p:[14,52],giro:-1.1,choca:[],arma:galpon(4.6,30,3.5,'#3f4345',gris,{abierta:true})},
 {p:[168,30],...caja(20,14),arma:galpon(21,15,3.8,'#dfe2de','#4a90c4')},{p:[187,18],...caja(9,20),arma:galpon(9.5,21,4,'#2b62b5','#3a78a8')},{p:[186,79],giro:.1,...caja(12,28),arma:galpon(12.5,29,4.6,'#2b5fb0','#3c7fb4')},{p:[166,68],giro:1.5,choca:[],arma:galpon(6,28,3.4,'#6d7274',gris,{abierta:true})},{p:[160,139],giro:.55,...caja(15,18),arma:galpon(16,19,3.8,'#5c6062','#5a3a66')},
 {p:[170,-32],giro:-.5,...caja(12,16),arma:galpon(12,17,3.4,'#8a4438','#a06a4a')},{p:[39,146],...caja(18,14),arma:galpon(19,15,4.4,'#eef0ee','#b9bcba')},{p:[25,-28],giro:.4,...caja(6,8),arma:galpon(7,9,3.4,'#cfd2cf',naranja)},
 {p:[-14,-31],arma:k=>k.pisoLibre([[-19,19],[14,21],[18,14],[19,2],[13,-14],[2,-22],[-18,-20]],'#c9a27c','solid',.21)},
 {p:[-90,-18],arma:k=>parqueo(Object.assign(k,{v0:-32,v1:67}))},{p:[-90,113],arma:k=>parqueo(Object.assign(k,{v0:-64,v1:63}))}
]
const predios=[2209818133,...[208,209,210,211,212,213,214,215,216,217,218,219,223,225,226,227,228,229,230,231,232,233,234,235].map(i=>2209822000+i),2209826304,2209826305,2210326016,2210326017,2210326018,2210326019,2210326020]
export const sitios=[{
 nombre:'Mundo Aventura',m:MUNDO,predios,celdas:['-22_38','-22_39','-21_37','-21_38','-21_39','-20_37','-20_38','-20_39'],partes,copas,zonas:[[1,lote]],
 // El picadero de arena figuraba como cancha de fútbol.
 quitar:[[4,[-36,8,-56,-4]]],libres:[],plaza:[[70,110,112,180]],
 puertas:[[[92,174],[84.8,146]],[[92,174],[95.3,146]],[[84.8,146],[92,112]]],
 // Bolardos del andén, postes de las cubiertas y palmas de la entrada.
 muebles:[[73,176.4],[77.5,176.4],[82,176.4],[98.5,176.4],[103,176.4],[107.5,176.4]].map(q=>[...q,.35,.35])
}]
sitios[0].copas.push(...[[76,172],[83,170.5],[101,170.5],[108,172],[80,161],[104,161]].map(([u,v],i)=>[u,v,5.2+i%3*.5,6]))
export const {celdasHitos,sustituye,huellasCentro,murosInstitucionales,arboladoOnce,pisoMuelle,prepararCelda,dibujar}=registro(sitios)
export const coloresLetrero=['#1674b8','#1b8fd2']
