// Edificio de Posgrados de Ciencias Humanas (Rogelio Salmona y María Elvira Madriñán, 1995 a 1999), en la Universidad Nacional: patio de
// ladrillo, patio redondo con espejo de agua, sala de lectura en anillo, auditorio en abanico y terrazas jardín. Lo dibuja salmona.js, que
// presta las herramientas k.
import {posgrados as D} from './salmonaDatos.js'
const {hypot,cos,sin,min,max,PI,floor,round,ceil,abs}=Math
const LAD='ladrilloFoto',ocre='#c08e66',ocre2='#b58259',sombra='#93663f',viga='#b99a7b',teja='#b98260',vidrio='#4a565b',gris='#8f8c84'
const P=l=>l.map(D.plano),pares=p=>p.map((a,i)=>[a,p[(i+1)%p.length]])
const suerte=(a,b)=>{const v=Math.sin(a*12.9898+b*78.233)*43758.5453;return v-floor(v)}
// Arco del plano, de a hacia b en grados desde el eje de las x y en el sentido del reloj.
const arco=([x,y],r,a,b,n)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [x+r*cos(t),y+r*sin(t)]})
const rec=(x,y,X,Y)=>[[x,y],[X,y],[X,Y],[x,Y]]
const media=(M=8)=>arco([108,702],68,90,270,M)
const abanico=M=>[...arco(D.abanico.c,D.abanico.r,167.5,344.5,M),[660,713],[478,738],[410,796]]
const sala=M=>[...arco(D.rueda,D.sala,-58,80,M),...arco(D.rueda,D.anillo,80,-58,max(3,round(M*.6)))]
const vestibulo=[[640,165],[862,165],[918,180],[858,303],[800,287],[748,300],[700,345],[640,345]]
// Cuerpos macizos: [planta, altura]. Los comparten el dibujo y el choque.
const cuerpos=()=>[
 {p:rec(155,155,540,240),h:9,t:'alaO'},{p:rec(40,292,105,600),h:9,t:'alaS'},
 {p:[[52,292],[53,276],[62,263],[80,258],[155,256],[155,292]],h:9,t:'esquina'},
 {p:rec(105,240,690,346),h:6,t:'terraza',terraza:true},{p:rec(105,346,180,606),h:6,t:'terraza',terraza:true},
 {p:vestibulo,h:6,t:'vestibulo',terraza:true},{p:rec(540,165,640,240),h:6,t:'vestibulo'},
 {p:D.cubo,h:9,t:'cubo'},{p:rec(758,178,868,240),h:9,t:'casa'},
 {p:[[108,770],...media(),[108,634],[146,634],[146,746],[108,746]],h:6,t:'media'},
 // Terraza baja, sobre el primer piso.
 {p:rec(452,346,640,467),h:3.1,t:'baja',terraza:true},
 {p:[[105,606],[180,534],[180,516],[452,516],[452,467],[508,467],[508,568],[455,558],[395,567],[340,592],[295,634],[262,684],[247,742],[243,800],[228,790],[228,726],[146,726],[146,634],[105,634]],h:3.1,t:'baja',terraza:true},
 {p:D.ovalo,h:4.3,t:'ovalo'},{p:abanico(14),h:4.4,t:'abanico'},{p:sala(18),h:5.6,t:'sala'}
]
// Muro del patio redondo, por tramos, con su puerta hacia el vestíbulo.
const redondo=M=>pares(arco(D.rueda,D.anillo,-150,198,M)).slice(0,-1)
// Escalera exterior que sube al techo del auditorio: borde de adentro y de afuera.
const escalera=[[735,732],[734,748],[477,784],[478,768]]
export function huellasPosgrados(){
 return [...cuerpos().map(c=>P(c.p)),...redondo(16).map(([a,b])=>{const c=D.rueda,e=q=>[c[0]+(q[0]-c[0])*.95,c[1]+(q[1]-c[1])*.95];return P([a,b,e(b),e(a)])}),P([[826,512],[831,512],[831,640],[826,640]]),P(escalera),P(arco(D.rueda,81,0,360,16).slice(0,-1))]
}
const repartir=(L,w,paso,m=.7)=>{const c=max(1,floor((L-2*m+paso-w)/paso)),s=c>1?(L-2*m-w)/(c-1):0;return Array.from({length:c},(_,i)=>{const u=c>1?m+s*i:(L-w)/2;return [u,u+w]})}
// Filas de vanos hundidos de cada fachada: [desde el primer piso, alto, ancho, paso, hondura].
const filas={
 alaO:[[.5,2,2.4,3.6,.55],[3.7,1.35,1.5,2.45,.45],[6.95,1.1,2.9,3.6,.4]],alaS:[[.5,2,2.2,3.3,.55],[3.7,1.35,1.4,2.45,.45],[6.9,1.2,1.6,2.45,.4]],
 terraza:[[.15,2.45,3.7,5,1],[3.75,1.5,4.1,5,.6]],vestibulo:[[.15,2.5,2.6,4.2,.8],[3.7,1.5,2.6,4.2,.6]],baja:[[.15,2.4,3.6,5,1]],
 esquina:[[4.2,3,.5,2.2,.3]],media:[[.9,1.1,.7,2.2,.35],[3.9,1.1,.7,2.2,.35]],casa:[[6.7,1.5,1.7,2.8,.4]],
 abanico:[[2.6,.75,.75,3.3,.35]],sala:[[.35,2.1,1.5,2.35,.5],[3.4,1.35,1.5,2.35,.45]],cubo:[]}
function cuerpo(k,n,F0,{p,h,t,terraza},otros){
 const w=P(p),tope=h+(terraza?.95:.7)
 for(const [i,e] of pares(w).entries()){
  const f=k.borde(...e);if(f.L<.15)continue
  // Un lado pegado a otro cuerpo igual de alto no se ve.
  const m=f.P(f.L/2,0,.5),vecino=max(-9,...otros.filter(o=>dentro(o.w,m[0],m[2])).map(o=>o.h));if(vecino>=h)continue
  const suelo=min(k.altura(...e[0]),k.altura(...e[1]))-.5,alto=max(k.altura(...e[0]),k.altura(...e[1])),de=vecino>-9?F0+vecino:suelo
  const vanos=f.L<1.6?[]:(filas[t]??[]).filter(([y])=>F0+y>alto+.05&&y>=vecino).map(([y,a,v,paso,q])=>[F0+y,a,repartir(f.L,min(v,f.L-.8),paso),'glass',i%2?vidrio:'#55625f',q])
  k.muro(f,de,F0+tope,i%2?ocre:ocre2,n?vanos:vanos.slice(-1).map(([y,a,,m,c,q])=>[y,a,[[.8,f.L-.8]],m,c,q]),'#8d684b')
  if(n>1){k.celosia(f,F0+tope-.42);if(h>5&&f.L>4)k.celosia(f,F0+3.05,.16);f.franja(0,f.L,F0+h-.35,.3,'solid',viga,.025)}
 }
 k.piso(w,F0+h,'solid',terraza||t==='sala'?teja:gris);if(n&&(n>1||terraza))k.pretil(w,F0+h,tope-h,sombra,pares(w).map(e=>{const f=k.borde(...e),m=f.P(f.L/2,0,.5);return f.L>.3&&!otros.some(o=>o.h>=h&&dentro(o.w,m[0],m[2]))}))
}
const dentro=(p,x,z)=>{let d=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if(p[i][1]>z!==p[j][1]>z&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])d=!d;return d}
// Lucernario en arco: frente de vidrio y lomo que baja.
function lucerna(k,n,c,r0,r1,a,b,y,h,M,color=teja){
 const A=P(arco(c,r0,a,b,M)),B=P(arco(c,r1,a,b,M))
 for(let i=0;i<M;i++){
  const f=k.borde(A[i+1],A[i]);f.franja(0,f.L,y,h,'glass','#5f7076');if(n>1)f.franja(0,.08,y,h,'solid',viga,.03),f.franja(0,f.L,y+h-.14,.16,'solid',viga,.04)
  k.cara('solid',color,[[A[i][0],y+h,A[i][1]],[A[i+1][0],y+h,A[i+1][1]],[B[i+1][0],y+.1,B[i+1][1]],[B[i][0],y+.1,B[i][1]]])
 }
 for(const [i,s] of [[0,1],[M,0]]){const q=[[A[i][0],y,A[i][1]],[A[i][0],y+h,A[i][1]],[B[i][0],y+.1,B[i][1]]];k.cara(LAD,ocre2,s?q:q.reverse(),[0,0,0,.4,1,0])}
}
export function* edificioPosgrados(k,n,mats){
 const F0=k.altura(...D.suelo)+.55,lista=cuerpos(),w=lista.map(c=>({w:P(c.p),h:c.h})),R=D.rueda
 for(const [i,c] of lista.entries()){
  if(!n&&['abanico','sala','media'].includes(c.t))c.p=c.t==='abanico'?abanico(6):c.t==='sala'?sala(7):[[108,770],...media(4),[108,634]]
  cuerpo(k,n,F0,c,w.filter((_,j)=>j!==i));yield
 }
 // Patio central: piso de ladrillo, atarjea que lo cruza y fuente redonda.
 {const [x,y,X,Y]=D.patio,h=n===2?.19:.17;k.manto(P(rec(x,y,X,Y)),n===2?[9,6]:n?[3,2]:[1,1],h,'pavers',['#c79a78','#bd8f6e'])
  if(n>1){const c=P(rec(212,483,452,489)),b=P(arco([210,486],12,0,360,14).slice(0,-1));k.manto(c,[8,1],.23,mats?.estanque?'estanque':'glass',[mats?.estanque?'#ffffff':'#55706c']);const f0=k.altura(...D.plano([210,486]))+.45
   for(const e of pares(b)){const f=k.borde(...e);f.franja(0,f.L,f0-.9,.9,LAD,ocre2)}k.piso(b,f0,'solid',viga);k.piso(P(arco([210,486],9.5,0,360,12).slice(0,-1)),f0+.02,mats?.estanque?'estanque':'glass',mats?.estanque?'#ffffff':'#55706c')
   for(const [a,b2] of [[372,3],[405,3]])k.manto(P(rec(190,a,440,a+b2)),[6,1],.22,'pavers',['#8f5b45'])}}
 yield
 // Terraza jardín: cinco materas entre el andador y la pérgola de concreto que sigue las dos alas.
 if(n){
  for(let i=0;i<5;i++){const x=196+i*92,q=P(rec(x,284,x+60,322)),y=F0+6;for(const e of pares(q)){const f=k.borde(...e);f.franja(0,f.L,y,.55,LAD,ocre2)}k.piso(q,y+.55,'grass','#c9d6b0');if(n>1)for(let j=0;j<4;j++)k.mata(...D.plano([x+9+j*14,296+14*(j%2)]),y+.5,.8+.4*suerte(i,j));if(i%2)yield}
  const losa=(p,y)=>{const q=P(p);for(const e of pares(q)){const f=k.borde(...e);f.franja(0,f.L,y,.32,'solid',viga)}k.piso(q,y+.32,'solid','#a59c90');k.piso(q,y,'solid','#a5968a',true)}
  losa(rec(130,241,838,268),F0+8.5);losa(rec(106,268,140,565),F0+8.5)
  if(n>1){for(let x=152;x<838;x+=54)for(const q of [P(rec(x-2.4,262,x+2.4,267))])k.prisma(q,F0+6,2.5,'solid',viga);for(let y=295;y<565;y+=54)k.prisma(P(rec(134,y-2.4,139,y+2.4)),F0+6,2.5,'solid',viga)
   for(let x=135;x<835;x+=28){const f=k.borde(...P([[x,267.5],[x+1.4,267.5]]));k.piso(P(rec(x,243,x+1.6,266)),F0+8.84,'solid','#7d766d')}}
  yield
 }
 // Cubo de la sala múltiple: graderías al aire libre que suben hacia el occidente, entre muros inclinados.
 {const [a,b,c,d]=D.cubo,q=P(D.cubo),M=n>1?7:n?3:1,m=(u,v,t)=>[u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t]
  for(let i=0;i<M;i++){const t=i/M,s=(i+1)/M,y=F0+11.2-2.1*t,g=P([m(a,d,t),m(b,c,t),m(b,c,s),m(a,d,s)]);k.piso(g,y,'solid','#d8cdb6');if(n){const f=k.borde(g[2],g[3]);f.franja(0,f.L,y-2.1/M,2.1/M,'solid','#bfb196')}}
  for(const [i,[u,v]] of pares(q).entries()){
   const f=k.borde(u,v),h0=[12.1,12.1,9.9,9.9],hu=h0[i],hv=h0[(i+1)%4],s=min(k.altura(...u),k.altura(...v))-.5
   k.cara(LAD,i%2?ocre:ocre2,[f.P(f.L,F0+9,0),f.P(0,F0+9,0),f.P(0,F0+hu,0),f.P(f.L,F0+hv,0)],[f.L/3,0,0,0,0,(hu-9)/3,f.L/3,(hv-9)/3])
   if(n){k.cara(LAD,sombra,[f.P(0,F0+9,-.3),f.P(f.L,F0+9,-.3),f.P(f.L,F0+hv,-.3),f.P(0,F0+hu,-.3)],[0,0,f.L/3,0,f.L/3,(hv-9)/3,0,(hu-9)/3]);k.cara('solid','#c9a27a',[f.P(0,F0+hu,0),f.P(f.L,F0+hv,0),f.P(f.L,F0+hv,-.3),f.P(0,F0+hu,-.3)].reverse())}
   if(!n||i===2)continue
   // Ventanal alto, ranura que sigue la rampa y vidriera de abajo (corte D).
   f.franja(f.L*.22,f.L*.7,F0+6.1,2.4,'glass',vidrio,.03);if(F0+.3>max(k.altura(...u),k.altura(...v)))f.franja(f.L*.22,f.L*.7,F0+.3,2,'glass',vidrio,.03)
   if(n>1){for(const y of [6.1,.3])if(F0+y>max(k.altura(...u),k.altura(...v)))for(let j=0;j<=3;j++)f.franja(f.L*(.22+.16*j)-.04,f.L*(.22+.16*j)+.04,F0+y,y>1?2.4:2,'solid',viga,.05)
    k.cara('glass','#3f494d',[f.P(f.L*.8,F0+4.1,.03),f.P(f.L*.14,F0+3.3,.03),f.P(f.L*.14,F0+4.4,.03),f.P(f.L*.8,F0+5.2,.03)],[1,0,0,0,0,1,1,1])}
  }}
 yield
 // Escalera de caracol, el volumen más alto.
 {const [x,y,r]=D.cilindro,c=P(arco([x,y],r,0,360,n===2?18:n?10:6).slice(0,-1)),g=min(...c.map(q=>k.altura(...q)))-.5;k.prisma(c,g,F0+13.1-g,LAD,ocre,gris);if(n>1)for(const e of pares(c)){const f=k.borde(...e);k.celosia(f,F0+12.5,.18)}}
 yield
 // Patio redondo: muro, corredor cubierto por un anillo de concreto sobre ocho columnas y el espejo de agua.
 {const M=n===2?36:n?18:10,O=P(arco(R,D.anillo,0,360,M)),I=P(arco(R,D.agua,0,360,M)),T=P(arco(R,107,0,360,M)),y1=F0+3.3,orilla=P(arco(R,80,0,360,12)),agua=max(...orilla.map(q=>k.altura(...q)))+.12
  for(let i=0;i<M;i++){
   const t=(i+.5)*360/M,puerta=t>198&&t<210,s=min(k.altura(...O[i]),k.altura(...O[i+1]))-.6,f=k.borde(O[i],O[i+1]),g=k.borde(T[i+1],T[i]),v=k.borde(I[i+1],I[i])
   if(!puerta){f.franja(0,f.L,s,F0+6.5-s,LAD,ocre);if(n)g.franja(0,g.L,s,F0+6.5-s,LAD,ocre2);k.cara('solid','#c9a27a',[T[i],T[i+1],O[i+1],O[i]].map(([x,z])=>[x,F0+6.5,z]))}
   else{f.franja(0,f.L,F0+2.7,3.8,LAD,ocre);g.franja(0,g.L,F0+2.7,3.8,LAD,ocre2);k.cara('solid','#c9a27a',[T[i],T[i+1],O[i+1],O[i]].map(([x,z])=>[x,F0+6.5,z]))}
   v.franja(0,v.L,y1,.55,'solid',viga);k.cara('solid',teja,[I[i],I[i+1],T[i+1],T[i]].map(([x,z])=>[x,y1+.4,z]));if(n)k.cara('solid','#a5968a',[T[i],T[i+1],I[i+1],I[i]].map(([x,z])=>[x,y1,z]))
   if(n>1)k.cara('pavers',i%2?'#c79a78':'#bd8f6e',[I[i],I[i+1],T[i+1],T[i]].map(([x,z])=>[x,k.altura(x,z)+.2,z]),[0,0,.7,0,.6,1.1,0,1.1])
   if(n>1&&i%9===4)yield
  }
  if(n){const b=arco(R,79,0,360,n===2?28:14).slice(0,-1);for(const e of pares(P(b))){const f=k.borde(...e);f.franja(0,f.L,agua-2.4,2.45,LAD,ocre2)}k.piso(P(b),agua,mats?.estanque?'estanque':'glass',mats?.estanque?'#ffffff':'#5f7f92')
   if(n>1)for(let i=0;i<8;i++)k.prisma(P(arco(arco(R,86,22.5+45*i,0,1)[0],3,0,360,8).slice(0,-1)),agua-1,y1-agua+1,'solid',viga)}
  else k.piso(P(arco(R,D.agua,0,360,10).slice(0,-1)),agua,'glass','#5f7f92')}
 yield
 // Lucernarios de la sala de lectura y del auditorio; rampa ajardinada sobre el vestíbulo y lucernario del óvalo.
 lucerna(k,n,R,...D.lucerna,-36,36,F0+5.6,1.55,n===2?14:n?7:4);yield
 {const {c}=D.abanico;for(const [r,q,a,b,h] of [[142,172,196,250,1.3],[92,116,200,262,1.15],[48,66,205,262,1],[142,172,296,338,1.3]])lucerna(k,n,c,r,q,a,b,F0+4.4,n?h:.9,n===2?8:n?4:2)
  if(n>1)for(const r of [72,130,188])for(const [i,e] of pares(P(arco(c,r,186,336,12))).entries())if(i<12){const f=k.borde(...e);f.franja(0,f.L,F0+4.4,.22,LAD,ocre2);const g=k.borde(e[1],e[0]);g.franja(0,g.L,F0+4.4,.22,LAD,sombra,.0)}}
 yield
 if(n){
  const q=P(rec(526,374,638,428)),y=t=>F0+3.15+2.7*t,V=(i,h)=>[q[i][0],h,q[i][1]]
  k.cara('solid','#d9d3c6',[V(3,y(0)+.12),V(2,y(1)+.12),V(1,y(1)+.12),V(0,y(0)+.12)])
  for(const [i,j,a,b] of [[1,0,1,0],[3,2,0,1],[2,1,1,1]]){const f=[V(i,F0+3.1),V(j,F0+3.1),V(j,y(b)+.12),V(i,y(a)+.12)];k.cara('solid','#cfc8ba',f);k.cara('solid','#cfc8ba',[...f].reverse())}
  if(n>1)for(const [a,b] of [[381,398],[404,421]])for(let i=0;i<9;i++){const t=(6+i*11.6)/112,s=t+.085,z=P(rec(526+112*t,a,526+112*s,b));k.cara('solid','#4a4034',[[z[3][0],y(t)+.16,z[3][1]],[z[2][0],y(s)+.16,z[2][1]],[z[1][0],y(s)+.16,z[1][1]],[z[0][0],y(t)+.16,z[0][1]]])}
  // Cinta de vidrio que bordea la sala oval.
  const c=[212,632],e=D.ovalo.map(([x,y])=>[c[0]+(x-c[0])*.68,c[1]+(y-c[1])*.68]),A=P(D.ovalo),B=P(e)
  for(let i=0;i<A.length;i++){const j=(i+1)%A.length;k.cara('glass','#7f8f92',[B[i],B[j],A[j],A[i]].map(([x,z],u)=>[x,F0+4.36+(u<2?.5:0),z]))}k.piso(B,F0+4.87,'solid',gris);yield
  // Jardín en gradas entre los dos patios y escalera exterior que sube al techo del auditorio.
  k.manto(P([[505,467],[828,467],[828,690],[672,712]]),n===2?[5,4]:[2,1],.18,'grass',['#ffffff'])
  if(n>1){for(let j=0;j<6;j++){const g=k.borde(...P([[828,528+j*26],[600+j*14,560+j*24]]));for(let u=0;u<g.L-1;u+=3){const m=g.P(u+1.5,0),t=k.altura(m[0],m[2]);g.franja(u,min(g.L,u+3),t-.2,.52,LAD,ocre2);const v=k.borde(...P([[600+j*14,560+j*24],[828,528+j*26]]));v.franja(v.L-min(g.L,u+3),v.L-u,t-.2,.52,LAD,sombra,.3);k.cara('solid','#c9a27a',[g.P(u,t+.32,0),g.P(min(g.L,u+3),t+.32,0),g.P(min(g.L,u+3),t+.32,-.3),g.P(u,t+.32,-.3)].reverse())}}yield
   const C=14;for(let i=0;i<C;i++){const t=i/C,s=(i+1)/C,m=(u,v,h)=>[u[0]+(v[0]-u[0])*h,u[1]+(v[1]-u[1])*h],[a,A,B,b]=escalera,r=P([m(a,b,t),m(a,b,s),m(A,B,s),m(A,B,t)].reverse()),g=min(...r.map(q=>k.altura(...q)));k.prisma(r,g-.4,max(.6,(F0+4.4-g)*s+.4),LAD,ocre2,'#a5654e')}
  }
  const f=k.borde(...P([[831,512],[831,640]])),g=k.borde(...P([[826,640],[826,512]])),t=k.altura(...D.plano([831,575]));f.franja(0,f.L,t-.8,3.4,LAD,ocre);g.franja(0,g.L,t-.8,3.4,LAD,sombra)
 }
}
