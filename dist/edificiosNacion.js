// Edificios de la Nación en el centro, Chapinero y el CAN: Casa de Nariño, Edificio Nuevo del Congreso,
// Palacio Echeverry, Hacienda, Interior, Superintendencia Financiera, Procuraduría, Defensoría, Defensa y Sociedades.
// Sólo exteriores que se ven desde la calle o en las fichas públicas del IDPC.
// Cada edificio ocupa su huella catastral y conserva su colisión.
const huellas={
 '7_37':{2220635648:'narino',2220635649:'hacienda'},
 '7_36':{2220631572:'congreso'},
 '6_36':{2220394094:'echeverry',2220394095:'echeverry'},'6_37':{2220398115:'echeverry'},
 '7_38':{2220639784:'barbara',2220639785:'barbara',2220639786:'barbara',2220639787:'barbara',2220639788:'barbara',
  2220639789:'barbara',2220639790:'barbara',2220639791:'barbara'},
 '6_34':{2220385844:'interior'},'8_37':{2220861007:'financiera'},'8_33':{1517454555:'procuraduria'},
 '3_16':{2219492881:'defensoria'},'-10_21':{2214835729:'defensa'},'-10_22':{2214839808:'sociedades'}
}
export const sustituye=(id,sector)=>!!constructores[huellas[sector]?.[id]]
export const celdasNacion=Object.keys(huellas)
export const prediosNacion=Object.fromEntries(Object.entries(huellas).map(([c,o])=>[c,Object.keys(o).map(Number)]))

// Los arbustos del seto de Santa Bárbara salen del arbolado, que se carga sólo con su celda.
let arbusto
export async function prepararCelda(id){
 if(id==='7_38')({arbustoOnce:arbusto}=await import('./arborizacion.js'))
}
// Piedra lavada: el concreto de las fachadas de fotos no trae los chorreos verdosos del material `cement`.
const PIEDRA='concretoFoto'

const area=q=>q.reduce((s,a,i)=>{const b=q[(i+1)%q.length];return s+a[0]*b[1]-b[0]*a[1]},0)
// Un lado visto desde afuera: u corre de derecha a izquierda del que mira y v>0 sale del edificio.
function eje(a,b){
 const l=Math.hypot(b[0]-a[0],b[1]-a[1])
 return {a,l,dx:(b[0]-a[0])/l,dz:(b[1]-a[1])/l}
}
const p=(e,u,v=0)=>[e.a[0]+e.dx*u+e.dz*v,e.a[1]+e.dz*u-e.dx*v]
const lados=q=>(area(q)>0?q:[...q].reverse()).map((a,i,r)=>eje(a,r[(i+1)%r.length])).filter(e=>e.l>.05)
// Marco local: s hacia el oriente del juego y t hacia el sur, desde una esquina del predio.
const marcoLocal=([x,z],giro)=>{
 const c=Math.cos(giro),s=Math.sin(giro)
 return (a,b)=>[x+c*a-s*b,z+s*a+c*b]
}
const rect=(L,[a,b,c,d])=>[L(a,b),L(c,b),L(c,d),L(a,d)]
const mezcla=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('')

function util(b,h,T,n){
 const pos=([x,z],y)=>[x,y-h(x,z),z]
 function plano(q,cota,c,m='solid',abajo=false){
  const y=typeof cota==='function'?cota:()=>cota
  for(const ids of T.ShapeUtils.triangulateShape(q.map(([x,z])=>new T.Vector2(x,z)),[])){
   const t=ids.map(i=>q[i]);if(area(t)>0!==abajo)t.reverse()
   b.face(m,t.map(r=>pos(r,y(r))),c,t.flatMap(([x,z])=>[x%200*.25,z%200*.25]))
  }
 }
 function franja(e,u,w,y,al,v,c,m='solid'){
  if(w<.02||al<.02)return
  const A=p(e,u,v),B=p(e,u+w,v),y0=y%100
  b.face(m,[pos(B,y),pos(A,y),pos(A,y+al),pos(B,y+al)],c,[(u+w)/2,y0/2,u/2,y0/2,u/2,(y0+al)/2,(u+w)/2,(y0+al)/2])
 }
 function caja(e,u,w,y,al,v0,v1,c,m='solid'){
  const [x,z]=p(e,u+w/2,(v0+v1)/2)
  b.box(m,c,x,y+al/2-h(x,z),z,w,al,Math.abs(v1-v0),Math.atan2(e.dz,e.dx))
 }
 function muros(q,y0,y1,c,m='solid'){
  const r=lados(q)
  for(const e of r)franja(e,0,e.l,y0,y1-y0,0,c,m)
  return r
 }
 // Cuerpo macizo con cubierta plana y, si tiene, un patio que baja hasta `fondo`.
 function bloque(L,r,y0,y1,c,techo,{m=PIEDRA,patio,fondo=y0}={}){
  const e=muros(rect(L,r),y0,y1,c,m)
  if(!patio){plano(rect(L,r),y1,techo);return e}
  const [a,b1,c1,d]=r,[A,B,C,D]=patio
  for(const q of [[a,b1,c1,B],[a,D,c1,d],[a,B,A,D],[C,B,c1,D]])plano(rect(L,q),y1,techo)
  for(const f of lados(rect(L,patio))){const g=eje(p(f,f.l),f.a);franja(g,0,g.l,fondo,y1-fondo,0,c,m)}
  plano(rect(L,patio),fondo+.05,'#8b8d86')
  return e
 }
 // Ventanas de un lado. `cols` son [desde, ancho] medidos desde la izquierda del que mira; `filas`, [cota, alto].
 function vanos(e,cols,filas,{v=0,pared='#bfa386',marco,vidrio='#3b464a',saliente=0,cruz=false,m='glass',cinta=false}={}){
  if(!cols.length||!filas.length)return
  if(!n){
   // De lejos, una franja por piso con el color promedio entre muro y vidrio.
   const a=Math.min(...cols.map(q=>q[0])),z=Math.max(...cols.map(q=>q[0]+q[1])),lleno=cols.reduce((s,q)=>s+q[1],0)/(z-a)
   for(const [y,al] of filas)franja(e,e.l-z,z-a,y,al,v+.05,mezcla(pared,vidrio,Math.min(1,lleno)))
   return
  }
  // A media distancia, las parejas y ternas van en un solo vidrio y las cintas de muchas ventanas, en una franja.
  if(n===1){
   if(cinta){const a=cols[0][0],z=cols.at(-1)[0]+cols.at(-1)[1],lleno=cols.reduce((t,q)=>t+q[1],0)/(z-a);for(const [y,al] of filas)franja(e,e.l-z,z-a,y,al,v+.05,mezcla(pared,vidrio,Math.min(1,lleno)));return}
   cols=cols.reduce((r,[i,w])=>{const u=r.at(-1);if(u&&i-u[0]-u[1]<.55)u[1]=i+w-u[0];else r.push([i,w]);return r},[])
  }
  for(const [y,al] of filas)for(const [i,w] of cols){
   const u=e.l-i-w
   if(n===2&&saliente)caja(e,u-.16,w+.32,y-.16,al+.32,v-.02,v+saliente,marco,PIEDRA)
   else if(n===2&&marco)franja(e,u-.12,w+.24,y-.12,al+.24,v+.03,marco)
   const s=v+.06+(n===2?saliente:0)
   franja(e,u,w,y,al,s,vidrio,m)
   if(n===2&&cruz){
    franja(e,u+w/2-.035,.07,y,al,s+.02,cruz)
    franja(e,u,w,y+al*.62,.06,s+.02,cruz)
   }
  }
 }
 // Arco macizo sobre la recta y0: sirve de remate curvo o de medio punto de una ventana.
 function arco(e,c,r,y0,al,v,color,m='solid',fondo=0,partes=n===2?8:4){
  for(let j=0;j<partes;j++){
   const A=-1+2*j/partes,B=-1+2*(j+1)/partes,ya=y0+al*Math.sqrt(Math.max(0,1-A*A))+.01,yb=y0+al*Math.sqrt(Math.max(0,1-B*B))+.01
   const P=p(e,c+A*r,v),Q=p(e,c+B*r,v)
   b.face(m,[pos(Q,y0),pos(P,y0),pos(P,ya),pos(Q,yb)],color,[1,0,0,0,0,1,1,1])
   if(fondo)b.face('solid',[pos(Q,yb),pos(P,ya),pos(p(e,c+A*r,v-fondo),ya),pos(p(e,c+B*r,v-fondo),yb)],color,[1,0,0,0,0,1,1,1])
  }
 }
 // Reparte n ventanas iguales entre dos distancias.
 const serie=(a,z,cuantas,w)=>Array.from({length:cuantas},(_,i)=>[a+(i+.5)*(z-a)/cuantas-w/2,w])
 const pisos=(y,cuantos,paso,al)=>Array.from({length:cuantos},(_,i)=>[y+i*paso,al])
 // Cubierta de teja; `largo` dice si la cumbrera corre por s y `falda` cuánto entra la cumbrera en cada punta
 // (0: hastiales; la mitad del fondo: cuatro aguas).
 function tejado(L,[a,c,z,d],y,sube,color,largo,alero=.7,falda=0){
  const [u0,u1,v0,v1]=largo?[a-alero,z+alero,c-alero,d+alero]:[c-alero,d+alero,a-alero,z+alero]
  const P=(u,v)=>largo?L(u,v):L(v,u),m=(v0+v1)/2,g=Math.min(falda,(u1-u0)/2-.05)
  const A=P(u0,v0),B=P(u1,v0),C=P(u1,v1),D=P(u0,v1),E=P(u0+g,m),F=P(u1-g,m),w=u1-u0,t=(v1-v0)/2
  const cara=(q,uv,c=color,mat='clay')=>{
   const r=q.map(([r])=>r),i=area(r)>0?q.map((_,k)=>q.length-1-k):q.map((_,k)=>k)
   b.face(mat,i.map(k=>pos(q[k][0],q[k][1])),c,i.flatMap(k=>uv[k]))
  }
  cara([[A,y],[B,y],[F,y+sube],[E,y+sube]],[[0,0],[w/2,0],[(w-g)/2,t/2],[g/2,t/2]])
  cara([[D,y],[C,y],[F,y+sube],[E,y+sube]],[[0,0],[w/2,0],[(w-g)/2,t/2],[g/2,t/2]])
  if(g>.1){cara([[A,y],[D,y],[E,y+sube]],[[0,0],[t,0],[t/2,t/2]]);cara([[B,y],[C,y],[F,y+sube]],[[0,0],[t,0],[t/2,t/2]])}
  else for(const [U,V,W] of [[A,D,E],[B,C,F]])for(const q of [[U,V,W],[V,U,W]])b.face('solid',[pos(q[0],y),pos(q[1],y),pos(q[2],y+sube)],'#d8d1be',[0,0,1,0,.5,1])
 }
 function columna(x,z,y,al,r,c,caras=10){
  const aro=(s,t)=>Array.from({length:caras},(_,i)=>{const a=i*2*Math.PI/caras;return pos([x+Math.cos(a)*s,z+Math.sin(a)*s],t)})
  const A=aro(r,y),B=aro(r*.84,y+al)
  for(let i=0;i<caras;i++){const j=(i+1)%caras;b.face(PIEDRA,[A[j],A[i],B[i],B[j]],c,[1,0,0,0,0,3,1,3])}
 }
 return {b,h,n,pos,plano,franja,caja,muros,bloque,vanos,serie,pisos,tejado,columna,arco}
}
const mayor=(k,q)=>Math.max(...q.map(r=>k.h(...r)))
const menor=(k,q)=>Math.min(...q.map(r=>k.h(...r)))
const giroDe=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])
function bandera(k,q,y,al){
 const e=eje(q,[q[0]+1,q[1]+.05])
 k.b.rod('solid','#c9ccc9',k.pos(q,y),k.pos(q,y+al),.06)
 for(const [d,h,c] of [[1,1,'#e0b03c'],[.5,.5,'#33507a'],[0,.5,'#a8433a']])for(const f of [e,eje(p(e,2.9),q)])k.franja(f,.05,2.8,y+al-2.2+d,h,0,c)
}

// ── Casa de Nariño ──────────────────────────────────────────────────────────
// Piedra dorada, dos plantas nobles sobre basamento, balaustrada con copas, pórtico jónico de cuatro
// columnas hacia la Plaza de Armas y frente almohadillado con áticos curvos sobre la Carrera 7.
export const porticoNarino=[[1693.6,9264.3],[1713,9265.4]]
const doradas={piedra:'#e6cca0',clara:'#efd8b2',sombra:'#bfa37c'}
function* narino(k,q){
 const {n}=k,{piedra,clara,sombra}=doradas
 const y=52.7,alto=13.2,suelo=menor(k,q)-.5,[a0,b0]=porticoNarino
 k.muros(q,suelo,y+alto,piedra,PIEDRA)
 k.plano(q,y+alto,'#968b7f')
 yield
 const este=e=>e.l>26&&e.dz>.9,norte=e=>Math.hypot(e.a[0]-a0[0],e.a[1]-a0[1])<1
 for(const e of lados(q)){
  if(e.l<1)continue
  // Zócalo, imposta, cornisa y balaustrada; las copas van en las esquinas.
  if(n===1){
   k.franja(e,-.2,e.l+.4,y+alto-1.45,.8,.3,clara,PIEDRA)
   if(!norte(e))k.franja(e,0,e.l,y+3.7,.32,.1,sombra)
  }
  if(n===2){
   if(!norte(e))k.caja(e,0,e.l,y+3.7,.32,-.05,.14,sombra,PIEDRA)
   k.caja(e,-.2,e.l+.4,y+alto-1.45,.5,-.05,.5,clara,PIEDRA)
   k.caja(e,-.05,e.l+.1,y+alto-.95,.3,-.05,.18,sombra,PIEDRA)
  }
  const barandal=!este(e)
  if(barandal&&e.l>3){
   k.caja(e,0,e.l,y+alto+.95,.2,-.45,-.05,clara,PIEDRA)
   if(n===2){
    const m=Math.max(1,Math.round(e.l/5.2))
    for(let i=0;i<=m;i++)k.caja(e,Math.min(e.l-.6,Math.max(0,i*e.l/m-.3)),.6,y+alto,1.15,-.5,0,clara,PIEDRA)
    for(let u=.9;u<e.l-.7;u+=.55)k.caja(e,u,.2,y+alto,.95,-.34,-.16,clara)
   }else k.franja(e,0,e.l,y+alto,.95,-.1,sombra)
   if(n){const [x,z]=p(e,.3,-.25);k.columna(x,z,y+alto+1.15,.9,.32,sombra,6)}
  }
  yield
  if(este(e)||norte(e)||e.l<3.2)continue
  const cuantas=Math.max(1,Math.round((e.l-1.6)/3.7)),cols=k.serie(.8,e.l-.8,cuantas,1.35)
  k.vanos(e,cols,[[y+.9,1.7]],{pared:piedra,marco:'#e6e2d6',vidrio:'#2f393d',cruz:'#e6e2d6',m:'solid'})
  k.vanos(e,cols,[[y+4.8,2.35],[y+8.35,2.2]],{pared:piedra,marco:clara,vidrio:'#46565a',cruz:'#e6e2d6'})
  yield
 }
 // Pórtico: cuatro columnas de dos plantas pareadas hacia los extremos, entablamento y frontón.
 const e=eje(a0,b0),w=e.l,s=2.5
 k.caja(e,0,w,suelo,y+.55-suelo,0,s+.8,'#cdb48c',PIEDRA)
 for(let i=0;i<4;i++)k.caja(e,1.2-i*.05,w-2.4,suelo,y+.42-.14*i-suelo,s+.8,s+1.2+.38*i,'#c6ad86',PIEDRA)
 for(const u of [1.6,4.5,w-4.5,w-1.6]){
  const [x,z]=p(e,u,s-.5)
  k.caja(e,u-.75,1.5,y+.55,.4,s-1.25,s+.25,clara,PIEDRA)
  k.columna(x,z,y+.95,9.1,.62,clara,n===2?14:8)
  if(n)k.caja(e,u-.8,1.6,y+10.05,.42,s-1.2,s+.2,clara,PIEDRA)
 }
 k.caja(e,0,w,y+10.45,1.5,-.1,s+.3,piedra,PIEDRA)
 k.caja(e,-.35,w+.7,y+11.95,.35,-.1,s+.7,clara,PIEDRA)
 for(const [f,v,c,t] of [[0,s+.55,clara,0],[1.5,s+.58,piedra,.5]]){
  const A=p(e,w-f,v),B=p(e,f,v),M=p(e,w/2,v)
  k.b.face(PIEDRA,[k.pos(A,y+12.3+t*.5),k.pos(B,y+12.3+t*.5),k.pos(M,y+15.6-t)],c,[0,0,8,0,4,2])
 }
 for(const [A,B] of [[0,w/2],[w,w/2]]){
  const q=[p(e,A,s+.6),p(e,B,s+.6),p(e,B,-4),p(e,A,-4)],o=[y+12.3,y+15.6,y+15.6,y+12.3]
  const r=area(q)>0?[3,2,1,0]:[0,1,2,3]
  k.b.face('solid',r.map(i=>k.pos(q[i],o[i])),'#8f8375',[0,0,1,0,1,1,0,1])
 }
 k.vanos(e,k.serie(2.9,w-2.9,3,2),[[y+.7,4],[y+6.4,2.6]],{v:0,pared:piedra,marco:clara,vidrio:'#343330',cruz:'#d9d3c2',m:'solid'})
 yield
 // Frente de la Carrera 7: basamento de cinco puertas, balcones y tres remates curvos.
 const f=lados(q).find(este)
 if(f){
  const l=f.l,bajo=Math.min(k.h(...p(f,0,1)),k.h(...p(f,l,1)))-.4,x=l/27
  k.caja(f,0,l,y+4.1,.4,-.05,.35,clara,PIEDRA)
  k.caja(f,-.3,l+.6,y+11.1,.55,-.05,.75,clara,PIEDRA)
  k.franja(f,0,l,y+alto-.1,1.5,0,piedra,PIEDRA)
  k.caja(f,-.1,l+.2,y+alto+1.3,.3,-.5,.2,clara,PIEDRA)
  if(n===2)for(let i=0;i<7;i++)k.franja(f,0,l,bajo+.55+i*.62,.07,.02,sombra)
  // Fajas verticales almohadilladas entre los vanos.
  if(n)for(const u of [0,5.3,l-6.7,l-1.4])k.caja(f,u,1.4,y+4.5,6.6,-.05,.18,clara,PIEDRA)
  // Cinco puertas blancas a la calle: dos de una hoja en las puntas y tres portones de dos hojas con arco
  // rebajado, cada uno bajo su balcón.
  for(const [i,w1,al,arco] of [[2.7,1.5,2.7],[7.55*x,2.1,2.55,.42],[12.45*x,2.1,2.55,.42],[17.4*x,2.1,2.55,.42],[l-4.2,1.5,2.7]]){
   const u=l-i-w1,pie=k.h(...p(f,u+w1/2,.6))+.06,blanco='#eceae4',junta='#b9b5ac',c=u+w1/2
   if(n){k.franja(f,u-.24,w1+.48,pie,al+(arco?0:.24),.04,clara,PIEDRA);if(arco)k.arco(f,c,w1/2+.24,pie+al,arco+.22,.04,clara,PIEDRA)}
   k.franja(f,u,w1,pie,al,.07,blanco)
   if(arco&&n)k.arco(f,c,w1/2,pie+al,arco,.07,blanco)
   if(n<2)continue
   // Tableros de cada hoja, junta central y manijas.
   const hojas=arco?2:1,h=w1/hojas
   for(let j=0;j<hojas;j++)for(const [v,t] of arco?[[.15,.75],[1.05,1.35]]:[[.15,.6],[.9,.6],[1.65,.8]]){
    const g=u+j*h+.13,m=h-.26
    k.franja(f,g,m,pie+v,.03,.085,junta);k.franja(f,g,m,pie+v+t,.03,.085,junta)
    k.franja(f,g,.03,pie+v,t,.085,junta);k.franja(f,g+m-.03,.03,pie+v,t+.03,.085,junta)
   }
   if(arco)k.franja(f,c-.02,.04,pie,al+arco*.96,.085,'#8d8981')
   for(const d of arco?[-.16,.1]:[w1*.32])k.franja(f,c+d,.05,pie+1.05,.3,.1,'#6d6a63')
  }
  const altas=[[7*x,3.1],[12*x,3.1],[17*x,3.1]]
  k.vanos(f,altas,[[y+5.2,3.6]],{pared:piedra,marco:'#ece8dc',vidrio:'#56666a',cruz:'#efece2'})
  k.vanos(f,[[2.6,1.7],[l-4.3,1.7]],[[y+5.2,2.7]],{pared:piedra,marco:'#ece8dc',vidrio:'#56666a',cruz:'#efece2'})
  if(n)for(const [i,w1] of [...altas,[2.6,1.7],[l-4.3,1.7]]){
   const u=l-i-w1
   k.caja(f,u-.35,w1+.7,y+4.5,.22,.1,.95,clara,PIEDRA)
   k.franja(f,u-.3,w1+.6,y+5.55,.07,.92,'#2f3331')
   if(n===2)for(let d=0;d<=w1+.6;d+=.2)k.franja(f,u-.3+d,.04,y+4.72,.86,.92,'#2f3331')
   if(w1<2)k.arco(f,u+w1/2,w1/2,y+7.9,.85,.08,'#56666a','glass')
  }
  // Áticos en arco rebajado: uno ancho al centro y dos menores a los lados.
  for(const [c,r,al] of [[l/2,3.9,2.2],[3.6,2.6,1.1],[l-3.6,2.6,1.1]])k.arco(f,c,r,y+11.6,al,.6,clara,PIEDRA,.6)
  for(const u of [.4,l-.4]){const [x1,z1]=p(f,u,-.2);k.columna(x1,z1,y+alto+1.6,1,.36,sombra,6)}
 }
 // Las escalinatas arrancan del nivel real de la plaza.
 bandera(k,p(e,w/2,-5),y+alto,9)
 yield
}

// ── Edificio Nuevo del Congreso ─────────────────────────────────────────────
// Carrera 7 # 8-30: bloque de piedra muñeca en voladizo sobre una galería, con 24 crujías entre pilares que
// suben de piso a cubierta: 16 centrales de doble altura, ventanas menudas y paños ciegos en los extremos.
function* congreso(k,q){
 const {n}=k,piedra='#d3bb9a',pilar='#c6ae8e',claro='#dcc7a8',vidrio='#3b4549'
 const y=k.h(1757,9146)+.25,bajo=5.9,alto=17.6,fin=y+bajo+alto,fondo=menor(k,q)-.5
 const [NO,SO,SE]=[[1756.5,9143.4],[1751.5,9252.5],[1806.5,9255.3]],NE=[1802.7,9145]
 // Bloque alto, cubierta y cielo de la galería.
 for(const e of lados(q))k.franja(e,0,e.l,y+bajo,alto,0,piedra,PIEDRA)
 k.plano(q,fin,'#8f9091')
 k.plano(q,y+bajo,'#d8cbbb','solid',true)
 // Zócalo macizo: la carrera baja hacia el sur y el piso de la galería sigue a nivel.
 k.muros(q,fondo,y,'#c3ab8b',PIEDRA)
 k.plano(q,y,'#b8a185',PIEDRA)
 yield
 // Núcleo retirado del primer piso.
 const dentro=[[1763,9147.6],[1792.6,9148.7],[1790,9250.2],[1758.2,9248.8]]
 for(const e of k.muros(dentro,y,y+bajo,'#5b5140')){
  if(!n||e.l<30)continue
  // Vidrieras con carpintería café en la mitad norte y muros bajos de piedra en la sur.
  if(e.dz<-.9){
   const m=e.l*.44
   k.franja(e,0,m,y,1.5,.05,'#cfb796',PIEDRA);k.franja(e,0,m,y+3,1.1,.05,'#cfb796',PIEDRA)
   k.franja(e,m,e.l-m,y+.15,bajo-.5,.05,vidrio,'glass')
   if(n===2)for(let u=m;u<e.l;u+=2.3)k.caja(e,u,.4,y,bajo,0,.4,claro,PIEDRA)
  }else k.franja(e,1,e.l-2,y+3.4,1.2,.05,vidrio,'glass')
 }
 yield
 // Fachadas: [lado, crujías, tipo de cada una de izquierda a derecha del que mira].
 const O=eje(SO,NO),S=eje(SE,SO),N=eje(NO,NE)
 const planta=[
  [O,24,i=>i===0||i===3||i===20||i===23?'':i<3||i>20?'v':'G'],
  [S,8,i=>i===0?'':'v'],[N,9,i=>i===8?'':'v'],[eje(NE,[1801,9188.7]),9,()=>'v'],[eje([1808.4,9207.5],SE),10,()=>'v']
 ]
 for(const [e,m,tipo] of planta){
  const w=e.l/m,menudas=[],grandes=[]
  for(let i=0;i<m;i++){
   if(tipo(i)==='v'){const c=(i+.5)*w;menudas.push([c-1.25,1.1],[c+.15,1.1])}
   if(tipo(i)==='G')grandes.push([i*w+.75,w-1.5])
  }
  k.vanos(e,menudas,k.pisos(y+bajo+1.7,5,3.12,1.75),{pared:piedra,marco:claro,vidrio,saliente:.16})
  yield
  k.vanos(e,grandes,[[y+bajo+1.35,1.65],[y+bajo+3.75,3.15],[y+bajo+9.55,1.65],[y+bajo+11.95,3.15]],{pared:piedra,marco:claro,vidrio,saliente:.24})
  yield
  // Pilares libres en la galería y nervios en el bloque; entre ellos, vigas del casetonado.
  for(let i=e===O?0:1;i<=m&&e.dz<.9;i++){
   const u=Math.min(e.l-.55,Math.max(0,i*w-.28))
   if(n)k.caja(e,u,.55,fondo+.3,fin+.35-fondo-.3,-.55,.5,pilar,PIEDRA)
   else k.franja(e,u,.55,y,fin-y,.45,pilar)
   if(n===2&&e===O)k.caja(e,u+.1,.3,y+bajo-.6,.6,-6,-.5,'#ddd2c4')
  }
  yield
 }
 if(n)for(const e of [O,S,N])k.caja(e,0,e.l,fin,.4,-.35,.1,claro,PIEDRA)
 // Cubierta: cuarto de máquinas y lucernario largo.
 const L=marcoLocal(NO,giroDe(NO,NE))
 k.bloque(L,[18,38,24,82],fin,fin+1.6,'#7d8083','#6d7275',{m:'solid'})
 k.bloque(L,[8,30,17,56],fin,fin+2.6,'#a9a59a','#93948f',{m:'solid'})
 yield
}

// ── Palacio Echeverry ───────────────────────────────────────────────────────
// Tres casas iguales sobre la Carrera 8, con mansarda de pizarra, y torreón ochavado con cúpula en la Calle 8.
function* echeverry(k){
 const {n}=k,piedra='#cfb692',claro='#dac3a0',sombra='#ae9675',pizarra='#565a60',vidrio='#4b575a',marfil='#e8e2cf'
 const q=[[1590.8,9210.3-12.4],[1626.8,9199.9],[1625.3,9236.6],[1589.8,9234.7]],L=marcoLocal([1626.8,9199.9],giroDe([1589.8,9234.7],[1625.3,9236.6]))
 // s negativo entra hacia el occidente; t recorre la Carrera 8 hacia el sur.
 const F=36.7,D=-36,y=k.h(1626,9218)+1.1,c1=4.6,c2=9.4,fondo=menor(k,q)-.5,R=4.2
 const cuerpo=[L(D,0),L(0,0),L(0,F-R),L(-R,F),L(D,F)]
 k.muros(cuerpo,fondo,y+c2,piedra,PIEDRA)
 // Mansarda: faldón empinado y azotea.
 const sube=(d,yy)=>[L(D+d,d*.3),L(-d,d*.3),L(-d,F-R-.4*d),L(-R-.4*d,F-d),L(D+d,F-d)].map(r=>[r,yy])
 const A=sube(0,y+c2+.45),B=sube(1.7,y+c2+3.4)
 for(let i=0;i<5;i++){const j=(i+1)%5;k.b.face('solid',[A[j],A[i],B[i],B[j]].map(([r,yy])=>k.pos(r,yy)),pizarra,[1,0,0,0,0,1,1,1])}
 k.plano(B.map(r=>r[0]),y+c2+3.4,'#8b8175')
 yield
 const lad=lados(cuerpo)
 for(const e of lad){
  const calle=e.dz>.9||e.dx<-.9||e.l<R*1.5&&e.l>3
  if(!calle)continue
  k.caja(e,0,e.l,fondo,y+.55-fondo,-.05,.16,sombra,PIEDRA)
  k.caja(e,-.05,e.l+.1,y+c1,.4,-.05,.42,claro,PIEDRA)
  k.caja(e,-.15,e.l+.3,y+c2,.5,-.05,.6,claro,PIEDRA)
  if(n===2)for(let i=0;i<6;i++)k.franja(e,0,e.l,y+1.1+i*.62,.06,.02,sombra)
  yield
  const chaflan=e.l<8,casas=chaflan?1:3,w=e.l/casas
  for(let c=0;c<casas;c++){
   const o=c*w,cols=chaflan?[[w/2-1.05,2.1]]:[[o+1.1,1.25],[o+2.95,1.25],[o+w/2-.85,1.7],[o+w-4.2,1.25],[o+w-2.35,1.25]]
   k.vanos(e,cols.filter((_,i)=>chaflan||i!==2),[[y+1.15,2.7]],{pared:piedra,marco:claro,vidrio,cruz:marfil})
   // Puerta clara de dos hojas al centro de cada casa.
   if(!chaflan)k.vanos(e,cols.filter((_,i)=>i===2),[[Math.min(y-.3,k.h(...p(e,e.l-o-w/2,1))+.35),3.9]],{pared:piedra,marco:claro,vidrio:'#d9d3c0',m:'solid'})
   k.vanos(e,cols,[[y+c1+.55,2.9]],{pared:piedra,marco:claro,vidrio,cruz:marfil})
   if(!n)continue
   // Arcos rebajados sobre las ventanas nobles, claves y balcón corrido de hierro.
   for(const [i,a] of cols){
    const u=e.l-i-a
    k.arco(e,u+a/2,a/2,y+c1+3.45,.42,.08,vidrio,'glass',0,4)
    if(n===2)k.caja(e,u+a/2-.2,.4,y+c1+3.75,.5,0,.25,claro,PIEDRA)
   }
   const bu=e.l-o-w+(chaflan?-.2:.5),bw=w-(chaflan?-.4:1)
   k.caja(e,bu,bw,y+c1+.25,.22,.1,1,claro,PIEDRA)
   k.franja(e,bu,bw,y+c1+1.35,.08,.98,'#2b2e2e')
   if(n===2)for(let d=0;d<bw;d+=.24)k.franja(e,bu+d,.05,y+c1+.47,.9,.98,'#2b2e2e')
   // Remate curvo del cuerpo central y buhardillas.
   const m=e.l-o-w/2
   if(!chaflan)k.arco(e,m,1.9,y+c2+.5,1.5,.35,claro,PIEDRA,.6)
   if(!chaflan)for(const d of [-3.7,3.7]){
    k.caja(e,m+d-.7,1.4,y+c2+.5,2.1,-1.6,-.1,claro)
    k.franja(e,m+d-.42,.84,y+c2+.8,1.5,-.06,vidrio,'glass')
   }
   yield
  }
 }
 // Torreón: tambor de ocho lados con óculos y cúpula de nervios.
 const [cx,cz]=L(-R*.62,F-R*.62),m=8
 const aro=(r,yy)=>Array.from({length:m},(_,i)=>{const a=(i+.5)*2*Math.PI/m;return k.pos([cx+Math.cos(a)*r,cz+Math.sin(a)*r],yy)})
 const z=y+c2+.45,anillos=[[3.3,z],[3.2,z+2.2],[3.5,z+2.3],[3.3,z+3.2],[2.7,z+4.4],[1.6,z+5.3],[.7,z+5.6],[.55,z+6.3]].map(([r,yy])=>aro(r,yy))
 for(let a=1;a<anillos.length;a++)for(let i=0;i<m;i++){
  const j=(i+1)%m
  k.b.face('solid',[anillos[a-1][j],anillos[a-1][i],anillos[a][i],anillos[a][j]],a===1?claro:a===2||a>6?sombra:i%2?pizarra:'#62666c',[1,0,0,0,0,1,1,1])
 }
 const tapa=k.pos([cx,cz],z+6.9)
 for(let i=0;i<m;i++)k.b.face('solid',[anillos[7][(i+1)%m],anillos[7][i],tapa],sombra,[0,0,1,0,.5,1])
 if(n)for(let i=0;i<m;i++){
  const a=i*2*Math.PI/m,d=eje([cx+Math.cos(a)*3.02+Math.sin(a)*.6,cz+Math.sin(a)*3.02-Math.cos(a)*.6],[cx+Math.cos(a)*3.02-Math.sin(a)*.6,cz+Math.sin(a)*3.02+Math.cos(a)*.6])
  k.franja(d,.1,1,z+.4,1.35,.12,vidrio,'glass')
 }
 yield
}

// ── Ministerio de Hacienda, edificio San Agustín ────────────────────────────
// Carrera 8 # 6C-38 (1940): basamento de dos pisos que llena la manzana y encima cuerpos escalonados de piedra,
// con patio central, torre de acceso hacia San Agustín y portal hacia la Carrera 8.
function* hacienda(k,q){
 const {n}=k,piedra='#c6b097',claro='#cdb9a4',vidrio='#3f494c',o={pared:piedra,marco:claro,vidrio}
 const L=marcoLocal([1639.2,9415],.057),fondo=menor(k,q)-.5,y=52.4,par=(...xs)=>xs.flatMap(x=>[[x-1.35,1.1],[x+.25,1.1]])
 const uno=(...xs)=>xs.map(x=>[x-.6,1.2]),filas=(a,c)=>k.pisos(y+a,c,3.3,2.05)
 for(const e of k.muros(q,fondo,y+7.6,piedra,PIEDRA)){
  if(e.l<5)continue
  if(n)k.caja(e,0,e.l,y+7.6,.35,-.3,.08,claro,PIEDRA)
  const c=Math.max(1,Math.round(e.l/3.6))
  k.vanos(e,k.serie(.6,e.l-.6,c,1.25),e.dx>.9?[[y+3.4,3]]:e.dz<-.9||e.dx<-.9?[[y-1.7,2.1],[y+2.9,2.1]]:[[y+1,2],[y+4.4,2.05]],o)
  yield
 }
 k.plano(q,y+7.6,'#9b8877')
 // Cuerpos altos: [s0,t0,s1,t1], altura y patio.
 const C=k.bloque(L,[17.5,27,58.8,85],y+7.6,y+28.6,piedra,'#5c807b',{patio:[29,46,41,62],fondo:y+8})
 const N=k.bloque(L,[22,13,58.8,27],y+7.6,y+15.6,piedra,'#9b8877',{})
 const S=k.bloque(L,[20,85,58.8,103],y+7.6,y+15.6,piedra,'#9b8877',{patio:[30,89,40,98],fondo:y+8})
 const T=k.bloque(L,[50,50,60.8,61.7],fondo,y+33,piedra,'#5c807b')
 const P=k.bloque(L,[-1,50.7,8,64.8],fondo,y+11.4,piedra,'#9b8877')
 yield
 if(n)for(const [g,h] of [[C,28.6],[N,15.6],[S,15.6],[T,33],[P,11.4]])for(const e of g)k.caja(e,0,e.l,y+h,.45,-.35,.12,claro,PIEDRA)
 // Oriente: pabellones salientes, pares de ventanas y torre con ternas.
 const e=C[1],filasAltas=k.pisos(y+9.6,6,3.3,2.1)
 k.vanos(e,[...uno(4,6.6,51.4,54),...par(12.3,17.2,40.8,45.7),...uno(21.6,36.4)],filasAltas,o)
 yield
 k.vanos(C[3],[...par(4.2,53.8),...uno(10.6,14.6,18.6,22.6,26.8,31.2,35.4,39.4,43.6)],k.pisos(y+12.4,5,3.2,2),o)
 yield
 for(const i of [0,2])k.vanos(C[i],par(4,9.5,15,20.6,26.2,31.7,37.2),k.pisos(y+16.6,4,3.2,2),o)
 yield
 for(const [g,l] of [[N,18],[S,18]]){
  k.vanos(g[1],par(3.2,7.6,12,l-2.2),[[y+8.9,2],[y+12.2,2]],o)
  k.vanos(g[3],par(3.2,8,12.8),[[y+11.4,2]],o)
  yield
 }
 k.vanos(N[0],par(4,9.5,15,20.5,26,31.5),[[y+8.9,2],[y+12.2,2]],o)
 k.vanos(S[2],par(4,9.5,15,20.5,26,31.5),[[y+8.9,2],[y+12.2,2]],o)
 k.vanos(T[1],[[4,1.05],[5.32,1.05],[6.64,1.05]],k.pisos(y+7.4,7,3.3,2),o)
 const pie=Math.max(k.h(...L(61.5,55.9)),y)-.05
 k.franja(T[1],3.4,4.9,pie,3.1,.07,'#2c2a27')
 for(let i=0;i<3;i++)if(n)k.caja(T[1],2.2-i*.4,7.3+i*.8,pie-.75-i*.17,.75,-.1,.9+i*.36,'#ab9680',PIEDRA)
 k.vanos(P[3],[[2.2,1.4],[6.35,1.4],[10.5,1.4]],[[y+2.9,2.1],[y+7,2.1]],o)
 for(const u of [2.2,6.35,10.5])k.franja(P[3],u,1.4,k.h(...L(-1.5,57.7))+.15,2.9,.07,'#2c2a27')
 yield
}

// ── Ministerio de Hacienda, Casas de Santa Bárbara ──────────────────────────
// Carrera 7 # 6C-12 y 6B-80: casa republicana de dos pisos en la esquina y edificio bajo de arenisca, vidrio y
// terracota, con el patio de acceso cubierto por una losa con un óculo.
function* barbara(k){
 const {n}=k,L=marcoLocal([1741.7,9506.6],.032),crema='#eadfae',ocre='#c39a45',vino='#5d2f26',piedra='#c0a382',blanco='#cfc4b6'
 const y=52.6,alto=59.8,h=k.h(...L(0,60))
 // Casa de la esquina, con patio y cubierta de teja.
 const casa=k.bloque(L,[0,0,40.5,28],y-6,alto,crema,'#8f8d83',{m:'solid',patio:[11,9,29,19],fondo:y-1})
 for(const r of [[[0,0,40.5,9],true],[[0,19,40.5,28],true],[[0,9,11,19],false],[[29,9,40.5,19],false]])k.tejado(L,r[0],alto,1.9,'#a9684b',r[1],.7,r[1]?4.5:0)
 yield
 const O=casa[3],N=casa[0],pie=e=>Math.min(k.h(...p(e,0,1)),k.h(...p(e,e.l,1)))
 for(const [e,cols] of [[O,[3.5,8.6,11.7,15.7,18.9,21.8,24.8]],[N,[3,7.5,12,16.5,21,25.5,30,34.5,38]]]){
  k.vanos(e,cols.map(c=>[c-.65,1.3]),[[y+4.1,2.1]],{pared:crema,marco:ocre,vidrio:vino,m:'solid'})
  k.vanos(e,cols.map(c=>[c-.75,1.5]),[[y+.1,2.6]],{pared:crema,marco:ocre,vidrio:vino,m:'solid'})
  if(n){
   k.franja(e,0,e.l,y+3.35,.22,.04,ocre)
   for(const u of [0,e.l-.7])k.franja(e,u,.7,pie(e)-.3,alto-pie(e)+.3,.05,ocre)
   if(n===2&&e===O)for(const c of [18.9,24.8])k.caja(e,e.l-c-.95,1.9,y+3.6,2.9,0,.65,vino)
  }
  k.franja(e,0,e.l,pie(e)-.4,.95+Math.max(0,y-1.2-pie(e)),.045,'#7b4a3a')
  yield
 }
 // Edificio nuevo: remate horizontal único sobre la calle que baja.
 const techo=h+8.6,fondo=h-6
 const B=k.bloque(L,[1.2,40.5,40.5,92],fondo,techo-.5,blanco,'#8d918e',{m:PIEDRA})
 k.caja(eje(L(0,92.6),L(0,28)),0,52.1,techo-.5,.5,-41,.9,'#c9beb1',PIEDRA)
 // Losa del acceso con óculo: marco de ocho tramos alrededor del hueco.
 const [cx,cz]=L(9,34.3),R=6.2,m=n===2?16:8,punto=(i,r)=>{const a=i*2*Math.PI/m;return [cx+Math.cos(a)*r,cz+Math.sin(a)*r]}
 const cuadro=i=>{const a=i*2*Math.PI/m,c=Math.cos(a),s=Math.sin(a),f=R/Math.max(Math.abs(c),Math.abs(s));return [cx+c*f,cz+s*f]}
 for(let i=0;i<m;i++){
  const g=[punto(i,3),punto(i+1,3),cuadro(i+1),cuadro(i)]
  k.plano(g,techo-.05,'#c9beb1');k.plano(g,techo-.5,'#cabfb2','solid',true)
  const f=eje(punto(i+1,3),punto(i,3));k.franja(f,0,f.l,techo-.5,.45,0,'#b8ada0')
 }
 for(const g of [[-.9,28,2.8,40.6],[15.2,28,40.5,40.6]]){k.plano(rect(L,g),techo-.05,'#c9beb1');k.plano(rect(L,g),techo-.5,'#cabfb2','solid',true)}
 const borde=eje(L(-.9,40.6),L(-.9,28));k.franja(borde,0,borde.l,techo-.5,.45,0,'#c9beb1')
 k.bloque(L,[20,28,40.5,40.5],fondo,techo-.5,'#5f6a6c','#8d918e',{m:'solid'})
 yield
 // Frente de la Carrera 7, de izquierda a derecha: arenisca, vidrio con cajón de terracota y paño claro.
 const f=B[3],de=(a,b)=>[f.l-(b-40.5),b-a]
 const [u1,w1]=de(40.5,54),[u2,w2]=de(54,78),[u3,w3]=de(78,89)
 k.caja(f,u1,w1,fondo,techo-.5-fondo,-.1,1.2,piedra,PIEDRA)
 k.franja(f,u2,w2,h+.4,techo-h-1.1,.05,'#39464b','glass')
 k.caja(f,u2+3.4,w2-8,h+3,techo-h-4.3,-.1,1.5,'#b97a52')
 k.caja(f,u2,w2,fondo,h+.5-fondo,-.1,1.6,'#c8bcae',PIEDRA)
 if(n){
  for(let i=0;i<=8;i++)k.caja(f,u2+i*(w2-.12)/8,.12,h+.4,techo-h-1.1,0,.14,'#2c3134')
  for(let i=1;i<5;i++)k.franja(f,u2,w2,h+.4+i*1.5,.09,.12,'#2c3134')
  if(n===2)for(let i=1;i<9;i++)k.franja(f,u2+3.4,w2-8,h+3+i*(techo-h-4.3)/9,.035,1.52,'#99613f')
  // Seto de la jardinera: matas del atlas de cerca y una franja a media distancia.
  if(n===2&&arbusto)for(let i=0;i<16;i++){const q=p(f,u2+.8+i*(w2-1.6)/15,.9+.2*(i%2));arbusto(k.b,...q,.95+.25*(i*7%4)/4,h+.42-k.h(...q))}
  else k.franja(f,u2+.4,w2-.8,h+.5,.6,1.2,'#46613a')
 }
 k.caja(f,u3,w3,fondo,h+3.6-fondo,-.1,1.2,piedra,PIEDRA)
 k.caja(f,u3,w3,h+3.6,techo-h-4.1,-.1,1.2,blanco,PIEDRA)
 yield
 // Reja negra del acceso.
 const r=eje(L(0,40.5),L(0,28)),pr=Math.min(k.h(...L(0,28)),k.h(...L(0,40.5)))-.3
 k.franja(r,0,r.l,pr+3,.09,0,'#26292b');k.franja(r,0,r.l,pr+1.1,.09,0,'#26292b')
 if(n)for(let u=0;u<r.l;u+=n===2?.28:.9)k.caja(r,u,.06,pr,3.1,-.03,.03,'#26292b')
 yield
}

// ── Ministerio del Interior, edificio Bancol ────────────────────────────────
// Carrera 8 # 12B-31 (1949-1953): zócalo de mármol rojizo, ventanas corridas y antepechos de piedra muñeca que
// doblan la esquina en curva, dos pisos altos retirados y un cuerpo menor hacia el vecino del norte.
function* interior(k,q){
 const {n}=k,piedra='#c2a88c',marmol='#8d5f56',vidrio='#43525a',metal='#a9adad'
 const NE=[1653.2,8630.7],SE=[1650.6,8666.8],SO=[1627,8665],E=eje(NE,SE),S=eje(SE,SO),r=4.6
 const y=k.h(...p(E,E.l*.6,1))+.1,fondo=menor(k,q)-.5,z=8.7,paso=2.86
 const a=p(E,E.l-r),b=p(S,r),curva=Array.from({length:7},(_,i)=>{const t=i/6;return [0,1].map(j=>(1-t)**2*a[j]+2*t*(1-t)*SE[j]+t*t*b[j])})
 const inicio=p(E,5.4)
 // Resto del predio, más bajo, y torre con la esquina curva.
 const orden=area([...curva,SO,NE])>0
 const resto=q.flatMap(v=>Math.hypot(v[0]-SE[0],v[1]-SE[1])<.6?(orden?curva:curva.slice().reverse()):[v])
 k.muros(resto,fondo,y+z+paso*8,'#b39c84',PIEDRA);k.plano(resto,y+z+paso*8,'#8c8b86')
 const torre=[inicio,...curva,SO,[1627.6,8657],[1625.4,8656.8],p(eje(inicio,[1625.4,8632.6]),27)]
 k.muros(torre,y+z+paso*8-.2,y+z+paso*9+.9,piedra,PIEDRA)
 k.plano(torre,y+z+paso*9+.9,'#8c8b86')
 const centro=[1639,8650],atras=torre.map(([x,w])=>[x+(centro[0]-x)*.13,w+(centro[1]-w)*.13])
 for(const e of k.muros(atras,y+z+paso*9+.9,y+z+paso*11,piedra,PIEDRA))for(let i=0;i<2;i++)k.franja(e,.1,e.l-.2,y+z+paso*9+1.3+i*2.4,1.3,.05,vidrio,n?'glass':'solid')
 k.plano(atras,y+z+paso*11,'#8c8b86')
 yield
 const frente=[eje(inicio,a),...curva.slice(1).map((c,i)=>eje(curva[i],c)),eje(b,SO)]
 for(const e of frente){
  // Mármol abajo; arriba, una cinta de ventanas por piso.
  k.franja(e,0,e.l,fondo,y+z-fondo,.12,marmol,'cement')
  if(n)k.caja(e,-.1,e.l+.2,y+z,.55,-.05,.4,'#7d524a','cement')
  for(let i=0;i<10;i++){
   const v=y+z+1.15+i*paso
   k.franja(e,0,e.l,v,1.5,.05,vidrio,n?'glass':'solid')
   if(n===2){
    const m=Math.max(1,Math.round(e.l/1.35))
    for(let j=0;j<=m;j++)k.franja(e,Math.min(e.l-.06,j*e.l/m),.06,v,1.5,.08,metal)
    k.franja(e,0,e.l,v+1.02,.05,.08,metal)
   }
  }
  yield
 }
 // Paño del costado norte: una ventana por piso.
 k.franja(E,0,5.4,fondo,y+z-fondo,.12,marmol,'cement')
 k.vanos(E,[[E.l-3.9,1.7]],k.pisos(y+z+1.2,7,paso,1.35),{pared:piedra,marco:'#cdb69c',vidrio})
 // Vitrinas de doble altura entre machones de mármol.
 const vitrina=(e,u,w)=>{
  const y0=Math.max(y+.75,k.h(...p(e,u+w/2,1))+.6)
  k.franja(e,u,w,y0,y+z-.9-y0,.17,'#33443f','glass')
  if(!n)return
  k.franja(e,u,w,y+5.1,.85,.2,metal)
  if(n===2){for(let j=0;j<=3;j++)k.franja(e,u+j*(w-.09)/3,.09,y0,y+z-.9-y0,.22,metal);for(const v of [2.4,3.8,6.9])k.franja(e,u,w,y+v,.07,.22,metal)}
 }
 const [este,sur]=[frente[0],frente.at(-1)]
 for(let i=0;i<3;i++)vitrina(este,este.l-4.5-i*4.6,3.7)
 for(let i=0;i<4;i++)vitrina(sur,.6+i*4.6,3.7)
 yield
 // Accesos con hojas caladas y marquesina metálica de punta redonda.
 const c0=1.2,c1=este.l-15.4
 for(let i=0;i<4;i++){
  const u=c0+.5+i*(c1-c0-.4)/4,w=(c1-c0)/4-1
  k.franja(este,u,w,y-.05,3.9,.17,'#2b2c2b')
  k.franja(este,u,w,y+5.6,2.1,.17,'#33443f','glass')
  if(n===2)for(let j=0;j<6;j++){k.franja(este,u+.1,w-.2,y+.3+j*.6,.06,.2,'#77736a');k.franja(este,u+.15+j*(w-.3)/6,.06,y+.1,3.6,.2,'#77736a')}
 }
 k.caja(este,c0,c1-c0+1,y+4.45,.65,0,2.3,'#b9bcba','steel')
 k.caja(este,c0+.6,c1-c0-.2,y+4.45,.65,2.3,2.9,'#b9bcba','steel')
 yield
}

// ── Superintendencia Financiera ─────────────────────────────────────────────
// Calle 7 # 4-49: conjunto de ladrillo y teja en torno a tres patios, con torres ochavadas de escaleras; sobre
// la Carrera 5 conserva cinco casas blancas.
function* financiera(k,q){
 const {n}=k,ladrillo='#c98a63',franjaC='#a35f43',vidrio='#46565b',teja='#a65f45',L=marcoLocal([1980,9310],.055),fondo=menor(k,q)-.5
 const alto=88.6,medio=83.2,o={pared:ladrillo,vidrio}
 // [rectángulo, cota del alero, lados con calle o plaza (0 norte, 1 oriente, 2 sur, 3 occidente), cumbrera a lo largo de s]
 const cuerpos=[
  [[58.5,3.6,98,12],alto,[0,1,3],true],[[66,-5.2,93.8,3.6],alto,[0,1,3],true],[[58.5,28,98,40],alto,[1,2,3],true],[[58.5,12,70,28],alto,[3],false],[[86.5,12,98,28],alto,[1],false],
  [[86,40,99.6,83],alto,[1,2],false],[[50,75,86,88],alto-1.6,[0,2],true],
  [[21,72,50,83.5],medio,[2],true],[[17.5,45,29,78.5],medio,[0,3],false],[[38.5,45,50,72],medio,[0,1],false],[[29,45,38.5,55],medio,[0],false]
 ]
 for(const [r,h,caras,largo] of cuerpos){
  const e=k.bloque(L,r,fondo,h,ladrillo,teja,{m:'brick'})
  k.tejado(L,r,h,2.1,teja,largo,.5,5.5)
  yield
  for(const i of caras){
   const c=e[i],m=Math.max(1,Math.round((c.l-1.2)/4.6)),piso=Math.min(k.h(...p(c,0,1)),k.h(...p(c,c.l,1)))
   const filas=k.pisos(0,5,3.25,1.15).map(([a,b])=>[h-2.2-a,b]).filter(([a])=>a>piso+.7)
   k.vanos(c,k.serie(.6,c.l-.6,m,2.9),filas,o)
   if(n)k.caja(c,0,c.l,h-.5,.35,-.05,.2,franjaC,'cement')
   if(n===2)for(let j=1;j<m;j+=2)k.caja(c,.6+j*(c.l-1.2)/m-.25,.5,piso-.5,h-piso,-.05,.22,ladrillo,'brick')
  }
  yield
 }
 // Vestíbulo de vidrio en el rincón de la plaza y su cubierta.
 const v=k.bloque(L,[49,41,58.6,56],fondo,medio-1.5,'#52666a','#b9c2c2',{m:'glass'})
 if(n)for(let i=0;i<5;i++)k.franja(v[0],0,v[0].l,73.8+i*1.8,.1,.05,'#3a4143')
 // Torres ochavadas con ranura de vidrio.
 for(const [x,z,r,h] of [[2077.1,9352.2,3.5,alto+4.2],[2024.3,9399,3.5,alto-1.5],[1988.6,9392.6,3.6,medio+3.6]]){
  const aro=Array.from({length:8},(_,i)=>{const a=(i+.5)*Math.PI/4;return [x+Math.cos(a)*r,z+Math.sin(a)*r]})
  const c=k.muros(aro,fondo,h,ladrillo,'brick');k.plano(aro,h,'#8a5644')
  for(const e of c){k.franja(e,e.l/2-.55,1.1,k.h(x,z)+1,h-k.h(x,z)-2.4,.05,vidrio,n?'glass':'solid');if(n)k.caja(e,0,e.l,h-.4,.4,-.05,.15,franjaC,'cement')}
  yield
 }
 // Casas de la Carrera 5, de norte a sur: [ancho, alto, zócalo, vanos arriba, vanos abajo].
 let t=41.6
 for(const [w,h,zoc,arriba,abajo,plano] of [[7,7.6,'#e4e1d8',[1.6,3.5,5.4],[1.6,3.5,5.4],true],[7.7,6.6,'#3b3937',[.9,3,5,6.9],[3.4,6.8]],[10.7,7.7,'#ad957c',[2,6.1,8.7],[4.1]],[9.7,6.1,'#3b3937',[1.8,3.9,5.9],[8.3]],[10.3,6.7,'#3b3937',[2.5,4.9,8.3],[]]]){
  const r=[3,t,t>70?9.5:17.4,t+w],ref=k.h(...L(1,t+w/2)),e=k.bloque(L,r,fondo,ref+h,'#e4e1d8','#8d8a83',{m:'solid'})[3]
  if(!plano)k.tejado(L,r,ref+h,1.7,'#6d5347',false,.45)
  k.franja(e,0,e.l,ref-.6,1.9,.04,zoc)
  const dos=abajo.length>1
  k.vanos(e,arriba.map(c=>[c-.6,1.2]),[[ref+(dos?4.1:2.1),dos?1.7:2.2]],{pared:'#e4e1d8',marco:'#c9beb1',vidrio:'#3a3430',m:'solid'})
  k.vanos(e,abajo.map(c=>[c-.65,1.3]),[[ref+.15,2.4]],{pared:zoc,marco:'#c9beb1',vidrio:'#2e2a28',m:'solid'})
  if(plano&&n){k.caja(e,e.l/2-.8,1.6,ref+h,.9,-.3,.05,'#e4e1d8');k.caja(e,.3,2,ref+h,.4,-.3,.05,'#e4e1d8');k.caja(e,e.l-2.3,2,ref+h,.4,-.3,.05,'#e4e1d8')}
  t+=w
  yield
 }
}

// ── Procuraduría General de la Nación ───────────────────────────────────────
// Carrera 5 # 15-80: torre de planta quebrada, 25 pisos de antepechos de concreto y ventana corrida hundida,
// sobre un primer piso retirado y oscuro.
function* procuraduria(k,q){
 const {n}=k,concreto='#b7aea2',vidrio='#39444a',y=mayor(k,q),fondo=menor(k,q)-.5,base=6.4,paso=3.05,pisos=24
 const [cx,cz]=q.reduce((s,v)=>[s[0]+v[0]/q.length,s[1]+v[1]/q.length],[0,0]),encoger=f=>q.map(([x,z])=>[cx+(x-cx)*f,cz+(z-cz)*f])
 k.muros(encoger(.8),fondo,y+base,'#4a4440')
 k.plano(q,y+base,'#8f8b82','solid',true)
 const dentro=lados(encoger(.955)),fuera=lados(q),fin=y+base+pisos*paso
 for(const e of dentro)k.franja(e,0,e.l,y+base,pisos*paso,0,vidrio,n?'glass':'solid')
 yield
 const grupo=n?1:2
 for(let i=0;i<pisos;i+=grupo){
  const v=y+base+i*paso
  for(const e of fuera){
   k.franja(e,0,e.l,v,1.75*grupo,0,concreto,PIEDRA)
   if(n===2&&e.l>8)for(let u=1.5;u<e.l;u+=1.5)k.franja(e,u,.035,v,1.75,.01,'#a7a297')
  }
  if(n&&i<16)k.plano(q,v,'#8f8b82','solid',true)
  if(n&&i>14)k.plano(q,v+1.75,'#aaa69b')
  if(i%6===5)yield
 }
 for(const e of fuera)k.franja(e,0,e.l,fin,2.6,0,concreto,PIEDRA)
 k.plano(q,fin+2.6,'#9a978e')
 yield
 // Columnas del primer piso, vidriera y astas.
 if(n)for(const v of encoger(.9))k.columna(v[0],v[1],fondo,y+base-fondo,.55,'#a29a8f',8)
 for(const e of lados(encoger(.8)))if(e.l>7)k.franja(e,1,e.l-2,y+.1,3.4,.05,'#4a5a60','glass')
 yield
}

// ── Defensoría del Pueblo ───────────────────────────────────────────────────
// Calle 55 # 10-32: torre de paneles rojos acanalados sobre basamento gris con ranuras, franja central de
// listones y puntas de vidrio; detrás, auditorio de cubierta ondulada, nave blanca y plazoleta.
const bloquesDefensoria={
 torre:[[694,3969.6],[714.6,3978.2],[693.6,4022.6],[673,4014]],
 auditorio:[[645,4010.5],[670,4014.8],[688,4025.4],[683,4032],[649.6,4036.6]],
 nave:[[614.8,3962.2],[657,3956.6],[665.6,3985.4],[622.6,3987.6]],
 anexo:[[683.6,3948.4],[701.6,3946],[704.6,3960.4],[687.6,3964.6]]
}
function* defensoria(k){
 const {n}=k,B=bloquesDefensoria,rojo='#a4483d',gris='#555a60',liston='#8a5238',vidrio='#46545c',metal='#c6c8c8'
 const torre=lados(B.torre),y=Math.max(...B.torre.map(v=>k.h(...v)))-.3,fondo=Math.min(...B.torre.map(v=>k.h(...v)))-.5,H=26.5
 for(const e of torre)k.franja(e,0,e.l,fondo,y+H-1.5-fondo,0,vidrio,n?'glass':'solid')
 k.plano(B.torre,y+H-1.5,'#3a3c3f')
 yield
 for(const e of torre){
  const largo=e.l>30,X=x=>x*e.l
  k.franja(e,0,e.l,fondo,y+3.2-fondo,.1,liston)
  k.caja(e,-.15,e.l+.3,y+3.2,6.6,-.1,.75,gris)
  if(largo){
   // Izquierda a derecha: vidrio, rojo, listones, rojo, vidrio.
   for(const [a,b] of [[.22,.375],[.4,.465],[.55,.61],[.64,.78]])k.caja(e,X(1-b),X(b-a),y+9.8,H-9.8,-.2,1,rojo)
   k.caja(e,X(.45),X(.1),fondo,y+H-.9-fondo,-.1,.7,liston)
   for(const [a,b] of [[-.01,.21],[.79,1.01]])k.caja(e,X(1-b),X(b-a),y+H-2.2,1.6,-1,1.6,metal,'steel')
   if(n===2){
    for(let v=.5;v<H-10;v+=.62)for(const [a,b] of [[.22,.375],[.4,.465],[.55,.61],[.64,.78]])k.franja(e,X(1-b),X(b-a),y+9.8+v,.06,1.02,'#7f342c')
    for(let v=.3;v<H-1;v+=.42)k.franja(e,X(.45),X(.1),y+v,.1,.72,'#5f3524')
    for(const [a,v,w,al] of [[.06,6.2,3.2,.35],[.27,6.9,2.8,.35],[.31,4.7,.9,.4],[.36,5.2,.8,1.5],[.61,6.7,1.8,.3],[.64,4.6,.6,.3],[.7,5.1,.5,1.3],[.8,6,1.5,.3],[.86,4.9,.5,1.2],[.92,5.6,1.3,.3]])k.franja(e,X(1-a),w,y+v,al,.78,'#23272b')
   }
   // Medallón claro del remate: el escudo no se distingue en la foto y queda liso.
   if(n){const g=12;for(let i=0;i<g;i++){const a=i*2*Math.PI/g,b=(i+1)*2*Math.PI/g,c=[X(.5),y+H-3.2],pt=(t,r)=>k.pos(p(e,c[0]+Math.cos(t)*r,.8),c[1]+Math.sin(t)*r);k.b.face('solid',[k.pos(p(e,c[0],.8),c[1]),pt(b,1.3),pt(a,1.3)],'#dfe2e4',[.5,.5,1,0,0,0])}}
   // Puertas de vidrio bajo el basamento.
   for(const a of [.42,.62])k.franja(e,X(1-a)-1.6,3.2,Math.max(y-1.5,k.h(...p(e,X(1-a),1)))+.05,2.8,.14,'#5a6a70','glass')
  }else k.caja(e,e.l*.2,e.l*.6,y+9.8,H-9.8,-.2,.6,rojo)
  yield
 }
 const cuerpo=(q,h,c,techo)=>{const s=Math.max(...q.map(v=>k.h(...v)))+h;const e=k.muros(q,Math.min(...q.map(v=>k.h(...v)))-.5,s,c);k.plano(q,s,techo);return [e,s]}
 cuerpo(B.auditorio,4.6,gris,'#9fb79b')
 const [en,sn]=cuerpo(B.nave,8.5,'#cfd1cf','#d6d8d6')
 for(const e of en)if(e.l>30)k.franja(e,1,e.l-2,sn-2.4,1.5,.05,vidrio,n?'glass':'solid')
 cuerpo(B.anexo,4.8,'#d9d7cf','#e6e5e0')
 const [a,b,c,d]=B.nave,m=(f,g,t)=>[f[0]+(g[0]-f[0])*t,f[1]+(g[1]-f[1])*t]
 k.plano([m(m(a,d,.35),m(b,c,.35),.08),m(m(a,d,.35),m(b,c,.35),.92),m(m(a,d,.65),m(b,c,.65),.92),m(m(a,d,.65),m(b,c,.65),.08)],sn+.12,'#2d343b')
 // Plazoleta de ladrillo y prado, sobre el terreno.
 const suelo=(q,c,mat)=>{const s=5;for(let i=0;i<s;i++)for(let j=0;j<s;j++){const g=(u,v)=>m(m(q[0],q[1],u/s),m(q[3],q[2],u/s),v/s),r=[g(i,j),g(i+1,j),g(i+1,j+1),g(i,j+1)];if(area(r)>0)r.reverse();k.b.face(mat,r.map(([x,z])=>[x,.045,z]),c,r.flatMap(([x,z])=>[x%100*.5,z%100*.5]))}}
 suelo([[643,3989],[668,3988],[671,4012],[646,4008]],'#a8614b','pavers')
 suelo([[668,3960],[683,3966],[690,3970],[671,3986]],'#a8614b','pavers')
 suelo([[630,3990],[641,3989],[641,4008],[632,4011]],'#6d8a4e','grass')
 yield
}

// ── Ministerio de Defensa ───────────────────────────────────────────────────
// CAN, Carrera 54 # 26-25: cuerpo cuadrado de enchape claro sobre pilotes, tres pisos de ventanas repetidas,
// último piso de vidrieras entre machones y nueve patios. Sólo volumen y fachada públicos.
function* defensa(k,q){
 const {n}=k,claro='#c6ae95',vidrio='#46545b',L=marcoLocal([-2498.8,5184.3],.516),W=102,D=105.4,fondo=menor(k,q)-.5,y=mayor(k,q)+.2,b=4.3,alto=17.8
 const r=[0,0,W,D],lad=lados(rect(L,r))
 // Primer piso retirado de vidrio, pilotes y losa en voladizo.
 k.muros(rect(L,[3.2,3.2,W-3.2,D-3.2]),fondo,y+b,'#4a585d',n?'glass':'solid')
 k.muros(rect(L,[1,1,W-1,D-1]),fondo,y,'#9c8f81',PIEDRA);k.plano(rect(L,[1,1,W-1,D-1]),y,'#9c8f81')
 for(const e of lad)k.franja(e,0,e.l,y+b,alto-b,0,claro,PIEDRA)
 k.plano(rect(L,r),y+b,'#cabfb2','solid',true)
 yield
 for(const e of lad){
  const m=Math.round((e.l-6)/1.72),cols=k.serie(3,e.l-3,m,1.02)
  k.vanos(e,cols,k.pisos(y+b+1.25,3,3.3,1.65),{pared:claro,vidrio,marco:n===2?'#b39c85':undefined,cinta:true})
  yield
  k.vanos(e,k.serie(3,e.l-3,Math.round((e.l-6)/8.6),7.5),[[y+b+11.2,1.6]],{pared:claro,vidrio})
  if(n)for(let u=3;u<e.l-2;u+=8.05)k.caja(e,u-.3,.6,fondo,y+b-fondo,-1.4,-.8,'#b5a18c',PIEDRA)
  k.franja(e,0,e.l,y+alto-.45,.45,.05,'#a8957f')
  yield
 }
 // Cubierta blanca en retícula de siete por siete, con los patios en las casillas pares.
 const X=[0,14,27,45,58,76,89,W],Z=X.map(v=>v*D/W)
 for(let i=0;i<7;i++)for(let j=0;j<7;j++){
  const c=[X[i],Z[j],X[i+1],Z[j+1]]
  if(!(i%2&&j%2)){k.plano(rect(L,c),y+alto,'#e2e0d8');continue}
  k.plano(rect(L,c),y+b,'#7d8474')
  for(const f of lados(rect(L,c))){const g=eje(p(f,f.l),f.a);k.franja(g,0,g.l,y+b,alto-b,0,claro,PIEDRA);if(n)for(let v=0;v<3;v++)k.franja(g,.8,g.l-1.6,y+b+1.25+v*3.3,1.6,.05,vidrio)}
 }
 yield
}

// ── Superintendencia de Sociedades ──────────────────────────────────────────
// Avenida El Dorado # 51-80: ladrillo a la vista con ventanas en cinta, cuerpos escalonados hacia la avenida.
function* sociedades(k,q){
 const {n}=k,ladrillo='#c17f5a',vidrio='#45535a',y=mayor(k,q)-1.2,fondo=menor(k,q)-.5,alto=14.4
 const L=marcoLocal([-2456.2,5418.9],Math.atan2(29.05,49.4)),cinta=(e,filas)=>{
  if(e.l<7)return
  const m=Math.max(1,Math.round(e.l/9))
  k.vanos(e,k.serie(.8,e.l-.8,m,(e.l-1.6)/m-.9),filas,{pared:ladrillo,vidrio})
  if(n===2)for(const [v] of filas)k.caja(e,.4,e.l-.8,v-.3,.2,-.05,.16,'#a5674a','brick')
 }
 for(const e of k.muros(q,fondo,y+alto,ladrillo,'brick')){
  cinta(e,k.pisos(y+1.7,4,3.45,1.35))
  if(n)k.caja(e,0,e.l,y+alto,.5,-.3,.06,'#ab6c4d','brick')
  yield
 }
 k.plano(q,y+alto,'#a9abad')
 // Cuerpo alto, lucernario y terraza de ladrillo visibles desde el aire.
 for(const e of k.bloque(L,[8,9,49,46],y+alto,y+alto+3.6,ladrillo,'#a3a6aa',{m:'brick'}))cinta(e,[[y+alto+1,1.3]])
 k.bloque(L,[15,20,43,31],y+alto+3.6,y+alto+4.8,'#5e646b','#4b5159',{m:'solid'})
 k.plano(rect(L,[11,53,36,58]),y+alto+.06,'#b5583f')
 yield
}

const constructores={narino,congreso,echeverry,hacienda,barbara,interior,financiera,procuraduria,defensoria,defensa,sociedades}
// Los conjuntos de varios predios se arman una sola vez, en la celda que tiene su frente.
const sedeDe={echeverry:'6_36',barbara:'7_38'}
export function* dibujar(b,t,n,d,altura,T){
 const mios=huellas[t.id];if(!mios)return
 const k=util(b,altura,T,n),hechos=new Set()
 for(const [id,,,ring] of d[1]){
  const tipo=mios[id];if(!tipo||hechos.has(tipo)||!constructores[tipo])continue
  if(sedeDe[tipo]&&sedeDe[tipo]!==t.id)continue
  hechos.add(tipo)
  yield* constructores[tipo](k,area(ring)>0?ring:[...ring].reverse())
 }
}
// La Defensoría sólo choca en sus cuatro cuerpos: la plazoleta queda libre. Los demás conservan su huella.
export const huellasCentro=id=>id===2219492881?Object.values(bloquesDefensoria):undefined
// Columnas y gradas del pórtico de Nariño, que salen de la huella del predio.
export function murosInstitucionales(id,rectangulo){
 if(id!=='7_37')return
 const e=eje(...porticoNarino)
 rectangulo(...p(e,e.l/2,1.65),e.l,3.3,Math.atan2(e.dz,e.dx))
}
