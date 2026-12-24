// Vía a La Calera, de la Transversal 5 al Alto de Patios: berma pavimentada, bordillo o cuneta, defensa metálica del lado del barranco, muros de
// piedra en los cortes, doble línea amarilla, delineadores de curva, señales y postes con su cable. La calzada y el suelo son de la celda; qué va en
// cada lado lo decide source/laCalera/obra.mjs. Alturas sobre el terreno.
import {eje,lados,senales,postes} from './laCaleraDatos.js'
import {crear,sustituye} from './laCaleraSitios.js'
export {sustituye}
const {hypot,floor,min,max,atan2,PI}=Math,N=eje.length/2,X=k=>eje[2*k]/10,Z=k=>eje[2*k+1]/10,URBANO=175
const celda=(x,z)=>floor((x+128)/256)+'_'+floor((z+243)/256)
// Dirección en cada estación, la de la bisectriz.
const U=Array.from({length:N},(_,k)=>{const a=max(0,k-1),b=min(N-1,k+1),l=hypot(X(b)-X(a),Z(b)-Z(a));return [(X(b)-X(a))/l,(Z(b)-Z(a))/l]})
const punto=(k,o)=>[X(k)-U[k][1]*o,Z(k)+U[k][0]*o]
// Un tramo, sus señales y sus postes son de la celda donde cae su punto medio.
const tramos=new Map(),placas=new Map(),astas=new Map(),por=(m,id,v)=>{if(!m.has(id))m.set(id,[]);m.get(id).push(v)}
for(let k=68;k<N-1;k++)por(tramos,celda((X(k)+X(k+1))/2,(Z(k)+Z(k+1))/2),k)
for(const s of senales)por(placas,celda(...punto(s[0],s[1])),s)
postes.forEach((p,i)=>por(astas,celda(...punto(...p)),i))
// Peaje, miradores y restaurantes, en metros desde el arranque.
const Q=(s,o)=>{const k=max(0,min(N-2,floor(s/4))),f=s/4-k,A=punto(k,o),B=punto(k+1,o);return [A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f]}
const sitios=crear(Q,s=>{const k=min(N-2,floor(s/4));return atan2(U[k][1],U[k][0])})
export const celdasObra=[...new Set([...tramos.keys(),...placas.keys(),...astas.keys(),...sitios.celdas])]
const PLAZA=[1484,1524]
const muro=(i,k)=>parseInt(lados[i][2][k],36)/10
const BLANCO=0xd8d6cc,AMARILLO=0xd9a521,CONCRETO=0xaeb0ad,PIEDRA=0x9b958a,ZINC=0xb4babb
// La calzada es de losas de concreto y lleva raya amarilla: ciudad.js no le pinta la blanca del centro y la aclara.
const NOMBRES=/^(Transversal 5|Calle 91|Carrera 2|Calle 102|Carrera 1|Calle 101B|Carrera 1G Este|Carrera 2A Este|Calle 103|Diagonal 102A|Carrera 16 Este|Calle 102B|Vía Bogotá - La Calera)$/
export const viaPropia=(ancho,clase,nombre)=>clase===2&&ancho===400&&NOMBRES.test(nombre)?0xe2e1dc:clase===1&&ancho===150&&nombre==='Calle 102B'?0xcfcfcb:0
// Monte y no prado: el pasto oscuro, sin calvas de tierra (suelos.js).
export function arboladoOnce(id,d){d[0].tonoPasto??=0x5c8060}
export function dibujar(b,t,n,datos,altura){
 const lista=tramos.get(t.id)??[],paso=n===2?1:2
 sitios.dibujar(b,t,n,datos,altura)
 // Cara entre dos estaciones, de una distancia y altura a otra; mira hacia arriba o hacia la vía.
 const banda=(m,c,a,e,g,o0,y0,o1,y1,uv,Y0=y0,Y1=y1)=>{
  const A=punto(a,g*o0),B=punto(e,g*o0),C=punto(e,g*o1),D=punto(a,g*o1),p=[[A[0],y0,A[1]],[B[0],Y0,B[1]],[C[0],Y1,C[1]],[D[0],y1,D[1]]]
  if(n===2&&e>a&&uv&&(m==='road'||m==='paving'||m==='cement')){
   // En dos piezas: el pasto asomaba por encima de una de 4 m donde el suelo se curva.
   const M=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2],t=M(p[0],p[1]),w=M(p[3],p[2]),x=(uv[0]+uv[2])/2,cara=(q,r)=>b.face(m,g>0?[q[0],q[3],q[2],q[1]]:q,c,g>0?[r[0],r[1],r[6],r[7],r[4],r[5],r[2],r[3]]:r)
   cara([p[0],t,w,p[3]],[uv[0],uv[1],x,uv[3],x,uv[5],uv[6],uv[7]]);cara([t,p[1],p[2],w],[x,uv[1],uv[2],uv[3],uv[4],uv[5],x,uv[7]]);return
  }
  b.face(m,g>0?[p[0],p[3],p[2],p[1]]:p,c,uv&&(g>0?[uv[0],uv[1],uv[6],uv[7],uv[4],uv[5],uv[2],uv[3]]:uv))
 }
 // La raya va en piezas cortas: la calzada sigue el terreno cada 1,75 m y una pieza de 4 m se enterraba en los cambios de pendiente.
 const raya=(c,a,e,o0,o1)=>{
  const A=punto(a,o0),B=punto(e,o0),C=punto(e,o1),D=punto(a,o1),m=n===2?3:4,q=(p,r,f)=>[p[0]+(r[0]-p[0])*f,.207,p[1]+(r[1]-p[1])*f]
  for(let j=0;j<m;j++){const f=j/m,g=(j+1)/m;b.face('paint',[q(A,B,f),q(D,C,f),q(D,C,g),q(A,B,g)],c)}
 }
 for(const k of lista){
  if(paso===2&&k%2)continue
  const e=min(N-1,k+paso),s=k*4,f=e*4
  if(n){
   // En el peaje las dos calzadas van aparte: la que baja a Bogotá lleva una raya de carril y la amarilla se corre a la división.
   if(k<PLAZA[0]||k>=PLAZA[1])for(const o of [-.17,.07])raya(AMARILLO,k,e,o,o+.1)
   else{if(k%2===0)raya(BLANCO,k,k+1,-.06,.06);raya(AMARILLO,k,e,3.9,4.02)}
   if(k>=URBANO)for(const o of [-3.54,3.42])raya(BLANCO,k,e,o,o+.12)
  }
  if(k<URBANO)continue
  for(const i of [0,1]){
   const g=i?1:-1,borde=+lados[i][0][k]&&+lados[i][0][e]?+lados[i][0][k]:0;if(!borde)continue
   const uv=(a,c)=>[s/3.2,a/3.2,f/3.2,a/3.2,f/3.2,c/3.2,s/3.2,c/3.2],fin=borde===3?6.4:5.05
   // Berma de asfalto gastado, más pálida que la calzada; losa sólo frente a las casas.
   if(borde===3)banda('paving',0xb9b6ad,k,e,g,3.98,.187,fin,.17,uv(0,fin-4));else banda('road',0xf4efe2,k,e,g,3.98,.187,fin,.17,[s/6.3,.7,f/6.3,.7,f/6.3,.87,s/6.3,.87])
   if(!n)continue
   if(borde===2){
    // Cuneta triangular de concreto con su bordillo contra el monte.
    banda('cement',0xa3a6a4,k,e,g,5.05,.17,5.42,.05,uv(0,.4));banda('cement',0x9da09e,k,e,g,5.42,.05,5.6,.3,uv(.4,.7))
    if(n===2)banda('cement',CONCRETO,k,e,g,5.6,.3,5.78,.3,uv(.7,.86))
    banda('cement',0x8f928f,k,e,g,5.78,.3,5.86,-.15,uv(0,.4))
   }else if(borde===1){
    if(n===2){banda('cement',0x9da09e,k,e,g,fin,.17,fin+.03,.31,uv(0,.2));banda('cement',CONCRETO,k,e,g,fin+.03,.31,fin+.17,.31,uv(.2,.4))}
    banda('cement',0x8f928f,k,e,g,fin+.17,.31,fin+.26,-.15,uv(0,.4))
   }else banda('cement',0x8f928f,k,e,g,fin,.17,fin+.1,-.2,uv(0,.4))
   const h=muro(i,k),H=muro(i,e)
   if(h&&H){
    // Lo que sube el suelo desde el pie del muro hasta 3 m más atrás.
    const y=q=>altura(...punto(q,g*9.4))-altura(...punto(q,g*6.6)),r=[s/2.6,-.1,f/2.6,-.1,f/2.6,H/2.6,s/2.6,h/2.6]
    banda('concretoFoto',PIEDRA,k,e,g,6.08,-.2,6.2,h,r,-.2,H);banda('cement',0xa7a59c,k,e,g,6.2,h,6.6,h,uv(0,.4),H,H)
    // Tierra detrás del muro, hasta encontrar la ladera.
    if(y(k)>.2||n===2)banda('grass',0x5c8060,k,e,g,6.6,h-.02,9.4,max(.04,h-y(k)),[s/7,0,f/7,0,f/7,.4,s/7,.4],H-.02,max(.04,H-y(e)))
    if(n===2&&h-y(k)>.3)banda('grass',0x5c8060,k,e,g,9.4,h-y(k),10.6,-.1,[s/7,0,f/7,0,f/7,.2,s/7,.2],max(.04,H-y(e)),-.1)
   }
   if(+lados[i][1][k]&&+lados[i][1][e]){
    // Defensa de doble onda: dos crestas y el valle entre ellas.
    const perfil=n===2?[[5.62,.52],[5.54,.6],[5.62,.67],[5.54,.75],[5.62,.83]]:[[5.58,.52],[5.58,.83]]
    for(let q=1;q<perfil.length;q++)banda('steel',q%2?0xa9b0b1:ZINC,k,e,g,perfil[q-1][0],perfil[q-1][1],perfil[q][0],perfil[q][1])
    if(n===2){const [x,z]=punto(k,g*5.7);b.box('steel',0x8b9293,x,.36,z,.1,.9,.09,atan2(U[k][1],U[k][0]))}
   }
  }
 }
 if(!n)return
 for(const [k,o,tipo,s,v=1] of placas.get(t.id)??[]){
  const [x,z]=punto(k,o),[u,w]=U[k]
  if(tipo===0){
   // Delineador: galón negro sobre amarillo, por las dos caras. Apunta hacia donde gira la curva.
   b.rod('solid',0x9ea4a4,[x,-.2,z],[x,1.75,z],.03,.03,4)
   for(const c of [1,-1])placa(b,x,1.42,z,-u*c,-w*c,s*c,galon,n)
  }else{
   // La placa mira al que viene: el que sube (v=1) avanza hacia (u,w).
   b.rod('solid',0x9ea4a4,[x,-.2,z],[x,2.75,z],.035,.035,n===2?6:4)
   placa(b,x,2.3,z,-u*v,-w*v,s,tipo===1?curva:limite,n)
   if(n===2)dorso(b,x,2.3,z,u*v,w*v,tipo)
  }
 }
 for(const i of astas.get(t.id)??[]){
  const [k,o]=postes[i],[x,z]=punto(k,o),g=o>0?-1:1,q=l=>[x-U[k][1]*g*l,z+U[k][0]*g*l],[ax,az]=q(1.9),[cx,cz]=q(2.4),a=atan2(cz-az,cx-ax)
  b.rod('solid',0x9c9a92,[x,-.4,z],[x,9.3,z],.15,.085,n===2?7:4)
  b.rod('solid',0x7e8484,[x,7.9,z],[ax,8.45,az],.035,.035,n===2?5:3)
  b.box('solid',0x565c5e,(ax+cx)/2,8.47,(az+cz)/2,.62,.13,.24,a);b.box('difusorVirrey',0xfff2d2,(ax+cx)/2,8.36,(az+cz)/2,.5,.09,.2,a)
  if(n<2)continue
  b.box('solid',0x6d6a62,x,8.75,z,1.5,.1,.1,a)
  if(i+1>=postes.length)continue
  // Red aérea hasta el poste siguiente. Las alturas van sobre el terreno: se descuenta el de cada punto.
  const [K,O]=postes[i+1],[X1,Z1]=punto(K,O),l=hypot(X1-x,Z1-z);if(l>62)continue
  const y0=altura(x,z),y1=altura(X1,Z1)
  for(const [d,y] of [[-.68,8.86],[.68,8.86],[0,7.3]]){
   let p=null;for(let j=0;j<=4;j++){const f=j/4,xx=x-U[k][1]*d+(X1-x)*f,zz=z+U[k][0]*d+(Z1-z)*f,r=[xx,y+y0+(y1-y0)*f-l*.072*f*(1-f)-altura(xx,zz),zz];if(p)b.rod('hilo',0x22252a,p,r,.014,.014,3);p=r}
  }
 }
}
// --- Placas en figuras planas, en metros desde su centro, vistas de frente: [color, puntos]. Un trazo, un color; nada de letras de fuente.
const NEGRO=0x17181a,ORO=0xe8b21a,rombo=r=>[[0,-r],[r,0],[0,r],[-r,0]]
const galon=[[NEGRO,[[-.31,-.39],[.31,-.39],[.31,.39],[-.31,.39]]],[ORO,[[-.285,-.365],[.285,-.365],[.285,.365],[-.285,.365]]],[NEGRO,[[-.18,-.3],[.02,-.3],[.21,0],[.01,0]]],[NEGRO,[[.01,0],[.21,0],[.02,.3],[-.18,.3]]]]
// Curva a la derecha: tallo, codo y punta de flecha. A la izquierda, en espejo.
const curva=[[NEGRO,rombo(.5)],[ORO,rombo(.47)],[NEGRO,[[-.13,-.25],[-.05,-.25],[-.05,-.02],[-.13,0]]],[NEGRO,[[-.13,0],[-.05,-.02],[0,.06],[-.05,.13]]],[NEGRO,[[-.05,.13],[0,.06],[.1,.06],[.1,.135]]],[NEGRO,[[.09,0],[.23,.098],[.09,.2]]]]
const disco=(c,r)=>{const a=Array.from({length:12},(_,k)=>[r*Math.cos(PI*(k+.5)/6),r*Math.sin(PI*(k+.5)/6)]);return [[c,a.slice(0,4)],[c,[a[0],a[3],a[4],a[11]]],[c,[a[11],a[4],a[5],a[10]]],[c,[a[10],a[5],a[6],a[9]]],[c,a.slice(6,10)]]}
// 30: tres barras y un costado para el tres; cuatro para el cero.
const limite=[...disco(0xc3161c,.375),...disco(0xf3f3ee,.3),...[[-.2,.13,-.03,.17],[-.17,-.02,-.03,.02],[-.2,-.17,-.03,-.13],[-.07,-.13,-.03,.13],[.03,.13,.2,.17],[.03,-.17,.2,-.13],[.03,-.13,.07,.13],[.16,-.13,.2,.13]].map(([a,c,d,e])=>[NEGRO,[[a,c],[d,c],[d,e],[a,e]]])]
function placa(b,x,y,z,fx,fz,s,figura,n){
 // Derecha del que la mira de frente: (fz,-fx). Cada color sale 4 mm más que el anterior.
 const lista=n===2?figura:figura.slice(0,figura===limite?10:2),g=figura===limite?1:s;let o=.045
 lista.forEach(([c,p],k)=>{
  if(k&&lista[k-1][0]!==c)o+=.004
  const q=p.map(([a,h])=>[x+fx*o+fz*a*g,y+h,z+fz*o-fx*a*g]);b.face('solid',g<0?q.reverse():q,c)
 })
}
function dorso(b,x,y,z,fx,fz,tipo){for(const q of tipo===1?[rombo(.5)]:disco(0,.375).map(d=>d[1]))b.face('solid',q.map(([a,h])=>[x-fx*-.036+fz*a,y+h,z-fz*-.036-fx*a]),0x9aa0a1)}
// Chocan la defensa, el muro, los postes y las astas.
export function murosFaroles(id,rect){
 sitios.muros(id,rect)
 for(const k of tramos.get(id)??[])for(const i of [0,1]){
  const g=i?1:-1,defensa=+lados[i][1][k]&&+lados[i][1][k+1],alto=muro(i,k)&&muro(i,k+1);if(!defensa&&!alto)continue
  const o=g*(alto?6.35:5.6),A=punto(k,o),B=punto(k+1,o),dx=B[0]-A[0],dz=B[1]-A[1]
  rect((A[0]+B[0])/2,(A[1]+B[1])/2,hypot(dx,dz)+.1,alto?.5:.2,atan2(dz,dx))
 }
 for(const [k,o] of placas.get(id)??[])rect(...punto(k,o),.12,.12)
 for(const i of astas.get(id)??[])rect(...punto(...postes[i]),.32,.32)
}
