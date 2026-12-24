// Planta El Salitre y patio férreo de la Av. Cra 68 con sus vecinos industriales (Chevron, Holcim),
// por fuera y con lo que se ve en mapas públicos. Las piezas por celda salen de
// source/predios/tecnico.mjs; aquí están las formas y los predios de Catastro que se redibujan:
// los tanques y las naves salían como casas de un piso.
import {datos} from './predioTecnicoDatos.js'
import {dibujarRieles} from './crucesEspeciales.js'

const concreto='#d2cec3',borde='#c9c5ba',oscuro='#23292b',acero='#7d8587',baranda='#5f6a6c'
const azul='#31497c',blanco='#dfe0dc',crema='#cbc3b1'
const cien=2200000000
// Predios que sobran: medios tanques cortados por la costura de Catastro, tanques que ahora se
// dibujan desde OSM (el agua de la celda ya choca), una rampa y dos domos corridos.
const quitados=new Set([2482181,2482182,2482183,2482185,2482189,2482192,2482193,2482194,2482196,2482197,
 2486282,2486283,2486284,2486285,2486286,2486289,2801665,2801666,2801667,2801668,2801669,2801670,2801671,2801672,2801673,2801674,2801675,
 2805761,2805762,2805763,2805764,2805765,2805767,2805768,2805769,2805770,2805771,2482187,2482195,2195457,2195458,3129344,3129346,2199552,2486276].map(v=>v+cien))
// Huella que se conserva para chocar, corregida al círculo dibujado.
const redondos=new Set([2191360,2191362,2191365,2191367,2482186,2482188,2486272,2486273,2486274,2486275,2486277,2486278,2486279,2486280].map(v=>v+cien))
const soloChoque=new Set([3129347,3129348,3133441].map(v=>v+cien))
// Naves: alto del alero, muro, cubierta, pendiente y franja de tejas claras (color, cada cuántos metros).
const naves=new Map([
 [2191361,[5,crema,'#a59d90',.12]],[2191363,[4.5,crema,'#b8a595',.1]],[2191364,[4,crema,'#c1bdb3',.1]],[2191366,[4,'#b9b6ac','#7b93b4',.2]],
 [2191368,[3.4,concreto,'#713c35',0]],[2195456,[5.5,blanco,'#c9c6bf',.12]],[2195459,[10,'#bdb5a4','#b9a68f',.06]],[2195460,[8.5,'#a9a294','#6f5a50',.06]],
 [2195461,[7,blanco,azul,.16]],[2195462,[4,blanco,'#6f87a8',.25]],[2482177,[3.2,concreto,'#6d7466',0]],[2482179,[6,'#c3bba9',azul,.2]],
 [2482180,[5,'#c3bba9','#9aa09f',.15]],[2482184,[5,'#c3bba9','#6b82b0',.15]],[2482190,[2.4,concreto,'#4e504c',0]],[2482191,[2.6,crema,concreto,0]],
 [2486281,[3.6,crema,'#b3a79a',.05]],[2486287,[4.5,blanco,azul,.12]],[2486288,[5.5,blanco,'#6a7f9c',.12]],[2801664,[5,crema,'#c7c3ba',.1]],
 [2805760,[2.6,concreto,'#a68f77',0]],[2805766,[5,'#b8b2a4','#7a7770',.1]],[3129345,[4.5,crema,'#7f95b3',.15]],[3133440,[4,crema,'#ab9d8a',0]],
 // Patio férreo.
 [12734466,[8,'#b5b0a4','#706c68',.13,'#8a8680',9]],[12734473,[9,'#c2c4c0',azul,.1,'#dcdcd6',9.4]],[12734474,[9.5,'#b9bcbb','#3a4686',.16]],
 [12734469,[4.6,blanco,'#2c4180',0]],[12734472,[5,'#b39c84','#67625c',.18]],[12734470,[10,'#a9553f','#8f4636',.2]],[12734471,[3.4,'#a9553f','#77706a',.15]],
 [12734464,[3,crema,'#77736c',.15]],[12734465,[4.5,crema,'#c7c2b6',.14]],[12734467,[4,crema,'#8a8680',.15]],[12734468,[4,crema,'#5a6a60',.15]],
 [12738575,[4,'#b5a18a','#7d7268',.15]],[12738576,[4,'#b5a18a','#8a5a4c',.15]],
 // Holcim y bodegas junto al corredor.
 [13197318,[11,'#c0bcb1','#a7a39b',.1]],[13197320,[8,'#bdbab2','#9ea2a1',.32]],[13197321,[6,'#a8604c','#77716b',.05]],[13197319,[5,'#b26a53','#a5917f',0]],
 [13197322,[4.5,crema,'#8c8a84',.15]],[13197323,[5,'#a9a08f','#7b7671',.18]],[13201411,[5,crema,'#b7b2a7',.1]],
 [13647913,[9,'#c9cac6','#e6e6e2',.08]],[13647877,[7,'#b8b4aa','#77736e',.1,'#a9b0b2',8]],
 // Chevron.
 [14094345,[9,'#c4c6c3','#365a8e',.12,'#8f9ca6',7]],[13647876,[7.5,'#c4c6c3','#4a7094',.1,'#416585',7]],[13643780,[6,'#a79c8d','#5b443c',.12]],
 [13643783,[4.5,blanco,'#2c4180',.12]],[13643784,[5,crema,'#9aa19f',.12]],[13647878,[4,crema,'#a3aaa8',.12]],[14090250,[3.6,crema,'#5a4a44',.12]],[14090251,[3.6,crema,'#767a7a',.12]],
 [14094346,[4.5,blanco,'#8f8c85',.05]],[14094351,[5,blanco,'#c9c9c3',.1]],[13647911,[7,blanco,'#d8d5cf',.08]],[13647892,[3.6,'#a14d42','#c9c6c0',0]]
].map(([k,v])=>[k+cien,v]))
// Tanques verticales de Chevron: [alto, color, tapa]. El radio sale de la huella.
const claros=new Set([13647890,13647891,13647897,13647903,13647905,13647907,13647908,13647909,13647910,14094347,14094350])
const cilindros=new Map()
for(let k=13647879;k<=13647910;k++)if(k!==13647892)cilindros.set(k+cien,claros.has(k)?[k===13647891||k===13647909?10:11.5,'#dcdcd7','#cfcfc9']:[8,'#4d5355','#3f4547'])
for(const k of [14094347,14094350])cilindros.set(k+cien,[12.5,'#dcdcd7','#cfcfc9'])
cilindros.set(13647872+cien,[5.5,'#6fa79b','#30393a']);cilindros.set(12738577+cien,[6.5,blanco,'#cfcfc9'])
cilindros.set(2482176+cien,[3,concreto,'#6f716c']);cilindros.set(2482178+cien,[4.5,blanco,'#d6d2c8'])
export const idsTecnico={quitados,redondos,naves,cilindros}

export function sustituye(id){
 return quitados.has(id)||redondos.has(id)||soloChoque.has(id)||naves.has(id)||cilindros.has(id)
}
const medio=r=>{
 let x0=Infinity,x1=-Infinity,z0=Infinity,z1=-Infinity
 for(const [x,z] of r){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}
 return [(x0+x1)/2,(z0+z1)/2,(x1-x0+z1-z0)/4]
}
const circulo=(x,z,r,n=16)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i*2*Math.PI/n),z+r*Math.sin(i*2*Math.PI/n)])
function contiene(r,x,z){
 let d=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[i],[c,e]=r[j]
  if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d
 }
 return d
}
export function arboladoOnce(id,d){
 const s=datos[id]
 d[1]=d[1].filter(p=>!quitados.has(p[0]))
 for(const p of d[1])if(redondos.has(p[0])){
  const [x,z]=medio(p[3])
  // El tanque puede caer al otro lado de la costura: se busca también en las celdas vecinas.
  let m=8,q
  for(const c of Object.values(datos))for(const [a,b,r] of [...c.digestores??[],...c.tapados??[]]){
   const l=Math.hypot(a/10-x,b/10-z);if(l<m){m=l;q=[a/10,b/10,r/10]}
  }
  if(q)p[3]=circulo(...q)
 }
 const aguas=(s?.suelos??[]).filter(([t])=>t==='agua').map(([,r])=>r)
 if(aguas.length)d[3]=d[3].filter(([x,z])=>!aguas.some(r=>contiene(r,x*10,z*10)))
 if(s?.rieles)d[3]=d[3].filter(([x,z])=>!s.rieles.some(([r])=>{
  for(let i=1;i<r.length;i++){
   const [a,b]=r[i-1],u=r[i][0]-a,v=r[i][1]-b,t=Math.max(0,Math.min(1,((x*10-a)*u+(z*10-b)*v)/(u*u+v*v||1)))
   if((x*10-a-t*u)**2+(z*10-b-t*v)**2<784)return true
  }
 }))
}
export function murosInstitucionales(id,poner){
 const s=datos[id];if(!s)return
 for(const [x,z,r] of [...s.nucleos??[],...s.domos??[]])for(const a of [0,Math.PI/4])poner(x/10,z/10,r*.166,r*.166,a)
 for(const [x,z,r] of s.silos??[])poner(x/10,z/10,r*.17,r*.17,0)
 for(const [x,z] of s.torres??[])poner(x/10,z/10,6,8,0)
 if(s.porteria)for(const [x,z] of s.porteria)poner(x/10,z/10-.5,11,7,0)
 for(const [x,z,r] of s.pila??[])poner(x/10,z/10,r*.14,r*.14,0)
}

// ---------- Formas ----------
const area=r=>{let s=0;for(let i=0;i<r.length;i++){const [a,b]=r[i],[c,d]=r[(i+1)%r.length];s+=a*d-c*b}return s}
const arriba=r=>area(r)>0?r.slice().reverse():r
// Semiplano n·p>=c en coordenadas del juego.
function cortar(r,u,v,c){
 const o=[]
 for(let i=0;i<r.length;i++){
  const a=r[i],b=r[(i+1)%r.length],A=a[0]*u+a[1]*v-c,B=b[0]*u+b[1]*v-c
  if(A>=0)o.push(a)
  if(A>=0!==B>=0){const t=A/(A-B);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}
 }
 return o
}
// Eje mayor del rectángulo de menor área que encierra la huella.
function ejeDe(r){
 let m=Infinity,e
 for(let i=0;i<r.length;i++){
  const a=r[i],b=r[(i+1)%r.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1)continue
  let u=(b[0]-a[0])/l,v=(b[1]-a[1])/l
  const s=r.map(p=>p[0]*u+p[1]*v),t=r.map(p=>p[1]*u-p[0]*v)
  let s0=Math.min(...s),s1=Math.max(...s),t0=Math.min(...t),t1=Math.max(...t)
  if((s1-s0)*(t1-t0)>=m-1e-6)continue
  m=(s1-s0)*(t1-t0)
  if(t1-t0>s1-s0){[u,v]=[-v,u];[s0,s1,t0,t1]=[t0,t1,-s1,-s0]}
  e={u,v,s0,s1,t0,t1}
 }
 return e
}
function formas(b,T,n,altura){
 // Todo lo construido se apoya en un plano a la cota del terreno en su centro.
 // Con contorno se toma su punto más alto, y P.bajo dice hasta dónde hay que bajar el muro.
 const plano=(x,z,contorno)=>{
  let h=altura(x,z),m=h
  for(const [a,c] of contorno??[]){const y=altura(a,c);h=Math.max(h,y);m=Math.min(m,y)}
  const P=(a,y,c)=>[a,y+h-altura(a,c),c]
  P.bajo=m-h-.5
  return P
 }
 const caras=r=>T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(...p)),[]).map(([i,j,k])=>arriba([r[i],r[j],r[k]]))
 const uv=(c,e)=>c.flatMap(([x,z])=>[x/e,z/e])
 function disco(P,x,z,r,y,color,N,mat='solid',r1=r,y1=y){
  for(let i=0;i<N;i++){
   const a=i*2*Math.PI/N,c=(i+1)*2*Math.PI/N
   const A=[x+r*Math.cos(c),z+r*Math.sin(c)],B=[x+r*Math.cos(a),z+r*Math.sin(a)]
   b.face(mat,[P(x,y1,z),P(A[0],y,A[1]),P(B[0],y,B[1])],color,mat==='solid'?[0,0,1,0,1,1]:[x,z,...A,...B])
  }
 }
 // Cilindro o cono truncado; con dentro=true mira hacia el centro.
 function tubo(P,x,z,r,R,y,Y,color,N,dentro=false,mat='solid'){
  for(let i=0;i<N;i++){
   const a=i*2*Math.PI/N,c=(i+1)*2*Math.PI/N,s=dentro?-1:1
   const p=(g,q,h)=>P(x+q*Math.cos(g),h,z+q*Math.sin(g)),m=g=>[s*Math.cos(g),0,s*Math.sin(g)]
   const f=[p(c,r,y),p(a,r,y),p(a,R,Y),p(c,R,Y)],k=[m(c),m(a),m(a),m(c)]
   const L=r*2*Math.PI/N/3,H=(Y-y)/3
   b.face(mat,dentro?f.reverse():f,color,dentro?[L,H,0,H,0,0,L,0]:[L,0,0,0,0,H,L,H],dentro?k.reverse():k)
  }
 }
 function aro(P,x,z,r,R,y,color,N,mat='solid'){
  for(let i=0;i<N;i++){
   const a=i*2*Math.PI/N,c=(i+1)*2*Math.PI/N,p=(g,q)=>P(x+q*Math.cos(g),y,z+q*Math.sin(g))
   b.face(mat,[p(c,r),p(c,R),p(a,R),p(a,r)],color)
  }
 }
 // Caja centrada en (x,z), larga l según el rumbo a, entre las cotas y e Y.
 function caja(P,x,z,l,w,y,Y,a,color,mat='solid'){
  const c=Math.cos(a),s=Math.sin(a),p=(i,h,j)=>P(x+i*l/2*c-j*w/2*s,h,z+i*l/2*s+j*w/2*c)
  const f=(q,L,H)=>b.face(mat,q,color,[0,0,L/3,0,L/3,H/3,0,H/3])
  f([p(-1,y,1),p(1,y,1),p(1,Y,1),p(-1,Y,1)],l,Y-y);f([p(1,y,-1),p(-1,y,-1),p(-1,Y,-1),p(1,Y,-1)],l,Y-y)
  f([p(1,y,1),p(1,y,-1),p(1,Y,-1),p(1,Y,1)],w,Y-y);f([p(-1,y,-1),p(-1,y,1),p(-1,Y,1),p(-1,Y,-1)],w,Y-y)
  f([p(-1,Y,1),p(1,Y,1),p(1,Y,-1),p(-1,Y,-1)],l,w)
  if(y>1.5)f([p(-1,y,-1),p(1,y,-1),p(1,y,1),p(-1,y,1)],l,w)
 }
 // Superficie a ras: sigue el relieve, por eso se parte en triángulos cortos.
 function* suelo(r,mat,color,y,e=5){
  const L=(n===2?9:n?16:32)**2,cola=caras(r);let k=0
  while(cola.length){
   const t=cola.pop();let m=0,l=0
   for(let i=0;i<3;i++){const [a,c]=t[i],[d,f]=t[(i+1)%3],q=(a-d)**2+(c-f)**2;if(q>l){l=q;m=i}}
   if(l>L){
    const a=t[m],c=t[(m+1)%3],d=t[(m+2)%3],p=[(a[0]+c[0])/2,(a[1]+c[1])/2]
    cola.push([a,p,d],[p,c,d]);continue
   }
   b.face(mat,t.map(([x,z])=>[x,y,z]),color,uv(t,e))
   if(++k%160===0)yield
  }
 }
 function* cinta(q,w,mat,color,y){
  // En un quiebre fuerte las dos mitades se montan en vez de doblarse.
  for(let i=1;i<q.length-1;i++){
   const [a,c,d]=[q[i-1],q[i],q[i+1]],u=c[0]-a[0],v=c[1]-a[1],f=d[0]-c[0],g=d[1]-c[1]
   if((u*f+v*g)<.7*Math.hypot(u,v)*Math.hypot(f,g)){yield* cinta(q.slice(0,i+1),w,mat,color,y);yield* cinta(q.slice(i),w,mat,color,y);return}
  }
  const paso=n===2?7:n?12:24,p=[q[0]]
  for(let i=1;i<q.length;i++){
   const [a,c]=q[i-1],[d,f]=q[i],m=Math.ceil(Math.hypot(d-a,f-c)/paso)
   for(let j=1;j<=m;j++)p.push([a+(d-a)*j/m,c+(f-c)*j/m])
  }
  const lados=p.map((c,i)=>{
   const a=p[Math.max(0,i-1)],d=p[Math.min(p.length-1,i+1)],l=Math.hypot(d[0]-a[0],d[1]-a[1])||1
   return [-(d[1]-a[1])/l,(d[0]-a[0])/l]
  })
  let s=0
  const lado=(i,o)=>[p[i][0]+lados[i][0]*o,p[i][1]+lados[i][1]*o]
  for(let i=1;i<p.length;i++){
   const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
   const banda=(m,o,O,h,c)=>{
    const q=[lado(i-1,o),lado(i-1,O),lado(i,O),lado(i,o)]
    // Por dentro de una curva cerrada la banda se dobla sobre sí misma: esa pieza sobra.
    if(area(q.slice(0,3))>0||area([q[0],q[2],q[3]])>0)return
    b.face(m,q.map(([x,z])=>[x,h,z]),c,uv(q,6.3))
   }
   banda(mat,-w/2,w/2,y,color)
   if(n===2)for(const o of [-w/2-.18,w/2])banda('solid',o,o+.18,y+.07,'#b9b5aa')
   s+=l;if(i%40===0)yield
  }
 }
 // Nave sobre una huella cualquiera, con cumbrera en su eje mayor.
 function* nave(r,[h,muro,techo,k=0,franja,cada],puertas=true){
  r=arriba(r.filter((p,i)=>Math.hypot(p[0]-r[(i+1)%r.length][0],p[1]-r[(i+1)%r.length][1])>.05))
  const e=ejeDe(r);if(!e)return
  const {u,v,s0,s1,t0,t1}=e,tc=(t0+t1)/2,W=(t1-t0)/2,H=([x,z])=>h+k*(W-Math.abs(z*u-x*v-tc))
  const P=plano((u*(s0+s1)-v*2*tc)/2,(v*(s0+s1)+u*2*tc)/2,r)
  for(let i=0;i<r.length;i++){
   const a=r[i],c=r[(i+1)%r.length],A=a[1]*u-a[0]*v-tc,C=c[1]*u-c[0]*v-tc
   const l=Math.hypot(c[0]-a[0],c[1]-a[1]),x=(c[0]-a[0])/l,z=(c[1]-a[1])/l
   const tramos=k&&A*C<0?[a,[a[0]+(c[0]-a[0])*A/(A-C),a[1]+(c[1]-a[1])*A/(A-C)],c]:[a,c]
   for(let j=1;j<tramos.length;j++){
    const p=tramos[j-1],q=tramos[j],L=Math.hypot(q[0]-p[0],q[1]-p[1])/3
    b.face('solid',[P(p[0],P.bajo,p[1]),P(q[0],P.bajo,q[1]),P(q[0],H(q),q[1]),P(p[0],H(p),p[1])],muro,[0,0,L,0,L,H(q)/3,0,H(p)/3])
   }
   if(!n)continue
   // Portones en los testeros y ventana corrida arriba en los costados largos.
   const paño=(s,S,y,Y,color,f=.05)=>{
    const p=(t,y)=>P(a[0]+x*t-z*f,y,a[1]+z*t+x*f)
    b.face('solid',[p(s,y),p(S,y),p(S,Y),p(s,Y)],color)
   }
   const testero=Math.abs(x*u+z*v)<.5
   if(puertas&&h>3&&testero&&l>7){
    const m=l>24?3:1,w=Math.min(5,l/m*.5)
    for(let j=0;j<m;j++)paño(l*(j+.5)/m-w/2,l*(j+.5)/m+w/2,.1,Math.min(5,h*.66),'#444c50')
   }else if(!testero&&l>7&&h>3)paño(.8,l-.8,h*.7,h*.7+Math.min(1.1,h*.16),'#4a5860')
   if(n===2&&l>12)for(let j=5;j<l-2;j+=6)caja(P,a[0]+x*j-z*.08,a[1]+z*j+x*.08,.35,.2,0,h*.98,Math.atan2(z,x),'#96938b')
  }
  const cubrir=(q,color,o)=>{if(q.length>2)for(const t of caras(q))b.face('solid',t.map(p=>P(p[0],H(p)+o,p[1])),color)}
  const mitades=k?[cortar(r,-v,u,tc),cortar(r,v,-u,-tc)]:[r]
  for(const m of mitades){
   cubrir(m,techo,.06)
   if(franja&&n)for(let s=s0+cada*.6;s<s1-1;s+=cada)cubrir(cortar(cortar(m,u,v,s),-u,-v,-s-cada*.14),franja,.12)
  }
  yield
 }
 return {plano,disco,tubo,aro,caja,suelo,cinta,nave}
}

const pisos={
 asfalto:['road',0xb9b9b6,.165,6.3],recebo:['road',0xffefd0,.153,7],ocre:['road',0xd9a878,.156,7],balasto:['road',0x7c6a5e,.16,5],losa:['paving',0xd6d6d0,.17,4]
}
export function* dibujar(b,t,n,d,altura,T,mats={}){
 for(const [id,,,r] of d[1])if(naves.has(id)||cilindros.has(id)){yield* predio(b,T,n,altura,id,r);yield}
 const s=datos[t.id];if(!s)return
 const F=formas(b,T,n,altura),{plano,disco,tubo,aro,caja}=F
 const m=r=>r.map(p=>p.map(v=>v/10)),N=n===2?40:n?24:16
 const agua=(P,x,z,r,y,color)=>{
  disco(P,x,z,r,y,color,N)
  if(n&&mats.estanque)disco(P,x,z,r,y+.03,0xffffff,N,'estanque')
 }
 for(const [tipo,r] of s.suelos??[]){
  if(tipo==='cubierta'){yield* F.nave(m(r),[3,concreto,'#b39c84'],false);continue}
  if(tipo==='agua'){
   yield* F.suelo(m(r),'solid','#3a4a3c',.2,1);if(mats.estanque)yield* F.suelo(m(r),'estanque',0xffffff,.23,1)
   continue
  }
  const [mat,color,y,e]=pisos[tipo]
  yield* F.suelo(m(r),mat,color,y,e)
 }
 for(const [w,r] of s.vias??[])yield* F.cinta(m(r),w/5,'road',0xc6c6c3,.186)
 // Espejos de agua con borde de concreto y puente giratorio.
 for(const [X,Z,R,tipo,a,verde] of s.tanques??[]){
  const x=X/10,z=Z/10,r=R/10,g=a/10,P=plano(x,z,circulo(x,z,r,8)),h=1,y=.6
  tubo(P,x,z,r+.55,r+.55,P.bajo,h,concreto,N,false,'cement');aro(P,x,z,r,r+.55,h,borde,N);tubo(P,x,z,r,r,y,h,'#8f8c83',N,true)
  agua(P,x,z,r,y,verde?'#5d7a55':'#20282a')
  tubo(P,x,z,1.7,1.7,y,h+.5,concreto,12);disco(P,x,z,1.7,h+.5,borde,12)
  // Canaleta perimetral.
  if(n)aro(P,x,z,r-1.5,r-1.15,y+.12,'#8c8a82',N)
  const L=tipo===2?2*r+.6:r+.6,D=tipo===2?0:L/2,c=Math.cos(g),v=Math.sin(g)
  caja(P,x+c*D,z+v*D,L,1.3,h+.35,h+.6,g,acero)
  if(n)for(const o of [-.6,.6]){
   const px=x+c*D-v*o,pz=z+v*D+c*o
   caja(P,px,pz,L,.06,h+1.5,h+1.58,g,baranda);caja(P,px,pz,L,.05,h+1.03,h+1.09,g,baranda)
   if(n===2)for(let k=-L/2+.4;k<L/2;k+=3)caja(P,px+c*k,pz+v*k,.07,.07,h+.6,h+1.55,g,baranda)
  }
  yield
 }
 for(const [X,Z,R] of s.nucleos??[]){
  const x=X/10,z=Z/10,r=R/10,P=plano(x,z)
  tubo(P,x,z,r,r,-.6,1.9,concreto,20,false,'cement');aro(P,x,z,r-.5,r,1.9,borde,20)
  disco(P,x,z,r-.5,1.2,'#333a3a',20);tubo(P,x,z,2.6,2.6,1.2,2.3,concreto,12);aro(P,x,z,2.1,2.6,2.3,borde,12);disco(P,x,z,2.1,1.6,'#262c2d',12)
  if(n)aro(P,x,z,r,r+4.5,.2,'#b2aea4',20)
  yield
 }
 for(const [X,Z,R] of s.tapados??[]){
  const x=X/10,z=Z/10,r=R/10,P=plano(x,z,circulo(x,z,r,8))
  tubo(P,x,z,r,r,P.bajo,4.2,concreto,N,false,'cement');disco(P,x,z,r-.3,4.2,'#8e979d',N,'solid',r-.3,5);aro(P,x,z,r-.3,r,4.2,borde,N)
  if(n){for(let k=0;k<8;k++){const a=k*Math.PI/4;caja(P,x+Math.cos(a)*r*.5,z+Math.sin(a)*r*.5,r*.9,.2,4.5,4.95,a,'#6f787e')}caja(P,x,z,2*r,1.7,5,5.25,.45,'#c9b7a6')}
  yield
 }
 for(const [X,Z,R] of s.digestores??[]){
  const x=X/10,z=Z/10,r=R/10,P=plano(x,z,circulo(x,z,r,8)),h=13
  tubo(P,x,z,r,r,P.bajo,h,'#c8b99d',N);tubo(P,x,z,r+.35,r+.35,h-.5,h+.1,'#bfb6a4',N)
  aro(P,x,z,r-.4,r+.35,h+.1,borde,N)
  tubo(P,x,z,r-.4,3.2,h+.1,h+3.4,'#cdb9a2',N);tubo(P,x,z,3.2,3.2,h+3.4,h+4.6,'#b4a793',12);disco(P,x,z,3.2,h+4.6,'#c9beab',12)
  if(n)for(let k=0;k<4;k++)tubo(P,x,z,r+.04,r+.04,2.6+k*2.8,2.72+k*2.8,'#b7ad9a',N)
  if(n){tubo(P,x,z,r+.3,r+.3,h+1.1,h+1.16,baranda,N);tubo(P,x,z,r+.3,r+.3,h+1.1,h+1.16,baranda,N,true)}
  yield
 }
 for(const [X,Z,c] of s.torres??[]){
  const x=X/10,z=Z/10,P=plano(x,z)
  caja(P,x,z,6,8,-.6,16,0,'#a7a8a4','cement')
  if(n)for(let y=2.4;y<15;y+=3)for(const o of [-1,1])caja(P,x,z+o*4.02,4.4,.06,y,y+1.3,0,'#59666b')
  for(const [a,e] of m(c)){
   const l=Math.hypot(a-x,e-z)-3,g=Math.atan2(e-z,a-x)
   caja(P,x+Math.cos(g)*l/2,z+Math.sin(g)*l/2,l,1.5,13.2,13.45,g,acero)
   if(n)for(const o of [-.7,.7])caja(P,x+Math.cos(g)*l/2-Math.sin(g)*o,z+Math.sin(g)*l/2+Math.cos(g)*o,l,.06,14.4,14.5,g,baranda)
  }
  yield
 }
 for(const [X,Z,R] of s.domos??[]){
  const x=X/10,z=Z/10,r=R/10,P=plano(x,z),F=n===2?6:4
  tubo(P,x,z,r+.4,r+.4,-.6,.6,concreto,N,false,'cement');aro(P,x,z,r-.6,r+.4,.6,borde,N)
  for(let k=0;k<F;k++){
   const a=-.25+(Math.PI/2+.25)*k/F,c=-.25+(Math.PI/2+.25)*(k+1)/F
   tubo(P,x,z,r*Math.cos(a),r*Math.cos(c)+.01,r*.25+r*Math.sin(a),r*.25+r*Math.sin(c),k%2?'#a5abac':'#9ba2a4',N)
  }
  yield
 }
 for(const [X,Z,R,H,tolva] of s.silos??[]){
  const x=X/10,z=Z/10,r=R/10,h=H/10,P=plano(x,z),y=tolva?4.5:-.3,k=n===2?16:10,c=tolva?'#cfcabc':'#e2e3df'
  tubo(P,x,z,r,r,y,h,c,k);disco(P,x,z,r,h,c,k,'solid',r,h+r*.45)
  if(tolva){tubo(P,x,z,.5,r,1.8,y,'#a9a598',k);for(const g of [.8,2.36,3.93,5.5])caja(P,x+Math.cos(g)*r*.85,z+Math.sin(g)*r*.85,.3,.3,-.3,y+.4,0,acero)}
 }
 for(const [X,Z,R,H,I] of s.anillos??[]){
  const x=X/10,z=Z/10,r=R/10,h=H/10,q=I/10,P=plano(x,z)
  tubo(P,x,z,r,r,-.6,h,'#c2b7a4',N,false,'cement');aro(P,x,z,q,r,h,'#b8a38c',N);tubo(P,x,z,q,q,1,h,'#8d8272',N,true);disco(P,x,z,q,1,'#2b302f',N)
  if(n)tubo(P,x,z,r+.03,r+.03,h*.55,h*.55+1,'#515c60',N)
  yield
 }
 for(const [tipo,r,todo] of s.lechos??[]){
  // El recorte por celda deja lados sobre la costura: ahí no va muro.
  const q=m(r),e=q.length>2&&q,[x0,z0]=[t.i*256-128,t.j*256-243],x=medio(m(todo))
  const P=plano(x[0],x[1],m(todo)),R=arriba(e),h=1,y=tipo===2?.3:.6
  const color=['#6d6358','#33403f','#262f33'][tipo]
  const tri=T.ShapeUtils.triangulateShape(R.map(p=>new T.Vector2(...p)),[]).map(c=>arriba(c.map(i=>R[i])))
  for(const c of tri){
   b.face('solid',c.map(p=>P(p[0],y,p[1])),color)
   if(n&&mats.estanque&&tipo)b.face('estanque',c.map(p=>P(p[0],y+.03,p[1])),0xffffff,c.flat())
  }
  const costura=(a,c)=>[[0,x0],[0,x0+256],[1,z0],[1,z0+256]].some(([k,v])=>Math.abs(a[k]-v)<.11&&Math.abs(c[k]-v)<.11)
  for(let i=0;i<R.length;i++){
   const a=R[i],c=R[(i+1)%R.length],l=Math.hypot(c[0]-a[0],c[1]-a[1])
   if(l<.3||costura(a,c))continue
   caja(P,(a[0]+c[0])/2,(a[1]+c[1])/2,l+.5,.5,P.bajo,h,Math.atan2(c[1]-a[1],c[0]-a[0]),concreto,'cement')
  }
  // Muros intermedios que parten el lecho a lo largo.
  if(n){
   const g=ejeDe(R),k=tipo===2?4:2
   for(let i=1;i<k;i++){
    const w=g.t0+(g.t1-g.t0)*i/k,v=(g.s0+g.s1)/2
    caja(P,g.u*v-g.v*w,g.v*v+g.u*w,g.s1-g.s0,tipo===2?1.2:.35,-.2,h-.1,Math.atan2(g.v,g.u),borde)
   }
  }
  yield
 }
 const obras={llegada:[11,'#bcb7ab','#2e4474',.06],oscura:[7.5,concreto,'#4c5560',0],rejillas:[4.5,concreto,'#a99684',0,'#5f686c',5]}
 for(const [e,r] of s.obras??[])yield* F.nave(m(r),obras[e],e==='llegada')
 for(const p of s.porteria??[])porteria(F,b,n,p[0]/10,p[1]/10)
 for(const [a,c] of (s.banda??[]).map(m)){
  const P=plano(...a),K=8,g=Math.atan2(c[1]-a[1],c[0]-a[0]),l=Math.hypot(c[0]-a[0],c[1]-a[1])
  for(let k=0;k<K;k++){const f=(k+.5)/K;caja(P,a[0]+(c[0]-a[0])*f,a[1]+(c[1]-a[1])*f,l/K+.1,1.5,15.4-f*13,17-f*13,g,'#8d9294')
   if(k%3===1)caja(P,a[0]+(c[0]-a[0])*f,a[1]+(c[1]-a[1])*f,.4,.4,-.3,15.4-f*13,g,acero)}
 }
 for(const [X,Z,R,H] of s.pila??[])disco(plano(X/10,Z/10),X/10,Z/10,R/10,.1,'#dccfae',18,'solid',R/10,H/10)
 for(const [r] of s.rieles??[]){
  // Tramos cortos para seguir el relieve.
  const q=m(r),e=[q[0]],paso=n===2?6:14
  for(let i=1;i<q.length;i++){
   const [a,c]=q[i-1],[u,v]=q[i],k=Math.ceil(Math.hypot(u-a,v-c)/paso)
   for(let j=1;j<=k;j++)e.push([a+(u-a)*j/k,c+(v-c)*j/k])
  }
  yield* dibujarRieles(b,e,n===2?1:0)
  yield
 }
}
function* predio(b,T,n,altura,id,r){
 const F=formas(b,T,n,altura)
 if(naves.has(id)){yield* F.nave(r,naves.get(id));return}
 const [h,color,tapa]=cilindros.get(id),[x,z,R]=medio(r),P=F.plano(x,z),N=n===2?28:n?20:12
 F.tubo(P,x,z,R,R,-.6,h,color,N);F.disco(P,x,z,R,h,tapa,N,'solid',R,h+(R<9?R*.18:.5))
 if(n){F.tubo(P,x,z,R+.06,R+.06,h-.22,h+.04,'#a8aba9',N);F.tubo(P,x,z,R+.04,R+.04,h*.5,h*.5+.1,'#a8aba9',N)}
 // Escalera en espiral.
 if(n===2&&R>4)for(let k=0;k<18;k++){const a=1.2+k*.11;F.caja(P,x+Math.cos(a)*(R+.45),z+Math.sin(a)*(R+.45),R*.13,.8,h*k/18,h*k/18+.12,a+Math.PI/2,acero)}
}
// Portería: dos pisos grises, ventanas corridas y cubierta curva azul que vuela sobre los carriles.
function porteria(F,b,n,x,z){
 const {plano,caja}=F,P=plano(x,z)
 caja(P,x,z,11,7,-.4,3.1,0,'#8d8f8d','cement');caja(P,x,z,11.8,7.8,3.1,3.6,0,'#a9aaa6','cement')
 caja(P,x+.8,z,8.6,6,3.6,6.2,0,'#83878a','cement')
 if(n)for(const o of [-1,1]){
  caja(P,x,z+o*3.52,8.4,.06,1.2,2.3,0,'#4b6470');caja(P,x+.8,z+o*3.02,6.4,.06,4.3,5.4,0,'#4b6470')
  caja(P,x,z+o*3.88,11.8,.06,4.35,4.45,0,baranda)
 }
 const K=n===2?14:7,y=u=>7.7-((u+3.2)/11.4)**2*2.7,W=5.4
 for(let k=0;k<K;k++){
  const a=-8+16.5*k/K,c=-8+16.5*(k+1)/K,A=y(a),C=y(c)
  const q=(u,h,w)=>P(x+u,h,z+w)
  b.face('solid',[q(a,A,W),q(c,C,W),q(c,C,-W),q(a,A,-W)],'#3a5f9e')
  b.face('solid',[q(a,A-.22,-W),q(c,C-.22,-W),q(c,C-.22,W),q(a,A-.22,W)],'#24406f')
  for(const o of [-1,1]){const f=[q(a,A-.22,o*W),q(c,C-.22,o*W),q(c,C,o*W),q(a,A,o*W)];b.face('solid',o>0?f:f.reverse(),'#2a4a80')}
 }
 for(const [u,w] of [[-7,-4],[-7,4],[7.4,-4],[7.4,4]])caja(P,x+u,z+w,.22,.22,-.4,y(u)-.2,0,'#2a4a80')
}
