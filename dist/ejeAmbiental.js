import {albercas,pozos,carrilEje,arbolesEje,sobreAdoquin} from './avenidaJimenezDatos.js'
import {invasionTM} from './carrilTM.js'
// Eje Ambiental de Rogelio Salmona y Louis Kopec (2000). Las albercas van donde las trae OpenStreetMap, y entre la Sexta y la
// Quinta donde se ven en las fotos de 2025 (source/jimenez/construir.mjs). Son vasos de piedra clara que bajan por
// escalones: en cada vaso el agua queda a nivel y rebosa al siguiente por un vertedero curvo.
export const celdasEjeAmbiental=['5_34','6_34','7_34','8_34','8_33','9_33','9_32','10_31','11_31']

const arcilla='#ae8068',piedra='#aaa294',junta='#74594b'
const metal='#414745',tierra='#676348',asiento='#7b553b'

// La salida hacia la Quinta continúa con andenes entre las dos calzadas de
// Calle 22. El canal ornamental concluye junto al parque y el campus.
const enlaces=[
 ['5_34',5,[[1201,8620],[1223,8624],[1248,8628]]],
 ['6_34',4,[[1336,8654],[1356,8648],[1374,8641],[1399,8630],[1412,8619]]],
 ['9_33',4.8,[[2163,8354],[2177,8347],[2192,8331]]],
 ['9_32',4.2,[[2331,8062],[2335,8047],[2343,8025],[2353,8009]]],
 ['10_31',2.9,[[2526,7858],[2538,7854]]],
 ['10_31',3.4,[[2552,7862],[2579,7867],[2607,7869],[2624,7866],[2641,7856],[2665,7833],[2687,7817]]],
 ['11_31',3,[[2687,7817],[2727,7796],[2766,7776],[2785,7768]]],
]

// Bancas, faroles y árboles dentro de ensanches; sus huellas se registran
// juntas para mantener el mismo paso en las tres mallas.
const mobiliario={
 '5_34':[[1269,8663,.16,'banca'],[1308,8670,.16,'banca'],[1285,8688,.13,'luz'],[1314,8663,.1,'luz']],
 '10_31':[[2596,7868,.1,'luz'],[2661,7839,-.8,'banca']],
 '11_31':[[2730,7796,-.47,'luz'],[2771,7774,-.47,'banca']]
}
const arboles={
 '5_34':[[1269,8664,5.6,2],[1307,8662,6.1,2],[1316,8681,5.4,2]],
}
const alas=[
 [[-5.7,.36,-4.2],[-4,3.1,-4.8],[-.6,5.25,-2.7],[.55,3.06,.42],[-2.1,1.1,.75]],
 [[-.55,5.05,-2.54],[.88,6.68,-2.83],[3.34,6.91,-.78],[2.8,4.27,1.85],[.8,2.88,.82]],
 [[.56,2.89,.48],[3.15,4.55,1.66],[5.5,3.18,3.73],[5.73,.51,4.26],[2.78,1.08,3.86]],
 [[-.65,2.95,.18],[.96,3.38,1.18],[2.41,1.76,3.3],[1.42,.35,4.87],[-2.44,.32,4.15]]
]
const mariposa=[1284.41,8679.21,11.85,11.1,.18]

function segmentos(cadena){
 return cadena.slice(1).map(([x,z],i)=>{
  const [a,b]=cadena[i],dx=x-a,dz=z-b,l=Math.hypot(dx,dz)
  return {l,angulo:Math.atan2(dz,dx),p:(u,v=0)=>[a+(u*dx+v*dz)/l,b+(u*dz-v*dx)/l]}
 })
}
const {hypot,atan2,cos,sin,PI,max,min,round,ceil,abs}=Math
const celdaDe=(x,z)=>Math.floor((x+128)/256)+'_'+Math.floor((z+243)/256)
const porCelda=(lista,punto)=>{
 const m=new Map(celdasEjeAmbiental.map(id=>[id,[]]))
 for(const a of lista)m.get(celdaDe(...punto(a)))?.push(a)
 return m
}
const vasosDe=porCelda(albercas,a=>[(a[0]+a[2])/2,(a[1]+a[3])/2]),pozosDe=porCelda(pozos,a=>a)
// Marco local: s a lo largo y o a la derecha.
const marco=([x,z,X,Z])=>{
 const l=hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l
 return {l,angulo:atan2(v,u),p:(s,o=0)=>[x+s*u-o*v,z+s*v+o*u],local:(a,b)=>[(a-x)*u+(b-z)*v,(b-z)*u-(a-x)*v]}
}
const marcos=albercas.map(marco)
const cercaDelAgua=(x,z,r)=>marcos.some(m=>{const [s,o]=m.local(x,z);return hypot(s-max(0,min(m.l,s)),o)<r})||pozos.some(p=>hypot(x-p[0],z-p[1])<r)
// Junto al agua: faroles y bancas entre las palmas, sin pisar carril, agua ni árboles.
for(const [i,e] of marcos.entries()){
 if(albercas[i][0]<2140)continue
 const id=celdaDe(...e.p(e.l/2))
 for(const [s,o,tipo] of [[e.l*.5,-7.3,'luz'],[e.l*.27,6.7,'banca'],[e.l*.73,6.7,'banca']]){
  if(tipo==='banca'&&i%2)continue
  const [x,z]=e.p(s,o)
  if(!invasionTM(x,z,1.4)&&!Object.values(arbolesEje).flat().some(q=>hypot(q[0]-x,q[1]-z)<1.3))(mobiliario[id]??=[]).push([x,z,e.angulo+(o>0?PI:0),tipo])
 }
}
// Bolardos a lado y lado de la calzada de adoquín. Se abren en las bocacalles.
const bocas=[[1540,1562],[1880,1916],[1955,1980],[2132,2152]],bolardos=[],tramosCarril=carrilEje.slice(1).map((q,i)=>marco([...carrilEje[i],...q]))
{
 let resto=0
 for(const e of tramosCarril){
  let s=resto
  for(;s<e.l;s+=4.6)for(const o of [-6.6,4]){
   const q=e.p(s,o)
   if(q[0]>1660&&q[0]<1905||q[0]<1462||q[1]<8110||bocas.some(([a,b])=>q[0]>a&&q[0]<b)||invasionTM(...q,.4)||cercaDelAgua(...q,2))continue
   bolardos.push(q)
  }
  resto=s-e.l
 }
}
const bolardosDe=porCelda(bolardos,q=>q)
export const muebles61={mobiliario,bolardos}

const sobreCalzada=(x,z)=>tramosCarril.some(e=>{const [s,o]=e.local(x,z);return s>=0&&s<=e.l&&o>-6.4&&o<4.2})
export function arboladoOnce(id,d){
 if(!vasosDe.has(id))return
 // Las láminas de agua de la celda seguían la pendiente; las reemplazan los vasos.
 d[2]=d[2].filter(([t,r])=>{
  if(t!==3)return true
  const c=r.reduce(([x,z],p)=>[x+p[0]/r.length,z+p[1]/r.length],[0,0]);return !cercaDelAgua(...c,3)
 })
 // El prado de Las Aguas llegaba hasta el agua. Entre los dos hay ocho metros de adoquín.
 for(const zona of d[2])if(zona[0]===1)zona[1]=zona[1].map(p=>{
  let q=p
  for(const m of marcos){const [s,o]=m.local(...q);if(s>-4&&s<m.l+4&&abs(o)<8)q=m.p(s,o>1.7?8:-8)}
  return q
 })
 const nuevos=[...arboles[id]??[],...arbolesEje[id]??[]]
 d[3]=d[3].filter(([x,z])=>!cercaDelAgua(x,z,8.5)&&!nuevos.some(q=>hypot(q[0]-x,q[1]-z)<2.8)&&!(sobreAdoquin(x,z)&&sobreCalzada(x,z)))
 for(const a of nuevos)if(!d[3].some(([u,v])=>hypot(a[0]-u,a[1]-v)<2.8))d[3].push([...a])
}

export function murosInstitucionales(id,rect){
 for(const a of vasosDe.get(id)??[]){const m=marco(a);rect(...m.p(m.l/2),m.l+.1,a[4]+.1,m.angulo)}
 for(const [x,z,r] of pozosDe.get(id)??[]){rect(x,z,2*r,r*1.1,0);rect(x,z,r*1.1,2*r,0)}
 for(const [x,z] of bolardosDe.get(id)??[])rect(x,z,.18,.18,0)
 for(const [x,z,a,tipo] of mobiliario[id]??[]){
  if(tipo==='banca')rect(x,z,1.88,.57,a)
  else rect(x,z,.24,.24,a)
 }
 if(id==='5_34')rect(...mariposa)
}

function taller(b,altura){
 const suelo=([x,z],h=0)=>[x,h,z]
 const cota=([x,z],h)=>[x,h-altura(x,z),z]
 const UV=(pts,rep)=>pts.flatMap(([x,y,z])=>[x/rep,z/rep])
 function banda(e,A,B,L,R,cotaRel,mat,color,rep=1.9){
  const puntos=[e.p(A,L),e.p(B,L),e.p(B,R),e.p(A,R)]
  const vertices=puntos.map(p=>suelo(p,cotaRel))
  b.face(mat,vertices,color,UV(vertices,rep))
 }
 function murete(A,B,y0,y1,mat,color){
  const largo=Math.hypot(A[0]-B[0],A[1]-B[1])
  b.face(mat,[suelo(A,y0),suelo(B,y0),suelo(B,y1),suelo(A,y1)],color,
   [0,0,largo*.5,0,largo*.5,y1-y0,0,y1-y0])
 }
 function caja(q,h,w,alto,d,mat,color,giro=0){
  b.box(mat,color,q[0],h+alto/2,q[1],w,alto,d,giro)
 }
 function barra(p,q,a,c,r,color,N=6){
  b.rod('solid',color,suelo(p,a),suelo(q,c),r,r,N)
 }
 return {b,altura,suelo,cota,banda,murete,caja,barra}
}

function* pavimentar(k,n,cadena,w){
 for(const e of segmentos(cadena)){
  const N=Math.ceil(e.l/(n===2?3.6:n?6:9))
  for(let i=0;i<N;i++){
   const A=e.l*i/N,B=e.l*(i+1)/N
   const c=['#bd7856','#b8714f','#c27f5c','#b36d4c'][i%4],f=w-.24
   k.banda(e,A,B,-w,w,.198,'piedraCentro',c)
   k.banda(e,A,B,-w+.03,-f,.204,'pavers','#bea893',.94)
   k.banda(e,A,B,f,w-.03,.204,'pavers','#bea893',.94)
   if(n>0){
    k.banda(e,A,B,-w-.11,-w+.015,.212,'paving',piedra,1.1)
    k.banda(e,A,B,w-.015,w+.11,.212,'paving',piedra,1.1)
   }
   if(n===2&&i%3===1)for(const s of [-1,1]){
    k.banda(e,A,A+.14,s*w-.14,s*w+.14,.209,'paving',piedra,.94)
   }
  }
  yield
 }
}
// Un vaso de la alberca: brocal de piedra a una sola cota, agua a nivel y vertedero curvo hacia el de abajo.
const brocal='#cdc2aa',brocalSombra='#b3a88f',fondoAgua='#5b5836'
export function vasos(a,altura,n=2){
 const w=a[4]/2;let m=marco(a)
 if(altura(a[0],a[1])>altura(a[2],a[3]))m=marco([a[2],a[3],a[0],a[1]])
 const N=n?max(1,round(m.l/(n===1?10.6:5.3))):1,lista=[]
 let previo=-1e9
 for(let i=0;i<N;i++){
  const s=i*m.l/N,S=(i+1)*m.l/N;let suelo=-1e9
  for(const t of [s,(s+S)/2,S])for(const o of [-w,w])suelo=max(suelo,altura(...m.p(t,o)))
  // Nunca más bajo que el vaso anterior: el agua siempre cae hacia abajo.
  const tope=previo=max(previo+.06,suelo+.4)
  lista.push({s,S,w0:w,w1:N>1?w*.84:w,tope,agua:tope-.17})
 }
 return {m,lista}
}
function* alberca(k,a,n,agua){
 const {m,lista}=vasos(a,k.altura,n),g=.27,P=(s,o,y)=>k.cota(m.p(s,o),y),b=k.b
 const cara=(c,...p)=>b.face('concretoFoto',p,c,[0,0,1.6,0,1.6,.4,0,.4])
 const pie=(t,o)=>k.altura(...m.p(t,o))-.12
 for(const [i,v] of lista.entries()){
  const {s,S,w0,w1,tope,agua:h}=v
  // o crece hacia la derecha de quien sube: este orden deja la cara hacia arriba.
  b.face('solid',[P(s,w0-g,h-.05),P(S,w1-g,h-.05),P(S,g-w1,h-.05),P(s,g-w0,h-.05)],fondoAgua)
  if(agua&&n)b.face(agua,[P(s,w0-g,h),P(S,w1-g,h),P(S,g-w1,h),P(s,g-w0,h)],'#ffffff',[s,1,S,1,S,-1,s,-1])
  for(const q of [-1,1]){
   const A=q*w0,B=q*w1,a0=q*(w0-g),b0=q*(w1-g),f=(...p)=>q>0?p:[p[1],p[0],p[3],p[2]]
   cara(brocal,...f(P(s,A,tope),P(S,B,tope),P(S,b0,tope),P(s,a0,tope)))
   cara(brocal,...f(P(s,A,pie(s,A)),P(S,B,pie(S,B)),P(S,B,tope),P(s,A,tope)))
   if(n===2)cara(brocalSombra,...f(P(S,b0,h-.05),P(s,a0,h-.05),P(s,a0,tope),P(S,b0,tope)))
   // Testero de cada escalón, mirando aguas abajo.
   if(n===2&&i)cara(brocal,...f(P(s,a0,pie(s,a0)),P(s,A,pie(s,A)),P(s,A,tope),P(s,a0,tope)))
  }
  if(!i||n<1)continue
  // Vertedero: labio curvo que se adelanta sobre el vaso de abajo.
  const abajo=lista[i-1].agua-.05,R=n===2?6:1,ancho=w0-g,curva=t=>s-(n===2?.42*(1-t*t):0)-.02
  for(let j=0;j<R;j++){
   const t=-1+2*j/R,T=-1+2*(j+1)/R,o=t*ancho,O=T*ancho,x=curva(t),X=curva(T),y=h+.025
   cara(brocalSombra,P(x,o,abajo),P(X,O,abajo),P(X,O,y),P(x,o,y))
   cara('#8d8463',P(x,o,y),P(X,O,y),P(X+.2,O,y),P(x+.2,o,y))
  }
 }
 // Cabeceras: la de abajo sale en curva, la de arriba es recta.
 const p=lista[0],u=lista.at(-1),R=n===2?6:1,q=1-g/p.w0
 for(let j=0;j<R;j++){
  const t=-1+2*j/R,T=-1+2*(j+1)/R,x=p.s-(n===2?.5*(1-t*t):0),X=p.s-(n===2?.5*(1-T*T):0),o=t*p.w0,O=T*p.w0,I=p.s+g*.6
  cara(brocal,P(x,o,pie(x,o)),P(X,O,pie(X,O)),P(X,O,p.tope),P(x,o,p.tope))
  cara(brocal,P(x,o,p.tope),P(X,O,p.tope),P(I,O*q,p.tope),P(I,o*q,p.tope))
  if(n===2)cara(brocalSombra,P(I,O*q,p.agua-.05),P(I,o*q,p.agua-.05),P(I,o*q,p.tope),P(I,O*q,p.tope))
 }
 const o=u.w1
 cara(brocal,P(u.S,o,pie(u.S,o)),P(u.S,-o,pie(u.S,-o)),P(u.S,-o,u.tope),P(u.S,o,u.tope))
 cara(brocal,P(u.S-g,-o,u.tope),P(u.S-g,o,u.tope),P(u.S,o,u.tope),P(u.S,-o,u.tope))
 if(n===2)cara(brocalSombra,P(u.S-g,-o,u.agua-.05),P(u.S-g,o,u.agua-.05),P(u.S-g,o,u.tope),P(u.S-g,-o,u.tope))
 yield
}
function pozo(k,[x,z,r],n,agua){
 const N=n===2?16:n?8:5,c=j=>[cos(j*2*PI/N),sin(j*2*PI/N)]
 let suelo=-1e9;for(let j=0;j<N;j++)suelo=max(suelo,k.altura(x+c(j)[0]*r,z+c(j)[1]*r))
 const tope=suelo+.36,h=tope-.15,g=r-.32,P=([u,v],R,y)=>k.cota([x+u*R,z+v*R],y),m='concretoFoto'
 for(let j=0;j<N;j++){
  const A=c(j),B=c(j+1),a=[x+A[0]*r,z+A[1]*r],b=[x+B[0]*r,z+B[1]*r]
  k.b.face(m,[k.cota(b,k.altura(...b)-.1),k.cota(a,k.altura(...a)-.1),P(A,r,tope),P(B,r,tope)],brocal)
  k.b.face(m,[P(B,r,tope),P(A,r,tope),P(A,g,tope),P(B,g,tope)],brocal)
  if(n===2)k.b.face(m,[P(A,g,h-.05),P(B,g,h-.05),P(B,g,tope),P(A,g,tope)],brocalSombra)
  k.b.face('solid',[P(B,g,h-.05),P(A,g,h-.05),k.cota([x,z],h-.05)],fondoAgua,[0,0,1,0,.5,1])
  if(agua&&n)k.b.face(agua,[P(B,g,h),P(A,g,h),k.cota([x,z],h)],'#ffffff',[B[0],B[1],A[0],A[1],0,0])
  // Aros de adoquín oscuro alrededor del pozo.
  if(n===2)for(const [R,Q] of [[r+1.1,r+1.42],[r+2.5,r+2.72]]){
   const q=(e,t)=>[x+e[0]*t,.2,z+e[1]*t]
   k.b.face('piedraCentro',[q(B,Q),q(A,Q),q(A,R),q(B,R)],'#8f8781',[j*.4,20480.2,(j+1)*.4,20480.2,(j+1)*.4,20480.05,j*.4,20480.05])
  }
 }
}
// Calzada de adoquín rojo a los dos lados del carril, con cinta de piedra en el borde.
const orilla='#b9b1a3'
function* calzada(k,id,n){
 for(const [i,e] of tramosCarril.entries()){
  if(carrilEje[i][0]<1904&&carrilEje[i][0]>1656||celdaDe(...e.p(e.l/2))!==id)continue
  const giro=j=>{
   const a=tramosCarril[j-1],b=tramosCarril[j];if(!a||!b)return 0
   let g=b.angulo-a.angulo;if(g>PI)g-=2*PI;if(g<-PI)g+=2*PI;return Math.tan(g/2)
  }
  const g0=giro(i),g1=giro(i+1),N=ceil(e.l/(n===2?4:n?11:22)),S=(s,o)=>{const A=o*g0,B=e.l-o*g1;return A+(B-A)*s/e.l}
  for(let j=0;j<N;j++){
   const s=e.l*j/N,t=e.l*(j+1)/N
   for(const [o,O,c,y] of [[-5.9,-1.4,'#8f4a38',.18],[1.4,3.3,'#8f4a38',.18],...n===2?[[-6.15,-5.9,orilla,.19],[3.3,3.55,orilla,.19]]:[]]){
    const p=[[s,O],[t,O],[t,o],[s,o]].map(([u,v])=>{const q=e.p(S(u,v),v);return [q[0],y,q[1]]})
    k.b.face('piedraCentro',p,c,c===orilla?[s/2,20480.1,t/2,20480.1,t/2,20480,s/2,20480]:[O/2,s/2,O/2,t/2,o/2,t/2,o/2,s/2])
   }
  }
  yield
 }
}

function representarMariposa(k,n){
 const [x,z,,,g]=mariposa,c=Math.cos(g),s=Math.sin(g),y=k.altura(x,z)
 const poner=([u,v,w],f=0)=>k.cota([x+u*c-(w+f)*s,z+u*s+(w+f)*c],y+v)
 const paleta=['#355175','#384664','#496c93','#343c54']
 k.caja([x,z],.04,13.2,.42,12.3,'cement','#8b887e',g);k.caja([x,z],.3,12.6,.4,11.7,'solid','#4f6438',g)
 for(const [i,ala] of alas.entries()){
  const m=paleta[i]
  for(let j=2;j<ala.length;j++){
   const puntos=[ala[0],ala[j-1],ala[j]]
   k.b.face('solid',puntos.map(p=>poner(p,.05)),m)
   k.b.face('solid',puntos.reverse().map(p=>poner(p,-.05)),'#303d55')
  }
  if(n===2)for(let j=0;j<ala.length;j++){
   const a=ala[j],b=ala[(j+1)%ala.length]
   k.b.face('solid',[poner(a,-.05),poner(b,-.05),poner(b,.05),poner(a,.05)],'#59697d')
  }
  if(n<2)continue
  const tomar=(a,b,t)=>a.map((u,j)=>u+(b[j]-u)*t)
  const marcas=['#ab5d55','#a99569','#657f6d']
  for(let j=0;j<marcas.length;j++){
   const a=tomar(ala[0],ala[1],.22+j*.18),b=tomar(ala[0],ala[2],.29+j*.13)
   const d=tomar(ala[1],ala[2],.16+j*.115)
   k.b.face('solid',[poner(a,.064),poner(b,.064),poner(d,.064)],marcas[j])
  }
  if(n===2)for(const a of ala){
   const A=poner(tomar(a,ala[0],.055),.055),B=[A[0]+Math.sin(g)*.05,A[1],A[2]-Math.cos(g)*.05]
   k.b.rod('solid','#748190',A,B,.032,.03,5)
  }
 }
}

function muebles(k,n,{id}){
 for(const [x,z,a,tipo] of mobiliario[id]??[]){
  const q=[x,z],c=Math.cos(a),s=Math.sin(a),p=(u,v=0)=>[x+c*u-s*v,z+s*u+c*v]
  if(tipo==='luz'){
   k.barra(q,q,.103,4.55,.071,metal,n===2?8:5)
   k.barra(q,p(.68),4.55,4.48,.044,metal)
   k.caja(p(.63),4.4,.48,.15,.24,'solid',metal,a)
   if(n===2){
    k.caja(p(.63),4.385,.32,.025,.17,'solid','#ddd1ad',a)
    k.caja(q,.10,.26,.22,.26,'cement',piedra,a)
   }
   continue
  }
  for(const u of [-.65,.65]){
   k.caja(p(u),.12,.12,.39,.4,'solid',metal,a)
   if(n)k.caja(p(u,.2),.45,.073,.40,.065,'solid',metal,a)
  }
  const N=n===2?4:1
  for(let i=0;i<N;i++)k.caja(p(0,.145-i*.29/N),.49,1.85,.055,.44/N,'solid',asiento,a)
  if(n)k.caja(p(0,.23),.67,1.81,.14,.055,'solid',asiento,a)
 }
}

export function* dibujar(b,t,n,d,altura,T,mats){
 const {id}=t
 if(!vasosDe.has(id))return
 const k=taller(b,altura),agua=mats?.estanque&&n?'estanque':null
 yield* calzada(k,id,n)
 for(const a of vasosDe.get(id))yield* alberca(k,a,n,agua)
 for(const p of pozosDe.get(id)){pozo(k,p,n,agua);yield}
 for(const [s,w,p] of enlaces)if(s===id)yield* pavimentar(k,n,p,w/2,false)
 if(id==='5_34'){
  representarMariposa(k,n)
  yield
 }
 muebles(k,n,t)
 if(n===2)for(const [x,z] of bolardosDe.get(id))b.rod('solid','#45494a',[x,.05,z],[x,.98,z],.075,.06,5)
 yield
}
