// Avenida La Esperanza, de la Carrera 40 a la Boyacá: separadores, andenes, bahías, postes y malla.
// Las franjas las mide source/esperanza/construir.mjs sobre los bordillos del juego (dist/esperanzaDatos.js).
// Secciones según fotos de calle de mar-2025 (
import {esperanza} from './esperanzaDatos.js'
export const celdasEsperanza=Object.keys(esperanza)
const {hypot,floor,atan2,sin,cos,PI,min,max,ceil}=Math
const losa=0xcadbed,gris=0xb6c1cf,adoquin=0xc8a693,cesped=0x99c67c,mata=0x5f7a45,bordillo=0x979289,murete=0xacaeab
const verdeMalla=0x2c4034,ral7004=0x9b9fa1,guia=0xc6b797
const asfalto=0xb3b1aa
const m=v=>v/100

// Paños [adentro a, adentro b, afuera b, afuera a] de una tira encadenada.
export function* panos([,...q]){
 let o=q.slice(0,4)
 for(let k=4;k<q.length;k+=4){
  const n=o.map((v,j)=>v+q[k+j])
  yield [[m(o[0]),m(o[1])],[m(n[0]),m(n[1])],[m(n[2]),m(n[3])],[m(o[2]),m(o[3])]]
  o=n
 }
}
export const separador=([t,remates,...q])=>({tipo:t%10,paso:t>9,remates,q:[0,2,4,6].map(k=>[m(q[k]),m(q[k+1])])})
// Los separadores angostos se dibujan completos aquí: con la losa del motor a cada lado (2,57 m) invadían la calzada.
const propio=(tipo,x)=>tipo===0||tipo===1&&x>-2440

// ------------------------------------------------------------ consultas por punto
const L=8,franjasPunto=new Map(),dentro=(x,z,p)=>{let c=false;for(let i=0,j=3;i<4;j=i++){const [a,b]=p[i],[d,e]=p[j];if(b>z!==e>z&&x<(d-a)*(z-b)/(e-b)+a)c=!c}return c}
const anotar=(clase,q)=>{
 const xs=q.map(p=>p[0]),zs=q.map(p=>p[1])
 for(let i=floor(min(...xs)/L);i<=floor(max(...xs)/L);i++)for(let j=floor(min(...zs)/L);j<=floor(max(...zs)/L);j++){
  const k=i*65536+j;franjasPunto.has(k)?franjasPunto.get(k).push([clase,q]):franjasPunto.set(k,[[clase,q]])
 }
}
// Con holgura lateral: el bordillo cae justo en la orilla del paño.
const ensanchar=(q,h,f=0)=>{
 const u=q[1][0]-q[0][0],v=q[1][1]-q[0][1],l=hypot(u,v)||1,a=q[3][0]-q[0][0],c=q[3][1]-q[0][1],w=hypot(a,c)||1
 const M=([x,z],s,t)=>[x+s*f*u/l+t*h*a/w,z+s*f*v/l+t*h*c/w]
 return [M(q[0],-1,-1),M(q[1],1,-1),M(q[2],1,1),M(q[3],-1,1)]
}
for(const c of Object.values(esperanza)){
 for(const s of c.m.map(separador)){
  const suyo=propio(s.tipo,s.q[0][0])
  anotar('separador',s.q)
  // En los remates el bordillo redondo se sale hasta 1,6 m del último paño.
  if(suyo)anotar('corte',ensanchar(s.q,.45,s.remates&12?1.7:.05))
  else if(!s.paso&&s.tipo===1)anotar('verde',ensanchar(s.q,.05))
 }
 for(const t of c.l)if(t[0]===1)for(const q of panos(t))anotar('verde',q)
 for(const t of c.l)if(t[0]===3)for(const q of panos(t))anotar('corte',ensanchar(q,.25))
}
const en=(clase,x,z)=>franjasPunto.get(floor(x/L)*65536+floor(z/L))?.some(([k,q])=>k===clase&&dentro(x,z,q))??false
// Losa del andén que va en pasto: jardineras, separadores verdes y tramos con el andén retirado.
export const andenVerde=(x,z)=>en('verde',x,z)
export const enSeparador=(x,z)=>en('separador',x,z)

// ------------------------------------------------------------ datos de la celda
// Quita los bordillos que este módulo dibuja: separadores angostos y bahías. Llegan en decímetros.
export function sinBordillo(lineas){
 const salida=[]
 for(const linea of lineas){
  let tramo=[],cambio=false
  for(let i=1;i<linea.length;i++){
   const a=linea[i-1],b=linea[i],dx=b[0]-a[0],dz=b[1]-a[1],n=max(1,ceil(hypot(dx,dz)/10))
   for(let k=0;k<n;k++){
    const t=(k+.5)/n
    if(en('corte',(a[0]+dx*t)/10,(a[1]+dz*t)/10)){
     cambio=true
     if(tramo.length){if(k)tramo.push([a[0]+dx*k/n,a[1]+dz*k/n]);salida.push(tramo);tramo=[]}
    }else{
     if(!tramo.length)tramo.push(k?[a[0]+dx*k/n,a[1]+dz*k/n]:a)
     if(k===n-1)tramo.push(b)
    }
   }
  }
  if(!cambio)salida.push(linea)
  else if(tramo.length)salida.push(tramo)
 }
 return salida
}
export function arboladoOnce(id,d){
 const c=esperanza[id]
 if(!c)return
 d[4]=sinBordillo(d[4])
 // Ni canecas ni señales en el separador; los postes que sí van ahí los pone este módulo.
 const previo=d[0].sinAnden
 d[0].sinAnden=(x,z)=>previo?.(x,z)||enSeparador(x,z)
 if(c.p.length)d.paseos=(d.paseos??[]).concat(c.p.map(([a,b,e,f])=>[[m(a),m(b)],[m(e),m(f)]]))
}
export function murosInstitucionales(id,rect){
 for(const s of (esperanza[id]?.m??[]).map(separador))if(!s.paso)for(const [a,b] of jardineras(s)){
  const [A,B,C,D]=paño(s.q,a,b)
  rect((A[0]+C[0])/2,(A[1]+C[1])/2,hypot(B[0]-A[0],B[1]-A[1]),hypot(D[0]-A[0],D[1]-A[1]),atan2(B[1]-A[1],B[0]-A[0]))
 }
 for(const [x,z,X,Z] of esperanza[id]?.r??[])rect(m(x+X)/2,m(z+Z)/2,hypot(X-x,Z-z)/100,.12,atan2(Z-z,X-x))
 for(const [x,z] of [...esperanza[id]?.f??[],...esperanza[id]?.b??[]])rect(m(x),m(z),.3,.3,0)
}

// ------------------------------------------------------------ dibujo
// Franja del separador entre `a` y `b` metros, contados desde el bordillo norte; en negativo, desde el del
// sur (BORDE es el propio bordillo). El ancho cambia de una punta a otra: medir todo desde un lado abría las juntas.
const BORDE=-1e-9,desdeNorte=(w,t)=>t<0?w+t:t
function paño(q,a,b){
 const w=hypot(q[3][0]-q[0][0],q[3][1]-q[0][1])||1,W=hypot(q[2][0]-q[1][0],q[2][1]-q[1][1])||1
 const M=(p,r,t)=>[p[0]+(r[0]-p[0])*t,p[1]+(r[1]-p[1])*t]
 return [M(q[0],q[3],desdeNorte(w,a)/w),M(q[1],q[2],desdeNorte(W,a)/W),M(q[1],q[2],desdeNorte(W,b)/W),M(q[0],q[3],desdeNorte(w,b)/w)]
}
const mitad=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2]
const anchoDe=q=>hypot(q[3][0]-q[0][0],q[3][1]-q[0][1])
export const RIBETE=.68
export function jardineras({tipo,q}){
 const w=anchoDe(q)
 if(tipo===2)return w>2.2?[[RIBETE,-RIBETE]]:[]
 // Paseo: jardinera, ciclorruta, andén y jardinera.
 if(tipo===3)return [[RIBETE,2.55],[7.6,-RIBETE]]
 return []
}
export function* dibujar(b,t,n){
 const c=esperanza[t.id]
 if(!c)return
 const cara=(mat,color,p,y,rep)=>{
  const s=(p[1][0]-p[0][0])*(p[2][1]-p[0][1])-(p[1][1]-p[0][1])*(p[2][0]-p[0][0])
  const r=s>0?[...p].reverse():p
  b.face(mat,r.map(([x,z])=>[x,y,z]),color,r.flatMap(([x,z])=>[x/rep,z/rep]))
 }
 // Pared entre dos puntos, vista desde el costado opuesto a `fuera`.
 const pared=(mat,color,A,B,y0,y1,desde)=>{
  const s=(B[0]-A[0])*(desde[1]-A[1])-(B[1]-A[1])*(desde[0]-A[0])
  const [P,Q]=s>0?[B,A]:[A,B],l=hypot(B[0]-A[0],B[1]-A[1])
  b.face(mat,[[P[0],y0,P[1]],[P[0],y1,P[1]],[Q[0],y1,Q[1]],[Q[0],y0,Q[1]]],color,[0,y0/2,0,y1/2,l/2,y1/2,l/2,y0/2])
 }
 const lejos=(A,B)=>[2*A[0]-B[0],2*A[1]-B[1]]
 let trabajo=0
 // Andenes y bahías.
 for(const f of c.l){
  let i=0
  const tipo=f[0]
  for(const p of panos(f)){
   const [a,B,C,D]=p,y=tipo===1?.25:tipo===3?.186:.287
   if(tipo===0)cara('paving',losa,p,y,2.9)
   else if(tipo===1)cara('grass',cesped,p,y,4)
   else if(tipo===3)cara('road',asfalto,p,y,6.3)
   else cara('paving',gris,p,y,2.9)
   if(n&&tipo!==3)pared('solid',tipo===1?0x5d6b4c:0x88837b,D,C,.02,y,lejos(D,a))
   if(tipo===3){
    pared('solid',bordillo,D,C,.17,.305,a)
    // Línea segmentada entre el carril y la bahía.
    if(n===2)cara('paint',0xd6d3c8,paño([a,mitad(a,B),mitad(D,C),D],0,.12),.195,1)
   }
   if(n===2){
    if(tipo===2&&anchoDe(p)>2.4){
     const w=anchoDe(p)/2;cara('paving',guia,paño(p,w-.13,w+.13),y+.006,1.1)
     pared('solid',0x88837b,a,B,.2,y,lejos(a,D))
    }
    // Franjas de tablón rojo a través del concreto, como quedan entre la 40 y la 50.
    if(tipo===0&&i%4===2){
     const l=hypot(B[0]-a[0],B[1]-a[1]),k=min(.5,.62/l),M=(p,q)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k]
     cara('pavers',adoquin,[a,M(a,B),M(D,C),D],y+.005,2.08)
    }
   }
   i++
   if(++trabajo===40){trabajo=0;yield}
  }
 }
 yield
 for(const s of c.m.map(separador)){
  const {tipo,paso,remates,q}=s,w=anchoDe(q),[A,B,C,D]=q
  if(propio(tipo,A[0])){
   // Paso a nivel: el separador se interrumpe a ras de la calzada.
   if(paso)cara('paving',gris,q,.189,2.9)
   else{
    const y=.31,r=tipo===0?(w>1.3?.4:0):.2
    if(r&&w>2*r+.2){
     for(const [u,v] of [[0,r],[-r,BORDE]])cara('paving',losa,paño(q,u,v),y,1.42)
     cara('grass',cesped,paño(q,r,-r),y-.015,4)
    }else cara('paving',losa,q,y,2.9)
    pared('solid',bordillo,A,B,.087,y,lejos(A,D));pared('solid',bordillo,D,C,.087,y,lejos(D,A))
   }
   if(!paso&&remates&1)pared('solid',bordillo,A,D,.087,.31,lejos(A,B))
   if(!paso&&remates&2)pared('solid',bordillo,B,C,.087,.31,lejos(B,A))
  }else if(!paso){
   // Entre las dos losas del motor queda el piso de fondo.
   if(tipo===1){if(w>5)cara('grass',cesped,paño(q,2.5,-2.5),.25,4)}
   else{
    if(tipo===3&&n){
     cara('paving',0xb3aa9c,paño(q,2.5,7.65),.15,2.9)
     cara('paving',gris,paño(q,5.12,7.65),.171,2.9)
     if(n===2)for(const u of [5.2,6.2])cara('paving',0xb3a898,paño(q,u,u+.24),.177,1.1)
    }else if(w<=2.2)cara('paving',losa,q,.289,2.9)
    for(const [a,e] of jardineras(s)){const z=paño(q,a,e);jardinera(z,anchoDe(z),remates)}
    // A media distancia los veinte centímetros del ribete no miden ni un píxel y serían otra malla.
    if(n===2)for(const [u,v] of w>2.2?[[.2,RIBETE],[-RIBETE,-.2]]:[])cara('pavers',adoquin,paño(q,u,v),.293,2.08)
   }
  }
  if(++trabajo>=12){trabajo=0;yield}
 }
 // Murete de concreto de 45 cm con tierra, lirios y agapantos.
 function jardinera(q,w,remates){
  const [A,B,C,D]=q,alto=.74,g=.16
  pared('cement',murete,A,B,.24,alto,lejos(A,D));pared('cement',murete,D,C,.24,alto,lejos(D,A))
  if(remates&1)pared('cement',murete,A,D,.24,alto,lejos(A,B))
  if(remates&2)pared('cement',murete,B,C,.24,alto,lejos(B,A))
  if(n)for(const [u,v] of [[0,g],[-g,BORDE]])cara('cement',0xb9bbb8,paño(q,u,v),alto,2.4)
  cara('grass',mata,paño(q,n?g:0,n?-g:BORDE),n?.68:.98,3)
  if(!n||!b.chunks&&!b.follaje)return
  const l=hypot(B[0]-A[0],B[1]-A[1]),filas=max(1,Math.round(w/(n===2?1.1:1.8))),k=max(1,ceil(l/(n===2?.95:2.3)))
  const u=(B[0]-A[0])/l,v=(B[1]-A[1])/l
  for(let f=0;f<filas;f++)for(let i=0;i<k;i++){
   const e=(i+.5)/k,h=(f+.5)/filas,X=A[0]+(B[0]-A[0])*e+(D[0]-A[0])*h,Z=A[1]+(B[1]-A[1])*e+(D[1]-A[1])*h
   const semilla=(Math.imul(floor(X*10),374761393)^Math.imul(floor(Z*10),668265263))>>>0,z1=(semilla&255)/255,z2=(semilla>>>8&255)/255
   const R=(n===2?.62:1.2)*(.85+.3*z1),H=.34+.34*z2,ang=.5+z1*.9,flor=(semilla>>>16)%7===0
   const tono=flor?0xe6d98f:[0xc5cb8e,0xaabc76,0x8ea77c,0x8eb585][semilla>>>20&3],pie=0x5c6b3e
   for(let c=0;c<(n===2?2:1);c++){
    const a=ang+c*PI/2,x=R*(u*cos(a)-v*sin(a)),y=R*(v*cos(a)+u*sin(a)),lim=min(1,(w/filas/2-.28)/Math.abs(R*sin(a)))
    const dx=x*lim,dz=y*lim
    b.face('follaje',[[X-dx,.66,Z-dz],[X+dx,.66,Z+dz],[X+dx*.95,.68+H,Z+dz*.95],[X-dx*.95,.68+H*.95,Z-dz*.95]],[pie,pie,tono,tono],semilla&1024?[.504,.504,.996,.504,.996,.996,.504,.996]:[.004,.504,.496,.504,.496,.996,.004,.996],[[0,.98,-.18],[0,1,0],[0,1,0],[0,.98,.18]])
   }
  }
 }
 yield
 // Poste metálico de 10,4 m con dos brazos, uno hacia cada calzada: la misma pieza de las avenidas.
 for(const [x0,z0,r] of c.f){
  const x=m(x0),z=m(z0),a=r/1000,nx=-sin(a),nz=cos(a),lados=n===2?6:4
  const P=(y,o)=>[x+o*nx,y,z+o*nz]
  b.rod('solid',ral7004,P(.12,0),P(10.42,0),.105,.064,lados)
  for(const k of [-1,1]){
   b.rod('solid',ral7004,P(10.05,0),P(10.62,.62*k),.046,.04,4)
   b.rod('solid',ral7004,P(10.62,.62*k),P(10.74,1.72*k),.04,.036,4)
   b.box('solid',0x737875,...P(10.75,2.03*k),.31,.085,.66,a)
  }
  if(++trabajo>=12){trabajo=0;yield}
 }
 if(!n)return
 for(const [x0,z0] of c.b){
  const x=m(x0),z=m(z0)
  b.rod('solid',0x8f8c82,[x,.28,z],[x,.95,z],.16,.14,n===2?7:4)
  b.rod('solid',0xa19d92,[x,.95,z],[x,1,z],.14,.07,n===2?7:4)
 }
 for(const [x0,z0,X0,Z0] of c.r){
  const A=[m(x0),m(z0)],B=[m(X0),m(Z0)],l=hypot(B[0]-A[0],B[1]-A[1])
  if(l<.5)continue
  const P=(s,y)=>[A[0]+(B[0]-A[0])*s,y,A[1]+(B[1]-A[1])*s]
  b.box('solid',verdeMalla,A[0],1.05,A[1],.07,1.7,.07,atan2(B[1]-A[1],B[0]-A[0]))
  for(const y of [.38,1.86])b.rod('solid',verdeMalla,P(0,y),P(1,y),.02,.02,3)
  if(n===2)for(let k=0;k<6;k++)for(const s of [0,1])b.rod('solid',0x3b5145,P((k+s)/6,.38),P((k+1-s)/6,1.86),.006,.006,3)
 }
}
