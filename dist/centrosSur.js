// Centros comerciales del sur: Centro Mayor, Plaza de las Américas, Galerías, Ciudad Tunal y Paseo Villa del Río.
// Las plantas, los colores y los avisos están en centrosSurDatos.js; los logos, en centrosSurLogos.js.
import {area,horario} from './nacional.js'
import * as D from './centrosSurDatos.js'
import * as M from './centrosSurLogos.js'
import {cargarPagina} from './relieve.js'
import {cupo,registrarLote} from './cupos.js'
import {instanciarAutos} from './autosQuietos.js'
import {autoReal} from './autosReales.js'
const {hypot,cos,sin,round,max,min,ceil,floor,atan2}=Math
const len=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
export function dentro(r,x,z){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}
 return d
}

// Los edificios cruzan celdas: se dibujan una vez, en la celda donde está su predio.
const porPredio=new Map(D.centros.map(c=>[c.id,c])),ambiente=[...D.jardineras,...D.plazoletas,...D.fuentes,...D.parqueos,...D.monumentos]
export const celdasSur=[...new Set([...D.centros,...ambiente].map(c=>c.celda))]
export const sustituye=(id,sector)=>porPredio.get(id)?.celda===sector
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 await Promise.all([-1,0,1].flatMap(a=>[-1,0,1].map(b=>cargarPagina(i*256+a*180,j*256-115+b*180))))
}
export const huellasCentro=id=>porPredio.get(id)?.choque
// Bordillo de las jardineras: se rodea o se salta, no se atraviesa.
export function murosInstitucionales(id,poner){
 for(const j of D.jardineras)if(j.celda===id)j.p.forEach((a,i)=>{const q=j.p[(i+1)%j.p.length];poner((a[0]+q[0])/2,(a[1]+q[1])/2,len(a,q),.3,atan2(q[1]-a[1],q[0]-a[0]))})
 for(const o of D.postes)if(D.celdaDe(o)===id)poner(...o)
}
export function arboladoOnce(id,d){
 d[3]=d[3].filter(([x,z])=>!D.centros.some(c=>c.crece&&dentro(c.borde,x,z)))
}

// ---------- Caminos: la distancia s crece hacia la izquierda de quien mira la fachada desde afuera ----------
const {largo,en,desplaza}=D
export function tramo(c,s0,s1){
 const r=[en(c,s0)];let t=0
 for(let i=1;i<c.length;i++){t+=len(c[i-1],c[i]);if(t>s0+.05&&t<s1-.05)r.push(c[i])}
 r.push(en(c,s1));return r
}
// Los pisos altos siguen el plano que mejor ajusta al terreno del borde; el zócalo se estira entre el andén y ese plano.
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
 function prisma(p,h0,h1,c,techo=c,m='solid'){const q=horario(p);cinta([...q,q[0]],h0,h1,0,c,m);losa(q,h1,techo)}
 const rect=(c,f,l,w)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[c[0]+u*l/2*cos(f)-v*w/2*sin(f),c[1]+u*l/2*sin(f)+v*w/2*cos(f)])
 const rod=(a,q,h0,h1,r,c)=>b.rod('solid',c,P(a,h0),P(q,h1),r,r,n===2?8:5)
 const panel=(c,s0,s1,h0,h1,col,m='solid',sal=.05)=>cinta(tramo(c,s0,s1),h0,h1,sal,col,m,false)
 function montantes(c,s0,s1,h0,h1,paso,col,sal=.1,g=.05){
  const k=max(1,round((s1-s0)/paso))
  for(let i=0;i<=k;i++){const s=s0+(s1-s0)*i/k;pared(en(c,s-g,sal),en(c,s+g,sal),h0,h1,col)}
 }
 // Vidriera: paño y su retícula. pv y ph, pasos de montantes y travesaños.
 function vidriera(c,s0,s1,h0,h1,{pv=2,ph=2.4,col='#4f6068',marco='#c4c8c9',sal=.08}={}){
  panel(c,s0,s1,h0,h1,col,n?'glass':'solid',sal);if(!n)return
  const e=n===2?1:2.5;montantes(c,s0,s1,h0,h1,pv*e,marco,sal+.06,.05)
  for(let h=h0+ph*e;h<h1-.4;h+=ph*e)panel(c,s0,s1,h,h+.1,marco,'solid',sal+.07)
 }
 // Puerta de vidrio con su cancel.
 function cancel(c,s,w,alto=2.8,sal=.2){
  panel(c,s-w/2,s+w/2,.05,alto,'#1f262a',n?'glass':'solid',sal);if(n){montantes(c,s-w/2,s+w/2,.05,alto,1.5,'#dfe2e2',sal+.05,.05);panel(c,s-w/2,s+w/2,alto,alto+.14,'#dfe2e2','solid',sal+.06)}
 }
 // Franjas claras de ladrillo sobre el muro.
 function franjas(c,s0,s1,h0,h1,col='#d9b79d',paso=1.7,sal=.03){
  if(!n)return
  const e=n===2?paso:paso*2.4;for(let h=h0+e*.5;h<h1-.3;h+=e)panel(c,s0,s1,h,min(h1,h+e*.38),col,LAD,sal)
 }
 // s y h son el centro del aviso; alto, el de su caja h (los símbolos pueden pasarse).
 function logo(c,s,h,alto,L,sal=.12){
  if(!n&&alto<3)return
  if(s<0)s+=largo(c)
  const k=alto/L.h,paso=n===2?.014:.04
  for(const [col,capa,q] of M.triangulos(L,T,n===2)){
   const p=q.map(([x,w])=>P(en(c,s-(x-L.w/2)*k,sal+capa*paso),h+(L.h/2-w)*k))
   b.face('solid',[p[2],p[1],p[0]],col)
  }
 }
 // Cubierta a dos aguas entre dos extremos, con sus tímpanos.
 function tejado(a,q,w,h,alza,col,muro){
  if(!w)return
  const l=len(a,q),u=(q[0]-a[0])/l,v=(q[1]-a[1])/l,E=(p,s)=>[p[0]-v*w/2*s,p[1]+u*w/2*s]
  for(const s of [-1,1]){const f=[P(E(a,s),h),P(E(q,s),h),P(q,h+alza),P(a,h+alza)];b.face('solid',s<0?f.reverse():f,col)}
  b.face('solid',[P(E(a,-1),h),P(E(a,1),h),P(a,h+alza)],muro);b.face('solid',[P(E(q,1),h),P(E(q,-1),h),P(q,h+alza)],muro)
 }
 // Bóveda rebajada.
 function boveda(a,q,w,h,alza,col){
  const l=len(a,q),u=(q[0]-a[0])/l,v=(q[1]-a[1])/l,m=n===2?6:4,X=(p,i)=>{const t=Math.PI*i/m;return P([p[0]-v*w/2*cos(t),p[1]+u*w/2*cos(t)],h+alza*sin(t))}
  for(let i=0;i<m;i++){b.face('solid',[X(a,i),X(q,i),X(q,i+1),X(a,i+1)],col);if(i){b.face('solid',[X(a,0),X(a,i),X(a,i+1)],'#8f8b84');b.face('solid',[X(q,i+1),X(q,i),X(q,0)],'#8f8b84')}}
 }
 // Ventanas repetidas.
 function ventanas(c,s0,s1,h0,h1,paso,ancho,col='#46545b',sal=.06){for(let s=s0+paso/2;s<s1-ancho/2;s+=paso)panel(c,s-ancho/2,s+ancho/2,h0,h1,col,n?'glass':'solid',sal)}
 return {b,n,P,tejado,boveda,ventanas,pared,losa,cinta,prisma,rect,rod,panel,montantes,vidriera,cancel,franjas,logo}
}
const LAD='ladrilloFoto'

// ---------- Centro Mayor ----------
// Ladrillo a franjas, parqueadero de placas a la vista, entrada bajo una losa volada con torre de mosaico y cines en la punta sur.
function* centroMayor(k){
 const {n}=k,Q=D.centroMayor,H=Q.alto,lad=n?'#c0714f':'#c98a6c',con='#b4b1a9',cierra=p=>{const q=horario(p);return [...q,q[0]]}
 k.cinta(cierra(Q.borde),-1.2,H,0,lad,LAD);k.losa(horario(Q.borde),H,'#8f8f8c');yield
 const bloque=(p,h0,h,techo,paso=1.9)=>{const c=cierra(p);k.cinta(c,h0,h,0,lad,LAD);k.franjas(c,0,largo(c),h0,h-.8,'#d9b79d',paso);if(n)k.cinta(c,h-.35,h,.12,con,'solid',false);k.losa(horario(p),h,techo)}
 for(const c of [Q.cine,Q.fondoEasy,Q.poniente])k.franjas(c,0,largo(c),1.2,H);yield
 // Cubiertas blancas, membranas y claraboyas.
 for(const [p,h,c,t] of Q.cubiertas){k.prisma(p,H-.1,h,c,t);yield}
 for(const t of Q.membrana)k.losa(t,q=>13.4+1.8*sin(q[0]*.11+q[1]*.07),'#f0efec')
 if(n)for(const [x,z] of Q.conos){const m=n===2?8:5,g=i=>[x+5.5*cos(i*2*Math.PI/m),z+5.5*sin(i*2*Math.PI/m)];for(let i=0;i<m;i++)k.b.face('solid',[k.P(g(i+1),14.2),k.P(g(i),14.2),k.P([x,z],18)],i%2?'#f3f2ee':'#e6e5e2')}
 yield
 if(n)for(const [x,z,f,l,w,h] of Q.lunas)k.prisma(k.rect([x,z],f,l,w),h-.05,h+.5,'#3d4245','#2f373b');yield
 bloque(Q.cines,H-.1,30,'#d9d8d2');yield
 // Easy: zócalo de ladrillo con bodega abierta, franja de lámina y caja roja.
 {const c=Q.easy,L=largo(c);k.panel(c,0,L,5.4,H-.6,'#aeb3b6','solid',.14);if(n)for(let h=6.2;h<H-.8;h+=n===2?.8:2)k.panel(c,0,L,h,h+.05,'#8f9598','solid',.17)
  for(const [a,q] of [[8,26],[32,50]]){k.panel(c,a,q,.05,4.2,'#25282b','solid',.1);if(n)k.montantes(c,a,q,0,4.2,6,'#a0593f',.3,.45)}
  k.panel(c,28,31,.05,3,'#1f262a','solid',.12)
  k.cinta(tramo(c,L-22,L-4),5.2,14.4,.9,'#d2342c','solid',true);k.logo(c,L-13,9.8,7.6,M.easy,.96);k.cancel(c,L-13,8,3.2);yield
  if(n)for(const [x,z,f,l,w] of [[-2580,12096,1.1,22,14],[-2566,12120,1.1,18,10]])k.prisma(k.rect([x,z],f,l,w),H-.05,H+.4,'#22304a')}
 // Placas del parqueadero: antepechos de concreto y sombra entre pisos.
 {const c=cierra(Q.placa);k.cinta(c,H-.1,25.6,0,'#33363a');k.losa(horario(Q.placa),26.2,'#8b877c')
  for(let i=0,h=n?13.6:14;h<26;i++,h+=n?3.15:6.3)k.cinta(c,h,h+(n?1.15:2.6),.25,con,'solid',false)
  k.cinta([...c].reverse(),26.2,27.4,-.05,'#a5a299');k.cinta(c,25.4,27.4,.3,'#bdbab2','solid',false);yield
  if(n===2)for(const [x,z,f,m] of Q.cupos){for(let i=0;i<=m;i++){const u=(i-m/2)*2.6;k.losa(k.rect([x+u*cos(f),z+u*sin(f)],f,.12,10),26.24,'#d8d5cb')}yield}}
 // Compensar y Bodytech.
 bloque(Q.anexo,H-.1,25,'#8b877c');for(const c of [Q.quiebre,Q.compensar,Q.bodytech])k.franjas(c,0,largo(c),.8,H);yield
 {const c=Q.compensar,L=largo(c);k.panel(c,2,13.5,9.5,21.5,'#d5d6d4','solid',.3);k.logo(c,7.8,14.6,2.1,M.compensar,.34)
  if(n)for(const h of [17.4,20.6])k.panel(Q.quiebre,10,20,h,h+.9,'#3c454a','solid',.08);yield}
 {const c=Q.bodytech,L=largo(c);k.cinta(c,H,18.4,.3,lad,LAD);k.franjas(c,0,L,H,18.4,'#d9b79d',1.7,.34);k.panel(c,L*.36,L*.66,18.6,25,con,'solid',.4)
  k.cinta(tramo(c,3,17),6.4,12.6,.5,'#d9dbdb','solid',n>0);k.panel(c,3.5,16.5,6.9,12.1,'#8d9294','solid',.53);if(n===2)for(let h=7.2;h<12;h+=.4)k.panel(c,3.5,16.5,h,h+.12,'#6d7274','solid',.55)
  k.logo(c,10,9.6,1.9,M.bodytech,.6);k.panel(c,22,27,0,3,'#2a2d30','solid',.08);yield}
 // Marquesina de la Calle 38A Sur.
 {const c=Q.marquesina,L=largo(c);k.vidriera(c,.3,L-.3,.05,7,{pv:1.7,ph:3.2});k.cinta(c,7,8.8,1.4,'#c9cccc','solid',true);k.losa(horario(c),8.75,'#dfe0dd');k.cancel(c,7,6,2.9,.22);yield}
 // Caja de ladrillo sobre la entrada de carros, con el marco de avisos.
 {const c=Q.parqueadero,L=largo(c),ini=L-66,fin=L-18
  k.panel(c,0,L,.05,6.3,'#1d1f22','solid',.06);k.cinta(tramo(c,.5,L-.5),6.3,22,.7,lad,LAD,true);k.franjas(c,.5,L-.5,6.3,21.6,'#dcbba2',1.6,.74);yield
  if(n)for(let s=3,i=0;s<L-2;s+=6.4,i++)k.cinta(tramo(c,s,s+.7),0,6.3,.25,['#2e5da8','#d9772f','#3f9a4a','#b73a33','#e2b52e'][i%5],'solid',n===2)
  k.panel(c,2,L-20,5.4,6.2,'#e2b52e','solid',.62)
  k.cinta(tramo(c,ini,fin),10.4,18.6,1,'#e3e2de','solid',n>0);k.panel(c,ini+.5,fin-.5,10.9,18.1,'#26282b','solid',1.03);k.panel(c,ini+1,fin-1,11.4,17.6,'#9ba0a2','solid',1.05)
  if(n===2)for(let h=11.7;h<17.6;h+=.42)k.panel(c,ini+1,fin-1,h,h+.14,'#6f7577','solid',1.07);yield
  for(const [cual,s,h,a] of Q.lado){const w=M[cual].w*a/M[cual].h/2+.6;k.panel(c,L+s-w,L+s+w,11.5,17.5,{falabella:'#dbe6d6',easy:'#d2342c',exito:'#f4c01e'}[cual],'solid',1.1);k.logo(c,s,h,a,M[cual],1.13);yield}
  k.logo(c,L-23.5,19.7,1.9,M.centroMayor,.8);yield}
 // City Park: vidrio con remate de lámina y faja turquesa.
 {const c=Q.park,e=Q.parkLado,L=largo(c),l=largo(e);k.prisma([Q.park[0],Q.park[1],Q.parkLado[1],[-2729,11894]],H-.1,17.4,'#a9adaf','#ecebe5');k.franjas(c,0,6.6,.6,17)
  for(const [r,a,z] of [[c,6.6,L],[e,0,l]]){k.panel(r,a,z,0,4,'#6f6257','solid',.05);k.vidriera(r,a+.3,z-.3,.3,3.6,{pv:2.6,ph:9,sal:.12});k.panel(r,a,z,4,5.4,'#3fa39c','solid',.5);k.vidriera(r,a+.2,z-.2,5.4,14.2,{pv:1.6,ph:1.1,marco:'#8b9092'});k.cinta(tramo(r,a,z),14.2,17.4,.35,'#b4b8ba','solid',n>0)}
  k.logo(c,17,8.6,1.2,M.cityPark,.3);yield}
 // Torre de mosaico y piezas del mismo mosaico sobre la Autopista.
 const teja=['#1f3f93','#2c7f5a','#d8c140','#1f3f93','#4aa06a','#233a5e','#2f57ad','#8bb34a']
 function* mosaico(c,s0,s1,h1,desde=0){const w=n===2?2.4:n?3.6:6,a=n===2?.9:n?1.8:4;let j=0;for(let h=desde;h<h1-.1;h+=a,j++){for(let s=s0,i=0;s<s1-.2;s+=w,i++)k.panel(c,s,min(s1,s+w),h,min(h1,h+a),teja[(i*5+j*3+(i*j>>1)*7)%8],'solid',.08);if(j%8===7)yield}yield}
 k.prisma(Q.mosaico,0,19.5,'#22407f');yield;{const c=cierra(Q.mosaico);yield* mosaico(c,0,largo(c),19.5)}
 // Entrada: vidrio en curva, losa que sube hacia la punta y columnas inclinadas.
 const punta=[-2752,11838],cae=([x,z])=>20-4.6*min(1,max(0,((x-punta[0])*17+(z-punta[1])*35)/(1500))),bajo=q=>cae(q)-1.7
 {const A=Q.autopista,LA=largo(A)
  for(const [c,a,z] of [[Q.entrada,.05,largo(Q.entrada)],[A,LA-34,LA]]){
   k.vidriera(c,a,z,.05,H,{pv:2,ph:2.3});k.panel(c,a,z,4.4,5.6,'#3fa39c','solid',.4)
   const t=tramo(c,a,z);for(let i=1;i<t.length;i++)k.b.face(n?'glass':'solid',[k.P(t[i],H),k.P(t[i-1],H),k.P(t[i-1],bajo(t[i-1])),k.P(t[i],bajo(t[i]))],'#4f6068')
   yield
  }
  const p=horario(Q.alero);k.losa(p,cae,'#eceae4');k.losa(p,bajo,'#e6cdbd','solid',true)
  for(let i=0;i<p.length;i++){const a=p[i],q=p[(i+1)%p.length];k.b.face('solid',[k.P(q,bajo(q)),k.P(a,bajo(a)),k.P(a,cae(a)),k.P(q,cae(q))],'#b7bcbd')}yield
  for(const [c,s,d] of [[Q.entrada,3.4,1.6],[Q.entrada,11,1.7],[Q.entrada,19.5,1.7],[Q.entrada,28,1.7],[Q.entrada,36,1.4],[A,LA-9,1.5],[A,LA-19,1.5],[A,LA-29,1.5]]){const a=en(c,s,d),q=en(c,s,d+1);k.rod(a,q,0,bajo(q),.34,'#6b4032')}
  k.cancel(Q.entrada,18,9,3,.2);k.cinta(tramo(Q.entrada,12,24),3.2,3.5,1.5,'#dfe1df','solid',true);yield
  // Frente de la Autopista: zócalo de ladrillo, franja de persianas con avisos y dos piezas de mosaico.
  k.franjas(A,34,LA-34,9.6,H,'#c98058',1.1);k.cinta(tramo(A,42,LA-44),3,9.2,.4,'#ecebe7','solid',n>0);k.panel(A,42.5,LA-44.5,3.5,8.7,'#a6abad','solid',.43)
  if(n===2)for(let h=3.8;h<8.7;h+=.45)k.panel(A,42.5,LA-44.5,h,h+.14,'#777d80','solid',.45);yield
  for(const [cual,s,h,a] of Q.frente){const w=M[cual].w*a/M[cual].h/2+.7;k.panel(A,s-w,s+w,3.6,8.6,{falabella:'#dbe6d6',easy:'#d2342c',exito:'#f4c01e'}[cual]??'#4a4f53','solid',.48);k.logo(A,s,h,a,M[cual],.51);yield}
  for(const [a,z] of [[30,41],[LA-43,LA-35]]){k.prisma([en(A,a),en(A,z),en(A,z,-7),en(A,a,-7)],0,17.4,'#22407f');yield* mosaico(A,a,z,17.4)}
  if(n)for(const s of [48,96,110])k.panel(A,s,s+2.4,0,2.5,'#c9cbc8','solid',.06);yield
  // Esquina occidental: terrazas abiertas bajo un anillo blanco.
  const c=[...Q.curva.slice(0,-1),...tramo(A,0,30)],L=largo(c);k.vidriera(c,.2,L-.2,.05,12.4,{pv:2.4,ph:2.1});for(const h of [4.4,8.4]){k.cinta(c,h,h+.5,2.2,'#cfd0cc','solid',true);if(n)k.panel(c,0,L,h+1.3,h+1.4,'#9ea3a4','solid',2.1)}
  k.cinta(c,12.4,15.2,4,'#efeeea','solid',true);k.cinta([...c].reverse(),H,15.2,6,'#dedcd6','solid',true);k.losa(horario([...desplaza(c,4),...desplaza(c,-6).reverse()]),15.2,'#f3f2ed');for(let s=6;s<L;s+=9){const a=en(c,s,2);k.rod(a,a,0,12.4,.3,'#8d9294')}yield}
 // Punta sur: cortina metálica, puerta bajo losa blanca y cintas de ventanas hacia el canal.
 {const c=Q.metal,L=largo(c);k.panel(c,.4,L-.4,.2,24,'#777b7d','solid',.3);if(n===2)for(let h=.8;h<24;h+=.7)k.panel(c,.4,L-.4,h,h+.16,'#5b5f61','solid',.33);k.cinta(tramo(c,0,L),24,25.2,1.2,'#606466','solid',true);yield
  const e=Q.sur,l=largo(e);k.vidriera(e,2,l-1,.05,5.6,{pv:2,ph:2.8});k.cinta(e,6,8,3.2,'#e9e9e6','solid',true);k.panel(e,3,11,4.4,5.6,'#c3242b','solid',.3);k.cancel(e,14,8,2.9,.2);yield* mosaico(e,9,20,H+1.4,8)
  const w=Q.canal,W=largo(w);k.franjas(w,0,W,9.6,H,'#c98058',1.1);if(n)for(let s=6;s<W-8;s+=13)k.vidriera(w,s,s+9,7.2,8.8,{pv:1.5,ph:4});k.cinta(w,H,13.2,0,lad,LAD);yield
  k.franjas(Q.falabella,0,largo(Q.falabella),1,H,'#d9b79d',2.4);yield}
}

// ---------- Plaza de las Américas ----------
// Manzana hecha por partes: caja de láminas grises de Olímpica, rotonda de ladrillo, cuerpo color arena con marco de vidrio
// hacia Mundo Aventura y alas de ladrillo con teja.
const ARENA='#b39c80',TEJA='#8c3f34'
const anillo=p=>{const q=horario(p);return [...q,q[0]]}
// «Yo ♥ Plaza» en letras de bloque: cada tramo seguido de una fila es una caja.
const GLIFOS={Y:'10001 10001 01010 00100 00100 00100 00100',O:'01110 10001 10001 10001 10001 10001 01110','♥':'01010 11111 11111 11111 01110 00100 00000',P:'11110 10001 10001 11110 10000 10000 10000',L:'10000 10000 10000 10000 10000 10000 11111',A:'01110 10001 10001 11111 10001 10001 10001',Z:'11111 00001 00010 00100 01000 10000 11111'}
function letras(k,c,s0,sal){
 const px=.27,colores=['#d8307a','#2f9bb8','#cf2733','#7a3fa0','#2f9a4a','#e4702a','#c92f6e','#4c9e35']
 // Sobre la placa oscura que las sostiene; s decrece hacia la derecha de quien mira.
 k.panel(c,s0-13.9,s0+.3,0,.75,'#2c2e31','solid',sal+.3)
 let s=s0
 ;[...'YO♥PLAZA'].forEach((letra,i)=>{
  GLIFOS[letra].split(' ').forEach((fila,j)=>{
   for(const t of fila.matchAll(/1+/g)){
    const a=s-t.index*px,z=a-t[0].length*px,h=.75+(6-j)*px
    k.prisma([en(c,a,sal+.25),en(c,z,sal+.25),en(c,z,sal-.1),en(c,a,sal-.1)],h,h+px,colores[i])
   }
  })
  s-=1.72+(i===1||i===2?.3:0)
 })
}
function* americas(k){
 const {n}=k,Q=D.americas,H=Q.alto,lad='#b0603f',glass=n?'glass':'solid'
 k.cinta(anillo(Q.borde),-1.2,H,0,lad,LAD);k.losa(horario(Q.borde),H,'#8b8a86');yield
 for(const [p,h,c,t,m] of Q.cuerpos){k.prisma(p,H-.1,h,c,t,m);if(m||h>18)k.cinta(anillo(p),0,H,.04,h>18?ARENA:c,LAD);yield}
 for(const [p,h] of Q.atrios)k.prisma(p,H-.1,h,'#39464e','#222c36');yield
 for(const [a,q,w,c] of Q.naves)k.boveda(a,q,w,H+.2,2.6,c);for(const [a,q,w] of Q.tejas)k.tejado(a,q,w,H,2.4,TEJA,lad);yield
 // Carrera 71D: láminas grises que se oscurecen hacia el sur, avisos y puertas.
 {const c=Q.oeste,L=largo(c),w=n===2?3.05:6.1,a=n===2?1.25:2.5,F=round(13.7/a);k.cinta(c,5.8,19.5,.1,'#8c8e91')
  if(n)for(let j=0;j<F;j++){for(let s=0,i=0;s<L-.4;s+=w,i++){const v=(i*7+j*11+(i*j*3>>1))%10/10,t=1-s/L;if(v<t*.95)k.panel(c,s,min(L,s+w),5.8+j*a,5.8+(j+1)*a,v<t*.36?'#3b3c3f':v<t*.64?'#6d6f72':'#a4a6a8','solid',.14)}if(j%4===3)yield}
  k.panel(c,3,10.5,12,16,'#2b2c2e','solid',.4);k.logo(c,L-14,13.6,2.9,M.olimpica,.24);k.logo(c,L-6.6,10.6,1.3,M.panamericana,.24);yield
  k.panel(c,4,L-13,.3,3.4,'#23467c','solid',.08);if(n)for(let s=10;s<L-18;s+=15)k.logo(c,s,1.85,2,M.flecha,.1)
  for(const [s,z] of [[L-6.4,L-.8],[L-12,L-7.6]]){k.panel(c,s,z,.05,4.7,'#26292c',glass,.08);k.panel(c,s,z,3.7,4.1,'#d9d8d2','solid',.12);if(n)k.montantes(c,s,z,.05,3.7,1.4,'#8d9294',.13,.04)}
  yield}
 // Rotonda de ladrillo y puerta de la esquina.
 {const c=Q.rotonda,L=largo(c);k.ventanas(c,3,L-2,5.4,6.9,6.2,3);k.ventanas(c,8,L-20,1.2,3.4,12.4,4.4,'#8fa0a6');if(n)k.cinta(c,8.6,9.25,.35,'#8d5a42','solid',true)
  {const t=[...tramo(c,34,L),...Q.portal.slice(1,3)],e=desplaza(t,-1),f=desplaza(t,-9);k.cinta([...f].reverse(),H,H+1.5,0,lad,LAD);for(let i=1;i<t.length;i++)k.b.face('solid',[k.P(e[i],H+.05),k.P(e[i-1],H+.05),k.P(f[i-1],H+1.5),k.P(f[i],H+1.5)],TEJA)}yield
  const e=Q.portal,l=largo(e);k.cinta(e,0,8.2,.8,lad,LAD,true);k.vidriera(e,8,22,.05,5.4,{pv:2,ph:2.7,sal:.9,col:'#2c3438',marco:'#24262a'});k.cancel(e,15,6,2.8,1.02);k.logo(e,l-4,4.6,1.5,M.plazaAmericas,.95)
  // Marquesina oscura sobre columnas negras que se abren como árboles.
  k.cinta(tramo(e,3,l-1),6.3,6.9,5.2,'#3b2f27','solid',true)
  if(n){for(const x of [6,14,22,l-4]){const pie=en(e,x,5.2);k.rod(pie,pie,0,3.2,.16,'#1e2022');for(const [ds,d] of [[-1.8,5.6],[1.8,5.6],[0,3],[0,6]])k.rod(pie,en(e,x+ds,d),3.2,6.35,.09,'#1e2022')}
   for(const [a,z,h] of [[12,24,9.9],[17,l-2,10.6]]){k.rod(en(e,a,-3),en(e,z,-3),h,h,.55,'#c6ccd0');for(const x of [a,z])k.rod(en(e,x,-3),en(e,x,-3),9,h,.55,'#c6ccd0')}
   yield
   // Banderas y el letrero de colores de la plazoleta.
   for(const [x,color] of [[1,'#f2c62f'],[2.6,'#2a4a9c'],[4.2,'#c3282f']]){const pie=en(e,x,11);k.rod(pie,pie,0,9,.07,'#d5d8da');k.panel([en(e,x+1.1,11),en(e,x,11)],0,1.1,6.4,8.9,color,'solid',0)}
   letras(k,e,17.5,10);yield}}
 // Calle 3 Sur: placa gris con el nombre, marco volado de vidrio, rueda de chicago de adorno y cuerpo color arena.
 {const c=Q.norte,L=largo(c);k.panel(c,0,L,0,4.2,'#232528','solid',.12);for(const x of [12,19,26])k.panel(c,x,x+5,.2,3.6,'#dfe3e5','solid',.2);k.cinta(tramo(c,.1,8.4),4.2,16.6,.7,'#a7a8a9','solid',true);k.vidriera(c,1,7.6,5,11.6,{pv:2.2,ph:2.2,sal:.74});k.logo(c,4.2,14.2,3,M.plazaAmericas,.76)
  k.cinta(tramo(c,8.8,L-1),4.2,17.4,1.6,'#8f9193','solid',true);k.vidriera(c,9.8,L-2,5,16.6,{pv:1.7,ph:3.9,sal:1.64,col:'#6d8089',marco:'#3a3e41'});if(n)for(let s=3;s<L-2;s+=5.4)k.cinta(tramo(c,s,s+.7),0,4.2,.6,'#2f3133','solid',false);k.cancel(c,17,7,2.8,.2);yield
  // Valla roja sobre los ductos, a un costado de la fachada de ladrillo.
  const t=Q.torre,l=largo(t);if(n){for(let h=7;h<15.5;h+=1.6)k.rod(en(t,l-6.6,.5),en(t,l-.4,.5),h,h,.7,'#b9bfc3');k.panel(t,l-5.4,l-1.4,7.4,14.6,'#b9242b','solid',1.3);k.panel(t,l-5,l-1.8,10,12.4,'#e8e6e1','solid',1.36);k.ventanas(t,8,l-8,15.7,16.8,3.4,1.3);yield}k.cinta(t,0,17.6,.08,ARENA,LAD);k.losa(horario([...t,en(t,l,-9),en(t,0,-9)]),17.6,'#8f8c86')
  for(const [a,z] of [[3,11.5],[16,24.5]])k.vidriera(t,a,z,9,15,{pv:2.1,ph:2});k.ventanas(t,1,l-1,6.2,7.8,3.6,1.9);for(const [a,z] of [[1.5,5],[7,16],[18,27]])k.panel(t,a,z,.1,3.8,a<2?'#2b2e31':'#8fa3ac',glass,.1);yield
  const w=Q.ala;k.ventanas(w,3,largo(w)-2,8.5,11.5,7,4.6);k.ventanas(w,2,largo(w)-2,.6,3.4,7,5.2,'#8fa3ac');yield
  k.cinta(Q.rueda,0,16,.06,'#8f7d68',LAD);k.panel(Q.rueda,3,9,.1,3.4,'#2b2e31','solid',.1)
  // Rueda de chicago de frente a la calle: dos apoyos, aro, radios y cabinas.
  if(n){const r=Q.rueda,m=largo(r)/2,N=n===2?10:8,R=4.8,cy=10.6,pt=(a,d=R)=>[en(r,m+d*cos(a),1.4),cy+d*sin(a)]
   const [eje]=pt(0,0);for(const x of [-3,3])k.rod(en(r,m+x,1.4),eje,0,cy,.17,'#4a4d52')
   for(let i=0;i<N;i++){const a=i*2*Math.PI/N,[p,h]=pt(a),[q,g]=pt(a+2*Math.PI/N);k.rod(p,q,h,g,.09,'#5d6167');k.rod(eje,p,cy,h,.05,'#7b8086');k.rod(p,p,h-1.15,h-.55,.62,'#b5283a');k.rod(p,p,h-.55,h-.15,.66,'#3f8f3c')}
   yield}}
 // Calle 8 Sur: cuerpo color arena con el nombre y ala de ladrillo con teja.
 {const c=Q.esquina,L=largo(c);k.logo(c,9,9.6,2.6,M.plazaAmericas,.14);k.panel(c,L-7,L-2,1,6.4,'#d2473a','solid',.12);k.vidriera(Q.oriente,6,20,6,10.6,{pv:2.2,ph:2.3});k.ventanas(Q.oriente,24,48,1,3.6,8,5)
  const t=Q.teja,l=largo(t);k.ventanas(t,3,l-10,5.6,7.2,8,3.2);k.ventanas(t,3,l-12,.9,3.2,12,3);k.panel(t,l-13,l-2,1,4,'#39444a',glass,.08);k.panel(t,l-13,l-2,4,4.7,'#e2a91f','solid',.2);yield
  k.ventanas(Q.salida,2,largo(Q.salida)-2,5.4,7,7,3)}
 yield
}
function* patioAmericas(k){
 const Q=D.patioAmericas,c=anillo(Q.borde),L=largo(c)
 k.cinta(c,-1.2,9.4,0,'#b0603f',LAD);k.losa(horario(Q.borde),9.4,'#7f7c76');yield
 if(k.n){k.ventanas(c,2,L-2,5.6,7.2,6,2.8);yield}
 for(const [a,q,w] of Q.tejas)k.tejado(a,q,w,9.4,2.4,'#b5603c','#b0603f');yield
}
function* cineAmericas(k){
 const Q=D.cineAmericas,c=Q.oeste,L=largo(c),B=anillo(Q.borde)
 k.cinta(B,-1.2,12.4,0,'#b86a4c',LAD);k.losa(horario(Q.borde),12.4,'#8f918e');yield
 const p=[en(c,6),en(c,34),en(c,34,-50),en(c,6,-50)];k.prisma(p,0,15.6,'#83847c','#8f918e');k.panel(c,6,34,0,15.6,'#83847c','solid',.12);yield
 k.logo(c,13,12,4.6,M.cineColombia,.2);k.logo(c,L-22,8,3.8,M.cineColombia,.12);k.panel(c,40,56,.1,4.4,'#39444a',k.n?'glass':'solid',.1);if(k.n)k.montantes(c,40,56,.1,4.4,2,'#a9adae',.15,.05);k.cinta(tramo(c,38,58),4.5,5,1.4,'#8f9190','solid',true);yield
 if(k.n)for(const [x,z] of [[-5372,9968],[-5356,9976]])k.prisma(k.rect([x,z],1.19,26,5),12.3,13.6,'#5b6064','#3c4146');yield
}
function* almacenAmericas(k){
 const Q=D.almacenAmericas,{n}=k;k.cinta(anillo(Q.borde),-1.2,11.6,0,'#c3bfb4');k.losa(horario(Q.borde),11.6,'#eeece5');yield
 const c=Q.norte,L=largo(c);k.panel(c,1,L-1,.1,4.2,'#46545b',n?'glass':'solid',.08);if(n)k.montantes(c,1,L-1,.1,4.2,4.2,'#8f9294',.14,.09);k.cinta(tramo(c,.5,L-.5),4.6,5.1,1.2,'#8f9190','solid',true);k.panel(Q.oeste,4,18,.1,4.4,'#33383b','solid',.08);yield
 if(n)for(let i=0;i<9;i++)k.prisma(k.rect([-5430+i*9.4,9896-i*3.6],1.19,48,.5),11.55,11.8,'#c2bfb6');yield
}
function* imaxAmericas(k){
 const Q=D.imaxAmericas,c=Q.norte,L=largo(c);k.cinta(anillo(Q.borde),-1.2,15.4,0,'#d8d3c6');k.losa(horario(Q.borde),15.4,'#ece8dc');k.cinta(c,.1,15.4,.1,ARENA,LAD);k.vidriera(c,3,L-3,.1,4.4,{pv:2.3,ph:2.2});k.vidriera(c,6,L-6,8,13,{pv:2.3,ph:2.5});yield
}
// Garaje de placas con malla oscura y riostras.
function* garajeAmericas(k){
 const Q=D.garajeAmericas,{n}=k,H=20,c=Q.calle,L=largo(c),B=anillo(Q.borde)
 k.cinta(B,-1.2,H,0,'#2a2b2d');k.losa(horario(Q.borde),H-.9,'#4a4b4d');k.cinta([...B].reverse(),H-.9,H,0,'#77736a');yield
 for(let i=0,h=3.6;h<H;i++,h+=n?3.3:6.6){k.cinta(B,h,h+(n?1.15:2.4),.12,'#8a857a','solid',false);if(n)yield}
 if(n){for(const f of [c,Q.lado]){const l=largo(f);k.montantes(f,.2,l-.2,3.4,22,n===2?3.2:6.4,'#26282a',.6,.06);if(n===2){for(let h=5;h<22;h+=3.3)k.panel(f,0,l,h,h+.07,'#2c2e30','solid',.6);for(let s=0;s<l-13;s+=13)for(const [h0,h1] of [[4,12],[20,12]])k.rod(en(f,s,.62),en(f,s+13,.62),h0,h1,.06,'#26282a')}yield}}
 // Entrada de carros con sus dos letreros de canto verde.
 k.panel(c,1.5,27,.05,3.5,'#141517','solid',.2);k.cinta(tramo(c,1,28),3.5,4.6,.5,'#9a968c','solid',n>0)
 for(const [s,w,l] of [[9,11,'entrada'],[21.5,6.5,'salida']]){k.panel(c,s-w/2,s+w/2,3.9,5.5,'#232426','solid',.72);k.panel(c,s-w/2,s+w/2,5.5,5.72,'#2f9a4a','solid',.74);k.logo(c,s,4.7,.95,M[l],.76)}
 yield
}
function* vidrioAmericas(k){
 const Q=D.vidrioAmericas,c=Q.calle,L=largo(c),B=anillo(Q.borde),{n}=k
 k.cinta(B,-1.2,15.6,0,ARENA,LAD);k.losa(horario(Q.borde),15.6,'#3a3d40');k.cinta(tramo(c,L-13,L),0,18.4,.5,ARENA,LAD,true);k.prisma([en(c,L-13,.4),en(c,L,.4),en(c,L,-7),en(c,L-13,-7)],15.5,18.4,ARENA,'#8f8c86',LAD);yield
 k.vidriera(c,1,L-14,4.4,14.2,{pv:3.3,ph:3.2,col:'#7d949c',marco:'#2f3234'});k.vidriera(c,1,L-14,.1,4,{pv:3.3,ph:9,marco:'#2f3234'});k.panel(c,16,22,.6,3.6,'#c02d4a','solid',.2);yield
}

// ---------- Galerías ----------
// Paneles blancos horizontales sobre vitrinas negras y remate de lámina gris con filo rojo.
function* galerias(k){
 const {n}=k,Q=D.galerias,H=12,B=anillo(Q.borde),blanco='#e3e2de'
 k.cinta(B,-1.2,H,0,blanco);k.losa(horario(Q.borde),14.6,'#5f6469');k.cinta(B,H,15.2,-.05,'#53565c');k.cinta([...B].reverse(),14.6,15.2,.1,'#6b6f74');yield
 for(const c of [Q.norte,Q.oeste]){
  const L=largo(c);if(n===2)for(let h=4.95;h<H;h+=.82)k.panel(c,0,L,h,h+.04,'#b5b4b0','solid',.03)
  k.panel(c,0,L,.05,4.1,'#22262a',n?'glass':'solid',.05);if(n)k.montantes(c,0,L,.05,4.1,n===2?3:6,'#4a4e52',.1,.08);k.cinta(c,4.1,4.3,.35,'#d4d3cf','solid',n>0)
  k.ventanas(c,4,L-3,7.4,9.1,3.5,3,'#3d474d');k.panel(c,0,L,15,15.3,'#b8272d','solid',.06);if(n)k.montantes(c,0,L,H,15,7,'#3f4247',.03,.04);yield
 }
 k.logo(Q.norte,6.4,5.9,2.4,M.cineAzul,.12);k.logo(Q.norte,14,5.7,2.5,M.d1,.14);k.logo(Q.norte,26.4,5.5,1.9,M.galerias,.12);k.logo(Q.oeste,33,6.6,2.3,M.galerias,.12);yield
 k.cancel(Q.norte,3.4,4,2.8,.14);k.cancel(Q.norte,24,6,2.8,.14)
 for(const [p,h,c] of Q.cajas)k.prisma(p,14.5,h,'#b9b3b1',c);const [x,z,r]=Q.linterna,g=(i,q)=>[x+q*cos(i*Math.PI/3),z+q*sin(i*Math.PI/3)]
 for(let i=0;i<6;i++)k.b.face('solid',[k.P(g(i+1,r),14.6),k.P(g(i,r),14.6),k.P([x,z],19)],i%2?'#8f979c':'#d9dcdd');yield
}
// Falabella: tableros en cinco verdes con el nombre sobre fondo claro.
function* falabellaGalerias(k){
 const {n}=k,Q=D.falabellaGalerias,B=anillo(Q.borde),c=Q.sur,L=largo(c),v=['#2f7d4f','#4f9a6a','#8cc9a0','#b4dcc0','#e3ebe4']
 k.cinta(B,-1.2,10.8,0,'#d6d8d4');k.losa(horario(Q.borde),10.8,'#4a5552');yield
 for(const [e,a,z,d] of [[c,0,L,.5],[Q.oriente,largo(Q.oriente)-16,largo(Q.oriente),.1]]){
  k.cinta(tramo(e,a,z),3.5,11,d,'#6fb088','solid',n>0);const w=n===2?4.4:8.8,f=n===2?.834:2.5;let j=0
  if(n)for(let h=3.5;h<10.9;h+=f,j++)for(let s=a-(j%2)*w/2,i=0;s<z;s+=w,i++){const q=v[(i*3+j*7+(i*j>>1))%5];if(min(z,s+w)-max(a,s)>.1)k.panel(e,max(a,s),min(z,s+w),h,min(11,h+f),q,'solid',d+.03)}
  yield
 }
 k.panel(c,18,38,4.4,10,'#e9ece8','solid',.56);k.logo(c,28,7.2,2.4,M.falabellaGris,.62);{const e=Q.oriente,l=largo(e);k.panel(e,l-15.4,l-5,5.2,9.8,'#e9ece8','solid',.16);k.logo(e,l-10.2,7.6,1.5,M.falabellaGris,.2)}yield
 k.panel(c,23,33,.05,3.4,'#33403a','solid',.08);k.cancel(c,28,7,2.8,.14);for(const s of [8,15,41,47])k.panel(c,s-2.8,s+2.8,.7,3,s%2?'#5f8f2f':'#3f5a3a',n?'glass':'solid',.08);yield
}
function* parqueoGalerias(k){
 const Q=D.parqueoGalerias,{n}=k,B=anillo(Q.borde);k.cinta(B,-1.2,6.6,0,'#2b2d2f');k.losa(horario(Q.borde),6.6,'#a19c90');yield
 for(const h of [3,6.2]){k.cinta(B,h,h+1.1,.25,'#dcdcd7','solid',n>0);if(n)k.cinta(B,h+1.6,h+1.7,.2,'#e9e9e5','solid',false)}k.cinta([...B].reverse(),6.6,7.3,.05,'#cfcfca');yield
 if(n){const L=largo(B);for(let s=2;s<L;s+=n===2?6:12)k.cinta(tramo(B,s,s+.5),-.2,3,.15,'#c9c8c2','solid',false)}yield
}
function* carullaGalerias(k){
 const Q=D.carullaGalerias,{n}=k,B=anillo(Q.borde),c=Q.sur,L=largo(c),lad='#a5573c';k.cinta(B,-1.2,6,0,lad,LAD);k.losa(horario(Q.borde),6,'#a9a69e');k.franjas(Q.oeste,0,largo(Q.oeste),1,5.6,'#d2cdc4',2.6);yield
 const [a,q,w]=Q.nave;k.boveda(a,q,w,6,4.6,'#e6e7e3');k.cinta(c,4.2,5.6,.9,'#a3cf3a','solid',true);k.vidriera(c,3,L-9,.1,4,{pv:2.4,ph:2.8});k.cancel(c,14,5,2.8,.2);k.ventanas(Q.oeste,4,largo(Q.oeste)-4,3.6,5,8,4);yield
}
// Plaza 54: base blanca, tambor de placas y losa oscura con el nombre.
function* plaza54(k){
 const {n}=k,Q=D.plaza54,B=anillo(Q.borde),blanco='#e8e7e3',c=Q.oriente,L=largo(c)
 k.cinta(B,-1.2,7.4,0,blanco);k.losa(horario(Q.borde),7.4,'#a3a19b');for(const e of [c,Q.norte]){const l=largo(e);k.panel(e,0,l,.05,4,'#2b2f33',n?'glass':'solid',.05);if(n)k.montantes(e,0,l,.05,4,4.6,'#17191b',.12,.35);k.cinta(e,4,4.25,.5,'#d2d1cc','solid',n>0);k.cinta(e,7.4,8.3,.03,'#4a4f54','solid',false)}yield
 k.panel(c,28,L-2,3.2,4,'#a58f76','solid',1.4);k.cancel(c,14,5,2.8,.16);k.cancel(Q.norte,50,5,2.8,.16)
 const placas=(p,h,m)=>{const e=anillo(p);k.cinta(e,7.3,h,0,blanco);k.losa(horario(p),h,'#efeee9');if(n)for(let y=9.6;y<h-2.4;y+=2.95)m(e,y)}
 for(const p of Q.alas){placas(p,20.4,(e,y)=>{for(let i=1;i<e.length;i++){const l=len(e[i-1],e[i]);if(l>9)k.panel([e[i-1],e[i]],1.4,l-1.4,y,y+1.3,'#26282b','solid',.04)}});yield}
 k.prisma(Q.losa,7.3,23,'#4c5157','#5f6469');k.logo([Q.losa[1],Q.losa[2]],4.9,15.4,3.6,M.plaza54,.1);yield
 const [x,z,r]=Q.tambor,m=n===2?24:n?16:10,p=horario(Array.from({length:m},(_,i)=>[x+r*cos(i*2*Math.PI/m),z+r*sin(i*2*Math.PI/m)]));placas(p,24.4,(e,y)=>{const l=largo(e),w=l/8;if(y<20)for(let i=0;i<8;i++)k.panel(e,i*w+.55,(i+1)*w-.55,y+.8,y+2.2,'#26282b','solid',.05)});yield
 // El letrero mira a la esquina de la Carrera 24.
 {const e=anillo(p),l=largo(e);let s=0,d=1e9;for(let q=0;q<l;q+=.5){const a=en(e,q),t=hypot(a[0]+352,a[1]-4425);if(t<d){d=t;s=q}}if(n){const f=[];for(let q=0;q<=20;q++)f.push(en(e,(s-9+q*.9+l)%l));k.logo(f,9,22.9,1.7,M.bodytechLetras,.12)}}yield
}

// ---------- Ciudad Tunal ----------
// Dos pisos de ladrillo con cuerpos blancos de trazos azules, linternas de vidrio y el Éxito amarillo sobre la entrada de carros.
function* ciudadTunal(k){
 const {n}=k,Q=D.ciudadTunal,H=8.4,B=anillo(Q.borde),lad='#a9583c',blanco='#e6e5e1',glass=n?'glass':'solid'
 k.cinta(B,-1.2,H,0,lad,LAD);k.losa(horario(Q.borde),H,'#6b6158');yield
 // Trazos azules quebrados, como un plano de rutas.
 const trazos=(c,a,z,sal)=>{if(n)for(let s=a+2,i=0;s<z-4;s+=9,i++)for(const [u,v,U,V] of i%2?[[0,7.8,2,6.2],[2,6.2,2.2,2.6]]:[[2.4,5.4,.6,3.8],[.6,3.8,.6,.6]])k.rod(en(c,s+u,sal),en(c,s+U,sal),v,V,.05,'#2a5cad')}
 function* blancos(c,a,z,vanos){k.cinta(tramo(c,a,z),-.4,7.9,.7,blanco,'solid',true);if(n===2)for(let h=1.9;h<7.8;h+=1.9)k.panel(c,a,z,h,h+.04,'#bdbcb8','solid',.72)
  for(const h of vanos){k.ventanas(c,a+1,z-1,h,h+1.9,3.6,2.1,'#39444a',.74)}yield;trazos(c,a,z,.8);yield}
 {const c=Q.plaza,L=largo(c);for(const [a,z] of [[17.5,33],[37,52],[57,72],[76,88],[91,L-3]])yield* blancos(c,a,z,[.9,4.6]);k.panel(c,52.4,56.6,.05,7.4,'#46545b',glass,.1);k.cancel(c,54.5,4,2.8,.2)}
 {const c=Q.oriente,L=largo(c);yield* blancos(c,10,L-1,[2]);if(n)for(const [s,q] of [[14,'#2b4f9a'],[20,'#2b4f9a'],[26,'#b3262c']])k.panel(c,s,min(L-1.4,s+4),4.6,5.8,q,'solid',.76);k.cancel(c,7,4,2.8,.1)}
 {const c=Q.blanco,L=largo(c);yield* blancos(c,.4,L-9,[.7,4.6]);k.ventanas(Q.avenida,12,largo(Q.avenida)-12,5.4,6.8,11,2.6);k.panel(Q.avenida,6,15,3.6,6.4,'#26305a','solid',.2)}
 {const c=Q.poniente,L=largo(c);k.logo(c,18,5.2,1.6,M.ciudadTunal,.14);k.ventanas(c,24,L-3,5,6,6,1.1);yield
  const e=Q.puertaSur,l=largo(e);k.cinta(tramo(e,5,22.6),0,9.4,.4,lad,LAD,true);k.vidriera(e,8,18,.05,3.4,{pv:2,ph:2.8,sal:.5});k.logo(e,12.5,5.4,1.5,M.ciudadTunal,.5);k.vidriera(e,23,l-1,.4,11,{pv:1.4,ph:1.6,sal:1.2,marco:'#5b5f62'});yield}
 // Éxito.
 {const p=Q.exito,e=anillo(p),c=Q.amarillo,L=largo(c);k.cinta(e,4.4,13.6,0,'#d9d6cc');k.losa(horario(p),13.6,'#efede4');k.losa(horario(p),4.4,'#4a4b4c','solid',true);k.cinta(anillo(Q.nucleo),-1.2,4.4,0,'#6d7072');yield
  k.cinta(c,4.4,14,.25,'#ecc51c','solid',true);if(n)for(let s=5;s<L;s+=5)k.panel(c,s,s+.05,4.4,14,'#b8991a','solid',.28);k.panel(c,6,L-7,.4,4.3,'#8f9396','solid',.02);if(n===2)for(let h=.7;h<4.2;h+=.36)k.panel(c,6,L-7,h,h+.13,'#63676a','solid',.04);yield
  if(n){for(const h of [6.4,8.6,10.8])k.panel(c,L-26,L-5,h,h+.1,'#2f3133','solid',.34);k.montantes(c,L-26,L-5,6.4,10.9,3.5,'#2f3133',.34,.05)}yield}
 if(n){for(const [x,z] of [[-2680,13696],[-2668,13711],[-2650,13700],[-2655,13730],[-2636,13722],[-2660,13745],[-2640,13748]])k.prisma(k.rect([x,z],.87,9,1.2),13.55,13.75,'#c9c6bc');yield}
 for(const [x,z,f,w] of Q.lunas){const p=k.rect([x,z],f,w,w),g=horario(p);k.prisma(p,H-.1,10.6,'#dcdbd6');for(let i=0;i<4;i++)k.b.face(glass,[k.P(g[(i+1)%4],10.6),k.P(g[i],10.6),k.P([x,z],14)],'#33474c');yield}
}

// ---------- Paseo Villa del Río ----------
// Cuatro pisos: losetas grises al poniente, oficinas, celosía parda sobre acero amarillo, portal azul y concreto rosado al sur.
function* villaRio(k){
 const {n}=k,Q=D.villaRio,H=18,B=anillo(Q.borde),con='#a08f86',glass=n?'glass':'solid'
 k.cinta(B,-1.2,H,0,con);k.losa(horario(Q.borde),H,'#c4c1b9');k.cinta([...B].reverse(),H,H+.9,0,'#8f857e');k.cinta(B,H,H+.9,.02,con,'solid',false);yield
 for(const [p,h,c,t] of Q.cajas){k.prisma(p,H-.1,h,c,t);yield}
 {const [x,z,a,b]=Q.ovalo,m=n===2?20:12,g=i=>[x+a*cos(i*2*Math.PI/m),z+b*sin(i*2*Math.PI/m)];for(let i=0;i<m;i++)k.b.face(glass,[k.P(g(i+1),H+.1),k.P(g(i),H+.1),k.P([x,z],H+3.4)],'#2c4248');for(const [x,z,f,l,w] of Q.fosos)k.prisma(k.rect([x,z],f,l,w),H-.05,H+.35,'#3a4448','#27343a');if(n)for(const [x,z,f,l,w] of Q.paneles)k.prisma(k.rect([x,z],f,l,w),18.85,19.25,'#1f2b44')}yield
 // Costado sur y del río: viseras, huecos cuadrados y cintas de ventana.
 for(const c of [Q.sur,Q.norte,Q.rio]){const L=largo(c);if(n){for(const h of [4.6,9.4,14.2])for(let s=4;s<L-14;s+=27)k.cinta(tramo(c,s,s+18),h,h+.3,.7,'#7d726b','solid',n===2);for(let s=7,i=0;s<L-3;s+=9,i++)for(const h of [2.4,7,12,16])if((i+round(h))%3)k.panel(c,s,s+1,h,h+.9,'#54504d','solid',.05);k.ventanas(c,L*.55,L*.8,11.4,12.5,7,6,'#8fa3a8');k.ventanas(c,L*.55,L*.8,6.6,7.7,7,6,'#8fa3a8')}
  for(let s=22;s<L-6;s+=48)k.panel(c,s,s+1.8,1,H,'#6b6e70','solid',.08);yield}
 {const c=Q.sur,L=largo(c);k.cinta(tramo(c,L-44,L-16),5.4,17.6,1.5,'#a3938a','solid',true);k.vidriera(c,L-15,L-3,.1,4.4,{pv:2.2,ph:2.6});yield}
 // Poniente: losetas en tres grises, viseras rojas y ventanas de colores; puerta verde.
 {const c=Q.poniente,L=largo(c),t=['#6d7178','#8b8f94','#a7aaad','#7c8086'],w=n===2?4:8,a=n===2?2.4:4.6;k.cinta(c,4.6,H+.6,.4,'#7f838a','solid',n>0)
  if(n)for(let h=4.6,j=0;h<H;h+=a,j++)for(let s=0,i=0;s<L-.3;s+=w,i++)k.panel(c,s,min(L,s+w),h,min(H+.6,h+a),t[(i*3+j*5+(i*j>>1))%4],'solid',.43);yield
  if(n){for(const [s,q,h] of [[2,16,13.6],[4,30,9.6],[24,46,13.6],[32,48,6.4]])k.cinta(tramo(c,s,q),h,h+.28,1,'#b8322c','solid',true);for(let s=5,i=0;s<L-3;s+=5.2,i++)k.panel(c,s,s+1.2,7.2+(i%3)*3.4,8.5+(i%3)*3.4,['#e0b030','#3f8fc4','#c43b34','#5fae3c'][i%4],'solid',.47)}
  k.vidriera(c,1.5,15,.1,4.4,{pv:2,ph:4});k.panel(c,17,27,.05,4.6,'#4f9a2f','solid',.3);k.cancel(c,22,7,3,.36);k.vidriera(c,29,L-1,.1,4.4,{pv:2.4,ph:4});k.logo(c,22,14.6,5,M.paseo,.52);yield}
 // Oficinas de la esquina.
 {k.cinta(Q.quiebre,-.6,H+.9,.12,'#75797f');k.vidriera([Q.quiebre[0],Q.quiebre[1]],.3,len(Q.quiebre[0],Q.quiebre[1])-.3,.4,4,{pv:2.2,ph:4,sal:.16});k.prisma(Q.torre,H-.1,24,'#6f737a','#a39d94');const c=Q.oficinas,L=largo(c);for(const e of [c,[en(c,L),[-5975,12902]]]){const l=largo(e);k.panel(e,.1,l-.1,4.6,24,'#6f737a','solid',.06);k.vidriera(e,.4,l-.4,19.6,23,{pv:1.8,ph:1.7,sal:.1});for(const h of [6.4,9.6,13,16.2])k.ventanas(e,1,l-1,h,h+2.3,2.2,.6,'#a9bcc4',.1);k.vidriera(e,.4,l-.4,.4,4,{pv:2.2,ph:4,sal:.1})}yield}
 // Celosía de listones pardos sobre estructura amarilla.
 for(const [c,z] of [[Q.celosia,0],[Q.rampa,0]]){const L=largo(c),w=n===2?.62:n?1.9:L;k.panel(c,.3,L-.3,.3,17.6,'#4a3d2c','solid',.1);if(!n)k.panel(c,0,L,1.4,19.4,'#5b4230','solid',1);else{for(let s=0,i=0;s<L-.2;s+=w,i++)k.panel(c,s,s+w*.55,1+(i*7%4)*.25,18.6+(i*5%4)*.35,['#4c3524','#583d29','#3f2d1f'][i%3],'solid',1.1);for(const h of [5,9.8,14.6])k.cinta(c,h,h+.3,.75,'#c9a032','solid',false);if(n===2)for(let s=1;s<L;s+=7.6)k.rod(en(c,s,.8),en(c,s,.8),0,18.4,.16,'#c9a032')}yield}
 k.logo(Q.celosia,4.8,16.2,2.4,M.olimpica,1.24);yield
 // Portal azul con su valla.
 {const c=Q.portal,L=largo(c);for(const [a,z] of [[.4,3],[L-3,L-.4]])k.cinta(tramo(c,a,z),0,14,1.8,'#2458b8','solid',true);k.cinta(tramo(c,.4,L-.4),11.4,14,1.8,'#2458b8','solid',true);k.vidriera(c,3,L-3,.1,11.4,{pv:2,ph:2.2,sal:.6});k.cancel(c,7.6,5,3,.8);k.cinta(tramo(c,3,L-3),4.6,5.8,3,'#a5764f','solid',true)
  k.prisma([en(c,.6,.4),en(c,L-.6,.4),en(c,L-.6,-3),en(c,.6,-3)],14,21.4,'#5b3a2c');k.logo(c,7.6,18.2,5.6,M.paseo,.46);yield}
}

// ---------- Alrededores ----------
// Plaza del Tunal: obelisco de concreto sobre su basamento y pórticos blancos con remate de equis.
function* plazaTunal(b,n,altura){
 const {obelisco:[x,z],parales}=D.ciudadTunal,sol='solid'
 b.box(sol,'#a8a59b',x,1.1,z,6.6,2.2,6.6,.76);const g=(w,h)=>[0,1,2,3].map(i=>{const t=.76+Math.PI/4+i*Math.PI/2;return [x+w*cos(t),h,z+w*sin(t)]}),a=g(2.5,2.2),q=g(1.5,30)
 for(let i=0;i<4;i++)b.face(sol,[a[(i+1)%4],a[i],q[i],q[(i+1)%4]],'#d3d1ca');b.face(sol,[q[3],q[2],q[1],q[0]],'#c4c2ba');yield
 for(const [p,r] of parales){for(const [u,v] of [p,r])b.rod(sol,'#dfe0de',[u,0,v],[u,7.4,v],.13,.13,n===2?6:4);if(!n)continue
  const m=[(p[0]+r[0])/2,(p[1]+r[1])/2];for(const [u,v] of [p,r])b.rod(sol,'#dfe0de',[u,7.2,v],[m[0],5.6,m[1]],.06,.06,4);b.rod(sol,'#dfe0de',[m[0],5.6,m[1]],[m[0],9.2,m[1]],.06,.06,4);if(n===2)for(const d of [-1,1])b.rod(sol,'#dfe0de',[m[0]-1,8.6-d*.5,m[1]],[m[0]+1,8.6+d*.5,m[1]],.05,.05,4);yield}
 for(const l of [0,1])for(let i=1;i<parales.length&&n;i++){const u=parales[i-1][l],v=parales[i][l];b.rod(sol,'#dfe0de',[u[0],7.4,u[1]],[v[0],7.4,v[1]],.06,.06,4)}yield
}
// Jardinera: bordillo oscuro que sigue el terreno y arbustos adentro.
function* jardin(b,p,n){
 const q=horario(p),c=[...q,q[0]],f=desplaza(c,.14),g=desplaza(c,-.14),P=([x,z],h)=>[x,h,z]
 for(let i=1;i<c.length;i++){
  const m=ceil(len(c[i-1],c[i])/8),t=(r,j)=>[r[i-1][0]+(r[i][0]-r[i-1][0])*j/m,r[i-1][1]+(r[i][1]-r[i-1][1])*j/m]
  for(let j=0;j<m;j++){
   const a=t(f,j),d=t(f,j+1),e=t(g,j),h=t(g,j+1)
   b.face('solid',[P(d,-.1),P(a,-.1),P(a,.46),P(d,.46)],'#8f5a44')
   if(n){b.face('solid',[P(e,-.1),P(h,-.1),P(h,.46),P(e,.46)],'#8f5a44');b.face('solid',[P(e,.46),P(h,.46),P(d,.46),P(a,.46)],'#a96f56')}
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
// Piso sobre el andén en cuadros de cuatro metros, para que siga el terreno.
function* piso(b,p,h,m,colores){
 const corta=(q,e,v,s)=>q.flatMap((a,i)=>{const c=q[(i+1)%q.length],u=(a[e]-v)*s,w=(c[e]-v)*s,r=u>=0?[a]:[];if(u*w<0){const t=u/(u-w);r.push([a[0]+(c[0]-a[0])*t,a[1]+(c[1]-a[1])*t])}return r})
 const X=p.map(a=>a[0]),Z=p.map(a=>a[1]);let y=0
 for(let x=floor(min(...X)/4)*4;x<max(...X);x+=4){for(let z=floor(min(...Z)/4)*4;z<max(...Z);z+=4){
  let q=corta(corta(corta(corta(p,0,x,1),0,x+4,-1),1,z,1),1,z+4,-1);if(q.length<3||Math.abs(area(q))<.05)continue
  if(area(q)>0)q=q.reverse();const c=colores[(x/4+z/4&1)]
  for(let i=2;i<q.length;i++){const t=[q[0],q[i-1],q[i]];b.face(m,t.map(([u,v])=>[u,h,v]),c,t.flatMap(([u,v])=>[(u%32)/2,(v%32)/2]))}
 }if(++y%4===0)yield}
 yield
}
// Cupos a los dos lados de cada eje: rayas y carros del sistema común (cupos.js), que se pueden tomar.
const PISO=.2,modelos=['duster1','logan2','picanto3','swift','mazda3','corollacross','twingo','hb20','sportage4','tucson','ecosport','hilux8','polo'],pinturas=[0xe9e9e6,0xd9dadb,0xa5a9ac,0x5b6064,0x2a2c2f,0x17181a,0x8e1f1f,0x27405f]
const azar=(x,z,k)=>{const h=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return h-floor(h)}
for(const [i,l] of D.parqueos.entries()){
 l.cupos=l.filas.flatMap(([x,z,f,m])=>Array.from({length:m},(_,j)=>[-1,1].map(d=>{const u=(j+.5-m/2)*2.5,X=x+u*cos(f)-d*2.45*sin(f),Z=z+u*sin(f)+d*2.45*cos(f);return cupo(X,Z,d<0?f+Math.PI:f,{ocupado:azar(X,Z,1)<.72,modelo:modelos[floor(azar(X,Z,2)*modelos.length)],color:pinturas[floor(azar(X,Z,3)*pinturas.length)]})})).flat())
 registrarLote({id:'centrosSur.'+i,suelo:PISO,peatonal:l.peatonal,cupos:l.cupos})
}
function* parqueo(b,l,n,T,mats,altura){
 yield* piso(b,l.p,PISO,'road',['#b3b3b7','#b3b3b7'])
 if(!n)return
 for(const [x,z,f,m] of l.filas){for(let i=0;i<=m;i++){const u=(i-m/2)*2.5,q=[[-.05,-4.9],[.05,-4.9],[.05,4.9],[-.05,4.9]].map(([a,c])=>[x+(u+a)*cos(f)-c*sin(f),z+(u+a)*sin(f)+c*cos(f)]);if(area(q)<0)q.reverse();b.face('solid',q.map(([X,Z])=>[X,PISO+.022,Z]),'#d9d9d2')}yield}
 const autos=mats?l.cupos.filter(q=>q.ocupado&&autoReal(q.modelo,false)).map(q=>[q.x,q.z,q.a,PISO,q.modelo,q.color,0,q]):[]
 if(autos.length)yield* instanciarAutos(b,T,mats,altura,autos,n,null,'Parqueadero de centro comercial')
}

const obras={centroMayor,americas,patioAmericas,cineAmericas,almacenAmericas,imaxAmericas,garajeAmericas,vidrioAmericas,galerias,falabellaGalerias,parqueoGalerias,carullaGalerias,plaza54,ciudadTunal,villaRio}
export function* dibujar(b,t,n,d,altura,T,mats){
 for(const j of D.jardineras)if(j.celda===t.id)yield* jardin(b,j.p,n)
 for(const j of D.plazoletas)if(j.celda===t.id)yield* piso(b,j.p,.2,'pavers',j.c??['#b5604a','#a9553f'])
 for(const j of D.parqueos)if(j.celda===t.id)yield* parqueo(b,j,n,T,mats,altura)
 for(const j of D.fuentes)if(j.celda===t.id)yield* piso(b,j.p,.26,'solid',['#3f8f9a','#4699a2'])
 if(D.monumentos.some(m=>m.celda===t.id))yield* plazaTunal(b,n,altura)
 for(const c of D.centros)if(c.celda===t.id&&d[1].some(([id])=>id===c.id)&&obras[c.obra])yield* obras[c.obra](taller(b,altura,T,n,c))
}
