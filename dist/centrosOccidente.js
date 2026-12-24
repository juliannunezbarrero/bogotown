// Centros comerciales del occidente: Plaza Central, Multiplaza, El Edén, Mallplaza NQS y Tintal Plaza.
// Las plantas, los colores y los avisos están en centrosOccidenteDatos.js; los logos, en
// centrosOccidenteLogos.js.
import {area,horario} from './nacional.js'
import * as D from './centrosOccidenteDatos.js'
import * as M from './centrosOccidenteLogos.js'
import {cargarPagina} from './relieve.js'
const {hypot,cos,sin,round,max,min,abs,ceil,atan2,PI}=Math
const len=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
export function dentro(r,x,z){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}
 return d
}

// Los edificios cruzan celdas: se dibujan una vez, en la celda donde está su predio.
const porPredio=new Map(D.centros.map(c=>[c.id,c]))
export const celdasOccidente=[...new Set([...D.centros,...D.jardineras,...D.caminos].map(c=>c.celda))]
export const sustituye=(id,sector)=>porPredio.get(id)?.celda===sector
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
// Colisión: el primer piso que se ve, no el borde del voladizo.
export const huellasCentro=id=>porPredio.get(id)?.choque

// Bordillo de las jardineras: se rodea o se salta, no se atraviesa.
export function murosInstitucionales(id,poner){
 for(const j of D.jardineras)if(j.celda===id)j.p.forEach((a,i)=>{const q=j.p[(i+1)%j.p.length];poner((a[0]+q[0])/2,(a[1]+q[1])/2,len(a,q),.3,atan2(q[1]-a[1],q[0]-a[0]))})
}

// ---------- Caminos: la distancia s crece hacia la izquierda de quien mira la fachada desde afuera ----------
const {largo,en,desplaza}=D
export function tramo(c,s0,s1){
 const r=[en(c,s0)];let t=0
 for(let i=1;i<c.length;i++){t+=len(c[i-1],c[i]);if(t>s0+.05&&t<s1-.05)r.push(c[i])}
 r.push(en(c,s1));return r
}

// El relieve sube y baja varios metros alrededor de una manzana entera. Los pisos altos siguen el plano que mejor
// ajusta al terreno del borde; el primer piso se estira entre el andén de cada punto y ese plano.
function asiento(borde,altura,zocalo){
 const p=[];for(let i=0;i<borde.length;i++){const a=borde[i],q=borde[(i+1)%borde.length],m=max(1,round(len(a,q)/12));for(let j=0;j<m;j++)p.push([a[0]+(q[0]-a[0])*j/m,a[1]+(q[1]-a[1])*j/m])}
 const N=p.length,X=p.reduce((s,q)=>s+q[0],0)/N,Z=p.reduce((s,q)=>s+q[1],0)/N,h=p.map(q=>altura(...q)),H=h.reduce((s,v)=>s+v,0)/N
 let a=0,c=0,d=0,e=0,f=0;p.forEach(([x,z],i)=>{const u=x-X,v=z-Z,w=h[i]-H;a+=u*u;c+=u*v;d+=v*v;e+=u*w;f+=v*w})
 const D_=a*d-c*c||1,A=(e*d-f*c)/D_,B=(a*f-c*e)/D_,plano=(x,z)=>H+A*(x-X)+B*(z-Z)
 const sube=max(0,...p.map((q,i)=>h[i]-plano(...q)-zocalo*.22))
 return (x,z,y)=>{
  const t=altura(x,z),s=plano(x,z)+sube+.18
  return y>=zocalo?s+y-t:y<=0?.18+y:.18+(s+zocalo-t-.18)*y/zocalo
 }
}
function taller(b,altura,T,n,centro){
 const cota=asiento(centro.borde,altura,centro.zocalo),P=([x,z],h)=>[x,cota(x,z,h),z]
 function pared(A,B,h0,h1,c,m='solid',s=0){
  if(h1-h0<.01)return
  const l=len(A,B);if(l<.01)return
  b.face(m,[P(B,h0),P(A,h0),P(A,h1),P(B,h1)],c,[(s+l)*.5,h0*.5,s*.5,h0*.5,s*.5,h1*.5,(s+l)*.5,h1*.5])
 }
 function losa(p,h,c,m='solid',abajo=false){
  const H=typeof h==='function'?h:()=>h
  for(const f of T.ShapeUtils.triangulateShape(p.map(([x,z])=>new T.Vector2(x,z)),[])){
   const q=f.map(i=>p[i]);if((area(q)>0)!==abajo)q.reverse()
   b.face(m,q.map(t=>P(t,H(t))),c,q.flatMap(([x,z])=>[x*.5,z*.5]))
  }
 }
 // Cinta de fachada entre dos cotas, salida del camino; con tapas cuando el saliente se nota.
 function cinta(c,h0,h1,sal,col,m='solid',tapas=sal>.12&&n>0){
  const e=sal?desplaza(c,sal):c;let s=0
  for(let i=1;i<c.length;i++){
   pared(e[i-1],e[i],h0,h1,col,m,s);s+=len(c[i-1],c[i])
   if(tapas){b.face(m,[P(c[i-1],h0),P(e[i-1],h0),P(e[i],h0),P(c[i],h0)],col);b.face(m,[P(c[i],h1),P(e[i],h1),P(e[i-1],h1),P(c[i-1],h1)],col)}
  }
  if(tapas){const k=c.length-1;b.face(m,[P(e[0],h0),P(c[0],h0),P(c[0],h1),P(e[0],h1)],col);b.face(m,[P(c[k],h0),P(e[k],h0),P(e[k],h1),P(c[k],h1)],col)}
 }
 function prisma(p,h0,h1,c,techo=c,m='solid'){
  const q=horario(p);cinta([...q,q[0]],h0,h1,0,c,m);losa(q,h1,techo)
 }
 const rect=(c,f,l,w)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[c[0]+u*l/2*cos(f)-v*w/2*sin(f),c[1]+u*l/2*sin(f)+v*w/2*cos(f)])
 const rod=(a,q,h0,h1,r,c)=>b.rod('solid',c,P(a,h0),P(q,h1),r,r,n===2?8:5)
 // Panel plano sobre un camino: vidrios, avisos y puertas.
 const panel=(c,s0,s1,h0,h1,col,m='solid',sal=.05)=>cinta(tramo(c,s0,s1),h0,h1,sal,col,m,false)
 function montantes(c,s0,s1,h0,h1,paso,col,sal=.1,g=.05){
  const k=max(1,round((s1-s0)/paso))
  for(let i=0;i<=k;i++){const s=s0+(s1-s0)*i/k;pared(en(c,s-g,sal),en(c,s+g,sal),h0,h1,col)}
 }
 // s y h son el centro del aviso; alto, el de su caja h (los símbolos pueden pasarse).
 function logo(c,s,h,alto,L,sal=.12){
  if(!n&&alto<3)return
  const k=alto/L.h,paso=n===2?.014:.04
  for(const [col,capa,q] of M.triangulos(L,T,n===2)){
   const p=q.map(([x,w])=>P(en(c,s-(x-L.w/2)*k,sal+capa*paso),h+(L.h/2-w)*k))
   b.face('solid',[p[2],p[1],p[0]],col)
  }
 }
 return {b,n,P,pared,losa,cinta,prisma,rect,rod,panel,montantes,logo}
}

// ---------- Plaza Central ----------
// Piel de láminas de color en siete franjas que se cruzan en las entradas, sobre un primer piso retraído.
function* plazaCentral(k){
 const {n}=k,{piso,altos,paletas,frentes,ciegos,hondo,cubierta,salon,norte,lunas,copete}=D.plazaCentral,H=altos.at(-1)
 const saltos=[0,.34,.08,.22,.12,.5,.26]
 for(const f of frentes){
  const c=f.camino,L=largo(c),cortes=f.cortes
  for(let i=0;i<7;i++){
   const h1=altos[7-i],h0=altos[6-i]
   for(let j=0;j<cortes.length;j++){
    const desde=j?cortes[j].s+f.cruces[j-1][i]:0,hasta=j<cortes.length-1?cortes[j+1].s+f.cruces[j][i]:L
    // Las dos franjas de abajo se abren frente a cada puerta.
    const abiertas=i>4?f.puertas.map(([s,w])=>[s-w/2+(i-5)*1.6,s+w/2-(i-5)*2.4]):[]
    let ini=desde
    for(const [a,q] of [...abiertas.filter(([a,q])=>q>desde&&a<hasta),[hasta,hasta]]){
     const fin=min(hasta,max(ini,a))
     if(fin-ini>.3)k.cinta(tramo(c,ini,fin),h0,h1,saltos[i],paletas[cortes[j].color][i])
     ini=max(ini,q)
    }
   }
   yield
  }
  // Juntas de lámina, ranuras de ventilación y escamas.
  if(n===2)for(let i=0;i<7;i++){
   const h0=altos[6-i],h1=altos[7-i],m=max(1,round((h1-h0)/.72)),partes=[]
   let ini=0
   if(i>4)for(const [s,w] of f.puertas){partes.push([ini,s-w/2]);ini=s+w/2}
   partes.push([ini,L])
   for(let j=1;j<m;j++)for(const [a,q] of partes){const h=h0+(h1-h0)*j/m;k.panel(c,a,q,h-.018,h+.018,'#5d5a50','solid',saltos[i]+.02)}
   yield
  }
  if(n)for(const [s0,s1] of f.ranuras??[])for(let i=0,s=s0+2;s<s1-7;i++,s+=n===2?4.6:9){
   const h=altos[1]+1.2+(i*5%11)*.95,l=4+(i*3%4)*1.3
   k.panel(c,s,s+l,h,h+.34,'#24262a','solid',.62)
  }
  yield
  if(n===2)for(const [s0,s1] of f.escamas??[])for(let r=0;r<6;r++){
   const h=altos[4]+.4+r*.95
   for(let s=s0+(r%2)*.8;s<s1;s+=1.6)k.panel(c,s,s+.16,h,h+.42,'#8a6a2c','solid',.4)
   yield
  }
  // Sofito del voladizo y frente de vitrinas retraído.
  const g=desplaza(c,-hondo),G=largo(g),q=G/L
  for(let i=1;i<c.length;i++)k.b.face('solid',[k.P(g[i-1],piso),k.P(c[i-1],piso),k.P(c[i],piso),k.P(g[i],piso)],'#5b5a58')
  k.cinta(g,-1.2,piso,0,'#6f6a63');yield
  if(n)for(let s=2;s<G-6;s+=7.4){
   if([...f.puertas,...f.garajes??[]].some(([a,w])=>abs(a*q-s-3)<w/2+3.4))continue
   k.panel(g,s,s+6.2,.35,3.3,'#2f3a40','glass',.06);k.panel(g,s,s+6.2,3.35,3.95,(round(s/7.4)%3)?'#3b3d41':'#8d3a34','solid',.08)
   if(n===2)k.montantes(g,s,s+6.2,.35,3.3,2.06,'#23262a',.1,.04)
  }
  yield
  for(const [s,w] of f.garajes??[]){k.panel(g,s*q-w/2,s*q+w/2,0,3.4,'#202225','solid',.05);k.panel(g,s*q-w/2,s*q+w/2,3.4,3.9,'#e0b23c','solid',.08)}
  for(const [s,w] of f.puertas){
   const a=max(1,s*q-w/2),z=min(G-1,s*q+w/2),alto=altos[2]-.05
   k.panel(g,a,z,.05,alto,'#4d6068',n?'glass':'solid',.1)
   if(n){
    k.montantes(g,a,z,.05,alto,n===2?1.9:3.8,'#aeb4b6',.16,.05);for(const h of [2.7,4.6,6.4])k.panel(g,a,z,h,h+.12,'#aeb4b6','solid',.17)
    k.panel(g,s*q-3.4,s*q+3.4,.05,2.7,'#23292d','glass',.2);k.montantes(g,s*q-3.4,s*q+3.4,.05,2.7,1.7,'#d4d7d8',.24,.05)
   }
   yield
  }
  for(const [cual,s,h,a] of f.avisos){k.logo(c,s,h,a,M[cual],.62);yield}
 }
 for(const c of ciegos){k.cinta(c,-1.2,H-1.2,0,'#b9b5ab','cement');yield}
 // Terraza de parqueadero, salón con cubierta clara y el copete de madera de la punta.
 const h=H-1.15
 k.losa(cubierta,h,'#55585b');yield
 for(const f of frentes)k.cinta([...f.camino].reverse(),h,H,0,'#a7a49b')
 k.prisma(salon,h,H+2.6,'#8f999e','#d4d7d8');k.prisma(norte,h,H+1.4,'#c3c5c4','#d9dbda');yield
 if(n)for(const [x,z,f,l,w,c] of lunas){const a=H+(c==='#1d2b48'?1.35:2.55);k.prisma(k.rect([x,z],f,l,w),a,a+.5,c);yield}
 if(n===2)for(const [x,z,f,m] of D.plazaCentral.cupos){for(let i=0;i<=m;i++){const u=(i-m/2)*2.6;k.losa(k.rect([x+u*cos(f),z+u*sin(f)],f,.12,10),h+.03,'#c9b45a')}yield}
 const e=horario(copete),e2=[...e,e[0]]
 k.cinta(e2,H+2.4,H+3.5,0,'#3d4a50',n?'glass':'solid');k.cinta(e2,H+3.5,H+5,1.5,'#9a5a3a','solid',true);k.losa(e,H+4.9,'#c9c7c0');yield
}

// ---------- Multiplaza ----------
// Muros claros, faja de vidrio y una losa blanca curva que vuela sobre la plazoleta de la Boyacá.
function* multiplaza(k){
 const {n}=k,D_=D.multiplaza,H=D_.alto,c=D_.curva,L=largo(c),blanco='#e9e8e3',crema='#ddd6c8',vidrio='#3f5058',glass=n?'glass':'solid'
 const borde=[...D_.borde,D_.borde[0]]
 k.cinta(borde,-1.2,H,0,blanco);yield
 // Curva: faja de vidrio del tercer piso y losa volada.
 k.panel(c,0,L,8.6,12,vidrio,glass,.1)
 if(n)k.montantes(c,0,L,8.6,12,n===2?2.6:6,'#c9cdcd',.16,.05)
 k.cinta(c,8.35,8.62,.35,'#d3d1ca');yield
 const v=desplaza(c,4.4)
 k.cinta(c,12.1,13.7,4.4,'#f1f0ec','solid',true);if(!n)for(let i=1;i<c.length;i++)k.b.face('solid',[k.P(c[i],13.7),k.P(v[i],13.7),k.P(v[i-1],13.7),k.P(c[i-1],13.7)],'#f1f0ec')
 yield
 if(n===2)for(let s=4;s<L-2;s+=7.2){const a=en(c,s,.5);k.rod(a,a,8.6,12.1,.17,'#cfd2d2')}
 yield
 // Locales entre machones de piedra.
 for(const [a,q] of D_.locales){
  const m=round((q-a)/6.4),w=(q-a)/m
  k.panel(c,a,q,0,8.35,crema,'solid',.12)
  for(let i=0;i<m;i++){
   const s=a+i*w
   k.panel(c,s+1.1,s+w-.5,.2,3.9,'#2b3338',glass,.2);k.panel(c,s+1.1,s+w-.5,5,8,'#eceae4','solid',.2)
   if(n){k.cinta(tramo(c,s+.7,s+w-.1),4,4.3,1.5,'#46433f');k.cinta(tramo(c,s-.1,s+.95),0,8.35,.55,'#cfc4b2');if(n===2)k.montantes(c,s+1.1,s+w-.5,.2,3.9,1.6,'#8d9294',.26,.04)}
  }
  yield
 }
 function* puerta(c,s,w,alto){
  k.panel(c,s-w/2,s+w/2,.05,alto,'#4a5c64',glass,.22)
  if(n){k.montantes(c,s-w/2,s+w/2,.05,alto,n===2?1.75:3.5,'#c4c8c9',.28,.05);for(const h of [2.8,5.6])if(h<alto)k.panel(c,s-w/2,s+w/2,h,h+.12,'#c4c8c9','solid',.29)
   k.panel(c,s-3.2,s+3.2,.05,2.8,'#1f262a','glass',.32);k.montantes(c,s-3.2,s+3.2,.05,2.8,1.6,'#e0e2e2',.36,.05)}
  yield
 }
 yield* puerta(c,...D_.puerta,8.3)
 k.cinta(tramo(c,D_.puerta[0]-5,D_.puerta[0]+5),3.4,3.75,2.6,'#e6e5e0');yield
 for(const [q,s,h,a] of D_.avisos){k.logo(c,s,h,a,M[q],.14);yield}
 // Caja de la Calle 19A, con costillas y dos avisos.
 const {caja}=D_
 k.prisma(caja.p,0,caja.h,'#b8a999','#e2e1dc');yield
 k.cinta(tramo(caja.frente,12.5,53.5),8.6,caja.h-.7,1,'#efeee9','solid',n>0);k.logo(caja.frente,33,13.4,2.5,M.multiplazaOscuro,1.12)
 if(n)for(const s of [6,20.5,45,58])k.panel(caja.frente,s,s+.07,0,caja.h,'#8f8275');yield
 {const e=caja.lado,l=largo(e),m=n===2?18:n?9:1;for(let i=0;i<m;i++){const w=l/m;k.cinta(tramo(e,i*w+(n?.07:0),(i+1)*w-(n?.07:0)),0,caja.h-.2,n?.18+(i*5%3)*.12:.05,['#ecebe6','#e4e2dc','#ecebe6','#cbb89d'][i%4],'solid',n===2)}
  yield;k.logo(e,l/2,12.8,1.25,M.multiplazaOscuro,.56);yield}
 // Decathlon: portada de piedra, vitrina y faja de vidrio.
 {const e=D_.decathlon,l=largo(e);k.panel(e,3,l-3,10,12.4,vidrio,glass,.08);if(n)k.montantes(e,3,l-3,10,12.4,2.5,'#c9cdcd',.14,.05)
  k.panel(e,11.5,30.5,0,7.4,'#d6cbbb','solid',.3);k.panel(e,13.2,28.8,0,6,'#8c7868','solid',.36);k.panel(e,18.2,23.8,.05,3.4,'#2d363a',glass,.42);if(n)k.montantes(e,18.2,23.8,.05,3.4,1.4,'#d7dadb',.46,.04)
  yield;k.logo(e,21,8.7,1.7,M.decathlon,.34);yield}
 // Costado de Falabella y H&M, visible desde la Boyacá al sur.
 {const e=D_.sur;k.logo(e,14,8.6,1.7,M.falabellaGris,.12);k.logo(e,31,9,2.2,M.hym,.12);if(n)k.panel(e,2,8,0,4.2,'#39444a','glass',.08);yield}
 // Carrera 73: muro de paneles, puerta bajo marquesina y caja del Éxito con pantalla de lamas.
 {const e=D_.norte,l=largo(e);k.panel(e,0,l,0,H,crema,'solid',.06);if(n){for(let h=2;h<H;h+=1.9)k.panel(e,0,l,h,h+.05,'#b9b1a2','solid',.09);k.panel(e,7,14,0,10.6,'#dfe3e4','solid',.12);k.montantes(e,7,14,0,10.6,3.5,'#a9afb1',.16,.05)}
  yield;k.logo(e,38,9.4,2.2,M.hym,.14);yield
  yield* puerta(D_.entrada73,4.4,7,7.6)
  const a=[D_.acceso[0],D_.acceso[1],D_.entrada73[1]];k.panel(a,1,largo(a)-9.4,.1,9.4,'#5d6f76',glass,.1);if(n)k.montantes(a,1,largo(a)-9.4,.1,9.4,2.2,'#c4c8c9',.16,.05)
  k.cinta(a,9.6,11,2.2,'#f1f0ec','solid',true);yield}
 {const {p,h,frente}=D_.exito,l=largo(frente);k.prisma(p,H-.4,h,'#d9d9d4','#e6e6e2');k.panel(frente,8,l-6,8.2,h-.6,'#8f9086','solid',.35);if(n)k.montantes(frente,8,l-6,8.2,h-.6,n===2?.9:2.7,'#a9aaa0',.42,.09)
  yield;k.logo(frente,l-15,12.6,5,M.exito,.55);yield}
 // Cubierta.
 k.losa(D_.borde,H,'#d9d8d2');k.prisma(D_.cine,H-.1,17.2,'#d2d1cb','#e8e6e0');yield
 for(const [x,z,f,l,w] of D_.naves)k.prisma(k.rect([x,z],f,l,w),H-.1,H+1.5,'#cfcfc9','#ecebe6')
 yield
 if(n){for(const [x,z] of D_.lunas)k.prisma(k.rect([x,z],1.24,2.2,9),H-.05,H+1.8,'#2f5a50');yield;for(const [x,z,f,l,w] of D_.maquinas)k.prisma(k.rect([x,z],f,l,w),H-.05,H+1.9,'#8a8a84','#74746f');yield}
}

// ---------- El Edén ----------
// Zócalo café, listones de color y cajas de avisos; el primer piso de la Boyacá va detrás de columnas inclinadas.
function* elEden(k){
 const {n}=k,E=D.elEden,B=E.boyaca,L=largo(B),glass=n?'glass':'solid',cafe='#6d5546'
 // Listones verticales: de cerca, uno por uno; de lejos, paños del color medio.
 function* listones(c,s0,s1,h0,h1,col,sal=.1){
  const w=n===2?.82:n?3.2:12,m=max(1,round((s1-s0)/w)),p=(s1-s0)/m
  k.panel(c,s0,s1,h0,h1,'#54585a','solid',sal)
  for(let i=0;i<m;i++){
   const t=E.colores[col],q=t[(i*7+(i*i>>2)+round(h0))%t.length]
   k.panel(c,s0+i*p+(n===2?.09:0),s0+(i+1)*p-(n===2?.09:0),h0,h1,q,'solid',sal+.06+(n===2?(i%3)*.05:0))
   if(i%90===89)yield
  }
  yield
 }
 // Fachadas del río, de Ciudad Alsacia y de la Calle 12B: zócalo y listones.
 const muro=(c,h)=>k.cinta(c,-1.2,h,0,cafe)
 muro(E.rio,15.2);muro(E.alsacia,15.2);muro(E.calle12,15.2);k.cinta(tramo(B,E.galeria,L),-1.2,15.2,0,cafe);yield
 if(n===2)for(const c of [E.rio,E.alsacia,E.calle12])for(let h=.7;h<5.6;h+=1.1){k.panel(c,0,largo(c),h,h+.05,'#59443a','solid',.03);yield}
 const R=largo(E.rio),A=largo(E.alsacia),W=largo(E.calle12)
 // Esquina norte: marco oscuro con el nombre y Alkosto entre dos fajas de listones.
 yield* listones(E.rio,0,46,5.8,7,'oro',.7);k.cinta(tramo(E.rio,0,46),7,15.1,.25,'#4a3a32');k.cinta(tramo(E.rio,24.5,46),7.6,14.6,.45,'#efefec');yield* listones(E.rio,0,46,15.1,19,'oro',.7)
 k.logo(E.rio,14,11.2,2.4,M.elEden,.32);yield;k.logo(E.rio,32,11.2,4.2,M.alkosto,.5);yield
 yield* listones(E.rio,46,R-58,5.8,16.6,'oro');yield* listones(E.rio,R-58,R,6.6,14.6,'mezcla')
 yield* listones(E.alsacia,0,A*.52,6.6,14.6,'mezcla');yield* listones(E.alsacia,A*.52,A,6.6,14.6,'rojo')
 yield* listones(E.calle12,0,W*.6,6.6,14.6,'mezcla');yield* listones(E.calle12,W*.6,W,6.6,17,'rojo')
 k.logo(E.calle12,16,3.5,1.9,M.elEden,.12);yield
 // Penúltimo piso de vidrio en la esquina de la Calle 12B, y puertas de carros.
 k.panel(E.calle12,.5,26,14.8,18,'#46545b',glass,-.4);k.panel(E.alsacia,A-24,A-.5,14.8,18,'#46545b',glass,-.4)
 if(n){for(const [c,s,w] of [[E.alsacia,A*.42,9],[E.alsacia,A*.72,8],[E.rio,12,8]]){k.panel(c,s-w/2,s+w/2,0,4,'#1f2123','solid',.06);k.panel(c,s-w/2,s+w/2,4,4.5,'#2f6a50','solid',.1)}}
 yield
 // Boyacá: galería con vitrinas, puerta y muro de Jamar.
 const G=E.galeria,g=desplaza(tramo(B,0,G),-E.hondo),lg=largo(g)
 k.cinta(g,-1.2,7.4,0,'#8b8983');k.panel(g,1,37,0,7.2,'#b3262c','solid',.08)
 if(n){for(let i=0;i<4;i++){const s=3+i*9;k.b.face('solid',[k.P(en(g,s+9,.1),.1),k.P(en(g,s,.1),.1),k.P(en(g,s+5,.1),7.1)],i%2?'#9c2026':'#c5363a')}}
 k.logo(g,19,4.2,2.3,M.jamar,.16);yield
 k.panel(g,38,lg-1,.05,7.2,'#3f4d54',glass,.08)
 if(n){k.montantes(g,38,lg-1,.05,7.2,n===2?1.7:3.4,'#aab0b2',.14,.05);k.panel(g,38,lg-1,3.1,3.25,'#aab0b2','solid',.15)
  k.cinta(tramo(g,44.5,53.5),0,3.7,.9,'#e9e8e3');k.panel(g,45.3,52.7,.05,3.1,'#20272b','glass',.95);k.montantes(g,45.3,52.7,.05,3.1,1.85,'#d9dbdb',1,.05)}
 yield
 const techo=tramo(B,0,G),p=[...techo,...[...g].reverse()]
 k.losa(horario(p),7.4,'#3b3a39','solid',true)
 for(let s=5;s<G;s+=11){const a=en(B,s,-.7),q=en(B,s+(s%22<11?2.2:-2.2),-1.1);k.rod(a,q,-.6,7.4,.34,'#d8d6d0')}
 yield
 k.cinta(tramo(B,0,G),7.4,20.5,0,'#e8e7e3')
 yield* listones(B,0,36,7.4,9.4,'gris',.5);yield* listones(B,0,36,17,20.5,'gris',.5)
 k.cinta(tramo(B,7,35),10.6,15.8,.2,'#34383d');k.logo(B,21,13.2,4.6,M.viziona,.24);yield
 k.panel(B,36,52,7.4,20.5,'#5b55a0',glass,.12);if(n){k.montantes(B,36,52,7.4,20.5,2.2,'#d5d6dc',.18,.05);for(let h=9.4;h<20;h+=2)k.panel(B,36,52,h,h+.1,'#d5d6dc','solid',.19)}
 yield
 yield* listones(B,52,G,7.4,20.5,'rojo');k.cinta(tramo(B,G,99),7,15.2,.1,'#7c2a30');yield* listones(B,G,99,6,20.5,'rojo');yield* listones(B,99,L-28,5.8,17.4,'oro')
 k.cinta(tramo(B,74,97),11.5,22.6,1.7,'#e3e4e2','solid',true);if(n===2)k.montantes(B,74.5,96.5,11.6,22.5,1.1,'#cfd1d0',1.73,.05)
 k.logo(B,86.5,16.4,2.4,M.elEdenGris,1.82);yield
 yield* listones(B,L-28,L,5.8,7,'oro',.7);k.cinta(tramo(B,L-28,L),7,15.1,.45,'#efefec');yield* listones(B,L-28,L,15.1,19,'oro',.7)
 k.logo(B,L-22,11,3.4,M.alkosto,.5);yield
 // Cubiertas: salón de paños claros, cines y paneles solares.
 k.losa(E.borde,15.2,'#a09c94');yield
 k.prisma(E.salon,15.1,17.8,'#c3c5c4','#eceeed');yield
 for(const [p,h,c] of E.cajas){k.prisma(p,15.1,h,c,'#e4e4e0');yield}
 k.cinta(tramo(B,0,G+27).reverse(),15.1,20.5,.05,'#a9acab');yield
 if(n){for(const [x,z,f,l,w] of E.solares)k.prisma(k.rect([x,z],f,l,w),19,19.45,'#1d2b48');yield;for(const [x,z,f,l,w] of E.paneles)k.prisma(k.rect([x,z],f,l,w),17.75,18.05,'#8d929e');yield}
}

// Puerta de vidrio con su cancel.
function* cancel(k,c,s,w,alto,sal=.1){
 const {n}=k
 k.panel(c,s-w/2,s+w/2,.05,alto,'#4a5c64',n?'glass':'solid',sal)
 if(n){
  k.montantes(c,s-w/2,s+w/2,.05,alto,n===2?1.75:3.5,'#c4c8c9',sal+.06,.05);for(let h=2.8;h<alto-.6;h+=2.8)k.panel(c,s-w/2,s+w/2,h,h+.12,'#c4c8c9','solid',sal+.07)
  const m=min(w/2-.3,3);k.panel(c,s-m,s+m,.05,2.8,'#1f262a','glass',sal+.1);k.montantes(c,s-m,s+m,.05,2.8,1.5,'#e0e2e2',sal+.14,.05)
 }
 yield
}
// Bóveda de medio punto rebajado entre dos extremos.
function* boveda(k,a,q,w,h,alto,col){
 const l=len(a,q),u=(q[0]-a[0])/l,v=(q[1]-a[1])/l,m=k.n===2?8:4,t=i=>[cos(PI*i/m),sin(PI*i/m)],P=(p,i)=>{const [x,y]=t(i);return k.P([p[0]-v*w/2*x,p[1]+u*w/2*x],h+alto*y)}
 for(let i=0;i<m;i++){k.b.face('glass',[P(a,i),P(q,i),P(q,i+1),P(a,i+1)],col);if(i&&i<m-1)for(const [p,s] of [[a,1],[q,-1]])k.b.face('solid',s>0?[P(p,0),P(p,i),P(p,i+1)]:[P(p,i+1),P(p,i),P(p,0)],'#8b8f92');else if(i)for(const p of [a,q])k.b.face('solid',[P(p,0),P(p,i),P(p,i+1)],'#8b8f92')}
 if(k.n===2)for(let s=0;s<=l+.1;s+=l/round(l/8)){const p=[a[0]+u*s,a[1]+v*s];for(let i=0;i<m;i++){const A=P(p,i),B=P(p,i+1);A[1]+=.06;B[1]+=.06;k.b.rod('solid','#c5c9cb',A,B,.09,.09,4)}}
 yield
}

// ---------- Mallplaza NQS ----------
// Homecenter de lámina y vidrio bajo cubierta ondulada, portales grises, curva de vidrio con fajas vinotinto, torre y caja azul de IKEA.
function* mallplazaNQS(k){
 const {n}=k,Q=D.mallplazaNQS,H=Q.alto,glass=n?'glass':'solid',blanco='#dfdfda',lamina='#b4b7b8',gris='#77797b'
 k.cinta([...Q.borde,Q.borde[0]],-1.2,H,0,blanco);yield
 function* portal(c,s,w,alto){
  for(const d of [-1,1]){const a=s+d*(w/2+1.6);k.cinta(tramo(c,a-1.6,a+1.6),0,alto,1.5,'#9b9ea0','solid',true);if(n===2)for(let h=1.2;h<alto;h+=1.2)k.panel(c,a-1.6,a+1.6,h,h+.06,'#6f7274','solid',1.53)}
  k.cinta(tramo(c,s-w/2,s+w/2),alto-3.4,alto,1.5,'#a6a9ab','solid',true);yield
  yield* cancel(k,c,s,w,alto-3.5,.2);k.cinta(tramo(c,s-w/2,s+w/2),4,5.2,1,'#c23a4a','solid',true);yield
 }
 // Carrera 30: losa oscura, muro blanco con avisos, portal y volumen de vidrio.
 {const c=Q.cra30,L=largo(c)
  k.cinta(tramo(c,14,60),0,19,.12,'#e8e8e4');if(n){for(let h=3.1;h<19;h+=3.1)k.panel(c,14,60,h,h+.05,'#b4b4ae','solid',.15);for(let s=18;s<60;s+=5.2)k.panel(c,s,s+.05,0,19,'#b4b4ae','solid',.15)}yield
  k.panel(c,40,52,12.4,16.4,'#f2b81f','solid',.3);k.logo(c,46,14.4,3.4,M.exito,.34);k.panel(c,27,37,13,16.2,'#1f4fa6','solid',.3);k.logo(c,32,14.6,2,M.ikea,.34);yield
  yield* portal(c,68,10,20.6)
  k.panel(c,82,L-.3,1.4,21.4,'#5d8a94',glass,.12);if(n){for(let h=2.6;h<21;h+=n===2?1.55:3.1)k.panel(c,82,L-.3,h,h+.1,'#c6cfd1','solid',.18);k.montantes(c,82,L-.3,1.4,21.4,n===2?5:10,'#dfe4e5',.24,.09)}yield
  k.panel(c,96,140,6.6,12.2,'#2d84d2','solid',.34);k.logo(c,118,9.4,3.7,M.homecenter,.38);yield;k.logo(c,101,16.6,1.9,M.decathlon,.38);k.logo(c,116,16.6,1.7,M.hym,.38);yield}
 // Calle 22: lámina acanalada, avisos de Constructor y Homecenter, franja alta de vidrio y cubierta en ondas.
 k.prisma(Q.homecenter,H-.1,21.8,lamina,'#d5d9da');yield
 {const c=Q.calle22,L=largo(c);k.cinta(c,.8,22,.1,lamina)
  if(n===2)for(let h=1.4;h<16.4;h+=.75){k.panel(c,0,L,h,h+.05,'#8f9293','solid',.13);if(h>8)yield}
  if(n)k.montantes(c,4,L-3,.8,16.4,9.2,'#c9ccce',.3,.14)
  k.panel(c,10,L-2,16.6,21.6,'#3f6672',glass,.2);if(n){for(let h=17.6;h<21.4;h+=1)k.panel(c,10,L-2,h,h+.09,'#dfe4e5','solid',.26);k.montantes(c,10,L-2,16.6,21.6,9.2,'#dfe4e5',.3,.1)}yield
  k.cinta(tramo(c,55,99),9,16,.45,'#e6b622');k.cinta(tramo(c,10,55),9,16,.45,'#2d84d2');k.logo(c,33,12.5,4.6,M.homecenter,.48);yield;k.logo(c,77,12.4,4,M.constructor,.48);yield
  k.panel(c,64,74,0,6.4,'#1d1f22','solid',.34);k.panel(c,63,75,6.4,7.2,'#3a3b36','solid',.4);k.panel(c,68,74,6.5,7.1,'#e6b622','solid',.44)
  const m=n===2?72:n?36:12,at=(i,d,h)=>k.P(en(c,L*i/m,d),h),o=i=>23.2+.85*abs(sin(i/m*PI*9)),fondo=-31
  for(let i=0;i<m;i++){
   k.b.face('solid',[at(i+1,2.6,o(i+1)),at(i,2.6,o(i)),at(i,fondo,o(i)+1.6),at(i+1,fondo,o(i+1)+1.6)].reverse(),i%2?'#d7dcdf':'#e3e7e9')
   k.b.face('solid',[at(i+1,2.6,o(i+1)-.8),at(i,2.6,o(i)-.8),at(i,2.6,o(i)),at(i+1,2.6,o(i+1))],'#4c5357')
   k.b.face('solid',[at(i+1,.1,21.6),at(i,.1,21.6),at(i,2.6,o(i)-.8),at(i+1,2.6,o(i+1)-.8)],'#5d6569')
   if(i%24===23)yield
  }
  yield}
 // Parqueadero hacia la Carrera 27: pantalla de lamas y rampa redonda.
 k.prisma(Q.deck,H-.1,20.4,gris,'#4b4d50');yield
 for(const [c,a,z] of [[Q.patio,0,largo(Q.patio)],[Q.cra27,8,76]]){
  k.cinta(tramo(c,a,z),3.2,21.6,.35,gris,'solid',n>0);if(n)k.montantes(c,a+.3,z-.3,3.3,21.5,n===2?1:4,'#8f9294',.42,.07);if(n===2)for(let h=6.4;h<21;h+=3.1)k.panel(c,a,z,h,h+.07,'#5a5c5e','solid',.45);yield}
 {const [x,z,r]=Q.rampa,m=n===2?20:10,p=Array.from({length:m},(_,i)=>[x+r*cos(i*2*PI/m),z+r*sin(i*2*PI/m)]);k.prisma(p,H-.1,22,'#b6b8b7','#8d8f8e');k.prisma(p.map(q=>[x+(q[0]-x)*.4,z+(q[1]-z)*.4]),21.9,23,'#3b3c40');yield}
 {const c=Q.cra27,L=largo(c)
  k.panel(c,26,34,0,4,'#1d1f22','solid',.12);k.panel(c,25.6,34.4,4,4.7,'#3a3d44','solid',.46)
  k.cinta(tramo(c,76,98),0,20.4,.25,'#dedcd3');if(n){k.panel(c,81,93,9,12.6,'#5a5e61','solid',.3);for(let h=2;h<20;h+=2)k.panel(c,76,98,h,h+.05,'#b3b1a8','solid',.29)}yield
  k.panel(c,101,L-14,1.4,6.6,'#547780',glass,.1);k.panel(c,101,L-14,9.4,13.4,'#688890',glass,.1);if(n){for(let h=2;h<6.4;h+=n===2?.6:1.8)k.panel(c,101,L-14,h,h+.12,'#d6dadb','solid',.2);k.montantes(c,101,L-14,9.4,13.4,3.2,'#d6dadb',.16,.06)}yield}
 // Calle 19: esquina redonda, caja azul de IKEA, portal y muro curvo de avisos.
 k.prisma(Q.ikea,H-.1,19.4,blanco,'#e4e5e3');k.cinta(Q.esquina,0,20.8,.2,'#e6e6e2');if(n)for(let h=2.6;h<20;h+=2.6)k.panel(Q.esquina,0,largo(Q.esquina),h,h+.05,'#b4b4ae','solid',.23);yield
 {const c=Q.calle19
  k.cinta(tramo(c,2,60),3.4,19.4,.5,'#1f4fa6','solid',true)
  if(n){for(const [h,d] of [[5.6,0],[10.2,4],[15.6,0]])for(let s=5+d;s<(h>15?30:56);s+=9.4)k.panel(c,s,s+6.6,h,h+.95,'#17397c','solid',.55);if(n===2)for(let s=5;s<60;s+=2.9)k.panel(c,s,s+.05,3.5,19.3,'#1a4290','solid',.53)}yield
  k.logo(c,44,14.6,3.8,M.ikea,.62);yield;k.logo(c,65.6,11.4,1.8,M.ktronix,.14);yield
  yield* portal(c,78.4,9.4,20.2)
  if(n){for(let h=2.9;h<18;h+=2.9)k.panel(c,86,146,h,h+.05,'#b4b4ae','solid',.05)}k.logo(c,93,9.2,1.9,M.mallplaza,.14);yield
  k.logo(c,118,12.6,3.6,M.exito,.2);k.logo(c,118,8.4,2.1,M.decathlon,.2);yield}
 // Curva de oficinas.
 {const c=Q.curva,L=largo(c);k.cinta(c,H-.1,21,0,blanco)
  for(const [a,z,col] of [[2.4,5,'#4f7c84'],[5,7.2,'#8a4a4c'],[7.2,9.6,'#4f7c84'],[9.6,11.8,'#8a4a4c'],[11.8,19,'#5a8794']])k.panel(c,4,L,a,z,col,col==='#8a4a4c'?'solid':glass,.12)
  if(n){for(let h=2.4;h<19.2;h+=1.2)k.panel(c,4,L,h,h+.09,'#d9dddd','solid',.17);if(n===2)k.montantes(c,4,L,2.4,19,2.4,'#aebdc0',.15,.03)}
  k.cinta(c,19.4,21,1.3,'#d4d6d5','solid',true);yield
  const e=Q.calle30s,l=largo(e);k.cinta(e,0,20.6,.08,'#e3e4e1');if(n)for(let i=0;i<5;i++)k.panel(e,8+i*4,20+i*4,4.4+i*3.1,5.2+i*3.1,'#4c5b60','solid',.14);yield}
 // Cubierta general, bóvedas, domo, membranas y torre.
 k.losa(Q.borde,H,'#8d8e84');yield
 for(const [a,q,w] of Q.bovedas)yield* boveda(k,a,q,w,H,4.4,'#3a3450')
 {const [x,z,r,R]=Q.domo,g=(r,m)=>Array.from({length:m},(_,i)=>[x+r*cos((i+.5)*2*PI/m),z+r*sin((i+.5)*2*PI/m)]);k.prisma(g(R,8),H-.1,21.4,'#c9cbca','#d6d8d7');const p=g(r,12)
  k.prisma(p,21.3,22.6,'#a4a7a7');for(let i=0;i<12;i++)k.b.face('glass',[k.P(p[(i+1)%12],22.6),k.P(p[i],22.6),k.P([x,z],27.6)].reverse(),i%2?'#39434a':'#2f383f');yield}
 {const {a,b,n:m}=Q.carpas,t=(q,i)=>[q[0][0]+(q[1][0]-q[0][0])*i/m,q[0][1]+(q[1][1]-q[0][1])*i/m]
  for(let i=0;i<m;i++)for(const [u,v] of [[i,i+.5],[i+1,i+.5]]){const q=[k.P(t(a,u),H+1.6),k.P(t(b,u),H+1.6),k.P(t(b,v),H+5.4),k.P(t(a,v),H+5.4)];k.b.face('solid',u<v?q:q.reverse(),u<v?'#efece6':'#e2ded6')}
  yield}
 if(n===2)for(const [x,z,f,m] of Q.cupos){for(let i=0;i<=m;i++){const u=(i-m/2)*2.6;k.losa(k.rect([x+u*cos(f),z+u*sin(f)],f,.12,10),20.43,'#c9b45a')}yield}
 {const p=horario(Q.torre),c=[...p,p[0]],T_=53
  k.cinta(c,H-.1,T_,0,'#4f7f90',glass);for(let h=H+3.6;h<T_-1;h+=n?3.55:10.6)k.cinta(c,h,h+.75,.1,'#31535f','solid',false);yield
  if(n)k.montantes(c,0,largo(c)-.1,H,T_,n===2?2.4:6,'#9fb6bd',.16,.05);k.losa(p,T_-.6,'#7e8b86');k.cinta(c,T_,T_+.5,.6,'#cfd5d6','solid',true);yield
  const [x,z,f,l,w]=Q.losa,q=k.rect([x,z],f,l,w);k.prisma(q,0,46,'#2f4650','#6d7572');if(n){const e=[...horario(q),horario(q)[0]];for(let h=3;h<46;h+=n===2?1.75:3.5)k.cinta(e,h,h+.22,.14,'#55717b','solid',false)}yield}
}

// ---------- Tintal Plaza ----------
// Ladrillo a la vista con bandas de concreto, frente de vidrio hacia la plazoleta y escaleras abiertas en la Carrera 87A.
function* tintalPlaza(k){
 const {n}=k,Q=D.tintalPlaza,H=Q.alto,lad='#b0664a',LAD='ladrilloFoto',con='#a9aba4',glass=n?'glass':'solid'
 k.cinta([...Q.borde,Q.borde[0]],-1.2,H,0,lad,LAD);yield
 for(const [p,h,c] of Q.cuerpos){k.prisma(p,H-1.4,h,c==='#eef0ee'||c==='#d8d4c8'||c==='#e6e2d6'?'#cfcabd':lad,c,c==='#eef0ee'||c==='#d8d4c8'||c==='#e6e2d6'?'solid':LAD);yield}
 k.losa(Q.borde,H-.2,'#9a978e');yield
 const bandas=(c,a,z)=>{for(const [h,g,s] of [[1.3,.28,.12],[2.4,.28,.12],[3.5,.28,.12],[4.7,.6,.2]])k.cinta(tramo(c,a,z),h,h+g,s,con)}
 // Calle 6: bandas en los extremos, pilastras y portón metálico.
 {const c=Q.calle6,L=largo(c);bandas(c,.05,17);bandas(c,62,L);k.panel(c,17.5,28,0,4.6,'#b9bbb8','solid',.1);if(n===2)k.montantes(c,17.5,28,0,4.6,.7,'#979a97',.14,.04)
  for(const s of [34,42,50,58])k.cinta(tramo(c,s,s+1),3.6,H-.1,.3,'#a55d43',LAD,n>0);k.logo(c,3.4,7,2.5,M.tintalConcreto,.16);yield}
 // Carrera 87A: muro alto, ventanales, muelle de carga y dos escaleras de concreto.
 {const c=Q.cra87,L=largo(c);k.cinta(c,H-1,14.6,0,lad,LAD);bandas(c,2,44)
  for(const [a,z] of [[46,52],[53,56.5],[59,62],[62.8,68]])for(const h of [7.4,10.6]){k.panel(c,a,z,h,h+2.7,'#5d6b70',glass,.08);if(n)k.montantes(c,a,z,h,h+2.7,1.2,'#d8dad8',.13,.04)}
  yield
  k.panel(c,46,66,0,4.4,'#1c1e20','solid',.08);k.panel(c,46,66,4.4,5.2,'#2c7a4c','solid',.14);k.panel(c,55.6,56.6,0,4.4,con,'solid',.2)
  if(n)for(const [a,z] of [[10,11.6],[14,15],[19,20.6],[26,27.6]])k.panel(c,a,z,6,7.4,'#5d6b70','glass',.08)
  k.cinta(tramo(c,20,45),8.1,8.4,1.1,con,'solid',true);if(n)for(const h of [8.9,9.4])k.panel(c,20,45,h,h+.05,'#c9ccca','solid',1.08);yield
  for(const s of [4,70.5]){
   k.panel(c,s,s+6.4,0,12.6,'#8d8f89','solid',.06)
   for(let f=0;f<4;f++){const h=2.8+f*3;k.cinta(tramo(c,s,s+6.4),h-.35,h,1.7,con,'solid',true)
    if(n){const A=en(c,s+.6,1.2),B=en(c,s+5.8,1.2);k.rod(A,B,f%2?h:h-2.9,f%2?h-2.9:h,.16,'#c0c2bb');for(const g of n===2?[.35,.7,1.05]:[1.05])k.panel(c,s,s+6.4,h+g,h+g+.05,'#c9ccca','solid',1.68)}}
   k.cinta(tramo(c,s,s+6.4),12.6,13,1.9,con,'solid',true);yield}}
 // Calle 6A: Éxito y puerta bajo la marquesina.
 {const c=Q.norte,L=largo(c);k.cinta(c,H-1,10.8,0,lad,LAD);bandas(c,.05,L-1);k.logo(c,68.5,7.6,3.4,M.exito,.12);yield
  const q=Q.puertaNorte;k.cinta(q,H-1,10.8,0,lad,LAD);yield* cancel(k,q,7.6,4,4.2,.08);k.cinta(tramo(q,.3,largo(q)),4.6,4.9,2.2,'#c4c7c4','solid',true);k.panel(q,5.4,largo(q)-.2,5.2,7.6,'#5d6b70',glass,.08)
  const e=Q.esquinaE;bandas(e,.1,largo(e)-.1);yield}
 {const c=Q.servicio,L=largo(c);k.panel(c,4,12,0,3.6,'#1c1e20','solid',.08);k.panel(c,16,L-3,1,3.4,'#5d6b70',glass,.08);if(n)k.montantes(c,16,L-3,1,3.4,1.8,'#d8dad8',.13,.05);yield}
 // Frente de vidrio hacia la plazoleta.
 {const c=Q.vidrio,L=largo(c);k.cinta(c,.05,12.4,.1,'#6b8389',glass,false);if(n){k.montantes(c,.1,L-.1,.05,12.4,n===2?1.6:3.6,'#d5d9d8',.17,.05);for(let h=2.05;h<12.5;h+=n===2?2.05:4.1)k.panel(c,0,L,h,h+.1,'#d5d9d8','solid',.18)}yield
  k.panel(c,30,36,.05,2.8,'#1f262a',glass,.22);if(n)k.montantes(c,30,36,.05,2.8,1.5,'#eceeee',.27,.05);k.cinta(tramo(c,28,38),3.1,3.4,2.2,'#dfe1df','solid',true)
  const p=[...c,[-8456,8722],[-8440,8707]];k.losa(horario(p),12.4,'#ecebe6');k.cinta([[-8440,8707],c[0]],H-.5,12.4,0,'#cfcabd');k.cinta([c.at(-1),[-8456,8722],[-8440,8707]],H-.5,12.4,0,'#cfcabd');k.logo(c,38.4,9.4,3,M.tintal,.24);yield
  k.cinta(Q.pico,-1.2,H,0,lad,LAD);bandas(Q.pico,.1,largo(Q.pico));yield}
 if(n){for(const [x,z,f,l,w] of Q.lunas)k.prisma(k.rect([x,z],f,l,w),11.35,11.9,'#c9d2d2');yield;for(const [x,z,f,l,w] of Q.teja)k.prisma(k.rect([x,z],f,l,w),9.95,10.4,'#5a6066');yield}
}

// Adoquín rojo sobre el terreno, en tramos cortos.
function* camino(b,{w,p}){
 for(let i=1;i<p.length;i++){
  const l=len(p[i-1],p[i]),m=ceil(l/3.6)
  for(let j=0;j<m;j++)for(const [v,V,c] of [[-w/2,-w/6,'#b5604a'],[-w/6,w/6,'#a9553f'],[w/6,w/2,'#b5604a']]){const r=[p[i-1],p[i]],A=en(r,l*j/m,v),B=en(r,l*(j+1)/m,v),C=en(r,l*(j+1)/m,V),D_=en(r,l*j/m,V),q=[A,B,C,D_];if(area(q)>0)q.reverse();b.face('pavers',q.map(([x,z])=>[x,.2,z]),c,q.flatMap(([x,z])=>[(x%32)/2,(z%32)/2]))}
  yield
 }
}

// Jardinera: bordillo oscuro que sigue el terreno y arbustos adentro.
function* jardin(b,p,n){
 const q=horario(p),c=[...q,q[0]],f=desplaza(c,.14),g=desplaza(c,-.14),P=([x,z],h)=>[x,h,z]
 for(let i=1;i<c.length;i++){
  const m=ceil(len(c[i-1],c[i])/8),t=(r,j)=>[r[i-1][0]+(r[i][0]-r[i-1][0])*j/m,r[i-1][1]+(r[i][1]-r[i-1][1])*j/m]
  for(let j=0;j<m;j++){
   const a=t(f,j),d=t(f,j+1),e=t(g,j),h=t(g,j+1)
   b.face('solid',[P(d,-.1),P(a,-.1),P(a,.46),P(d,.46)],'#46474a')
   if(n){b.face('solid',[P(e,-.1),P(h,-.1),P(h,.46),P(e,.46)],'#46474a');b.face('solid',[P(e,.46),P(h,.46),P(d,.46),P(a,.46)],'#5a5b5d')}
  }
 }
 yield
 if(!n)return
 const r=desplaza(c,-.95),L=largo(r),paso=n===2?1.5:3.4
 for(let i=0,s=.7;s<L-.5;i++,s+=paso){
  const [x,z]=en(r,s),h=.42+(i*7%5)*.09
  if(!dentro(q,x,z))continue
  b.box('solid',['#5f7a43','#6f8a4a','#4f6b3b','#7c8f4c'][i*5%4],x,.12+h/2,z,1.1+(i%3)*.2,h,.8,i*1.7)
  if(i%12===11)yield
 }
}

const obras={plazaCentral,multiplaza,elEden,mallplazaNQS,tintalPlaza}
export function* dibujar(b,t,n,d,altura,T){
 for(const j of D.jardineras)if(j.celda===t.id)yield* jardin(b,j.p,n)
 for(const c of D.caminos)if(c.celda===t.id)yield* camino(b,c)
 for(const c of D.centros)if(c.celda===t.id&&d[1].some(([id])=>id===c.id)){
  yield* obras[c.obra](taller(b,altura,T,n,c))
 }
}
