// Obras de Rogelio Salmona: Torres del Parque, El Museo, Archivo General de la Nación, Nueva Santa Fe, El Polo, Sociedad de
// Arquitectos, Centro Cultural García Márquez y Biblioteca Virgilio Barco.
// Los predios siguen en el índice físico; aquí sólo cambia lo que se dibuja.
import {parqueA,parqueB,parqueC,escalinata,archivo,santaFe,polo,sca,garciaMarquez,barco,museo,pinos,posgrados} from './salmonaDatos.js'
import {cargarPagina} from './relieve.js'
import {edificioMuseo,altoDeLosPinos,huellasPinos,enPinos} from './salmonaVivienda.js'
import {edificioPosgrados,huellasPosgrados} from './salmonaPosgrados.js'
// El follaje necesita el atlas de render.js: llega con la celda y las pruebas sin pantalla siguen sin él.
let arbusto=null
const sitios={'7_28':[parqueA.id,parqueB.id,parqueC.id],'7_37':archivo.ids,[polo.celda]:polo.ids,[sca.celda]:[sca.id],[garciaMarquez.celda]:[garciaMarquez.id],[museo.celda]:[museo.id],[pinos.celda]:[pinos.id],[posgrados.celda]:[posgrados.id]}
for(const m of santaFe)(sitios[m.celda]??=[]).push(m.id)
export const esSalmona=true
export const sustituye=(id,sector)=>sitios[sector]?.includes(id)??false
// Las manzanas cruzan el borde de las páginas del relieve (x=1920, z=9485): sin la vecina, media barra quedaría a otra cota.
export async function prepararCelda(id){
 if(!sitios[id])return
 const [i,j]=id.split('_').map(Number)
 if(!arbusto&&globalThis.document)arbusto=(await import('./arborizacion.js')).arbustoOnce
 await Promise.all([-1,1].flatMap(u=>[-1,1].map(v=>cargarPagina(i*256+u*180,j*256-115+v*180))))
}
const {hypot,cos,sin,ceil,floor,max,min,PI,abs}=Math
const LAD='ladrilloFoto',mezcla=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
const hacia=(a,b,d)=>{const L=hypot(b[0]-a[0],b[1]-a[1])||1;return [a[0]+(b[0]-a[0])/L*d,a[1]+(b[1]-a[1])/L*d]}
const medio=p=>p.reduce(([x,z],[a,c])=>[x+a/p.length,z+c/p.length],[0,0])
const pares=p=>p.map((a,i)=>[a,p[(i+1)%p.length]])
const ruedo=(o,r,k,f=0)=>Array.from({length:k},(_,i)=>[o[0]+r*cos(f+i*2*PI/k),o[1]+r*sin(f+i*2*PI/k)])
const escala=(p,o,s)=>p.map(q=>mezcla(o,q,s))
const suerte=(a,b)=>{const v=Math.sin(a*12.9898+b*78.233)*43758.5453;return v-floor(v)}

// Dibujo con cotas absolutas; el lote de la celda suma el relieve en cada vértice.
function herramientas(b,T,altura,n){
 const cara=(m,c,p,uv)=>b.face(m,p.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv)
 function borde(a,c){
  const L=hypot(c[0]-a[0],c[1]-a[1])||1e-6,dx=(c[1]-a[1])/L,dz=(a[0]-c[0])/L
  const P=(u,y,v=0)=>[a[0]+(c[0]-a[0])*u/L+dx*v,y,a[1]+(c[1]-a[1])*u/L+dz*v]
  const franja=(u,v,y,h,m,co,s=0,g=0)=>{
   const e=m===LAD?1/3:.52,o=m===LAD?1/3:.58
   cara(m,co,[P(v,y,s),P(u,y,s),P(u,y+h,s+g),P(v,y+h,s+g)],[v*e,y*o,u*e,y*o,u*e,(y+h)*o,v*e,(y+h)*o])
  }
  return {L,P,franja,normal:[dx,dz]}
 }
 function piso(p,y,m,c,abajo=false,huecos=[]){
  const V=q=>new T.Vector2(...q),todos=[...p,...huecos.flat()]
  for(const t of T.ShapeUtils.triangulateShape(p.map(V),huecos.map(h=>h.map(V)))){
   let [a,d,e]=t.map(i=>todos[i])
   if(((d[0]-a[0])*(e[1]-a[1])-(d[1]-a[1])*(e[0]-a[0])>0)!==abajo)[d,e]=[e,d]
   const q=[a,d,e]
   cara(m,c,q.map(([x,z])=>[x,y,z]),q.flatMap(([x,z])=>[x/3,z/3]))
  }
 }
 function prisma(p,y,h,m,c,techo=c){
  for(const e of pares(p)){const f=borde(...e);f.franja(0,f.L,y,h,m,c)}
  piso(p,y+h,m===LAD?'solid':m,techo)
 }
 // Antepecho macizo de una terraza: cara de adentro y albardilla. La de afuera es el mismo muro.
 function pretil(p,y,h,c,lados){
  for(const [i,[a,d]] of pares(p).entries()){
   if(lados&&!lados[i])continue
   const f=borde(d,a);if(f.L<.3)continue
   f.franja(0,f.L,y,h,LAD,c,.24)
   cara('solid','#b9694c',[f.P(0,y+h,0),f.P(f.L,y+h,0),f.P(f.L,y+h,.24),f.P(0,y+h,.24)])
  }
 }
 // Mata de terraza o jardinera, con el follaje de los árboles de la ciudad. `y` es la cota de la tierra.
 const mata=(x,z,y,h)=>arbusto?.(b,x,z,h,y-altura(x,z))
 // Muro con vanos hundidos: filas [y,h,[[u,v]…],material,color,hondura,interior] de abajo hacia arriba. De lejos, sólo paños.
 function muro(f,y0,yt,c,filas=[],sombra='#8d684b'){
  const {L,P,franja}=f
  if(n<2){
   franja(0,L,y0,yt-y0,LAD,c)
   for(const [y,h,vanos,m,co] of filas)for(const [u,v] of vanos)franja(u,v,y,h,m,co,n?.04:.07)
   return
  }
  let abajo=y0
  for(const [y,h,vanos,m,co,p=.4,dentro] of filas){
   franja(0,L,abajo,y-abajo,LAD,c);let de=0;abajo=y+h
   for(const [u,v] of vanos){
    franja(de,u,y,h,LAD,c);de=v
    if(dentro){const [r,mi,ci]=dentro;franja(u,v,y,h,LAD,c,-p);franja(u+r,v-r,y+r*.8,h-r*1.9,mi,ci,-p+.03)}
    else franja(u,v,y,h,m,co,-p)
    cara('solid',sombra,[P(u,y,-p),P(v,y,-p),P(v,y,0),P(u,y,0)]);cara('solid',sombra,[P(u,y+h,0),P(v,y+h,0),P(v,y+h,-p),P(u,y+h,-p)])
    cara('solid',sombra,[P(u,y,0),P(u,y,-p),P(u,y+h,-p),P(u,y+h,0)]);cara('solid',sombra,[P(v,y,-p),P(v,y,0),P(v,y+h,0),P(v,y+h,-p)])
   }
   franja(de,L,y,h,LAD,c)
  }
  franja(0,L,abajo,yt-abajo,LAD,c)
 }
 // Piso que sigue el terreno entre cuatro esquinas, en damero de paños.
 function manto(q,pasos,h,m,colores){
  const P=(u,v)=>{const [x,z]=mezcla(mezcla(q[0],q[1],u),mezcla(q[3],q[2],u),v);return [x,altura(x,z)+h,z]}
  for(let i=0;i<pasos[0];i++)for(let j=0;j<pasos[1];j++){
   const [u,v,w,y]=[i/pasos[0],(i+1)/pasos[0],j/pasos[1],(j+1)/pasos[1]]
   cara(m,colores[(i+j)%colores.length],[P(u,y),P(v,y),P(v,w),P(u,w)],[0,0,1,0,1,1,0,1])
  }
 }
 // Celosía corrida: hilada de ladrillos salidos y huecos.
 function celosia(f,y,h=.2){
  if(!n||f.L<.6)return
  f.franja(0,f.L,y,h,'solid','#8a6447',.012)
  if(n===2)for(let x=.12;x<f.L-.2;x+=.44)f.franja(x,x+.2,y+.03,h-.06,'solid','#4b3325',.02)
 }
 return {b,n,cara,borde,piso,prisma,pretil,mata,muro,manto,celosia,altura}
}

// --- Torres del Parque -------------------------------------------------------
const H=2.75,colorTorre='#b3623f',ladrilloSombra='#a35538',baldosa='#985846',marco='#c4c0b6'
const vidrios=['#5b6870','#717c7c','#8f918a','#4d5860','#848b8a']
// Fachada de un costado entre las cotas de los pisos. `vecino`: pisos del módulo de al lado, si los comparte.
function costado(k,n,a,c,tipo,pisos,y0,color,semilla){
 const f=k.borde(a,c),{L}=f,tope=y0+pisos*H+1.1,suelo=min(k.altura(...a),k.altura(...c))-.5
 if(typeof tipo==='number'){
  if(tipo<pisos)f.franja(0,L,y0+tipo*H,tope-y0-tipo*H,LAD,color)
  return
 }
 f.franja(0,L,suelo,tope-suelo,LAD,color)
 if(tipo==='S'||L<1.2&&tipo!=='N')return
 const primero=ceil((max(k.altura(...a),k.altura(...c))+.35-y0)/H)
 if(tipo==='N'){
  // Ranuras verticales de las escaleras y ascensores.
  if(n)for(const u of L>3?[.3,.68]:[.5])f.franja(L*u-.2,L*u+.2,y0+primero*H+.6,(pisos-primero)*H-1.4,'solid','#4a332c',.02)
  return
 }
 for(let s=primero;s<pisos;s++){
  const y=y0+s*H,v=vidrios[floor(suerte(semilla+s,L)*5)]
  let [u,w,e,h]=tipo==='L'?[.3,L-.05,.98,1.32]:tipo==='R'?[.35,L-.55,(s&1)?.98:.08,(s&1)?1.32:2.2]:
   tipo==='I'?[L*.1,L*.9,1.05,.92]:tipo==='G'?[L-3.1,L-.1,.98,1.32]:[L-1.75,L-.75,1.02,1.2]
  if(tipo==='I'&&s===0){e=.1;h=2.25}
  if(w-u<.5)continue
  if(n===2)f.franja(u-.06,w+.03,y+e-.06,h+.12,'solid',marco,.022)
  f.franja(u,w,y+e,h,'glass',v,n?.034:.06)
  if(n===2&&w-u>1.4){
   const partes=max(2,Math.round((w-u)/1.45))
   for(let j=1;j<partes;j++){const x=u+(w-u)*j/partes;f.franja(x-.022,x+.022,y+e,h,'solid',marco,.042)}
  }
  // Ventana alta de la escalera en el testero de la torre B, cada dos pisos.
  if(tipo==='G'&&n&&(s&1))f.franja(L*.34,L*.34+.62,y+.5,2.3,'glass','#4a545b',.034)
 }
}
// Balcón diagonal de los pisos pares: esquina, punta y muro, cerrado con antepecho de ladrillo.
function balcon(k,n,p,y,color){
 const afuera=p.slice(0,-1)
 for(let i=1;i<afuera.length;i++){
  const f=k.borde(afuera[i-1],afuera[i])
  f.franja(0,f.L,y-.28,1.33,LAD,color)
  if(n===2){
   const g=k.borde(afuera[i],afuera[i-1]);g.franja(0,g.L,y,1.05,LAD,ladrilloSombra,.16)
   k.cara('solid','#b9694c',[g.P(0,y+1.05,0),g.P(g.L,y+1.05,0),g.P(g.L,y+1.05,.16),g.P(0,y+1.05,.16)])
  }
 }
 if(n){k.piso(p,y-.28,'solid','#a08a7c',true);k.piso(p,y,'solid',baldosa)}
 else k.piso(p,y+1.05,'solid',baldosa)
}
// Torre de ascensores: sube desde el suelo, sobresale hacia el patio y remata por encima de la cubierta.
function nucleo(k,p,alto,ranuras){
 const y=min(...p.map(q=>k.altura(...q)))-.5
 k.prisma(p,y,alto-y,LAD,'#bb6844','#8c5140')
 if(ranuras)for(const e of pares(p)){const f=k.borde(...e);for(const u of [.3,.7])f.franja(f.L*u-.18,f.L*u+.18,y+3,alto-y-3.8,'solid','#4a332c',.02)}
}
const cota=(k,t)=>k.altura(...t.suelo)+.25
// Punto interior del quiebre: el regreso es perpendicular a la cinta de ventanas.
function quiebre(w,f,w2){
 const L=hypot(f[0]-w[0],f[1]-w[1]),u=[(f[0]-w[0])/L,(f[1]-w[1])/L],s=(w2[0]-f[0])*u[0]+(w2[1]-f[1])*u[1]
 return [w2[0]-u[0]*s,w2[1]-u[1]*s]
}
function* torreA(k,n){
 const t=parqueA,y0=cota(k,t),p=t.p,N=p.length,o=medio(p),y=y0+t.pisos*H
 for(let i=0;i<N;i++){costado(k,n,p[i],p[(i+1)%N],t.t[i],t.pisos,y0,colorTorre,i);yield}
 for(const i of t.balcones){
  const F=p[i],R=p[(i+1)%N],W=p[(i+2)%N],S=p[(i+3)%N],recto=t.t[(i+2)%N]==='m',e=k.borde(W,S).normal
  const B2=recto?hacia(W,S,-2):[W[0]+e[0]*2.05,W[1]+e[1]*2.05]
  for(let s=0;s<t.pisos;s+=2)balcon(k,n,[F,hacia(F,R,.8),B2,W,R],y0+s*H,colorTorre)
  yield
 }
 k.piso(p,y,'solid',baldosa)
 if(n)k.pretil(p,y,1.1,ladrilloSombra)
 const q=escala(p,o,.74),r=escala(p,o,.5)
 for(const [a,c,m] of [[q,0,1],[r,1,2]]){
  k.prisma(a,y+c*H,H+.5,LAD,m>1?ladrilloSombra:colorTorre,baldosa)
  if(n)for(const e of pares(a)){const f=k.borde(...e);if(f.L>2.4)f.franja(.4,f.L-.4,y+c*H+.9,1.4,'glass','#59656c',.034)}
 }
 nucleo(k,t.nucleo,y+10.4)
 yield
}
function* torreEscalonada(k,n,t){
 const y0=cota(k,t),p=t.p,pisosDe=t.modulos.map(m=>m[0])
 for(const [i,[pisos,frentes,dentro,tipos='I']] of t.modulos.entries()){
  const antes=pisosDe[i-1]??0,luego=pisosDe[i+1],Y=y0+pisos*H
  const c=[],q=[],bal=[]
  for(const fr of frentes){
   const W=p[fr[0]],F=p[fr[1]],W2=p[fr.at(-1)],R=quiebre(W,F,W2)
   c.push(W,F,R);q.push('L','R','S');bal.push([F,...fr.slice(2,-1).map(j=>p[j]),W2,R])
  }
  c.push(p[frentes.at(-1).at(-1)])
  // Hacia el módulo siguiente, el borde del patio y de vuelta por el módulo anterior.
  const orden=t.modulos.length-1===i?[...tipos]:[luego,...tipos]
  for(const j of dentro)c.push(p[j])
  q.push(...orden);while(q.length<c.length)q.push(i?antes:'S')
  for(let j=0;j<c.length;j++){costado(k,n,c[j],c[(j+1)%c.length],q[j],pisos,y0,colorTorre,i*31+j);if(j%3===2)yield}
  const bajo=ceil((max(...c.map(v=>k.altura(...v)))-y0-1)/H)
  for(const [j,g] of bal.entries()){
   const s0=max(ceil((k.altura(...g[1])+2-y0)/H),bajo-4);
   for(let s=s0+(s0&1);s<pisos;s+=2)balcon(k,n,g,y0+s*H,colorTorre)
   if(j)yield
  }
  k.piso(c,Y,'solid',baldosa)
  if(n)k.pretil(c,Y,1.1,ladrilloSombra,q.map(v=>typeof v!=='number'||v<pisos))
  yield
  if(i&&n){
   // Terraza de cada escalón: jardinera del borde con matas y chimenea de ladrillo.
   const [W,F]=[c[0],c[1]],e=k.borde(W,F),g=(u,v)=>{const a=e.P(u,0,-v);return [a[0],a[2]]}
   const m=[g(.4,.3),g(e.L-.3,.3),g(e.L-.3,1.2),g(.4,1.2)]
   k.prisma(m,Y,.62,LAD,ladrilloSombra,'#4d3b2c')
   for(let u=1;u<e.L-.6;u+=1.35)k.mata(...g(u,.75),Y+.6,.95+.7*suerte(u,i))
   const h=g(1.1,6.4);k.prisma([[h[0]-.5,h[1]-.5],[h[0]+.5,h[1]-.5],[h[0]+.5,h[1]+.5],[h[0]-.5,h[1]+.5]],Y,2.7,LAD,colorTorre,'#5a4038')
  }
 }
 const alto=y0+pisosDe[0]*H
 nucleo(k,t.nucleo,alto+8.2,n)
 const c=t.tanque??[1760.5,7018,3.2]
 k.prisma(escala(ruedo(c,c[2]*1.6,4,.5),c,1),alto,2.6,LAD,colorTorre,baldosa)
 k.prisma(ruedo(c,c[2],n===2?20:n?12:8),alto+2.6,2.9,LAD,'#bb6844','#8c5140')
 yield
}
// Muros de cada tramo de la escalinata: [lado, desde, hasta]. El del sur se abre donde llega el sendero del parque.
const tramosMuro=(i,L)=>i===1?[[-1,0,L],[1,0,escalinata.paso[0]],[1,escalinata.paso[1],L]]:[[-1,0,L],[1,0,L]]
// Peldaños de ladrillo sobre el terreno, con descansos y muros bajos escalonados a los lados.
function* gradas(k,n){
 const {eje,semi}=escalinata
 for(let i=1;i<eje.length;i++){
  const f=k.borde(eje[i-1],eje[i]),{L}=f,g=(u,v)=>{const a=f.P(u,0,v);return [a[0],a[2]]}
  const pasos=ceil(L/(n===2?.42:n?1.24:5)),C=(u,v=0)=>k.altura(...g(max(0,min(L,u)),v)),paso=L/pasos
  // Dos paños por peldaño: el terreno también cae hacia un lado y no debe asomar por encima.
  const huella=(u,v)=>max(C(u,v),C(u+paso,v))+.16
  for(let j=0;j<pasos;j++){
   const u=paso*j,v=u+paso
   for(const [s,e] of [[-semi,0],[0,semi]]){
    const P=(a,c,y)=>{const [x,z]=g(a,c);return [x,y,z]},ys=huella(u,s),ye=huella(u,e),ds=j+1<pasos?huella(v,s):C(L,s),de=j+1<pasos?huella(v,e):C(L,e)
    k.cara('pavers',j%2?'#a5654e':'#96583f',[P(u,s,ys),P(v,s,ys),P(v,e,ye),P(u,e,ye)],[0,0,.3,0,.3,1.3,0,1.3])
    if(n&&(ys>ds+.02||ye>de+.02))k.cara(LAD,'#8a4b36',[P(v,s,ds-.05),P(v,e,de-.05),P(v,e,ye),P(v,s,ys)],[0,0,.9,0,.9,.06,0,.06])
   }
   if(j%12===11)yield
  }
  for(const [s,de,a] of tramosMuro(i,L))for(let j=0,m=ceil((a-de)/3.2);j<m;j++){
   const u=de+(a-de)*j/m,v=de+(a-de)*(j+1)/m,y=max(C(u,s*semi),C(v,s*semi)),q=[g(u,s*semi),g(v,s*semi),g(v,s*(semi+.5)),g(u,s*(semi+.5))]
   k.prisma(s>0?q.reverse():q,y-1.6,2.35,LAD,'#a65439','#b9694c')
  }
  yield
 }
}
// Fuente redonda del patio de la torre C, con brocal de ladrillo a nivel.
function* patioC(k,n){
 const o=parqueC.patio,l=n===2?28:n?18:10,A=ruedo(o,4.1,l),B=ruedo(o,3.6,l),y=k.altura(...o)+.75
 for(let i=0;i<l;i++){
  const j=(i+1)%l,f=k.borde(A[i],A[j]),g=k.borde(B[j],B[i])
  f.franja(0,f.L,y-2.6,2.6,LAD,'#a65439')
  if(n)g.franja(0,g.L,y-.4,.4,LAD,ladrilloSombra)
  k.cara('solid','#b9694c',[[...A[i],y],[...B[i],y],[...B[j],y],[...A[j],y]].map(([x,z,h])=>[x,h,z]))
 }
 k.piso(B,y-.3,'glass','#3d5457')
 yield
}

// --- Archivo General de la Nación ------------------------------------------
const arena='#bf966d',arenaSombra='#aa8159',tejaArchivo='#8d5844'
const enArchivo=([e,n])=>{const {centro:o,giro:g}=archivo,c=cos(g),s=sin(g);return [o[0]+e*c+n*s,o[1]+e*s-n*c]}
const repartir=(L,cuantos,ancho,margen)=>Array.from({length:cuantos},(_,i)=>{const u=margen+(L-2*margen-ancho)*(cuantos>1?i/(cuantos-1):.5);return [u,u+ancho]})
// Planta del cuerpo norte con el patio redondo y el pasadizo diagonal abiertos: sirve para la cubierta y el choque.
function plantaNorte(k=32){
 const {norte,patio:r,paso}=archivo,a0=PI/4,h=paso/r,q=Math.SQRT1_2,m=16.1
 const borde=s=>[m+s*paso*q,m-s*paso*q]
 // El patio va en el sentido del reloj, desde el lado norte del pasadizo hasta el oriental.
 const giro=Array.from({length:k+1},(_,i)=>{const a=a0-h-(2*PI-2*h)*i/k;return [r*cos(a),r*sin(a)]})
 return {anillo:[...norte.slice(0,6),borde(-1),...giro.slice().reverse(),borde(1),...norte.slice(6)].map(enArchivo),giro,puertas:[borde(-1),borde(1)]}
}
const alturaArchivo=k=>k.altura(...enArchivo([20,22]))+.1+archivo.alto
function* cuerpoArchivo(k,n,planta,vanos,yR,sur){
 const p=planta.map(enArchivo)
 for(const [i,e] of pares(p).entries()){
  const f=k.borde(...e),v=vanos[i],suelo=min(...e.map(q=>k.altura(...q)))-.5,alto=max(...e.map(q=>k.altura(...q)))
  if(!sur&&i===5)continue
  const filas=[]
  if(v){
   const grandes=repartir(f.L,v[1],2.9,f.L*.09),chicas=repartir(f.L,v[0],1.55,1.1)
   if(yR-8.1>alto+.5)filas.push([yR-8.1,2.9,grandes,sur?'solid':'glass',sur?'#4a3124':'#33393b',.55,sur?null:[.62,'glass','#33393b']])
   filas.push([yR-3.35,1.75,chicas,'glass','#3f474a',.62])
   // Respiraderos de los sótanos donde la calle baja.
   if(yR-12.1>alto+.3)filas.unshift([yR-11.9,.8,repartir(f.L,sur?11:9,.8,2.5),'solid','#4a3a30',.2])
  }
  k.muro(f,suelo,yR+1,arena,filas)
  if(sur&&v&&n===2&&yR-8.1>alto+.5)for(const [u,w] of repartir(f.L,v[1],2.9,f.L*.09))
   for(let j=1;j<9;j++){f.franja(u+j*.32,u+j*.32+.07,yR-8.1,2.9,'solid','#a57f5b',-.5);f.franja(u,w,yR-8.1+j*.32,.07,'solid','#a57f5b',-.49)}
  k.celosia(f,yR+.62)
  if(f.L>4){k.celosia(f,yR-4.6);if(yR-9>alto)k.celosia(f,yR-9)}
  else if(!sur&&f.L>3)f.franja(f.L/2-.5,f.L/2+.5,alto+.4,yR-1.4-alto,'solid','#4a382c',.02) // ranura de las esquinas ochavadas
  yield
 }
 return p
}
// Claraboya de lente: dos muros curvos bajos y dos faldones de vidrio.
function lente(k,n,[e,m,largo],y){
 const P=(u,v)=>enArchivo(largo?[e+v,m+u]:[e+u,m+v]),R=7.4,B=4.3,K=n===2?8:4
 for(const s of [-1,1]){
  const reves=(s>0)===!!largo
  for(let i=0;i<K;i++){
   const u=-R+2*R*i/K,v=u+2*R/K,h=x=>s*(B-1.5*(x/R)**2)
   let a=P(u,h(u)),c=P(v,h(v));if(!reves)[a,c]=[c,a]
   const f=k.borde(a,c),g=k.borde(c,a);f.franja(0,f.L,y,1.15,LAD,arena);g.franja(0,g.L,y,1.15,LAD,arenaSombra,.22)
   k.cara('solid','#c9a27a',[f.P(0,y+1.15,-.22),f.P(f.L,y+1.15,-.22),f.P(f.L,y+1.15,0),f.P(0,y+1.15,0)])
  }
  const q=[P(-R+1.2,s*.35),P(R-1.2,s*.35),P(R-1.2,s*2.4),P(-R+1.2,s*2.4)],hs=[1.5,1.5,.35,.35]
  k.cara('glass','#8d9c98',(reves?[3,2,1,0]:[0,1,2,3]).map(j=>[q[j][0],y+hs[j],q[j][1]]))
  if(n===2)for(let j=0;j<=8;j++){
   const t=min(j/8,.985),r=[[mezcla(q[0],q[1],t),1.53],[mezcla(q[0],q[1],t+.012),1.53],[mezcla(q[3],q[2],t+.012),.38],[mezcla(q[3],q[2],t),.38]]
   k.cara('solid','#5d625e',(reves?r.reverse():r).map(([z,h])=>[z[0],y+h,z[1]]))
  }
  const f=reves?k.borde(P(R-1.2,s*.35),P(-R+1.2,s*.35)):k.borde(P(-R+1.2,s*.35),P(R-1.2,s*.35));f.franja(0,f.L,y,1.5,'solid','#8f8a80')
 }
}
function* archivoNacion(k,n){
 const {norte,sur,vanosNorte,vanosSur,patio:r,lentes,palmas,enlace}=archivo,yR=alturaArchivo(k),{anillo,giro,puertas}=plantaNorte(n===2?44:n?28:16)
 yield* cuerpoArchivo(k,n,norte,vanosNorte,yR,false)
 // Ochava de la entrada: pasadizo abierto entre dos muros, con dintel y un puente que lo cruza.
 const plaza=k.altura(...enArchivo([17,17])),yP=plaza+7.1,[izq,der]=puertas.map(enArchivo),ci=enArchivo(giro.at(-1)),cd=enArchivo(giro[0])
 for(const [a,c] of [[norte[5],puertas[0]],[puertas[1],norte[6]]]){const f=k.borde(enArchivo(a),enArchivo(c));f.franja(0,f.L,plaza-1,yR+2-plaza,LAD,arena)}
 {const f=k.borde(izq,der);f.franja(0,f.L,yP,yR+1-yP,LAD,arena);k.celosia(f,yR+.62)
  for(const [u,v] of [[izq,ci],[cd,der]]){const g=k.borde(u,v);g.franja(0,g.L,plaza-3,yP+3-plaza,LAD,arenaSombra)}
  k.piso([izq,der,cd,ci],yP,'solid','#8f7157',true)
  const m=[hacia(izq,ci,1.1),hacia(der,cd,1.1),hacia(der,cd,2.6),hacia(izq,ci,2.6)]
  k.prisma(m,plaza+4.1,1.15,LAD,arena,arena);k.piso(m,plaza+4.1,'solid','#8f7157',true)}
 yield
 // Muro del patio redondo: ventanas pequeñas arriba, grandes abajo y la puerta de vidrio frente a la entrada.
 for(let i=1;i<giro.length;i++){
  const A=enArchivo(giro[i]),B=enArchivo(giro[i-1]),f=k.borde(A,B),L=f.L,y=min(k.altura(...A),k.altura(...B))-.4,t=(i-.5)/(giro.length-1)
  f.franja(0,L,y,yR+1-y,LAD,arena)
  if(abs(t-.5)<.034)f.franja(0,L,plaza-1.6,6.6,'glass','#3b4344',.04)
  else if(t>.07&&t<.93&&n&&i%2){f.franja(L*.02,L*.98,yR-3.3,1.5,'solid','#7b5b42',.015);f.franja(L*.08,L*.92,yR-3.2,1.3,'glass','#3f474a',.04)}
  if([.18,.34,.66,.82].some(c=>abs(t-c)<.026))f.franja(0,L,plaza-.6,2.5,'glass','#33393b',.04)
  k.celosia(f,yR+.62);k.celosia(f,plaza+3.4)
  if(i%12===0)yield
 }
 // Dintel del pasadizo hacia el patio y albardilla del anillo.
 {const f=k.borde(cd,ci);f.franja(0,f.L,yP,yR+1-yP,LAD,arena)}
 for(let i=0;i<giro.length;i++){
  const a=giro[i],c=giro[(i+1)%giro.length],e=1.045,g=k.borde(enArchivo(a.map(v=>v*e)),enArchivo(c.map(v=>v*e)))
  if(n)g.franja(0,g.L,yR,1,LAD,arenaSombra)
  k.cara('solid','#c9a27a',[a,c,c.map(v=>v*e),a.map(v=>v*e)].map(enArchivo).map(([x,z])=>[x,yR+1,z]))
 }
 yield
 k.piso(anillo,yR,'solid',tejaArchivo)
 if(n)k.pretil(norte.map(enArchivo),yR,1,arenaSombra)
 // Piso del patio: ladrillo con la roseta de arcos oscuros.
 const K=n===2?36:18,anillos=[0,3.7,7.4,r],Q=(u,a)=>enArchivo([u*cos(a),u*sin(a)]),Y=([x,z],h)=>[x,k.altura(x,z)+h,z]
 for(let j=1;j<4;j++)for(let i=0;i<K;i++){
  const a=i*2*PI/K,c=a+2*PI/K,q=[Q(anillos[j-1],a),Q(anillos[j],a),Q(anillos[j],c),Q(anillos[j-1],c)].map(v=>Y(v,.19))
  k.cara('pavers',(i+j)%2?'#a9684f':'#a26049',j===1?q.slice(0,3):q,j===1?[0,0,0,1.2,.6,1.2]:[0,0,0,1.2,.6,1.2,.6,0])
 }
 if(n===2)for(let g=0;g<12;g++){
  const o=[r*.5*cos(g*PI/6),r*.5*sin(g*PI/6)],z=(u,t)=>Y(enArchivo([o[0]+u*cos(t),o[1]+u*sin(t)]),.225)
  for(let i=0;i<20;i++){const a=i*PI/10,c=a+PI/10;k.cara('solid','#5b4238',[z(r*.5-.26,a),z(r*.5-.02,a),z(r*.5-.02,c),z(r*.5-.26,c)])}
  if(g%4===3)yield
 }
 for(const l of lentes)lente(k,n,l,yR)
 // Torreón redondo, brocal de vidrio y bloque de servicios de la cubierta.
 const redondo=(c,R,kk)=>ruedo([0,0],R,kk).map(([a,d])=>enArchivo([c[0]+a,c[1]-d])),caja=(e0,n0,e1,n1)=>[[e0,n0],[e0,n1],[e1,n1],[e1,n0]].map(enArchivo)
 {const q=redondo([-19.4,-11.5],4,n===2?24:n?14:8);k.prisma(q,yR,3.5,LAD,arena,tejaArchivo)
  if(n===2)for(const [i,e] of pares(q).entries())if(i%2){const f=k.borde(...e);f.franja(.2,f.L-.2,yR+1.6,.75,'glass','#3b4344',.03)}}
 k.prisma(redondo([-11.9,-16.4],2.1,n===2?16:8),yR,1.3,LAD,arena,'#56636a')
 k.prisma([[-16.2,-22.7],[-16.2,-15],[-13.6,-15],[-9.6,-18.6],[-9.6,-22.7]].map(enArchivo),yR,2.5,LAD,arena,tejaArchivo)
 for(const q of [[7.2,-25.3,13.4,-22.9],[-15,8.2,-12.6,14.4]])k.prisma(caja(...q),yR,2.3,LAD,arena,tejaArchivo)
 if(n===2)for(let i=0;i<30;i++){
  const a=i*2.4,R=13+suerte(i,3)*9,e=[R*cos(a)*1.05,R*sin(a)]
  if(lentes.some(([x,y,l])=>abs(e[0]-x)<(l?5.4:8.6)&&abs(e[1]-y)<(l?8.6:5.4))||hypot(e[0]+19.4,e[1]+11.5)<5||hypot(e[0]-14,e[1]-14)<4||e[0]<-8&&abs(e[1])>7&&abs(e[1])<24&&e[0]>-17||max(abs(e[0]),abs(e[1]))>19.5||e[1]<-19)continue
  k.mata(...enArchivo(e),yR,1.2+1.1*suerte(i,2))
 }
 yield
 // Edificio sur: depósitos, con la claraboya larga y la caja de equipos.
 const s=yield* cuerpoArchivo(k,n,sur,vanosSur,yR,true)
 k.piso(s,yR,'solid',tejaArchivo);if(n)k.pretil(s,yR,1,arenaSombra)
 k.prisma(caja(-4.1,-83.9,4.8,-54.7),yR,2.1,LAD,arena,tejaArchivo);k.prisma(caja(-5,-54.7,2.6,-44.8),yR,2.7,LAD,arena,tejaArchivo)
 {const [a,b,c,d]=caja(-12.4,-83.9,-4.1,-46),y=yR+.3,m=mezcla(a,d,.5),o=mezcla(b,c,.5),q=(...v)=>v.map(([[x,z],h])=>[x,y+h,z])
  for(const e of pares([a,b,c,d])){const f=k.borde(...e);f.franja(0,f.L,yR,.3,LAD,arena)}
  k.cara('glass','#93a19c',q([m,1.7],[o,1.7],[b,0],[a,0]));k.cara('glass','#93a19c',q([o,1.7],[m,1.7],[d,0],[c,0]))
  k.cara('solid','#8f8a80',q([d,0],[a,0],[m,1.7]));k.cara('solid','#8f8a80',q([b,0],[c,0],[o,1.7]))}
 yield
 // Cuerpo bajo entre los dos edificios y el puente de vidrio que los une.
 const q=enlace.map(enArchivo),yE=plaza+2.9
 for(const [i,e] of pares(q).entries())if(i===0||i===2){
  const f=k.borde(...e),g=min(...e.map(v=>k.altura(...v)))-.5;f.franja(0,f.L,g,yE+1-g,LAD,arena);k.celosia(f,yE+.6)
  if(i===2)f.franja(f.L/2-1.3,f.L/2+1.3,k.altura(...mezcla(...e,.5))+.05,2.5,'solid','#4a3124',.03)
 }
 k.piso(q,yE,'solid',tejaArchivo)
 {const a=caja(-9,-38.2,-6.6,-25.7),y=yR-4.4;k.piso(a,y,'solid','#6d6a62',true)
  for(const [i,e] of pares(a).entries())if(!(i&1)){const f=k.borde(...e);f.franja(0,f.L,y,.9,'solid','#8c887e');f.franja(0,f.L,y+.9,2,'glass','#7f8f8e');if(n===2)for(let u=0;u<f.L;u+=1.5)f.franja(u,u+.07,y+.9,2,'solid','#5d625e',.02)}
  k.piso(a,y+2.9,'glass','#93a19c')}
 yield
 // Plazoleta de la Carrera 6 y pasadizo en ladrillo; materas redondas con palmas.
 const pisos=['#a96a52','#a2634c','#ad7059'],m=n===2?6:3
 k.manto([[14.1,26],[25.8,26],[25.8,14.2],[14.1,14.2]].map(enArchivo),[m,m],.19,'pavers',pisos)
 k.manto([hacia(izq,ci,-.3),hacia(der,cd,-.3),hacia(cd,der,-1),hacia(ci,izq,-1)],[2,m],.2,'pavers',pisos)
 if(n)for(const p of palmas){const c=enArchivo(p);k.prisma(ruedo(c,1,n===2?12:7),k.altura(...c)-.3,1.05,'solid','#b98f5c','#4d3b2c')}
}

// --- Conjunto Nueva Santa Fe ------------------------------------------------
const rosado='#b47354',rosadoSombra='#a26248',tejaNSF='#8f513c',herraje='#7a3a2c',PISO=2.6,BAJO=2.75
// Vano redondo: aro de ladrillo de canto y fondo oscuro, en abanicos de cuatro puntos.
function redondo(k,f,u,y,r,s=.03){
 const l=k.n===2?10:6,disco=(R,m,c,z)=>{
  const p=Array.from({length:l},(_,i)=>f.P(u+R*cos(i*2*PI/l),y+R*sin(i*2*PI/l),z))
  for(let i=1;i<l-1;i+=2)k.cara(m,c,i+2<l?[p[0],p[i+2],p[i+1],p[i]]:[p[0],p[i+1],p[i]])
 }
 if(k.n===2)disco(r+.17,'solid','#91503a',s-.012)
 disco(r,'glass','#3b3634',s+.004)
}
// Baranda curva de varillas rojas de los balcones franceses.
function barandal(k,f,u,y,w){
 const p=Array.from({length:5},(_,i)=>{const a=PI*i/4;return [u-w/2*cos(a),.12+.62*sin(a)]})
 for(let i=1;i<5;i++)for(const h of [.12,.5,.9])k.cara('solid',herraje,[f.P(p[i][0],y+h,p[i][1]),f.P(p[i-1][0],y+h,p[i-1][1]),f.P(p[i-1][0],y+h+.055,p[i-1][1]),f.P(p[i][0],y+h+.055,p[i][1])])
}
// Fachada de un módulo entre y e yt. tipo c: calle; p: patio; r: patio con galería redonda.
function fachadaNSF(k,n,f,tipo,y,yt,semilla){
 const {L}=f,e=L/10.5,v=semilla%2,pisos=tipo==='c'?3:4,lee=n?.03:.06
 f.franja(0,L,y-(tipo==='c'?0:3),yt-y+(tipo==='c'?0:3),LAD,semilla%3?rosado:'#ad6c4f')
 const cuadro=(u,w,h,yy)=>{if(n===2)f.franja(u*e-w/2-.09,u*e+w/2+.09,yy-.09,h+.18,'solid',herraje,.018);f.franja(u*e-w/2,u*e+w/2,yy,h,'glass',semilla&1?'#4d555a':'#5b6163',lee)}
 for(let s=0;s<pisos;s++){
  const b=y+s*PISO
  if(!n){f.franja(L*.07,L*.93,b+.9,.95,'glass','#6d5a50',lee);continue}
  if(tipo==='r'){for(const u of [1.4,3.9,6.5,9.1])s<3?redondo(k,f,u*e,b+1.45,.8):cuadro(u,1.1,1.2,b+.9);continue}
  if(tipo==='p'){for(const [u,w] of [[1.3,1.1],[3.5,.8],[5.4,1.1],[7.5,.8],[9.3,1.1]])cuadro(u,w,1.25,b+.92);continue}
  for(const u of v?[1.2,7.4]:[1.2,5.9,9.4])cuadro(u,u===5.9?.9:1.2,1.25,b+.95)
  if(v&&s)redondo(k,f,3.4*e,b+1.5,.72);else if(v)cuadro(3.4,1.2,1.25,b+.95)
  for(const u of v?[5.4,9.4]:[3.6,7.8]){cuadro(u,1.05,2.15,b+.12);if(n===2)barandal(k,f,u*e,b,1.5)}
 }
}
const plantaBarra=([a,b,fondo])=>{const L=hypot(b[0]-a[0],b[1]-a[1]),x=-(b[1]-a[1])/L*fondo,z=(b[0]-a[0])/L*fondo;return [a,b,[b[0]+x,b[1]+z],[a[0]+x,a[1]+z]]}
function* barraNSF(k,n,[a,b,fondo,frente,espalda],semilla){
 const f=k.borde(a,b),m=max(1,Math.round(f.L/10.5)),G=(u,v)=>{const q=f.P(u,0,-v);return [q[0],q[2]]}
 for(let i=0;i<m;i++){
  const u=f.L*i/m,w=f.L*(i+1)/m,A=G(u,0),B=G(w,0),C=G(w,fondo),D=G(u,fondo),alt=q=>k.altura(...q)
  const suelo=min(alt(A),alt(B),alt(C),alt(D))-.5,calle=frente==='c',y0=(calle?max(alt(A),alt(B),alt(C)-.6,alt(D)-.6):max((alt(A)+alt(B)+alt(C)+alt(D))/4,max(alt(A),alt(B),alt(C),alt(D))-.6))+.3
  const techo=y0+BAJO+3*PISO,yt=techo+.75,h=semilla*7+i,r=calle?2.2:0,A2=G(u,r),B2=G(w,r),color=h%3?rosado:'#ad6c4f'
  if(calle){
   // Primer piso recogido: andén alto de la galería, muro bajo hacia la calle, locales con reja y losa de los pisos altos.
   const g=k.borde(A2,B2),e=k.borde(A,B),e2=g.L/10.5
   e.franja(0,e.L,suelo,y0-suelo+(h%3===1?.05:.42),LAD,rosadoSombra)
   k.cara('pavers','#b08a72',[A2,B2,B,A].map(([x,z])=>[x,y0,z]))
   g.franja(0,g.L,y0-.1,BAJO+.1,LAD,rosadoSombra)
   if(n)for(const [p,t,z] of h%3===1?[[1.5,2.1,2.3],[5,1.1,2.2],[8.6,2.1,2.3]]:[[1.7,1.3,1.4],[4,1.3,1.4],[6.6,1.1,2.2],[9,1.3,1.4]]){
    const y=y0+(z>2?.05:.75);if(n===2)g.franja(p*e2-t/2-.08,p*e2+t/2+.08,y-.05,z+.13,'solid',herraje,.015)
    g.franja(p*e2-t/2,p*e2+t/2,y,z,'glass','#33302f',.03)
   }
   k.cara('solid','#a5968a',[A,B,B2,A2].map(([x,z])=>[x,y0+BAJO,z]))
   if(n)e.franja(0,e.L,y0+BAJO-.12,.16,'solid','#b3a396',.05)
  }
  fachadaNSF(k,n,k.borde(A,B),frente,y0+(calle?BAJO:0),yt,h);fachadaNSF(k,n,k.borde(C,D),espalda,y0+(calle?.1:0),yt,h+1)
  for(const [p,q,p2] of [[B,C,B2],[D,A,D]]){
   const s=k.borde(p,q);s.franja(0,s.L,y0+BAJO,yt-y0-BAJO,LAD,color)
   const z=k.borde(p===B?B2:D,p===B?C:A2);z.franja(0,z.L,suelo,y0+BAJO-suelo,LAD,rosadoSombra)
  }
  k.piso([A,B,C,D],techo,'solid',tejaNSF)
  if(n)k.pretil([A,B,C,D],techo,.75,rosadoSombra)
  if(n){
   // Cubierta: remates altos sobre los balcones, buhardillas de ladrillo y claraboyas de tijera.
   const e=(w-u)/10.5,alto=[[G(u+2.6*e,.02),G(u+4.9*e,.02),G(u+4.9*e,3.1),G(u+2.6*e,3.1)],[G(u+6.6*e,fondo-4),G(u+9.4*e,fondo-4),G(u+9.4*e,fondo-.6),G(u+6.6*e,fondo-.6)]]
   for(const [j,q] of alto.entries())k.prisma(q,techo,j?2.1:1.75,LAD,j?rosadoSombra:color,tejaNSF)
   for(const [p,v] of h%2?[[7.2,1.8]]:[[1.4,fondo/2],[7.4,2.2]]){
    const q=[G(u+(p-.9)*e,v-1.1),G(u+(p+.9)*e,v-1.1),G(u+(p+.9)*e,v+1.1),G(u+(p-.9)*e,v+1.1)],y=techo+.2,m1=mezcla(q[0],q[1],.5),m2=mezcla(q[3],q[2],.5),V=(...z)=>z.map(([[x,o],t])=>[x,y+t,o])
    k.cara('glass','#8fa0a0',V([q[0],0],[m1,1.3],[m2,1.3],[q[3],0]).reverse());k.cara('glass','#8fa0a0',V([q[1],0],[q[2],0],[m2,1.3],[m1,1.3]).reverse())
    k.cara('glass','#7e8f90',V([q[0],0],[q[1],0],[m1,1.3]).reverse());k.cara('glass','#7e8f90',V([q[2],0],[q[3],0],[m2,1.3]).reverse())
   }
   if(n===2&&h%2)for(const p of [1,5.4,9.6])k.mata(...G(u+p*e,fondo/2),techo,1.05)
  }
  yield
 }
}
// Torre de escalera suelta en el patio, con celosía y puentes de vidrio hacia la barra.
function torreNSF(k,n,[x,z,dx,dz]){
 const p=[[-1.9,-1],[-1,-1.9],[1.9,-1.9],[1.9,1],[1,1.9],[-1.9,1.9]].map(([a,b])=>[x+a,z+b]),y=k.altura(x,z),alto=14.4
 k.prisma(p,y-.5,alto+.5,LAD,rosado,tejaNSF)
 if(!n)return
 const f=k.borde(...pares(p)[dz?2:1]);for(let j=0;j<6;j++)for(let i=0;i<5-j%2;i++)f.franja(.6+i*.36+(j%2)*.18,.76+i*.36+(j%2)*.18,y+4+j*.3,.16,'solid','#5a3527',.02)
 for(const h of [5.4,8]){
  const a=[x+dx*1.8+dz*.8,z+dz*1.8+dx*.8],b=[x+dx*1.8-dz*.8,z+dz*1.8-dx*.8],c=[b[0]+dx*5,b[1]+dz*5],d=[a[0]+dx*5,a[1]+dz*5]
  let q=[a,b,c,d];const A=q.reduce((s,v,i)=>s+v[0]*q[(i+1)%4][1]-q[(i+1)%4][0]*v[1],0);if(A<0)q=q.reverse()
  k.piso(q,y+h,'solid','#77766c',true);k.piso(q,y+h+2.5,'glass','#8fa39c')
  for(const e of pares(q)){const g=k.borde(...e);if(g.L<3)continue;g.franja(0,g.L,y+h,.95,'solid','#4f6a5e');g.franja(0,g.L,y+h+.95,1.55,'glass','#86a097')}
 }
}
function* nuevaSantaFe(k,n,m){
 for(const [i,barra] of m.barras.entries())yield* barraNSF(k,n,barra,i)
 for(const t of m.torres)torreNSF(k,n,t)
 yield
 // Patios de pasto con senderos de ladrillo en cruz.
 if(n)for(const [x0,z0,x1,z1] of m.patios){
  const s=n===2?10:5,cx=(x0+x1)/2,cz=(z0+z1)/2
  k.manto([[x0,z0],[x1,z0],[x1,z1],[x0,z1]],[s,s],.2,'grass',['#83a26d','#7d9c68'])
  for(const [a,b] of [[[x0,z0],[x1,z1]],[[x1,z0],[x0,z1]]]){const f=k.borde(a,b),q=(u,v)=>{const p=f.P(u,0,v);return [p[0],p[2]]};k.manto([q(1,.8),q(f.L-1,.8),q(f.L-1,-.8),q(1,-.8)],[s+4,1],.3,'pavers',['#a9674e','#a16049'])}
  if(n===2)for(let i=0;i<7;i++){const x=cx+(x1-x0)*.4*cos(i*.9+x0),z=cz+(z1-z0)*.4*sin(i*.9+x0);k.mata(x,z,k.altura(x,z)+.1,1.3+.8*suerte(x0,i))}
  yield
 }
}

// --- Conjunto El Polo -------------------------------------------------------
const ocrePolo='#b26d49',ocreSombra='#9c5b3c',concretoPolo='#8f897d',ALTO=2.6
function costadoPolo(k,n,a,c,tipo,y0){
 const f=k.borde(a,c),{L}=f,yt=y0+4*ALTO+.1,suelo=min(k.altura(...a),k.altura(...c))-.5,filas=[]
 const m=max(1,Math.round(L/6.7)),vanos=(p,q)=>Array.from({length:m},(_,i)=>[L*i/m+p,L*(i+1)/m-q])
 if(tipo==='c'){
  filas.push([y0+.08,2.25,vanos(.28,.28),'solid','#2c2623',.45])
  for(const s of [1,2])filas.push([y0+s*ALTO+1,1.2,vanos(.2,.2),'glass',s===1?'#59636a':'#6e767a',.28])
  filas.push([y0+3*ALTO+.85,1.4,vanos(.12,.12),'glass','#667077',.2])
 }else if(tipo==='j'){
  filas.push([y0+.75,1.3,vanos(.9,L/m-2.5),'glass','#59636a',.2],[y0+ALTO+.7,1.6,vanos(.9,1.1),'glass','#667077',.25],[y0+2*ALTO+1,1.15,vanos(.5,.5),'glass','#59636a',.2],[y0+3*ALTO+.9,1.3,vanos(.2,.2),'glass','#6e767a',.2])
 }else if(tipo==='m')for(const s of [1,2])filas.push([y0+s*ALTO+.95,1.25,[[L*.4,L*.4+1.1],[L*.4+1.35,L*.4+2.4]],'glass','#59636a',.2])
 k.muro(f,suelo,yt,ocrePolo,filas,ocreSombra)
 // Alero de concreto que remata la cinta del último piso.
 f.franja(-.12,L+.12,yt,.34,'solid',concretoPolo,.16)
 k.cara('solid',concretoPolo,[f.P(-.12,yt+.34,-.2),f.P(L+.12,yt+.34,-.2),f.P(L+.12,yt+.34,.16),f.P(-.12,yt+.34,.16)])
 if(n<2)return
 if(tipo==='c'){
  for(const [u,w] of filas[0][2])for(let x=u+.22;x<w;x+=.3)f.franja(x,x+.09,y0+.1,2.2,'solid','#4b423c',-.42)
  for(const [y,h,v,,,p] of filas.slice(1))for(const [u,w] of v)for(let x=u+1.05;x<w-.4;x+=1.05)f.franja(x,x+.06,y,h,'solid','#c9c4b8',-p+.02)
 }else if(tipo==='j')f.franja(L/m-1.9,L/m-.9,y0+.05,2.1,'solid','#5a4030',.02)
}
function* conjuntoPolo(k,n){
 const {cuerpos,porCurva,tambores,balcones,plazas,matas}=polo,cota=[-866,566],y0=k.altura(...cota)+.15,y1=k.altura(-858,632)+.15
 for(const [i,[p,t]] of cuerpos.entries()){
  const y=i<porCurva?y0:y1
  for(const [j,e] of pares(p).entries())costadoPolo(k,n,...e,t[j],y)
  k.piso(p,y+4*ALTO+.42,'solid','#625d57')
  if(n)k.prisma(escala(p,medio(p),.16),y+4*ALTO+.42,1.3,LAD,ocreSombra,'#6b655e')
  yield
 }
 // Tambores de ladrillo de las escaleras y balcones quebrados que llegan a ellos.
 for(const [i,[x,z,r]] of tambores.entries()){
  const y=i?y1:y0,q=ruedo([x,z],r,n===2?20:n?12:8);k.prisma(q,y-.6,4*ALTO+.2,LAD,ocrePolo,concretoPolo)
 }
 for(const [i,q] of balcones.entries())for(const s of [1,2,3]){
  if(s===3&&i!==0&&i!==2)continue
  balconPolo(k,n,q,(i<2?y0:y1)+s*ALTO-.05)
 }
 yield
 if(!n)return
 for(const q of plazas){
  const m=n===2?[4,8]:[2,4];k.manto(q,m,.17,'cement',['#aaa598','#a29d91'])
  if(n===2)for(const t of [.2,.4,.6,.8]){
   const a=mezcla(q[0],q[3],t),c=mezcla(q[1],q[2],t),w=.26/hypot(q[3][0]-q[0][0],q[3][1]-q[0][1]),d=mezcla(q[1],q[2],t+w),e=mezcla(q[0],q[3],t+w)
   k.manto([a,c,d,e],[5,1],.2,'pavers',['#a05a40'])
  }
 }
 for(const [i,q] of matas.entries()){const y=k.altura(...q);k.prisma(ruedo(q,.95,n===2?10:6),y-.2,.5,LAD,ocreSombra,'#4d3b2c');k.mata(...q,y+.25,2+.8*suerte(i,6))}
}
// Balcón corrido de antepecho macizo: losa de concreto con canto, muro de ladrillo por fuera y por dentro.
function balconPolo(k,n,p,y){
 for(let i=1;i<p.length-1;i++){
  const f=k.borde(p[i-1],p[i]);f.franja(0,f.L,y-.22,.24,'solid',concretoPolo,.01);f.franja(0,f.L,y+.02,1.05,LAD,ocrePolo)
  if(n===2){const g=k.borde(p[i],p[i-1]);g.franja(0,g.L,y,1.07,LAD,ocreSombra,.2);k.cara('solid','#b8785a',[g.P(0,y+1.07,0),g.P(g.L,y+1.07,0),g.P(g.L,y+1.07,.2),g.P(0,y+1.07,.2)])}
 }
 k.piso(p,y-.22,'solid','#9d968a',true);k.piso(p,n?y:y+1.07,'solid','#8d7f70')
}

// --- Sociedad Colombiana de Arquitectos -------------------------------------
const miel='#b5744f',mielSombra='#9c6041'
function* torreArquitectos(k,n){
 const {torre:q,pisos,plataforma}=sca,Hs=2.95,y0=k.altura(...sca.suelo)+.2,yt=y0+pisos*Hs,corte=2.35,hondo=.95
 const lados=pares(q).map(([a,c])=>k.borde(a,c)),en=(f,u,v)=>{const p=f.P(u,0,v);return [p[0],p[2]]}
 // Contorno: un machón de ladrillo en el centro de cada lado y la esquina hundida, donde van las ventanas.
 const planta=[],tipos=[]
 for(const [i,f] of lados.entries()){
  const g=lados[(i+3)%4],o=en(f,0,-hondo),c=[o[0]-g.normal[0]*hondo,o[1]-g.normal[1]*hondo]
  planta.push(c,en(f,corte,-hondo),en(f,corte,0),en(f,f.L-corte,0),en(f,f.L-corte,-hondo));tipos.push('v','s',i===1?'c':'m','s','v')
 }
 for(const [i,e] of pares(planta).entries()){
  const f=k.borde(...e),{L}=f,t=tipos[i],suelo=min(...e.map(p=>k.altura(...p)))-.5
  f.franja(0,L,suelo,yt+.9-suelo,LAD,t==='m'&&i%2?'#ad6c49':miel)
  if(t==='s'||t==='m')continue
  for(let s=0;s<pisos;s++){
   const y=y0+s*Hs
   if(t==='c'){
    if(n===2)f.franja(.2,L-1.55,y+.92,1.5,'solid',marco,.02)
    f.franja(.25,L-1.6,y+.97,1.4,'glass',vidrios[s%5],n?.035:.06);if(n)f.franja(L-1.05,L-.35,y+1.1,1,'glass','#4d5860',.035)
    if(n===2)for(const u of [.42,.7])f.franja(L*u-.02,L*u+.02,y+.97,1.4,'solid',marco,.045)
    continue
   }
   f.franja(0,L,y+1.05,1.35,'glass',s%3?'#59666e':'#6c7678',n?.03:.06)
  }
 }
 yield
 // Antepechos en punta de las ventanas de esquina, uno por piso.
 if(n)for(let i=0;i<4;i++){
  const c=planta[i*5],a=planta[(i*5+19)%20],b=planta[i*5+1],m=medio(planta),d=hypot(c[0]-m[0],c[1]-m[1]),p=[c[0]+(c[0]-m[0])/d*.8,c[1]+(c[1]-m[1])/d*.8]
  for(let s=0;s<pisos;s++){
   const y=y0+s*Hs
   for(const [u,v] of [[a,p],[p,b]]){const f=k.borde(u,v);f.franja(0,f.L,y-.3,1.32,LAD,miel)}
   if(n===2){k.piso([a,p,b,c],y-.3,'solid','#8c6a55',true);k.piso([a,p,b,c],y+1.02,'solid','#a56b4c')}
  }
  yield
 }
 k.piso(planta,yt,'solid','#7d5342')
 // Machones que siguen por encima de la cubierta, con el remate inclinado, y el cuarto de máquinas.
 for(const [i,f] of lados.entries()){
  const p=[en(f,corte,0),en(f,f.L-corte,0),en(f,f.L-corte,-1.5),en(f,corte,-1.5)],alto=[2.9,3.7,2.5,3.3][i]
  k.prisma(p,yt,alto,LAD,miel,mielSombra)
 }
 k.prisma(escala(q,medio(q),.42),yt,3.4,LAD,mielSombra,'#6f4a3a')
 yield
 // Plataforma: se hunde en la pendiente hacia la Séptima, con terraza de baldosa y jardineras.
 for(const [i,p] of plataforma.entries()){
  const y=y0+(i?2.6:3.4)
  for(const e of pares(p)){
   const f=k.borde(...e),g=min(...e.map(v=>k.altura(...v)))-.5;f.franja(0,f.L,g,y+1-g,LAD,i?'#a9694a':miel)
   if(f.L>3&&y-g>2.9)f.franja(f.L*.2,f.L*.8,y-1.9,1.2,'glass','#4d5860',n?.03:.06)
  }
  k.piso(p,y,'solid',baldosa);if(n)k.pretil(p,y,1,mielSombra)
  if(n===2){const c=medio(p);for(let j=0;j<4;j++)k.mata(c[0]+1.6*cos(j*1.6),c[1]+1.9*sin(j*1.6),y,1.1)}
 }
}

// --- Centro Cultural Gabriel García Márquez ---------------------------------
const dorado='#c69a70',doradoSombra='#ae845d',concretoGM='#cdc8bb',concretoSombra='#aaa497',losetaGM='#b57f68',G=PI/180
const enRueda=(o,r,g)=>[o[0]+r*cos(g*G),o[1]+r*sin(g*G)]
const arco=(o,r,a,b,k)=>Array.from({length:k+1},(_,i)=>enRueda(o,r,a+(b-a)*i/k))
function plantasGM(k=20){
 const {c1,R1,boca,lote}=garciaMarquez
 // Cuerpo bajo: lindero de norte a sur y de vuelta por el arco de la plaza, que queda abierta hacia la esquina.
 const cuerpo=[...lote,...arco(c1,R1,boca[0],-126,k)]
 const carrera=[[1890.3,8880.2],[1907,8881],...arco(c1,R1+.9,242,188,8),[1896.3,8904],[1888.6,8903.5]]
 return {cuerpo,carrera}
}
// Anillo de concreto entre dos radios: canto interior, canto exterior, cielo raso y piso.
function anilloGM(k,o,r,R,a,b,y,h,pasos,arriba){
 const A=arco(o,r,a,b,pasos),B=arco(o,R,a,b,pasos)
 for(let i=0;i<pasos;i++){
  const f=k.borde(A[i+1],A[i]),g=k.borde(B[i],B[i+1]);f.franja(0,f.L,y,h,'solid',i%2?concretoGM:'#c8c2b4');g.franja(0,g.L,y,h,'solid',concretoGM)
  const q=[B[i],B[i+1],A[i+1],A[i]]
  k.cara('solid',concretoSombra,q.map(([x,z])=>[x,y,z]));k.cara('solid',arriba,q.reverse().map(([x,z])=>[x,y+h,z]))
 }
}
function columna(k,n,q,y0,y1,r){for(const e of pares(ruedo(q,r,n===2?8:5))){const f=k.borde(...e);f.franja(0,f.L,y0,y1-y0,'solid',concretoGM)}}
function* centroGM(k,n){
 const {c1,c2,r1,R1,r2,boca,anexo,torre,tambor,proa,plaza}=garciaMarquez,K=n===2?48:n?28:16
 const yP=k.altura(...c1)+.12,T1=yP+4.3,T2=T1+3.1,yR=T1+7.6,{cuerpo,carrera}=plantasGM(n===2?30:n?18:10),dintel=1.15
 // Cuerpo bajo: vidrio entre columnas y viga corrida de concreto; medianeras de ladrillo.
 for(const [i,e] of pares(cuerpo).entries()){
  const f=k.borde(...e),{L}=f,suelo=min(...e.map(q=>k.altura(...q)))-.4,calle=i===6,patio=i>7
  if(calle||patio){
   if(!patio)f.franja(0,L,suelo,1.1,'solid',concretoSombra)
   f.franja(0,L,suelo,T1-dintel-suelo,'glass',patio?'#4a4f50':'#525c5e');f.franja(0,L,T1-dintel,dintel+.25,'solid',concretoGM,.02)
   if(n&&!patio)for(let u=0;u<=L;u+=n===2?1.9:5.7)f.franja(max(0,u-.05),min(L,u+.05),suelo,T1-dintel-suelo,'solid','#8e8f88',.03)
   if(n===2&&patio){f.franja(0,.06,suelo,T1-dintel-suelo,'solid','#8e8f88',.02);f.franja(0,L,yP+1,.12,'solid','#a5482c',.03)}
  }else{f.franja(0,L,suelo,T1+.9-suelo,LAD,dorado);k.celosia(f,T1+.5)}
  if(i%8===7)yield
 }
 // Terraza de ladrillo con el hueco del segundo patio.
 k.piso(cuerpo,T1,'solid',losetaGM,false,[arco(c2,r2,0,360-360/(K/2),K/2-1)])
 yield
 // Patio grande: anillo caminable sobre columnas y vigas, barandas y cubierta delgada en el segundo nivel.
 anilloGM(k,c1,r1,R1,0,360,T1-dintel,dintel+.12,K,losetaGM)
 if(n)for(let g=8;g<360;g+=24)columna(k,n,enRueda(c1,r1+.75,g),yP-.6,T1-dintel,.32)
 anilloGM(k,c1,14.7,R1+.1,-116,186,T2-.4,.42,n===2?40:n?24:12,'#b7b2a5')
 anilloGM(k,c2,13.3,15.6,-172,-28,T2-.42,.42,n===2?24:n?14:7,'#b7b2a5')
 yield
 if(n){
  for(const [o,r,a,b] of [[c1,14.95,-112,184],[c2,13.55,-168,-30]])for(let g=a;g<=b;g+=n===2?11:22){const q=enRueda(o,r,g);for(const e of pares(ruedo(q,.07,4))){const f=k.borde(...e);f.franja(0,f.L,T1,T2-.4-T1,'solid','#b3aea3')}}
  const baranda=(o,r,a,b,m,y)=>{const A=arco(o,r,a,b,m);for(let i=0;i<m;i++)for(const h of n===2?[.45,.95]:[.95])for(const e of [[A[i],A[i+1]],[A[i+1],A[i]]]){const f=k.borde(...e);f.franja(0,f.L,y+h,.055,'solid','#d6d2c6')}}
  baranda(c1,r1+.15,0,360,K,T1+.1);baranda(c2,8.95,0,360,n===2?32:16,T1+.3)
 }
 // Segundo patio: espejo de agua, vidriera, viga y jardinera de flores.
 k.piso(ruedo(c2,r2-.6,n===2?32:12),yP+.12,'glass','#4c8079')
 for(const [r,m,c,y,h] of [[8.35,'glass','#42494a',yP-.6,T1-dintel-yP+.6],[r2,'solid',concretoGM,T1-dintel,dintel+.55]]){
  const A=arco(c2,r,0,360,K/2);for(let i=0;i<K/2;i++){const f=k.borde(A[i+1],A[i]);f.franja(0,f.L,y,h,m,c)
   if(n===2&&m==='glass'){f.franja(0,.07,y,h,'solid','#8e8f88',.02);f.franja(0,f.L,yP+1,.12,'solid','#a5482c',.03)}}
 }
 if(n){
  anilloGM(k,c2,r2,8.9,0,360,T1-.05,.5,K/2,'#5a4a36')
  if(n===2)for(let g=0;g<360;g+=17)k.mata(...enRueda(c2,8.2,g),T1+.42,.75+.45*suerte(g,2))
  for(let g=10;g<360;g+=45)columna(k,n,enRueda(c2,r2+.45,g),yP-.6,T1-dintel,.27)
 }
 yield
 // Cuerpo de la Carrera 6: fajas de ladrillo y de vidrio, con la curva de la plaza.
 const pisos=[[yP+.3,3],[T1+.7,2.1],[T1+4.4,2.2]]
 for(const [i,e] of pares(carrera).entries()){
  const f=k.borde(...e),{L}=f,suelo=min(...e.map(q=>k.altura(...q)))-.4,curva=i>1&&i<10,frente=i===carrera.length-1
  f.franja(0,L,suelo,yR+.7-suelo,LAD,dorado)
  if(curva||frente)for(const [y,h] of pisos){
   const a=frente?L*.16:0;f.franja(a,L-(frente?.8:0),y,h,'glass','#535c5e',.05)
   if(n===2)for(let u=a+.02;u<L-.1;u+=frente?2:L)f.franja(u,u+.07,y,h,'solid','#a9a498',.07)
  }
  if(curva)f.franja(0,L,yR+.1,.7,'solid',concretoGM,.3);k.celosia(f,yR+.35)
 }
 k.piso(carrera,yR,'solid','#a49f94');if(n)k.pretil(carrera,yR,.7,doradoSombra)
 k.prisma(ruedo(tambor,tambor[2],n===2?20:n?12:8),yP-1.2,yR+2-yP,LAD,dorado,'#8d8579')
 yield
 // Volúmenes de ladrillo del norte y del oriente, y la proa curva de la esquina de la Calle 11.
 for(const [p,h] of [[anexo,3.6],[torre,5.9]]){
  k.prisma(p,p===anexo?yP-.5:T1,p===anexo?T1+h-yP+.5:h,LAD,dorado,'#8f8a7f')
  if(n)for(const e of pares(p)){const f=k.borde(...e);k.celosia(f,T1+h-.5);if(f.L>4)f.franja(f.L*.3,f.L*.3+1.5,T1+1,1.6,'glass','#535c5e',.04)}
 }
 {const o=[...arco(c2,15.7,38,-34,n===2?14:7),[1963.4,8885.6],[1962.2,8909]]
  for(const [i,e] of pares(o).entries()){const f=k.borde(...e);f.franja(0,f.L,T1,T2-T1+.1,i<o.length-3?'glass':LAD,i<o.length-3?'#555e60':dorado);f.franja(0,f.L,T2-.35,.7,'solid',concretoGM,.05)}
  k.piso(o,T2+.2,'solid','#a49f94')}
 {const o=[...arco(proa,proa[2],268,92,n===2?18:8)],p=[...o.slice().reverse()]
  const s=p.reduce((t,v,i)=>t+v[0]*p[(i+1)%p.length][1]-p[(i+1)%p.length][0]*v[1],0)>0?p:o
  k.prisma(s,yP-.5,T1+4-yP+.5,LAD,dorado,'#8f8a7f');if(n)for(const e of pares(s)){const f=k.borde(...e);if(f.L<4)k.celosia(f,T1+3.5)}}
 // Marquesina recta entre los dos anillos y la esquina.
 {const a=[1931.2,8903.6],b=[1955.4,8909],f=k.borde(a,b),q=(u,v)=>{const p=f.P(u,0,v);return [p[0],p[2]]},p=[q(0,0),q(f.L,0),q(f.L,-3),q(0,-3)]
  k.prisma(p,T2-.4,.42,'solid',concretoGM,'#b7b2a5');k.piso(p,T2-.4,'solid',concretoSombra,true)
  if(n)for(let u=1;u<f.L;u+=n===2?2.9:5.8)columna(k,1,q(u,-.3),T1,T2-.4,.08)}
 yield
 // Plaza de ladrillo del patio grande y de la esquina.
 if(!n)return
 const radios=[0,4.4,8.7,r1,R1],m=n===2?36:18
 for(let j=1;j<5;j++)for(let i=0;i<m;i++){
  const a=360*i/m,c=360*(i+1)/m,q=[enRueda(c1,radios[j-1],a),enRueda(c1,radios[j-1],c),enRueda(c1,radios[j],c),enRueda(c1,radios[j],a)].map(([x,z])=>[x,k.altura(x,z)+.2,z])
  k.cara('pavers',(i+j)%2?'#b9836b':'#b27a62',j===1?[q[0],q[2],q[3]]:q,j===1?[0,0,.6,1.4,0,1.4]:[0,0,.8,0,.8,1.4,0,1.4])
 }
 k.manto(plaza,[4,3],.2,'pavers',['#b9836b','#b27a62'])
 if(n===2)for(const [g,r] of [[200,15.2],[212,15.4],[232,15],[318,15.2],[330,15.5],[20,15],[33,15.3]]){const q=enRueda(c1,r,g);k.prisma(ruedo(q,.42,8),T1+.1,.85,'solid','#c9bfa8','#4d3b2c');k.mata(...q,T1+.95,1.25)}
}

// --- Biblioteca Virgilio Barco ----------------------------------------------
const cobrizo='#b9744f',cobrizoSombra='#a0603f',gravilla='#a08a76'
// Faldón anular inclinado de vidrio entre dos radios y dos alturas, con sus costillas claras.
function faldonAnular(k,n,o,r0,y0,r1,y1,a,b,m,c){
 const A=arco(o,r0,a,b,m),B=arco(o,r1,a,b,m)
 for(let i=0;i<m;i++){
  k.cara('glass',c,[[A[i+1],y0],[A[i],y0],[B[i],y1],[B[i+1],y1]].map(([[x,z],y])=>[x,y,z]))
  if(n<2)continue
  const [dx,dz]=k.borde(A[i],A[i+1]).normal,g=([x,z],y)=>[x+dx*.06,y+.03,z+dz*.06]
  k.cara('solid',costilla,[g(mezcla(A[i],A[i+1],.05),y0),g(A[i],y0),g(B[i],y1),g(mezcla(B[i],B[i+1],.05),y1)])
 }
}
const costilla='#d3cfc4'
function* bibliotecaBarco(k,n,mats){
 const {c,R,arco:[a0,a1],vanos,infantil,teatro,sala,torreon,auditorio,vestibulo,estanque,andador}=barco
 const y=k.altura(...c)+.2,m=n===2?vanos*2:vanos,paso=(a1-a0)/vanos,P=(r,g)=>enRueda(c,r,g),h1=4.7,h2=7.4
 // Primer piso: tambor de ladrillo con vanos cuadrados y hondos. Segundo: pórtico abierto con la vidriera atrás.
 for(let i=0;i<vanos;i++){
  const f=k.borde(P(R,a0+paso*i),P(R,a0+paso*(i+1))),u=f.L/2-1.3,g=a0+paso*(i+.5),e=1.35
  k.muro(f,y-1.4,y+h1,cobrizo,[[y+.35,2.75,[[u,u+2.6]],'glass','#3c4446',.7]],cobrizoSombra);k.celosia(f,y+3.7,.16)
  if(n)k.prisma([P(R-.2,g-e),P(R-.2,g+e),P(R-1.5,g+e),P(R-1.5,g-e)],y+h1,h2-h1,LAD,cobrizo,cobrizoSombra)
  if(i%6===5)yield
 }
 anilloGM(k,c,37.2,R,a0,a1,y+h1-.35,.4,m,'#a8715a')
 anilloGM(k,c,R-1.7,R+.15,a0,a1,y+h2,.75,m,'#bd9a80')
 {const A=arco(c,37.2,a0,a1,m);for(let i=0;i<m;i++){const f=k.borde(A[i],A[i+1]);f.franja(0,f.L,y+h1,h2-h1+.9,'glass','#4d585b');if(n===2)for(const u of [0,.5])f.franja(f.L*u,f.L*u+.09,y+h1,h2-h1+.9,'solid','#7b5a45',.03)}}
 // Vigas radiales de la pérgola.
 if(n)for(let i=0;i<=vanos;i+=n===2?1:2){const g=a0+paso*i;k.prisma([P(R-1.6,g-.25),P(R-1.6,g+.25),P(37.1,g+.29),P(37.1,g-.29)],y+h2+.1,.55,'solid','#b98a6c')}
 yield
 // Corona: faldón de vidrio, cornisa clara de concreto, terraza de gravilla y linterna que se abre hacia afuera.
 faldonAnular(k,n,c,37.4,y+8.1,34.6,y+10,a0,a1,m,'#6d7a7b')
 anilloGM(k,c,31.8,35.2,a0,a1,y+9.95,.6,m,'#d5d1c5')
 anilloGM(k,c,21,31.8,a0,a1,y+9.6,.45,m,gravilla)
 faldonAnular(k,n,c,23.6,y+10,26.2,y+12.4,a0,a1,m,'#59656a')
 anilloGM(k,c,16.6,26.8,a0,a1,y+12.35,.42,m,'#c9c4b6')
 anilloGM(k,c,8.6,16.6,a0,a1+40,y+8.4,.5,m,gravilla)
 // Cara de adentro de la linterna, sobre la terraza del vestíbulo.
 {const A=arco(c,16.6,a0,a1,m);for(let i=0;i<m;i++){const f=k.borde(A[i+1],A[i]);f.franja(0,f.L,y+8.8,3.6,'glass','#6d7a7b')}}
 // Testeros radiales de ladrillo donde se corta la espiral.
 for(const [g,s] of [[a0,1],[a1,-1]])for(const [r0,r1,alto,co] of [[8.6,R,h1,cobrizoSombra],[8.6,37.2,8.4,cobrizo],[16.6,34.8,10.3,cobrizo],[16.6,25,12.4,cobrizo]]){
  const A=P(r0,g),B=P(r1,g),f=s>0?k.borde(A,B):k.borde(B,A);f.franja(0,f.L,y-1.2,alto+1.2,LAD,co)
 }
 yield
 // Vestíbulo circular con lucernario y muro que cierra la espiral hacia los patios.
 {const K=n===2?28:14,A=arco(c,8.6,0,360,K);for(let i=1;i<A.length;i++){const f=k.borde(A[i-1],A[i]);f.franja(0,f.L,y-.4,1.2,LAD,cobrizo);f.franja(0,f.L,y+.8,6.2,'glass','#59666a');f.franja(0,f.L,y+7,1.9,LAD,cobrizo);if(n===2)f.franja(0,.12,y+.8,6.2,'solid','#7b5a45',.03)}
  anilloGM(k,c,4.6,8.9,0,360,y+8.3,.6,K,'#b09a84');k.piso(ruedo(c,4.6,n===2?20:10),y+8.7,'glass','#8f9f9f')}
 // Sala infantil: tambor escalonado del oriente.
 {const [x,z,r,g0,g1]=infantil,o=[x,z],K=n===2?20:10,A=arco(o,r,g0,g1,K)
  for(let i=1;i<A.length;i++){const f=k.borde(A[i-1],A[i]);f.franja(0,f.L,y-1.4,7.4,LAD,cobrizo);if(n&&i%3===1)f.franja(f.L*.1,f.L*.9,y+1,2,'glass','#4a5558',.04);k.celosia(f,y+5.2,.16)}
  anilloGM(k,o,3,r,g0,g1,y+5.3,.25,K,'#a8715a');anilloGM(k,o,8.2,10.6,g0,g1,y+5.4,1,K,gravilla);anilloGM(k,o,3.2,6,g0,g1,y+5.4,2.1,K,'#b09a84')}
 yield
 // Teatro al aire libre: gradería en abanico que mira al agua.
 {const [x,z,r0,r1,g0,g1]=teatro,o=[x,z],T=5,K=n===2?16:8
  for(let j=0;j<T;j++){
   const h=.7+j*.95,A=arco(o,r0+(r1-r0)*j/T,g0,g1,K),B=arco(o,r0+(r1-r0)*(j+1)/T,g0,g1,K)
   for(let i=0;i<K;i++){k.cara('pavers',i%2?'#b0745c':'#a96c54',[A[i],A[i+1],B[i+1],B[i]].map(([X,Z])=>[X,y+h,Z]));const e=k.borde(A[i+1],A[i]);e.franja(0,e.L,y+h-.95,.95,LAD,cobrizoSombra)}
   // Costados escalonados.
   for(const g of [g0,g1]){const C=enRueda(o,r0+(r1-r0)*j/T,g),D=enRueda(o,r0+(r1-r0)*(j+1)/T,g),e=g===g1?k.borde(D,C):k.borde(C,D);e.franja(0,e.L,y-1.2,h+1.2,LAD,cobrizo)}
  }
  const B=arco(o,r1,g0,g1,K);for(let i=0;i<K;i++){const e=k.borde(B[i],B[i+1]),d=k.borde(B[i+1],B[i]);e.franja(0,e.L,y-1.4,6.9,LAD,cobrizo);if(n)d.franja(0,d.L,y+4.4,1.1,LAD,cobrizoSombra,.1)}}
 yield
 // Alas del sur: vestíbulo, sala de exposiciones con torreón y auditorio de cubierta inclinada.
 for(const [p,h] of [[vestibulo,5.6],[sala,6.4]]){
  for(const e of pares(p)){const f=k.borde(...e),cuantos=max(1,floor(f.L/5.2));k.muro(f,y-1.2,y+h+.6,cobrizo,f.L>8?[[y+.6,2.3,repartir(f.L,cuantos,2.6,1.2),'glass','#4a5558',.4]]:[],cobrizoSombra);k.celosia(f,y+h-.3,.16)}
  k.piso(p,y+h,'solid','#a26c55');if(n)k.pretil(p,y+h,.6,cobrizoSombra)
 }
 k.prisma(ruedo(torreon,torreon[2],n===2?22:10),y-1.2,9.6,LAD,cobrizo,gravilla)
 if(n)for(const u of [-2541.5,-2536.5]){
  const [q0,q1,q2,q3]=[[u,3814],[u+3,3814],[u+3.6,3838],[u+.6,3838]],a=mezcla(q0,q1,.5),b=mezcla(q3,q2,.5),V=(...z)=>z.map(([[x,o],t])=>[x,y+6.5+t,o])
  k.cara('glass','#8fa0a0',V([q0,0],[q3,0],[b,1.4],[a,1.4]));k.cara('glass','#8fa0a0',V([q2,0],[q1,0],[a,1.4],[b,1.4]))
  k.cara('solid','#8f8a80',V([q1,0],[q0,0],[a,1.4]));k.cara('solid','#8f8a80',V([q3,0],[q2,0],[b,1.4]))
 }
 {const alto=[5.6,5.6,12.2,12.2],base=y-1.2
  for(const [i,[a,b]] of pares(auditorio).entries()){
   const f=k.borde(a,b),h0=alto[i],hb=alto[(i+1)%4]
   k.cara(LAD,i===2?cobrizo:'#b26d49',[f.P(f.L,base,0),f.P(0,base,0),f.P(0,y+h0,0),f.P(f.L,y+hb,0)],[f.L/3,0,0,0,0,(h0+1.2)/3,f.L/3,(hb+1.2)/3])
   if(i===2&&n){f.franja(f.L*.16,f.L*.38,y+7.4,2.9,'glass','#4a5558',.05);f.franja(f.L*.1,f.L*.9,y+.3,2.3,'glass','#4a5558',.05)}
   if(i===1&&n)f.franja(f.L*.55,f.L*.85,y+3,1.4,'glass','#4a5558',.05)
  }
  k.cara('solid','#a26c55',auditorio.map(([x,z],i)=>[x,y+alto[i],z]).reverse())}
 yield
 // Estanque entre las alas y andador de ladrillo hasta la entrada.
 for(const e of pares(estanque)){const f=k.borde(...e),g=k.borde(e[1],e[0]);f.franja(0,f.L,y-.9,1.25,LAD,cobrizo);if(n)g.franja(0,g.L,y-.1,.45,LAD,cobrizoSombra,.3)}
 k.piso(estanque,y+.12,mats?.estanque?'estanque':'glass',mats?.estanque?'#ffffff':'#55706c')
 if(n)k.manto(andador,[2,n===2?14:7],.24,'pavers',['#b57b63','#ad735b'])
}

// Los árboles del censo y los suelos que caerían sobre la escalinata.
const enEscalinata=(x,z)=>escalinata.eje.some((b,i)=>{
 if(!i)return false
 const a=escalinata.eje[i-1],u=b[0]-a[0],w=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*w)/(u*u+w*w)))
 return hypot(x-a[0]-u*t,z-a[1]-w*t)<escalinata.semi+.9
})
export function arboladoOnce(id,d){
 if(!sitios[id])return
 const enPredio=(x,z)=>{const {centro:[a,c],giro:g}=archivo,u=x-a,v=z-c,e=u*cos(g)+v*sin(g),n=u*sin(g)-v*cos(g);return abs(e)<28&&n>-88&&n<28}
 d[3]=d[3].filter(([x,z])=>!enEscalinata(x,z)&&!enPredio(x,z))
 // Palmas de las materas del Archivo (especie 6 de arborizacion.js).
 if(id==='7_37')for(const [i,p] of archivo.palmas.entries())d[3].push([...enArchivo(p),6+1.6*suerte(i,5),6])
 if(id===posgrados.celda)for(const [x,y,h,t] of posgrados.arboles)d[3].push([...posgrados.plano([x,y]),h,t])
 if(id===pinos.celda)for(const [s,e,h] of pinos.arboles)d[3].push([...enPinos(s,e),h,7])
 if(id!=='7_28')return
 // El sendero OSM y el borde del bosque quedaban encima de los peldaños: el sendero sigue sólo en el mapa y el bosque
 // empieza después del muro sur.
 for(const z of d[2]){
  if(z[0]===6&&z[1].every(([x,y])=>x>1765&&enEscalinata(max(1769.4,min(1838.5,x)),y)||x>1838&&abs(y-7159)<1))z[2]='mapa'
  // El sendero del parque termina en la abertura del muro.
  if(z[0]===6)for(const q of z[1])if(hypot(q[0]-escalinata.sendero[0],q[1]-escalinata.sendero[1])<.2){q[0]+=1.2;q[1]+=3.35}
  if(z[0]===2)for(const q of z[1])for(const [x,y] of [[1840.2,7160.5],[1769.3,7178]])if(hypot(q[0]-x,q[1]-y)<.2){q[0]+=.8;q[1]+=3.2}
 }
}
// Choque: el Archivo deja entrar al patio redondo por el pasadizo de la ochava.
export function huellasCentro(id){
 // La plaza redonda se recorre por debajo del anillo; chocan los cuerpos y no el aire.
 if(id===garciaMarquez.id){const {cuerpo,carrera}=plantasGM(16);return [cuerpo,carrera,ruedo(garciaMarquez.tambor,garciaMarquez.tambor[2],8)]}
 if(id===pinos.id)return huellasPinos()
 if(id===posgrados.id)return huellasPosgrados()
 if(id===sca.id)return [sca.torre,...sca.plataforma]
 const hilera=polo.ids.indexOf(id)
 if(hilera>=0)return [...polo.cuerpos.filter((_,i)=>i<polo.porCurva===!hilera).map(c=>c[0]),ruedo(polo.tambores[hilera],polo.tambores[hilera][2],8)]
 const manzana=santaFe.find(m=>m.id===id)
 // Barras y torres: los patios quedan abiertos.
 if(manzana)return [...manzana.barras.map(plantaBarra),...manzana.torres.map(([x,z])=>[[x-1.9,z-1.9],[x+1.9,z-1.9],[x+1.9,z+1.9],[x-1.9,z+1.9]])]
 if(!archivo.ids.includes(id))return null
 return id===archivo.norteId?[plantaNorte(20).anillo]:id===archivo.surId?[archivo.sur.map(enArchivo),archivo.enlace.map(enArchivo)]:[]
}
// Muros bajos de la escalinata y brocal de la fuente.
export function murosInstitucionales(id,poner){
 if(id==='7_37')for(const p of archivo.palmas)poner(...enArchivo(p),1.7,1.7,0)
 if(id===polo.celda)for(const p of polo.matas)poner(...p,1.6,1.6,0)
 if(id===museo.celda)for(const p of museo.materas)poner(...p,.7,.7,0)
 // Columnas bajo el anillo de la plaza redonda.
 if(id===garciaMarquez.celda)for(let g=8;g<360;g+=24)poner(...enRueda(garciaMarquez.c1,garciaMarquez.r1+.75,g),.6,.6,0)
 if(id!=='7_28')return
 const {eje,semi}=escalinata
 for(let i=1;i<eje.length;i++){
  const [a,b]=[eje[i-1],eje[i]],L=hypot(b[0]-a[0],b[1]-a[1]),dx=(b[1]-a[1])/L,dz=(a[0]-b[0])/L
  for(const [s,u,v] of tramosMuro(i,L)){const m=mezcla(a,b,(u+v)/2/L);poner(m[0]+dx*s*(semi+.25),m[1]+dz*s*(semi+.25),v-u,.5,Math.atan2(b[1]-a[1],b[0]-a[0]))}
 }
 for(let i=0;i<4;i++)poner(...parqueC.patio,8,3.4,i*PI/4)
}

export function* dibujar(b,t,n,d,altura,T,mats){
 if(!sitios[t.id]&&t.id!==barco.celda)return
 const k=herramientas(b,T,altura,n)
 if(t.id==='7_28'){
  yield* torreA(k,n)
  yield* torreEscalonada(k,n,parqueC)
  yield* torreEscalonada(k,n,parqueB)
  yield* patioC(k,n)
  if(n)yield* gradas(k,n)
 }
 if(t.id==='7_37')yield* archivoNacion(k,n)
 if(t.id===polo.celda)yield* conjuntoPolo(k,n)
 if(t.id===garciaMarquez.celda)yield* centroGM(k,n)
 if(t.id===barco.celda)yield* bibliotecaBarco(k,n,mats)
 if(t.id===sca.celda)yield* torreArquitectos(k,n)
 if(t.id===museo.celda)yield* edificioMuseo(k,n)
 if(t.id===posgrados.celda)yield* edificioPosgrados(k,n,mats)
 if(t.id===pinos.celda)yield* altoDeLosPinos(k,n)
 for(const m of santaFe)if(m.celda===t.id)yield* nuevaSantaFe(k,n,m)
}
