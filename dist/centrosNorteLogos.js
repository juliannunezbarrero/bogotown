// Logos de los centros comerciales del norte y el occidente, dibujados a mano en vector sobre la foto
// de calle de cada uno. No hay fuentes, texturas ni
// materiales propios: cada trazo es una cara de color. Unidades: alto de la mayúscula = 1.
const {cos,sin,PI,hypot,max,min}=Math

// Lienzo: junta polígonos convexos {c:color,q:[[x,y],...],z:capa}. `n` fija la suavidad de las curvas.
function lienzo(n){
 const r=[],partes=n===2?1:.5
 let color,capa=0,T=(x,y)=>[x,y]
 const pon=q=>{
  // El lote de caras acepta tres o cuatro puntos.
  if(q.length>4){pon(q.slice(0,4));return pon([q[0],...q.slice(3)])}
  const p=q.map(([x,y])=>T(x,y));let a=0
  for(let i=0;i<p.length;i++){const [x,y]=p[i],[u,v]=p[(i+1)%p.length];a+=x*v-u*y}
  if(Math.abs(a)>1e-7)r.push({c:color,q:a<0?p.reverse():p,z:capa})
 }
 const k={
  piezas:r,
  tinta(c,z=0){color=c;capa=z;return k},
  en(x,y,e=1,sesgo=0,sube=0){T=(u,v)=>[x+(u+v*sesgo)*e,y+(v+u*sube)*e];return k},
  pol:pon,
  // Polígono estrellado visto desde un centro: abanico de triángulos.
  abanico(c,q){for(let i=0;i<q.length;i++)pon([c,q[i],q[(i+1)%q.length]])},
  // Forma con lomo: tira entre dos bordes de igual número de puntos.
  tira(a,b){for(let i=1;i<a.length;i++)pon([a[i-1],a[i],b[i],b[i-1]])},
  bar(x0,y0,x1,y1){pon([[x0,y0],[x1,y0],[x1,y1],[x0,y1]])},
  diag(x0,y0,x1,y1,g){pon([[x0,y0],[x0+g,y0],[x1+g,y1],[x1,y1]])},
  // Anillo o arco de elipse; g y h son el grueso a lo ancho y a lo alto. Grados, contra el reloj.
  arco(cx,cy,rx,ry,g,h,a0=0,a1=360){
   const N=max(2,Math.ceil(Math.abs(a1-a0)/18*partes)),e=[],i=[]
   for(let j=0;j<=N;j++){const t=(a0+(a1-a0)*j/N)*PI/180;e.push([cx+rx*cos(t),cy+ry*sin(t)]);i.push([cx+max(0,rx-g)*cos(t),cy+max(0,ry-h)*sin(t)])}
   k.tira(e,i)
  },
  disco(cx,cy,rx,ry=rx){k.arco(cx,cy,rx,ry,rx,ry)}
 }
 return k
}

// Letras construidas pieza por pieza con el grueso y las proporciones de cada logo.
// s: {g grueso vertical, h grueso horizontal, X alto de la minúscula, w ancho relativo, serif}
const trazos={
 I:(k,s)=>{k.bar(0,0,s.g,1);return s.g},
 L:(k,s)=>{k.bar(0,0,s.g,1);k.bar(s.g,0,.56*s.w,s.h);return .56*s.w},
 E:(k,s)=>{const w=.58*s.w;k.bar(0,0,s.g,1);for(const y of [0,.5-s.h/2,1-s.h])k.bar(s.g,y,y&&y<.6?w*.92:w,y+s.h);return w},
 T:(k,s)=>{const w=.68*s.w;k.bar(0,1-s.h,w,1);k.bar(w/2-s.g/2,0,w/2+s.g/2,1-s.h);return w},
 N:(k,s)=>{const w=.74*s.w;k.bar(0,0,s.g,1);k.bar(w-s.g,0,w,1);k.pol([[s.g*.1,1],[s.g*1.1,1],[w-s.g*.1,0],[w-s.g*1.1,0]]);return w},
 M:(k,s)=>{const w=.95*s.w;k.bar(0,0,s.g,1);k.bar(w-s.g,0,w,1);k.pol([[0,1],[s.g*1.05,1],[w/2+s.g*.45,.12],[w/2-s.g*.45,.12]]);k.pol([[w-s.g*1.05,1],[w,1],[w/2+s.g*.45,.12],[w/2-s.g*.45,.12]]);return w},
 A:(k,s)=>{const w=.8*s.w;k.pol([[0,0],[s.g*1.05,0],[w/2+s.g*.5,1],[w/2-s.g*.5,1]]);k.pol([[w-s.g*1.05,0],[w,0],[w/2+s.g*.5,1],[w/2-s.g*.5,1]]);k.bar(w*.2,.2,w*.8,.2+s.h);return w},
 V:(k,s)=>{const w=.8*s.w;k.pol([[0,1],[s.g*1.05,1],[w/2+s.g*.5,0],[w/2-s.g*.5,0]]);k.pol([[w-s.g*1.05,1],[w,1],[w/2+s.g*.5,0],[w/2-s.g*.5,0]]);return w},
 Y:(k,s)=>{const w=.76*s.w;k.pol([[0,1],[s.g*1.05,1],[w/2+s.g*.5,.42],[w/2-s.g*.5,.42]]);k.pol([[w-s.g*1.05,1],[w,1],[w/2+s.g*.5,.42],[w/2-s.g*.5,.42]]);k.bar(w/2-s.g/2,0,w/2+s.g/2,.44);return w},
 H:(k,s)=>{const w=.72*s.w;k.bar(0,0,s.g,1);k.bar(w-s.g,0,w,1);k.bar(s.g,.5-s.h/2,w-s.g,.5+s.h/2);return w},
 U:(k,s)=>{const w=.72*s.w,r=.36;k.bar(0,r,s.g,1);k.bar(w-s.g,r,w,1);k.arco(w/2,r,w/2,r,s.g,s.h,180,360);return w},
 O:(k,s)=>{const w=(s.o??.88)*s.w;k.arco(w/2,.5,w/2,.5,s.g,s.h);return w},
 C:(k,s)=>{const w=(s.o??.88)*s.w;k.arco(w/2,.5,w/2,.5,s.g,s.h,s.boca??48,360-(s.boca??48));return w*.88},
 G:(k,s)=>{const w=(s.o??.88)*s.w;k.arco(w/2,.5,w/2,.5,s.g,s.h,48,335);k.bar(w*.52,.42,w,.42+s.h*.85);k.bar(w-s.g,.14,w,.42);return w},
 D:(k,s)=>{const w=.8*s.w;k.bar(0,0,s.g,1);k.arco(w-.5*min(1,w),.5,.5*min(1,w),.5,s.g,s.h,-90,90);k.bar(s.g,0,w-.5*min(1,w),s.h);k.bar(s.g,1-s.h,w-.5*min(1,w),1);return w},
 P:(k,s)=>{const w=.68*s.w,r=.31;k.bar(0,0,s.g,1);k.arco(w-r,1-r,r,r,s.g,s.h,-90,90);k.bar(s.g,1-s.h,w-r,1);k.bar(s.g,1-2*r,w-r,1-2*r+s.h);return w},
 R:(k,s)=>{const w=.72*s.w,r=.3;k.bar(0,0,s.g,1);k.arco(w-r-.02,1-r,r,r,s.g,s.h,-90,90);k.bar(s.g,1-s.h,w-r,1);k.bar(s.g,1-2*r,w-r,1-2*r+s.h);k.pol([[w-s.g*1.15,0],[w,0],[w*.62,.46],[w*.62-s.g*1.05,.46]]);return w},
 B:(k,s)=>{const w=.7*s.w,r=.25+s.h/4;k.bar(0,0,s.g,1);k.arco(w-r,r,r,r,s.g,s.h,-90,90);k.arco(w-r-.03,1-r,r,r,s.g,s.h,-90,90);for(const y of [0,2*r-s.h,1-s.h])k.bar(s.g,y,w-r,y+s.h);return w},
 S:(k,s,Y=1)=>{const w=.66*s.w*(Y<1?.82:1),r=Y/4+s.h/4;k.arco(w/2,Y-r,w/2,r,s.g,s.h,28,270);k.arco(w/2,r,w/2,r,s.g,s.h,90,-152);return w},
 1:(k,s)=>{const w=.3*s.w+s.g*.5;k.bar(w-s.g,0,w,1);k.pol([[0,.72],[w-s.g,.86],[w-s.g,1],[w-s.g*1.2,1],[0,.72+s.h]]);return w},
 3:(k,s)=>{const w=.64*s.w,r=.25+s.h/4;k.arco(w/2,r,w/2,r,s.g,s.h,-155,90);k.arco(w/2,1-r,w/2*.94,r,s.g,s.h,-90,150);return w},
 5:(k,s)=>{const w=.62*s.w,r=.31;k.bar(.05,1-s.h,w*.94,1);k.bar(.05,.5,.05+s.g,1-s.h);k.arco(w/2,r,w/2,r,s.g,s.h,-155,125);return w},
 a:(k,s)=>{const w=.66*s.w;k.arco(w/2,s.X/2,w/2,s.X/2,s.g,s.h);k.bar(w-s.g,0,w,s.X);return w},
 b:(k,s)=>{const w=.68*s.w;k.arco(w/2,s.X/2,w/2,s.X/2,s.g,s.h);k.bar(0,0,s.g,1);return w},
 d:(k,s)=>{const w=.68*s.w;k.arco(w/2,s.X/2,w/2,s.X/2,s.g,s.h);k.bar(w-s.g,0,w,1);return w},
 p:(k,s)=>{const w=.68*s.w;k.arco(w/2,s.X/2,w/2,s.X/2,s.g,s.h);k.bar(0,-.32,s.g,s.X);return w},
 o:(k,s)=>{const w=.68*s.w;k.arco(w/2,s.X/2,w/2,s.X/2,s.g,s.h);return w},
 c:(k,s)=>{const w=.66*s.w;k.arco(w/2,s.X/2,w/2,s.X/2,s.g,s.h,46,314);return w*.88},
 e:(k,s)=>{const w=.67*s.w;k.arco(w/2,s.X/2,w/2,s.X/2,s.g,s.h,0,318);k.bar(s.g*.8,s.X/2-s.h*.4,w-s.g*.1,s.X/2+s.h*.4);return w},
 l:(k,s)=>{k.bar(0,0,s.g,1);return s.g},
 i:(k,s)=>{k.bar(0,0,s.g,s.X);if(s.punto)k.disco(s.g/2,.95,s.g*.58);else k.bar(0,.84,s.g,1);return s.g},
 n:(k,s)=>{const w=.62*s.w;k.bar(0,0,s.g,s.X);k.arco(w/2,s.X-w/2,w/2,w/2,s.g,s.h,0,180);k.bar(w-s.g,0,w,s.X-w/2);return w},
 m:(k,s)=>{const w=.52*s.w;k.bar(0,0,s.g,s.X);for(const x of [0,w-s.g]){k.arco(x+w/2,s.X-w/2,w/2,w/2,s.g,s.h,0,180);k.bar(x+w-s.g,0,x+w,s.X-w/2)}return 2*w-s.g},
 r:(k,s)=>{const w=.42*s.w;k.bar(0,0,s.g,s.X);k.arco(w,s.X-w*.85,w,w*.85,s.g,s.h,88,180);return w},
 t:(k,s)=>{const w=.4*s.w;k.bar(w/2-s.g/2,0,w/2+s.g/2,.92);k.bar(0,s.X-s.h,w,s.X);return w},
 f:(k,s)=>{const w=.42*s.w;k.bar(w*.3,0,w*.3+s.g,.72);k.arco(w*.3+w*.6,.72,w*.6,.28,s.g,s.h,85,180);k.bar(0,s.X-s.h,w,s.X);return w},
 v:(k,s)=>{const w=.62*s.w;k.pol([[0,s.X],[s.g*1.05,s.X],[w/2+s.g*.45,0],[w/2-s.g*.45,0]]);k.pol([[w-s.g*1.05,s.X],[w,s.X],[w/2+s.g*.45,0],[w/2-s.g*.45,0]]);return w},
 x:(k,s)=>{const w=.62*s.w;k.pol([[0,0],[s.g*1.1,0],[w,s.X],[w-s.g*1.1,s.X]]);k.pol([[w-s.g*1.1,0],[w,0],[s.g*1.1,s.X],[0,s.X]]);return w},
 y:(k,s)=>{const w=.62*s.w;k.pol([[0,s.X],[s.g*1.05,s.X],[w/2+s.g*.45,0],[w/2-s.g*.45,0]]);k.pol([[w-s.g*1.05,s.X],[w,s.X],[w*.38,-.3],[w*.38-s.g*1.05,-.3]]);return w},
 z:(k,s)=>{const w=.56*s.w;k.bar(0,0,w,s.h);k.bar(0,s.X-s.h,w,s.X);k.pol([[0,s.h],[s.g*1.1,s.h],[w,s.X-s.h],[w-s.g*1.1,s.X-s.h]]);return w},
 s:(k,s)=>trazos.S(k,s,s.X)
}
const conRemate={L:[[0,0],[0,1]],E:[[0,0],[0,1]],l:[[0,0],[-.3,1]],f:[[.12,0]],n:[[0,0],[.62,0]],t:[[.1,0]],a:[[.55,0]]}
// Escribe con esas piezas desde (x,y) y devuelve el ancho. e: alto de mayúscula; aire: separación entre letras.
function traza(k,palabra,x,y,e,s,{aire=.09,sesgo=0,sube=0}={}){
 s={g:.2,h:.18,X:.7,w:1,...s}
 let u=0
 for(const l of palabra){
  if(l===' '){u+=s.blanco??.34;continue}
  k.en(x+u*e,y+u*e*sube,e,sesgo,sube)
  const w=trazos[l](k,s)
  if(s.serif)for(const [a,b] of conRemate[l]??[]){const q=a*s.w;b?k.bar(q-.09,(l==='l'?1:b)-s.h*.75,q+s.g+.02,b):k.bar(q-.09,0,q+s.g+.09,s.h*.75)}
  u+=w+aire
 }
 k.en(0,0)
 return (u-aire)*e
}
const centrada=(k,palabra,cx,y,ancho,s,o={})=>{
 const w=traza(lienzo(1),palabra,0,0,1,s,o),e=ancho/w
 traza(k,palabra,cx-ancho/2,y,e,s,o)
 return e
}

const logos={
 // «Portal» azul sobre un 8 verde y un 0 azul que se cruzan en una hoja naranja; base plana.
 portal80(k){
  const azul='#2c62d6',verde='#93c83e',naranja='#f07a3a',hueco='#24272b'
  k.tinta(azul);centrada(k,'Portal',2.02,2.62,2.8,{g:.27,h:.22,X:.72,w:.98},{aire:.07})
  const borde=(cx,cy,rx,ry,a0,a1,N=k.fino?26:12)=>Array.from({length:N+1},(_,i)=>{const t=(a0+(a1-a0)*i/N)*PI/180;return [cx+rx*cos(t),max(.12,cy+ry*sin(t))]})
  k.tinta(verde)
  // El 8: lomo alto y falda ancha que se abre hacia la base.
  k.abanico([1.1,1.7],borde(1.12,1.74,.84,.66,0,360));k.abanico([1.1,.8],borde(1.12,.84,1,.92,0,360))
  k.tinta(azul,1);k.abanico([2.72,1.25],borde(2.72,1.2,.98,1.22,0,360))
  k.tinta(naranja,2)
  const hoja=t=>[1.9+.36*sin(PI*t),.14+2.0*t],otra=t=>[1.9-.36*sin(PI*t),.14+2.0*t],N=k.fino?12:6
  k.tira(Array.from({length:N+1},(_,i)=>otra(i/N)),Array.from({length:N+1},(_,i)=>hoja(i/N)))
  k.tinta(hueco,3);k.disco(1.13,1.52,.17,.2);k.disco(1.04,.62,.21,.23);k.disco(2.64,1.14,.25,.5)
  k.tinta(azul);centrada(k,'CENTRO COMERCIAL',1.98,-.34,3.4,{g:.17,h:.16},{aire:.14})
  return [.1,3.75,-.34,3.65]
 },
 unicentro(k){
  const azul='#1c2fd0'
  k.tinta(azul);centrada(k,'UNICENTRO',4,1.35,8,{g:.225,h:.17,w:.9,o:.8},{aire:.1})
  k.tinta(azul);centrada(k,'de Occidente',4,.05,7.4,{g:.15,h:.13,w:.62,X:.66,blanco:.5},{aire:.38})
  return [0,8,0,2.7]
 },
 // Aro de cuatro colores que se afina, sobre la palabra en minúsculas azules.
 diverplaza(k){
  const colores=[['#e8442e',10,100],['#f2b632',92,170],['#8cc63f',162,250],['#2457b8',242,330],['#f08a3c',322,372]]
  colores.forEach(([c,a,b],j)=>{
   const N=k.fino?9:4,e=[],i=[]
   for(let q=0;q<=N;q++){const t=a+(b-a)*q/N,g=.4-.2*q/N,f=t*PI/180;e.push([2+1.3*cos(f),2.75+1.3*sin(f)]);i.push([2.03+(1.3-g)*cos(f+.05),2.75+(1.3-g)*sin(f+.05)])}
   k.tinta(c,j);k.tira(e,i)
  })
  k.tinta('#2457b8');centrada(k,'diverplaza',2,.42,4,{g:.2,h:.17,X:.7,punto:true},{aire:.06})
  return [0,4,0,4.1]
 },
 // Dos renglones encajados que suben hacia la derecha; la última O va chica y alta, con su cola.
 nuestroBogota(k,oscuro=true){
  const rojo=oscuro?'#a3222c':'#c0503f',s={g:.25,h:.2,w:.86,o:.8},sube=oscuro?.13:0
  k.tinta(rojo);const a=traza(k,'NUEST',0,1.12,1,s,{aire:.05,sube}),b=a+.05
  traza(k,'R',b,1.28+b*sube,.84,s,{sube})
  k.arco(b+.93,2.0+(b+.93)*sube,.27,.27,.14,.14);k.pol([[b+1.0,1.76],[b+1.16,1.82],[b+1.0,1.5],[b+.9,1.52]].map(([x,y])=>[x,y+x*sube]))
  const c=traza(k,'BOGO',0,0,1.06,{...s,o:.78},{aire:.05,sube})
  traza(k,'T',c+.02,.01+c*sube,1.06,s,{sube});traza(k,'A',c+.76,.02+(c+.76)*sube,1.2,{...s,w:.98},{sube})
  k.tinta(oscuro?'#26262a':'#8f8d86');traza(k,'CENTRO COMERCIAL',.05,-.38,.24,{g:.2,h:.18},{aire:.3,sube})
  return [0,c+1.7,-.38,2.35+(c+1.5)*sube]
 },
 // C de tres hojas (verde, azul y coral) y el nombre; en la calle 151 va al lado y no encima.
 cedritos(k,aLado=false){
  const azul='#2d3fa3',coral='#e8586a',verde='#4fae5a',[cx,cy,r]=aLado?[.95,1.02,1.02]:[3.1,3.1,.95],x=aLado?2.25:0
  k.tinta(verde);k.arco(cx,cy-.06,r,r,r*.5,r*.5,150,315)
  k.tinta(azul,1);k.arco(cx+.07,cy+.03,r*.96,r*.94,r*.52,r*.52,100,312)
  k.tinta(coral,2);k.pol([[cx-.32*r,cy+.42*r],[cx-.02*r,cy+.95*r],[cx+.86*r,cy+.92*r],[cx+.42*r,cy+.4*r]]);k.pol([[cx-.52*r,cy-.02*r],[cx-.32*r,cy+.42*r],[cx+.42*r,cy+.4*r],[cx-.1*r,cy+.2*r]])
  k.tinta(azul);const w=traza(k,'Cedritos',x,.78,1.2,{g:.18,h:.16,X:.72,w:.98},{aire:.05})
  k.tinta(coral);const z=traza(k,'151',x+w+.1,.78,1.12,{g:.13,h:.12,w:.86},{aire:.09})
  k.tinta(verde);centrada(k,'Centro Comercial',x+(w+z)/2+.05,.05,(w+z)*.76,{g:.15,h:.14,X:.7},{aire:.07})
  return [0,x+w+z+.1,0,aLado?2.05:4.05]
 },
 tresElefantes(k){
  const rosa='#c65fc0',sombra='#8c3f8c',blanco='#f3e9ee',negro='#17120f'
  const elefante=(x,y,e,trompa)=>{
   k.en(x,y,e);k.tinta(rosa)
   // Lomo, grupa, patas en marcha, cabeza y trompa; medidas tomadas de la foto (alto al hombro = 1).
   k.abanico([.86,.72],[[.12,.62],[.2,.84],[.42,.98],[.86,1.01],[1.2,1],[1.45,.86],[1.5,.6],[1.22,.45],[.72,.4],[.3,.44]])
   k.pol([[.12,.66],[.52,.5],[.34,.02],[-.02,.02]]);k.pol([[.5,.5],[.86,.5],[.84,.02],[.56,.02]])
   k.pol([[1.02,.52],[1.46,.56],[1.62,.0],[1.3,.0]]);k.pol([[.96,.5],[1.24,.5],[1.2,.02],[.94,.02]])
   k.abanico([1.6,.86],[[1.24,1],[1.42,1.16],[1.62,1.17],[1.86,1.02],[2,.8],[1.98,.62],[1.72,.5],[1.42,.56],[1.26,.76]])
   k.pol([[.14,.74],[.2,.66],[.02,.4],[-.03,.42]])
   if(trompa){k.tira([[1.98,.72],[2.14,.56],[2.26,.6],[2.27,.94]],[[1.92,.56],[2.14,.42],[2.37,.52],[2.36,.97]])}
   else k.tira([[1.99,.76],[2.1,.55],[2.2,.38]],[[1.88,.56],[1.98,.42],[2.1,.3]])
   k.tinta(sombra,1);k.tira([[1.24,1],[1.3,.7],[1.5,.5]],[[1.28,1.01],[1.34,.72],[1.53,.52]]);k.disco(1.78,.9,.03)
   k.tinta(blanco,1);for(const [a,b] of [[0,.33],[.57,.83],[.96,1.2],[1.32,1.6]])k.bar(a,0,b,.055)
   k.tira([[1.86,.6],[2.02,.5],[2.2,.5]],[[1.86,.55],[2.02,.44],[2.2,.48]]);k.en(0,0)
  }
  elefante(0,1.35,.93);elefante(1.95,1.3,1.18);elefante(4.4,1.25,1.33,true)
  k.tinta(negro);centrada(k,'Los 3 Elefantes',3.7,.05,7.1,{g:.27,h:.19,X:.68,w:1.12,serif:true},{aire:.13})
  return [0,7.6,0,2.85]
 },
 olimpica(k){k.tinta('#f4f4f1');const w=traza(k,'OLIMPICA',0,0,1,{g:.24,h:.2,w:1.06},{aire:.08,sesgo:.24});return [0,w+.24,0,1]},
 super(k){k.tinta('#f4f4f1');const w=traza(k,'SUPER ALMACEN',0,0,1,{g:.22,h:.19},{aire:.09});return [0,w,0,1]},
 dollarcity(k){
  k.tinta('#f5c321');const w=traza(k,'Dollarcity',.25,.42,1.25,{g:.23,h:.19,X:.7,w:1},{aire:.045});return [0,w+.5,0,2]
 },
 bodytech(k,c='#f2f3f3'){
  k.tinta(c);k.pol([[.0,.15],[.16,.08],[.72,.62],[.66,.78]]);k.pol([[.34,.72],[.9,.86],[.95,.72],[.62,.5]]);k.tinta('#4d8fd0',1);k.disco(.6,1.0,.13);k.tinta(c)
  const w=traza(k,'BODYTECH',1.15,.14,.78,{g:.2,h:.18,w:1.18},{aire:.13});return [0,1.15+w,0,1.15]
 },
 cineColombia(k,c='#3a56b5'){
  k.tinta(c);k.arco(.62,.6,.62,.55,.24,.2,40,320);k.arco(1.45,.6,.62,.55,.24,.2,40,320);k.arco(1.03,.6,.38,.34,.14,.12,-60,60)
  const w=traza(k,'CINE COLOMBIA',2.4,.3,.6,{g:.13,h:.12,w:1.15},{aire:.16});return [0,2.4+w,0,1.2]
 },
 bbva(k){
  k.tinta('#5b7fb8');const s={g:.17,h:.15,w:1.02},a=traza(k,'BB',0,0,1,s,{aire:.14})
  k.pol([[a+.1,1],[a+.29,1],[a+.62,.02],[a+.46,.02]]);k.pol([[a+.46,.02],[a+.62,.02],[a+1.0,1.0],[a+.82,1]])
  k.pol([[a+.72,.24],[a+.9,.24],[a+1.28,1.28],[a+1.14,1.28]]);k.pol([[a+1.14,1.28],[a+1.28,1.28],[a+1.75,.26],[a+1.55,.26]])
  return [0,a+1.75,0,1.28]
 },
 // El tilde de la é y el fondo amarillo son parte de la marca; el fondo lo pone la fachada.
 exito(k){
  k.tinta('#16130f');const s={g:.21,h:.17,X:.72,w:1.02,punto:true},w=traza(k,'exito',0,0,1,s,{aire:.05});k.pol([[.28,.86],[.44,.86],[.62,1.06],[.42,1.06]]);return [0,w,0,1.06]
 }
}
export const nombres=Object.keys(logos)
// Piezas del logo ya escaladas: de 0 a `ancho` en x y desde 0 en y. Devuelve también su alto.
export function piezasLogo(nombre,ancho,n,...o){
 const k=lienzo(n);k.fino=n===2
 const [x0,x1,y0,y1]=logos[nombre](k,...o),e=ancho/(x1-x0)
 return {alto:(y1-y0)*e,piezas:k.piezas.map(p=>({...p,q:p.q.map(([x,y])=>[(x-x0)*e,(y-y0)*e])}))}
}
