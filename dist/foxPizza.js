// FOX Pizza Gourmet, Calle 57B Sur # 69A-24, en Villa del Río: casa de tres pisos en medianera, enchapada en café hasta el segundo
// y blanca arriba, con la pizzería en el local del oriente. Medidas a ojo de la fachada; el aviso va trazado y nada sale de una foto.
// Muros, puertas y ventanas son las láminas de las casas por barrio, que esta celda ya tiene cargadas: ni un material nuevo.
import {piezas} from './casasPiezas.js'
import {pieles} from './casasPieles.js'
import {palabra,caras} from './zonaTMarcas.js'
const {min,cos,sin,PI,hypot}=Math
export const CELDA='-26_52',PREDIO=2207491871
export const sustituye=(id,celda)=>id===PREDIO&&celda===CELDA
// La s corre por la fachada desde el oriente, hacia la izquierda de quien la mira; la y, desde el andén.
const ANDEN=.16,DINTEL=2.5,PISO2=3.4,PISO3=5.65,TOPE=8.05,LOCAL=[1.15,2.95],FONDO=2.2,L4=[0,0,0,1,1,1,1,0]
const CAFE='#e2bfa6',ROJO='#c8232c',BLANCO='#f4f1ea',CORTEZA='#c98a45',QUESO='#f0c65a'
export const aviso={s0:.08,s1:2.98,y0:2.6,y1:3.34}
// --- Aviso: u hacia la derecha y v hacia arriba, en metros desde la esquina baja izquierda del tablero ---
const poner=(l,x,y,k)=>l.flatMap(caras).map(([c,p])=>[c,p.map(([u,v])=>[u*k+x,v*k+y])])
const tira=(c,x0,x1,y,h)=>[c,[[x0,y],[x1,y],[x1,y+h],[x0,y+h]]]
// Disco en cuadriláteros. `parte`: fracción de vuelta, para dejar por fuera la porción servida.
const disco=(c,x,y,r,n,desde=0,parte=1)=>Array.from({length:n/2},(_,i)=>{const P=k=>{const a=desde+k/n*2*PI*parte;return [x+r*cos(a),y+r*sin(a)]};return [c,[[x,y],P(2*i),P(2*i+1),P(2*i+2)]]})
const rodajas=(c,x,y,r,g,l)=>l.map(([a,d])=>{const X=x+r*d*cos(a),Y=y+r*d*sin(a);return [c,[[X,Y-g],[X+g,Y],[X,Y+g],[X-g,Y]]]})
// La F, la pizza en porciones que hace de O y la X, entre dos rayas.
const corte=a=>{const x=.975,y=.43,r=.2,g=.011,u=cos(a),v=sin(a);return [ROJO,[[x-u*r+v*g,y-v*r-u*g],[x+u*r+v*g,y+v*r-u*g],[x+u*r-v*g,y+v*r+u*g],[x-u*r-v*g,y-v*r+u*g]]]}
const FOX=[...poner(palabra('F',{g:.3,color:BLANCO}),.59,.25,.36),...disco(BLANCO,.975,.43,.2,14),...[.3,.3+PI/3,.3+2*PI/3].map(corte),...rodajas(ROJO,.975,.43,.2,.026,[[.82,.62],[1.87,.62],[2.92,.62],[3.96,.62],[5.01,.62],[6.06,.62]]),
 ...poner(palabra('X',{g:.3,color:BLANCO}),1.4,.25,.36),tira(BLANCO,.36,1.62,.672,.022),tira(BLANCO,.36,1.62,.19,.022)]
const LEMA=poner(palabra('PIZZA GOURMET',{g:.17,aire:.24,color:BLANCO}),.99,.055,.1)
// Pizza grande que se sale por el borde derecho del tablero.
const PIZZA=[...disco(CORTEZA,2.42,.37,.34,14),...disco(QUESO,2.42,.37,.285,14),...rodajas('#a3271f',2.42,.37,.285,.05,[[.4,.6],[1.5,.62],[2.7,.58],[3.8,.64],[5,.6],[0,0]]),...rodajas('#4f7a3a',2.42,.37,.285,.028,[[1,.45],[2.1,.75],[3.2,.35],[4.4,.8],[5.7,.8]])]
export const trazos=n=>n===2?[FOX,LEMA,PIZZA]:n?[FOX]:[]

export function* dibujar(b,t,n,d,altura,T,mats){
 if(t.id!==CELDA)return
 const predio=d[1].find(p=>p[0]===PREDIO);if(!predio)return
 const base=predio[3],area=base.reduce((s,[x,z],i)=>{const [X,Z]=base[(i+1)%base.length];return s+x*Z-X*z},0),ring=area>=0?base:[...base].reverse(),N=ring.length
 // La fachada es el lado largo que mira al sur, hacia la 57B Sur.
 let f=0,nota=0;for(let i=0;i<N;i++){const s=ring[i][0]-ring[(i+1)%N][0];if(s>nota){nota=s;f=i}}
 const piso=(altura(...ring[f])+altura(...ring[(f+1)%N]))/2,suelo=min(...ring.map(q=>altura(...q)))-piso-.4
 const capas=!!mats.pielPopular&&!!mats.carpinteria,rgb=(c,k=1)=>new T.Color(c).multiplyScalar(k)
 const pon=(m,q,c,uv=L4)=>b.face(m,q.map(([x,y,z])=>[x,y-altura(x,z),z]),c,uv)
 function lado(i){
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%N],L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,P=(s,y,o=0)=>[x+u*s+v*o,piso+y,z+v*s-u*o]
  const cara=(m,c,a,e,y,h,o=0)=>{
   const q=[P(a,y,o),P(a,h,o),P(e,h,o),P(e,y,o)],k=capas&&pieles[m];if(!k)return pon('solid',q,c)
   const [capa,E,fam='']=k,A=capa*128+64-a/E,B=capa*128+64-e/E;pon('pielPopular'+fam,q,c,[A,y/E,A,h/E,B,h/E,B,y/E])
  }
  const lamina=(k,a,e,y,h,o,c='#ffffff')=>{
   const q=[P(a,y,o),P(a,h,o),P(e,h,o),P(e,y,o)];if(!capas)return pon('solid',q,rgb('#4a4038'))
   const [A,g,E,j,,,fam='']=piezas[k];pon('carpinteria'+fam,q,rgb(c),[E,1-g,E,1-j,A,1-j,A,1-g])
  }
  // Cara suelta, volteada para que mire hacia `m`: [s, y, hacia la calle].
  const mira=(q,c,m,mat='solid')=>{
   const [A,B,C]=q,r=B.map((k,i)=>k-A[i]),w=C.map((k,i)=>k-A[i]),g=(r[1]*w[2]-r[2]*w[1])*m[0]+(r[2]*w[0]-r[0]*w[2])*m[1]+(r[0]*w[1]-r[1]*w[0])*m[2]
   pon(mat,(g>0?[...q].reverse():q).map(k=>P(...k)),c)
  }
  // Pieza saliente entre dos fondos: frente, tapa, cielo y costados.
  const cajon=(a,e,y,h,o0,o,c)=>{
   const s=c.clone().multiplyScalar(.7);cara('solid',c,a,e,y,h,o)
   mira([[a,h,o0],[a,h,o],[e,h,o],[e,h,o0]],c,[0,1,0]);mira([[a,y,o0],[a,y,o],[e,y,o],[e,y,o0]],s,[0,-1,0])
   mira([[a,y,o0],[a,h,o0],[a,h,o],[a,y,o]],s,[-1,0,0]);mira([[e,y,o0],[e,h,o0],[e,h,o],[e,y,o]],s,[1,0,0])
  }
  return {L,P,cara,lamina,mira,cajon}
 }
 // Costados y fondo: pañete sobre las casas vecinas.
 for(let i=0;i<N;i++)if(i!==f){const h=lado(i);h.cara('panete',rgb('#cfc6ba'),0,h.L,suelo,TOPE)}
 yield
 const h=lado(f),{L}=h,[a,e]=LOCAL,cafe=rgb(CAFE),blanco=rgb('#eceae4'),marron=rgb('#4a2b22')
 h.cara('panete',blanco,0,L,PISO3,TOPE)
 if(n===2){
  h.cara('baldosa',cafe,0,a,suelo,PISO2);h.cara('baldosa',cafe,e,L,suelo,PISO2);h.cara('baldosa',cafe,a,e,DINTEL,PISO2);h.cara('baldosa',cafe,a,e,suelo,ANDEN);h.cara('baldosa',cafe,0,L,PISO2,PISO3)
 }else{h.cara('baldosa',cafe,0,L,suelo,PISO3);if(n)h.cara('solid',marron,a,e,ANDEN,DINTEL,.05)}
 // Dos ventanales por piso, con el muro en medio.
 if(n)for(const [s0,s1] of [[.14,2.86],[3.14,L-.14]]){h.lamina('u2',s0,s1,3.62,5.25,.03);h.lamina('u0',s0,s1,6.2,7.45,.03,'#f3e6bf')}
 if(n)h.lamina('g7',3.72,L-.12,ANDEN,DINTEL,.03)
 yield
 if(n===2){
  // Vigas de cada piso, remate y puerta lateral del local.
  h.cajon(0,L,PISO3-.1,PISO3+.08,0,.09,rgb('#d9d4c8'));h.cajon(0,L,PISO2-.03,PISO2+.05,0,.06,rgb('#a57f69'));h.cajon(0,L,TOPE-.12,TOPE+.04,0,.08,rgb('#dcd8ce'))
  h.lamina('p5',.14,1.04,ANDEN,DINTEL,.03)
  // Contador de la luz en el machón.
  h.cajon(3.2,3.52,.9,1.75,0,.12,rgb('#b9bab6'));h.cara('solid',rgb('#2e3133'),3.27,3.45,1.35,1.62,.13)
  // El local, abierto: cortina enrollada, horno prendido, mostrador y el menú al fondo.
  const O=-FONDO,muro=rgb('#e3cfae')
  h.cara('solid',muro,a,e,ANDEN,DINTEL,O)
  h.mira([[a,ANDEN,0],[a,DINTEL,0],[a,DINTEL,O],[a,ANDEN,O]],muro,[1,0,0]);h.mira([[e,ANDEN,0],[e,DINTEL,0],[e,DINTEL,O],[e,ANDEN,O]],muro,[-1,0,0])
  h.mira([[a,ANDEN,0],[a,ANDEN,O],[e,ANDEN,O],[e,ANDEN,0]],rgb('#a86a50'),[0,1,0]);h.mira([[a,DINTEL,0],[a,DINTEL,O],[e,DINTEL,O],[e,DINTEL,0]],rgb('#d8d2c6'),[0,-1,0])
  h.mira([[a+.3,DINTEL-.02,-.7],[a+.3,DINTEL-.02,-.9],[e-.3,DINTEL-.02,-.9],[e-.3,DINTEL-.02,-.7]],rgb('#ffffff'),[0,-1,0],'warm')
  yield
  h.cajon(a+.04,e-.04,DINTEL-.26,DINTEL,-.24,-.02,marron)
  h.cajon(a+.02,a+.95,ANDEN,1.62,O,O+.7,rgb('#5b5e60'));h.cara('solid',rgb('#1c1a19'),a+.12,a+.85,.95,1.4,O+.71);h.cara('warm',rgb('#ffb15a'),a+.18,a+.79,1,1.12,O+.72)
  h.cara('solid',rgb(ROJO),a+1.02,e-.06,1.45,2.15,O+.02);for(let k=0;k<4;k++)h.cara('solid',rgb(BLANCO),a+1.1,e-.16-k%2*.14,1.56+k*.14,1.61+k*.14,O+.03)
  h.cajon(a+.55,e,ANDEN,1.18,-1.15,-.65,rgb(ROJO));h.cajon(a+.5,e,1.18,1.24,-1.2,-.6,rgb('#e9e4d8'))
 }
 yield
 // Tablero del aviso, con su canto, y los trazos encima.
 const {s0,s1,y0,y1}=aviso
 if(n===2)h.cajon(s0,s1,y0,y1,0,.14,rgb(ROJO));else h.cara('solid',rgb(ROJO),s0,s1,y0,y1,.14)
 for(const grupo of trazos(n)){
  let k=0;for(const [c,q] of grupo){const o=.15+(grupo===PIZZA||c===ROJO?min(.012,++k*.0005):0);pon('solid',q.map(([u,v])=>h.P(s1-u,y0+v,o)),rgb(c))}
  yield
 }
 // Cubierta plana.
 for(const t of T.ShapeUtils.triangulateShape(ring.map(([x,z])=>new T.Vector2(x,z)),[])){
  const g=t.map(i=>ring[i]);if((g[1][0]-g[0][0])*(g[2][1]-g[0][1])-(g[1][1]-g[0][1])*(g[2][0]-g[0][0])>0)g.reverse()
  pon('urbano',g.map(([x,z])=>[x,piso+TOPE-.06,z]),rgb('#a3a098'),[0,-2,0,-2,0,-2])
 }
}
