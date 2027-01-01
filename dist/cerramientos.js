// Cerramientos por datos: rejas, mallas, muros y vallas de obra de cualquier predio, con sus
// porterías. Los tramos salen de source/predios/cerramientos/*.json y los junta por celda
// source/predios/cerramientos.mjs; aquí sólo se dibujan y se vuelven colisión.
//
// Convención: un tramo avanza por u=(ux,uz) y el interior del predio queda hacia N=(-uz,ux).
// Las alturas son locales: ciudad.js suma el relieve a cada vértice (asentarSector), así que
// partir el tramo en paños cortos basta para seguir la ladera sin escalones.
//
// Barrotes, malla, alambre, concertina y lona usan un solo material propio ('cerca'): el dibujo
// se calcula en el fragmento, integrado sobre la huella del píxel. De cerca es nítido y de lejos
// converge a un velo parejo, que no titila como lo harían barrotes de menos de un píxel.
import {estilos,celdas,porterias} from './cerramientosDatos.js'
import {metroActivo} from './metro.js'
import {pieles} from './casasPieles.js'
const {hypot,min,max,round,ceil,floor,atan2,abs,cos,sin,PI}=Math

// ---------------------------------------------------------------------------
// Material. Cada cara dice su dibujo en la V de la textura: 16 m por dibujo.
const BARROTES=0,MALLA=1,LINEA=2,PUAS=3,ACANALADO=4,LONA=5,CONCERTINA=6,GRAFITI=7,PARAL=8
const dibujoGLSL=`{
 float tipoC=floor(vUv.y/16.+.0001);
 vec2 q=vec2(vUv.x,vUv.y-tipoC*16.);
 vec3 rayoC=vW-cameraPosition;
 // Un barrote redondo tapa lo mismo de frente que de lado: visto de sesgo ocupa más paño.
 float sesgo=max(.16,abs(dot(normalize(inverseTransformDirection(normal,viewMatrix).xz+vec2(1.e-5)),normalize(rayoC.xz+vec2(1.e-5)))));
 vec2 paso=vec2(16.),w=vec2(0.),crudo=fwidth(q),dxP=dFdx(vUv),dyP=dFdy(vUv);
 float velo=1.;
 if(tipoC<.5){paso.x=.125;w.x=min(.1,.024/sesgo);q.x+=.5*w.x;}
 else if(tipoC<1.5){q=vec2(q.x+q.y,q.x-q.y)*.70711+64.;paso=vec2(.055);w=vec2(.0036/max(.35,sesgo));outgoingLight*=.72;}
 else if(tipoC<2.5){w.y=.05;q.y-=.1;}
 else if(tipoC<3.5){paso=vec2(.14,.28);w=vec2(.014,.009);q.y-=.1;}
 else if(tipoC<4.5){paso.x=.21;w.x=.055;velo=.34;}
 // Paral suelto: la parte entera de U es su ancho en pasos de 1,5 cm.
 else if(tipoC>7.5){w.x=min(.42,floor(q.x)*.015/sesgo);q.x=fract(q.x)-.5+.5*w.x;}
 vec2 f=max(fwidth(q),vec2(1.e-5));
 // Integral exacta de la franja periódica sobre el ancho del píxel.
 vec4 e=vec4(q-.5*f,q+.5*f);
 vec4 s=floor(e/paso.xyxy)*w.xyxy+min(mod(e,paso.xyxy),w.xyxy);
 vec2 cubre=clamp((s.zw-s.xy)/f,0.,1.);
 cubre=mix(cubre,w/paso,smoothstep(vec2(.7),vec2(1.8),f/paso));
 float a=1.;
 if(tipoC<2.5||tipoC>3.5&&tipoC<4.5||tipoC>7.5)a=velo*(1.-(1.-cubre.x)*(1.-cubre.y));
 else if(tipoC<3.5){
  float hilo=mod(q.y+.022,paso.y);
  a=max(cubre.y,cubre.x*step(hilo,.053)*clamp(1.5-f.y/.03,0.,1.));
 }else if(tipoC<5.5)a=.9;
 else if(tipoC<6.5){
  // Rollo de concertina: espiras de 24 cm de radio cada 15 cm, vistas de costado.
  float ff=max(length(crudo)*.75,1.e-5),hueco=1.;
  for(int k=-2;k<=2;k++){
   float n=floor(q.x/.15)+float(k),azar=fract(sin(n*12.9898)*43758.5453);
   vec2 d=q-vec2((n+.5)*.15+.05*(azar-.5),.27+.03*(azar-.5));
   d.x*=1.12+.3*azar;
   float g=.0075+.006*step(.72,fract(atan(d.y,d.x)*3.82+azar));
   hueco*=1.-clamp((.5*(g+ff)-abs(length(d)-.235))/min(g,ff),0.,1.)*min(1.,g/ff);
  }
  float borde=1.-smoothstep(.2,.27,abs(q.y-.27));
  a=mix(1.-hueco,.2*borde,smoothstep(.03,.09,ff));
 }else{
  // Piezas 0 a 3, grandes, en la mitad de abajo del lienzo; de la 4 en adelante, pequeñas.
  float pieza=floor(q.x),chica=step(3.5,pieza),k=pieza-4.*chica,columnas=2.+2.*chica;
  vec2 escala=vec2(.5,.25)*(1.-.5*chica);
  vec2 lugar=vec2(mod(k,columnas)+q.x-pieza,floor(k/columnas)+q.y)*escala+vec2(0.,.5*chica);
  vec4 t=textureGrad(pinturaU,lugar,dxP*escala,dyP*escala);
  a=t.a;outgoingLight*=t.rgb;
 }
 if(tipoC<.5||tipoC>7.5){
  float lado=mod(q.x,paso.x)/w.x*2.-1.;
  outgoingLight*=mix(.62+.62*sqrt(max(0.,1.-lado*lado)),1.,smoothstep(.12,.6,f.x/w.x));
 }
 if(a<.004)discard;
 diffuseColor.a=a;
}`
// Lienzo de aerosol en grises: el color lo pone cada pieza al usarla. Cuatro piezas grandes de letras
// enredadas que no dicen nada, diez firmas, tres letras gordas, un parche de pintura y dos manchas.
const PARCHE=17,MANCHA=18
function lienzoGrafiti(T){
 const c=document.createElement('canvas');c.width=c.height=1024
 const x=c.getContext('2d')
 let estado=9157
 const r=(a=1,b=0)=>b+(a-b)*(((estado=Math.imul(estado,1664525)+1013904223)>>>0)/4294967296)
 const celda=(k,fn)=>{
  const g=k<4,w=g?512:256,h=g?256:128,j=g?k:k-4,n=g?2:4
  x.save();x.translate((j%n)*w,1024-(g?0:512)-(floor(j/n)+1)*h)
  x.beginPath();x.rect(3,3,w-6,h-6);x.clip();x.lineJoin=x.lineCap='round';fn(w,h);x.restore()
 }
 const trazo=(p,ancho,color)=>{x.strokeStyle=color;x.lineWidth=ancho;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()}
 // Cada letra es un garabato de tres a cinco codos gruesos, inclinado y montado sobre la vecina.
 const letras=(w,h,n,g,curvo)=>{
  const l=[]
  for(let i=0;i<n;i++){
   const X=w*(.13+.74*i/(n-1)),p=[],m=3+floor(r(3)),s=r(.35,-.35)
   for(let j=0;j<m;j++){const v=.2+.6*j/(m-1);p.push([X+(j%2?1:-1)*r(w*.42/n,w*.12/n)*(i%2?1:-1)-s*(v-.5)*h*.5,h*(1-v)+r(9,-9)])}
   if(curvo)p.push([p[0][0]+r(8,-8),p[0][1]-r(h*.25)])
   l.push(p)
  }
  for(const p of l)trazo(p,g*1.62,'#101012')
  for(const [i,p] of l.entries()){
   trazo(p,g*1.3,'#17171a')
   const t=x.createLinearGradient(0,h*.15,0,h*.88);t.addColorStop(0,'#ffffff');t.addColorStop(1,['#b9b9b9','#8c8c8c','#dcdcdc'][i%3])
   trazo(p,g,t)
   trazo(p.map(([a,b])=>[a-g*.22,b-g*.2]),g*.09,'rgba(255,255,255,.9)')
  }
  // Flechas, chorreados y salpicaduras.
  for(let i=0;i<n;i++){const X=r(w*.92,w*.08),Y=h*r(.9,.74);trazo([[X,Y],[X+r(3,-3),Y+r(h*.18)]],r(4,1.5),'#17171a')}
  for(let i=0;i<26;i++){x.fillStyle=i%2?'#17171a':'#e8e8e8';x.beginPath();x.arc(r(w),r(h*.95,h*.05),r(2.6,.6),0,2*PI);x.fill()}
 }
 for(let k=0;k<4;k++)celda(k,(w,h)=>letras(w,h,[5,4,6,5][k],[34,46,26,38][k],k%2))
 for(let k=4;k<14;k++)celda(k,(w,h)=>{
  // Firma de un solo gesto, con picos de letra y un remate largo.
  const n=6+floor(r(6)),g=r(8,3.5);let X=w*.12,Y=h*.55
  x.strokeStyle='#f4f4f4';x.lineWidth=g;x.beginPath();x.moveTo(X,Y)
  for(let i=0;i<n;i++){
   const u=w*(.12+.74*(i+1)/n),v=h*(i%2?r(.8,.55):r(.42,.14))
   x.bezierCurveTo(X+r(26,-14),Y+r(24,-24),u+r(16,-26),v+r(20,-20),u,v);X=u;Y=v
  }
  if(k%3)x.quadraticCurveTo(w*.5,h*r(1,.84),w*r(.3,.1),h*.86)
  x.stroke();x.globalAlpha=.16;x.lineWidth=g*3;x.stroke();x.globalAlpha=1
 })
 for(let k=14;k<17;k++)celda(k,(w,h)=>letras(w,h,3+k%2,k===15?20:27,k===16))
 // Brochazo de rodillo con que tapan lo pintado, de bordes disparejos.
 celda(PARCHE,(w,h)=>{x.fillStyle='rgba(236,236,236,.93)';for(let i=0;i<9;i++)x.fillRect(r(16,5),6+i*(h-12)/9,w-r(38,14),(h-12)/9+1)
  x.fillStyle='rgba(120,120,120,.10)';for(let i=0;i<14;i++)x.fillRect(r(w*.8),r(h),r(90,20),r(7,2))})
 // Humedad que sube del piso y lavado que escurre del alero.
 for(const [k,arriba] of [[MANCHA,false],[MANCHA+1,true]])celda(k,(w,h)=>{
  for(let i=0;i<60;i++){
   const X=r(w*.9,w*.1),R=r(26,8),Y=arriba?h*r(.6)**2*2.4:h*(1-r(.6)**2*2.2),t=x.createRadialGradient(X,Y,0,X,Y,R)
   t.addColorStop(0,'rgba(255,255,255,.13)');t.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=t;x.fillRect(X-R,Y-R*(arriba?2:1),2*R,2*R*(arriba?2:1))
  }
 })
 const t=new T.CanvasTexture(c)
 t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 return t
}
// Zócalo de piedra: la sillería de las casas por barrio, que sólo se carga donde hace falta. Sin ella, color liso.
const SILLAR='pielPopular-media',[CAPA,LADO]=pieles.me_piedra
let casas,sillar=false
export async function prepararCelda(id){
 if(celdas[id]?.some(([k])=>estilos[k].piedra))await import('./casasPopulares.js').then(m=>m.cargarPiel('-media').then(()=>{casas=m})).catch(e=>console.warn(e))
 return prepararCerca()
}
let creando
function prepararCerca(){
 if(typeof document==='undefined')return
 return creando??=import('./render.js').then(r=>{
  if(r.mats.cerca||!r.addMat)return
  const pintura=lienzoGrafiti(r.T)
  const m=r.addMat('cerca',null,{side:r.T.DoubleSide,transparent:true,depthWrite:false,specular:0},dibujoGLSL,{pinturaU:pintura})
  if(!m)return // prueba sin materiales
  m.defines={USE_UV:1}
  // Su sombra sería la del paño lleno. La proyectan zócalo, seto, muros y columnas.
  m.userData.sinSombra=true
  r.renderer?.initTexture?.(pintura)
  // En celular, enlazar ya sus dos programas: la primera reja puede tardar varias cuadras en aparecer.
  r.scene?.userData.anticiparPrograma?.(new r.T.Mesh(new r.T.BufferGeometry(),m))
 })
}

// ---------------------------------------------------------------------------
// Trazado de una corrida: vértices con su bisectriz, para que los gruesos cierren la esquina.
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
export function trazar(pts){
 const n=pts.length,cierra=n>3&&hypot(pts[0][0]-pts[n-1][0],pts[0][1]-pts[n-1][1])<.02
 const lados=[]
 for(let i=1;i<n;i++){
  const dx=pts[i][0]-pts[i-1][0],dz=pts[i][1]-pts[i-1][1],L=hypot(dx,dz)||1e-6
  lados.push({L,ux:dx/L,uz:dz/L})
 }
 const mitra=pts.map((_,i)=>{
  const a=lados[i-1]??(cierra?lados[n-2]:lados[0]),b=lados[i]??(cierra?lados[0]:lados[n-2])
  const nx=-(a.uz+b.uz),nz=a.ux+b.ux,l2=nx*nx+nz*nz
  // 2/|n|² lleva la bisectriz a la esquina exacta. En puntas agudas se limita.
  const k=l2<.35?2.4/Math.sqrt(l2||1):2/l2
  return l2<1e-4?[-b.uz,b.ux]:[nx*k,nz*k]
 })
 return {pts,lados,mitra,cierra,
  // Punto a la fracción t del lado i, corrido d hacia el interior.
  P(i,t,d,y){
   const a=pts[i],b=pts[i+1],m=mitra[i],q=mitra[i+1]
   return [(a[0]+m[0]*d)*(1-t)+(b[0]+q[0]*d)*t,y,(a[1]+m[1]*d)*(1-t)+(b[1]+q[1]*d)*t]
  }}
}
function herramientas(b,c,i){
 const {L}=c.lados[i],{P}=c
 // Franja del lado i entre t0 y t1, desde (dA,yA) hasta (dB,yB). Mira hacia u × (B−A).
 const franja=(m,co,t0,t1,dA,yA,dB,yB,rep=.42)=>{
  if(m==='piedra'){
   if(!sillar)m='solid'
   else{
    const s=t0*L%LADO,e=s+(t1-t0)*L,h=abs(yB-yA)>.001,q=v=>CAPA*128+64+v/LADO,v0=(h?yA:dA)/LADO,v1=(h?yB:dB)/LADO
    b.face(SILLAR,[P(i,t0,dA,yA),P(i,t1,dA,yA),P(i,t1,dB,yB),P(i,t0,dB,yB)],'#ffffff',[q(s),v0,q(e),v0,q(e),v1,q(s),v1]);return
   }
  }
  const s0=t0*L*rep,s1=t1*L*rep,v0=(abs(yB-yA)>.001?yA:dA)*rep,v1=(abs(yB-yA)>.001?yB:dB)*rep
  b.face(m,[P(i,t0,dA,yA),P(i,t1,dA,yA),P(i,t1,dB,yB),P(i,t0,dB,yB)],co,[s0,v0,s1,v0,s1,v1,s0,v1])
 }
 return {
  franja,
  // Cuerpo macizo sin piso: cara exterior, interior y tapa.
  cuerpo(m,co,t0,t1,d0,d1,y0,y1,tapa=co,rep){
   franja(m,co,t0,t1,d0,y1,d0,y0,rep);franja(m,co,t0,t1,d1,y0,d1,y1,rep);franja(m,tapa,t0,t1,d1,y1,d0,y1,rep)
  },
  // Paño de dibujo calculado. El desfase centra los barrotes entre dos postes.
  velo(tipo,co,t0,t1,d,y0,y1,v0=0,d1=d,u0=0){
   const s=(t1-t0)*L,a=u0-s/2+32,z=u0+s/2+32,v=tipo*16+v0,w=v+hypot(y1-y0,d1-d)
   b.face('cerca',[P(i,t0,d,y0),P(i,t1,d,y0),P(i,t1,d1,y1),P(i,t0,d1,y1)],co,[a,v,z,v,z,w,a,w])
  }
 }
}

// ---------------------------------------------------------------------------
// Seto: núcleo oscuro, dos caras de hoja tomadas del interior de una copa del atlas (la zona sin
// recorte) y mechones sueltos en el remate para romper el canto.
const hojaDensa=[[.13,.73,.38,.9],[.55,.74,.8,.86],[.14,.16,.36,.33],[.16,.7,.41,.88]]
const mechones=[[.004,.504,.496,.996],[.504,.504,.996,.996],[.004,.004,.496,.496]]
const uvDe=([a,f,d,e])=>[a,f,d,f,d,e,a,e]
const tonosSeto=[0x7f9276,0x74886c,0x87977a,0x6f8468]
function seto(b,c,h,i,t0,t1,q,n){
 const {P,lados}=c,{ux,uz}=lados[i],d0=.32,d1=.32+q.fondoSeto,alto=q.altoSeto
 const cota=t=>{const p=P(i,t,0,0);return alto-.1+.16*azar(round(p[0]*4),round(p[2]*4))}
 const y0=cota(t0),y1=cota(t1)
 const cara=(m,co,dA,dB,yA0,yA1,yB0,yB1,uv,norm)=>
  b.face(m,[P(i,t0,dA,yA0),P(i,t1,dA,yA1),P(i,t1,dB,yB1),P(i,t0,dB,yB0)],co,uv,norm)
 const nucleo=0x2c3a26
 if(!n){cara('solid',0x3d4e33,.5,.5,-.4,-.4,y0,y1);return}
 cara('solid',nucleo,d0+.09,d0+.09,y0-.06,y1-.06,-.4,-.4)
 cara('solid',nucleo,d1-.09,d1-.09,-.4,-.4,y0-.06,y1-.06)
 cara('solid',0x44573a,d1-.09,d0+.09,y0-.05,y1-.05,y0-.05,y1-.05)
 const p=P(i,t0,0,0),r=azar(p[0],p[2]),co=tonosSeto[floor(r*4)],base=0x4d5c46
 const fuera=[uz*.8,.6,-ux*.8],dentro=[-uz*.8,.6,ux*.8]
 const uvA=uvDe(hojaDensa[floor(r*97)%4]),uvB=uvDe(hojaDensa[floor(r*61)%4])
 cara('follaje',[base,base,co,co],d0,d0+.05,.02,.02,y0,y1,uvA,[fuera,fuera,fuera,fuera])
 cara('follaje',[base,base,co,co],d1,d1-.05,.02,.02,y0,y1,uvB,[dentro,dentro,dentro,dentro])
 if(n<2)return
 const arriba=[0,1,0],N=[arriba,arriba,arriba,arriba],L=lados[i].L*(t1-t0),k=max(1,round(L/(q.amplio===2?1.5:.8)))
 for(let j=0;j<k;j++){
  const t=t0+(t1-t0)*(j+.5)/k,[x,,z]=P(i,t,(d0+d1)/2,0),s=azar(x,z,1),g=s*PI,y=y0+(y1-y0)*(j+.5)/k
  const u=.5*cos(g),v=.5*sin(g),h=.42+.3*azar(x,z,2)
  b.face('follaje',[[x-u,y-.3,z-v],[x+u,y-.3,z+v],[x+u,y-.3+h,z+v],[x-u,y-.3+h,z-v]],[base,base,co,co],uvDe(mechones[floor(s*3)]),N)
 }
}
const pasto=[[.506,.006,.622,.037],[.63,.006,.745,.037]]
function maleza(b,c,i,t0,t1){
 const L=c.lados[i].L*(t1-t0),k=max(1,round(L/.55)),arriba=[0,1,0],N=[arriba,arriba,arriba,arriba]
 for(let j=0;j<k;j++){
  const t=t0+(t1-t0)*(j+.5)/k,r=azar(...c.P(i,t,0,0).filter((_,q)=>q!==1),5)
  if(r<.18)continue
  const [x,,z]=c.P(i,t,(r-.5)*.7,0),g=r*17,w=.3+.25*r,h=.28+.42*azar(x,z,6),u=w*cos(g),v=w*sin(g)
  b.face('follaje',[[x-u,-.03,z-v],[x+u,-.03,z+v],[x+u,h,z+v],[x-u,h,z-v]],[0x8b8f63,0x8b8f63,0xcfd29c,0xb9c48a],uvDe(pasto[floor(r*31)%2]),N)
 }
}

// ---------------------------------------------------------------------------
// Tipos. 'vano' es la separación de postes; el paño, la pieza entre dos postes.
const tono=(c,k)=>'#'+[1,3,5].map(i=>max(0,min(255,round(parseInt(c.slice(i,i+2),16)*k))).toString(16).padStart(2,'0')).join('')
const pano={
 'reja-zocalo'(b,h,q,t0,t1,n){
  const z=q.altoZocalo,y=q.alto
  if(n<2&&q.amplio){if(n||z>.3)h.franja('solid',q.zocalo,t0,t1,0,-1,0,z)}
  else if(!n)h.franja('solid',q.zocalo,t0,t1,0,-1,0,z)
  else h.cuerpo(q.piedra?'piedra':'solid',q.zocalo,t0,t1,-.1,.1,-.45,z,tono(q.zocalo,1.04))
  h.velo(BARROTES,q.color,t0,t1,0,z,y)
  if(n&&!(n<2&&q.amplio))for(const v of [z,y-.3])h.velo(LINEA,q.color,t0,t1,-.01,v,v+.25)
 },
 'malla-eslabonada'(b,h,q,t0,t1,n){
  const z=q.altoZocalo,y=q.alto
  if(z&&(n>1||n&&!q.amplio))h.cuerpo('cement',q.zocalo,t0,t1,-.09,.09,-.45,z)
  else if(z&&!(q.amplio&&!n&&z<.4))h.franja('solid',q.zocalo,t0,t1,0,-.8,0,z)
  h.velo(MALLA,q.color,t0,t1,0,z+.03,y)
  if(n&&!(n<2&&q.amplio))for(const v of [z,y-.15])h.velo(LINEA,q.colorPoste,t0,t1,-.01,v,v+.25)
 },
 'muro-ladrillo'(b,h,q,t0,t1,n){
  // Cada paño con su tono, como los muros remendados.
  const p=h.punto(t0,0,0)
  h.cuerpo('brick',tono(q.color,.9+.16*floor(4*azar(round(p[0]),round(p[2]),4))/3),t0,t1,-.12,.12,-.5,q.alto-.07,q.color,.5)
  if(!n)return
  h.cuerpo('cement',q.zocalo,t0,t1,-.16,.16,q.alto-.07,q.alto,tono(q.zocalo,1.05))
  // Cara inferior del alero, que se ve desde el andén.
  for(const d of [-.16,.12])h.franja('cement',q.zocalo,t0,t1,d,q.alto-.07,d+.04,q.alto-.07)
 },
 'muro-concreto'(b,h,q,t0,t1,n){
  h.cuerpo('cement',q.color,t0,t1,-.08,.08,-.5,q.alto,tono(q.color,1.05))
  if(n===2)h.cuerpo('cement',tono(q.color,.9),t0,t1,-.11,.11,-.5,.22)
 },
 'lamina-obra'(b,h,q,t0,t1,n){
  const z=q.altoZocalo
  if(z&&n)h.cuerpo('cement',q.zocalo,t0,t1,-.13,.13,-.45,z)
  else if(z)h.franja('solid',q.zocalo,t0,t1,0,-.8,0,z)
  h.franja('solid',q.color,t0,t1,0,q.alto,0,z-.02)
  if(!n)return
  for(const d of [-.012,.012])h.velo(ACANALADO,tono(q.color,.42),t0,t1,d,z,q.alto)
  if(n===2)h.cuerpo('solid',tono(q.color,.82),t0,t1,-.03,.03,q.alto-.05,q.alto)
 },
 polisombra(b,h,q,t0,t1,n){
  if(!n){h.velo(LONA,q.color,t0,t1,0,.05,q.alto);return}
  // La lona cuelga entre postes: el medio baja y se abomba.
  const m=(t0+t1)/2,r=n===2?.09:.05
  const paño=(a,c,ya,yc,da,dc)=>b.face('cerca',[h.punto(a,da*.4,.04),h.punto(c,dc*.4,.04),h.punto(c,dc,yc),h.punto(a,da,ya)],q.color,[0,80,1,80,1,82,0,82])
  paño(t0,m,q.alto,q.alto-r,0,.07);paño(m,t1,q.alto-r,q.alto,.07,0)
  if(n===2)h.velo(LINEA,'#1e2320',t0,t1,-.01,q.alto-.13,q.alto+.03)
 },
 'postes-puas'(b,h,q,t0,t1,n){
  if(n)h.velo(PUAS,q.color,t0,t1,0,.12,q.alto-.02)
 }
}
// Los perfiles delgados van también en el material calculado: como piezas macizas de 7 cm
// aparecían y desaparecían entre cuadros desde unos 50 m.
function paral(b,c,x,z,a,ancho,y0,y1,s=0){
 const u=.22*cos(a),v=.22*sin(a),k=max(1,round(ancho/.015))+.5,p=PARAL*16
 x-=sin(a)*s;z+=cos(a)*s
 b.face('cerca',[[x-u,y0,z-v],[x+u,y0,z+v],[x+u,y1,z+v],[x-u,y1,z-v]],c,[k-.22,p,k+.22,p,k+.22,p+y1-y0,k-.22,p+y1-y0])
}
function poste(b,q,x,z,a,sitio,n=2){
 const caja=(m,c,w,y0,y1,d=w,s=0)=>b.box(m,c,x-sin(a)*s,(y0+y1)/2,z+cos(a)*s,w,y1-y0,d,a)
 if(sitio==='columna'){
  // `fondo` hace de la columna un paño de muro: ancho a lo largo del lindero y delgado hacia el andén.
  const w=q.columnas.ancho,D=q.columnas.fondo??w,m=q.columnas.material
  if(m==='brick'){
   // Con la caja de siempre la foto del ladrillo entera cabía en medio metro: aquí va a la escala de los muros.
   const g=w/2,h=D/2,y0=-.45,y1=q.alto+.12,Q=(u,v,y)=>[x+cos(a)*u-sin(a)*v,y,z+sin(a)*u+cos(a)*v],V=(y1-y0)*.5
   for(const [i,j,k,l,U] of [[-g,h,g,h,w*.5],[g,h,g,-h,D*.5],[g,-h,-g,-h,w*.5],[-g,-h,-g,h,D*.5]])b.face(m,[Q(i,j,y0),Q(k,l,y0),Q(k,l,y1),Q(i,j,y1)],q.columnas.color,[0,0,U,0,U,V,0,V])
  }else caja(m,q.columnas.color,w,-.45,q.alto+.12,D)
  caja('cement',tono(q.columnas.color,1.08),w+.09,q.alto+.12,q.alto+.19,D+.09)
  return
 }
 switch(q.tipo){
 case 'reja-zocalo':paral(b,q.color,x,z,a,.075,q.altoZocalo-.02,q.alto+.05);break
 case 'malla-eslabonada':
  paral(b,q.colorPoste,x,z,a,.07,-.05,q.alto+.03)
  break
 case 'muro-ladrillo':caja('brick',q.color,.36,-.5,q.alto-.07,.36,.055);caja('cement',q.zocalo,.44,q.alto-.07,q.alto+.03);break
 case 'muro-concreto':caja('cement',tono(q.color,.93),.24,-.5,q.alto+.04,.24,.02);break
 case 'lamina-obra':if(q.concertina)paral(b,q.colorPoste,x,z,a,.075,q.alto-.02,q.alto+.45,.03);return
 case 'polisombra':b.rod('solid',q.colorPoste,[x,-.4,z],[x+.05*(azar(x,z)-.5),q.alto+.12+.2*azar(x,z,3),z+.05*(azar(x,z,1)-.5)],.055,.045,6);return
 case 'postes-puas':{
  // Postes de concreto desaplomados, como quedan en los lotes.
  if(n<2){paral(b,q.colorPoste,x,z,a,.15,-.1,q.alto+.05);return}
  const g=.09*(azar(x,z)-.5),w=.065,r=q.alto+.12*azar(x,z,2)
  b.rod('cement',q.colorPoste,[x,-.4,z],[x+g,r,z+.7*g],w*1.25,w,4)
  if(q.concertina)paral(b,q.colorPoste,x,z,a,.045,r,r+.4)
  return
 }}
 if(q.concertina)paral(b,q.colorPoste??'#4b4e50',x,z,a,.045,q.alto,q.alto+.45)
}
// Aerosol y desgaste sobre la cara de la calle. Se recorre el muro alternando grupos de pintas con
// tramos limpios. Todo sale de la posición, así que no cambia al recargar ni con la distancia.
const aerosoles=['#f0efe9','#f0efe9','#c4cbd2','#e2b53a','#c9402f','#3f7fc0','#4d9c5b','#d977a8','#8a5fb0','#e07b2e','#57b7bd','#26262b']
const firmas=['#17171a','#17171a','#17171a','#ecebe6','#ecebe6','#9e2a22','#24498f','#2c6b3d']
function pintar(b,c,i,q,n){
 const {L}=c.lados[i],[x0,,z0]=c.P(i,0,0,0),alto=q.alto-.12,base=q.tipo==='muro-ladrillo'?-.14:-.125
 if(L<1.2)return
 let k=0,capa=0
 const r=(a=1,o=0)=>o+(a-o)*azar(x0+i,z0,20+.618*k++)
 const poner=(pieza,co,s,y,w,h,espejo)=>{
  const a=max(.05,s),d=min(L-.05,s+w)
  if(d-a<w*.8)return
  const e=base-.002*(capa++%6),v=GRAFITI*16+.006,V=v+.988,[u,U]=espejo?[pieza+.994,pieza+.006]:[pieza+.006,pieza+.994]
  b.face('cerca',[c.P(i,d/L,e,y),c.P(i,a/L,e,y),c.P(i,a/L,e,y+h),c.P(i,d/L,e,y+h)],co,[u,v,U,v,U,V,u,V])
 }
 const de=l=>l[floor(r(l.length-.001))]
 for(let s=r(2);s<L-1;){
  const w=r(5.5,2.5),lavado=r()<.45
  poner(MANCHA+(lavado?1:0),lavado?'#d9d2c4':de(['#3a332d','#4a4038','#cfc8ba']),s,lavado?alto-1.3:-.02,w,r(1.5,.8),r()<.5)
  s+=w*r(1.5,.6)
 }
 if(!q.grafiti)return
 let ultima=-1
 const distinta=(a,m)=>{let p=a+floor(r(m-.001));if(p===ultima)p=a+(p-a+1)%m;return ultima=p}
 for(let s=r(7);s<L-1;){
  const fin=s+r(13,3),fondo=r()
  // A veces hay un fondo: un paño negro para letras claras o el tapón gris del último repinte.
  if(fondo<.32)poner(PARCHE,fondo<.13?'#1b1b1f':de(['#a7a59e','#8f8a80','#c2bdb0']),s,r(.35),r(6,2.5),alto*r(.92,.55),r()<.5)
  while(s<fin&&s<L-.8){
   const t=r()
   let w
   if(t<.3){w=r(5.2,2.6);const h=min(alto-.1,w*r(.5,.36));poner(distinta(0,4),de(aerosoles),s,r(max(.06,alto-h-.05),.05),w,h,r()<.5)}
   else if(t<.55){w=r(2.3,1.1);const h=w*r(.66,.45);poner(distinta(14,3),de(aerosoles),s,r(max(.2,alto-h-.1),.15),w,h,r()<.5)}
   else{w=r(1.5,.45);const h=w*r(.62,.4);poner(distinta(4,10),de(firmas),s,r(max(.4,min(1.9,alto-h-.1)),.35),w,h,r()<.4)}
   s+=w*r(1.15,.3)
  }
  // Tramo limpio, a lo sumo con una firma suelta.
  const limpio=r(12,2.5)
  if(r()<.35)poner(distinta(4,10),de(firmas),s+limpio*.5,r(1.5,.6),r(.9,.4),r(.5,.25),false)
  s+=limpio
 }
}
function* corrida(b,datos,n){
 const [k,ini,fin,...xy]=datos,q=estilos[k],pts=[]
 // La obra del metro se va cuando la Línea 1 entra en operación.
 if(q.obraMetro&&metroActivo())return
 if(!n&&q.amplio===2&&(q.ligero||!q.seto))return // una malla de lindero no se distingue de lejos
 for(let i=0;i<xy.length;i+=2)pts.push([xy[i],xy[i+1]])
 // Un cerco ligero se dibuja a media distancia como de lejos: sin travesaños ni zócalo macizo.
 if(n===1&&q.ligero)n=0
 const c=trazar(pts),suelto=q.tipo==='postes-puas',lejos=q.vanoLejos??6,vano=n===2||n&&suelto?q.vano*(q.amplio===2?1.6:1):(n?lejos:q.ligero?20:lejos*2)*(q.amplio?2:1)
 let ultimo=null,cuenta=0,metros=0
 const plantar=(i,t,forzar)=>{
  const [x,,z]=c.P(i,t,0,0)
  if(ultimo&&hypot(x-ultimo[0],z-ultimo[1])<(forzar?.12:.7))return
  metros+=ultimo?hypot(x-ultimo[0],z-ultimo[1]):Infinity
  ultimo=[x,z]
  const {ux,uz}=c.lados[i]
  const columna=q.columnas&&(metros>=q.columnas.cada-.6*q.vano||forzar==='extremo')
  if(columna)metros=0
  poste(b,q,x,z,atan2(uz,ux),columna?'columna':'',n)
 }
 for(let i=0;i<c.lados.length;i++){
  const {L}=c.lados[i],m=max(1,round(L/vano)),h=herramientas(b,c,i)
  h.punto=(t,d,y)=>c.P(i,t,d,y)
  // En las esquinas marcadas el poste es obligatorio; en las curvas, según el vano.
  const giro=i?abs(c.lados[i].ux*c.lados[i-1].uz-c.lados[i].uz*c.lados[i-1].ux)>.17:false
  for(let j=0;j<m;j++){
   const t0=j/m,t1=(j+1)/m
   pano[q.tipo](b,h,q,t0,t1,n)
   if(q.concertina){
    const y=q.alto-.02,s=azar(i,j)*3
    if(n===2){h.velo(CONCERTINA,'#b9bdbd',t0,t1,-.13,y,y+.52,0,.13,s);h.velo(CONCERTINA,'#a3a8a8',t0,t1,.13,y,y+.52,0,-.13,s+.07)}
    else if(n)h.velo(CONCERTINA,'#b0b4b4',t0,t1,0,y,y+.52)
   }
   if(q.seto)seto(b,c,h,i,t0,t1,q,n)
   if(n===2&&q.maleza)maleza(b,c,i,t0,t1)
   if((n===2||n&&suelto)&&(j||i||ini||c.cierra))plantar(i,t0,!i&&!j?(ini?'extremo':false):!j&&giro)
   if(++cuenta%6===0)yield
  }
  if((n>1||n&&!q.amplio)&&q.tipo.startsWith('muro'))pintar(b,c,i,q,n)
 }
 if((n===2||n&&suelto)&&fin&&!c.cierra)plantar(c.lados.length-1,1,'extremo')
 yield
}

// ---------------------------------------------------------------------------
// Porterías. El origen queda en el centro del vano: s a lo largo del cerco, d hacia adentro.
function marco(p){
 const a=atan2(p.uz,p.ux)
 return {a,XZ:(s,d)=>[p.x+p.ux*s-p.uz*d,p.z+p.uz*s+p.ux*d]}
}
// Rectángulos que estorban, los mismos que se dibujan: [s,d,largo,ancho].
export function solidosPorteria(p){
 const r=[],m=p.ancho/2,libre=p.abierta
 if(p.pilares)for(const s of [-1,1])r.push([s*(m+p.pilares/2),0,p.pilares,p.pilares])
 const borde=m+(p.pilares||0)
 if(p.tipo==='porton'){
  if(!libre)r.push([0,0,p.ancho,.12])
  // Hoja corrediza recogida tras el cerco, o dos hojas batientes abiertas hacia adentro.
  else if(p.corredizo)r.push([p.recoge*(borde+p.ancho/2),.2,p.ancho,.07])
  else for(const s of [-1,1])r.push([s*(m-.05),m/2,.07,m])
 }else{
  for(const s of p.brazos)r.push([s*(m-.18),.35,.34,.34])
  if(!libre)r.push([0,.35,p.ancho,.12])
 }
 if(p.caseta)r.push([casetaEn(p),2.5,2.5,2.2])
 return r
}
const casetaEn=p=>p.caseta*(p.ancho/2+(p.pilares||0)+1.75)
function* porteria(b,p,n){
 const {a,XZ}=marco(p),m=p.ancho/2
 // Plano vertical entre dos puntos del marco. Dibuja barrotes o lámina.
 const caja=(mat,c,s,d,y0,y1,w,f,g=0)=>{const [x,z]=XZ(s,d);b.box(mat,c,x,(y0+y1)/2,z,w,y1-y0,f,a+g)}
 const cara=(mat,c,[s0,d0],[s1,d1],y0,y1,uv)=>{const [x,z]=XZ(s0,d0),[X,Z]=XZ(s1,d1);b.face(mat,[[x,y0,z],[X,y0,Z],[X,y1,Z],[x,y1,z]],c,uv)}
 if(!n&&p.amplio)return
 const y0=.08,y1=p.alto
 const hoja=(A,B)=>{
  const L=hypot(B[0]-A[0],B[1]-A[1]),g=atan2(B[1]-A[1],B[0]-A[0]),M=t=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t]
  if(p.lamina){cara('solid',p.color,A,B,y0,y1);if(n)cara('cerca',tono(p.color,.42),A,B,y0,y1,[0,ACANALADO*16,L,ACANALADO*16,L,ACANALADO*16+2,0,ACANALADO*16+2])}
  else{const v=(p.malla?MALLA:BARROTES)*16;cara('cerca',p.color,A,B,y0,y1,[0,v,L,v,L,v+y1-y0,0,v+y1-y0])}
  if(!n)return
  for(const y of [y0,...(p.lamina?[]:[(y0+y1)/2]),y1-.07]){const v=LINEA*16;cara('cerca',p.color,A,B,y-.1,y+.15,[0,v,L,v,L,v+.25,0,v+.25])}
  const k=max(1,ceil(L/2.2))
  for(let j=0;j<=k;j++){const [x,z]=XZ(...M(j/k));paral(b,p.color,x,z,a+g,.07,y0,y1)}
 }
 if(p.pilares)for(const s of [-1,1]){
  const w=p.pilares,h=p.alto+.18,S=s*(m+w/2)
  caja(p.pilarLadrillo?'brick':'cement',p.colorPilar,S,0,-.5,h,w,w)
  if(n>1||n&&!p.amplio)caja('cement',tono(p.colorPilar,1.06),S,0,h,h+.09,w+.12,w+.12)
 }
 const borde=m+(p.pilares||0)
 if(p.tipo==='porton'){
  if(!p.abierta){if(p.corredizo)hoja([-m,0],[m,0]);else{hoja([-m,0],[-.02,0]);hoja([.02,0],[m,0])}}
  else if(p.corredizo){
   const s=p.recoge;hoja([s*borde,.2],[s*(borde+p.ancho),.2])
   if(n===2)caja('solid','#5b5e5e',0,.2,0,.035,p.ancho,.07)
  }else for(const s of [-1,1])hoja([s*(m-.05),0],[s*(m-.05),m])
 }else if(n){
  for(const s of p.brazos){
   caja('solid',p.color,s*(m-.18),.35,-.2,1.05,.3,.3);caja('solid','#2b2e30',s*(m-.18),.35,1.05,1.1,.34,.34)
   const L=(p.brazos.length>1?m:p.ancho)-.55,g=p.abierta?1.36:0,k=max(4,round(L/.5))
   const Q=r=>{const [x,z]=XZ(s*(m-.18-r*cos(g)),.35);return [x,.95+r*sin(g),z]}
   for(let j=0;j<k;j++)b.rod('solid',j%2?'#f2f1ec':'#c3281f',Q(L*j/k),Q(L*(j+1)/k),.045,.045,n===2?6:4)
  }
 }
 yield
 if(p.caseta){
  const s=casetaEn(p),d=2.5,w=2.3,f=2,c=p.colorCaseta
  if(!n){caja('solid',c,s,d,-.4,2.75,w,f);return}
  caja('cement',c,s,d,-.45,.95,w,f)
  caja('glass',0x59666c,s,d,.95,2.05,w-.08,f-.08)
  for(const i of [-1,1])for(const j of [-1,1])caja('solid',tono(c,.8),s+i*(w/2-.05),d+j*(f/2-.05),.95,2.05,.1,.1)
  caja('cement',c,s,d,2.05,2.5,w,f)
  caja('cement',tono(c,.78),s,d,2.5,2.66,w+.7,f+.7)
  // Puerta hacia el paso de vehículos.
  if(n===2)caja('solid','#39424a',s-p.caseta*(w/2+.01),d+.45,.05,2.03,.05,.8)
 }
 yield
}

// ---------------------------------------------------------------------------
// Las texturas de concreto y ladrillo son oscuras y multiplican el color. Dividir por su color medio
// deja el tono pedido en los datos: un poste claro se ve claro. Al ladrillo, sólo en parte.
const compensa={cement:[4.7,5,6.5],brick:[3.9,8.5,22]},pintados=new Map()
function acabado(b,T){
 if(!T?.Color)return b
 const k=(m,c)=>{
  const f=compensa[m];if(!f)return c
  const id=m+c;let r=pintados.get(id)
  if(!r){r=new T.Color(c);r.r*=f[0];r.g*=f[1];r.b*=f[2];pintados.set(id,r)}
  return r
 }
 return {face:(m,p,c,uv,norms)=>b.face(m,p,k(m,c),uv,norms),
  box:(m,c,...r)=>b.box(m,k(m,c),...r),rod:(m,c,...r)=>b.rod(m,k(m,c),...r)}
}
export function* dibujar(b0,t,n,d,altura,T,mats){
 if(mats)casas?.ponerPiel('-media',T,mats)
 sillar=!!mats?.[SILLAR]
 const b=acabado(b0,T)
 for(const datos of celdas[t.id]??[])yield* corrida(b,datos,n)
 for(const p of porterias[t.id]??[])yield* porteria(b,p,n)
}
// Gancho de sedes.js: rectángulos de colisión de la celda, para peatones y vehículos.
// conObra: también la cerca de la obra del metro aunque la línea ya opere (para ubicar las casetas afuera).
export function murosInstitucionales(id,rect,conObra=false){
 for(const [k,,,...xy] of celdas[id]??[]){
  const q=estilos[k],d0=-.13,d1=q.seto?.26+q.fondoSeto:.13
  if(q.obraMetro&&metroActivo()&&!conObra)continue
  for(let i=3;i<xy.length;i+=2){
   const x=xy[i-3],z=xy[i-2],X=xy[i-1],Z=xy[i],l=hypot(X-x,Z-z)
   if(l<.02)continue
   const ux=(X-x)/l,uz=(Z-z)/l,m=ceil(l/12),d=(d0+d1)/2
   for(let j=0;j<m;j++){
    const s=l*(j+.5)/m
    // Una banca o un zócalo cercano no vuelve franqueable el cerco.
    rect(x+ux*s-uz*d,z+uz*s+ux*d,l/m+.06,d1-d0,atan2(uz,ux),0,false)
   }
  }
 }
 for(const p of porterias[id]??[]){
  const {a,XZ}=marco(p)
  for(const [s,d,w,f] of solidosPorteria(p))rect(...XZ(s,d),w,f,a,0,false)
 }
}
// Celdas con cercas de la obra del metro: se rehacen al cambiar el modo de la Línea 1 (juego.js).
export const celdasObraMetro=Object.keys(celdas).filter(id=>celdas[id].some(([k])=>estilos[k].obraMetro))
