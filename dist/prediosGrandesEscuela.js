// Escuela Militar José María Córdova: lo que no es una planta con cubierta. Portada de ladrillo con su garita y el
// monumento ecuestre de la plazoleta, plaza de armas con la estrella, pórtico del edificio central, mástil sobre el
// espejo negro, tribuna del campo, capilla, pista atlética, canchas y pista de obstáculos.
import {borde,desde,entre} from './nacional.js'
import {aLinea,bandera,cara,cota,dentro} from './prediosGrandesPiezas.js'
import {escuela} from './prediosGrandesDatos.js'
const {hypot,cos,sin,PI,ceil,floor,max,min,abs,atan2}=Math
const LAD='ladrilloFoto',ladrillo='#a9573c',claro='#e9e6dc',bronce='#3a3d39',crema='#d9cdb0'
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const colombia=[['#e3b52c',2],['#25438c',1],['#b22a2f',1]]
// Eje de la portada: el frente mira a la plazoleta, hacia el suroriente.
const F=[-1474.9,969.4],fx=.632,fz=.775
const A=(u,v)=>[F[0]-fz*u+fx*v,F[1]+fx*u+fz*v] // u a lo ancho, v hacia la calle
const ANCHO=8.8,VANO=4.6,ALTO=7.7,FONDO=4.4
export const estatua=[-1440.5,984.5],garita=[-1427.4,946.4],mastil=[-1613,806]
// Isla de ladrillo del monumento, entre los carriles de acceso y la Carrera 50.
export const plazoleta=[[-1448,976],[-1440,970.5],[-1430,970.5],[-1427.6,975],[-1428,1003],[-1433,1006.5],[-1444,1005],[-1449.5,1000],[-1450.5,986]]
// Frente a la portada no hay árboles de andén: es el carril de entrada.
export const entrada=[[-1484,974],[-1468,961],[-1448,968],[-1449,976],[-1451,1003],[-1486,1004]]
export const plaza=[[-1712,763],[-1638.6,701.6],[-1608.8,750],[-1669.4,800.6]]
// Tribuna del campo de paradas: líneas del frente, de occidente a oriente, con el cuerpo rojo del centro.
export const tribuna=[[-1696,928.6],[-1557.6,941.4]]
const T=borde(tribuna[0],tribuna[1]),HONDO=8.6
const portico=[-1682,722.8]
// Hacia dónde mira el edificio central: la plaza de armas.
const px=.643,pz=.766
export const obstaculos=[[[-2035,404],[-1948,487],[-1872,574]],[[-2011,398],[-1932,472],[-1858,560]]]
export const libreEscuela=p=>!plazaCerca(p)&&aLinea(p,tribuna)>10&&hypot(p[0]-estatua[0],p[1]-estatua[1])>6&&hypot(p[0]-garita[0],p[1]-garita[1])>3&&hypot(p[0]-F[0],p[1]-F[1])>9&&obstaculos.every(l=>aLinea(p,l)>3)
const plazaCerca=p=>dentro(plaza,...p)
export function murosEscuela(pon){
 const f=atan2(fx,-fz)
 for(const s of [-1,1])pon(...A(s*(ANCHO+VANO)/4,-FONDO/2),(ANCHO-VANO)/2,FONDO,f)
 pon(...estatua,2.2,3.8,.55);pon(...garita,2.4,2.4,.08)
 const g=atan2(T.uz,T.ux);pon(...desde(T,T.largo/2,-HONDO/2),T.largo,HONDO-.6,g)
 for(let i=0;i<5;i++)pon(...columna(i),.6,.6,0)
 pon(...mastil,3,3,0)
}
const columna=i=>{const t=PI*(i-2)/5;return [portico[0]+(px*cos(t)-pz*sin(t))*6.9,portico[1]+(pz*cos(t)+px*sin(t))*6.9]}
const cuadro=(k,at,u,U,y,Y,v,c,dir,m='solid')=>cara(k,[k.punto(at(u,v),y),k.punto(at(U,v),y),k.punto(at(U,v),Y),k.punto(at(u,v),Y)],c,dir,m)

function* portada(k){
 const y=k.altura(...F)+.1,n=k.n,N=n===2?12:n?6:4,r=VANO/2,imposta=2.7,fr=[fx,0,fz],at=[-fx,0,-fz],w=ANCHO/2
 for(const [v,d] of [[0,fr],[-FONDO,at]]){
  for(const s of [-1,1])cuadro(k,A,s*r,s*w,y-2,y+imposta,v,ladrillo,d,LAD)
  // Enjutas: del arco a la línea recta de encima, y el lienzo que llega a la cornisa.
  for(let i=0;i<N;i++){
   const a=PI*i/N,b=PI*(i+1)/N,P=t=>k.punto(A(r*cos(t),v),y+imposta+r*sin(t)),Q=t=>k.punto(A(r*cos(t),v),y+imposta+r)
   cara(k,[P(a),P(b),Q(b),Q(a)],ladrillo,d,LAD)
  }
  for(const s of [-1,1])cuadro(k,A,s*r,s*w,y+imposta,y+imposta+r,v,ladrillo,d,LAD)
  cuadro(k,A,-w,w,y+imposta+r,y+ALTO,v,ladrillo,d,LAD)
 }
 yield
 for(let i=0;i<N;i++){const a=PI*i/N,b=PI*(i+1)/N,P=(t,v)=>k.punto(A(r*cos(t),v),y+imposta+r*sin(t));cara(k,[P(a,0),P(b,0),P(b,-FONDO),P(a,-FONDO)],'#8f4a34',[0,-1,0],LAD)}
 for(const s of [-1,1]){
  cara(k,[k.punto(A(s*r,0),y-2),k.punto(A(s*r,-FONDO),y-2),k.punto(A(s*r,-FONDO),y+imposta),k.punto(A(s*r,0),y+imposta)],ladrillo,[fz*s,0,-fx*s],LAD)
  cara(k,[k.punto(A(s*w,0),y-2),k.punto(A(s*w,-FONDO),y-2),k.punto(A(s*w,-FONDO),y+ALTO),k.punto(A(s*w,0),y+ALTO)],ladrillo,[-fz*s,0,fx*s],LAD)
 }
 // Cornisa escalonada de ladrillo.
 const losa=(o,a,b,c)=>k.prisma([A(-w-o,o),A(w+o,o),A(w+o,-FONDO-o),A(-w-o,-FONDO-o)],y+a,b-a,c,'#8b5a48',LAD)
 losa(.18,ALTO-.75,ALTO-.4,'#9c4e36');losa(.38,ALTO-.4,ALTO,ladrillo)
 yield
 // La portada es la entrada: de lejos basta un asta.
 for(const [u,h,f] of [[-2.6,6.4,[['#a8262b',1]]],[0,8.2,colombia],[2.6,6.4,[['#2a4a8a',1],['#2a4a8a',1],['#2f7a55',1]]]]){
  if(n<2&&u)continue
  bandera({...k,altura:()=>y+ALTO},A(u,-1.6),h,f,{ancho:2.6,h:1.8,f:-.5})
 }
 if(!n)return
 if(n===2){
  // Rosca del arco, nicho del escudo en crema y faroles.
  for(let i=0;i<N;i++){const a=PI*i/N,b=PI*(i+1)/N,P=(t,q)=>k.punto(A(q*cos(t),.09),y+imposta+q*sin(t));cara(k,[P(a,r),P(b,r),P(b,r+.42),P(a,r+.42)],'#8e452f',fr,LAD)}
  const e=(l,v,c)=>{const q=l.map(([u,h])=>k.punto(A(u,v),y+5.55+h));for(let i=2;i<q.length;i++)cara(k,[q[0],q[i-1],q[i]],c,fr)}
  e([[-.55,0],[.55,0],[.55,1.35],[-.55,1.35]],.05,'#8a4630')
  e([[0,.14],[.36,.4],[.38,1.15],[-.38,1.15],[-.36,.4]],.09,crema);e([[0,.28],[.24,.48],[.25,1.02],[-.25,1.02],[-.24,.48]],.12,'#a89465')
  yield
  for(const s of [-1,1]){const p=A(s*3.35,.35),q=[...k.punto(p,y+3.3)];k.b.box('solid','#22241f',...q,.24,.5,.24,0);k.b.box('solid','#f0e2b0',q[0],q[1]-.05,q[2],.17,.3,.26,0);cuadro(k,A,s*3-.42,s*3+.42,y,y+2.1,.05,s<0?'#e8e6df':'#23272a',fr)}
 }
 // Garita de ladrillo en la esquina con la Carrera 50.
 const g=k.altura(...garita);k.b.box(LAD,ladrillo,garita[0],g+2.4-k.altura(...garita),garita[1],2.4,5.2,2.4,.08)
 const [gx,gz]=garita;for(const [dx,dz,w,l] of [[1.22,0,.05,1.5],[0,1.22,1.5,.05]])k.b.box('solid','#22282b',gx+dx,4.1,gz+dz,w,.8,l,.08)
 k.b.box('solid','#8b4a37',gx,5.1,gz,2.8,.25,2.8,.08);yield
}
// Jinete con el brazo en alto sobre caballo encabritado, en bronce, y su pedestal de piedra ahusado.
function* ecuestre(k){
 const [x,z]=estatua,n=k.n,y=k.altura(x,z),f=.98,E=(u,v)=>[x+cos(f)*u-sin(f)*v,z+sin(f)*u+cos(f)*v]
 const base=[[-1.9,-1.1],[1.9,-1.1],[1.9,1.1],[-1.9,1.1]],arr=base.map(([u,v])=>[u*.8,v*.75])
 for(let i=0;i<4;i++){const j=(i+1)%4,m=entre(base[i],base[j],.5),d=E(...m);cara(k,[k.punto(E(...base[i]),y-.4),k.punto(E(...base[j]),y-.4),k.punto(E(...arr[j]),y+2.5),k.punto(E(...arr[i]),y+2.5)],'#b7ae9c',[d[0]-x,.1,d[1]-z],'cement')}
 k.piso(arr.map(p=>E(...p)),'#a39b8b',()=>y+2.5);if(!n)return
 const h=y+2.5,B=(a,b,r,s=r)=>k.b.rod('solid',bronce,k.punto(E(a[0],a[2]??0),h+a[1]),k.punto(E(b[0],b[2]??0),h+b[1]),r,s,n===2?7:4)
 B([-.75,1.15],[.7,1.95],.42,.36);B([.6,1.9],[1.15,2.75],.27,.17);B([1.1,2.75],[1.62,2.5],.18,.1);B([-.8,1.2],[-1.35,.5],.09,.05)
 for(const s of [-1,1]){B([-.75,1.05,s*.22],[-.95,.55,s*.24],.17,.1);B([-.95,.55,s*.24],[-.7,0,s*.24],.09,.07);B([.6,1.75,s*.2],[1.2,1.55,s*.22],.12,.08);B([1.2,1.55,s*.22],[1.1,1.05,s*.22],.07,.06)}
 yield
 B([-.05,1.9],[.05,2.75],.24,.2);B([.06,2.8],[.08,3.15],.13,.13);B([.02,2.6,.2],[.3,3.45,.45],.08,.05);B([.02,2.55,-.2],[.5,2.25,-.2],.07,.05)
 for(const s of [-1,1])B([0,1.95,s*.25],[.25,1.3,s*.5],.12,.08)
 yield
}
function* armas(k,s,id){
 if(id!==celdaDe([-1660,752]))return
 const [a,b,c,d]=plaza,n=k.n,P=(u,v)=>entre(entre(a,b,u),entre(d,c,u),v),h=.2
 yield* s.explanada(k.suelo,plaza,h,'#dccdb9','solid')
 if(!n)return
 // Tablero de losas: cada cuadro gris o rosado deja ver la junta clara.
 const U=n===2?22:11,V=n===2?14:7;let t=0
 for(let i=0;i<U;i++)for(let j=0;j<V;j++){
  const o=.14;k.suelo.ground([P((i+o)/U,(j+o)/V),P((i+1-o)/U,(j+o)/V),P((i+1-o)/U,(j+1-o)/V),P((i+o)/U,(j+1-o)/V)],h+.02,(i+j)%2?'#a8a196':'#d2b19b','solid',true)
  if(++t%40===0)yield
 }
 // Estrella negra de cinco puntas, con una hacia el edificio central.
 const m=[-1661.6,748.6],R=7.6,q=[]
 for(let i=0;i<10;i++){const r=i%2?R*.4:R,g=atan2(-pz,-px)+PI*i/5;q.push([m[0]+cos(g)*r,m[1]+sin(g)*r])}
 for(let i=0;i<10;i+=2)k.suelo.ground([q[i],q[i+1],q[(i+9)%10]],h+.045,'#1d1f1f','solid')
 k.suelo.ground([q[1],q[3],q[5],q[7],q[9]],h+.045,'#1d1f1f','solid');yield
}
// Pórtico semicircular blanco del edificio central.
function* frente(k,id){
 if(id!==celdaDe(portico))return
 const n=k.n,y=k.altura(...portico)+.1,N=n===2?10:5,Q=(i,r)=>{const t=PI*(i/N-.5);return [portico[0]+(px*cos(t)-pz*sin(t))*r,portico[1]+(pz*cos(t)+px*sin(t))*r]},H=8.9
 for(const [r,a,b] of [[7.5,H-1.3,H],[7.5,4.1,4.7]])for(let i=0;i<N;i++){const p=Q(i,r),q=Q(i+1,r),m=Q(i+.5,1);cara(k,[k.punto(p,y+a),k.punto(q,y+a),k.punto(q,y+b),k.punto(p,y+b)],'#f1efe8',[m[0]-portico[0],0,m[1]-portico[1]])
  cara(k,[k.punto(portico,y+b),k.punto(p,y+b),k.punto(q,y+b)],'#dedbd1',[0,1,0]);if(n)cara(k,[k.punto(portico,y+a),k.punto(p,y+a),k.punto(q,y+a)],'#cbc8bf',[0,-1,0])}
 yield
 for(let i=0;i<5;i++){const c=columna(i);k.b.rod('solid','#f1efe8',k.punto(c,y-1),k.punto(c,y+H-1.2),.34,.3,n===2?10:5)}
 if(n)for(let j=0;j<3;j++)k.piso(Array.from({length:N+1},(_,i)=>Q(i,9-j*.4)),'#cfcabd',()=>y+.05+j*.13)
 yield
}
function* asta(k,id){
 if(id!==celdaDe(mastil))return
 const [x,z]=mastil,n=k.n,O=(r,m=8,f=PI/8)=>Array.from({length:m},(_,i)=>[x+cos(f+i*2*PI/m)*r,z+sin(f+i*2*PI/m)*r])
 k.suelo.ground(O(15),.2,'#15191d','solid');if(n)for(let i=0;i<8;i++){const p=O(15.4);k.suelo.strip(p[i],p[(i+1)%8],.8,.24,'#d8d4c8','solid')}
 for(const q of [[[x-14,z-2.6],[x+14,z-2.6],[x+14,z+2.6],[x-14,z+2.6]],[[x-3.4,z-15],[x+1.6,z-15],[x+1.6,z],[x-3.4,z]],O(7.4)])k.suelo.ground(q,.26,'#ded9cc','solid')
 yield
 const y=k.altura(x,z);k.b.rod('solid','#c9cdcc',k.punto([x,z],y),k.punto([x,z],y+36),.42,.18,n===2?9:5)
 const f=2.5,q=[0,.3,.65,1].map((s,i)=>[x+cos(f)*13*s-sin(f)*[0,.7,-.6,.3][i],z+sin(f)*13*s+cos(f)*[0,.7,-.6,.3][i]]);let a=y+35.6
 for(const [c,w] of colombia){for(let i=0;i<3;i++){const e=[0,.4,1.1,2.1],v=[k.punto(q[i],a-e[i]),k.punto(q[i+1],a-e[i+1]),k.punto(q[i+1],a-e[i+1]-w*2.1),k.punto(q[i],a-e[i]-w*2.1)];k.b.face('solid',v,c);k.b.face('solid',v.slice().reverse(),c)}a-=w*2.1}
 yield
}
function* gradas(k,id){
 const n=k.n,M=ceil(T.largo/(n===2?11.6:23.2)),Y=k.altura(...desde(T,T.largo/2,-4))+.1
 for(let i=0;i<M;i++){
  const a=T.largo*i/M,b=T.largo*(i+1)/M;if(celdaDe(desde(T,(a+b)/2,-4))!==id)continue
  // v crece hacia atrás, al sur; el frente mira al campo.
  const P=(u,v,h)=>k.punto(desde(T,u,-v),Y+h),frente=[T.uz,0,-T.ux],F=n===2?6:n?3:1,centro=a>T.largo*.42&&b<T.largo*.6
  for(let f=0;f<F;f++){
   const v=.6+f*4.8/F,V=.6+(f+1)*4.8/F,h=.5+f*2.7/F,H=.5+(f+1)*2.7/F
   cara(k,[P(a,v,f?h:-1.5),P(b,v,f?h:-1.5),P(b,v,H),P(a,v,H)],'#8f8d86',frente);cara(k,[P(a,v,H),P(b,v,H),P(b,V,H),P(a,V,H)],'#bdb9ae',[0,1,0])
  }
  cara(k,[P(a,HONDO-.6,-1.5),P(b,HONDO-.6,-1.5),P(b,HONDO-.6,5.4),P(a,HONDO-.6,5.4)],claro,[-frente[0],0,-frente[2]])
  if(n)cara(k,[P(a,HONDO-.8,3.2),P(b,HONDO-.8,3.2),P(b,HONDO-.8,5.4),P(a,HONDO-.8,5.4)],'#d9d6cc',frente)
  // Cubierta de tejas grises en paños, roja en el palco del centro.
  const c=centro?'#9c3f35':i%2?'#5d6470':'#6b727c'
  cara(k,[P(a,-.4,6.2),P(b,-.4,6.2),P(b,HONDO+.2,5.3),P(a,HONDO+.2,5.3)],c,[0,1,0]);if(n)cara(k,[P(a,-.4,6.05),P(b,-.4,6.05),P(b,HONDO+.2,5.15),P(a,HONDO+.2,5.15)],'#a9aca9',[0,-1,0])
  cara(k,[P(a,-.4,6),P(b,-.4,6),P(b,-.4,6.25),P(a,-.4,6.25)],'#dfdcd3',frente)
  if(n){const p=desde(T,a+.3,-.5);k.b.rod('solid',claro,k.punto(p,Y-.5),k.punto(p,Y+6.1),.13,.13,n===2?6:4)}
  yield
 }
}
function* capilla(k,id){
 // Torre, hastial de tres arcos y rosetón en cruz, vistos desde la Carrera 50.
 const c=[-1424.6,601],n=k.n;if(id!==celdaDe(c))return
 const e=escuela.edificios.find(e=>e[1]===755499427),y=cota(k,e[4]),ox=1,g=borde([c[0],c[1]+6],[c[0],c[1]-6])
 // El muro oriental del brazo: letras no, sólo vanos.
 const P=(s,h,v)=>k.punto([c[0]+v,c[1]+s],y+h),arco=(s,h,w,a,v,m)=>{const q=[[s-w/2,h],[s+w/2,h],[s+w/2,h+a],[s,h+a+w/2],[s-w/2,h+a]].map(([p,t])=>P(p,t,v));cara(k,[q[0],q[1],q[2]],m,[ox,0,0]);cara(k,[q[0],q[2],q[4]],m,[ox,0,0]);cara(k,[q[4],q[2],q[3]],m,[ox,0,0])}
 if(n&&g){const x=max(...e[4].map(p=>p[0]))-c[0]+.08
  for(const s of [-1.3,0,1.3]){arco(s,6.7,1.15,1.2+(s?0:.35),x,'#d8ccb0');arco(s,6.8,.75,1.1+(s?0:.35),x+.05,'#2d3336')}
  for(const [w,h] of [[1.5,.5],[.5,1.5]])cara(k,[P(-w/2,4.4-h/2,x),P(w/2,4.4-h/2,x),P(w/2,4.4+h/2,x),P(-w/2,4.4+h/2,x)],'#d8ccb0',[ox,0,0])}
 yield
}
function* atletismo(k,s,id){
 const {fuera,dentro:cuerda}=escuela.pista,c=[-1801,527]
 if(id!==celdaDe(c))return
 // Anillo de tierra roja: óvalo de dos rectas a partir del eje de la cuerda interior.
 const f=atan2(70.5,58),L=91.3,R=33.8,ax=cos(f),az=sin(f),n=k.n,lazo=r=>{const p=[];for(const s of [1,-1]){const N=n===2?14:7;for(let i=0;i<=N;i++){const t=s>0?-PI/2+PI*i/N:PI/2+PI*i/N,u=s*L/2+r*cos(t),v=r*sin(t);p.push([c[0]+ax*u-az*v,c[1]+az*u+ax*v])}}return p}
 const a=lazo(R),b=lazo(R+10)
 for(let i=0;i<a.length;i++){const j=(i+1)%a.length,m=max(1,ceil(hypot(b[i][0]-b[j][0],b[i][1]-b[j][1])/(n===2?12:46)));for(let t=0;t<m;t++)k.suelo.ground([entre(a[i],a[j],t/m),entre(a[i],a[j],(t+1)/m),entre(b[i],b[j],(t+1)/m),entre(b[i],b[j],t/m)],.2,'#8e3a32','solid',n===2);if(i%8===7)yield}
 // Prolongación de la recta de los cien metros.
 const Q=(u,v)=>[c[0]+ax*u-az*v,c[1]+az*u+ax*v]
 k.suelo.ground([Q(-L/2-36,R),Q(-L/2,R),Q(-L/2,R+10),Q(-L/2-36,R+10)].map(p=>p),.2,'#8e3a32','solid')
 if(!n)return
 if(n===2)for(let j=1;j<8;j++){const l=lazo(R+j*1.25);for(let i=0;i<l.length;i++)k.suelo.strip(l[i],l[(i+1)%l.length],.06,.225,'#e6ddd2','solid');yield}
 yield* s.cancha(k.suelo,['futbol',[Q(-46,-28),Q(46,-28),Q(46,28),Q(-46,28)]])
 // Graderías bajas de concreto a los dos lados.
 for(const [v,w] of [[-R-12.6,-1],[R+12.6,1]])for(let j=0;j<(n===2?3:1);j++){const p=Q(0,v+w*j*.8);k.suelo.box(p,k.altura(...p),62,.4*(j+1),.8,'#cbc7bb',f)}
 yield
}
function* obstaculosEscuela(k,id){
 if(!k.n)return
 for(const l of obstaculos)for(let i=1;i<l.length;i++){
  const g=borde(l[i-1],l[i]),M=floor(g.largo/12),f=atan2(g.uz,g.ux)
  for(let j=0;j<M;j++){
   const p=desde(g,(j+.5)*g.largo/M);if(celdaDe(p)!==id)continue
   k.suelo.strip(desde(g,j*g.largo/M),desde(g,(j+1)*g.largo/M),2.6,.2,'#8d8f8c','solid')
   const y=k.altura(...p);if(j%3===0)k.suelo.box(p,y,.3,1.9,3,'#c9c5b9',f);else if(j%3===1)k.suelo.box(p,y,3.4,.8,2.4,'#b9b5aa',f);else if(k.n===2)for(const s of [-1,1])k.b.rod('solid','#6f7a80',k.punto(desde(g,(j+.5)*g.largo/M,s*1.3),y),k.punto(desde(g,(j+.5)*g.largo/M,s*1.3),y+2.6),.06,.06,4)
  }
  yield
 }
}
export function* dibujarEscuela(k,suelo,id,s,piezas){
 k.suelo=suelo;const p={...s,...piezas}
 yield* armas(k,p,id);yield* frente(k,id);yield* asta(k,id);yield* gradas(k,id);yield* capilla(k,id);yield* atletismo(k,p,id);yield* obstaculosEscuela(k,id)
 if(id===celdaDe(F))yield* portada(k)
 if(id===celdaDe(estatua))yield* ecuestre(k)
 for(const q of s.tenis)if(celdaDe(q[0])===id)yield* p.cancha(suelo,['arcilla',q])
 const b=[[-1897,722],[-1865,723],[-1866,757],[-1898,756]];if(celdaDe(b[0])===id)yield* p.cancha(suelo,['asfalto',b])
}
