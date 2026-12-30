// Video Club y O.D.E.M., los dos clubes de música electrónica de Chapinero, con sus salas y sus terrazas caminables.
// Plano, pisos, horario y gente en clubesPlano.js; música en clubesMusica.js. Hecho mirando fotos de los dos lugares: ni una foto,
// textura o material nuevo. Lo que alumbra usa el muro de noche de Monserrate (calMonserrate), con la fuerza en uv.x.
// Las salas sólo se arman de cerca; a media distancia y lejos quedan el volumen, los letreros y la silueta de las terrazas.
import {arbustoOnce} from './arborizacion.js'
import {pieles} from './casasPieles.js'
import {palabra,caras} from './zonaTMarcas.js'
import {caja,trazos} from './chapineroTreceMarcas.js'
import {videoClub,odem,clubes,muros,cotaClub} from './clubesPlano.js'
const {min,max,round,floor,cos,sin,PI,hypot}=Math
const LUZ='calMonserrate',L4=[0,0,0,1,1,1,1,0]
export const sustituye=(id,celda)=>clubes.some(c=>c.predio===id&&c.celda===celda)
// Con prepararCelda el módulo manda sobre las fichas de la cuadra; el material de noche queda listo antes de dibujar.
export async function prepararCelda(){(await import('./render.js')).calDeNoche?.()}
const aligerar=l=>l.map(([g,c,p])=>[g,c,p.length<8?p:p.filter((_,i)=>i%2===0||i===p.length-1)])
const FIRMAS=[[[-.5,.1],[-.38,.9],[-.2,.35],[-.05,.85],[.08,.2],[.25,.75],[.2,.25],[.5,.6]],[[-.5,.7],[-.25,.95],[-.35,.1],[0,.6],[.05,.05],[.3,.9],[.5,.4]],[[-.5,.3],[-.1,.45],[-.3,.95],[.1,.9],[-.05,.05],[.35,.3],[.2,.8],[.5,.95]]]
const esquinas=(c,[a,b,e,f])=>[[a,e],[b,e],[b,f],[a,f]].map(q=>c.m.en(...q))
// La huella maciza del catastro se cambia por muros: por la puerta se entra.
export function huellasCentro(id){const c=clubes.find(q=>q.predio===id);return c?muros[c.clave].map(q=>esquinas(c,q)):undefined}

function lapiz(b,c,altura,T,mats){
 const y0=cotaClub(c,altura),tinta=new Map(),color=h=>{let q=tinta.get(h);if(!q)tinta.set(h,q=new T.Color(h));return q}
 const P=([s,y,d])=>{const [x,z]=c.m.en(s,d);return [x,y0+y-altura(x,z),z]}
 const cara=(m,h,p,uv)=>b.face(m,p.map(P),typeof h==='string'?color(h):h,uv??(p.length===3?[0,0,0,1,1,1]:L4))
 // Luz propia de noche: `f` es una fuerza, o una por esquina.
 const luz=(h,p,f=1)=>cara(LUZ,h,p,p.flatMap((_,i)=>[f[i]??f,0]))
 const capas=!!mats['pielPopular']
 // Con el grano de los muros de la ciudad: ladrillo, tabla, baldosa. e, i: qué ejes de [s,y,d] recorren la textura.
 const piel=(k,h,p,e,i)=>{
  const q=pieles[k],m='pielPopular'+(q[2]??'');if(!capas||!mats[m]){cara('solid',h,p);return}
  cara(m,h,p,p.flatMap(r=>[q[0]*128+64-r[e]/q[1],r[i]/q[1]]))
 }
 const o={T,b,c,y0,P,cara,luz,piel,color,
  // Paños: de frente a la calle, de lado y de piso. m: color de sólido, 'piel:nombre' o fuerza de luz.
  pano(m,h,p,e,i){if(typeof m==='number'||Array.isArray(m))luz(h,p,m);else if(m)piel(m,h,p,e,i);else cara('solid',h,p)},
  frente:(m,h,s0,s1,y0,y1,d=0)=>o.pano(m,h,[[s0,y0,d],[s0,y1,d],[s1,y1,d],[s1,y0,d]],0,1),
  lado:(m,h,d0,d1,y0,y1,s)=>o.pano(m,h,[[s,y0,d0],[s,y1,d0],[s,y1,d1],[s,y0,d1]],2,1),
  piso:(m,h,s0,s1,d0,d1,y)=>o.pano(m,h,[[s0,y,d0],[s0,y,d1],[s1,y,d1],[s1,y,d0]],0,2),
  caja(m,h,s0,s1,y0,y1,d0,d1,bajo=false){
   o.frente(m,h,s0,s1,y0,y1,d0);o.frente(m,h,s0,s1,y0,y1,d1);o.lado(m,h,d0,d1,y0,y1,s0);o.lado(m,h,d0,d1,y0,y1,s1);o.piso(m,h,s0,s1,d0,d1,y1);if(bajo)o.piso(m,h,s0,s1,d0,d1,y0)
  },
  // Barra entre dos puntos: dos cintas en cruz, sin tapas. Sirve de tubo de neón, de perfil y de cable.
  barra(m,h,A,B,g){
   const v=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],L=hypot(...v)||1,w=v.map(q=>q/L),r=Math.abs(w[1])>.8?[1,0,0]:[0,1,0]
   const n=[w[1]*r[2]-w[2]*r[1],w[2]*r[0]-w[0]*r[2],w[0]*r[1]-w[1]*r[0]],l=hypot(...n),a=n.map(q=>q/l*g/2),e=[w[1]*a[2]-w[2]*a[1],w[2]*a[0]-w[0]*a[2],w[0]*a[1]-w[1]*a[0]]
   // Lo delgado va con una sola cinta.
   for(const q of g<.04?[a]:[a,e]){const p=[A.map((x,i)=>x-q[i]),A.map((x,i)=>x+q[i]),B.map((x,i)=>x+q[i]),B.map((x,i)=>x-q[i])];if(m)luz(h,p,m);else cara('solid',h,p)}
  },
  // Cintas trazadas sobre un plano: x crece hacia la derecha de quien mira. `en(x,y)` da el punto.
  cintas(l,en,f=0,h){for(const [k,p] of l.flatMap(caras)){const c=h??(typeof k==='number'?'#'+k.toString(16).padStart(6,'0'):k),q=p.map(([x,y])=>en(x,y));if(f)luz(c,q,f);else cara('solid',c,q)}},
  // Palabra centrada en S, con la base en y; `w` es el ancho que ocupa. Las curvas van con la mitad de los tramos.
  letrero(texto,h,S,y,alto,w,d,f=0,g=.17){
   const l=aligerar(palabra(texto,{g,aire:.26,color:h})),X=l.flatMap(q=>q[2].map(p=>p[0])),a=min(...X),k=w/(max(...X)-a);o.cintas(l,(x,e)=>[S+w/2-(x-a)*k,y+e*alto,d],f)
  },
  // Firma de aerosol: garabatos propios, ninguno copia los de la foto.
  aerosol(k,h,S,y,w,alto,d,g=.07){o.cintas([[g,h,FIRMAS[k%FIRMAS.length]]],(x,e)=>[S-x*w,y+e*alto,d])},
  // Cortina metálica cerrada, por franjas.
  cortina(s0,s1,y0,y1,d,c){const n=max(3,round((y1-y0)/.3));for(let i=0;i<n;i++)o.frente(null,c[i%2],s0,s1,y0+(y1-y0)*i/n,y0+(y1-y0)*(i+1)/n,d)},
  // Vidrio de la calle: refleja desde afuera y desde adentro no se dibuja, así que la sala mira hacia afuera.
  vidrio:(s0,s1,y0,y1,d,k=0)=>cara('glass','#4c5358',[[s0,y0,d],[s0,y1,d],[s1,y1,d],[s1,y0,d]],[-3999+k,-1024,-3999+k,-1023,-4000+k,-1023,-4000+k,-1024]),
  mata(s,d,y,h){const [x,z]=c.m.en(s,d);if(mats.follaje||globalThis.document)arbustoOnce(b,x,z,h,y0+y-altura(x,z))},
  // Muro de la calle con vanos [s0,s1,y0,y1]: cara de afuera, cara de adentro y el grueso de cada vano.
  muro(k,h,s0,s1,y0,y1,vanos,grueso,adentro){
   let s=s0;const tira=(a,e,l,t)=>{if(e-a<.01||t-l<.01)return;o.frente(k,h,a,e,l,t,0);if(adentro)o.frente(adentro[0],adentro[1],a,e,l,t,grueso)}
   for(const [a,e,l,t] of vanos){
    tira(s,a,y0,y1);tira(a,e,y0,l);tira(a,e,t,y1);s=e
    for(const q of [a,e])o.lado(null,'#2a2624',0,grueso,l,t,q)
    if(l>y0+.01)o.piso(null,'#4a4440',a,e,0,grueso,l);o.piso(null,'#2a2624',a,e,0,grueso,t)
   }
   tira(s,s1,y0,y1)
  },
  // Escalera de peldaños entre dos cotas, con su zanca.
  escalera([s0,s1,d0,d1,ya,yb],fin,huella,canto){
   const n=max(8,round((ya-yb)/.19)),D=min(d1,fin),ds=(s1-s0)/n,dy=(ya-yb)/n
   for(let i=0;i<n;i++){const a=s1-(i+1)*ds,y=yb+(i+1)*dy;o.piso(null,huella,a,a+ds,d0,D,y);o.frente(null,canto,a,a+ds,y-dy,y,d0);o.pano(null,canto,[[a+ds,y-dy,d0],[a+ds,y,d0],[a+ds,y,D],[a+ds,y-dy,D]])
    if(i%3===1)luz('#ff3b30',[[a+ds+.01,y-.05,d0+.05],[a+ds+.01,y-.02,d0+.05],[a+ds+.01,y-.02,D-.05],[a+ds+.01,y-.05,D-.05]],2.2)}
   o.barra(null,'#1c1c1e',[s1,yb+.95,d0+.03],[s0,ya+.95,d0+.03],.05);for(let i=0;i<=4;i++){const t=i/4,s=s1+(s0-s1)*t,y=yb+(ya-yb)*t;o.barra(null,'#1c1c1e',[s,y,d0+.03],[s,y+.95,d0+.03],.035)}
  },
  // Baranda alrededor del hueco de la escalera, con la llegada libre.
  baranda([s0,s1,d0],y,h='#1c1c1e'){for(const q of [.5,.95])o.barra(null,h,[s0+.1,y+q,d0-.03],[s1-.4,y+q,d0-.03],.045);for(let s=s0+.1;s<s1;s+=1.35)o.barra(null,h,[s,y,d0-.03],[s,y+.95,d0-.03],.045)},
  // Mesa del DJ de costado: dos reproductores con su plato encendido y la mezcladora. `hacia`: 1 si el público queda al oriente.
  mezcla(s,d,y,largo){
   o.caja(null,'#151517',s-.32,s+.32,y,y+.07,d-largo/2,d+largo/2)
   for(const q of [-1,1]){const D=d+q*largo*.3;o.caja(null,'#232427',s-.2,s+.2,y+.07,y+.15,D-.17,D+.17);const p=Array.from({length:8},(_,i)=>[s+.02+.12*cos(i*PI/4),y+.156,D+.12*sin(i*PI/4)]);for(let i=0;i<8;i+=2)luz('#cfe4ff',[p[i],p[(i+1)%8],p[(i+2)%8],[s+.02,y+.156,D]],i%4?3:1.4);luz('#7db8ff',[[s-.18,y+.156,D-.09],[s-.12,y+.2,D-.09],[s-.12,y+.2,D+.09],[s-.18,y+.156,D+.09]],7)}
   o.caja(null,'#2b2c30',s-.2,s+.2,y+.07,y+.14,d-.16,d+.16);for(let i=0;i<8;i++)luz(i%3?'#ff5a3c':'#ffd23c',[[s-.14+(i%4)*.08,y+.146,d-.1+.16*floor(i/4)],[s-.14+(i%4)*.08,y+.146,d-.07+.16*floor(i/4)],[s-.1+(i%4)*.08,y+.146,d-.07+.16*floor(i/4)],[s-.1+(i%4)*.08,y+.146,d-.1+.16*floor(i/4)]],6)
  },
  // Torre de sonido de madera oscura: dos bajos y, encima, el cuerpo de medios, todos de corneta redonda y honda. Sin marca.
  // `lado`: hacia dónde suena, +s o -s.
  torre(s,d,y,lado){
   const boca=(Y,R,F,w)=>{const p=(r,e,i)=>[F-lado*e,Y+r*sin(i*PI/4),d+w+r*cos(i*PI/4)];for(let i=0;i<8;i++){
    o.luz('#6b4630',[p(R*1.12,-.05,i),p(R*1.12,-.05,i+1),p(R,-.02,i+1),p(R,-.02,i)],1.5);o.luz(i<4?'#2c1b14':'#4a2d20',[p(R,-.02,i),p(R,-.02,i+1),p(R*.36,.2,i+1),p(R*.36,.2,i)],[1.3,1.3,.25,.25]);if(i%2===0)o.cara('solid','#0b0b0c',[p(R*.36,.2,i),p(R*.36,.2,i+1),p(R*.36,.2,i+2),[F-lado*.2,Y,d+w]])}}
   const mueble=(y0,h,w,f)=>{const F=s+lado*f,B=s-lado*.36,a=min(F,B),e=max(F,B);for(const q of [-w,w])o.frente(.8,'#3d2519',a,e,y0,y0+h,d+q);o.piso(.9,'#4a2d1f',a,e,d-w,d+w,y0+h);o.lado(.8,'#332016',d-w,d+w,y0,y0+h,B)
    // El frente es un marco alrededor de la boca: se ve la madera en las cuatro esquinas.
    o.lado(1,'#3d2519',d-w,d+w,y0,y0+h,F-lado*.21)
    for(const [l,u] of [[y0,y0+.05],[y0+h-.05,y0+h]])o.lado(1.4,'#5a3826',d-w,d+w,l,u,F);for(const q of [-w,w-.05])o.lado(1.4,'#5a3826',d+q,d+q+.05,y0,y0+h,F);return F}
   for(const k of [0,1]){const F=mueble(y+k*.74,.72,.38,.36);boca(y+k*.74+.36,.31,F,0)}
   const F=mueble(y+1.5,.86,.34,.3);boca(y+1.83,.27,F,0);boca(y+2.22,.1,F,-.12);boca(y+2.22,.1,F,.12)
  },
  // Parlante colgado o de piso, con sus dos conos hacia +s o -s.
  parlante(s,d,y,h,cuerpo,lado){
   const w=h*.32,q=s+lado*(w+.012);o.caja(null,cuerpo,s-w,s+w,y,y+h,d-w,d+w,true)
   for(const [Y,r] of [[y+h*.33,w*.72],[y+h*.78,w*.36]])for(let i=0;i<8;i++){const a=i*PI/4,e=a+PI/4;o.cara('solid','#0e0e10',[[q,Y,d],[q,Y+r*sin(a),d+r*cos(a)],[q,Y+r*sin(e),d+r*cos(e)]])}
  }
 }
 return o
}
// Techo de bovedillas de ladrillo entre vigas: arcos que corren de la calle al fondo.
function bovedas(o,s0,s1,d0,fondo,y,n,tono,f,hueco,alto=.34){
 const w=(s1-s0)/n
 for(let k=0;k<n;k++){
  const a=s0+k*w,D=min(fondo(a),fondo(a+w))
  // Sobre la escalera la bóveda se corta en el hueco.
  const fin=hueco&&a+w>hueco[0]&&a<hueco[1]?hueco[2]:D
  for(let i=0;i<6;i++){const q=t=>[a+.12+(w-.24)*t,y-alto+alto*sin(PI*(.12+.76*t))],[A,Y]=q(i/6),[E,Z]=q((i+1)/6),F=f*(.45+.55*sin(PI*(i+.5)/6));o.luz(tono[i%2],[[A,Y,d0],[A,Y,fin],[E,Z,fin],[E,Z,d0]],[F,F*.35,F*.35,F])}
  o.caja(null,'#1b1718',a-.12,a+.12,y-alto*.63-.29,y-alto*.5,d0,fin,true)
 }
 o.caja(null,'#1b1718',s1-.12,s1+.12,y-alto*.63-.29,y-alto*.5,d0,fondo(s1),true)
}
// Muro de ladrillo de adentro, teñido por la luz de la sala: hiladas de dos tonos y un degradado hacia el piso.
function ladrillo(o,eje,q,a,e,y0,y1,c,f){
 const n=max(1,round((y1-y0)/.42))
 for(let i=0;i<n;i++){const l=y0+(y1-y0)*i/n,t=y0+(y1-y0)*(i+1)/n,F=f*(.3+.7*(i+.5)/n);if(eje==='s')o.frente(F,c[i%c.length],a,e,l,t,q);else o.lado(F,c[i%c.length],a,e,l,t,q)}
}

// ---------------------------------------------------------------- Video Club
const NEGRO='#1d1c1e',CAFE='#74423a',CAFE2='#4a2823',NEON={r:'#ff2a22',z:'#2f55ff',m:'#c02cff',v:'#25ffa0'}
// Figura de neón del cielo raso: la estrella abierta de cinco puntas con sus prolongaciones, cada lado de un color.
function estrella(o,s,d,y,R,q=0){
 const p=k=>[s+R*cos(q+k*PI*.4),y,d+R*.62*sin(q+k*PI*.4)],c=[NEON.r,NEON.m,NEON.r,NEON.z,NEON.v]
 for(let k=0;k<5;k++)o.barra(15,c[k],p(k),p(k+2),.05)
}
// De la Trece hacia abajo: la esquina café de la panadería, la casa negra y la roja. La puerta del club es la última de la café.
const ESQ=15.9,ROJA=7.4,FACETAS=['#a9c653','#3b9a88','#4d82b8','#383b41','#9fccc2','#d9a34e','#57606a','#6f9f4a']
const BOVEDA=ESQ/5
// Frente pintado de cada bóveda de la cubierta: arco partido en facetas de colores.
function frenteBoveda(o,k,y,d){
 const N=8,a=k*BOVEDA+.1,w=BOVEDA-.2,h=t=>y+.55+1.2*sin(PI*(.06+.88*t))
 for(let i=0;i<N;i++){
  const t=i/N,e=(i+1)/N,q=(v,j)=>.12+.3*j+.22*Math.abs(((v*2+k*.37+j*.5)%1)-.5)*2,A=j=>j<0?y:j>1?h(t):y+(h(t)-y)*q(t,j),B=j=>j<0?y:j>1?h(e):y+(h(e)-y)*q(e,j)
  for(let j=-1;j<2;j++)o.cara('solid',FACETAS[(k*3+j*2+(i>>1)*(j+2)+9)%8],[[a+w*t,A(j),d],[a+w*t,A(j+1),d],[a+w*e,B(j+1),d],[a+w*e,B(j),d]])
  const f=min(videoClub.fondo(a),videoClub.fondo(a+w));o.cara('solid',i%2?'#5b5d5f':'#66686a',[[a+w*t,h(t),d],[a+w*t,h(t),f],[a+w*e,h(e),f],[a+w*e,h(e),d]])
 }
}
// Reja de la terraza: jaula de varilla oscura, más alta hacia la Trece. `A` y `B` son [s,d].
function jaula(o,A,B,y0,ya,yb,paso){
 const L=hypot(B[0]-A[0],B[1]-A[1]),n=max(2,round(L/paso)),m=max(2,round((max(ya,yb)-y0)/paso)),q=(t,y)=>[A[0]+(B[0]-A[0])*t,y,A[1]+(B[1]-A[1])*t],g=.014,alto=t=>ya+(yb-ya)*t
 for(let i=0;i<=n;i++){const t=i/n,u=(i%6?g:.04)/L;o.cara('solid','#23272a',[q(t-u,y0),q(t-u,alto(t)),q(t+u,alto(t)),q(t+u,y0)])}
 for(let i=0;i<=m;i++){const y=t=>y0+(alto(t)-y0)*i/m,u=i===m?.05:g;o.cara('solid','#23272a',[q(0,y(0)-u),q(0,y(0)+u),q(1,y(1)+u),q(1,y(1)-u)])}
}
function* dibujarVideoClub(o,n){
 const c=videoClub,{L}=c.m,F=s=>c.fondo(s),Y1=c.niveles[1].y,Y2=c.niveles[2].y,[p0,p1]=c.puerta,TOPE=Y2+1,BAJO=-1.4,rasgos=[['#6f6a66',1.45,2.05],['#d8d2c6',1.02,1.45],['#c2a063',.68,1.02],['#9c1f22',0,.68]]
 const tapia=(k,h,A,B,y0,y1,x=0)=>{const l=hypot(B[0]-A[0],B[1]-A[1]),u=(B[1]-A[1])/l*x,v=-(B[0]-A[0])/l*x;o.pano(k,h,[[A[0]+u,y0,A[1]+v],[A[0]+u,y1,A[1]+v],[B[0]+u,y1,B[1]+v],[B[0]+u,y0,B[1]+v]],Math.abs(A[0]-B[0])<3?2:0,1)}
 const SE=[31.45,4.55],NE=[L,0],SO=[.6,7.28],E=t=>[NE[0]+(SE[0]-NE[0])*t,NE[1]+(SE[1]-NE[1])*t]
 // Costados y espalda del lote.
 const dorso=n===2?'tolete':null;tapia(dorso,'#a98472',SE,SO,BAJO,Y2+2.05);tapia(dorso,'#a98472',SO,[-1.1,1.66],BAJO,Y2);tapia(dorso,'#a98472',[-1.1,1.66],[0,0],BAJO,Y2)
 // Bandas de color de las tres casas: es lo que se reconoce desde lejos.
 const bandas=[[ESQ,L,CAFE,TOPE],[ROJA,ESQ,'#26262a',Y2-.1],[0,ROJA,'#8a2b2b',Y2-.1]]
 if(n<2){
  for(const [a,e,h,y] of bandas){o.frente(null,h,a,e,BAJO,y,0)}
  tapia(null,CAFE,NE,SE,BAJO,TOPE);o.piso(null,'#6d6a68',0,L,0,F(18),Y2)
  if(!n){o.caja(null,'#5f7f80',.1,ESQ,Y2,Y2+1.4,.8,F(8));return}
  for(let k=0;k<5;k++)frenteBoveda(o,k,Y2,.8)
  for(const [i,[a,e]] of [[23,28.8],[16.4,22.4],[8,15.3],[.5,6.9]].entries())o.vidrio(a,e,Y1+.45,Y1+2.05,-.03,i)
  o.frente(null,'#191a1c',23,28.7,.8,2.65,-.03);o.frente(null,'#191a1c',19.6,22.4,.8,2.65,-.03);o.frente(null,'#141416',p0,p1,0,2.7,-.03);o.frente(null,'#33302f',22.9,28.9,2.95,3.75,-.06)
  o.frente(null,'#3b3c40',.6,ESQ-.5,-.2,2.75,-.03);o.frente(3,'#0f9a50',16.4,17.7,Y1+.45,Y1+2.05,-.05);bandera(o,n)
  jaula(o,[16.1,.35],[23.6,.35],TOPE,Y2+2.8,Y2+2.8,.9);jaula(o,[23.6,.35],[L-.2,.35],TOPE,Y2+3.2,Y2+3.7,.9)
  for(const s of [18.6,21.9,25.2])o.caja(null,'#8a4a38',s-.23,s+.23,Y2,Y2+2.5,2.54,3);o.caja(5,'#b3281f',17.6,26.2,Y2+2.5,Y2+2.8,2.6,2.95)
  return
 }
 // ---- Fachada sobre la 64
 // Casa café: enchape de tablón en franjas. Se arma por bandas alrededor de los dos ventanales, las vitrinas y la puerta.
 const cafe=(a,e,y0,y1,d=0)=>{const m=max(1,round((y1-y0)/.3));for(let i=0;i<m;i++)o.frente('panete',i%2?'#8a5046':'#7d473e',a,e,y0+(y1-y0)*i/m,y0+(y1-y0)*(i+1)/m,d)}
 const V=[[16.4,22.4],[23,28.9]],W=[Y1+.45,Y1+2.05]
 cafe(ESQ,L,2.95,W[0]);cafe(ESQ,L,W[1],Y2-.45);for(const [a,e] of [[ESQ,16.4],[22.4,23],[28.9,L]])cafe(a,e,...W)
 o.caja(null,'#2e1916',ESQ,L,Y2-.45,Y2-.36,-.12,0,true);cafe(ESQ,L,Y2-.36,TOPE,-.06);o.piso(null,'#3a2420',ESQ,L,-.06,.28,TOPE)
 // Listones verticales del pretil y el marco vacío del aviso viejo.
 for(const s of [20.6,21.3,22,22.7,23.4])o.caja(null,CAFE2,s-.05,s+.05,Y2-.34,TOPE-.02,-.13,-.06);o.caja(null,CAFE2,16.3,20.2,TOPE-.3,TOPE-.22,-.12,-.06,true);o.caja(null,'#532c27',16.6,21.4,Y1-.42,Y1+.12,-.08,0,true)
 for(const s of [22.4,L-.6])o.caja('panete',CAFE,s,s+.6,.3,W[1]+.1,-.1,0)
 for(const [i,[a,e]] of V.entries()){
  o.vidrio(a,e,...W,.1,i);for(const s of [a,e])o.lado(null,'#2b1714',0,.3,...W,s);o.piso(null,'#3a201c',a,e,0,.3,W[0]);o.piso(null,'#2b1714',a,e,0,.3,W[1])
  for(let k=1;k<3;k++)o.frente(null,'#b9b4ae',a+(e-a)*k/3-.015,a+(e-a)*k/3+.015,...W,.07)
  // La baranda de adentro se transparenta en la parte baja del vidrio, y arriba corre el neón.
  for(let s=a+.25;s<e;s+=.42)o.frente(null,'#8f8a88',s-.02,s+.02,W[0],W[0]+.62,.085);o.frente(null,'#8f8a88',a,e,W[0]+.6,W[0]+.64,.084);o.frente(null,'#8f8a88',a,e,W[0]+.3,W[0]+.33,.084)
  o.frente(12,i?NEON.m:NEON.r,a+(i?0:1.35),e,W[1]-.22,W[1]-.17,.06)
 }
 // La cortina verde del extremo.
 o.frente(4.5,'#0f9a50',16.42,17.68,W[0]+.02,W[1]-.02,.05);o.frente(null,'#d9dcd8',17.68,17.76,...W,.04)
 yield
 // Panadería: base de aerosol, vitrina de panes, afiches de comida y su aviso. Nombre genérico.
 const suelo0=s=>-.62+.027*s
 o.frente('panete',CAFE,p1,L,BAJO,.8,0)
 for(let i=0;i<13;i++){const a=17.3+i*.93,e=min(L-.02,a+.93);o.frente(null,['#5f2f7e','#74398c','#8b2f5c','#4a2f86','#7c3a78'][i*3%5],a,e,suelo0(a),.78,-.02)}
 for(const [k,h,S,w,y] of [[0,'#e8e2f2',27.6,2.4,.1],[1,'#d7a9e6',25.1,1.7,.15],[2,'#f0d9f4',21.6,1.5,.1],[1,'#6f8cff',19.3,1.6,.12],[0,'#ff9ad0',23.6,.9,.2]])o.aerosol(k,h,S,y,w,.55,-.035,.09)
 cafe(p1,L,2.65,2.95);for(const [a,e] of [[p1,19.55],[22.4,23],[28.7,L]])cafe(a,e,.8,2.65)
 for(const [a,e] of [[19.6,22.4],[23,28.7]]){
  o.frente(1.6,'#2a1a12',a,e,.8,2.65,.42);o.piso(null,'#3a2a22',a,e,0,.42,.8);o.piso(7,'#ffe2b0',a,e,.1,.42,2.63);for(const s of [a,e])o.lado(null,'#2a1a14',0,.42,.8,2.65,s)
  for(let s=a;s<=e+.01;s+=(e-a)/round((e-a)/1.4))o.frente(null,'#141213',s-.03,s+.03,.8,2.65,-.01)
 }
 for(let k=0;k<4;k++){const y=.95+k*.4;o.piso(null,'#c9c4b8',26,28.6,.08,.4,y);for(let i=0;i<9;i++)o.caja(1.3,['#c98a3f','#b06a2a','#dba65a','#9a5a26'][(i*3+k)%4],26.08+i*.28,26.3+i*.28,y,y+.13+.03*(i%2),.12,.32)}
 for(const [a,m] of [[23.1,4],[19.7,4]])for(let i=0;i<m;i++){const s=a+i*.68,C=s+.33;o.frente(1,'#e6b53a',s,s+.65,1.05,1.6,-.015);o.frente(1.2,['#f4efe4','#7a2f1a','#f0e2c0','#3a1d14'][i],s+.05,s+.6,1.1,1.55,-.02);for(let j=0;j<6;j++){const q=j*PI/3,z=q+PI/3;o.luz(['#d9622a','#f0c878','#e88a2a','#b87a48'][i],[[C,1.32,-.025],[C+.19*cos(q),1.32+.16*sin(q),-.025],[C+.19*cos(z),1.32+.16*sin(z),-.025]],1.2)}}
 o.caja(null,'#3a3533',22.95,28.85,3,3.78,-.2,0,true);o.letrero('PANADERIA & PASTELERIA','#f2eee6',25.6,3.2,.38,4.6,-.215,3.5)
 // Llamas naranja sobre la segunda vitrina, la ventanita con reja y los tableros firmados.
 for(let i=0;i<10;i++)o.frente(1.4,i%3?'#e07a3c':'#c95a28',19.8+i*.26,19.93+i*.26,2.68,2.8+.11*(i*7%3),-.012)
 o.frente(null,'#17100f',17.45,18.05,1.05,2.55,-.015);for(let i=0;i<4;i++)o.frente(null,'#c9c2bc',17.5+i*.16,17.53+i*.16,1.05,2.55,-.025);for(const y of [1.4,1.9,2.3])o.frente(null,'#c9c2bc',17.45,18.05,y,y+.03,-.026)
 o.aerosol(0,'#e9e4e4',18.9,2,.9,.4,-.02,.05);o.aerosol(2,'#cf5a86',18.8,1.5,.9,.3,-.02,.06);o.aerosol(1,'#1a1213',18.7,.95,1,.45,-.02,.05)
 // Puerta del club: hoja negra firmada, abierta hacia adentro, con la placa del número y el marco encendido.
 o.frente(null,'#141416',ESQ,p0,BAJO,2.95,0);o.frente(null,'#141416',p0,p1,2.5,2.95,0);o.frente(null,'#8b8580',p0-.05,p1+.05,BAJO,-.02,-.02);o.piso(null,'#a29a92',p0-.05,p1+.05,-.3,.3,-.01);o.frente(null,'#8b8580',p0-.05,p1+.05,BAJO,-.01,-.3)
 o.lado(null,'#17171a',.3,1.45,.02,2.45,p1-.02);o.lado(null,'#17171a',0,.3,0,2.5,p0);o.lado(null,'#17171a',0,.3,0,2.5,p1);o.piso(null,'#17171a',p0,p1,0,.3,2.5)
 for(const [k,h,y] of [[0,'#dcdce0',1.35],[1,'#e8b21f',.25],[2,'#e8c93a',.8]])o.cintas([[.06,h,FIRMAS[k]]],(x,e)=>[p1-.035,y+e*.45,.88-x*.8])
 o.frente(null,'#1d6b45',p0+.42,p0+.8,2.64,2.82,-.012);for(let i=0;i<4;i++)o.frente(null,'#e8eee8',p0+.47+i*.08,p0+.51+i*.08,2.68,2.78,-.02)
 // El marco es negro; la luz roja va escondida por dentro del umbral y de noche tiñe el andén.
 for(const s of [p0+.03,p1-.03])o.barra(-12.2,'#2a1616',[s,0,.27],[s,2.47,.27],.035);o.barra(-12.2,'#2a1616',[p0,2.47,.27],[p1,2.47,.27],.035)
 {const Y=(s,d)=>[s,-c.m.umbral+.325,d];o.luz('#6b4a46',[Y(p0-.3,-1.1),Y(p1+.3,-1.1),Y(p1,-.32),Y(p0,-.32)],[-10.02,-10.02,-10.6,-10.6])}
 bandera(o,n)
 yield
 // Casa negra: cortinas metálicas firmadas y ventanería de hierro. Casa roja: marcos crema y un bar vecino.
 for(const [a,e,h,h2,marco] of [[ROJA,ESQ,'#26262a','#1b1b1f','#0f0f11'],[0,ROJA,'#8a2b2b','#7a2226','#cfc4ae']]){
  o.frente('panete',h,a,e,2.75,W[0]);o.frente('panete',h2,a,e,W[1],Y2-.1,0);o.frente('panete',h,a,e,BAJO,.25,0);o.caja(null,h2,a,e,Y2-.2,Y2-.08,-.18,0,true)
  for(const s of [a,(a+e)/2-.2,e-.4])o.caja('panete',h2,s,s+.4,BAJO,2.75,-.06,.02)
  const m=5,g=(e-a)/m;for(let i=0;i<m;i++){const l=a+i*g+.07,r=a+(i+1)*g-.07;o.vidrio(l,r,W[0]+.08,W[1]-.06,.05,i+7);o.frente(null,marco,r,r+.14,...W,-.02);o.frente(null,marco,l,r,W[0]+.5,W[0]+.55,-.02);o.frente(9,i%2?NEON.z:NEON.r,l,r,W[1]-.26,W[1]-.22,.02)}
  o.frente(null,marco,a,e,W[0],W[0]+.08,-.02);o.frente(null,marco,a,e,W[1]-.06,W[1],-.02);
 }
 for(const [i,[a,e]] of [[11.95,ESQ-.4],[ROJA+.4,11.4],[3.9,ROJA-.4],[.4,3.4]].entries()){o.cortina(a,e,.25,2.75,-.02,i<2?['#38393d','#2e2f33']:['#45383a','#3a2e30']);const m=(a+e)/2;o.aerosol(i,'#e9e9ec',m,.6,(e-a)*.82,1.25,-.045,.17);o.aerosol(i+1,['#5a6fd8','#c8c8cc','#7fd0d6','#c65a78'][i],m,1.75,(e-a)*.7,.55,-.04,.08)}
 o.frente(null,'#f1efe9',9.3,10.8,W[0]+.65,W[0]+1.25,-.03);o.letrero('ARRIENDO','#c22b2b',10.05,W[0]+.82,.26,1.3,-.04)
 o.caja(null,'#161213',1.1,5.4,2.72,3.3,-.22,0,true);o.letrero('BAR DE ROCK','#e23a30',3.25,2.86,.32,3.7,-.235,6)
 // Bóvedas pintadas de la cubierta: por debajo son el cielo raso del segundo piso.
 o.piso(null,'#4b4a4a',0,ESQ,-.1,.8,Y2-.08);for(let k=0;k<5;k++)frenteBoveda(o,k,Y2-.08,.8)
 yield
 // Costado de la Trece: el mismo café, un ventanal, la entrada de la panadería y su toldo.
 {const lado=(k,h,a,e,y0,y1,x=0)=>tapia(k,h,E(a),E(e),y0,y1,x)
  for(let i=0;i<4;i++)lado('panete',i%2?'#8a5046':'#7d473e',0,1,Y2-.45+i*.3625,Y2-.0875+i*.3625,.05);lado('panete',CAFE,0,1,2.65,W[0]);lado('panete',CAFE,0,1,W[1],Y2-.45);for(const [a,e] of [[0,.1],[.92,1]])lado('panete',CAFE,a,e,BAJO,W[1])
  lado(null,'#23282c',.1,.92,...W,-.06);lado(null,'#b9b4ae',.48,.5,...W,.01);lado(null,'#3a3533',.06,.94,2.95,3.6,.12);{const q=aligerar(palabra('PANADERIA',{g:.17,aire:.26,color:'#f2eee6'})),X=q.flatMap(p=>p[2].map(e=>e[0])),x1=max(...X);o.cintas(q,(x,y)=>{const [s,d]=E(.86-.7*x/x1);return [s+.14,3.1+y*.34,d-.06]},3)}
  lado(1.6,'#2a1a12',.1,.92,.1,2.65,-.25);lado('panete',CAFE,.1,.92,BAJO,.25);for(const [a,e] of [[.12,.34],[.74,.9]]){lado(null,'#7c7f82',a,e,.25,1.45,-.02);for(let i=0;i<3;i++)lado(1.4,['#c98a3f','#b06a2a','#dba65a'][i],a+.02,e-.02,.6+i*.26,.74+i*.26,0)}}
 // Pisos y muros de adentro.
 const suelo=(y,k,h,a0,a1,g)=>{for(let s=a0;s<a1-.01;s+=1){const e=min(a1,s+1),f=min(F(s),F(e))-.3;if(g&&e>g[0]+.01&&s<g[1]-.01){const a=max(s,g[0]),z=min(e,g[1]);if(a>s)o.piso(k,h,s,a,.3,f,y);if(z<e)o.piso(k,h,z,e,.3,f,y);o.piso(k,h,a,z,.3,g[2],y)}else o.piso(k,h,s,e,.3,f,y)}}
 suelo(0,'cemento','#6e6a6c',.9,17.25);suelo(Y1,'tablon','#8a6a58',.9,29,c.niveles[1].hueco);suelo(Y2,'losas','#a8a29c',ESQ,29.3,c.niveles[2].hueco)
 for(const [y,h,t,f,fin] of [[0,Y1-.1,['#7a1512','#5e100f'],.95,17.27],[Y1,Y2-Y1-.05,['#5a1470','#3c1a86'],.8,28.95]]){
  ladrillo(o,'d',.9,.3,F(.9)-.3,y,y+h,t,f);ladrillo(o,'d',fin,.3,F(fin)-.3,y,y+h,t,f)
  const m=round((fin-.9)/4);for(let j=0;j<m;j++){const s=.9+(fin-.9)*j/m,e=.9+(fin-.9)*(j+1)/m;for(let i=0;i<6;i++){const l=y+h*i/6,u=y+h*(i+1)/6;o.luz(t[i%2],[[s,l,F(s)-.3],[s,u,F(s)-.3],[e,u,F(e)-.3],[e,l,F(e)-.3]],f*(.3+.7*i/6))}o.caja(null,'#2a2021',s,s+.3,y,y+h,F(s)-.55,F(s)-.3)}
 }
 // Cara de adentro del muro de la calle.
 for(let i=0;i<8;i++){const l=i*.425,t=l+.425,f=.25+.08*i;o.frente(f,i%2?'#7a1512':'#5e100f',.9,p0,l,t,.3);if(i>5)o.frente(f,'#5e100f',p0,17.27,2.5,t,.3)}
 o.frente(.7,'#4a1470',.9,16.4,Y1,W[0],.3);o.frente(.7,'#4a1470',.9,16.4,W[1],Y2,.3);for(const [a,e] of [[.9,1.3],[6.9,8],[15.4,16.4]])o.frente(.7,'#4a1470',a,e,...W,.3)
 // Por dentro, los ventanales de fábrica: retícula negra y la línea roja a media altura.
 for(const [a,e] of [[1.3,6.9],[8,15.4]]){const m=round((e-a)/.46);for(let i=0;i<=m;i++){const s=a+(e-a)*i/m;o.frente(null,'#101012',s-.018,s+.018,...W,.27)}for(let i=1;i<4;i++){const y=W[0]+(W[1]-W[0])*i/4;o.frente(null,'#101012',a,e,y-.018,y+.018,.272)}o.frente(15,NEON.r,a,e,W[1]-.42,W[1]-.37,.29)}
o.frente(.7,'#4a1470',16.4,28.95,Y1,W[0],.3);o.frente(.7,'#4a1470',16.4,28.95,W[1],Y2,.3);for(const [a,e] of [[22.4,23],[28.9,28.95]])o.frente(.7,'#4a1470',a,e,...W,.3)
 yield
 // Planta baja: bóvedas negras, dos figuras de neón, cabina en luz roja al fondo y barra de concreto.
 bovedas(o,.9,17.27,.3,s=>F(s)-.3,Y1-.05,5,['#4a1a18','#371112'],1.1,c.niveles[1].hueco)
 estrella(o,7.2,2.7,2.85,2,.31);estrella(o,13.2,2.4,2.85,1.9,1.2)
 for(const [h,A,B] of [[NEON.r,[3.6,2.88,.45],[17.1,2.88,.45]],[NEON.z,[10.4,2.88,F(12)-.7],[17.1,2.88,F(17)-.5]],[NEON.m,[15.4,2.86,.6],[17.1,2.86,4.6]]])o.barra(13,h,A,B,.045)
 // Cabina: murete de concreto empapelado de calcomanías, listones de madera detrás y las dos equis negras grandes.
 o.caja('cemento','#8a8482',2.9,3.4,0,1.12,.35,5);o.piso(null,'#5d5856',2.2,3.45,.3,5.05,1.13)
 for(let i=0;i<34;i++){const d=.45+(i*37%89)/89*4.3,y=.14+(i*53%71)/71*.78,w=.1+(i%4)*.05,h=.09+(i%3)*.05;o.lado(.7,['#e9e4da','#d8392e','#f0c53a','#3a7fc8','#19191b','#e88ab0','#5fb06a'][i%7],d,d+w,y,y+h,3.407+(i%5)*.002)}
 for(let i=0;i<13;i++)o.lado(1.3-(i%3)*.25,i%2?'#a3472a':'#7d3420',.4,5,.3+i*.2,.47+i*.2,.95)
 // Una sobre otra, gruesas y con el borde rojo por detrás, como en la pared de listones de la cabina.
 for(const y of [1.6,2.42])for(const [m,h,g,x,R] of [[7,'#ff3a24',.135,.985,.485],[null,'#0b0b0c',.105,1.02,.455]])for(const q of [-1,1]){const P=(r,e)=>[x,y+r*.707-q*e*.707,3.05+q*r*.707+e*.707];o.pano(m,h,[P(-R,-g),P(R,-g),P(R,g),P(-R,g)])}
 o.barra(17,NEON.r,[1,.35,.42],[1,2.85,.42],.06);o.barra(17,NEON.r,[3.43,.06,.4],[3.43,.06,4.95],.05)
 o.mezcla(2.75,2.6,1.14,2);o.barra(20,'#ff4a35',[3.1,2.4,1],[3.1,2.4,4.2],.13);for(const d of [1,4.2])o.barra(null,'#4b4c50',[3.1,2.46,d],[3.1,3.05,d],.03)
 for(const d of [1.5,3.7])o.parlante(3.75,d,2.1,.6,'#d9d4cb',1);for(const d of [.72,4.62])o.torre(3.86,d,0,1)
 o.caja('cemento','#7c7675',11,15.2,0,1.06,4.3,4.85);o.caja(null,'#2a2526',10.9,15.3,1.06,1.13,4.2,4.9);o.barra(13,NEON.r,[11,1,4.24],[15.2,1,4.24],.045)
 estante(o,11.2,15,F(15.2)-.62,1.15,['#ff5a3a','#ffb14a','#6fd0ff','#7dff9a'])
 o.escalera(c.tramos[0],F(10)-.3,'#4b4748','#2b2829')
 yield
 // Segundo piso: bajo las bóvedas de ladrillo, barra con el cajón de tubos amarillos; hacia la Trece, la otra tarima.
 bovedas(o,0,ESQ,.8,s=>F(s)-.3,Y2+1.55,5,['#6a4a3a','#54382c'],1.2,null,1.3);o.piso(null,'#1b1718',.9,ESQ,.3,.8,Y2-.1);for(let k=0;k<5;k++)o.frente(.5,'#3c1a4a',k*BOVEDA+.1,(k+1)*BOVEDA-.1,Y2-.1,Y2+.75,.83)
 ladrillo(o,'d',.9,.8,F(.9)-.3,Y2-.05,Y2+1.2,['#5a1470','#3c1a86'],.8);o.lado(.5,'#3c1a4a',.8,F(ESQ)-.3,Y2-.1,Y2+1.3,ESQ-.02);for(let k=0;k<5;k++){const a=max(.9,k*BOVEDA),e=(k+1)*BOVEDA;o.pano(.8,'#4a1870',[[a,Y2-.05,F(a)-.3],[a,Y2+1.3,F(a)-.3],[e,Y2+1.3,F(e)-.3],[e,Y2-.05,F(e)-.3]])}
 {const g=c.niveles[2].hueco,y=Y2-.07;for(let s=ESQ;s<28.9;s+=1.857){const e=s+1.857,en=e>g[0]&&s<g[1];o.piso(.8,'#2a0f30',s,e,.3,en?g[2]:F(e)-.3,y);o.caja(null,'#1b1718',s-.08,s+.08,y-.2,y,.3,en?g[2]:F(s)-.3,true)}}
 o.caja('tablon','#7a5a48',26.3,28.9,Y1,Y1+.35,.35,4.4);o.caja(null,'#201d1f',26.4,26.85,Y1+.35,Y1+1.4,.8,3.9);o.lado(3,'#c01f1c',.9,3.8,Y1+.45,Y1+1.3,26.38);o.mezcla(26.8,2.35,Y1+1.4,1.9)
 for(let i=0;i<5;i++)for(let j=0;j<3;j++)o.lado(1.6,(i+j)%2?'#4a5cff':'#8fa4ff',.5+i*.76,1.2+i*.76,Y1+.6+j*.7,Y1+1.24+j*.7,28.9)
 for(const d of [.75,4.02])o.torre(25.85,d,Y1,-1)
 {const y=Y1+2.15,a=11,e=15.8;o.piso(4,'#d8c02a',a,e,3.4,4.5,y+.42);for(const d of [3.65,3.95,4.25])o.barra(16,d===3.95?'#ff8a2a':'#ffe24a',[a+.1,y+.2,d],[e-.1,y+.2,d],.05)
  for(let i=0;i<=14;i++)o.piso(null,'#161616',a+i*.342-.01,a+i*.342+.01,3.4,4.5,y);for(let i=0;i<=4;i++)o.piso(null,'#161616',a,e,3.39+i*.275,3.41+i*.275,y-.004)
  for(const [s,d] of [[a,3.4],[e,3.4],[a,4.5],[e,4.5]])o.barra(null,'#3b3c40',[s,y,d],[s,Y2+.7,d],.03)}
 o.caja(null,'#26201f',10.8,16,Y1,Y1+1.05,4.3,4.8);o.frente(3.2,'#d02622',10.9,15.9,Y1+.12,Y1+.92,4.28);o.caja(null,'#4a2f26',10.7,16.1,Y1+1.05,Y1+1.12,4.2,4.86);estante(o,11,15.8,F(16)-.62,Y1+1.15,['#8f7dff','#ff5a9a','#ffd06a','#6fe0ff'])
 // Bola de espejos.
 for(let i=0;i<5;i++)for(let k=0;k<9;k++){const q=(a,e)=>{const A=(a-2.5)*PI/5,E=e*2*PI/9;return [8+.3*cos(A)*cos(E),Y1+2.6+.3*sin(A),2.3+.3*cos(A)*sin(E)]};o.luz((i*3+k*7)%5?'#8a93b8':'#e8ecff',[q(i,k),q(i+1,k),q(i+1,k+1),q(i,k+1)],(i*3+k*7)%5?1:6)}
 o.barra(null,'#3b3c40',[8,Y1+2.9,2.3],[8,Y2+1.4,2.3],.02);estrella(o,21,2,Y2-.4,1.8,.5);estrella(o,13.4,2,Y2+.1,1.8,.2);estrella(o,4.6,2.6,Y2+.1,1.8,.9)
 o.escalera(c.tramos[1],F(23.4)-.3,'#6b4c3c','#3a2a24');o.baranda(c.niveles[1].hueco,Y1)
 yield
 // ---- Terraza, dentro de la jaula: tapias pintadas a franjas, banca, chimenea y pérgola bañada en rojo.
 jaula(o,[16.1,.32],[23.6,.32],TOPE,Y2+2.8,Y2+2.8,.36);jaula(o,[23.6,.32],[L-.15,.32],TOPE,Y2+3.2,Y2+3.7,.36);jaula(o,[L-.1,.35],[31.2,4.4],TOPE,Y2+3.7,Y2+3.4,.4)
 for(const [s,h] of [[16.1,2.8],[23.6,3.2],[L-.15,3.7]])o.caja(null,s<17?'#7a5a50':'#23272a',s-.05,s+.05,Y2,Y2+h,.28,.4);o.cara('solid','#6b7378',[[23.5,Y2+3.22,.2],[L,Y2+3.72,.2],[L,Y2+3.55,2],[23.5,Y2+3.05,2]]);tapia('panete','#6d4038',[L,0],SE,Y2,TOPE,-.2)
 for(let j=0;j<4;j++){const s=16.1+13.1*j/4,e=16.1+13.1*(j+1)/4;for(const [h,l,t] of rasgos)o.pano('panete',h,[[s,Y2+l,F(s)-.3],[s,Y2+t,F(s)-.3],[e,Y2+t,F(e)-.3],[e,Y2+l,F(e)-.3]],0,1);const m=(s+e)/2,d=F(m)-.36;for(let i=0;i<6;i++){const a=i*PI/3,z=a+PI/3;o.luz('#ffb45a',[[m,Y2+1.72,d],[m+.09*cos(a),Y2+1.72+.09*sin(a),d],[m+.09*cos(z),Y2+1.72+.09*sin(z),d]],16)}
  o.luz('#ff9a3c',[[m-.8,Y2+1.46,d+.03],[m-.45,Y2+2.04,d+.03],[m+.45,Y2+2.04,d+.03],[m+.8,Y2+1.46,d+.03]],[.05,1.4,1.4,.05])}
 for(const [h,l,t] of [['#59575a',1.4,2.05],['#4f8f86',.3,1.4],['#3d6f69',0,.3]])o.lado('panete',h,.3,F(16)-.3,Y2+l,Y2+t,16.08)
 o.caja('tolete','#a05a42',16.1,16.7,Y2,Y2+.95,.8,2.6);o.lado(null,'#0c0c0d',1.05,2.35,Y2+.18,Y2+.72,16.71);for(let i=0;i<8;i++)o.luz(i%2?'#7fb4ff':'#ffb45a',[[16.72,Y2+.2,1.12+i*.15],[16.72,Y2+.36+(i%3)*.06,1.19+i*.15],[16.72,Y2+.2,1.26+i*.15]],9)
 o.frente('tolete','#efe6dc',16.1,L-.2,Y2,TOPE,.3);o.caja(null,'#141416',17.4,27.5,Y2+1,Y2+1.05,.3,.62)
 for(const s of [18.6,22.4,26])for(const q of [0,.62])o.frente(null,q?'#9b897d':'#a8968a',s+q,s+q+.56,Y2+.12,Y2+.92,.32)
 o.caja('tolete','#a86a50',24.4,29,Y2,Y2+.36,4.2,F(29)-.3);o.caja('cemento','#7d7268',24.35,29,Y2+.36,Y2+.46,4.1,F(29)-.32,true)
 for(const [i,s] of [18.6,21.9,25.2].entries()){
  // El ladrillo pasa de su color, abajo, al rojo del calentador, arriba.
  o.caja('tolete','#c07a5c',s-.23,s+.23,Y2,Y2+1.6,2.54,3);const p=[[s-.23,2.54],[s+.23,2.54],[s+.23,3],[s-.23,3]];for(const [l,t,f,g] of [[1.6,2.05,.4,2],[2.05,2.5,2,5]])for(const q of [0,1,2,3]){const A=p[q],B=p[(q+1)%4];o.luz('#a8402c',[[A[0],Y2+l,A[1]],[A[0],Y2+t,A[1]],[B[0],Y2+t,B[1]],[B[0],Y2+l,B[1]]],[f,g,g,f])}
  o.caja(4.5,'#b52a20',s-.17,s+.17,Y2+2.52,Y2+2.84,1.1,3.85,true);for(const d of [1.4,3.4])o.mata(s+(i%2?.2:-.2),d,Y2+2.7,.62+.1*i);if(i<2)o.mata(s+1.65,2.78,Y2+2.75,.55)
 }
 o.caja(4,'#a8261d',17.6,26.2,Y2+2.5,Y2+2.82,2.6,2.94,true)
 for(const s of [20.2,23.5]){o.caja(null,'#19191b',s-.6,s+.6,Y2+2.24,Y2+2.38,2.66,2.88);o.piso(18,'#ff3a22',s-.55,s+.55,2.69,2.85,Y2+2.23)}
 o.caja('tolete','#a05a42',27.8,28.8,Y2,Y2+.5,.55,1.4);o.mata(28.3,1,Y2+.5,1.7)
 o.baranda(c.niveles[2].hueco,Y2)
}
// Botellas a contraluz en dos entrepaños.
function estante(o,s0,s1,d,y,tonos){
 o.frente(1.5,'#7a2a1c',s0,s1,y,y+1.25,d+.28)
 for(const q of [0,.62]){o.caja(null,'#1b1718',s0,s1,y+q-.04,y+q,d,d+.27,true);for(let s=s0+.12,i=0;s<s1-.1;s+=.19,i++){const h=.24+.09*((i*5+q*10)%3),k=tonos[floor(i*1.7+q*3)%tonos.length];o.frente(2.6,k,s,s+.085,y+q,y+q+h*.68,d+.1);o.frente(2.6,k,s+.026,s+.059,y+q+h*.68,y+q+h,d+.1)}}
}
// La bandera blanca de letras rojas junto a la puerta: es el único aviso del club en la calle.
function bandera(o,n){
 const S=15.98,y0=videoClub.niveles[1].y+.38,y1=y0+1.05;o.caja(n?1.2:null,'#efece6',S-.05,S+.05,y0,y1,-.98,-.14,true);if(n<2)return
 // VIDEO arriba y CLUB abajo, por las dos caras.
 for(const q of [-1,1])for(const [t,y] of [['VIDEO',.58],['CLUB',.12]]){const l=aligerar(palabra(t,{g:.2,aire:.2,color:'#d8231f'})),X=l.flatMap(e=>e[2].map(p=>p[0])),x0=min(...X),x1=max(...X);o.cintas(l,(x,e)=>[S+q*.062,y0+y+e*.34,-.56-q*((x-x0)/(x1-x0)-.5)*.7],3)}
}

// ---------------------------------------------------------------- O.D.E.M.
const HIERRO='#8f2f28',MADERA=['#a02a1c','#6e160f','#8a2217','#521009','#b53a24']
// O.D.E.M. con sus puntos.
function sigla(color){
 const l=[];let x=0;for(const c of 'ODEM'){const q=palabra(c,{g:.2,aire:0,color}),a=min(...q.flatMap(([,,p])=>p.map(e=>e[0]))),z=max(...q.flatMap(([,,p])=>p.map(e=>e[0])));for(const [g,k,p] of q)l.push([g,k,(p.length<9?p:p.filter((_,i)=>i%2===0||i===p.length-1)).map(([e,f])=>[e-a+x,f])]);x+=z-a+.24;l.push([.2,color,[[x,.1],[x+.2,.1]]]);x+=.44}
 return l.map(([g,k,p])=>[g,k,p.map(([a,e])=>[a-(x-.24)/2,e])])
}
const SIGLA=sigla('#f4f1ea')
// Mural de la medianera: una cara de perfil a tres cuartos hecha de líneas rojas, con el ojo verde y flores alrededor. Dibujo propio
// en el espíritu del que hay en la terraza. Caja de 9,8 de ancho por 7,4 de alto; x hacia la derecha de quien mira.
export const mural=(()=>{
 const l=[],R='#b3322c',V='#2f7d46',curva=(g,c,f,n)=>l.push([g,c,Array.from({length:n+1},(_,i)=>f(i/n))])
 // Ojo: párpados, iris, pupila, pestañas y ceja.
 const X=6.1,Y=4.75
 for(const [k,e,g] of [[1,1,.1],[1.18,1.16,.05],[-.8,1,.08]])curva(g,V,t=>[X-1.25*e+2.5*e*t,Y-.12*(t-.5)+k*.62*sin(PI*t)**.85],9)
 for(const r of [.5,.36,.24])curva(r===.24?.16:.05,r===.24?'#1f3d2a':V,t=>[X+r*cos(2*PI*t),Y+r*sin(2*PI*t)],9)
 for(let i=0;i<9;i++){const a=i*PI*2/9;l.push([.03,V,[[X+.27*cos(a),Y+.27*sin(a)],[X+.47*cos(a),Y+.47*sin(a)]]])}
 for(let i=0;i<11;i++){const t=.1+.08*i,x=X-1.25+2.5*t,y=Y+.62*sin(PI*t);l.push([.035,V,[[x,y+.05],[x+(t-.5)*.5,y+.42]]])}
 for(let k=0;k<4;k++)curva(.09-.012*k,V,t=>[X-1.5+3.1*t,Y+1.15+k*.13+.5*sin(PI*(t*.85+.05))],6)
 // Nariz, boca y mentón, y las líneas de grabado que siguen la mejilla.
 l.push([.09,R,[[4.55,5.3],[4.35,4.4],[3.95,3.5],[3.6,3.05],[3.75,2.78],[4.2,2.72],[4.6,2.9]]]);curva(.05,R,t=>[4.05+.22*cos(PI*(1+t)),2.92+.12*sin(PI*(1+t))],5)
 for(const [k,g] of [[.2,.08],[.03,.06],[-.24,.08]])curva(g,R,t=>[3.75+1.65*t,2.05+k*sin(PI*t)+(k>.1?-.06*Math.abs(sin(2*PI*t)):0)],9)
 for(let k=0;k<8;k++)curva(.045+.012*(k%3),R,t=>[4.9+.3*k+1.9*t,3.75-.19*k-1.5*t*t+.16*sin(5*t+k)],5)
 for(let k=0;k<6;k++)curva(.045,R,t=>[3.5+.2*k+2.2*t,1.35-.13*k+.42*sin(PI*t)],5)
 for(let k=0;k<7;k++)curva(.05,R,t=>[3.1-.24*k-.35*sin(PI*t),6.9-.05*k-3.4*t],5)
 // Tres flores de pétalos dobles y sus nervios.
 for(const [x,y,r,n] of [[8.55,2.35,1.05,8],[1.55,1.85,1.25,9],[1.3,5.55,.85,7]]){
  for(const [q,g] of [[1,.075],[.68,.055],[.4,.045]])curva(g,R,t=>{const a=2*PI*t,o=q*r*(1+.17*Math.abs(sin(a*n/2+q*3)));return [x+o*cos(a),y+o*sin(a)]},n*2)
  for(let i=0;i<n;i++){const a=i*2*PI/n;l.push([.03,R,[[x+.45*r*cos(a),y+.45*r*sin(a)],[x+.92*r*cos(a+.12),y+.92*r*sin(a+.12)]]])}
 }
 // Nubes y ondas en los bordes.
 for(let k=0;k<6;k++)curva(.05,R,t=>[7.7+2*t,6.9-.27*k+.2*sin(9*t+k)],7)
 for(let k=0;k<5;k++)curva(.05,R,t=>[2.7+7*t,.7-.13*k+.12*sin(10*t+k*.8)],9)
 for(let k=0;k<4;k++)curva(.05,R,t=>[.2+2.7*t,3.9-.17*k+.18*sin(8*t+k)],6)
 return l
})()
// Tejado a dos aguas de la azotea, desigual: la cumbrera queda cerca del mural y el agua larga baja hacia la calle.
const TECHO=[[-.55,2.5],[6.4,4.9],[10.9,3.2]]
const alturaTecho=d=>d<TECHO[1][0]?TECHO[0][1]+(TECHO[1][1]-TECHO[0][1])*(d-TECHO[0][0])/(TECHO[1][0]-TECHO[0][0]):TECHO[1][1]+(TECHO[2][1]-TECHO[1][1])*(d-TECHO[1][0])/(TECHO[2][0]-TECHO[1][0])
function* dibujarOdem(o,n){
 const c=odem,{L}=c.m,Y1=c.niveles[1].y,Y2=c.niveles[2].y,Y3=c.niveles[3].y,BAJO=-1.6,[p0,p1]=c.puerta,H=c.niveles[1].hueco
 const E0=[L,0],E1=[L+.02,5.54],plano=(k,h,A,B,y0,y1)=>o.pano(k,h,[[A[0],y0,A[1]],[A[0],y1,A[1]],[B[0],y1,B[1]],[B[0],y0,B[1]]],A[0]===B[0]?2:0,1)
 // Medianeras: oriente de la parte honda, espalda y occidente.
 for(const [A,B] of [[[19.8,10.87],[-.24,11.2]],[[-.24,11.2],[0,0]],[[19.8,5.65],[19.8,10.87]]])o.pano(n?'tolete':null,n?'#cfa797':'#8a5542',[[A[0],BAJO,A[1]],[A[0],Y3+.9,A[1]],[B[0],Y3+.9,B[1]],[B[0],BAJO,B[1]]],Math.abs(A[0]-B[0])<1?2:0,1)
 // El segundo piso de ladrillo vuela sobre el andén y tiene seis ventanas hondas, cada una con el derrame oriental en diagonal.
 const VUELO=-.6,B0=5.8,B1=8.75,VEN=[4.95,9,13.1,17.1,21.3,25.6],V0=Y2+.2,V1=Y2+2.05,LETRA={3:'E',2:'M',4:'D',5:'O'},lad='#ffd9b0',k=n?'tolete':null,naranja=n?lad:'#a4603f'
 const azotea=()=>{o.piso(null,'#b5583c',0,19.8,VUELO,11,Y3);o.piso(null,'#b5583c',19.8,L,VUELO,5.6,Y3)}
 // Costado de la Trece, igual que el frente.
 plano(k,naranja,[L,VUELO],E1,B0,B1);plano(null,'#141416',[L-.2,VUELO],[L-.2,5.54],B1,9.15);plano(k,naranja,[L,VUELO],E1,9.15,Y3+.7);plano(null,'#4a4a4c',E0,E1,BAJO,B0);plano(k,naranja,[0,VUELO],[0,.1],B0,Y3+.7)
 o.frente(null,'#141416',0,L,B1,9.15,VUELO+.2);o.frente(k,naranja,0,L,9.15,Y3+.7,VUELO);o.piso(null,'#8d8a86',0,L,VUELO,0,B0)
 const letra=(j,f)=>{const s=VEN[j],q=aligerar(palabra(LETRA[j],{g:.24,aire:0,color:'#efece6'})),X=q.flatMap(p=>p[2].map(e=>e[0])),x0=min(...X),w=max(...X)-x0,e=1.05/max(.8,w)
  if(n===2)for(const r of [.09,.18])o.cintas(q,(x,y)=>[s-(x-x0-w/2)*e-r,V0+.14+y*1.5+r*.5,.055+r*.05],.7,'#77747c');o.cintas(q,(x,y)=>[s-(x-x0-w/2)*e,V0+.14+y*1.5,.04],f)}
 if(n<2){
  o.frente(null,'#55565a',0,L,BAJO,B0,0);o.frente(k,naranja,0,L,B0,B1,VUELO);azotea()
  if(n){for(const [j,s] of VEN.entries())o.frente(null,'#20262a',s-1.05,s+1.05,V0,V1,VUELO-.03);for(const j of [2,3,4,5]){const s=VEN[j];o.letrero(LETRA[j],'#efece6',s,V0+.14,1.32,1.05,VUELO-.06,4,.24)}
   for(const [h,a,e] of [['#7a4a34',23.1,L],['#c4282c',10.4,15.5],['#e07a3c',.3,6]])o.frente(null,h,a,e,2.5,3.2,-.1);o.frente(null,'#a9a8a4',15.8,L,3.25,B0,-.04)
   for(let i=0;i<11;i++)o.frente(null,HIERRO,5.2+i*2.45,5.3+i*2.45,Y3+.7,Y3+2.4,VUELO+.1);o.frente(null,HIERRO,5,L,Y3+2.35,Y3+2.5,VUELO+.1)}
  tejado(o,n);if(n){siglas(o,n);o.frente(.5,'#e6ddcd',19.95,L-.1,Y3,Y3+7.3,5.5);o.piso(null,'#a3262c',23.7,L+.1,-1,2.2,Y3+2.6)}
  return
 }
 {let s=0;const f=(a,e,l,u)=>o.frente(k,lad,a,e,l,u,VUELO),A0=V0-.12,A1=V1+.2
  f(0,L,B0,A0);f(0,L,A1,B1)
  for(const [j,q] of VEN.entries()){
   const a=q-1.3,e=q+2.15,l=q-1.05,r=q+1.05;f(s,a,A0,A1);s=e
   o.pano(k,'#f2c8a0',[[r,A0,0],[r,A1,0],[e,A1,VUELO],[e,A0,VUELO]],0,1);o.pano(k,'#f2c8a0',[[a,A0,VUELO],[a,A1,VUELO],[l,A1,0],[l,A0,0]],2,1)
   o.cara('solid','#a39d95',[[a,A0,VUELO],[l,V0,0],[r,V0,0],[e,A0,VUELO]]);o.cara('solid','#8a857f',[[a,A1,VUELO],[l,V1,0],[r,V1,0],[e,A1,VUELO]])
   for(const y of [[A0,V0],[V1,A1]])o.frente(null,'#26211f',l,r,...y,0)
   o.vidrio(l,r,V0,V1,.1,j);for(const x of [l,r])o.lado(null,'#26211f',0,.25,V0,V1,x);o.piso(null,'#26211f',l,r,0,.25,V0);o.piso(null,'#26211f',l,r,0,.25,V1)
   if(LETRA[j]){letra(j,4.5);o.luz('#ff2d20',[[l,V0,.08],[l,V0+.5,.08],[r,V0+.5,.08],[r,V0,.08]],[2,.1,.1,2])}
  }
  f(s,L,A0,A1);for(const y of [B0-.03,B1])o.caja(null,'#2b2a2b',-.03,L+.03,y-.06,y+.06,VUELO-.07,VUELO+.1,true)
  for(let i=0;i<4;i++)o.frente(null,i%2?'#2a2a2d':'#1b1b1e',0,L,B1+.06+i*.085,B1+.145+i*.085,VUELO+.19)
 }
 // Vitrina de los barriles de cerveza, sin marca.
 {const s=VEN[1];o.frente(null,'#1b1715',s-1.05,s+1.05,V0,V1,.02);o.frente(1.4,'#171412',s-.85,s+.85,V1-.45,V1-.1,-.02);o.letrero('CERVEZA','#efe6d2',s,V1-.38,.2,1.35,-.03,3);for(const [x,h] of [[-.7,'#b9bcc0'],[-.3,'#b9bcc0'],[.65,'#c08a3a']])o.caja(null,h,s+x-.16,s+x+.16,V0+.08,V0+.75,-.2,.01)}
 // Costado de la Trece: dos ventanas y el aviso del mercado que voltea.
 for(const d of [.7,3.2]){o.cara('solid','#7a4a38',[[L+.03,V0-.1,d-.3],[L+.03,V1+.12,d-.3],[L+.03,V1+.12,d+1.75],[L+.03,V0-.1,d+1.75]]);o.cara('glass','#4c5358',[[L+.05,V0,d],[L+.05,V1,d],[L+.05,V1,d+1.5],[L+.05,V0,d+1.5]],[-3999,-1024,-3999,-1023,-4000,-1023,-4000,-1024])}
 yield
 // Primer piso: parales negros de arriba abajo, tableros grises en lo alto y cinco locales. Los nombres son genéricos.
 const LOC=[[0,6.3],[6.4,10.2],[10.3,15.6],[15.7,23],[23.1,L]]
 for(const [i,[a,e]] of LOC.entries()){
  if(i===1)continue
  const m=round((e-a)/(i===3?1.8:1.55)),g=(e-a)/m
  o.frente(null,'#2a2b2e',a,e,BAJO,.35,-.02)
  for(let j=0;j<m;j++){const l=a+j*g+.07,r=a+(j+1)*g-.07;if(i===2){o.vidrio(l,r,3.35,B0-.15,-.01,j+60);o.frente(null,'#d8d9d6',l,r,4.1,4.16,-.03)}else o.frente(null,i?(j%2?'#b5b4af':'#aeada8'):'#3c3d41',l,r,i===3?2.85:3.3,B0,-.01);o.caja(null,'#1a1a1c',r,r+.14,BAJO,B0,-.12,.02)}
 }
 o.caja(null,'#1a1a1c',0,.1,BAJO,B0,-.12,.02)
 const aviso=(a,e,h,t,c,w,f=3)=>{o.caja(null,h,a,e,2.5,3.25,-.28,-.02,true);o.letrero(t,c,(a+e)/2,2.68,.4,w,-.295,f)}
 aviso(23.05,L,'#7a4a34','MERCADO','#f2efe8',3.6);aviso(10.35,15.55,'#c4282c','POLLO ASADO','#ffe03a',4);aviso(.2,6.2,'#e2703a','FRUTAS','#fff4e0',2.6)
 {const l=[L+.28,-.28],q=[L+.35,5.5];o.pano(null,'#7a4a34',[[l[0],2.5,l[1]],[l[0],3.25,l[1]],[q[0],3.25,q[1]],[q[0],2.5,q[1]]])}
 // Mercado y papelería tras la malla de seguridad.
 for(const [a,e] of [[23.3,L-.2],[15.8,22.9]]){o.frente(1.1,'#2a2620',a,e,.35,2.5,-.005);for(let i=0;i<4;i++)for(let j=0;j<round((e-a)/.42);j++)if((i*5+j*3)%7)o.frente(1.1,['#c24a3a','#d9b23a','#3f7fb0','#4f9a5a','#d8d2c4','#a05aa0','#d9803a'][(i*3+j*5)%7],a+.05+j*.42,a+.36+j*.42,.5+i*.48,.74+i*.48+.06*(j%3),-.012);if(a<20){for(let s=a;s<=e;s+=.32)o.frente(null,'#8d9094',s-.012,s+.012,.35,2.85,-.05);for(let y=.5;y<2.9;y+=.32)o.frente(null,'#8d9094',a,e,y-.012,y+.012,-.052)}}
 // Asadero: la barra con sus luces y el horno de pollos. Frutería: toldo naranja y guacales.
 o.frente(2,'#6a3a20',10.5,15.4,.35,2.5,-.005);o.frente(7,'#ffd9a0',10.6,15.3,2.28,2.36,-.015);o.frente(null,'#d9d6cf',10.5,15.4,.35,1.15,-.012);for(let i=0;i<3;i++)o.frente(null,'#2a2522',10.5,15.4,.45+i*.22,.55+i*.22,-.018);o.frente(3,'#ff8a2a',11,12.8,1.3,2.15,-.015);for(let i=0;i<3;i++)for(let j=0;j<5;j++)o.frente(2,'#a8541c',11.08+j*.34,11.32+j*.34,1.36+i*.27,1.54+i*.27,-.022)
 o.frente(1.5,'#3a4a2a',.3,6.1,.35,2.5,-.005);o.cara('solid','#d9703a',[[.1,2.55,-.1],[6.3,2.55,-.1],[6.3,2.2,-1],[.1,2.2,-1]]);for(let i=0;i<3;i++){const s=.6+i*1.8;o.caja(null,'#8a6238',s,s+1.4,0,.75-.1*i+.05,-.55,-.03);for(let j=0;j<5;j++)o.caja(null,['#e8962a','#c4302a','#8fb53a'][(i+j)%3],s+.06+j*.27,s+.28+j*.27,.7,.9,-.5,-.1)}
 // Entrada del club: hueco de concreto gris, hojas oscuras abiertas y las siglas en su viga de celosía roja.
 o.frente('cemento','#a39c93',6.35,p0,BAJO,B0,0);o.frente('cemento','#a39c93',p1,10.3,BAJO,B0,0);o.frente('cemento','#a39c93',p0,p1,2.45,B0,0);o.frente(null,'#77716a',p0,p1,BAJO,0,0);o.piso(null,'#8f8980',p0,p1,-.25,.3,-.01);o.frente(null,'#8f8980',p0,p1,BAJO,-.01,-.25)
 for(const s of [6.35,10.2])o.caja('cemento','#8f8980',s,s+.12,BAJO,B0,-.5,0);for(const s of [p0,p1]){o.lado(null,'#1c1718',0,.3,0,2.45,s);o.lado(null,'#241617',.3,1.05,.02,2.4,s+(s===p0?.03:-.03))}o.piso(null,'#1c1718',p0,p1,0,.3,2.45)
 for(const s of [6.95,9.75]){o.caja(null,'#5f5148',s-.25,s+.25,-.3,.2,-.6,-.12);o.mata(s,-.36,.15,1.05)}
 for(const s of [p0+.03,p1-.03])o.barra(-12.2,'#2a1616',[s,0,.27],[s,2.42,.27],.035);o.barra(-12.2,'#2a1616',[p0,2.42,.27],[p1,2.42,.27],.035)
 {const y=-c.m.umbral+.325;o.luz('#6b4a46',[[p0-.3,y,-1.2],[p1+.3,y,-1.2],[p1,y,-.27],[p0,y,-.27]],[-10.02,-10.02,-10.6,-10.6])}
 siglas(o,n)
 // Ducto de la cocina, por fuera hasta la azotea.
 for(let i=0;i<7;i++)o.caja(null,i%2?'#b9bdc0':'#a9adb0',10.55,10.95,3.3+i*1.33,4.63+i*1.33,-1.05,-.68);o.caja(null,'#c4c8ca',10.45,11.05,12.6,13.1,-1.15,-.58,true)
 yield
 // Zaguán y escaleras en luz roja.
 const tablas=(eje,q,a,e,y,h,f=1)=>{const n=max(1,round((e-a)/.48));for(let i=0;i<n;i++){const l=a+(e-a)*i/n,t=a+(e-a)*(i+1)/n,k=MADERA[(i*7+floor(q*3))%5],F=[f*.35,f,f,f*.35];o.luz(k,eje==='s'?[[l,y,q],[l,y+h,q],[t,y+h,q],[t,y,q]]:[[q,y,l],[q,y+h,l],[q,y+h,t],[q,y,t]],F)}}
 o.piso('damero','#8a6a60',6.6,10.2,0,9.45,0);o.piso('damero','#8a6a60',10.2,18.2,7.6,9.45,0);o.piso('damero','#8a6a60',16.5,18.2,9.45,10.75,0)
 const Z=Y1-.12;tablas('d',6.62,.25,9.45,0,Z);tablas('d',10.18,.25,7.6,0,Z);tablas('s',7.62,10.2,18.2,0,Z);tablas('d',18.18,7.6,10.75,0,Z);tablas('s',9.43,6.6,10,0,Z);tablas('s',10.72,10,18.2,0,Y3-.1,.8);tablas('s',9.48,10,15.2,0,1.6,.5)
 for(const [a,e] of [[6.6,p0],[p1,10.2]])tablas('s',.3,a,e,0,Z);o.frente(.6,'#6e160f',p0,p1,2.45,Z,.3)
 for(const [a,e,l,u] of [[6.6,10.2,.25,9.45],[10.2,18.2,7.6,9.45],[16.5,18.2,9.45,10.75]])o.piso(.6,'#4a120c',a,e,l,u,Z);for(const [s,d] of [[8.4,2],[8.4,5.5],[8.4,8.5],[12.5,8.5],[17.3,9.4]])o.piso(16,'#ff5a40',s-.25,s+.25,d-.25,d+.25,Z-.02)
 for(const t of c.tramos)o.escalera(t,10.72,'#6b3a28','#3a1a12')
 yield
 // Los dos salones de madera: rombos en el cielo raso y en la barra.
 for(const [k,y,h] of [[0,Y1,2.8],[1,Y2,2.95]]){
  const piso=(q,z)=>{o.piso('tablon',q,.4,19.55,.25,H[2],z);o.piso('tablon',q,.4,H[0],H[2],10.72,z);o.piso('tablon',q,H[1],19.55,H[2],10.72,z)};piso(k?'#7a4a36':'#8a4630',y)
  tablas('d',.42,.25,10.72,y,h);tablas('d',19.52,.25,10.72,y,h);tablas('s',10.7,.4,10,y,h)
  // El salón de abajo queda detrás de los tableros grises; el de arriba, detrás de las ventanas de las letras.
  if(!k)tablas('s',.27,.4,19.5,y,h);else{let s=.4;for(const q of VEN.slice(0,4)){tablas('s',.27,s,q-1.05,y,h);s=min(19.5,q+1.05);for(const [l,u] of [[0,.2],[2.05,h]])o.luz(MADERA[3],[[q-1.05,y+l,.27],[q-1.05,y+u,.27],[s,y+u,.27],[s,y+l,.27]],.7)}tablas('s',.27,s,19.5,y,h)}
  // Cielo raso en cuadros de listones concéntricos, con su lámpara en el centro.
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){
   const s=.4+4.79*(i+.5),d=.25+4.62*(j+.5);for(let q=0;q<4;q++){const A=2.395*(1-q/4),a=2.395*(1-(q+1)/4),B=2.31*(1-q/4),b=2.31*(1-(q+1)/4),Y=y+h-.01+q*.025,f=.5+q*.45,t=MADERA[(q*2+i+j)%5]
    for(const p of [[[-A,-B],[A,-B],[a,-b],[-a,-b]],[[A,-B],[A,B],[a,b],[a,-b]],[[A,B],[-A,B],[-a,b],[a,b]],[[-A,B],[-A,-B],[-a,-b],[-a,b]]])o.luz(t,p.map(([x,z])=>[s+x,Y,d+z]),f)}
   o.piso(18,'#ff6a50',s-.3,s+.3,d-.28,d+.28,y+h-.02)
  }
  // Sobre la escalera sigue abierto; el faldón cierra el canto de la placa.
  o.frente(.5,'#4a120c',H[0],H[1],y+h-.05,y+h+.25,H[2])
  barraRombo(o,k?2.6:4.6,2.6,8.4,y,k);o.baranda(H,y)
  for(const d of [1.6,9.2])o.parlante(1,d,y+1.55,1.05,'#17120f',1)
  yield
 }
 // Repisa junto a las ventanas y sofá del segundo salón.
 o.caja(null,'#5a2216',8,14,Y1+1,Y1+1.07,.3,1);o.caja(null,'#5c1420',4.5,9,Y2,Y2+.45,9.8,10.7);o.caja(null,'#7a1c2a',4.5,9,Y2+.45,Y2+1,10.45,10.7)
 // Azotea.
 o.piso('baldosa','#c4613f',0,H[0],VUELO,10.9,Y3);o.piso('baldosa','#c4613f',H[0],H[1],VUELO,H[2],Y3);o.piso('baldosa','#c4613f',H[1],19.8,VUELO,10.9,Y3);o.piso('baldosa','#c4613f',19.8,L,VUELO,5.6,Y3);o.piso(null,'#3a1a12',H[0],H[1],H[2],10.9,Y3-.12);o.baranda(H,Y3,HIERRO)
 tejado(o,n)
 // Antepecho de concreto y vidrio alto entre postes rojos, por la calle y por la Trece.
 const cerca=(A,B,k)=>{const D=hypot(B[0]-A[0],B[1]-A[1]),q=t=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t],N=round(D/2.35),dentro=k?[-.14,0]:[0,.14]
  o.pano('cemento','#b0a89f',[[A[0]+dentro[0],Y3,A[1]+dentro[1]],[A[0]+dentro[0],Y3+.7,A[1]+dentro[1]],[B[0]+dentro[0],Y3+.7,B[1]+dentro[1]],[B[0]+dentro[0],Y3,B[1]+dentro[1]]],k?2:0,1);o.pano(null,'#c4bcb2',[[A[0],Y3+.7,A[1]],[B[0],Y3+.7,B[1]],[B[0]+dentro[0],Y3+.7,B[1]+dentro[1]],[A[0]+dentro[0],Y3+.7,A[1]+dentro[1]]])
  for(let i=0;i<=N;i++){const [s,d]=q(i/N);o.caja(null,HIERRO,s-.05,s+.05,Y3,Y3+2.35,d,d+.1)
   if(i%2&&!k)farol(o,s,d+.1,Y3+2.35)}
  // El vidrio casi no se ve: apenas el canto y dos destellos.
  for(const y of [.74,2.2])o.barra(null,'#c9d6d6',[...q(0).slice(0,1),Y3+y,q(0)[1]+.05],[q(1)[0],Y3+y,q(1)[1]+.05],.02)}
 cerca([.1,VUELO+.03],[L-.1,VUELO+.03],false);cerca([L-.05,VUELO+.1],[L-.05,5.4],true)
 // Viga roja del borde, toldo recogido a medias en la esquina de la Trece y, al occidente, la lámina oscura.
 o.caja(null,HIERRO,5.2,23.7,Y3+2.36,Y3+2.5,VUELO,VUELO+.16,true)
 for(let i=0;i<16;i++){const a=23.7+i*.4,e=min(L+.15,a+.4),w=i%2?.05:-.02;o.cara('solid',i%2?'#a3262c':'#8a1d24',[[a,Y3+2.62-w,-1],[e,Y3+2.62+w,-1],[e,Y3+2.82+w,2.1],[a,Y3+2.82-w,2.1]])}
 for(const s of [23.75,L-.1])o.barra(null,'#8d9094',[s,Y3+2.35,VUELO],[s,Y3+2.7,1.9],.06)
 for(let i=0;i<9;i++)o.frente(null,i%2?'#3c3b3e':'#323135',.1,5.2,Y3+.7+i*.2,Y3+.9+i*.2,VUELO-.02)
 yield
 // Medianera del vecino: ladrillo encalado con el mural, bañado desde abajo.
 {const s0=19.95,s1=L-.08,d=5.52,W=s1-s0;for(let i=0;i<8;i++){const l=Y3+i*.92,f=1.5-.13*i;o.luz('#eee6d8',[[s0,l,d],[s0,l+.92,d],[s1,l+.92,d],[s1,l,d]],[f,f-.13,f-.13,f])}
  for(let i=1;i<24;i++)o.frente(null,'#cfc5b4',s0,s1,Y3+i*.305,Y3+i*.305+.014,d-.006)
  const e=W/9.9;for(const [k,q] of mural.flatMap(caras))o.luz(k,q.map(([x,y])=>[s1-x*e,Y3+.08+y*.97,d-.014]),1.3)
  // Toldo recogido negro y el cable de bombillos.
  o.caja(null,'#19191b',s0,s1,Y3+2.75,Y3+3.02,d-.3,d-.02,true);for(let i=0;i<5;i++)o.caja(8,'#ff4a6a',s0+.8+i*2,s0+.95+i*2,Y3+2.6,Y3+2.74,d-.3,d-.18)}
 guirnalda(o,[[20.2,Y3+3.3,5.3],[24.8,Y3+2.5,.2],[29.8,Y3+3.3,5.3]]);guirnalda(o,[[20,Y3+2.6,.2],[25,Y3+3.3,5.3],[29.8,Y3+2.5,.2]])
 // Tarima de tablas grises, jardineras, mesas, bancas y el cajón rojo de la entrada.
 for(let i=0;i<9;i++)o.piso('tablon',i%2?'#9c958b':'#8a8379',22.6,L-.12,3.1+i*.267,3.1+i*.267+.25,Y3+.35);o.frente('tablon','#7d766c',22.6,L-.12,Y3,Y3+.35,3.1);o.lado('tablon','#7d766c',3.1,5.5,Y3,Y3+.35,22.6)
 o.caja(null,'#8a2a24',21.2,22.4,Y3,Y3+.48,2.45,3.05);for(const s of [20.6,21.4,22.1])o.mata(s,4.6,Y3+.1,1.15)
 o.caja(null,'#7d5a3c',20.1,22.4,Y3,Y3+.42,4.1,5.1)
 for(const [s,d,y] of [[24.6,1.1,0],[27.6,1.2,0],[21.3,1.4,0],[24.2,4.9,.35],[27.9,4.9,.35],[6,2.4,0],[9.4,5,0],[13.8,4,0],[16.6,6.2,0]])mesa(o,s,d,Y3+y)
 for(const [s,d,q] of [[23.4,1.1,0],[25.7,1.1,1],[28.8,1.2,0],[20.3,1.2,1],[25.3,4.9,2],[26.8,4.9,2],[23.3,4.9,2],[29,4.9,2]])silla(o,s,d,Y3+(q===2?.35:0),q)
 for(const s of [22.6,26.2])banca(o,s,.25,Y3)
 for(const [s,d] of [[5.2,2.9],[6.8,2],[8.6,5.5],[10.2,4.6],[13,4.5],[14.6,3.6],[15.8,6.6],[17.4,5.8]])butaca(o,s,d,Y3)
 // Barra del fondo, bajo el tejado: botellas, pantalla y luz roja.
 o.caja(null,'#4a2018',2.6,3.4,Y3,Y3+1.08,2.2,9);o.piso('tablon','#a8683e',2.5,3.5,2.1,9.1,Y3+1.1);o.lado(2.2,'#b8281c',2.3,8.9,Y3+.12,Y3+.95,3.42)
 tablas('d',.42,.3,10.7,Y3,2.75,.9);for(const q of [1.1,1.65,2.2]){o.caja(null,'#2a1410',.45,.8,Y3+q-.04,Y3+q,2.4,8.8,true);for(let d=2.5,i=0;d<8.7;d+=.21,i++)o.lado(2.4,['#ffb24a','#ff6a3a','#8fd68a','#ffe0a0'][i*3%4],d,d+.09,Y3+q,Y3+q+.2+.07*(i%3),.66)}
 o.lado(7,'#8fb8ff',9.3,10.4,Y3+1.6,Y3+2.25,.46);for(const d of [1.4,10])o.parlante(1.2,d,Y3+1.7,.95,'#17171a',1)
 for(const [s,d] of [[5,7.6],[8,8.4],[12,8],[18.6,9.6]]){o.caja(null,'#6f5136',s-.4,s+.4,Y3,Y3+.45,d-.3,d+.3);o.mata(s,d,Y3+.45,1.1)}
}
// Siglas en la puerta y en el borde de la azotea, y el LOURDES de siempre en el techo del edificio.
function siglas(o,n){
 const [p0,p1]=odem.puerta,s=(p0+p1)/2,Y3=odem.niveles[3].y
 o.caja(null,'#17171a',s-1.15,s+1.15,2.72,3.32,-.95,-.83,true);o.cintas(SIGLA,(x,y)=>[s-x*.4,2.82+y*.4,-.965],7)
 if(n===2){for(const y of [2.78,3.24])for(const d of [-.8,-.5])o.barra(null,HIERRO,[6.4,y,d],[10.2,y,d],.04);for(let i=0;i<9;i++){const a=6.4+i*.42;o.barra(null,HIERRO,[a,i%2?2.78:3.24,-.8],[a+.42,i%2?3.24:2.78,-.8],.03)}for(const e of [6.5,10.1])for(const y of [2.78,3.24])o.barra(null,HIERRO,[e,y,-.8],[e,y,0],.04)}
 if(n<2)return
 const [a,l,e,t]=caja('lourdes'),q=min(1.35,8.4/(e-a)),C=16.4,y=Y3+3.05;for(const [k,p] of trazos('lourdes'))o.cara('solid',k,p.map(([x,z])=>[C-(x-(a+e)/2)*q,y+(z-l)*q,-.32]))
 for(let i=0;i<=6;i++){const w=(e-a)*q,s=C-w/2+w*i/6;o.barra(null,HIERRO,[s,Y3+2.5,-.24],[s,y+(t-l)*q,-.24],.05);if(i<6){o.barra(null,HIERRO,[s,Y3+2.6,-.24],[s+w/6,y+1.1,-.24],.03);o.barra(null,HIERRO,[s,y+.15,-.24],[s+w/6,y+.15,-.24],.04)}}
}
function tejado(o,n){
 const Y=odem.niveles[3].y,S=[0,4.9,9.8,14.7,19.6],[A,C,B]=TECHO,agua=(P,Q,s0,s1,y,k,h)=>o.pano(k,h,[[s0,Y+P[1]+y,P[0]],[s0,Y+Q[1]+y,Q[0]],[s1,Y+Q[1]+y,Q[0]],[s1,Y+P[1]+y,P[0]]],0,2)
 agua(A,C,-.3,19.9,.16,n===2?'zinc':null,n===2?'#b9b4ae':'#8f8a86');agua(B,C,-.3,19.9,.16,n===2?'zinc':null,n===2?'#b9b4ae':'#8f8a86')
 for(const [P,Q] of [[A,C],[B,C]])for(const s of [-.3,19.9])o.barra(null,HIERRO,[s,Y+P[1]+.12,P[0]],[s,Y+Q[1]+.12,Q[0]],.16)
 if(!n)return
 // Por debajo la lámina recoge el rojo de la fiesta.
 for(const [P,Q] of [[A,C],[B,C]])for(let i=0;i<4;i++)agua(P,Q,S[i],S[i+1],.12,[1.1,.35,.35,1.1],'#b5402c')
 if(n<2)return
 // Marquesina de cuadros encendida, colgada bajo el agua larga.
 for(let i=0;i<9;i++)for(let j=0;j<5;j++){const d=1.5+j*.72,s=12.6+i*.72,y=q=>Y+alturaTecho(q)-.12;o.luz((i*5+j*3)%11?'#ffe3ae':'#d8b070',[[s,y(d),d],[s,y(d+.64),d+.64],[s+.64,y(d+.64),d+.64],[s+.64,y(d),d]],(i*5+j*3)%11?6:3)}
 for(const s of S){
  // Cercha: cordón que sigue el tejado, otro 45 cm abajo, y las diagonales entre los dos.
  const x=min(19.5,max(.15,s)),q=(d,k)=>[x,Y+alturaTecho(d)+k,d],N=10,d=i=>-.2+10.9*i/N;for(let i=0;i<N;i++){o.barra(null,HIERRO,q(d(i),.04),q(d(i+1),.04),.09);o.barra(null,HIERRO,q(d(i),-.42),q(d(i+1),-.42),.07);o.barra(null,HIERRO,q(d(i),i%2?.04:-.42),q(d(i+1),i%2?-.42:.04),.038)}
  for(const e of [.18,10.5])o.caja(null,HIERRO,x-.09,x+.09,Y,Y+alturaTecho(e)-.3,e,e+.18)
 }
 // Viga y postes del frente que mira al mural y a la basílica, con dos parales finos.
 o.caja(null,HIERRO,19.42,19.62,Y+2.4,Y+2.68,.2,10.7,true);o.caja(null,HIERRO,19.42,19.62,Y,Y+2.4,5.35,5.6);for(const d of [2.6,8])o.barra(null,'#2a2422',[19.52,Y+2.68,d],[19.52,Y+alturaTecho(d)-.4,d],.05)
 // Las dos torrecitas de celosía del tejado.
 for(const [s,d,h] of [[16.8,6.2,3.6],[13.6,6.6,2.2]]){const y=Y+5.3,q=[[s-.22,d-.22],[s+.22,d-.22],[s+.22,d+.22],[s-.22,d+.22]];for(const [i,[a,e]] of q.entries()){const [f,k]=q[(i+1)%4];o.barra(null,HIERRO,[a,y,e],[a,y+h,e],.05);for(let j=0;j<h/.5;j++)o.barra(null,HIERRO,[a,y+j*.5,e],[f,y+min(h,j*.5+.5),k],.03)}o.piso(14,'#ffdca8',s-.12,s+.12,d-.12,d+.12,y+.25)}
 for(const d of [1.2,3.8,8.8])guirnalda(o,[[.6,Y+2.7,d],[7,Y+2.6,d],[13.4,Y+2.6,d],[19.4,Y+2.6,d]])
}
function guirnalda(o,p){for(let i=1;i<p.length;i++){const A=p[i-1],B=p[i],N=6,q=t=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t-1.1*t*(1-t),A[2]+(B[2]-A[2])*t];for(let k=0;k<N;k++){o.barra(null,'#161616',q(k/N),q((k+1)/N),.014);const [s,y,d]=q((k+.5)/N);o.barra(22,'#ffc874',[s,y-.13,d],[s,y-.03,d],.075)}}}
// Farol de cuello de cisne con pantalla roja, por dentro del vidrio.
function farol(o,s,d,y){
 let a=[s,y,d];for(const [e,h] of [[.02,.5],[.12,.72],[.3,.8],[.48,.72],[.55,.55]]){const b=[s,y+h,d+e];o.barra(null,HIERRO,a,b,.045);a=b}
 for(let i=0;i<6;i++){const q=(r,Y,k)=>[s+r*cos(k*PI/3),Y,d+.55+r*sin(k*PI/3)];o.cara('solid','#8a2f28',[q(.05,y+.55,i),q(.26,y+.42,i),q(.26,y+.42,i+1),q(.05,y+.55,i+1)]);o.luz('#ffd9a0',[q(.23,y+.415,i),q(.23,y+.415,i+1),[s,y+.42,d+.55]],7)}
}
function disco(o,h,s,d,y,r,k=8,alto=.04){for(let i=0;i<k;i++){const a=i*2*PI/k,e=a+2*PI/k,A=[s+r*cos(a),y,d+r*sin(a)],B=[s+r*cos(e),y,d+r*sin(e)];o.cara('solid',h,[A,[s,y,d],B]);o.cara('solid',h,[A,[A[0],y-alto,A[2]],[B[0],y-alto,B[2]],B])}}
function mesa(o,s,d,y){disco(o,'#d9ae72',s,d,y+1.06,.36);disco(o,'#4fae98',s,d,y+.04,.26,8);for(let i=0;i<3;i++){const a=i*2*PI/3,q=(r,Y,k=a)=>[s+r*cos(k),y+Y,d+r*sin(k)];o.barra(null,'#3f9a86',q(.13,.04),q(.13,1.03),.025);for(let j=0;j<4;j++)o.barra(null,'#3f9a86',q(.13,.05+j*.25),q(.13,.3+j*.25,a+2*PI/3),.016)}}
function butaca(o,s,d,y){disco(o,'#4a3a3c',s,d,y+.76,.19,8,.06);for(const [a,e] of [[1,1],[1,-1],[-1,1],[-1,-1]])o.barra(null,'#c08a52',[s+a*.11,y+.7,d+e*.11],[s+a*.18,y,d+e*.18],.035)}
// Silla blanca de alambre con cojín vino tinto. giro 0 y 1: a los lados de la mesa; 2: alta, sobre la tarima.
function silla(o,s,d,y,giro){
 const h=giro===2?.72:.45,k=giro===1?1:-1,B='#ece9e2';disco(o,'#7d2338',s,d,y+h+.04,.2,8,.06);for(const [a,e] of [[1,1],[1,-1],[-1,1],[-1,-1]])o.barra(null,B,[s+a*.13,y+h,d+e*.13],[s+a*.19,y,d+e*.19],.022)
 const p=Array.from({length:7},(_,i)=>[s+k*.19,y+h+.5*sin(PI*i/6)**.6,d+.19*cos(PI*i/6)]);for(let i=1;i<7;i++)o.barra(null,B,p[i-1],p[i],.022);for(const q of [-.08,.08])o.barra(null,B,[s+k*.19,y+h,d+q*.4],[s+k*.19,y+h+.44,d+q],.018)
}
function banca(o,s,d,y){o.caja(null,'#b98a56',s,s+1.7,y,y+.42,d,d+.62);o.caja(null,'#4b5058',s+.03,s+1.67,y+.42,y+.5,d+.03,d+.6);for(let i=0;i<11;i++)o.frente(null,'#d2a56c',s+.04+i*.152,s+.13+i*.152,y+.5,y+.92,d+.03);o.caja(null,'#c4965e',s,s+1.7,y+.9,y+.96,d,d+.06)}
// Barra del salón: frente de tabla con rombos concéntricos, tornamesas encima y la lámpara de tres platos.
function barraRombo(o,s,d0,d1,y,k){
 const D=(d0+d1)/2,H=1.18,q=s+.012;o.caja(null,'#3a110b',s-.7,s,y,y+H,d0,d1);o.piso('tablon','#7a3018',s-.75,s+.06,d0-.06,d1+.06,y+H+.02)
 // Tres rombos seguidos, cada uno en cuatro marcos; el segundo marco es el que alumbra. Los triángulos sobrantes van en tabla.
 const M=3,A=(d1-d0)/M/2,B=H/2-.03,Y=y+H/2;o.luz(MADERA[1],[[s+.004,y,d0],[s+.004,y+H,d0],[s+.004,y+H,d1],[s+.004,y,d1]],.8)
 for(let j=0;j<M;j++)for(let i=0;i<4;i++){const c=d0+A*(2*j+1),R=1-i*.25,r=R-.22,f=i===1?6:[1.7,0,1.1,2.2][i],P=(e,k)=>[[q,Y+B*e,c],[q,Y,c+A*e],[q,Y-B*e,c],[q,Y,c-A*e]][k%4]
  for(let k=0;k<4;k++)o.luz(i===1?'#ff4a30':MADERA[(i*2+k+j)%5],[P(R,k),P(R,k+1),P(r,k+1),P(r,k)],f)}
 o.mezcla(s-.35,D,y+H+.03,1.7);for(const d of [d0+.5,d1-.5])o.caja(null,'#120d0b',s-.55,s-.1,y+H+.03,y+H+.85,d-.3,d+.3)
 o.barra(null,'#a8763a',[s+.2,y+2.75,D],[s+.2,y+2.2,D],.06);for(const e of [-.55,0,.55]){const Y=y+(e?2.3:2.12);o.barra(null,'#a8763a',[s+.2,y+2.4,D],[s+.2,Y+.12,D+e],.03);disco(o,'#7a3f22',s+.2,D+e,Y+.1,.25,8,.02);for(let i=0;i<8;i++){const a=i*PI/4,z=a+PI/4;o.luz('#ffb890',[[s+.2,Y+.06,D+e],[s+.2+.24*cos(a),Y+.07,D+e+.24*sin(a)],[s+.2+.24*cos(z),Y+.07,D+e+.24*sin(z)]],14)}}
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(t.id!=='1_13')return
 yield* dibujarVideoClub(lapiz(b,videoClub,altura,T,mats),n);yield
 yield* dibujarOdem(lapiz(b,odem,altura,T,mats),n)
}
