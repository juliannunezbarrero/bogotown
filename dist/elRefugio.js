// Conjunto El Refugio, Calle 22B # 63-24. Calcado de fotos de calle de marzo de 2025 desde la 22B, la 23A y la
// Carrera 64: ladrillo tomate, torres vidriadas con aleta de concreto, arco y piñón, bandejas curvas de concreto,
// cubiertas verdes de cobre y la portería de ladrillo con los dos garajes a media altura.
import {registrarRampas,rampaDibujo,muretes} from './rampaSotano.js'
import {lad,con,sol,vid,met,negro,marco,ventana,baranda,bandeja,seto,matera,globo,tonoVidrio,semilla} from './salitreCPiezas.js'
const {hypot,cos,sin,PI,max,min,round}=Math
export const cuerpo=2213189127,porteria=2213189128
const muro=0xbf7a5d,sombra=0xa6664e,gris=0xa5a59d,aleta=0x8f949a,cobre=0x5f7d66,limahoya=0x4e6855,dintel=0x8d5040
const A=2.62,H=19.7,BAHIA=16.4
// Por lado largo: centro de cada torre vidriada. Entre torres van dos bahías con bandejas y una franja hundida.
const torres={2:[9,28,47],8:[9,28,47],26:[9,28,47],32:[9,28,47],17:[9.4,30.3,51.3],35:[3.1,15.9]}
const punteras=new Set([3,7,27,31])
function torre(k,s,n,id){
 const w=4.5,B=H+.5,cima=B+2.05,d=.55,a=.95
 k.cu(lad,muro,s-w/2,-.3,w,B+.3,-.05,d)
 k.cara(lad,muro,[k.P(s-w/2,B,d),k.P(s+w/2,B,d),k.P(s,cima,d)],[0,0,w/3,0,w/6,.7])
 // Caballete de la torre, que muere contra la cubierta.
 const f=-3.1,q=(x,y,e)=>k.P(x,y,e)
 k.cara(con,cobre,[q(s-w/2-.2,B-.1,d+.2),q(s,cima+.08,d+.2),q(s,cima+.08,f),q(s-w/2-.2,B-.1,f)])
 k.cara(con,limahoya,[q(s,cima+.08,f),q(s,cima+.08,d+.2),q(s+w/2+.2,B-.1,d+.2),q(s+w/2+.2,B-.1,f)])
 if(n)for(const t of [-1,1])b2(k,dintel,s+t*(w/2+.2),B-.1,s,cima+.08,d+.21,.16)
 // Dos hileras de ventanal con antepecho de concreto.
 k.pa(con,gris,s-1.62,.35,3.24,18.1,d+.02)
 for(let j=0;j<7;j++)for(const t of [-1,1]){
  const y=j*A+.95,x=s+t*a-.7
  if(n)ventana(k,x,y,1.4,j===6?1.3:1.55,tonoVidrio(semilla(id,round(s),j,t+2),.34),d+.02,n,negro,2)
  else k.pa(vid,0x6f797b,x,y,1.4,1.5,d+.09)
 }
 // Arco: abanico de vidrio con su rosca.
 const N=n===2?10:6,y=18.45,r=1.62
 for(let i=0;i<N;i++){
  const u=i*PI/N,v=(i+1)*PI/N,p=(g,R,e)=>k.P(s+R*cos(g),y+R*.98*sin(g),e)
  k.cara(vid,0x707c80,[k.P(s,y,d+.07),p(u,r,d+.07),p(v,r,d+.07)],[.5,0,1,1,0,1])
  if(n===2)k.cara(lad,dintel,[p(u,r,d+.09),p(u,r+.2,d+.09),p(v,r+.2,d+.09),p(v,r,d+.09)],[0,0,.1,0,.1,.1,0,.1])
 }
 k.cu(con,aleta,s-.17,.1,.34,20.2,d,d+.42)
}
// Listón inclinado de remate en el plano de la fachada.
function b2(k,c,x0,y0,x1,y1,d,g){
 const q=[k.P(x0,y0,d),k.P(x1,y1,d),k.P(x1,y1+g,d),k.P(x0,y0+g,d)]
 k.cara(sol,c,x1>x0?q:[q[1],q[0],q[3],q[2]])
}
function bahia(k,s,n,id){
 const w=4.3,d=.62
 k.cu(lad,muro,s-w/2,-.3,w,BAHIA+.3,-.05,d,dintel)
 if(n===2)k.cu(lad,dintel,s-w/2-.05,BAHIA-.16,w+.1,.16,d,d+.07)
 k.pa(con,gris,s-1.55,.55,3.1,14.75,d+.015)
 for(let j=0;j<6;j++){
  const y=j*A+.85,curva=j===2||j===4
  for(const t of [-1,1])ventana(k,s+t*.78-.7,y+.12,1.4,1.42,tonoVidrio(semilla(id,round(s),j,t+5)),d+.02,n,negro,2)
  if(n===2)k.pa(lad,muro,s-.08,y+.05,.16,1.55,d+.1)
  if(curva){
   bandeja(k,s,y-.92,3.7,1.02,d,.72,gris,n)
   if(n===2)k.va(negro,[s-1.8,y+.24,d+.42],[s+1.8,y+.24,d+.42],.022,4)
  }
  // El ladrillo vuelve a cerrar bajo las ventanas sin antepecho de concreto.
  else if(j===3||j===5)k.pa(lad,muro,s-1.56,y-1.05,3.12,1.08,d+.03)
 }
 for(const t of [-1,1])ventana(k,s+t*1-.42,17.75,.84,.95,tonoVidrio(semilla(id,round(s),9,t+2)),0,n)
}
function franja(k,s,n,id,ancha){
 // Franja hundida junto a la torre: ventana angosta y bandejita que alterna de piso.
 for(let j=0;j<7;j++){
  const w=ancha?1.7:.92,y=j*A+1
  ventana(k,s-w/2,y,w,j===6?1.05:1.4,tonoVidrio(semilla(id,round(s*3),j,1),.2),0,n,negro,ancha?2:1)
  if(!ancha&&j&&j<6&&(j+round(s))%2===0)bandeja(k,s,y-.9,1.5,.98,0,.52,gris,n===2?1:n)
  if(ancha&&n===2)baranda(k,[[s-.9,.06],[s+.9,.06]],y-.25,.8,n)
 }
}
function oculo(k,s,y,r,d,n){
 const N=n===2?16:8
 for(let i=0;i<N;i++){
  const p=(g,R,e)=>k.P(s+R*cos(g*2*PI/N),y+R*sin(g*2*PI/N),e)
  k.cara(sol,0x2a2320,[k.P(s,y,d+.03),p(i,r,d+.03),p(i+1,r,d+.03)],[.5,.5,1,0,1,1])
  if(n===2)k.cara(lad,dintel,[p(i,r,d+.05),p(i,r+.13,d+.05),p(i+1,r+.13,d+.05),p(i+1,r,d+.05)],[0,0,.1,0,.1,.1,0,.1])
 }
}
function* lado(k,i,n,id){
 const {L}=k,T=torres[i]??[]
 k.pa(lad,muro,0,-.3,L,H+.3)
 k.pa(sol,cobre,0,H-.12,L,.24,.1)
 if(punteras.has(i)){
  const c=L/2,cima=H+2.35
  k.cara(lad,muro,[k.P(0,H,0),k.P(L,H,0),k.P(c,cima,0)],[0,0,L/3,0,L/6,.8])
  if(n){
   b2(k,dintel,0,H,c,cima,.05,.16);b2(k,dintel,L,H,c,cima,.05,.16)
   oculo(k,c,H+1.05,.36,0,n)
   for(const t of [-1,1])ventana(k,c+t*1.35-.5,H-1.75,1,1,tonoVidrio(semilla(id,i,8,t+1),.6),0,n)
  }
  // Mocheta con ventana en cada piso y antepecho de concreto; al lado, la hilera de los baños y la bajante.
  const izq=i===7||i===31?-1:1,m=c+izq*1.35
  k.cu(lad,muro,m-1.05,2.2,2.1,BAHIA-2.2,-.05,.7,dintel)
  for(let j=0;j<6;j++){
   ventana(k,m-.42,j*A+(j?.98:.7),.84,1.35,tonoVidrio(semilla(id,i,j,3),.55),j?.7:0,n)
   if(j===2||j===3)k.pa(con,gris,m-.45,j*A-.27,.9,1.2,.72)
   if(n===2)ventana(k,c-izq*1.05-.2,j*A+1.7,.42,.62,0x4b5458,0,n,negro,1)
  }
  if(n)k.va(negro,[c-izq*2.1,0,.09],[c-izq*2.1,H,.09],.075,n===2?6:4)
  yield;return
 }
 if(!T.length){
  if(L<2.5)return
  const N=max(1,round(L/3))
  for(let j=0;j<7;j++)for(let q=0;q<N;q++)ventana(k,(q+.5)*L/N-.5,j*A+1,1,1.25,tonoVidrio(semilla(id,i,j,q)),0,n)
  yield;return
 }
 const ocupado=[]
 for(const s of T){torre(k,s,n,id);ocupado.push([s-2.3,s+2.3]);yield}
 for(const s of T)for(const t of [-1,1]){
  const x=min(L-2.2,max(2.2,s+t*6.75))
  if(i===35)continue
  if(ocupado.some(([a,c])=>x-2.15<c&&x+2.15>a))continue
  bahia(k,x,n,id);ocupado.push([x-2.15,x+2.15]);yield
 }
 ocupado.sort((a,c)=>a[0]-c[0])
 let x=0
 for(const [a,c] of [...ocupado,[L,L]]){
  const w=a-x,m=(a+x)/2
  if(w>2.6&&w<3.4||i===35&&w>6){franja(k,m,n,id,true);oculo(k,m,H-1.15,.75,0,n)}
  if(i===35&&w>6)for(const t of [-1,1])franja(k,m+t*2.8,n,id)
  else if(w>=1.6&&w<=2.6)franja(k,m,n,id)
  else if(w>.9&&w<1.6)k.cu(con,aleta,m-.24,0,.48,H-2.3,0,.16)
  x=c
 }
 yield
}
// Cubierta a dos aguas que corre por cada crujía larga.
function cubierta(k,n){
 const {L}=k,W=5.2,c=H+2.3,y=H+.05
 k.losa(con,cobre,[[0,y,.25],[L,y,.25],[L,c,-W/2],[0,c,-W/2]])
 k.losa(con,limahoya,[[0,c,-W/2],[L,c,-W/2],[L,y,-W],[0,y,-W]])
 for(const s of [0,L])k.doble(lad,muro,[[s,y,0],[s,y,-W],[s,c,-W/2],[s,c,-W/2]].slice(0,3))
 if(n===2)for(let s=2;s<L;s+=2.4)k.losa(sol,0x567260,[[s,y+.03,.25],[s+.07,y+.03,.25],[s+.07,c+.03,-W/2],[s,c+.03,-W/2]])
}
export function* dibujarCuerpo(b,T,r,n,altura,base,tapar){
 const ks=r.map((a,i)=>marco(b,a,r[(i+1)%r.length],base,altura))
 for(const [i,k] of ks.entries()){yield* lado(k,i,n,cuerpo);yield}
 tapar(b,T,r,H-.2,con,0x83837b,base,altura)
 for(const i of [2,8,26,32,17,35])cubierta(ks[i],n)
 yield
}

// ── Portería ────────────────────────────────────────────────────────────────
// Origen en el centro de la puerta, sobre el plano del muro; d crece hacia la 22B.
export const origen=[-3522.2,5829.9],eje=[.953,.303]
export function marcoPorteria(b,altura){
 const [x,z]=origen,[u,v]=eje,m=23.4
 const k=marco(b,[x-u*m,z-v*m],[x+u*m,z+v*m],altura(x,z),altura);k.m=m
 return k
}
const PISO=.9
// Dos rampas bajan 1,6 m entre muretes, del andén a la boca del sótano (fotos de calle de marzo de 2025). El dintel queda
// medio metro sobre el andén y encima corre el jardín del patio.
export const rampas=[-1,1].map(t=>({en:origen,eje,s:t*6.98,medio:2.33,arriba:7,abajo:.9,boca:-1.3,caida:1.6,fondo:2.9}))
registrarRampas('Parqueadero El Refugio','-14_23',rampas)
export function* dibujarPorteria(b,n,altura){
 const k=marcoPorteria(b,altura),c=k.m,X=s=>c+s
 const caja=(m,col,s0,s1,y0,y1,d0,d1,t)=>k.bo(m,col,X(s0),y0,s1-s0,y1-y0,d0,d1,t)
 const tierra=0xb27a63,alto=3.95
 for(const t of [-1,1]){
  const e=(a,z)=>t<0?[-z,-a]:[a,z]
  // Muro pantalla: machón, vano con reja y extremo macizo. El vano del patio cae sobre la boca del garaje.
  caja(lad,muro,...e(1.75,4.6),0,1.95,-.35,0);caja(lad,muro,...e(1.75,4.6),3.25,alto,-.35,0)
  caja(lad,muro,...e(1.75,2.05),1.95,3.25,-.35,0);caja(lad,muro,...e(3.45,4.6),1.95,3.25,-.35,0)
  caja(lad,muro,...e(9.35,12.3),0,alto,-.35,0)
  caja(lad,muro,...e(4.6,9.35),3.25,alto,-.35,0);caja(lad,muro,...e(4.6,9.35),.5,1.6,-.35,0)
  caja(lad,dintel,...e(1.7,12.35),alto,alto+.14,-.42,.07)
  // Jardín alto sobre la boca: tapa el hueco y se ve por el vano, detrás de la reja.
  caja(con,sombra,...e(4.2,9.75),.5,1.2,-4.3,-.35,0x4c6238)
  rampaDibujo(k,rampas[t<0?0:1],n,{ladrillo:muro,tapa:dintel,dintel,alturas:t<0?[[1.5,.3],[1.35,.35]]:[[1.35,.35],[1.5,.3]]})
  if(n)ventana(k,X(e(2.05,3.45)[0]),1.95,1.4,1.3,0x3f4a4e,-.2,n)
  else continue
  baranda(k,[[X(t*4.6),-.17],[X(t*9.35),-.17]],1.6,1.65,n,negro,.15,false,con)
  // Señal redonda sobre el dintel; el número no se lee en la foto.
  if(n===2)for(const [r,c0,d] of [[.24,0xb3262b,.05],[.17,0xe9e7df,.065]])for(let q=0;q<12;q++){const g=v=>k.P(X(t*6.98)+r*cos(v*PI/6),1.02+r*sin(v*PI/6),d);k.cara(con,c0,[k.P(X(t*6.98),1.02,d),g(q),g(q+1)],[0,0,.1,0,.1,.1])}
  // Flecha amarilla del acceso vehicular.
  const f=X(t*7),D=t<0?-1:1
  k.losa('paint',0xe0b23a,[[f-.16,.31,D>0?8:8.5],[f+.16,.31,D>0?8:8.5],[f+.16,.31,D>0?7.25:7.75],[f-.16,.31,D>0?7.25:7.75]])
  const p=D>0?8:7.75,g=D>0?8.5:7.25
  k.cara('paint',0xe0b23a,(D>0?[[f-.45,.31,p-.1],[f,.31,g],[f+.45,.31,p-.1]]:[[f-.45,.31,p],[f+.45,.31,p],[f,.31,g]]).map(q=>k.P(...q)),[0,0,1,0,.5,1])
  // Rampa peatonal de ladrillo a los lados de las gradas.
  const [i,o]=e(2.15,4.24)
  k.losa('paving',tierra,[[X(i),.2,6],[X(o),.2,6],[X(o),PISO,1.7],[X(i),PISO,1.7]])
  k.doble(lad,muro,[[X(t*2.15),0,1.7],[X(t*2.15),0,6],[X(t*2.15),.2,6],[X(t*2.15),PISO,1.7]])
  // Jardín del patio detrás del muro y cierre de reja hasta las alas.
  seto(k,X(e(4.7,9.2)[0]),4.5,-2.2,-1.2,1.2,.8,n,0x3f5c2c,con)
  k.bo(lad,muro,X(e(12.3,22.9)[0]),0,10.6,.5,-.3,0,dintel)
  baranda(k,[[X(t*12.35),-.15],[X(t*22.9),-.15]],.48,2,n,negro,.15)
  matera(k,X(e(12.9,17.6)[0]),4.7,.25,1.6,.32,muro,n)
  globo(k,X(t*1.45),3.12,.42);globo(k,X(t*9.75),3.6,.22)
  if(n===2)k.va(negro,[X(t*1.45),2.92,.3],[X(t*1.45),2.92,.44],.03,4)
  matera(k,X(e(2.2,3.7)[0]),1.5,.15,.75,PISO+.45,muro,n)
  // Setos podados junto al andén, al pie de las alas.
  seto(k,X(e(15.4,22.8)[0]),7.4,4.6,5.5,0,1.05,n)
  yield
 }
 // Cuerpo de la puerta con piñón, óculo y nombre.
 caja(lad,muro,-1.75,1.75,0,4.3,-5.2,.3,0x7d5143)
 for(const d of [.3,-5.2]){const q=[k.P(X(-1.75),4.3,d),k.P(X(1.75),4.3,d),k.P(X(0),5.35,d)];k.cara(lad,muro,d>0?q:q.reverse(),[0,0,1.1,0,.55,.35])}
 k.losa(con,0x86604f,[[X(-1.95),4.24,.45],[X(0),5.42,.45],[X(0),5.42,-5.3],[X(-1.95),4.24,-5.3]])
 k.losa(con,0x7a5648,[[X(0),5.42,-5.3],[X(0),5.42,.45],[X(1.95),4.24,.45],[X(1.95),4.24,-5.3]])
 if(!n)return
 oculo(k,X(0),4.42,.36,.3,n)
 // Aviso en letra hierro de trazo grueso, con la cola de la R bajo las demás.
 const w=[['E',-1.12,.33,.24],['L',-.82,.33,.17],['R',-.4,.36,.26],['E',-.1,.27,.17],['F',.13,.27,.17],['U',.38,.27,.2],['G',.64,.27,.21],['I',.83,.27,.05],['O',1.04,.27,.22]]
 for(const [l,s,h,a] of w)k.texto(l,X(s),3.52,a,h,.06,0x1b1918,.33)
 k.pa(sol,0x1b1918,X(-.2),3.44,.86,.045,.33)
 k.pa(sol,0x5e3a27,X(-.98),PISO,1.96,2.42,.32)
 for(const t of [-1,1]){
  const a=X(t<0?-.92:.04)
  k.pa(sol,0x7a4c31,a,PISO+.05,.88,2.3,.34)
  for(let i=0;i<2;i++)for(let j=0;j<3;j++)k.pa(vid,0x5b5a50,a+.09+i*.37,PISO+.98+j*.43,.31,.37,.36)
  k.pa(met,0xb7a878,X(t*.1)-.02,PISO+.85,.04,.32,.37)
 }
 caja('paving',tierra,-4.24,4.24,0,PISO,0,1.7)
 for(let i=0;i<5;i++)caja('paving',i%2?0xa8a49a:0x9c988e,-2.15,2.15,0,PISO-(i+1)*.15,1.7+i*.36,2.06+i*.36)
 k.losa('paving',tierra,[[X(-2.15),.21,6],[X(2.15),.21,6],[X(2.15),.21,3.4],[X(-2.15),.21,3.4]])
 k.va(negro,[X(2.5),PISO,1.2],[X(2.5),7.4,1.2],.05,6)
 yield
}
// Lo que estorba el paso: muro, garajes, terraza y rejas del frente.
export function muros(rect,altura=()=>0){
 const k=marcoPorteria(null,altura),pon=(s0,s1,d0,d1)=>{const [x,z]=k.xz(k.m+(s0+s1)/2,(d0+d1)/2);rect(x,z,s1-s0,d1-d0,k.giro)}
 pon(-22.9,22.9,-.35,.1);pon(-1.75,1.75,-5.2,.3);pon(-4.24,4.24,0,1.7)
 for(const [s,d,w,l] of rampas.flatMap(muretes))pon(s-w/2,s+w/2,d-l/2,d+l/2)
 for(const t of [-1,1]){const [a,c]=t<0?[-22.8,-15.4]:[15.4,22.8];pon(a,c,4.6,5.5)}
}
