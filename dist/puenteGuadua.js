// Puente Jenny Garzón (el Puente de Guadua), Calle 80 con carrera 119, de Simón Vélez y Marcelo Villegas (2003), y su
// gemelo metálico de 2016 sobre la calzada norte. Aquí van arcos, parales, cubierta, estribos y muros de las rampas; el
// piso por donde se camina y las barandas salen de pasarelas.js, con la traza de calle80Datos.js.
import {APOYO,cotasPieza,ejeGemelo,ejeGuadua,finGuadua,rampaNorte,rampaSur,tableroGemelo,tableroGuadua} from './calle80Datos.js'
const {PI,abs,ceil,cos,hypot,max,min,round,sign}=Math
const lerp=(a,b,t)=>a+(b-a)*t
export const celdaGuadua='-38_-4',celdaGemelo='-38_-5'
const datos={
 guadua:{e:ejeGuadua,tablero:tableroGuadua,medio:28.75,ala:4.45,cumbrera:5.9,cae:2,alero:1.75,arco:4.2,
  techo:'#54432f',debajo:'#b3ab9b',cana:['#74512e','#86623a','#654526'],amarre:'#3a3734',concreto:'#9b978e'},
 gemelo:{e:ejeGemelo,tablero:tableroGemelo,medio:27.8,ala:2.35,cumbrera:4.55,cae:1.3,alero:.62,arco:3.7,
  techo:'#7d3d38',debajo:'#4b3835',cana:['#4a2f2a','#4a2f2a','#4a2f2a'],amarre:'#4a2f2a',concreto:'#a19d95'}
}
// Cota del piso a lo largo del vano, con los mismos cortes que el tablero.
function piso(d,altura){
 const y=cotasPieza(d.tablero,altura),c=d.tablero.map((p,i)=>[(p[0]-d.e.C[0])*d.e.u[0]+(p[1]-d.e.C[1])*d.e.u[1],y[i]])
 return s=>{
  if(s<=c[0][0])return c[0][1]
  for(let i=1;i<c.length;i++)if(s<=c[i][0])return lerp(c[i-1][1],c[i][1],(s-c[i-1][0])/(c[i][0]-c[i-1][0]))
  return c.at(-1)[1]
 }
}
function pincel(b,altura,d,caras){
 const {u,en}=d.e,punto=(s,t,y)=>{const [x,z]=en(s,t);return [x,y-altura(x,z),z]}
 // Cara de tres o cuatro puntos (s,t,y) que mira hacia `fuera` (ds,dt,dy).
 function cara(q,c,fuera){
  const [A,B,C]=q,a=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],e=[C[0]-A[0],C[1]-A[1],C[2]-A[2]]
  // (s,t,y) es una terna izquierda respecto a (x,y,z): el producto se compara con el signo cambiado.
  const n=[a[1]*e[2]-a[2]*e[1],a[2]*e[0]-a[0]*e[2],a[0]*e[1]-a[1]*e[0]],m=n[0]*fuera[0]+n[1]*fuera[1]+n[2]*fuera[2]
  b.face('solid',(m*MANO>0?q:[...q].reverse()).map(p=>punto(...p)),c)
 }
 const vara=(p,q,r,c,N=5)=>b.rod('solid',c,punto(...p),punto(...q),r,r,N)
 // Prisma de sección rectangular que sigue una línea en el plano s-y. De lejos sólo lleva sus dos costados.
 function viga(l,t,ancho,alto,c,tapas=true){
  if(!caras)tapas=false
  for(let i=1;i<l.length;i++){
   const [a,y]=l[i-1],[e,g]=l[i],h=alto/2,w=ancho/2
   for(const k of [-1,1])cara([[a,t+k*w,y-h],[e,t+k*w,g-h],[e,t+k*w,g+h],[a,t+k*w,y+h]],c,[0,k,0])
   if(caras)for(const k of [-1,1])cara([[a,t-w,y+k*h],[e,t-w,g+k*h],[e,t+w,g+k*h],[a,t+w,y+k*h]],c,[0,0,k])
  }
  if(tapas)for(const [i,k] of [[0,-1],[l.length-1,1]]){const [a,y]=l[i];cara([[a,t-ancho/2,y-alto/2],[a,t+ancho/2,y-alto/2],[a,t+ancho/2,y+alto/2],[a,t-ancho/2,y+alto/2]],c,[k,0,0])}
 }
 return {b,punto,cara,vara,viga,u,en,altura}
}
const MANO=-1,PASO=.9

function* cubierta(k,d,R,n){
 const {cara,vara}=k,{medio,ala,alero}=d,M=n===2?24:n?12:6,g=.13
 for(let i=0;i<M;i++){
  const a=lerp(-medio,medio,i/M),e=lerp(-medio,medio,(i+1)/M),A=R(a),E=R(e)
  for(const t of [-1,1]){
   cara([[a,0,A],[e,0,E],[e,t*ala,E-alero],[a,t*ala,A-alero]],d.techo,[0,t*.4,1])
   cara([[a,0,A-g],[e,0,E-g],[e,t*ala,E-alero-g],[a,t*ala,A-alero-g]],d.debajo,[0,-t*.4,-1])
   if(n)cara([[a,t*ala,A-alero],[e,t*ala,E-alero],[e,t*ala,E-alero-g*1.6],[a,t*ala,A-alero-g*1.6]],d.techo,[0,t,0])
  }
 }
 for(const s of [-1,1])for(const t of [-1,1]){const y=R(s*medio);cara([[s*medio,0,y],[s*medio,t*ala,y-alero],[s*medio,t*ala,y-alero-g*1.6],[s*medio,0,y-g*1.6]],d.techo,[s,0,0])}
 yield
 if(n===2){
  // Caballete y cañas de la cubierta, a la vista por debajo.
  for(let i=0;i<M;i++){const a=lerp(-medio,medio,i/M),e=lerp(-medio,medio,(i+1)/M);vara([a,0,R(a)+.03],[e,0,R(e)+.03],.09,d.techo,4)}
  const paso=d===datos.guadua?.95:1.9,m=round(2*medio/paso)
  for(let i=0;i<=m;i++){
   const s=lerp(-medio+.1,medio-.1,i/m),y=R(s)-g-.07
   for(const t of [-1,1])vara([s,t*.05,y],[s,t*(ala-.05),y-alero],.055,d.cana[i%3],3)
   if(i%12===11)yield
  }
 }
}
function* arcos(k,d,D,R,n){
 const {vara,viga}=k,guadua=d===datos.guadua,c=d.cana
 const base=D(APOYO)-.75,cima=D(0)+d.arco,arco=s=>cima-(cima-base)*(s/APOYO)**2
 // Solera: el haz que recibe la cubierta y baja paralelo a ella.
 const solera=s=>R(s)-d.alero*(guadua?.52:.8)-.42,T=1.98
 const M=n===2?18:n?10:6,linea=(f,L=APOYO)=>Array.from({length:M+1},(_,i)=>{const s=lerp(-L,L,i/M);return [s,f(s)]})
 for(const t of [-1,1]){
  if(n===2&&guadua){
   // Haces de guadua: tres cañas apiladas en el arco y dos en la solera, con amarres.
   const A=linea(arco),S=linea(solera,d.medio-.6)
   for(let i=1;i<=M;i++){
    for(const h of [-.23,0,.23])vara([A[i-1][0],t*T,A[i-1][1]+h],[A[i][0],t*T,A[i][1]+h],.125,c[(i+(h>0))%3],5)
    for(const h of [-.12,.12])vara([S[i-1][0],t*(T+.02),S[i-1][1]+h],[S[i][0],t*(T+.02),S[i][1]+h],.12,c[(i+(h>0)+1)%3],5)
    if(i%3===2)viga([[A[i][0]-.13,A[i][1]],[A[i][0]+.13,A[i][1]]],t*T,.29,.74,d.amarre)
   }
  }else{
   viga(linea(arco),t*T,guadua?.24:.26,guadua?.68:.34,c[0]);if(n)viga(linea(solera,d.medio-.6),t*T,.22,guadua?.46:.2,c[2])
  }
  yield
  // Viga del borde del piso.
  viga(linea(s=>D(s)-.27,APOYO+1),t*1.72,.2,guadua?.5:.42,c[1])
  if(!n)continue
  // Parales de los que cuelga el piso.
  const m=guadua?20:16
  for(let i=1;i<m;i++){
   const s=lerp(-APOYO,APOYO,i/m),y=max(arco(s),solera(s)-.05)
   if(y-D(s)<.5)continue
   if(n===2)for(const v of guadua?[-.13,.13]:[0])vara([s+v,t*1.86,D(s)-.42],[s+v,t*(T-.03),y],guadua?.085:.07,c[(i+(v>0))%3],guadua?5:4)
   else viga([[s-.14,(D(s)-.4+y)/2],[s+.14,(D(s)-.4+y)/2]],t*1.9,.14,y-D(s)+.4,c[i%3],false)
  }
  // Tornapuntas que abren desde cada estribo hacia la cubierta.
  for(const v of [-1,1]){
   const y=D(APOYO)+(guadua?2.95:.4)
   for(const [s,w] of guadua?[[d.medio-1,3.4],[d.medio-1,1.7],[APOYO-4.6,2.7],[APOYO-8,1.98]]:[[d.medio-1,2],[APOYO-6,1.98]])
    if(n===2||w>3)vara([v*(APOYO+.9),t*2.15,y],[v*s,t*w,R(s)-d.alero*w/d.ala-.3],guadua?.13:.1,c[(w*10|0)%3],n===2?5:3)
  }
  yield
 }
 if(n!==2)return
 // Tijeras bajo el caballete: tirante, pendolón y dos diagonales cruzadas.
 const m=guadua?15:9
 for(let i=0;i<=m;i++){
  const s=lerp(-d.medio+1.6,d.medio-1.6,i/m),y=solera(s)+.2,q=guadua?.075:.05,r=R(s)-.3
  vara([s,-T,y],[s,T,y],q,c[i%3],4)
  if(!guadua)continue
  for(const t of [-1,1]){vara([s,t*T,y],[s,-t*.85,r-.32],q*.9,c[(i+1)%3],4)}
  if(i%5===4)yield
 }
}
function* estribos(k,d,D,n){
 const {cara,altura,en}=k,guadua=d===datos.guadua,c=d.concreto
 for(const v of [-1,1]){
  const y=D(v*APOYO),suelo=min(...[[21.6,-2.6],[21.6,2.6],[26,-2.6],[26,2.6]].map(([s,t])=>altura(...en(v*s,t))))-.4
  // Pila maciza hasta debajo del piso.
  const s0=v*(APOYO-.7),s1=v*(APOYO+(guadua?3.2:1.6)),w=guadua?2.55:1.7,h=y-.32
  cara([[s0,-w,suelo],[s0,w,suelo],[s0,w,h],[s0,-w,h]],c,[-v,0,0]);cara([[s1,-w,suelo],[s1,w,suelo],[s1,w,h],[s1,-w,h]],c,[v,0,0])
  for(const t of [-1,1])cara([[s0,t*w,suelo],[s1,t*w,suelo],[s1,t*w,h],[s0,t*w,h]],c,[0,t,0])
  cara([[s0,-w,h],[s1,-w,h],[s1,w,h],[s0,w,h]],c,[0,0,1])
  if(!guadua)continue
  // Machones inclinados a lado y lado del paso.
  for(const t of [-1,1]){
   const A=v*(APOYO-.7),B=v*(APOYO+3.2),E=v*(APOYO+1.5),H=y+3.05,i=t*1.78,o=t*2.55,p=t*2.35
   for(const [w0,w1,f] of [[i,i,-t],[o,p,t]])cara([[A,w0,h],[B,w0,h],[E,w1,H],[A,w1,H]],c,[0,f,0])
   cara([[A,i,h],[A,o,h],[A,p,H],[A,i,H]],c,[-v,0,0]);cara([[B,i,h],[B,o,h],[E,p,H],[E,i,H]],c,[v,0,.5]);cara([[A,i,H],[E,i,H],[E,p,H],[A,p,H]],c,[0,0,1])
  }
  yield
 }
}
// Letras del frontón, dibujadas a trazos: ancho 1 y alto 1, con remates cortos arriba y abajo.
const curva=(x,y,a,b,desde,hasta,m=6)=>Array.from({length:m},(_,i)=>{const p=q=>{const g=lerp(desde,hasta,q)*PI;return [x+a*cos(g),y+b*Math.sin(g)]};return [...p(i/m),...p((i+1)/m)]})
const pata=(x,y,w=.2)=>[x-w,y,x+w,y]
const letras={
 J:[[.62,.95,.62,.25],pata(.6,.96,.26),...curva(.38,.25,.24,.2,0,-1,5)],
 E:[[.25,0,.25,1],[.12,.04,.85,.04],[.12,.96,.85,.96],[.25,.52,.68,.52],[.85,.04,.85,.2],[.85,.96,.85,.8]],
 N:[[.2,.04,.2,.96],[.2,.96,.8,.04],[.8,.04,.8,.96],pata(.2,.04),pata(.16,.96,.14),pata(.8,.96)],
 Y:[[.15,.96,.5,.45],[.85,.96,.5,.45],[.5,.45,.5,.04],pata(.5,.04),pata(.15,.96,.15),pata(.85,.96,.15)],
 G:[...curva(.52,.5,.36,.46,.25,1.8,9),[.86,.42,.86,.12],[.58,.42,.96,.42]],
 A:[[.14,.04,.5,.98],[.86,.04,.5,.98],[.3,.36,.7,.36],pata(.14,.04,.14),pata(.86,.04,.14)],
 R:[[.24,.04,.24,.96],[.24,.95,.5,.95],[.24,.48,.5,.48],...curva(.5,.715,.28,.235,.5,-.5,5),[.48,.48,.84,.04],pata(.24,.04),pata(.86,.04,.1)],
 Z:[[.14,.95,.86,.95],[.86,.95,.14,.05],[.14,.05,.86,.05],[.14,.95,.14,.8],[.86,.05,.86,.2]],
 O:curva(.5,.5,.37,.46,0,2,10),2:[...curva(.5,.7,.3,.26,1,-.2,5),[.72,.55,.18,.05],[.18,.05,.84,.05]],
 0:curva(.5,.5,.3,.46,0,2,8),3:[...curva(.46,.73,.3,.23,.8,-.5,5),...curva(.46,.27,.34,.23,.5,-.8,5)]
}
function* fronton(k,d,R){
 // En la boca sur, bajo la cumbrera: tabla blanca con el nombre y el año.
 const s=-d.medio+.12,y=R(s)-.42,pend=d.alero/d.ala,W=2.15,F=y-1.04,blanco='#e6e2d6',oro='#a68a58',alto=t=>y-abs(t)*pend
 const {cara}=k
 for(const t of [-1,1]){
  cara([[s,0,F],[s,t*W,F],[s,t*W,max(F+.12,alto(W))],[s,0,y]],blanco,[-1,0,0]);cara([[s+.06,0,F],[s+.06,t*W,F],[s+.06,t*W,max(F+.12,alto(W))],[s+.06,0,y]],blanco,[1,0,0])
 }
 if(k.n<2)return
 // Quien llega por la rampa mira hacia el norte: su izquierda es t negativo.
 const trazo=(g,x,b,w,h,f)=>{for(const [x0,y0,x1,y1] of letras[g]){
  const a=[x+x0*w,b+y0*h],e=[x+x1*w,b+y1*h],l=hypot(e[0]-a[0],e[1]-a[1]);if(l<.004)continue
  const m=[-(e[1]-a[1])/l*f,(e[0]-a[0])/l*f]
  cara([[a[0]+m[0],a[1]+m[1]],[e[0]+m[0],e[1]+m[1]],[e[0]-m[0],e[1]-m[1]],[a[0]-m[0],a[1]-m[1]]].map(([t,v])=>[s-.03,t,v]),oro,[-1,0,0])
 }}
 const nombre='JENNYGARZON',w=.315
 for(let i=0;i<nombre.length;i++){const x=(i-nombre.length/2)*w,m=abs(x+w/2);trazo(nombre[i],x+.02,F+.09,w-.04,max(.2,alto(m)-F-.36),.026)}
 yield
 for(let i=0;i<4;i++)trazo('2003'[i],(i-2)*.11,F+.8,.09,.09,.009)
}
// Muros de las rampas: concreto macizo del piso al suelo.
function* muros(k,rampa,ancho,altura){
 const {b}=k,c='#96928a',y=cotasPieza(rampa,altura),q=rampa.map((p,i)=>[p[0],p[1],y[i]])
 for(let i=1;i<q.length;i++){
  const [a,e]=[q[i-1],q[i]],l=hypot(e[0]-a[0],e[1]-a[1]),m=[-(e[1]-a[1])/l*ancho/2,(e[0]-a[0])/l*ancho/2]
  for(const t of [-1,1]){
   const A=[a[0]+m[0]*t,a[1]+m[1]*t],E=[e[0]+m[0]*t,e[1]+m[1]*t],f=(p,y)=>[p[0],y-altura(...p),p[1]]
   const r=[f(A,altura(...A)-.3),f(E,altura(...E)-.3),f(E,e[2]-.06),f(A,a[2]-.06)]
   b.face('solid',t>0?r.reverse():r,c)
  }
 }
 yield
}
// Quien camina abajo choca con los estribos y con la parte alta de las rampas.
export function obstaculos(id,rect,altura){
 for(const [celda,d] of [[celdaGuadua,datos.guadua],[celdaGemelo,datos.gemelo]])if(id===celda)for(const v of [-1,1]){
  const g=d===datos.guadua,a=APOYO-.7,c=APOYO+(g?3.2:1.6),[x,z]=d.e.en(v*(a+c)/2);rect(x,z,c-a,g?5.1:3.4,Math.atan2(d.e.u[1],d.e.u[0]))
 }
 for(const [celda,r,w] of [[celdaGuadua,rampaSur,3.2],[celdaGemelo,rampaNorte,3]])if(id===celda){
  const y=cotasPieza(r,altura)
  // La rampa es maciza: cerrada desde donde ya no se alcanza de un paso, para que nadie quede entre sus dos muros.
  for(let i=1;i<r.length;i++){
   const [a,e]=[r[i-1],r[i]],l=hypot(e[0]-a[0],e[1]-a[1]),m=ceil(l/.9),h=k=>{const x=lerp(a[0],e[0],k/m),z=lerp(a[1],e[1],k/m);return lerp(y[i-1],y[i],k/m)-altura(x,z)}
   // Hasta PASO sólo se cierran los costados: una bicicleta que sube todavía choca con lo que está a ras.
   for(let k=0,desde=0,antes=0;k<=m;k++){
    const alto=k<m?max(h(k),h(k+1)):0,tipo=alto>PASO?2:alto>.42?1:0
    if(tipo===antes&&k<m)continue
    if(antes){
     const f=(desde+k)/2/m,x=lerp(a[0],e[0],f),z=lerp(a[1],e[1],f),g=Math.atan2(e[1]-a[1],e[0]-a[0]),L=l*(k-desde)/m
     if(antes===2)rect(x,z,L,w,g);else for(const t of [-1,1])rect(x-(e[1]-a[1])/l*t*(w/2-.05),z+(e[0]-a[0])/l*t*(w/2-.05),L,.12,g)
    }
    desde=k;antes=tipo
   }
  }
 }
}
export function* dibujarPuentes(b,id,n,altura){
 for(const [celda,d,rampa,ancho] of [[celdaGuadua,datos.guadua,rampaSur,3.2],[celdaGemelo,datos.gemelo,rampaNorte,3]]){
  if(id!==celda)continue
  const k=pincel(b,altura,d,n===2),D=piso(d,altura),alto=D(0)+d.cumbrera,R=s=>alto-d.cae*(1-cos(PI*min(1,abs(s)/d.medio)))/2
  yield* cubierta(k,d,R,n);yield* arcos(k,d,D,R,n);yield* estribos(k,d,D,n)
  if(d===datos.guadua&&n){
   k.n=n;yield* fronton(k,d,R)
   // Baranda que cierra el muñón de la rampa vieja, al norte.
   const s=finGuadua+5.9,y=D(finGuadua);for(const h of n===2?[.3,.55,.8,1.05]:[1.05])k.vara([s,-1.55,y+h],[s,1.55,y+h],h>1?.045:.022,'#d9a82c',4)
  }
  yield* muros(k,rampa,ancho,altura)
 }
}
