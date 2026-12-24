import {T} from './render.js'

// Campus del Gimnasio Moderno, sectores 2_8 y 3_8.  Las dos huellas principales son
// las del catastro/OSM (edificios 790703538 y 1290805128); se mantienen los
// vértices medidos y se reemplaza su volumen genérico por fachadas de ladrillo,
// aleros y teja. Coordenadas transformadas con source/map.py.
export const reemplazosModerno = new Set([790703538,1290805128,585375484,1545922706,373336873,1485571148])

const U=(x,z,y=.2)=>[x,y,z]
const colorTeja=[0x85483a,0x9a5743,0x754339,0x9c6048]
const ladrillo=[0x853f2e,0x914b37,0x78402f,0x9a523a]
const liso=[0,0,1,0,1,1,0,1]
const ids=reemplazosModerno

function cara(b,m,p,c,uv=liso){
 // Algunas fachadas y herrajes se ven desde dentro del recinto y desde la calle.
 b.face(m,p,c,uv)
 b.face(m,[...p].reverse(),c,[...Array.from({length:p.length},(_,i)=>[uv[i*2],uv[i*2+1]]).reverse().flat()])
}
function fachada(b,a,e,y0,y1,c){
 cara(b,'solid',[U(a[0],a[1],y0),U(a[0],a[1],y1),U(e[0],e[1],y1),U(e[0],e[1],y0)],c)
}
function detalleVentana(b,a,e,s,w,h,y,puerta){
 const dx=e[0]-a[0],dz=e[1]-a[1],L=Math.hypot(dx,dz),tx=dx/L,tz=dz/L
 // Offset corto hacia afuera para que los marcos no parpadeen contra el muro.
 const p=(q,Y,off=.045)=>[a[0]+tx*s+tx*q+tz*off,Y,a[1]+tz*s+tz*q-tx*off]
 const A=p(0,y),B=p(w,y),C=p(w,y+h),D=p(0,y+h)
 const frame=puerta?0x543821:0xe4d4b7
 const repisa=(Y,h,d,c)=>b.box('solid',c,...p(w*.5,Y,d*.5),w+.24,h,d,Math.atan2(tz,tx))
 repisa(y+h+.066,.13,.199,0xc8b89c)
 repisa(y-.06,.12,.276,0xab947f)
 cara(b,'solid',[A,B,C,D],frame)
 const k=.11
 cara(b,puerta?'solid':'glass',[p(k,y+k,.07),p(w-k,y+k,.07),p(w-k,y+h-k,.07),p(k,y+h-k,.07)],puerta?0x56321e:0x40505a)
 // Parteluz vertical y travesaño de piedra.
 cara(b,'solid',[p(w*.5-.038,y+k,.08),p(w*.5+.038,y+k,.08),p(w*.5+.038,y+h-k,.08),p(w*.5-.038,y+h-k,.08)],0xd5c7ae)
 cara(b,'solid',[p(k,y+h*.55,.08),p(w-k,y+h*.55,.08),p(w-k,y+h*.55+.055,.08),p(k,y+h*.55+.055,.08)],0xb8aa93)
}
function techar(b,r,eave,roofH,semilla){
 // La cumbrera recorre los puntos interiores de la triangulación. Cada
 // arista común comparte cota y cada borde exterior queda sellado al alero.
 const elevar=(x,z)=>{
  let d=Infinity
  for(let i=0;i<r.length;i++){
   const [a,b]=r[i],[c,dz]=r[(i+1)%r.length],u=c-a,v=dz-b
   const t=Math.min(1,Math.max(0,((x-a)*u+(z-b)*v)/(u*u+v*v||1)))
   d=Math.min(d,Math.hypot(x-a-u*t,z-b-v*t))
  }
  return [x,eave+Math.min(roofH,d*.38),z]
 }
 const caras=T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])
 for(const f of caras){
  const tr=f.map(i=>r[i])
  const centro=elevar(...[0,1].map(k=>tr.reduce((sum,p)=>sum+p[k]/3,0)))
  for(let k=0;k<3;k++){
   const [x,z]=tr[k],[X,Z]=tr[(k+1)%3],m=elevar((x+X)/2,(z+Z)/2)
   const color=colorTeja[semilla%4]
   cara(b,'solid',[[x,eave,z],m,centro],color)
   cara(b,'solid',[m,[X,eave,Z],centro],color)
  }
 }
}
function pabellon(b,predio,idx,cerca){
 const r=predio?.[3]
 if(!r||r.length<4)return
 const pisos=predio[1]>=2?2:idx===0?2:1,base=.16,h=base+pisos*3.05,eave=h+.18,roof=idx===0?2.78:2.18
 // Zócalo de piedra, muros antiguos de ladrillo y cornisa clara.
 for(let i=0;i<r.length;i++){
  const a=r[i],e=r[(i+1)%r.length],L=Math.hypot(e[0]-a[0],e[1]-a[1])
  if(L<.2)continue
  fachada(b,a,e,base,base+.6,0x77736b)
  b.face('clay',[U(...a,base+.6),U(...a,h),U(...e,h),U(...e,base+.6)],0xd4a698,[0,0,0,(h-base-.6)/3,L/3,(h-base-.6)/3,L/3,0])
  cara(b,'solid',[[a[0],h,a[1]],[a[0],h+.18,a[1]],[e[0],h+.18,e[1]],[e[0],h,e[1]]],0xe4d9c1)
  if(!cerca||L<1.7)continue
  const count=Math.max(1,Math.round(L/(idx===0?3.35:3.65))),step=L/count,ww=Math.min(1.81,step*.58)
  const ang=Math.atan2(e[1]-a[1],e[0]-a[0]),u=Math.cos(ang),v=Math.sin(ang)
  const detalle=(s,y,d,w,h,q,color)=>b.box('solid',color,a[0]+u*s+v*d,y,a[1]+v*s-u*d,w,h,q,ang)
  detalle(L/2,h+.18,.12,L+.15,.16,.52,0x553b2e)
  detalle(L/2,h+.28,.13,L+.13,.085,.58,0x995339)
  for(let k=0;k<count;k++){
   const centro=(k+.5)*step
   for(let j=0;j<pisos;j++){
    const puerta=j===0&&k===Math.floor(count/2)&&L>=11
    detalleVentana(b,a,e,centro-ww/2,ww,puerta?2.49:1.81,puerta?.32:base+.84+j*3.05,puerta)
    if(puerta){
     detalle(centro,2.99,.58,ww+.79,.21,1.19,0x653b28)
     for(const t of [-1,1])detalle(centro+t*(ww/2+.19),1.55,.28,.23,2.76,.35,0xb58362)
    }
   }
   if(k%2===1)detalle(k*step,h/2+.24,.08,.26,h-.48,.24,ladrillo[idx%4])
  }
 }
 techar(b,r,eave,roof,idx)
}

function patioYC(b,c,dir,w,d){
 // Sendero de acceso de piedra, girado con la calle y las huellas del colegio.
 const inside=[dir[1],-dir[0]],p=(s,q,y=.29)=>[c[0]+dir[0]*s+inside[0]*q,y,c[1]+dir[1]*s+inside[1]*q]
 b.face('paving',[p(-w/2,0),p(w/2,0),p(w/2,d),p(-w/2,d)],0xd9d3c7)
 for(let q=2.4;q<d;q+=2.4)b.face('old',[p(-w/2,q),p(w/2,q),p(w/2,q+.045),p(-w/2,q+.045)],0x9d978d)
}
function reja(b){
 // Portada de la Carrera 9: malla cubierta de enredadera, machones de ladrillo rematados en piña, hojas verdes
 // bajas y, a los lados, las puertas de peatones con su toldo curvo; la portada cae sobre la vía de entrada. Fotos de calle de feb-2025.
 const c=[680.9,1972.56],dir=[.1194,-.99284],ang=Math.atan2(dir[1],dir[0]),inside=[dir[1],-dir[0]]
 const p=(s,q=0)=>[c[0]+dir[0]*s+inside[0]*q,c[1]+dir[1]*s+inside[1]*q]
 const caja=(m,co,s,y,w,h,d,q=0)=>{const [x,z]=p(s,q);b.box(m,co,x,y+h/2,z,w,h,d,ang)}
 const vara=(co,s,y,S,Y,r,q=0,Q=q,R=r,l=5)=>{const [x,z]=p(s,q),[X,Z]=p(S,Q);b.rod('steel',co,[x,y,z],[X,Y,Z],r,R,l)}
 for(const g of [-1,1]){
  // Al sur, la casita de la portería queda pegada: machón más cerca y el seto arranca después de ella.
  const B=g>0?5.9:4.7,S0=g>0?6.9:9.6,S1=g>0?64:52,m=(3.1+B)/2,R=(B-3.1)/2-.05
  // Seto en tramos de altura y fondo algo distintos, con los tubos verdes por fuera.
  for(let i=0,s=S0;s<S1;i++){const w=Math.min(5.2,S1-s);caja('grass',i%2?0x4c6140:0x566b47,g*(s+w/2),-.1,w,2.75+(i*7%5)*.07,.75+(i*3%4)*.06,.1);vara(0x2f5a45,g*s,0,g*s,3,.04,-.36);s+=w}
  for(const y of [1.5,2.95])vara(0x2f5a45,g*S0,y,g*S1,y,.03,-.36)
  // Machón mayor con su placa clara y la piña; machón menor de la puerta de peatones.
  caja('clay',0xe0ab98,g*3.1,-.1,.95,2.3,.95);caja('solid',0xc9bfa9,g*3.1,2.2,1.15,.16,1.15);caja('solid',0xc9bfa9,g*3.1,2.36,.5,.22,.5)
  vara(0xc2b8a2,g*3.1,2.58,g*3.1,2.95,.17,0,0,.29,7);vara(0xc2b8a2,g*3.1,2.95,g*3.1,3.42,.29,0,0,.05,7)
  caja('clay',0xe0ab98,g*B,-.1,.9,1.95,.8);caja('solid',0xc9bfa9,g*B,1.85,1.05,.12,.95)
  caja('solid',0xd8d2c2,g*3.1,1.5,.42,.36,.99)
  // Toldo vino de medio punto.
  for(let i=0;i<6;i++){
   const t=j=>[g*m+R*Math.cos(Math.PI*j/6),2.05+.75*Math.sin(Math.PI*j/6)],[s0,y0]=t(i),[s1,y1]=t(i+1),P=(s,q,y)=>{const [x,z]=p(s,q);return [x,y,z]}
   cara(b,'solid',[P(s0,-.75,y0),P(s1,-.75,y1),P(s1,.6,y1),P(s0,.6,y0)],i%2?0x4a2b2c:0x553233)
  }
  // Reja de peatones y hoja grande, abierta hacia adentro.
  for(let s=3.75;s<B-.45;s+=.2)vara(0x3c6a52,g*s,.12,g*s,1.6,.016)
  for(const y of [.2,1.55])vara(0x3c6a52,g*3.6,y,g*(B-.45),y,.025)
  for(let q=.5;q<2.95;q+=.2)vara(0x3c6a52,g*2.55,.12,g*2.55,1.35+.25*(2.95-q)/2.45,.016,q)
  for(const [y,Y] of [[.2,.2],[1.6,1.35]])vara(0x3c6a52,g*2.55,y,g*2.55,Y,.03,.5,2.95)
 }
 patioYC(b,c,dir,7.6,7)
}
function jardinesCampus(b,x,z,w,d){
 const y=.29
 b.face('grass',[[x,y,z],[x+.6,y,z+d],[x+w-.8,y,z+d],[x+w,y,z]],0xbac3a4,[0,0,0,d/5,w/5,d/5,w/5,0])
 // Andador perimetral angosto y juntas transversales en las losas.
 b.face('paving',[[x-1.5,y,z-.6],[x-1.2,y,z+d+.5],[x+.6,y,z+d],[x,y,z]],0xd2cec2)
 for(let q=3;q<d;q+=3)b.face('old',[[x-1.5,y+.005,z+q],[x-.05,y+.005,z+q+.04],[x+.02,y+.005,z+q+.10],[x-1.45,y+.005,z+q+.06]],0x99948a)
}

function campo(b){
 // Cancha abierta dibujada sobre el claro 474..548 x 1805..1904 m.
 const w=74,d=99
 const P=(a,q,y=.29)=>{
  const u=a/w,v=q/d
  return [485.4+62.7*u-v*(11-2.8*u),y,1805+v*(92.2+7*u)]
 }
 const hline=(a,A,q,th=.12)=>cara(b,'solid',[P(a,q,.315),P(A,q,.315),P(A,q+th,.315),P(a,q+th,.315)],0xe9e4d8)
 const vline=(a,q,Q,th=.12)=>cara(b,'solid',[P(a,q,.315),P(a+th,q,.315),P(a+th,Q,.315),P(a,Q,.315)],0xe9e4d8)
 for(let k=0;k<5;k++)b.face('grass',[P(k*w/5,0),P(k*w/5,d),P((k+1)*w/5,d),P((k+1)*w/5,0)],k%2?0xd2d7ca:0xe5e7d9,[0,0,0,22,3,22,3,0])
 hline(0,w,0);hline(0,w,d-.12);vline(0,0,d);vline(w-.12,0,d);hline(0,w,d/2-.06)
 const circulo=(cx,cz,r)=>{for(let k=0;k<48;k++){const a=k*Math.PI/24,e=(k+1)*Math.PI/24;cara(b,'solid',[P(cx+r*Math.cos(a),cz+r*Math.sin(a),.315),P(cx+r*Math.cos(e),cz+r*Math.sin(e),.315),P(cx+(r+.09)*Math.cos(e),cz+(r+.09)*Math.sin(e),.315),P(cx+(r+.09)*Math.cos(a),cz+(r+.09)*Math.sin(a),.315)],0xe9e4d8)}}
 circulo(w/2,d/2,9.15)
 for(const q of [0,d-16.5]){
  hline(w*.5-20,w*.5+20,q);hline(w*.5-20,w*.5+20,q+16.38);vline(w*.5-20,q,q+16.5);vline(w*.5+19.88,q,q+16.5)
  const zz=q===0?q:q+16.5
  for(const dx of [-3.66,3.66])b.rod('steel',0xe7e3d8,P(w*.5+dx,zz,.32),P(w*.5+dx,zz,2.76),.075,.075,6)
  b.rod('steel',0xe7e3d8,P(w*.5-3.66,zz,2.76),P(w*.5+3.66,zz,2.76),.075,.075,6)
 }
 b.face('paving',[P(w+.45,-.3),P(w+2.4,-.3),P(w+2.4,d+.3),P(w+.45,d+.3)],0xd3cfc3)
}

export function* moderno(b,t,n,d){
 if(t?.id==='2_8'){
  const lotes=new Map((d?.[1]||[]).filter(p=>ids.has(p[0])).map(p=>[p[0],p]))
  for(const [i,id] of [1485571148,1545922706,373336873,585375484].entries()){pabellon(b,lotes.get(id),i,n===2);yield}
  if(n!==2)return
  jardinesCampus(b,476,1980,55,34)
  jardinesCampus(b,563,1978,15,15)
  jardinesCampus(b,601,1977,30,41)
  jardinesCampus(b,472,1916,49,11)
  jardinesCampus(b,556,1875,29,15)
  jardinesCampus(b,468,1977,6,39)
  jardinesCampus(b,543,1831,23,78)
  campo(b)
  jardinesCampus(b,532,1910,34,23)
  return
 }
 if(t?.id!=='3_8')return
 const lotes=new Map((d?.[1]||[]).filter(p=>ids.has(p[0])).map(p=>[p[0],p]))
 pabellon(b,lotes.get(790703538),0,n===2);yield
 pabellon(b,lotes.get(1290805128),1,n===2);yield
 if(n!==2)return
 jardinesCampus(b,647,1945,21,27)
 reja(b)
}
// Choque de la portada: setos y machones; por el centro y por la puerta de peatones del norte se pasa.
export function murosInstitucionales(id,poner){
 if(id!=='3_8')return
 const c=[680.9,1972.56],dir=[.1194,-.99284],a=Math.atan2(dir[1],dir[0]),en=(s,w,f)=>poner(c[0]+dir[0]*s,c[1]+dir[1]*s,w,f,a)
 for(let s=6.9;s<64;s+=5.71)en(s+2.855,5.71,.85)
 for(let s=9.6;s<52;s+=5.3)en(-s-2.65,5.3,.85)
 for(const s of [3.1,5.9,-3.1,-4.7])en(s,.95,.95)
}
