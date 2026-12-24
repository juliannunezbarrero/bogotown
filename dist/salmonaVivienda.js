// Vivienda de Rogelio Salmona que va aparte de salmona.js por su tamaño: Edificio El Museo y Alto de los Pinos.
// Cada obra recibe las herramientas k de salmona.js (cotas absolutas).
import {museo,pinos} from './salmonaDatos.js'
import {cara,escribe} from './clinicasPiezas.js'
const {hypot,min,max,floor,ceil,round,abs}=Math
const LAD='ladrilloFoto'
const pares=p=>p.map((a,i)=>[a,p[(i+1)%p.length]])
const suerte=(a,b)=>{const v=Math.sin(a*12.9898+b*78.233)*43758.5453;return v-floor(v)}
const vidrios=['#56636a','#6b777b','#87898a','#4b565d','#7d8485']
// --- Edificio El Museo ------------------------------------------------------
const barro='#b9683f',barro2='#ab5c37',sombra='#94502f',cafe='#3c2a22'
export function* edificioMuseo(k,n){
 const m=museo,{p,t,piso:H}=m,N=p.length,y0=k.altura(...m.suelo)+.15,y1=y0+m.bajos,techo=i=>y1+((i<=m.corteO||i>=m.corteE?m.pisosO:m.pisosE)-1)*H
 for(let i=0;i<N;i++){
  const a=p[i],c=p[(i+1)%N],f=k.borde(a,c),{L}=f,tipo=t[i],suelo=min(k.altura(...a),k.altura(...c))-.5,yt=techo(i),pisos=round((yt-y1)/H),vuela=m.vuela.includes(i)
  const de=vuela?y1+.2:suelo,color=tipo==='m'||tipo==='s'?barro:barro2,alto=tipo==='m'?yt+(i%3?2.5:1.7):vuela?yt+1.2:yt+.95
  f.franja(0,L,de,alto-de,LAD,color)
  if(alto>yt+1&&n){const g=k.borde(c,a);g.franja(0,L,yt,alto-yt,LAD,sombra)}
  if('ms'.includes(tipo)||L<(n?.7:1.6))continue
  for(let s=0;s<pisos;s++){
   const y=y1+s*H,v=vidrios[floor(suerte(i+s*3,L)*5)]
   if(tipo==='r'){if(n)f.franja(L*.62,L*.62+.42,y+.95,.85,'glass','#3b444a',.025);continue}
   const [u,w,e,h]=tipo==='g'?[.1,L-.1,.28,2.12]:tipo==='v'?[L*.22,L*.22+min(1.7,L*.5),.95,1.3]:[.04,L-.04,.98,1.3]
   if(n===2&&tipo!=='g')f.franja(u-.05,w+.05,y+e-.07,h+.14,'solid',cafe,.015)
   f.franja(u,w,y+e,h,'glass',v,n?.03:.05)
   if(n<2)continue
   const partes=max(1,round((w-u)/1.15));for(let j=tipo==='g'?0:1;j<(tipo==='g'?partes+1:partes);j++){const x=u+(w-u)*j/partes;f.franja(max(u,x-.03),min(w,x+.03),y+e,h,'solid',cafe,.045)}
   if(tipo==='g')f.franja(0,L,y-.16,.42,'solid','#b9a58c',.02)
   if(tipo==='b'&&L>1.4){ // antepecho salido de ladrillo bajo la cinta
    const d=.3,A=f.P(0,0),B=f.P(L,0),pto=(u,y,v)=>{const q=f.P(u,y,v);return q}
    f.franja(0,L,y-.32,1.24,LAD,barro,d)
    k.cara('solid','#a65a38',[pto(0,y+.92,d),pto(L,y+.92,d),pto(L,y+.92,0),pto(0,y+.92,0)].reverse());k.cara('solid','#8d684b',[pto(0,y-.32,0),pto(L,y-.32,0),pto(L,y-.32,d),pto(0,y-.32,d)].reverse())
    k.cara(LAD,barro2,[pto(0,y-.32,d),pto(0,y-.32,0),pto(0,y+.92,0),pto(0,y+.92,d)].reverse(),[0,0,.1,0,.1,.4,0,.4]);k.cara(LAD,barro2,[pto(L,y-.32,0),pto(L,y-.32,d),pto(L,y+.92,d),pto(L,y+.92,0)].reverse(),[0,0,.1,0,.1,.4,0,.4])
   }
  }
  if(i%4===3)yield
 }
 // Bajo el machón volado: el muro del primer piso y el cielo raso.
 {const [a,c,d,e]=[5,8,7,6].map(i=>p[i]),f=k.borde(a,c),s=min(k.altura(...a),k.altura(...c))-.5;f.franja(0,f.L,s,y1+.3-s,LAD,barro2);if(n)k.piso([a,e,d,c],y1+.2,'solid','#8d684b',true)}
 // Los dos cuerpos: el de la punta queda dos pisos más bajo y deja ver el costado del otro.
 const X=[[1581,6768.6],[1585.8,6777.1]],o=[...p.slice(0,m.corteO+1),...X,...p.slice(m.corteE)],e=[...p.slice(m.corteO+1,m.corteE),X[1],X[0]]
 k.piso(o,techo(0),'solid','#8f8076');k.piso(e,techo(20),'solid','#8f8076')
 {const f=k.borde(X[1],X[0]);f.franja(0,f.L,techo(0),techo(20)-techo(0)+.95,LAD,barro2)}
 // Cuarto de máquinas y tanques.
 k.prisma([[1586.2,6767.6],[1591,6765.6],[1593.4,6771.4],[1588.6,6773.4]],techo(20),3.6,LAD,barro2,'#7c6c63');if(n)k.prisma([[1577.4,6771.6],[1581,6770.2],[1582.4,6773.8],[1578.8,6775.2]],techo(0),2.4,LAD,barro,'#7c6c63')
 yield
 // Salón y garajes de un piso hacia la Calle 30, con terraza de tableta y el jardín del costado.
 const ya=y1+.15;for(const [i,l] of pares(m.anexo).entries()){
  const f=k.borde(...l),s=min(...l.map(q=>k.altura(...q)))-.5;f.franja(0,f.L,s,ya+.9-s,LAD,barro)
  if(i===0&&n){const g=max(...l.map(q=>k.altura(...q)));f.franja(.5,f.L-.5,g+.05,2.3,'solid','#4a2f22',.03);if(n===2)for(let x=.5;x<f.L-.5;x+=.22)f.franja(x,x+.12,g+.05,2.3,'solid','#6b4430',.05)}
 }
 k.piso(m.anexo,ya,'solid','#b98463');if(n){k.pretil(m.anexo,ya,.9,sombra);for(let j=0;j<(n===2?6:3);j++)k.mata(1600.9,6760+j*(n===2?2.8:5),ya,1)}
 yield
 if(!n)return
 k.manto(m.jardin,[2,1],.2,'grass',['#ffffff'])
 {const f=k.borde(m.jardin[2],m.jardin[3]),y=k.altura(1599.4,6779.1);if(n===2){for(let x=0;x<=f.L;x+=.16)f.franja(x,x+.035,y-.1,2.3,'solid','#4a2d22');for(const h of [.35,1.7])f.franja(0,f.L,y+h,.05,'solid','#4a2d22',.01)}else f.franja(0,f.L,y,1.9,'solid','#5d4a3e')
  for(const x of [1597.7,1599.2,1600.6,1601.6])k.mata(x,6777.6,k.altura(x,6777.6)+.1,n===2?2.6:2.2)}
 if(n<2)return
 yield
 // Letrero de letras sueltas junto a la entrada de la Calle 29 Bis y materas de lámina gris.
 {const h=y0+2.1,C={b:k.b,n,base:h-3,altura:k.altura},f=cara(C,p[43],p[42]);escribe(f,'EDIFICIO EL MUSEO',.5,3,2.5,.24,.05,'#1d1816',.05,letrasMuseo);yield;escribe(f,'6 58',2.35,2.72,.6,.17,.035,'#1d1816',.05,letrasMuseo)}
 for(const [x,z] of m.materas){const y=k.altura(x,z);k.prisma([[x-.35,z-.35],[x+.35,z-.35],[x+.35,z+.35],[x-.35,z+.35]],y-.1,1.05,'solid','#6f7274','#4d3b2c');k.mata(x,z,y+.9,.7)}
}
const curva=(x,y,r,s,a,b,n=6)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [x+r*Math.cos(t),y+s*Math.sin(t)]})
const letrasMuseo={' ':[.35],E:[.56,[[.54,0],[.08,0],[.08,1],[.54,1]],[[.08,.52],[.46,.52]]],D:[.7,[[.08,0],[.08,1],[.3,1],...curva(.3,.5,.34,.5,80,-80),[.08,0]]],I:[.2,[[.1,0],[.1,1]]],F:[.52,[[.08,0],[.08,1],[.52,1]],[[.08,.52],[.44,.52]]],
 C:[.68,curva(.38,.5,.32,.5,45,315,9)],O:[.76,curva(.38,.5,.32,.5,0,360,12)],L:[.48,[[.08,1],[.08,0],[.46,0]]],M:[.82,[[.08,0],[.08,1]],[[.08,.96],[.41,.2],[.74,.96]],[[.74,1],[.74,0]]],U:[.68,[[.08,1],[.08,.32],...curva(.34,.3,.26,.3,190,350),[.6,.32],[.6,1]]],
 S:[.58,[...curva(.3,.74,.22,.26,40,260),...curva(.29,.26,.23,.26,80,-140)]],5:[.56,[[.5,1],[.12,1],[.1,.56],...curva(.28,.32,.23,.32,100,-140,8)]],6:[.6,curva(.3,.3,.23,.3,0,360,10),[[.08,.36],[.2,.8],[.44,1]]],8:[.6,curva(.3,.26,.24,.26,0,360,10),curva(.3,.76,.2,.24,0,360,9)]}
// --- Alto de los Pinos ------------------------------------------------------
export const enPinos=(s,d)=>{const {o,u:[a,b]}=pinos;return [o[0]+a*s-b*d,o[1]+b*s+a*d]}
const rosado='#b27553',rosado2='#a5684a',sombraP='#8a563f',claro='#c2a68d',madera='#5d2c20',P3=3.05
const caja=(s0,d0,s1,d1)=>[[s0,min(d0,d1)],[s1,min(d0,d1)],[s1,max(d0,d1)],[s0,max(d0,d1)]].map(p=>enPinos(...p))
// Huellas de choque: barras, garajes, vestíbulo y torres; el jardín y las terrazas de la calle alta quedan abiertos.
export function huellasPinos(){
 const {frentes:f,fin,barra:[a,b],torres,garajes,vestibulo,altos,ascensor}=pinos,r=[garajes[0].map(p=>enPinos(...p)),garajes[1].map(p=>enPinos(...p)),vestibulo.map(p=>enPinos(...p)),...altos.map(q=>caja(...q)),caja(...ascensor)]
 for(const [i,g] of [-1,1].entries()){r.push(caja(f[0],g*a,fin[i],g*b));for(const [s0,s1,d] of torres)r.push(caja(s0,g*b,s1,g*d))}
 return r
}
// Portones de listones de madera entre dos puntos del marco.
function portones(k,n,f,u0,u1,y,h,hojas){
 f.franja(u0,u1,y,h,'solid',madera,.02);if(n<2)return
 for(let u=u0+.06;u<u1-.05;u+=.21)f.franja(u,u+.11,y,h,'solid','#74382a',.05)
 for(let j=1;j<hojas;j++){const x=u0+(u1-u0)*j/hojas;f.franja(x-.05,x+.05,y,h,'solid','#3b1b16',.06)}
}
function* barra(k,n,g,i0,Y0){
 const {frentes:F,techos,fin,barra:[a,b],torres,galerias}=pinos,N=F.length,tierra=(s,d)=>k.altura(...enPinos(s,d))
 const pared=(s0,s1,d,fuera)=>fuera?k.borde(enPinos(s0,d),enPinos(s1,d)):k.borde(enPinos(s1,d),enPinos(s0,d))
 for(let i=0;i<N;i++){
  const s0=F[i],s1=i<N-1?F[i+1]:fin[i0],Y=Y0+techos[i]-(i===N-1&&g<0?2.4:0),antes=i?Y0+techos[i-1]:tierra(s0,g*10)-.5,remate=i<N-1?1:.5
  // Costado del jardín y costado del lindero, con sus ventanas pequeñas.
  for(const [d,jardin] of [[g*a,true],[g*b,false]]){
   const f=pared(s0,s1,d,d<0?!jardin:jardin),m=min(tierra(s0,d),tierra(s1,d))-.6,alto=max(tierra(s0,d),tierra(s1,d))
   f.franja(0,f.L,m,Y+remate-m,LAD,jardin?rosado:rosado2)
   if(n<2)continue
   const pisos=floor((Y-alto-.4)/P3)
   for(let j=0;j<pisos;j++){
    const y=Y-P3*(j+1)+1;if(!jardin&&galerias.some(([h,s])=>s0<s&&abs(Y0+h-y)<3.2&&s1>12))continue
    const vanos=suerte(i*7+j,d)>.42?[.24,.66]:[.45];for(const [q,u] of vanos.entries()){
     const x=f.L*u-.6,w=suerte(j,i+q)>.8?.8:1.2,h=suerte(i+q,j*3)>.85?2:1.2
     f.franja(x-.09,x+w+.09,y-.09-(h-1.2),h+.18,'solid','#4b352a',.015)
     f.franja(x,x+w,y-(h-1.2),h,'glass',vidrios[floor(suerte(i+j,q)*5)],.03)
     f.franja(x+w/2-.025,x+w/2+.025,y-(h-1.2),h,'solid','#4b352a',.045)
    }
   }
  }
  // Frente hacia la ciudad: vidrieras hundidas entre antepechos claros que vuelan sobre la terraza de abajo.
  const f=k.borde(enPinos(s0,max(g*a,g*b)),enPinos(s0,min(g*a,g*b))),{L}=f
  f.franja(0,L,antes,Y+.2-antes,LAD,rosado2)
  const niveles=i?round((Y-antes)/P3):floor((Y-antes)/P3)
  for(let j=0;j<niveles;j++){
   const y=Y-P3*(j+1),vuelo=j===niveles-1&&i?0:1.15
   if(!n&&j)continue
   f.franja(.35,L-.35,y+.12,2.35,'glass',vidrios[(i+j)%5],n?.04:.07)
   if(n===2){for(let q=0;q<=4;q++){const x=.35+(L-.7)*q/4;f.franja(x-.035,x+.035,y+.12,2.35,'solid','#4b352a',.06)}f.franja(.35,L-.35,y+1.9,.06,'solid','#4b352a',.06)}
   if(n<2){if(n)f.franja(0,L,y+P3-.38,1.4,LAD,claro,.6);continue}
   // El antepecho de arriba tapa el canto de la losa; en el piso que da a la terraza no hace falta.
   const yb=y+P3-.38,al=1.4,pto=(u,y,v)=>f.P(u,y,v),v=1.15
   f.franja(.0,L,yb,al,LAD,claro,v)
   k.cara('solid','#8d684b',[pto(0,yb,0),pto(L,yb,0),pto(L,yb,v),pto(0,yb,v)].reverse())
   for(const [x,e] of [[0,-1],[L,1]]){const q=[pto(x,yb,0),pto(x,yb,v),pto(x,yb+al,v),pto(x,yb+al,0)];k.cara(LAD,claro,e<0?q.reverse():q,[0,0,.4,0,.4,.45,0,.45])}
   {const r=k.borde(enPinos(s0,min(g*a,g*b)),enPinos(s0,max(g*a,g*b)));r.franja(0,L,yb+.38,al-.38,LAD,sombraP,-v+.12);k.cara('solid','#d8c7b3',[pto(0,yb+al,v),pto(L,yb+al,v),pto(L,yb+al,v-.14),pto(0,yb+al,v-.14)].reverse());k.cara('solid','#a9715a',[pto(0,yb+.4,v),pto(L,yb+.4,v),pto(L,yb+.4,0),pto(0,yb+.4,0)].reverse())}
  }
  // Terraza de tableta con su pretil, jardinera y matas.
  k.piso(caja(s0,g*a,s1,g*b),Y,'solid',i<N-1?'#a9715a':'#8d8179')
  if(n>1){k.pretil(caja(s0,g*a,s1,g*b),Y,remate,sombraP,[1,i===N-1,1,i===N-1])
   if(i<N-1)for(let j=0;j<4;j++)k.mata(...enPinos(s0+1+suerte(i,j)*4.4,g*(b-.8-suerte(j,i)*.5)),Y,.9+.6*suerte(i,j+3))}
  // Espalda del último escalón, hacia la calle alta.
  if(i===N-1){const e=k.borde(enPinos(s1,min(g*a,g*b)),enPinos(s1,max(g*a,g*b))),m=min(tierra(s1,g*a),tierra(s1,g*b))-.6;e.franja(0,e.L,m,Y+remate-m,LAD,rosado2)
   if(n)for(let j=0;j<4;j++)for(const u of j%2?[1.2,4.9]:[2.6,5.6]){const y=Y-P3*(j+1)+.9;if(n===2)e.franja(u-.09,u+1.29,y-.09,1.38,'solid','#4b352a',.015);e.franja(u,u+1.2,y,1.2,'glass',vidrios[(j+3)%5],.03)}}
  yield
  // Chimenea exenta sobre el lindero, por encima del escalón de atrás.
  if(i>0&&(n||i%2===0)){const s=s0+(i===N-1?1.6:2.9),d=g*(b+.5),r=.52,m=n===2?8:4,o=enPinos(s,d),alto=Y+(i===N-1?4.4:5.6),baja=max(tierra(s,d)-.4,Y-8.5)
   const anillo=Array.from({length:m},(_,q)=>{const t=(q+.5)*2*Math.PI/m;return [o[0]+r*Math.cos(t),o[1]+r*Math.sin(t)]});for(const l of pares(anillo)){const c=k.borde(...l);c.franja(0,c.L,baja,alto-baja,LAD,'#b98262')}if(n===2)k.piso(anillo,alto,'solid','#4b3b33')}
 }
 // Torres de escalera y ascensor contra el lindero, la de adelante con el remate inclinado, y galerías abiertas entre ellas y los pisos.
 for(const [q,[s0,s1,d,h]] of torres.entries()){
  if(!n&&q)continue
  const r=caja(s0,g*b,s1,g*d),y=min(...r.map(p=>k.altura(...p)))-.5;k.prisma(r,y,Y0+h-y,LAD,q?rosado2:rosado,'#7f5a48')
  if(n>1)for(const [e,l] of pares(r).entries())if(e===3){const f=k.borde(...l);f.franja(f.L*.42,f.L*.42+.35,y+5,Y0+h-y-6.5,'solid','#4a332c',.02)}
 }
 for(const [h,s] of n?galerias:[]){
  const y=Y0+h,r=caja(12.8,g*b,s,g*(b+1.45)),f=g<0?k.borde(r[0],r[1]):k.borde(r[2],r[3]);if(y-2.4<tierra(s,g*(b+1.4)))continue
  f.franja(0,f.L,y,1.35,LAD,claro);if(n<2)continue
  k.piso(r,y+.1,'solid','#a9715a');k.piso(r,y,'solid','#8d684b',true);{const e=k.borde(...(g<0?[r[1],r[0]]:[r[3],r[2]]));e.franja(0,e.L,y+.1,1.25,LAD,sombraP,-.14)}
  for(const [A,B] of g<0?[[r[1],r[2]]]:[[r[1],r[2]]]){const e=k.borde(A,B);e.franja(0,e.L,y,1.35,LAD,claro)}
 }
 yield
}
export function* altoDeLosPinos(k,n){
 const m=pinos,Y0=k.altura(...m.calleBaja),Y1=k.altura(...m.calleAlta),tierra=(s,d)=>k.altura(...enPinos(s,d)),M=l=>l.map(p=>enPinos(...p))
 yield* barra(k,n,-1,0,Y0);yield* barra(k,n,1,1,Y0)
 // Garajes de la calle baja: basamento de ladrillo con portones de madera y jardín encima.
 for(const [j,g] of m.garajes.entries()){
  const p=M(g),y=Y0+5.7,s=Y0-.6
  for(const [q,e] of pares(p).entries()){if(!n&&q>0&&q<(j?4:5))continue;const f=k.borde(...e),t=min(...e.map(q=>k.altura(...q)))-.5;f.franja(0,f.L,min(t,s),y+.9-min(t,s),LAD,rosado)}
  k.piso(p,y,'grass','#ffffff');if(n>1)k.pretil(p,y,.9,sombraP)
  const f=j?k.borde(enPinos(-1.2,22.3),enPinos(-1.5,5.7)):k.borde(enPinos(-1.7,-5.5),enPinos(-2,-19.1)),h=max(...[.1,.9].map(t=>k.altura(...[0,2].map(c=>f.P(f.L*t,0)[c]))))+.05
  portones(k,n,f,j?1.6:1.2,j?14.8:12.4,h,3.1,4);if(n===2)for(let u=j?1.6:1.2;u<(j?14.8:12.4);u+=.24)f.franja(u,u+.2,h+3.13,.3,'solid','#c89a7c',.02)
  if(n>1)for(let q=0;q<9;q++)k.mata(...enPinos(.6+suerte(q,j)*2,j?8+q*1.5:-17.5+q*1.3),y,1+.7*suerte(j,q))
  yield
 }
 // Vestíbulo transparente que une las dos barras y sus gradas desde la calle.
 if(n){const p=M(m.vestibulo),y=Y0+9.4;for(const [i,e] of pares(p).entries()){const f=k.borde(...e),t=min(...e.map(q=>k.altura(...q)))-.6;f.franja(0,f.L,t,y+.8-t,LAD,rosado);if(i===5){const h=max(...e.map(q=>k.altura(...q)))+.1;f.franja(1,f.L-1,h,2.6,'glass','#55636a',.03);f.franja(1,f.L-1,h+4.4,1.9,'glass','#55636a',.03);if(n===2)for(let u=1;u<=f.L-.9;u+=1.03){f.franja(u,u+.07,h,2.6,'solid',cafe,.05);f.franja(u,u+.07,h+4.4,1.9,'solid',cafe,.05)}}}
  k.piso(p,y,'solid','#a9715a');if(n>1){k.pretil(p,y,.8,sombraP);for(let j=0;j<3;j++)k.mata(...enPinos(3.4,-4+j*4),y,1.1)}
  if(n>1)for(let j=0;j<3;j++){const r=caja(-1.5+j*.75,-4.8+j*.3,1.05,4.8-j*.3),t=k.altura(...enPinos(-1,0));k.prisma(r,t-.6,.72+j*.15,LAD,'#a5654e','#a5654e')}}
 yield
 // Jardín en ladera con la escalera sinuosa de tableta.
 if(n){
  k.manto(M([[11.4,-6.25],[41.2,-6.25],[41.2,6.3],[11.4,6.3]]),n===2?[10,4]:[3,1],.2,'grass',['#ffffff'])
  const e=m.escalera;for(let i=1;i<e.length;i++){
   const A=enPinos(...e[i-1]),B=enPinos(...e[i]),L=hypot(B[0]-A[0],B[1]-A[1]),c=n===2?ceil(L/.55):1,N=[-(B[1]-A[1])/L*.85,(B[0]-A[0])/L*.85]
   for(let j=0;j<c;j++){
    const a=[0,1].map(q=>A[q]+(B[q]-A[q])*j/c),b=[0,1].map(q=>A[q]+(B[q]-A[q])*(j+1)/c),L2=[a[0]+N[0],a[1]+N[1]],L3=[b[0]+N[0],b[1]+N[1]],R2=[a[0]-N[0],a[1]-N[1]],R3=[b[0]-N[0],b[1]-N[1]],h=(u,v)=>max(k.altura(...u),k.altura(...v))+.21
    // Cada huella sigue la ladera de lado a lado, a un palmo del terreno.
    const yI=h(L2,L3),yD=h(R2,R3),huella=[[L2[0],yI,L2[1]],[L3[0],yI,L3[1]],[R3[0],yD,R3[1]],[R2[0],yD,R2[1]]]
    if(n<2){k.cara('pavers','#a5654e',[L2,L3,R3,R2].map(q=>[q[0],k.altura(...q)+.3,q[1]]),[0,0,2,0,2,1,0,1]);continue}
    k.cara('pavers',j%2?'#a5654e':'#96583f',huella,[0,0,.3,0,.3,.9,0,.9]);k.cara(LAD,'#8a4b36',[[L2[0],yI-.4,L2[1]],[L2[0],yI,L2[1]],[R2[0],yD,R2[1]],[R2[0],yD-.4,R2[1]]],[0,0,0,.1,.6,.1,.6,0])
   }
   if(i%3===0)yield
  }
  if(n>1)for(let j=0;j<14;j++)k.mata(...enPinos(12.5+j*1.9,(j%2?1:-1)*(4.6+suerte(j,2))),tierra(12.5+j*1.9,(j%2?1:-1)*5)+.1,1+.7*suerte(j,4))
  yield
 }
 // Calle alta: garajes con terraza, ascensor y los puentes que cruzan de una barra a la otra.
 for(const [j,q] of m.altos.entries()){
  const r=caja(...q),y=Y1+3.1;for(const [i,e] of pares(r).entries()){const f=k.borde(...e),t=min(...e.map(v=>k.altura(...v)))-.6;f.franja(0,f.L,t,y+.8-t,LAD,j?rosado:rosado2);if(i===1&&n)portones(k,n,f,.8,f.L-.8,max(...e.map(v=>k.altura(...v)))+.05,2.45,j?4:3)}
  k.piso(r,y,'solid','#a9715a');if(n>1){k.pretil(r,y,.8,sombraP);for(let i=0;i<6;i++)k.mata(...enPinos(q[2]-.9,q[1]+1+i*(q[3]-q[1]-2)/5),y,1.1)}
 }
 if(n){const r=caja(...m.ascensor),t=tierra(42.4,1.5)-.6;k.prisma(r,t,Y0+41-t,LAD,rosado,'#7f5a48')}
 for(const h of n?[.15,3.2,6.3]:[3.2]){const y=Y1+h,r=caja(m.puente[0],-6.3,m.puente[1],6.3);for(const i of [1,3]){const f=k.borde(...pares(r)[i]);f.franja(0,f.L,y,h>6?.5:1.2,LAD,rosado2)}k.piso(r,y+(h>6?.5:1.2),'solid','#a9715a');if(n>1)k.piso(r,y,'solid','#8d684b',true)}
 // Andén y bahía de tableta frente a los garajes altos.
 if(n)k.manto(M([[44.3,-10.8],[53.5,-10.8],[53.5,1.3],[44.3,1.3]]),n===2?[3,4]:[1,1],.2,'pavers',['#b3aba0','#aaa297'])
}
