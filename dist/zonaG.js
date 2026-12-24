// Zona G: casas inglesas con restaurantes, terrazas y materas (calles 69A y 70, carreras 5 y 6). Punto 57.
// Cada casa sale de su predio y de una ficha hecha mirando la calle: zonaGDatos.js. Los avisos, en zonaGAvisos.js;
// la gente de las terrazas, en zonaGGente.js. La huella de Catastro incluye la terraza cubierta: el cuerpo se
// retira `t` metros y la franja del frente queda abierta y caminable.
import {casasG,copasG,farolesG} from './zonaGDatos.js'
import {avisos} from './zonaGAvisos.js'
import {arbustoOnce} from './arborizacion.js'
const {hypot,min,max,floor,ceil,abs,round}=Math
const S='solid',CELDA='4_11',ANDEN=.31
const deId=new Map(casasG.flatMap(c=>[c.id,...c.junto??[]].map(id=>[id,c])))
export const sustituye=(id,sector)=>sector===CELDA&&deId.has(id)

// Marco de la casa: u crece hacia la derecha de quien la mira desde la calle, w sale hacia la calle y
// w=0 es la cara del cuerpo.
const haciaCalle={n:[0,-1],s:[0,1],e:[1,0],o:[-1,0]}
const marcos=new Map()
function marco(c,rings){
 const [X,Z]=haciaCalle[c.cara];let n=[X,Z],mayor=0
 for(const r of rings){
  let area=0;r.forEach(([x,z],i)=>{const [a,b]=r[(i+1)%r.length];area+=x*b-a*z})
  r.forEach(([x,z],i)=>{const [a,b]=r[(i+1)%r.length],l=hypot(a-x,b-z),s=area>0?1:-1,nx=s*(b-z)/l,nz=s*(x-a)/l;if(nx*X+nz*Z>.93&&l>mayor){mayor=l;n=[nx,nz]}})
 }
 const r=[n[1],-n[0]],pts=rings.flat(),us=pts.map(p=>p[0]*r[0]+p[1]*r[1]),ws=pts.map(p=>p[0]*n[0]+p[1]*n[1])
 const u0=min(...us),w1=max(...ws)-(c.t??0)
 return {o:[r[0]*u0+n[0]*w1,r[1]*u0+n[1]*w1],r,n,L:max(...us)-u0,D:w1-min(...ws)}
}
function preparar(predios){
 if(marcos.size)return
 const ring=new Map(predios.map(p=>[p[0],p[3]]))
 for(const c of casasG){const rings=[c.id,...c.junto??[]].map(id=>ring.get(id)).filter(Boolean);if(rings.length)marcos.set(c.id,marco(c,rings))}
}
const enPlanta=(F,u,w)=>[F.o[0]+F.r[0]*u+F.n[0]*w,F.o[1]+F.r[1]*u+F.n[1]*w]
const cuerpo=(c,F)=>[c.lat?.i??0,F.L-(c.lat?.d??0),-min(F.D,c.fondo??99)]
// Frentes con terraza: el principal y, en las esquinas, el del costado. Cada uno es [ficha, marco].
const vistas=new Map()
function terrazas(c){
 const F=marcos.get(c.id);if(!F||!c.terr)return []
 let v=vistas.get(c.id);if(v)return v
 const [a,e,w]=cuerpo(c,F),D=c.terr2;v=[[D?{...c,terr:{u:[a,e],...c.terr}}:c,F]]
 if(D){const s=D.lado==='i'?-1:1,n=[F.r[0]*s,F.r[1]*s];v.push([{...c,t:c.lat[D.lado],terr:D,mesero:0,vigila:0},{n,r:[n[1],-n[0]],o:s<0?enPlanta(F,a,w):enPlanta(F,e,c.t),L:c.t-w,D:0}])}
 vistas.set(c.id,v);return v
}
// Tramos del cerramiento de la terraza, sin la entrada.
function tramos(c,F){
 const T=c.terr;if(!T)return []
 const p=(T.puertas??[]).map(([u,w])=>[u-w/2,u+w/2]).sort((a,b)=>a[0]-b[0]),s=[];let a=T.u?.[0]??0;const fin=T.u?.[1]??F.L
 for(const [i,j] of p){if(i-a>.3)s.push([a,i]);a=j}
 if(fin-a>.3)s.push([a,fin]);return s
}
export function arboladoOnce(id,d){
 if(id!==CELDA)return
 preparar(d[1])
 for(const p of copasG)if(!d[3].some(q=>hypot(q[0]-p[0],q[1]-p[1])<3))d[3].push([...p])
 // Las vitrinas automáticas de estos predios quedaban pegadas a la casa. Aquí d[6] sigue en decímetros.
 if(d[6])d[6]=d[6].filter(([x,z])=>![...marcos.values()].some(F=>{const a=x/10-F.o[0],b=z/10-F.o[1],u=a*F.r[0]+b*F.r[1],w=a*F.n[0]+b*F.n[1];return u>-.6&&u<F.L+.6&&w>-F.D-.6&&w<5.4}))
}
export function huellasNacional(id){
 const c=deId.get(id),F=c&&marcos.get(c.id);if(!F)return
 if(id!==c.id)return []
 const [a,b,w]=cuerpo(c,F);return [[enPlanta(F,a,w),enPlanta(F,b,w),enPlanta(F,b,0),enPlanta(F,a,0)]]
}
export function murosInstitucionales(id,rect){
 if(id!==CELDA)return
 for(const [x,z] of farolesG)rect(x,z,.3,.3)
 for(const [c,F] of casasG.flatMap(terrazas)){
  const giro=Math.atan2(F.r[1],F.r[0]),pieza=(u,w,a,l)=>rect(...enPlanta(F,u,w),a,l,giro)
  for(const [a,b] of tramos(c,F))pieza((a+b)/2,c.t-.25,b-a,.5)
  for(const [u,w] of mesas(c,F))pieza(u,w,1.5,.8)
 }
}
// Mesas en fila, a 2,3 m, sin tapar las entradas.
export function mesas(c,F){
 const T=c.terr;if(!T||!F||T.mesas===0||(c.t??0)<2.6)return []
 const s=[],w=c.t*.45;for(let u=(T.u?.[0]??0)+1.3;u<(T.u?.[1]??F.L)-1.1;u+=2.3)if(!(T.puertas??[]).some(([p,l])=>abs(u-p)<l/2+.95))s.push([u,w])
 return s
}
// Recorrido del andén a cada puerta, para la prueba.
export function entradasG(){return casasG.flatMap(terrazas).flatMap(([c,F])=>(c.terr.puertas??[]).map(([u])=>[c.n,[enPlanta(F,u,c.t+.4),enPlanta(F,u,.45)]]))}
// Puestos de la gente, en metros del mundo: [casa, x, z, rumbo hacia donde mira, pose].
export function puestosG(){
 const s=[];let k=0
 for(const [c,F] of casasG.flatMap(terrazas)){
  const pon=(u,w,du,dw,pose)=>{const p=enPlanta(F,u,w);s.push([c.id,...p,Math.atan2(F.r[0]*du+F.n[0]*dw,F.r[1]*du+F.n[1]*dw),pose])}
  for(const [u,w] of mesas(c,F)){k++;if(k%3)pon(u-.72,w,1,0,'sentado');if(k%4!==1)pon(u+.72,w,-1,0,k%2?'charla':'sentado')}
  const p=c.terr?.puertas?.[0];if(p&&c.mesero)pon(p[0]+p[1]/2+.35,c.t*.3,0,1,'mesero')
  if(p&&c.vigila)pon(p[0]-p[1]/2-.1,c.t+.75,0,1,'guardia')
 }
 return s
}

// Vidrio con luz de noche: el sombreador decide por el rojo del vértice y la altura.
const aLineal=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4
function vidrio(y,prendido,k){
 for(let i=0;i<24;i++){const r=62+(k*7+i*3)%46,s=(81.3*aLineal(r/255)+floor(y/3.1)*.1134)%1;if(prendido?s>.41&&s<.63:s<.38)return r<<16|r+9<<8|r+12}
 return 0x4a5558
}
// Tintas claras de los avisos: encienden de noche. Las oscuras se quedan en pintura.
const LUZ=new Set(['#efece4','#cfd0cd','#f4f2ec','#e8e5dd','#efeee9','#d9d5cc'])
const urbanoTeja='#9d5a43'
function pintor(b,altura,c,F,n,Y=altura(...enPlanta(F,F.L/2,0))+ANDEN){
 const P=(u,y,w)=>{const [x,z]=enPlanta(F,u,w);return [x,Y+y,z]}
 // Cota absoluta: la cuadra suma el terreno a cada vértice al final.
 const cara=(m,p,col,hacia,uv)=>{
  const [A,B,C]=p,e=B.map((v,i)=>v-A[i]),f=C.map((v,i)=>v-A[i]),N=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]]
  if(N[0]**2+N[1]**2+N[2]**2<1e-12)return
  if(N[0]*hacia[0]+N[1]*hacia[1]+N[2]*hacia[2]<0){p=[...p].reverse();if(uv)uv=[...Array(p.length).keys()].reverse().flatMap(i=>[uv[2*i],uv[2*i+1]])}
  b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),col,uv)
 }
 const fuera=[F.n[0],0,F.n[1]],der=[F.r[0],0,F.r[1]],neg=v=>v.map(t=>-t),grano=m=>m==='ladrilloFoto'||m==='concretoFoto'||m==='pavers'
 // Paño vertical de frente, con el grano en metros.
 const frente=(m,col,u0,u1,y0,y1,w,atras)=>{if(u1-u0>.01&&y1-y0>.01)cara(m,[P(u0,y0,w),P(u1,y0,w),P(u1,y1,w),P(u0,y1,w)],col,atras?neg(fuera):fuera,grano(m)?[u0/3,y0/3,u1/3,y0/3,u1/3,y1/3,u0/3,y1/3]:undefined)}
 const costado=(m,col,u,s,y0,y1,w0,w1)=>{if(w1-w0>.01&&y1-y0>.01)cara(m,[P(u,y0,w0),P(u,y0,w1),P(u,y1,w1),P(u,y1,w0)],col,s>0?der:neg(der),grano(m)?[w0/3,y0/3,w1/3,y0/3,w1/3,y1/3,w0/3,y1/3]:undefined)}
 const tapa=(m,col,u0,u1,w0,w1,y,abajo)=>cara(m,[P(u0,y,w0),P(u1,y,w0),P(u1,y,w1),P(u0,y,w1)],col,[0,abajo?-1:1,0],grano(m)?[u0/3,w0/3,u1/3,w0/3,u1/3,w1/3,u0/3,w1/3]:undefined)
 // Caja sin la cara de atrás ni, salvo que se pida, la de abajo.
 const caja=(m,col,u0,u1,y0,y1,w0,w1,abajo)=>{frente(m,col,u0,u1,y0,y1,w1);costado(m,col,u0,-1,y0,y1,w0,w1);costado(m,col,u1,1,y0,y1,w0,w1);tapa(m,col,u0,u1,w0,w1,y1);if(abajo)tapa(m,col,u0,u1,w0,w1,y0,true)}
 const piso=(u,w)=>{const [x,z]=enPlanta(F,u,w);return altura(x,z)+ANDEN-Y}
 return {b,F,Y,P,cara,frente,costado,tapa,caja,piso,fuera,der,n}
}
// Mismo pintor y misma cota, de pie frente a un costado de la casa.
function deLado(k,altura,lado,c){
 const {F}=k,s=lado==='i'?-1:1,[a,e,w]=cuerpo(c,F)
 if(lado==='a')return pintor(k.b,altura,c,{o:enPlanta(F,e,w),r:F.r.map(v=>-v),n:F.n.map(v=>-v),L:e-a,D:-w},k.n,k.Y)
 const n=[F.r[0]*s,F.r[1]*s]
 return pintor(k.b,altura,c,{o:lado==='i'?enPlanta(F,a,w):enPlanta(F,e,0),r:[n[1],-n[0]],n,L:-w,D:e-a},k.n,k.Y)
}
// Faldón de teja: la hoja 9 del atlas urbano, una canal cada 19 cm.
const teja=(k,p,col,largo,a=0,e=0)=>{const t=round(largo/.193);k.cara('urbano',p,col,[0,1,0],p.length===4?[0,-9,t,-9,t*(1-e),-8.02,t*a,-8.02]:[0,-9,t,-9,t/2,-8.02])}
// Cubierta con la cumbrera a lo largo (u) o a lo hondo (w), de cuatro o de dos aguas.
function cubierta(k,u0,u1,w0,w1,y,h,eje,aguas,col,vuelo=.3){
 const {P}=k;u0-=vuelo;u1+=vuelo;w0-=vuelo;w1+=vuelo
 if(eje==='u'){
  const m=(w0+w1)/2,L=u1-u0,i=aguas===4?min((w1-w0)/2,L/2-.05):0,A=P(u0+i,y+h,m),B=P(u1-i,y+h,m)
  teja(k,[P(u0,y,w1),P(u1,y,w1),B,A],col,L,i/L,i/L);teja(k,[P(u1,y,w0),P(u0,y,w0),A,B],col,L,i/L,i/L)
  if(i){teja(k,[P(u1,y,w1),P(u1,y,w0),B],col,w1-w0);teja(k,[P(u0,y,w0),P(u0,y,w1),A],col,w1-w0)}
 }else{
  const m=(u0+u1)/2,L=w1-w0,i=aguas===4?min((u1-u0)/2,L/2-.05):0,A=P(m,y+h,w0+i),B=P(m,y+h,w1-i)
  teja(k,[P(u0,y,w0),P(u0,y,w1),B,A],col,L,i/L,i/L);teja(k,[P(u1,y,w1),P(u1,y,w0),A,B],col,L,i/L,i/L)
  if(i){teja(k,[P(u0,y,w1),P(u1,y,w1),B],col,u1-u0);teja(k,[P(u1,y,w0),P(u0,y,w0),A],col,u1-u0)}
 }
 if(k.n){ // Alero: canto y cielo raso.
  k.frente('solid','#3d3733',u0,u1,y-.14,y,w1);k.tapa('solid','#6b5b4e',u0,u1,w1-vuelo,w1,y-.14,true)
  k.costado('solid','#3d3733',u0,-1,y-.14,y,w0,w1);k.costado('solid','#3d3733',u1,1,y-.14,y,w0,w1)
 }
}
// Ventana de varias hojas: [centro, antepecho, ancho, alto, hojas, marco, dientes].
function ventana(k,[u,y,w,h,hojas=2,marco='#e6e1d5',dientes=0],W=0,i=0){
 const {n}=k,a=u-w/2,e=u+w/2,g=.1
 k.frente('glass',vidrio(k.Y+y+h/2,(round(u*3)+i)%3!==0,round(u*7)),a,e,y,y+h,W+.03)
 if(!n)return
 if(n<2)return k.frente('solid',marco,a-g,e+g,y-g,y+h+g,W+.012)
 k.caja('solid',marco,a-g,a,y,y+h,W,W+.1);k.caja('solid',marco,e,e+g,y,y+h,W,W+.1)
 k.caja('solid',marco,a-g,e+g,y+h,y+h+.14,W,W+.12,true);k.caja('solid',marco,a-g-.05,e+g+.05,y-.13,y,W,W+.17,true)
 for(let j=1;j<hojas;j++)k.frente('solid',marco,a+w*j/hojas-.045,a+w*j/hojas+.045,y,y+h,W+.07)
 if(dientes)for(const s of [a-g-.13,e+g])for(let j=0;j<3;j++)k.frente('solid',marco,s,s+.13,y+h*(j*.36+.04),y+h*(j*.36+.22),W+.05)
 if(dientes===2)for(let j=1;j<4;j++)k.frente('solid',marco,a,e,y+h*j/4-.018,y+h*j/4+.018,W+.06)
}
// Hastial: cuerpo adelantado p, con remate en punta y, si tiene, mirador de piedra.
function hastial(k,c,g,[mat,col]){
 const {P,n}=k,a=g.u-g.w/2,e=g.u+g.w/2,p=g.p??.35,y=g.alero,t=g.punta,fondo=g.fondo??3.6,m=g.mat??mat,q=g.col??col
 k.frente(m,q,a,e,g.pie??-.6,y,p);k.costado(m,q,a,-1,g.pie??-.6,y,0,p);k.costado(m,q,e,1,g.pie??-.6,y,0,p)
 k.cara(m,[P(a,y,p),P(e,y,p),P(g.u,t,p)],q,k.fuera,[a/3,y/3,e/3,y/3,g.u/3,t/3])
 const v=.22,d=(t-y)/(g.w/2)*v,teg=g.teja??c.techo.c??urbanoTeja,l=fondo+p+.15
 teja(k,[P(a-v,y-d,-fondo),P(a-v,y-d,p+.15),P(g.u,t+.05,p+.15),P(g.u,t+.05,-fondo)],teg,l);teja(k,[P(e+v,y-d,p+.15),P(e+v,y-d,-fondo),P(g.u,t+.05,-fondo),P(g.u,t+.05,p+.15)],teg,l)
 if(!n)return
 const r=g.remate??'#d8cfbd';for(const s of [a-v,e+v])k.cara('solid',[P(s,y-d,p+.16),P(s,y-d-.2,p+.16),P(g.u,t-.15,p+.16),P(g.u,t+.05,p+.16)],r,k.fuera)
 for(const x of g.vanos??[])ventana(k,x,p)
 const M=g.mirador;if(!M)return
 const s=.55,x0=M.u-M.w/2,x1=M.u+M.w/2
 k.caja('concretoFoto',M.col,x0,x1,M.y-.75,M.y,p,p+s,true);k.caja('concretoFoto',M.col,x0,x1,M.y+M.h,M.y+M.h+.55,p,p+s,true)
 k.frente('glass',vidrio(k.Y+M.y+M.h/2,true,M.u*9|0),x0+.1,x1-.1,M.y,M.y+M.h,p+s-.06)
 for(const [u,z] of [[x0,-1],[x1,1]])k.costado('glass',vidrio(k.Y+M.y+M.h/2,true,3),u-z*.07,z,M.y,M.y+M.h,p,p+s-.06)
 for(let j=0;j<=M.hojas;j++){const u=x0+.07+(M.w-.14)*j/M.hojas;k.caja('concretoFoto',M.col,u-.08,u+.08,M.y,M.y+M.h,p+s-.16,p+s)}
}
function buhardilla(k,c,[u,w,y,a=1.2]){
 k.caja('solid','#cfc6b6',u-a/2,u+a/2,y,y+.95,w-1.5,w)
 ventana(k,[u,y+.2,a-.35,.62,2,'#8d7a68'],w)
 cubierta(k,u-a/2,u+a/2,w-1.7,w,y+.95,.42,'w',4,c.techo.c??urbanoTeja,.14)
}
function chimenea(k,[u,w,y0,y1,a=1,d=.8],[m,col]){
 k.caja(m,col,u-a/2,u+a/2,y0,y1,w-d/2,w+d/2);k.costado(m,col,u-a/2,-1,y0,y1,w-d/2,w+d/2)
 k.frente(m,col,u-a/2,u+a/2,y0,y1,w-d/2,true)
 if(k.n)k.caja(m,col,u-a/2-.12,u+a/2+.12,y1-.35,y1-.12,w-d/2-.12,w+d/2+.12,true)
}
// Matera con mata: seto recortado, espadas, palma, flores o gramas. El núcleo tapa los claros del follaje.
const verdes={seto:'#4c6234',espada:'#6c7f45',palma:'#55713a',flor:'#66793b',grama:'#9a9463',monstera:'#3f5c35'}
function matera(k,tipo,u0,u1,w,caja,alto=.45){
 const {n,b,F}=k,y=k.piso((u0+u1)/2,w),h=tipo==='seto'?.62:tipo==='palma'?.5:.4
 if(caja)k.caja('solid',caja,u0,u1,y-.2,y+alto,w-.24,w+.24)
 if(n<2)return k.caja('solid',verdes[tipo]??verdes.seto,u0+.05,u1-.05,y+alto-.02,y+alto+h,w-.2,w+.2)
 if(tipo==='seto'){ // Follaje de la ciudad, tupido; el núcleo oscuro sólo tapa los claros.
  k.caja('solid','#26331b',u0+.14,u1-.14,y+alto-.02,y+alto+h*.66,w-.09,w+.09)
  const m=max(2,round((u1-u0)/.62));for(let i=0;i<m;i++){const [x,z]=enPlanta(F,u0+.22+(u1-u0-.44)*i/(m-1),w+(i%2?.05:-.05));arbustoOnce(b,x,z,.86+.09*((i*5)%3),ANDEN+alto-.16)}
  return
 }
 if(tipo==='espada'||tipo==='grama'){
  const m=ceil((u1-u0)*(tipo==='espada'?7:9))
  for(let i=0;i<m;i++){
   const u=u0+(u1-u0)*(i+.5)/m,q=((i*37)%11)/11,H=(tipo==='espada'?.5:.42)+q*.3,s=(q-.5)*.26,W=w+(((i*23)%7)/7-.5)*.3
   k.cara('solid',[k.P(u-.045,y+alto-.03,W),k.P(u+.045,y+alto-.03,W),k.P(u+s,y+alto+H,W+s*.4)],i%3?verdes[tipo]:tipo==='grama'?'#b7ab7c':'#a3a765',k.fuera)
  }
  return
 }
 // Matas de verdad, una cada 1,5 m, sobre la matera.
 const m=max(1,round((u1-u0)/1.5));for(let i=0;i<m;i++){const [x,z]=enPlanta(F,u0+(u1-u0)*(i+.5)/m,w);arbustoOnce(b,x,z,tipo==='palma'?1.35:.95,ANDEN+alto-.1)}
}
function mesa(k,u,w,madera){
 const y=k.piso(u,w)+.02,{caja}=k
 caja('solid',madera,u-.42,u+.42,y+.7,y+.75,w-.42,w+.42);caja('solid','#2b2a29',u-.05,u+.05,y,y+.7,w-.05,w+.05)
 for(const s of [-1,1]){
  const c=u+s*.72;caja('solid','#4a3a2f',c-.2,c+.2,y+.4,y+.46,w-.2,w+.2);k.costado('solid','#4a3a2f',c+s*.2,-s,y+.46,y+.88,w-.2,w+.2);k.costado('solid','#4a3a2f',c+s*.22,s,y+.46,y+.88,w-.2,w+.2)
  for(const z of [-.18,.18])k.frente('solid','#2b2a29',c-.19,c-.15,y,y+.4,w+z),k.frente('solid','#2b2a29',c+.15,c+.19,y,y+.4,w+z)
 }
}
function sombrilla(k,u,w,col){
 const {P}=k,y=k.piso(u,w),r=1.25
 k.caja('solid','#5c4632',u-.03,u+.03,y,y+2.5,w-.03,w+.03)
 for(let i=0;i<8;i++){const a=i*Math.PI/4,e=a+Math.PI/4,q=t=>P(u+r*Math.cos(t),y+2.12,w+r*Math.sin(t));k.cara('solid',[q(a),q(e),P(u,y+2.62,w)],col,[0,1,0])}
}
// Bombillos en catenaria bajo la cubierta o de poste a poste.
function guirnalda(k,A,B){
 const m=max(4,round(hypot(A[0]-B[0],A[2]-B[2])/.9)),p=t=>k.P(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t-.32*Math.sin(Math.PI*t),A[2]+(B[2]-A[2])*t)
 for(let i=0;i<m;i++){
  const a=p(i/m),e=p((i+1)/m);k.cara('hilo',[a,e,[e[0],e[1]-.02,e[2]],[a[0],a[1]-.02,a[2]]],'#2c2a28',k.fuera)
  if(!i)continue
  const u=A[0]+(B[0]-A[0])*i/m,y=A[1]+(B[1]-A[1])*i/m-.32*Math.sin(Math.PI*i/m),w=A[2]+(B[2]-A[2])*i/m
  k.caja('difusorVirrey','#ffe9bd',u-.045,u+.045,y-.13,y-.02,w-.045,w+.045)
 }
}
function terraza(k,c){
 const T=c.terr,{F,n}=k,t=c.t,a=T.u?.[0]??0,e=T.u?.[1]??F.L,q=T.cub,P=k.P
 if(q){ // Lona o lámina en faldón, con cenefa.
  const y0=q.y0??2.75,y1=q.y1??3.35,s=.25,[a,e]=q.u??[T.u?.[0]??0,T.u?.[1]??F.L]
  k.cara('solid',[P(a,y0,t+s),P(e,y0,t+s),P(e,y1,0),P(a,y1,0)],q.c,[0,1,0])
  k.frente('solid',q.cenefa??q.c,a,e,y0-.24,y0,t+s)
  if(n)for(const [u,z] of [[a,-1],[e,1]])k.cara('solid',[P(u,y0-.24,t+s),P(u,y0,t+s),P(u,y1,0)],q.c,[F.r[0]*z,0,F.r[1]*z])
  if(n>1){const m=max(1,round((e-a)/3));for(let i=0;i<=m;i++){const u=min(e-.06,max(a+.06,a+(e-a)*i/m));if((T.puertas??[]).some(([p,l])=>abs(u-p)<l/2-.15))continue;k.caja('solid',T.poste??'#2b2a2b',u-.05,u+.05,min(0,k.piso(u,t)),y0-.1,t-.1,t)}}
  // Lámparas empotradas: el material prende solo al anochecer.
  if(n)for(let u=a+1.2;u<e-.5;u+=2.3){const w=t*.45,y=y1+(y0-y1)*w/(t+s)-.05;if(n<2)k.frente('difusorVirrey','#fff0cf',u-.16,u+.16,y-.16,y,w);else k.caja('difusorVirrey','#fff0cf',u-.16,u+.16,y-.06,y,w-.16,w+.16,true)}
 }
 if(!n)return
 const m=T.zoc
 for(const [i,j] of tramos(c,F)){
  const y=k.piso((i+j)/2,t),baja=min(k.piso(i,t),k.piso(j,t))
  if(m)k.caja(m.mat??'solid',m.c,i,j,baja-.15,y+m.h,t-.32,t-.06)
  if(m?.liston&&n>1)for(let h=.12;h<m.h;h+=.12)k.frente('solid','#6d452c',i,j,y+h,y+h+.012,t-.055)
  if(T.reja&&n>1){const y1=y+(m?.h??0)+T.reja,r='#262628';k.caja('solid',r,i,j,y1-.05,y1,t-.22,t-.17,true);for(let u=i;u<=j;u+=max(.6,(j-i)/ceil((j-i)/1.1)))k.caja('solid',r,u-.02,u+.02,y,y1,t-.22,t-.17)}
 }
 if(n<2)return void (T.matas??[]).forEach(([tipo,i,j,cj,w=t+.02,al])=>matera(k,tipo,i,j,w-.25,cj,al))
 k.cara('pavers',[P(a,k.piso(a,t)+.012,t),P(e,k.piso(e,t)+.012,t),P(e,k.piso(e,0)+.012,0),P(a,k.piso(a,0)+.012,0)],T.piso??'#a98672',[0,1,0],[a/2,t/2,e/2,t/2,e/2,0,a/2,0])
 for(const [tipo,i,j,cj,w=t+.02,al] of T.matas??[])matera(k,tipo,i,j,w-.25,cj,al)
 for(const [u,w] of mesas(c,F))mesa(k,u,w,T.madera??'#8a6242')
 for(const [u,w,col] of T.sombrillas??[])sombrilla(k,u,w,col)
 if(T.luces)guirnalda(k,[(q?.u?.[0]??a)+.2,2.62,t*.75],[e-.2,2.62,t*.75])
}
// Planta baja al fondo de la terraza: puertas y ventanales cálidos entre pilares del muro.
function bajos(k,c){
 const B=c.bajos;if(!B)return
 const [a,e]=cuerpo(c,k.F),x0=B.u?.[0]??a,x1=B.u?.[1]??e,m=max(1,round((x1-x0)/2.5)),l=(x1-x0)/m
 for(let i=0;i<m;i++){
  const u=x0+l*(i+.5),puerta=(c.terr?.puertas??B.puertas??[]).some(([p])=>abs(p-u)<l/2)
  if(puerta){k.caja('solid',B.puerta??'#4b3425',u-.75,u+.75,0,2.45,0,.1);k.frente('glass',vidrio(k.Y+1.6,true,i+2),u-.58,u-.05,.75,2.2,.12);k.frente('glass',vidrio(k.Y+1.6,true,i+3),u+.05,u+.58,.75,2.2,.12)}
  else ventana(k,[u,B.y??.55,l-.75,B.h??1.9,3,B.marco??'#4b3a30'],0,1)
 }
}
function* casa(b,altura,T,c,n){
 const F=marcos.get(c.id);if(!F)return
 const k=pintor(b,altura,c,F,n),[a,e,w0]=cuerpo(c,F),[m,col]=c.muro,H=c.alto,R=c.techo,P=k.P,pie=min(...[[a,0],[e,0],[a,w0],[e,w0]].map(p=>k.piso(...p)))-.4
 k.frente(m,col,a,e,pie,H,0);k.costado(m,col,a,-1,pie,H,w0,0);k.costado(m,col,e,1,pie,H,w0,0);k.frente(m,c.atras??col,a,e,pie,H,w0,true)
 if(R.tipo==='plana'){
  k.tapa('cement',R.c??'#8f8b84',a,e,w0,0,H-.25)
  if(n){k.caja('solid',R.borde??col,a-.04,e+.04,H-.05,H+.06,-.2,.08,true)
   // Corona de concreto por los otros tres lados en los edificios altos.
   if(H>12)for(const l of ['i','d','a']){const q=deLado(k,altura,l,c);q.caja('concretoFoto','#c9c0b2',-.1,q.F.L+.1,H-.55,H+.12,-.2,.12,true);q.frente('concretoFoto','#c9c0b2',-.1,q.F.L+.1,H-.25,H+.12,-.2,true)}}
  if(n)for(const [u,w] of R.cajas??[]){k.caja('cement','#9b978f',u-1.6,u+1.6,H-.25,H+2,w-1.3,w+1.3);k.frente('cement','#9b978f',u-1.6,u+1.6,H-.25,H+2,w-1.3,true)}
 }else{
  cubierta(k,a,e,w0,0,H,R.sube,R.eje??'u',R.aguas??4,R.c??urbanoTeja)
  if((R.aguas??4)===2){ // Triángulos de muro bajo los dos faldones.
   if((R.eje??'u')==='u')for(const [u,s] of [[a,-1],[e,1]])k.cara(m,[P(u,H,w0),P(u,H,0),P(u,H+R.sube*.96,w0/2)],col,[F.r[0]*s,0,F.r[1]*s],[w0/3,H/3,0,H/3,w0/6,(H+R.sube)/3])
   else for(const [w,s] of [[0,1],[w0,-1]])k.cara(m,[P(a,H,w),P(e,H,w),P((a+e)/2,H+R.sube*.96,w)],col,[F.n[0]*s,0,F.n[1]*s],[a/3,H/3,e/3,H/3,(a+e)/6,(H+R.sube)/3])
  }
 }
 for(const g of c.hast??[])hastial(k,c,g,c.muro)
 for(const x of c.chim??[])chimenea(k,x,c.muroChim??c.muro)
 yield
 if(n){
  for(const x of c.vanos??[])ventana(k,x)
  for(const x of c.buh??[])buhardilla(k,c,x)
  bajos(k,c)
  for(const [lado,vanos] of Object.entries(c.lados??{})){const q=deLado(k,altura,lado,c);for(const x of vanos)ventana(q,x);yield}
  for(const [mat,color,...z] of c.piezas??[])k.caja(mat,color,...z,true)
  for(const [mat,color,...z] of c.panos??[])k.frente(mat,color,...z)
  yield
 }
 for(const [v,G] of terrazas(c)){
  const q=G===F?k:pintor(b,altura,v,G,n,k.Y)
  terraza(q,v);yield
 }
 // Hiedra, listones y materas sueltas.
 if(n&&c.hiedra){const [u0,u1,h]=c.hiedra;k.caja(S,'#46602f',u0,u1,0,h,0,.12);if(n===2)for(let y=.6;y<h;y+=1.3)for(let u=u0+.6;u<u1;u+=1.3){const [x,z]=enPlanta(F,u,.2);arbustoOnce(b,x,z,1.3,k.Y+y-altura(x,z)-.5)}}
 if(n===2&&c.listones){const [u0,u1,y0,y1]=c.listones;for(let u=u0,i=0;u<u1;u+=.32,i++)k.frente(S,i%3?'#b48e60':'#9a7448',u,u+.16,y0+(i*7%5)*.03,y1-(i*3%5)*.04,.05)}
 if(n===2)for(const [u,w] of c.macetas??[])matera(k,'flor',u-.25,u+.25,w+.0,'#d9d6ce')
 if(n===2)for(const [nombre,u,y,w=0,lado,placa] of c.avisos??[]){
  const q=lado?deLado(k,altura,lado,c):k,dib=(p,x)=>q.cara(LUZ.has(x)?'difusorVirrey':S,p,x,q.fuera)
  if(placa){const [x0,x1,y0,y1,x]=placa;q.caja('solid',x,u+x0,u+x1,y+y0,y+y1,w-.1,w,true)}
  avisos[nombre](dib,capa=>(x,z)=>q.P(u+x,y+z,w+.01*capa+.01));yield
 }
}
// Andén de ladrillo desde la terraza hasta el sardinel, con los tramos que caben fuera de la calzada.
const aVia=(vias,x,z)=>{let d=99;for(const v of vias)for(let i=1;i<v[3].length;i++){const [a,b]=v[3][i-1],u=v[3][i][0]-a,w=v[3][i][1]-b,t=max(0,min(1,((x-a)*u+(z-b)*w)/(u*u+w*w||1)));d=min(d,hypot(x-a-u*t,z-b-w*t)-v[0]*.01)}return d}
function anden(k,c,F,vias){
 const t=c.t??0,m=ceil(F.L/2.6),l=F.L/m,borde=u=>{let w=t;while(w<t+4.2&&aVia(vias,...enPlanta(F,u,w+.2))>.5)w+=.2;return w}
 const B=Array.from({length:m+1},(_,i)=>borde(l*i)),q=(u,w)=>k.P(u,k.piso(u,w)+.018,w)
 for(let i=0;i<m;i++){const u=l*i,e=u+l,w=min(B[i],B[i+1]);if(w-t>.4)k.cara('pavers',[q(u,t),q(e,t),q(e,w),q(u,w)],'#b98a76',[0,1,0],[u/2,t/2,e/2,t/2,e/2,w/2,u/2,w/2])}
}
// Farol negro de dos globos, como los del hotel de la 69A.
function farol(b,x,z,n){
 b.box('solid','#1f2021',x,ANDEN+.15,z,.3,.3,.3);b.rod('solid','#1f2021',[x,ANDEN,z],[x,3.7,z],.055,.04,n>1?6:4)
 for(const s of [-1,1]){const X=x+s*.52;b.rod('solid','#1f2021',[x,3.35,z],[X,3.75,z],.025,.025,4);b.rod('difusorVirrey','#f6efdc',[X,3.3,z],[X,3.48,z],.1,.19,n>1?8:5);b.rod('difusorVirrey','#f6efdc',[X,3.48,z],[X,3.68,z],.19,.08,n>1?8:5)}
}
export function* dibujar(b,t,n,d,altura,T){
 if(t.id!==CELDA)return
 preparar(d[1])
 for(const c of casasG){yield* casa(b,altura,T,c,n);yield}
 if(n)for(const [x,z] of farolesG)farol(b,x,z,n)
 if(n===2)for(const c of casasG){const F=marcos.get(c.id);if(!F)continue;for(const [v,G] of c.terr?terrazas(c):[[c,F]])anden(pintor(b,altura,v,G,n),v,G,d[0]);yield}
 if(n===2&&typeof document!=='undefined'&&globalThis.window)import('./zonaGGente.js').then(m=>m.iniciar(puestosG)).catch(e=>console.warn('Gente de la Zona G',e))
}
