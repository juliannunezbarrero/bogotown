// Escuela de Cadetes de Policía General Santander: calles internas, parqueaderos, pista atlética,
// campo de paradas con tribuna curva, canchas, frontón, pista de obstáculos y glorieta.
// Las piezas llegan por celda desde source/predios/policia.mjs. El pasto, los senderos y los
// árboles van en los datos de la celda, y el cerramiento en cerramientos.js.
import {cupo} from './cupos.js'
import {cargarPagina} from './relieve.js'
import {tools} from './parquesSalitre.js'
import {datos,claros,recinto} from './predioPoliciaDatos.js'
const {hypot,cos,sin,PI,ceil,max,min,atan2}=Math
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
const len=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
const blanco='#e6e5dc',concreto='#c3bfb3',asfalto='#bcbcbf',amarillo='#c9a13a',hierro='#39423f',cemento='#b9c2cb'
// Alturas sobre el terreno. El pasto de la celda está a 14 cm y las calzadas de la red a 18,5.
const BORDE=.172,CALZADA=.2,CANCHA=.21,RAYA=.235

// El tenis y la pista de obstáculos cruzan z=12557, donde también cambia la página del relieve: sin
// la vecina, la mitad de afuera se asentaría con las cotas lejanas y quedaría enterrada.
export async function prepararCelda(id){
 const [i,j]=id.split('_').map(Number)
 if(j===49||j===50)await cargarPagina(i*256,(j===49?50:49)*256-115)
}
export const celdasPolicia=Object.keys(datos)
// La tribuna de Catastro eran tres casas de teja; sus huellas siguen siendo colisión. La marquesina
// de la portería de la Carrera 33 era una casa atravesada en la entrada (sedes.js abre su paso).
const tribunas=new Set([2213742086,2213742088,2213742089,2214196838])
export const sustituye=id=>tribunas.has(id)
function contiene(r,x,z){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[i],[c,e]=r[j]
  if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d
 }
 return d
}
// Árboles que el generador repartió al azar dentro de la pista y del campo de paradas.
export function arboladoOnce(id,d){
 if(!datos[id])return
 d[3]=d[3].filter(([x,z])=>!claros.some(q=>contiene(q,x,z)))
 // El piso base del recinto va en pasto y sin mobiliario de andén.
 const previo=d[0].sinAnden
 d[0].sinAnden=(x,z)=>previo?.(x,z)||contiene(recinto,x,z)
 d[0].tonoPasto=0x99d49d // el mismo de las zonas de pasto vecinas
 // Las canchas genéricas del recinto (tipo 4, un plano verde) se dibujan aquí con sus trazos.
 d[2]=d[2].filter(([t,r])=>t!==4||!contiene(recinto,r.reduce((s,p)=>s+p[0],0)/r.length,r.reduce((s,p)=>s+p[1],0)/r.length))
}

// Cinta de ancho constante con las esquinas a inglete.
function bordes(p,w){
 const dir=p.slice(1).map((q,i)=>{const l=len(p[i],q)||1;return [(q[0]-p[i][0])/l,(q[1]-p[i][1])/l]})
 return p.map((q,i)=>{
  const a=dir[max(0,i-1)],b=dir[min(dir.length-1,i)],x=-(a[1]+b[1]),z=a[0]+b[0],k=min(1.6,2/max(.4,x*x+z*z))*w/2
  return [[q[0]+x*k,q[1]+z*k],[q[0]-x*k,q[1]-z*k]]
 })
}
function* cinta(k,p,w,h,c,m){
 const e=bordes(p,w);let n=0
 for(let i=1;i<p.length;i++){
  const [A,B]=e[i-1],[C,D]=e[i],t=ceil(max(len(A,C),len(B,D))/8)
  for(let j=0;j<t;j++){
   k.ground([mix(A,C,j/t),mix(A,C,(j+1)/t),mix(B,D,(j+1)/t),mix(B,D,j/t)],h,typeof c==='function'?c(i):c,m,true)
   if(++n%(w>9?2:6)===0)yield
  }
 }
}
// Un parqueadero entero son miles de caras: se parte en triángulos de 24 m para ceder el turno.
export function* explanada(k,q,h,c,m){
 const cola=k.T.ShapeUtils.triangulateShape(q.map(p=>new k.T.Vector2(...p)),[]).map(t=>t.map(i=>q[i]))
 while(cola.length){
  const t=cola.pop(),l=t.map((p,i)=>len(p,t[(i+1)%3])),j=l.indexOf(max(...l))
  if(l[j]>24){const a=t[j],b=t[(j+1)%3],d=t[(j+2)%3],o=mix(a,b,.5);cola.push([a,o,d],[o,b,d]);continue}
  k.ground(t,h,c,m,true)
  yield
 }
}
function* calles(k,vias){
 // Primero los sardineles de todas y luego las calzadas: en los cruces manda el asfalto.
 for(const [w,p] of vias){if(k.n)yield* cinta(k,p,w+1.1,BORDE,cemento,'paving');yield* cinta(k,p,w,CALZADA,asfalto,'road')}
 if(k.n<2)return
 for(const [w,p] of vias){
  if(w<7||w>12)continue
  yield* cinta(k,p,.12,CALZADA+.02,amarillo,'solid')
 }
}
// Los mismos cajones que demarca bahias(): 2,6 m a cada lado del eje.
export const parqueaderos=[{id:'predio.policia',cupos:[]}]
for(const d of Object.values(datos))for(const [a,b] of d.bahias??[]){
 const l=len(a,b),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],v=[-u[1],u[0]]
 for(const f of [-1,1])for(let i=0;(i+1)*2.6<=l;i++){
  const s=(i+.5)*2.6,x=a[0]+u[0]*s+v[0]*2.4*f,z=a[1]+u[1]*s+v[1]*2.4*f
  parqueaderos[0].cupos.push(cupo(x,z,atan2(-v[0]*f,v[1]*f),{ocupado:(i*29+Math.round(Math.abs(x+z))*17)%23<10}))
 }
}
export function* bahias(k,[a,b]){
 if(k.n<2)return
 const l=len(a,b),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],v=[-u[1],u[0]]
 k.strip(a,b,.12,CALZADA+.02,amarillo,'solid',true)
 for(let s=0,i=0;s<=l;s+=2.6,i++){
  const p=[a[0]+u[0]*s,a[1]+u[1]*s]
  k.strip([p[0]-v[0]*4.8,p[1]-v[1]*4.8],[p[0]+v[0]*4.8,p[1]+v[1]*4.8],.1,CALZADA+.02,amarillo,'solid',true)
  if(i%8===7)yield
 }
}

// Marco de una cancha rectangular: u a lo largo y v a lo ancho, en metros desde el centro.
function marco(q){
 const largo=len(q[0],q[1])>=len(q[1],q[2]),[a,b,c,d]=largo?q:[q[1],q[2],q[3],q[0]]
 const A=mix(a,d,.5),B=mix(b,c,.5),o=mix(A,B,.5),L=len(A,B),W=(len(a,d)+len(b,c))/2,f=atan2(B[1]-A[1],B[0]-A[0])
 return {L,W,f,at:(u,v)=>[o[0]+u*cos(f)-v*sin(f),o[1]+u*sin(f)+v*cos(f)]}
}
function lapiz(k,at,ancho,color){
 const linea=(u,v,U,V)=>{
  const a=at(u,v),b=at(U,V),n=ceil(len(a,b)/8)
  for(let i=0;i<n;i++)k.strip(mix(a,b,i/n),mix(a,b,(i+1)/n),ancho,RAYA,color,'solid',true)
 }
 const caja=(u,v,U,V)=>{linea(u,v,U,v);linea(U,v,U,V);linea(U,V,u,V);linea(u,V,u,v)}
 const arco=(u,v,r,a=0,b=2*PI,n=16)=>{for(let i=0;i<n;i++){const s=a+(b-a)*i/n,t=a+(b-a)*(i+1)/n;linea(u+r*cos(s),v+r*sin(s),u+r*cos(t),v+r*sin(t))}}
 return {linea,caja,arco}
}
function arcoGol(k,at,u,g,w,h,fondo){
 const P=(x,v)=>at(x,v),r=k.n===2?.06:.09
 for(const s of [-1,1]){
  k.segment(P(u,s*w/2),0,P(u,s*w/2),h,r,blanco,true)
  if(k.n===2){k.segment(P(u,s*w/2),h,P(u+g*fondo,s*w/2),.1,.03,blanco,true)}
 }
 k.segment(P(u,-w/2),h,P(u,w/2),h,r,blanco,true)
 if(k.n===2)k.segment(P(u+g*fondo,-w/2),.1,P(u+g*fondo,w/2),.1,.03,blanco,true)
}
function red(k,at,w,h){
 for(const s of [-1,1])k.segment(at(0,s*w/2),0,at(0,s*w/2),h+.08,.05,hierro,true)
 k.segment(at(0,-w/2),h,at(0,w/2),h,.035,blanco,true)
 if(k.n===2)for(let y=.15;y<h-.05;y+=.16)k.segment(at(0,-w/2),y,at(0,w/2),y,.009,hierro,true)
}
const pisos={futsalRoja:['#a8473d','#a8473d'],futsalVerde:['#9c4b41','#5f8a58'],sintetica:['#3f6b3c','#46743f'],arcilla:['#b5683f','#b5683f'],dura:['#7f9db0','#8aa8ba'],colegio:['#6f8a7a','#6f8a7a'],asfalto:['#77787a','#77787a'],azul:['#77787a','#56659c']}
export function* cancha(k,[tipo,q]){
 const {L,W,at}=marco(q),cuadro=(l,w,c,h=CANCHA)=>k.ground([at(-l/2,-w/2),at(l/2,-w/2),at(l/2,w/2),at(-l/2,w/2)],h,c,'solid',true)
 const {linea,caja,arco}=lapiz(k,at,tipo==='futbol'?.12:.07,blanco)
 if(tipo!=='futbol'){
  const [borde,centro]=pisos[tipo]
  cuadro(L,W,borde);yield
  if(centro!==borde){cuadro(L-3.4,W-3.4,centro,CANCHA+.012);yield}
 }
 if(!k.n)return
 if(tipo==='futbol'){
  caja(-L/2,-W/2,L/2,W/2);yield
  linea(0,-W/2,0,W/2);arco(0,0,9.15,0,2*PI,24);yield
  for(const g of [-1,1]){
   caja(g*L/2,-20.16,g*(L/2-16.5),20.16);caja(g*L/2,-9.16,g*(L/2-5.5),9.16);arcoGol(k,at,g*L/2,g,7.32,2.44,1.8);yield
  }
 }else if(tipo.startsWith('futsal')||tipo==='sintetica'){
  const l=L-2.2,w=W-2.2,r=min(5,w*.36)
  caja(-l/2,-w/2,l/2,w/2);linea(0,-w/2,0,w/2);arco(0,0,min(3,w*.19));yield
  for(const g of [-1,1]){
   if(tipo==='futsalRoja'){
    // Áreas verdes contra cada arco.
    const p=[];for(let i=0;i<=8;i++){const a=g*(-PI/2+PI*i/8);p.push(at(g*l/2-g*r*cos(a),r*sin(a)))}
    k.ground(p,CANCHA+.012,'#5f8a58','solid',true)
   }
   arco(g*l/2,0,r,g>0?PI/2:-PI/2,g>0?PI*1.5:PI/2,8)
   arcoGol(k,at,g*l/2,g,3,2,.9);yield
  }
 }else if(tipo==='arcilla'||tipo==='dura'){
  caja(-11.88,-5.49,11.88,5.49);yield
  for(const s of [-1,1]){linea(-11.88,s*4.12,11.88,s*4.12);linea(s*6.4,-4.12,s*6.4,4.12)}
  linea(-6.4,0,6.4,0);red(k,at,12.8,1);yield
 }else{
  const l=L-2,w=W-2;caja(-l/2,-w/2,l/2,w/2);linea(0,-w/2,0,w/2);arco(0,0,1.8);yield
  for(const g of [-1,1]){
   caja(g*l/2,-2.45,g*(l/2-5.8),2.45)
   k.segment(at(g*(l/2+.6),0),0,at(g*(l/2+.6),0),3.3,.09,hierro,true)
   k.segment(at(g*(l/2+.6),0),3.2,at(g*(l/2-.6),0),3.2,.06,hierro,true)
   k.box(at(g*(l/2-.6),0),k.altura(...at(g*(l/2-.6),0))+2.9,.06,1.05,1.8,blanco,marco(q).f)
  }
  yield
 }
}
// Pista reglamentaria de 400 m y ocho carriles, en verdes alternos como se ve desde el aire.
function* pista(k,[x,z,f]){
 const at=(u,v)=>[x+u*cos(f)-v*sin(f),z+u*sin(f)+v*cos(f)]
 const lazo=r=>{
  const p=[]
  for(const g of [1,-1]){
   for(let i=0;i<14;i++){const a=g*-PI/2+PI*i/14;p.push(at(g*42.195+r*cos(a),r*sin(a)))}
   for(let i=0;i<11;i++)p.push(at(g*(42.195-84.39*i/11),g*r))
  }
  return p
 }
 const bandas=k.n?8:1,paso=8*1.22/bandas
 for(let c=0;c<bandas;c++){
  const a=lazo(36.5+c*paso),b=lazo(36.5+(c+1)*paso)
  for(let i=0;i<a.length;i++){
   const j=(i+1)%a.length
   k.ground([a[i],a[j],b[j],b[i]],CANCHA,k.n?c%2?'#466a5b':'#7f9b8a':'#638271','solid',true)
   if(i%8===7)yield
  }
  yield
 }
 if(k.n<2)return
 for(let c=0;c<=8;c++){
  const l=lazo(36.5+c*1.22)
  for(let i=0;i<l.length;i++){k.strip(l[i],l[(i+1)%l.length],.05,RAYA,blanco,'solid',true);if(i%12===11)yield}
  yield
 }
}
function* anillo(k,[fuera,dentro]){
 for(let i=0;i<fuera.length;i++){
  const j=(i+1)%fuera.length,a=fuera[i],b=fuera[j],cerca=p=>dentro.reduce((m,q)=>len(q,p)<len(m,p)?q:m)
  // Las rectas del colegio llegan con un solo lado: partirlas antes de buscar el borde interior.
  const c=cerca(a),d=cerca(b),n=ceil(len(a,b)/8)
  for(let t=0;t<n;t++)k.ground([mix(a,b,t/n),mix(a,b,(t+1)/n),mix(c,d,(t+1)/n),mix(c,d,t/n)],CANCHA,'#7d7c7a','solid',true)
  if(i%8===7)yield
 }
 yield
}
// Cuatro canchas de frontón: piso claro, muro al sur y laterales que bajan hacia el norte.
function* fronton(k,q){
 k.ground(q,CANCHA,'#b9c3c6','solid',true)
 if(k.n)yield
 const lados=q.map((p,i)=>[p,q[(i+1)%4]]).filter(([a,b])=>len(a,b)<15).sort(([a,b],[c,d])=>c[1]+d[1]-a[1]-b[1])
 const [a,b]=lados[0],[c,d]=lados[1],g=k.altura(...mix(a,b,.5)),muro='#d3d6d1'
 const y=(p,h)=>k.absolute(p,g+h)
 k.b.face('solid',[y(a,0),y(b,0),y(b,5),y(a,5)],muro)
 for(const p of [a,b]){const e=len(p,c)<len(p,d)?c:d;k.b.face('solid',[y(p,0),y(mix(p,e,.75),0),y(mix(p,e,.75),.4),y(p,5)],muro)}
 yield
}
function* obstaculos(k,{linea,piezas}){
 let i=0
 yield* cinta(k,linea,3.6,CANCHA,()=>++i%3===0?'#c6b892':'#3f8f80','solid')
 if(!k.n)return
 for(const [tipo,x,z] of piezas){
  // Cada pieza se centra en la calle más cercana y se atraviesa a ella.
  let m={d:1/0}
  for(let j=1;j<linea.length;j++){
   const [a,b]=linea[j-1],dx=linea[j][0]-a,dz=linea[j][1]-b,l=dx*dx+dz*dz,t=max(0,min(1,((x-a)*dx+(z-b)*dz)/l)),d=hypot(x-a-t*dx,z-b-t*dz)
   if(d<m.d)m={d,p:[a+t*dx,b+t*dz],f:atan2(dz,dx)}
  }
  const {p,f}=m,g=k.altura(...p),at=(u,v)=>[p[0]+u*cos(f)-v*sin(f),p[1]+u*sin(f)+v*cos(f)]
  if(tipo==='muro')k.box(p,g+.1,.25,1.3,3.4,concreto,f)
  else if(tipo==='mesa'){k.box(p,g+1.1,2,.12,3.2,concreto,f);for(const u of [-.8,.8])k.box(at(u,0),g+.1,.16,1,3,concreto,f)}
  else if(tipo==='paso'){k.box(p,g+.1,4,.9,3.2,blanco,f)}
  else if(tipo==='viga')for(const v of [-1,0,1])k.box(at(0,v),g+.65,8,.16,.2,concreto,f)
  else for(const u of [-3,-1,1,3]){
   for(const v of [-1.6,1.6])k.segment(at(u,v),.1,at(u,v),.95,.05,blanco,true)
   k.segment(at(u,-1.6),.95,at(u,1.6),.95,.05,blanco,true)
  }
  yield
 }
}
// Gradería por secciones entre la línea del campo y la de la calle.
function* graderia(k,{campo,calle},filas,alza,arranque,cubierta){
 // Las dos líneas se parten con el mismo número de secciones.
 const F=[campo[0]],B=[calle[0]]
 for(let i=1;i<campo.length;i++){const n=max(1,ceil(len(campo[i-1],campo[i])/(k.n?6:14)));for(let j=1;j<=n;j++){F.push(mix(campo[i-1],campo[i],j/n));B.push(mix(calle[i-1],calle[i],j/n))}}
 const base=max(...F.map(p=>k.altura(...p)),...B.map(p=>k.altura(...p))),t0=cubierta?.16:0,t1=cubierta?.86:1
 const V=(i,t,h)=>k.absolute(mix(F[i],B[i],t),base+h),n=k.n===2?filas:k.n?ceil(filas/2):2,H=filas*alza
 const cara=(c,...v)=>k.b.face('solid',v,c)
 for(let i=1;i<F.length;i++){
  cara('#85827a',V(i-1,t0,-2),V(i,t0,-2),V(i,t0,arranque),V(i-1,t0,arranque))
  for(let r=0;r<n;r++){
   const a=t0+(t1-t0)*r/n,b=t0+(t1-t0)*(r+1)/n,h=arranque+H*r/n,e=arranque+H*(r+1)/n
   cara('#98958c',V(i-1,a,h),V(i,a,h),V(i,b,h),V(i-1,b,h))
   cara('#6f6c65',V(i-1,b,h),V(i,b,h),V(i,b,e),V(i-1,b,e))
  }
  cara('#a3a097',V(i,t1,-2),V(i-1,t1,-2),V(i-1,t1,arranque+H+(cubierta?1.1:0)),V(i,t1,arranque+H+(cubierta?1.1:0)))
  if(cubierta){
   // Cubierta blanca en voladizo, algo más alta hacia el campo.
   for(const d of [0,.22])cara(d?'#f2f3f0':'#d5d8d6',V(i-1,-.03,cubierta+1+d),V(i,-.03,cubierta+1+d),V(i,1,cubierta+d),V(i-1,1,cubierta+d))
   cara('#e4e6e3',V(i-1,-.03,cubierta+1),V(i,-.03,cubierta+1),V(i,-.03,cubierta+1.22),V(i-1,-.03,cubierta+1.22))
  }
  yield
 }
 for(const i of [0,F.length-1]){
  // Tapas de los extremos.
  cara('#b9b5aa',V(i,t0,-2),V(i,t1,-2),V(i,t1,arranque+H),V(i,t0,arranque))
 }
 if(cubierta)for(let i=0;i<F.length;i++){
  const p=t=>mix(F[i],B[i],t)
  k.segment(p(.9),base-1,p(.9),base+cubierta,.2,'#dfe1de')
  k.segment(p(.9),base+cubierta-2.4,p(.35),base+cubierta+.6,.12,'#dfe1de')
  if(k.n===2)k.segment(p(.98),base+cubierta,p(0),base+cubierta+.95,.1,'#dfe1de')
  yield
 }
}
function* carpa(k,q){
 const g=max(...q.map(p=>k.altura(...p)))
 for(const p of q)k.segment(p,g-.8,p,g+3.4,.08,'#d9dbd8')
 const c=q.map(p=>k.absolute(p,g+3.4)),m=[mix(q[0],q[1],.5),mix(q[2],q[3],.5)].map(p=>k.absolute(p,g+4.6))
 k.b.face('solid',[c[1],c[2],m[1],m[0]],'#f1f2ef');k.b.face('solid',[c[3],c[0],m[0],m[1]],'#f1f2ef')
 k.b.face('solid',[c[0],c[1],m[0]],'#e4e6e3');k.b.face('solid',[c[2],c[3],m[1]],'#e4e6e3')
 yield
}
function* marquesina(k,q){
 const g=max(...q.map(p=>k.altura(...p))),y=(p,h)=>k.absolute(p,g+h)
 for(const t of k.T.ShapeUtils.triangulateShape(q.map(p=>new k.T.Vector2(...p)),[]))for(const h of [4.7,5.1])k.b.face('solid',t.map(i=>y(q[i],h)),h>5?'#8d8b84':'#c9c7bf')
 for(let i=0;i<q.length;i++){
  const a=q[i],b=q[(i+1)%q.length]
  k.b.face('solid',[y(a,4.7),y(b,4.7),y(b,5.1),y(a,5.1)],'#d6d4cc')
  if(k.n&&len(a,b)>5)k.segment(mix(a,b,.06),g-.4,mix(a,b,.06),g+4.7,.16,'#c2c0b8')
 }
 yield
}
// Glorieta de las banderas.
function* rotonda(k,[x,z,r]){
 const at=(a,s)=>[x+cos(a)*s,z+sin(a)*s],n=24
 for(let i=0;i<n;i++){
  const a=i*PI*2/n,b=(i+1)*PI*2/n
  k.ground([at(a,0),at(a,r),at(b,r)],.36,'#d9a584','pavers',true)
  k.b.face('paving',[k.pos(at(b,r),.05),k.pos(at(a,r),.05),k.pos(at(a,r),.38),k.pos(at(b,r),.38)],cemento)
  if(i%8===7)yield
 }
 if(!k.n)return
 const banderas=[['#e8c33b','#e8c33b','#2f4f8f','#b23a35'],['#3d7a4b','#eef0ec','#3d7a4b'],['#e8c33b','#e8c33b','#b23a35']]
 for(let i=0;i<3;i++){
  const p=[x+(i-1)*2.4,z],g=k.altura(...p),f=banderas[(i+1)%3===0?2:i===1?0:1],alto=i===1?10.5:9.3
  k.segment(p,g,p,g+alto,.06,'#d5d8d6')
  let y=g+alto-.15
  for(const c of f){k.box([p[0]+.95,p[1]],y-1.3/f.length,1.8,1.3/f.length,.03,c);y-=1.3/f.length}
 }
 yield
}

export function* dibujar(b,t,n,_d,altura,T){
 const d=datos[t.id]
 if(!d)return
 const k=tools(b,altura,T,n)
 for(const [m,q] of d.pisos??[]){
  if(m==='road')yield* explanada(k,q,CALZADA-.012,asfalto,'road')
  else if(m==='arcilla')yield* explanada(k,q,CANCHA-.012,'#b5683f','solid')
  else if(m==='tierra')yield* explanada(k,q,BORDE,'#b98f66','solid')
  else yield* explanada(k,q,CALZADA-.02,m==='pavers'?'#dccfb2':cemento,'paving')
 }
 for(const [w,p] of d.alameda??[])yield* cinta(k,p,w,CALZADA-.006,'#dccfb2','paving')
 yield* calles(k,d.vias??[])
 for(const v of d.bahias??[])yield* bahias(k,v)
 for(const v of d.canchas??[])yield* cancha(k,v)
 for(const v of d.pista??[])yield* pista(k,v)
 for(const v of d.anillo??[])yield* anillo(k,v)
 for(const v of d.fronton??[])yield* fronton(k,v)
 for(const v of d.obstaculos??[])yield* obstaculos(k,v)
 for(const v of d.tribuna??[])yield* graderia(k,v,10,.42,1.3,9.2)
 for(const v of d.gradas??[])yield* graderia(k,v,4,.4,.5,0)
 for(const v of d.carpa??[])yield* carpa(k,v)
 for(const v of d.marquesina??[])yield* marquesina(k,v)
 for(const v of d.rotonda??[])yield* rotonda(k,v)
}
