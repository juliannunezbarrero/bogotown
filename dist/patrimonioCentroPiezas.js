// Piezas de arquitectura clásica para los hitos de patrimonioCentro.js: cornisas que quiebran con sus columnas,
// columnas con capitel, arcos, cúpulas nervadas, estatuas y letras en trazo.
// Marco de fachada w={o,d,n,y}: t corre de izquierda a derecha vista desde la calle, y es la altura sobre w.y y s sale hacia la calle.
const {hypot,cos,sin,PI,abs,max,min,sign,round,floor,ceil}=Math
export const PIEDRA='concretoFoto',LAD='ladrilloFoto'
export const frente=(a,z)=>{const l=hypot(z[0]-a[0],z[1]-a[1]),d=[(z[0]-a[0])/l,(z[1]-a[1])/l];return {o:[(a[0]+z[0])/2,(a[1]+z[1])/2],d,n:[-d[1],d[0]],l}}
export const en=(f,t,s=0)=>[f.o[0]+f.d[0]*t+f.n[0]*s,f.o[1]+f.d[1]*t+f.n[1]*s]
// Marco paralelo, corrido y girado un múltiplo de 90°: 1 mira a la derecha, 2 atrás y 3 a la izquierda.
export const girado=(f,t,s,q=0)=>{let {d,n}=f;for(let i=0;i<q;i++){[d,n]=[[-n[0],-n[1]],d]}return {o:en(f,t,s),d,n}}
export const enMarco=(f,x,z)=>{const u=x-f.o[0],v=z-f.o[1];return [u*f.d[0]+v*f.d[1],u*f.n[0]+v*f.n[1]]}
export const azar=(x,z,k=0)=>{const h=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return h-floor(h)}
const canales=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))
export const tono=(c,f)=>'#'+canales(c).map(v=>max(0,min(255,round(v*f))).toString(16).padStart(2,'0')).join('')
export const rect=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]]
export const arco=(cx,cy,rx,ry,a0,a1,n)=>Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*PI/180;return [cx+cos(a)*rx,cy+sin(a)*ry]})
// Vano de medio punto: contorno en sentido antihorario desde la esquina de abajo a la izquierda.
export const medioPunto=(c,w,y0,y1,n=10)=>[[c-w/2,y0],[c+w/2,y0],...arco(c,y1-w/2,w/2,w/2,0,180,n)]
const area=p=>p.reduce((s,[x,y],i)=>s+x*p[(i+1)%p.length][1]-y*p[(i+1)%p.length][0],0)
// Recorrido de una cornisa que quiebra: tramos [t0,t1,s] contiguos, con regreso al muro en las puntas.
export const quiebros=(tramos,fondo)=>[[tramos[0][0],fondo],...tramos.flatMap(([a,b,s])=>[[a,s],[b,s]]),[tramos.at(-1)[1],fondo]].filter((p,i,l)=>!i||hypot(p[0]-l[i-1][0],p[1]-l[i-1][1])>1e-4)
export const simetrico=t=>[...t.map(([a,b,s])=>[-b,-a,s]).reverse(),...t]

// n: 2 con todo el detalle, 0 en volumen. lejos quita además columnas, pilastras y el remate de las cornisas.
export function taller(b,altura,T,n,lejos=false){
 const baja=([x,y,z])=>[x,y-altura(x,z),z]
 // Cara de tres o cuatro puntos con la normal hacia (nx,ny,nz).
 function poli(m,c,p,nx,ny,nz){
  const [a,q,r]=p,e=p[3]??q,ux=r[0]-a[0],uy=r[1]-a[1],uz=r[2]-a[2],vx=e[0]-q[0],vy=e[1]-q[1],vz=e[2]-q[2]
  let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx
  if(p.length===3){const f=[q[0]-a[0],q[1]-a[1],q[2]-a[2]];x=f[1]*uz-f[2]*uy;y=f[2]*ux-f[0]*uz;z=f[0]*uy-f[1]*ux}
  if(x*x+y*y+z*z<1e-10)return
  if(x*nx+y*ny+z*nz<0)p=p.slice().reverse()
  const plano=abs(ny)>.8*hypot(nx,ny,nz),h=hypot(nx,nz)||1
  b.face(m,p.map(baja),c,p.flatMap(([x,y,z])=>plano?[x%100*.5,z%100*.5]:[((x%100)*nz-(z%100)*nx)/h*.5,y%50*.5]))
 }
 const P=(w,t,y,s)=>{const q=en(w,t,s);return [q[0],w.y+y,q[1]]}
 const cara=(w,m,c,p,s)=>poli(m,c,p.map(([t,y])=>P(w,t,y,s)),w.n[0],0,w.n[1])
 const panel=(w,m,c,t0,t1,y0,y1,s)=>cara(w,m,c,rect(t0,t1,y0,y1),s)
 // Hacia (lt,ly,ls) del marco.
 const hacia=(w,m,c,p,lt,ly,ls)=>poli(m,c,p.map(q=>P(w,...q)),w.d[0]*lt+w.n[0]*ls,ly,w.d[1]*lt+w.n[1]*ls)
 function lamina(w,m,c,contorno,s,huecos=[]){
  const v=q=>q.map(p=>new T.Vector2(p[0],p[1])),todos=[contorno,...huecos].flat()
  for(const k of T.ShapeUtils.triangulateShape(v(contorno),huecos.map(v)))cara(w,m,c,k.map(i=>todos[i]),s)
 }
 function canto(w,m,c,l,s0,s1,lado=1,cerrado=false){
  for(let i=0;i<l.length-(cerrado?0:1);i++){
   const [a,e]=l[i],[q,g]=l[(i+1)%l.length],L=hypot(q-a,g-e);if(L<1e-4)continue
   hacia(w,m,c,[[a,e,s0],[q,g,s0],[q,g,s1],[a,e,s1]],-(g-e)/L*lado,(q-a)/L*lado,0)
  }
 }
 // Contorno con relieve: cara y cantos.
 function relieve(w,m,c,p,s0,s1,huecos=[]){
  lamina(w,m,c,p,s1,huecos);canto(w,m,c,p,s0,s1,area(p)>0?-1:1,true)
  for(const h of huecos)canto(w,m,c,h,s0,s1,area(h)>0?1:-1,true)
 }
 // Vano hundido: derrame y fondo.
 function vano(w,p,s0,s1,mj,cj,m,c){
  canto(w,mj,cj,p,s0,s1,area(p)>0?1:-1,true);if(m)lamina(w,m,c,p,s0)}
 // Moldura entre dos líneas de igual número de puntos (arquivoltas, aros).
 function moldura(w,m,c,A,B,s0,s1,cerrado=false,plana=false){
  for(let i=0;i<A.length-(cerrado?0:1);i++){const j=(i+1)%A.length;cara(w,m,c,[A[i],A[j],B[j],B[i]],s1)}
  if(!n||plana)return
  const g=sign((A[1][0]-A[0][0])*(B[0][1]-A[0][1])-(A[1][1]-A[0][1])*(B[0][0]-A[0][0]))||1
  canto(w,m,c,A,s0,s1,-g,cerrado)
 }
 const arquivolta=(w,m,c,t,y,r0,r1,s0,s1,N=n?10:8)=>moldura(w,m,c,arco(t,y,r1,r1,0,180,N),arco(t,y,r0,r0,0,180,N),s0,s1)
 function caja(w,m,c,t0,t1,y0,y1,s0,s1,{mt=m,ct=c,bajo=y0>.4,fondo=false}={}){
  panel(w,m,c,t0,t1,y0,y1,s1)
  hacia(w,m,c,[[t0,y0,s0],[t0,y0,s1],[t0,y1,s1],[t0,y1,s0]],-1,0,0)
  hacia(w,m,c,[[t1,y0,s0],[t1,y0,s1],[t1,y1,s1],[t1,y1,s0]],1,0,0)
  hacia(w,mt,ct,[[t0,y1,s0],[t1,y1,s0],[t1,y1,s1],[t0,y1,s1]],0,1,0)
  if(bajo)hacia(w,m,c,[[t0,y0,s0],[t1,y0,s0],[t1,y0,s1],[t0,y0,s1]],0,-1,0)
  if(fondo)hacia(w,m,c,[[t0,y0,s0],[t1,y0,s0],[t1,y1,s0],[t0,y1,s0]],0,0,-1)
 }
 const tapa=(w,m,c,p,y,abajo=false)=>{for(const k of T.ShapeUtils.triangulateShape(p.map(q=>new T.Vector2(q[0],q[1])),[]))hacia(w,m,c,k.map(i=>[p[i][0],y,p[i][1]]),0,abajo?-1:1,0)}
 // Perfil [[vuelo,y]] barrido por un recorrido [[t,s]] de izquierda a derecha, con ingletes. c puede ser una lista por tramo del perfil.
 function cornisa(w,m,c,ruta,perfil,cerrada=false){
  if(!n&&perfil.length>2){const v=perfil.reduce((a,p)=>p[0]>a[0]?p:a);perfil=lejos?[perfil[0],v]:[perfil[0],v,perfil.at(-1)];if(Array.isArray(c))c=c[0]}
  const N=ruta.length,nor=(i)=>{const a=ruta[i],q=ruta[(i+1)%N],l=hypot(q[0]-a[0],q[1]-a[1]);return [-(q[1]-a[1])/l,(q[0]-a[0])/l]}
  const M=ruta.map((_,i)=>{const e=cerrada||i?nor((i+N-1)%N):null,f=cerrada||i<N-1?nor(i):null;if(!e||!f)return e??f;const k=1+e[0]*f[0]+e[1]*f[1];return k<.15?e:[(e[0]+f[0])/k,(e[1]+f[1])/k]})
  const pt=(i,[v,y])=>[ruta[i][0]+M[i][0]*v,y,ruta[i][1]+M[i][1]*v]
  for(let i=0;i<N-(cerrada?0:1);i++){const q=(i+1)%N,e=nor(i);for(let j=1;j<perfil.length;j++){
   const A=perfil[j-1],B=perfil[j],dv=B[0]-A[0],dy=B[1]-A[1]
   hacia(w,m,Array.isArray(c)?c[j-1]:c,[pt(i,A),pt(q,A),pt(q,B),pt(i,B)],e[0]*dy,-dv,e[1]*dy)
  }}
 }
 // Sólido de revolución: perfil [[r,y]] de abajo hacia arriba. c: color o función (i,j).
 function revolucion([x,z],y0,perfil,N,m,c,{giro=0,a0=0,a1=2*PI,ex=1,ez=1}={}){
  const pt=(r,y,i)=>{const a=giro+a0+(a1-a0)*i/N;return [x+cos(a)*r*ex,y0+y,z+sin(a)*r*ez]}
  for(let j=1;j<perfil.length;j++){
   const [r,y]=perfil[j-1],[q,h]=perfil[j]
   for(let i=0;i<N;i++){
    const a=giro+a0+(a1-a0)*(i+.5)/N,col=typeof c==='function'?c(i,j-1):c,A=pt(r,y,i),B=pt(r,y,i+1),C=pt(q,h,i+1),D=pt(q,h,i)
    poli(m,col,q<.004?[A,B,D]:r<.004?[A,C,D]:[A,B,C,D],cos(a)*(h-y),r-q,sin(a)*(h-y))
   }
  }
 }
 // Columna estriada con basa y capitel de hojas. r: radio en la basa.
 function columna(w,t,s,y0,y1,r,c,{cap=r*2.3,m=PIEDRA}={}){
  if(lejos)return
  const p=en(w,t,s),o=tono(c,.8),h=y1-cap,v={giro:Math.atan2(w.n[1],w.n[0]),a0:-1.95,a1:1.95}
  if(!n){revolucion(p,w.y,[[r,y0],[r*.9,y1]],3,m,c,v);return}
  revolucion(p,w.y,[[r*1.3,y0],[r*1.3,y0+r*.25],[r*1.05,y0+r*.6]],6,m,c,v)
  revolucion(p,w.y,[[r,y0+r*.6],[r*.87,h]],11,m,i=>i&1?o:c,v)
  revolucion(p,w.y,[[r*.92,h],[r,h+cap*.5],[r*1.42,h+cap*.88]],6,m,c,v)
  caja(w,m,c,t-r*1.4,t+r*1.4,h+cap*.86,y1,s-r*1.4,s+r*1.4,{bajo:true})
  for(let f=0;f<2;f++)for(let i=0;i<3;i++){
   const a=v.giro+(i-1+(f?.5:0))*.95,y=w.y+h+cap*(f?.4:.06),H=cap*.38,pt=(q,g,l)=>[p[0]+cos(a)*q-sin(a)*l,y+g,p[1]+sin(a)*q+cos(a)*l]
   poli(m,f?tono(c,1.05):tono(c,.88),[pt(r*.98,0,-r*.3),pt(r*.98,0,r*.3),pt(r*1.32,H,r*.24),pt(r*1.32,H,-r*.24)],cos(a),-.2,sin(a))
  }
 }
 function pilastra(w,t,a,y0,y1,s0,s1,c,{cap=a*1.1,m=PIEDRA,estrias=true}={}){
  if(lejos)return
  caja(w,m,c,t-a/2,t+a/2,y0,y1,s0,s1);if(!n)return
  caja(w,m,c,t-a*.6,t+a*.6,y0,y0+a*.35,s0,s1+a*.1)
  caja(w,m,c,t-a*.66,t+a*.66,y1-cap*.16,y1,s0,s1+a*.16,{bajo:true})
  if(!n)return
  for(let i=0;i<3;i++){const u=t+(i-1)*a*.36,y=y1-cap*.9;hacia(w,m,tono(c,.9),[[u-a*.15,y,s1+.01],[u+a*.15,y,s1+.01],[u+a*.13,y+cap*.6,s1+a*.12],[u-a*.13,y+cap*.6,s1+a*.12]],0,-.3,1)}
  if(estrias)for(let i=0;i<4;i++){const u=t+(i-1.5)*a*.22;panel(w,m,tono(c,.76),u-a*.045,u+a*.045,y0+a*.5,y1-cap*1.05,s1+.008)}
 }
 // Balaustrada: zócalo, balaustres panzudos y pasamanos.
 function balaustrada(w,t0,t1,y0,y1,s,c,m=PIEDRA){
  const h=y1-y0
  if(n)caja(w,m,c,t0,t1,y0,y0+h*.16,s-.14,s+.14);if(n)caja(w,m,c,t0,t1,y1-h*.16,y1,s-.16,s+.16,{fondo:true})
  if(!n){panel(w,m,tono(c,.7),t0,t1,y0,y1,s);return}
  const N=max(1,round((t1-t0)/.34))
  for(let i=0;i<N;i++)revolucion(en(w,t0+(t1-t0)*(i+.5)/N,s),w.y,[[.1,y0+h*.16],[.05,y0+h*.6],[.08,y1-h*.16]],4,m,c)
 }
 const vara=(w,c,a,q,r,N=n?6:4,m='solid')=>b.rod(m,c,baja(P(w,...a)),baja(P(w,...q)),r,r,N)
 // Figura de pie con túnica. brazo: 0 recogido, 1 levanta el derecho.
 function estatua(w,t,s,y,h,c,{aureola=false,brazo=0,m=PIEDRA}={}){
  const p=en(w,t,s),N=n?7:4,g=Math.atan2(w.d[1],w.d[0])
  revolucion(p,w.y+y,(n?[[.17,0],[.125,.4],[.15,.72],[.13,.8],[.05,.845]]:[[.17,0],[.14,.72],[.05,.845]]).map(([r,k])=>[r*h,k*h]),N,m,(i)=>i&1?tono(c,.86):c,{giro:g,ez:.8})
  revolucion(p,w.y+y,[[.004,.835],[.062,.89],[.055,.96],[.004,1]].map(([r,k])=>[r*h,k*h]),n?6:4,m,c)
  if(!n)return
  const r=h*.036
  vara(w,c,[t+h*.13,y+h*.76,s],[t+h*.17,y+h*.58,s+h*.05],r,3,m);vara(w,c,[t+h*.17,y+h*.58,s+h*.05],[t+h*.04,y+h*.62,s+h*.15],r*.9,3,m)
  if(brazo){vara(w,c,[t-h*.13,y+h*.76,s],[t-h*.23,y+h*.88,s+h*.05],r,3,m);vara(w,c,[t-h*.23,y+h*.88,s+h*.05],[t-h*.27,y+h*1.06,s+h*.08],r*.85,3,m)}
  else{vara(w,c,[t-h*.13,y+h*.76,s],[t-h*.17,y+h*.6,s+h*.06],r,3,m);vara(w,c,[t-h*.17,y+h*.6,s+h*.06],[t-h*.05,y+h*.68,s+h*.15],r*.9,3,m)}
  if(aureola&&n)moldura(w,'solid','#5b574c',arco(t,y+h*.94,h*.1,h*.1,0,360,10),arco(t,y+h*.94,h*.08,h*.08,0,360,10),s-h*.03,s-h*.02,false,true)
 }
 // Reloj: esfera, aro, doce marcas y manecillas.
 function reloj(w,t,y,r,s,{esfera='#ece9dd',aro:ca='#cfc6ab',tinta='#26292b',agujas=true}={}){
  const N=n?18:10
  lamina(w,'solid',esfera,arco(t,y,r,r,0,360,N).slice(0,-1),s);if(!n)return
  moldura(w,PIEDRA,ca,arco(t,y,r*1.17,r*1.17,0,360,N),arco(t,y,r*.98,r*.98,0,360,N),s-.12,s+.07)
  if(!agujas)return
  for(let i=0;i<12;i++){const a=i*PI/6,u=[sin(a),cos(a)],v=[cos(a),-sin(a)],g=r*(i%3?.035:.06);cara(w,'solid',tinta,[[-1,.7],[1,.7],[1,.92],[-1,.92]].map(([q,k])=>[t+u[0]*r*k+v[0]*g*q,y+u[1]*r*k+v[1]*g*q]),s+.012)}
  for(const [a,l,g] of [[2.72,.5,.05],[.62,.74,.035]]){const u=[sin(a),cos(a)],v=[cos(a),-sin(a)];cara(w,'solid',tinta,[[-1,-.14],[1,-.14],[.4,l],[-.4,l]].map(([q,k])=>[t+u[0]*r*k+v[0]*r*g*q,y+u[1]*r*k+v[1]*r*g*q]),s+.02)}
 }
 // Reja de barrotes entre dos puntos [t,s], con puertas abiertas opcionales [desde,hasta] a lo largo.
 function reja(w,a,q,{y=0,alto=1.7,paso=.14,c='#e4dfcd',poste=2.4,g=.022,punta=.12,vanos=[]}={}){
  const l=hypot(q[0]-a[0],q[1]-a[1]),u=[(q[0]-a[0])/l,(q[1]-a[1])/l],p=k=>[a[0]+u[0]*k,a[1]+u[1]*k],libre=k=>!vanos.some(([i,j])=>k>i&&k<j)
  if(!n)return
  const Q=paso*1.2,G=g,N=round(l/Q)
  for(let i=0;i<=N;i++){const k=i*l/N;if(!libre(k))continue;const e=p(k-G),f=p(k+G);hacia(w,'solid',c,[[e[0],y+.08,e[1]],[f[0],y+.08,f[1]],[f[0],y+alto,f[1]],[e[0],y+alto+punta,e[1]]],-u[1],0,u[0])}
  const cortes=[0,...vanos.flat(),l]
  for(let i=0;i<cortes.length;i+=2){
   const [k0,k1]=[cortes[i],cortes[i+1]],A=p(k0),B=p(k1);if(k1-k0<.1)continue
   for(const h of [.22,alto-.18])vara(w,c,[A[0],y+h,A[1]],[B[0],y+h,B[1]],.026,3)
   const m=max(1,round((k1-k0)/poste));for(let j=0;j<=m;j++){const e=p(k0+(k1-k0)*j/m);vara(w,c,[e[0],y-.1,e[1]],[e[0],y+alto+.28,e[1]],.042,3)}
  }
 }
 const cota=(f,l,s=0)=>max(...[-.5,-.25,0,.25,.5].map(k=>altura(...en(f,l*k,s))))
 return {b,T,n,lejos,altura,P,poli,cara,panel,hacia,lamina,canto,relieve,vano,moldura,arquivolta,caja,tapa,cornisa,revolucion,columna,pilastra,balaustrada,vara,estatua,reloj,reja,cota}
}

// ---------- Letras en trazo ----------
// En una caja de alto 1: trazos rectos [x0,y0,x1,y1,grueso] y curvas [cx,cy,rx,ry,desde,hasta,grueso]. Primero, el ancho.
// remates: patas de la letra tallada de los Ferrocarriles; el Voto Nacional va en palo seco delgado.
export function abecedario(g,d=g,remates=false){
 const L={
  A:[.86,[[.06,0,.43,1,d],[.80,0,.43,1,g],[.2,.33,.66,.33,d]],[],[[.06,0],[.80,0]]],
  B:[.68,[[.14,0,.14,1,g],[.14,1-d/2,.36,1-d/2,d],[.14,.53,.38,.53,d],[.14,d/2,.38,d/2,d]],[[.36,.765,.2,.215,-90,90,g],[.38,.285,.23,.25,-90,90,g]],[[.14,0],[.14,1]]],
  C:[.84,[],[[.46,.5,.37,.45,48,312,g]],[]],
  D:[.84,[[.14,0,.14,1,g],[.14,1-d/2,.38,1-d/2,d],[.14,d/2,.38,d/2,d]],[[.38,.5,.36,.45,-90,90,g]],[[.14,0],[.14,1]]],
  E:[.62,[[.14,0,.14,1,g],[.14,1-d/2,.56,1-d/2,d],[.14,.52,.48,.52,d],[.14,d/2,.58,d/2,d]],[],[[.14,0],[.14,1]]],
  F:[.60,[[.14,0,.14,1,g],[.14,1-d/2,.56,1-d/2,d],[.14,.52,.48,.52,d]],[],[[.14,0],[.14,1]]],
  G:[.88,[[.79,.06,.79,.46,g],[.52,.46,.84,.46,d]],[[.46,.5,.37,.45,48,315,g]],[]],
  I:[.30,[[.15,0,.15,1,g]],[],[[.15,0],[.15,1]]],
  J:[.46,[[.32,.24,.32,1,g]],[[.17,.24,.15,.21,180,360,g]],[[.32,1]]],
  L:[.58,[[.14,0,.14,1,g],[.14,d/2,.54,d/2,d]],[],[[.14,0],[.14,1]]],
  M:[1.02,[[.13,0,.13,1,d],[.13,1,.5,.06,g],[.88,1,.5,.06,d],[.88,0,.88,1,g]],[],[[.13,0],[.88,0]]],
  N:[.86,[[.14,0,.14,1,d],[.14,1,.72,0,g],[.72,0,.72,1,d]],[],[[.14,0],[.72,1]]],
  O:[.94,[],[[.47,.5,.38,.45,0,360,g]],[]],
  P:[.64,[[.14,0,.14,1,g],[.14,1-d/2,.36,1-d/2,d],[.14,.47,.36,.47,d]],[[.36,.73,.2,.235,-90,90,g]],[[.14,0],[.14,1]]],
  Q:[.94,[[.56,.24,.86,-.06,g]],[[.47,.5,.38,.45,0,360,g]],[]],
  R:[.74,[[.14,0,.14,1,g],[.14,1-d/2,.36,1-d/2,d],[.14,.5,.36,.5,d],[.38,.5,.66,0,g]],[[.36,.745,.2,.22,-90,90,g]],[[.14,0],[.14,1],[.66,0]]],
  S:[.60,[],[[.30,.74,.2,.21,30,270,g],[.30,.27,.22,.22,-150,90,g]],[]],
  T:[.72,[[.36,0,.36,1,g],[.02,1-d/2,.70,1-d/2,d]],[],[[.36,0]]],
  U:[.82,[[.14,.36,.14,1,g],[.68,.36,.68,1,d]],[[.41,.36,.27,.31,180,360,g]],[[.14,1],[.68,1]]],
  V:[.84,[[.08,1,.42,0,g],[.42,0,.76,1,d]],[],[[.08,1],[.76,1]]],
  Z:[.66,[[.06,1-d/2,.6,1-d/2,d],[.56,.96,.1,.04,g],[.06,d/2,.6,d/2,d]],[],[]],
  1:[.36,[[.2,0,.2,1,g],[.02,.8,.2,.97,d]],[],[[.2,0]]],3:[.58,[],[[.27,.75,.18,.2,-90,150,g],[.27,.28,.22,.23,-150,90,g]],[]],
  7:[.56,[[.03,1-d/2,.53,1-d/2,d],[.5,.96,.2,0,g]],[],[]],9:[.6,[],[[.3,.7,.2,.25,0,360,g],[.02,.62,.48,.58,-62,8,g]],[]],' ':[.4,[],[],[]]
 }
 const tilde=(l,x)=>[l[0],[...l[1],[x,1.12,x+.14,1.3,d*1.1]],l[2],l[3]]
 L['Í']=tilde(L.I,.12);L['Ó']=tilde(L.O,.44);L['Ú']=tilde(L.U,.38);L.remates=remates
 return L
}
// Escribe centrado en t con la base en y. sep: aire entre letras.
export function letrero(k,w,L,texto,t,y,alto,s0,s1,c,sep=.12){
 let x=t-[...texto].reduce((a,l)=>a+L[l][0]+sep,-sep)*alto/2
 for(const l of texto){
  const [an,rectas,curvas,patas]=L[l],q=([u,v])=>[x+u*alto,y+v*alto]
  for(const [a,e,o,r,z] of rectas){
   const D=hypot(o-a,r-e),sx=abs(o-a)>.02&&abs(r-e)>.02?z/2*D/abs(r-e):0,px=-(r-e)/D*z/2,py=(o-a)/D*z/2
   k.cara(w,'solid',c,(sx?[[a-sx,e],[a+sx,e],[o+sx,r],[o-sx,r]]:[[a+px,e+py],[a-px,e-py],[o-px,r-py],[o+px,r+py]]).map(q),s1)
  }
  for(const [cx,cy,rx,ry,a0,a1,z] of curvas){const N=max(5,round(abs(a1-a0)/32)),f=e=>arco(cx,cy,rx+e*z/2,ry+e*z/2,a0,a1,N).map(q);k.moldura(w,'solid',c,f(1),f(-1),s0,s1,false,true)}
  if(L.remates)for(const [u,v] of patas)k.panel(w,'solid',c,x+(u-.12)*alto,x+(u+.12)*alto,y+(v?.945:0)*alto,y+(v?1:.055)*alto,s1+.003)
  x+=(an+sep)*alto
 }
}
