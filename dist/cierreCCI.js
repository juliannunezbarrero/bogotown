// Cubierta del Centro de Comercio Internacional (CCI) sobre la Carrera 13A,
// de la Calle 28 a la Calle 26A. Fotos de calle de abril de 2025 (panos 2784 y
// 272 Cra 13a, 26a2 Cra 13a y Cl 26a): boca norte unos 18 m al sur del cruce de
// la Calle 28, con frente de concreto, franja de avisos (flechas rojas y P
// azul) y una escalera recta al oriente que sube hacia el sur hasta la plaza.
// Dentro, vigas transversales sobre pilares con base de franjas amarillas y
// negras, viguetas longitudinales muy juntas, tuberías y bombillos bajo las
// vigas. Al sur la losa cubre el cruce con la Calle 26A, con viguetas
// transversales, y se apoya en la fachada de ladrillo del edificio Bulevar;
// sobre la 26A sale por dos frentes con pilares (poniente y oriente). Encima,
// la plaza de ladrillo entre el podio de la torre Davivienda (CCI) y los
// edificios del costado oriental (vista 3D de Maps).
//
// La vía sigue a nivel: la Cra 13A y la Calle 26A del juego se dibujan y se
// recorren como antes, y esta losa pasa por encima con gálibo suficiente para
// el NPR del tráfico. Todo se dibuja en un grupo propio (pisos.js); el piso
// peatonal superior lo consulta pasarelas.js y las colisiones a ras sedes.js.
import {lejana} from './relieve.js'
const {abs,ceil,cos,floor,hypot,max,min,PI,sin,atan2}=Math
// Mientras la página fina del relieve no está cargada, altura devuelve el
// relieve lejano: las tablas de cotas no se memorizan hasta tener el fino
// (pasarelas.js puede consultar el piso en el primer cuadro del juego).
const fino=(altura,x,z)=>altura(x,z)!==lejana(x,z)

// Eje OSM de la Cra 13A en la celda 5_28 (de la Calle 28 a la Calle 26A).
export const eje=[[1321.9,6928.6],[1321.8,6935],[1320.4,6965.5],[1315.2,7077.9]]
const tramos=[]
let recorrido=0
for(let i=1;i<eje.length;i++){
 const [a,b]=[eje[i-1],eje[i]],l=hypot(b[0]-a[0],b[1]-a[1])
 tramos.push({a,l,s:recorrido,u:(b[0]-a[0])/l,v:(b[1]-a[1])/l});recorrido+=l
}
export const largo=recorrido
// Marco local: recorrido s y desplazamiento lateral d (oriente positivo).
// Más allá del último vértice el eje se prolonga en línea recta.
export function local(x,z){
 let mejor=null
 for(const [i,t] of tramos.entries()){
  let q=(x-t.a[0])*t.u+(z-t.a[1])*t.v
  if(i>0)q=max(0,q)
  if(i<tramos.length-1)q=min(t.l,q)
  const px=t.a[0]+t.u*q,pz=t.a[1]+t.v*q,dist=hypot(x-px,z-pz)
  if(!mejor||dist<mejor.dist)mejor={dist,s:t.s+q,d:(x-t.a[0])*t.v-(z-t.a[1])*t.u}
 }
 return mejor
}
export function punto(s,d=0){
 let k=0
 while(k<tramos.length-1&&s>tramos[k].s+tramos[k].l)k++
 const t=tramos[k],q=s-t.s
 return [t.a[0]+t.u*q+t.v*d,t.a[1]+t.v*q-t.u*d]
}

// Planta de la losa (coordenadas del juego). Norte: boca a unos 18 m del cruce
// de la Calle 28 (pano 2784). Oriente: caras de los predios 2220111364 y
// 2220111363 y frente sobre la Calle 26A (pano Cl 26a desde el oriente).
// Sur: fachada norte del Bulevar (2220111377). Poniente: frente sobre la 26A
// (pano Cl 26a bajo el borde), obra de Atrio, entrada cubierta de la Calle 27
// y podio de la torre Davivienda (2220111366).
export const losa=[
 [1313.6,6963.5],[1327.0,6963.8],[1324.4,6970.8],[1323.6,6980.6],[1322.6,7002.2],[1324.3,7010.6],
 [1319.4,7072.6],[1326.6,7073.2],[1326.6,7085.2],[1302.2,7083.3],[1302.4,7072.0],[1304.2,7057.4],
 [1306.5,7024.0],[1304.8,7019.4],[1304.5,7009.9],[1304.2,7003.3],[1306.4,6997.7],[1309.6,6965.7]
]
// Bordes abiertos (con frente y pretil); los demás se apoyan en fachadas.
const abiertos=new Set([0,1,4,7,9,10,11,12,13,14,17])
export const bordes=losa.map((a,i)=>({a,b:losa[(i+1)%losa.length],abierto:abiertos.has(i),i}))
export function enLosa(x,z){
 let dentro=false
 for(let i=0,j=losa.length-1;i<losa.length;j=i++){
  const [xi,zi]=losa[i],[xj,zj]=losa[j]
  if(zi>z!==zj>z&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)dentro=!dentro
 }
 return dentro
}
const distBorde=(x,z,{a,b})=>{
 const ex=b[0]-a[0],ez=b[1]-a[1],L2=ex*ex+ez*ez,t=max(0,min(1,((x-a[0])*ex+(z-a[1])*ez)/L2))
 return hypot(x-a[0]-ex*t,z-a[1]-ez*t)
}
// Extensión de la losa sobre la línea de recorrido s (para dibujar por
// franjas): cortes de la línea transversal con los bordes de la planta.
const memoAncho=new Map()
export function ancho(s){
 const clave=Math.round(s*100)
 if(memoAncho.has(clave))return memoAncho.get(clave)
 const [px,pz]=punto(s,0),[qx,qz]=punto(s,1),nx=qx-px,nz=qz-pz
 let a=Infinity,b=-Infinity
 for(const {a:A,b:B} of bordes){
  const ex=B[0]-A[0],ez=B[1]-A[1],den=nx*ez-nz*ex
  if(abs(den)<1e-12)continue
  const t=((A[0]-px)*ez-(A[1]-pz)*ex)/den,r=((A[0]-px)*nz-(A[1]-pz)*nx)/den
  if(r>=0&&r<1){a=min(a,t);b=max(b,t)}
 }
 const res=a<b&&b-a>.05?[a,b]:null
 if(memoAncho.size>4000)memoAncho.clear()
 memoAncho.set(clave,res)
 return res
}
const enLosaLocal=(s,d)=>enLosa(...punto(s,d))
export const sNorte=(()=>{let s=20;while(!enLosaLocal(s,0))s+=.05;return s})()
export const sSur=(()=>{let s=sNorte+50;while(enLosaLocal(s+.05,0)||enLosaLocal(s+.05,-6)||enLosaLocal(s+.05,6))s+=.05;return s})()
// Calle 26A bajo la losa (eje OSM): ni pilares ni piezas sobre su calzada.
const calle26A=[[1288.6,7077.4],[1303.6,7077.7],[1315.2,7077.9],[1325.6,7078],[1338.6,7078.5]]
const distCalle26A=(x,z)=>{
 let m=Infinity
 for(let i=1;i<calle26A.length;i++){
  const [a,b]=[calle26A[i-1],calle26A[i]],ex=b[0]-a[0],ez=b[1]-a[1],L2=ex*ex+ez*ez,t=max(0,min(1,((x-a[0])*ex+(z-a[1])*ez)/L2))
  m=min(m,hypot(x-a[0]-ex*t,z-a[1]-ez*t))
 }
 return m
}
// Desde aquí las viguetas van en sentido transversal (cruce con la 26A).
export const sCruce=local(1316,7071).s

// ── Cotas ────────────────────────────────────────────────────────────────
// La calzada del juego va a nivel (relieve). La cara inferior de las vigas
// queda a 4,1 m sobre el plano de rodadura (cars.js, 0,187 m) del punto más
// alto de la vía en una ventana de ±6 m, así el gálibo nunca baja de 4,1 m.
export const rodadura=.187,galibo=4.1,cantoViga=.45,cantoVigueta=.3,espesor=.2
export const semiCalzada=3.6
const memoria=new WeakMap()
export function cotas(altura){
 if(memoria.has(altura))return memoria.get(altura)
 const s0=floor(sNorte)-8,s1=ceil(sSur)+8,bruto=[],tabla=[]
 for(let s=s0;s<=s1;s++){
  let m=-Infinity
  // Más allá del final de la vía (fachada del Bulevar) manda la 26A.
  const sv=min(s,largo)
  for(const d of [-semiCalzada,-1.8,0,1.8,semiCalzada])m=max(m,altura(...punto(sv,d)))
  // Sobre el cruce, también la calzada de la 26A.
  if(s>sCruce-4)for(let x=1300;x<=1328;x+=2)for(const z of [7074.1,7077.7,7081.3])m=max(m,altura(x,z))
  bruto.push(m)
 }
 for(let i=0;i<bruto.length;i++){
  let m=-Infinity
  for(let k=max(0,i-6);k<=min(bruto.length-1,i+6);k++)m=max(m,bruto[k])
  tabla.push(m)
 }
 const via=s=>{const f=max(0,min(tabla.length-1.001,s-s0)),i=floor(f),t=f-i;return tabla[i]*(1-t)+tabla[i+1]*t}
 const viga=s=>via(s)+rodadura+galibo
 const vigueta=s=>viga(s)+cantoViga
 const intrados=s=>vigueta(s)+cantoVigueta
 const losaY=s=>intrados(s)+espesor
 const r={via,viga,vigueta,intrados,losa:losaY}
 if(fino(altura,...punto(sNorte,0))&&fino(altura,...punto(sSur-5,0)))memoria.set(altura,r)
 return r
}

// ── Escalera nororiental (pano 2784) ─────────────────────────────────────
// Recta, junto al sardinel oriental, sube hacia el sur hasta la plaza en la
// boca norte. Dos tramos con descanso; huella de 0,30 m.
export const escalera={d0:3.85,d1:5.75,huella:.3,descanso:1.2}
const memoEscalera=new WeakMap()
export function datosEscalera(altura){
 if(memoEscalera.has(altura))return memoEscalera.get(altura)
 const {d0,d1,huella,descanso}=escalera,c=cotas(altura)
 const tope=c.losa(sNorte),dm=(d0+d1)/2
 // Contrahuellas: se ajusta el arranque para que todas midan menos de 0,175 m.
 let n=26,s0,pie
 for(;;){
  const largoEsc=(n-1)*huella+descanso
  s0=sNorte-largoEsc;pie=altura(...punto(s0,dm))
  if((tope-pie)/n<=.175)break
  n++
 }
 const r=(tope-pie)/n,medio=floor(n/2)
 // Cota del ramal en s (rampa que pasa por la nariz de cada peldaño).
 const cota=s=>{
  const t=s-s0
  if(t<=0)return pie
  const t1=(medio-1)*huella
  if(t<=t1)return pie+r+t/huella*r
  if(t<=t1+descanso)return pie+medio*r
  const t2=t-t1-descanso
  return min(tope,pie+medio*r+r+t2/huella*r)
 }
 const v={s0,pie,tope,n,r,medio,cota}
 if(fino(altura,...punto(s0,dm)))memoEscalera.set(altura,v)
 return v
}

// ── Piso peatonal ────────────────────────────────────────────────────────
// Farolas de tres globos sobre la plaza (vistas junto a la boca norte).
export const farolas=[]
for(let s=sNorte+5;s<sSur-4;s+=24)farolas.push(punto(s,-5.2))
const enFarola=(x,z)=>farolas.some(([a,b])=>hypot(x-a,z-b)<.32)
const pretil=.3
export function cotaPeatonal(x,z,altura){
 const {s,d}=local(x,z)
 if(s<sNorte-14||s>sSur+4)return null
 const e=datosEscalera(altura)
 if(s>=e.s0&&s<=sNorte+.05&&d>=escalera.d0+.2&&d<=escalera.d1-.2)return e.cota(s)
 if(!enLosa(x,z)||enFarola(x,z))return null
 for(const b of bordes){
  if(!b.abierto)continue
  // Hueco del pretil norte donde llega la escalera.
  if(b.i===0&&d>=escalera.d0+.2&&d<=escalera.d1-.2)continue
  if(distBorde(x,z,b)<pretil)return null
 }
 return cotas(altura).losa(s)
}
// Consulta de pasarelas.js: desnivel sobre el relieve; un salto de más de
// medio metro no se sube, como en los demás pisos.
export const cajaPiso=[1296,1332,6948,7090]
export function pisoCCI(x,z,previo,altura){
 const y=cotaPeatonal(x,z,altura)
 if(y===null)return 0
 const h=y-altura(x,z)
 if(h<.03)return 0
 return abs(h-previo)<.49?h:0
}

// ── Pilares ──────────────────────────────────────────────────────────────
// Vigas transversales cada 7,4 m. Bajo cada una, pilares en las líneas del
// sardinel donde la losa se extiende más allá de la calzada y en los frentes
// exteriores; nunca sobre la calzada de la 13A ni de la 26A.
export const vigas=[]
for(let s=sNorte+3.4;s<sSur-1.5;s+=7.4)vigas.push(s)
export const pilares=(()=>{
 const lista=[]
 const poner=(s,d)=>{
  const [x,z]=punto(s,d)
  if(abs(d)<semiCalzada+.75||distCalle26A(x,z)<semiCalzada+.6||!enLosa(x,z))return
  if(lista.some(p=>hypot(p.x-x,p.z-z)<3.2))return
  lista.push({s,d,x,z})
 }
 // Frentes sobre la Calle 26A: pilares a ambos lados de la calzada (primero,
 // para que los de las vigas cercanas cedan).
 for(const [x,z] of [[1302.9,7073.0],[1302.9,7082.7],[1326.1,7073.7],[1326.1,7084.7]]){
  const q=local(x,z);poner(q.s,q.d)
 }
 for(const s of vigas){
  const w=ancho(s)
  if(!w)continue
  const [a,b]=w
  if(a<-5.6)poner(s,-4.75)
  if(a<-9.5)poner(s,a+.45)
  if(b>5.6)poner(s,4.75)
  if(b>9)poner(s,b-.45)
 }
 return lista
})()
export const ladoPilar=.6
// Machón blanco al poniente de la boca norte.
export const machon={s0:sNorte,s1:sNorte+2.6,d0:-6.9,d1:-4.3}

// ── Colisiones a ras de suelo ────────────────────────────────────────────
export function solidos(altura){
 const lista=[]
 const pieza=(a,b,grosor)=>{
  const L=hypot(b[0]-a[0],b[1]-a[1])
  if(L<.05)return
  lista.push([(a[0]+b[0])/2,(a[1]+b[1])/2,L,grosor,atan2(b[1]-a[1],b[0]-a[0])])
 }
 for(const {x,z,s} of pilares){
  const [u,v]=(()=>{const [a,b]=punto(s+1,0),[c,e]=punto(s,0);return [a-c,b-e]})()
  const g=atan2(v,u)
  lista.push([x,z,ladoPilar,ladoPilar,g])
 }
 const {s0,s1,d0,d1}=machon
 pieza(punto((s0+s1)/2,d0),punto((s0+s1)/2,d1),s1-s0)
 // Costados de la escalera, salvo el arranque (se sube desde el andén).
 const e=datosEscalera(altura)
 for(const d of [escalera.d0,escalera.d1])pieza(punto(e.s0+1.1,d),punto(sNorte,d),.2)
 return lista
}
let alturaColision=null
export function obstaculosTerrazas(id,rect){
 if(id!=='5_28'||!alturaColision)return
 for(const [x,z,a,l,g] of solidos(alturaColision))rect(x,z,a,l,g)
}
export function* dibujar(){}
export async function prepararCelda(id){
 if(id!=='5_28'||alturaColision)return
 const relieve=await import('./relieve.js')
 await relieve.cargarPagina(1318,7010)
 alturaColision=relieve.altura
}

// ── Geometría ────────────────────────────────────────────────────────────
const concreto='#b5b1a7',concretoOscuro='#9c988f',blanco='#dcdad3',ladrillo='#a9604a',franja='#c9c3b6'
function emitir(b,m,c,p,uv,{mira,abajo}={}){
 const [A,B,C]=p
 const ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=C[0]-A[0],vy=C[1]-A[1],vz=C[2]-A[2]
 const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
 let invertir
 if(mira){
  const cx=p.reduce((t,q)=>t+q[0],0)/p.length,cz=p.reduce((t,q)=>t+q[2],0)/p.length
  invertir=nx*(mira[0]-cx)+nz*(mira[1]-cz)<0
 }else invertir=abajo?ny>0:ny<0
 if(invertir){
  p=p.slice().reverse()
  if(uv){const r=[];for(let i=uv.length-2;i>=0;i-=2)r.push(uv[i],uv[i+1]);uv=r}
 }
 b.face(m,p,c,uv??p.flatMap(([x,,z])=>[x*.42,z*.42]))
}
function pared(b,m,c,A,B,y0a,y1a,y0b,y1b,mira){
 if(y1a-y0a<.005&&y1b-y0b<.005)return
 const L=hypot(B[0]-A[0],B[1]-A[1])
 emitir(b,m,c,[[A[0],y0a,A[1]],[B[0],y0b,B[1]],[B[0],y1b,B[1]],[A[0],y1a,A[1]]],
  [0,y0a*.58,L*.52,y0b*.58,L*.52,y1b*.58,0,y1a*.58],{mira})
}
// Caja orientada en el marco local: s0..s1, d0..d1, y0..y1 (cotas absolutas
// constantes); 'caras' elige qué lados se emiten.
function caja(b,m,c,s0,s1,d0,d1,y0,y1,{arriba=true,abajo=false,lados=true}={}){
 const P=[punto(s0,d0),punto(s1,d0),punto(s1,d1),punto(s0,d1)]
 const centro=punto((s0+s1)/2,(d0+d1)/2)
 if(lados)for(let i=0;i<4;i++){
  const A=P[i],B=P[(i+1)%4],mx=(A[0]+B[0])/2,mz=(A[1]+B[1])/2
  pared(b,m,c,A,B,y0,y1,y0,y1,[mx*2-centro[0],mz*2-centro[1]])
 }
 if(arriba)emitir(b,m,c,P.map(([x,z])=>[x,y1,z]))
 if(abajo)emitir(b,m,c,P.map(([x,z])=>[x,y0,z]),null,{abajo:true})
}
// Franja horizontal de la losa entre s0 y s1 sobre su intervalo de anchos.
function franjas(s0,s1,paso){
 const lista=[]
 for(let s=s0;s<s1-1e-6;s+=paso){
  const e=min(s1,s+paso),w=ancho((s+e)/2)
  if(w)lista.push([s,e,w[0],w[1]])
 }
 return lista
}

// Losa: cara superior de ladrillo, intradós, frentes y pretiles.
function* tablero(b,n,altura){
 const c=cotas(altura),paso=n===2?1:2
 for(const [s,e,d0,d1] of franjas(sNorte,sSur,paso)){
  const P=(t,d,y)=>{const [x,z]=punto(t,d);return [x,y(t),z]}
  emitir(b,'pavers','#bf8a72',[P(s,d0,c.losa),P(e,d0,c.losa),P(e,d1,c.losa),P(s,d1,c.losa)])
  emitir(b,'cement','#a8a49b',[P(s,d0,c.intrados),P(e,d0,c.intrados),P(e,d1,c.intrados),P(s,d1,c.intrados)],null,{abajo:true})
  // Juntas grises sobre cada viga, 2 cm por encima del ladrillo.
  if(n)for(const sv of vigas)if(sv>=s&&sv<e){
   const y=t=>c.losa(t)+.02
   emitir(b,'paving',franja,[P(sv-.2,d0+.35,y),P(sv+.2,d0+.35,y),P(sv+.2,d1-.35,y),P(sv-.2,d1-.35,y)])
  }
  if(floor(s/paso)%6===5)yield
 }
 yield
 // Frentes y pretiles en los bordes abiertos.
 for(const borde of bordes){
  const {a,b:q,abierto,i}=borde
  if(!abierto)continue
  const L=hypot(q[0]-a[0],q[1]-a[1]),nseg=max(1,ceil(L/2))
  const cx=(a[0]+q[0])/2,cz=(a[1]+q[1])/2,{s:sc}=local(cx,cz)
  // Hacia fuera: normal del borde que no apunta al interior de la losa.
  let ox=(q[1]-a[1])/L,oz=-(q[0]-a[0])/L
  if(enLosa(cx+ox*.5,cz+oz*.5)){ox=-ox;oz=-oz}
  const fuera=[cx+ox*20,cz+oz*20],dentro=[cx-ox*20,cz-oz*20]
  for(let k=0;k<nseg;k++){
   const A=[a[0]+(q[0]-a[0])*k/nseg,a[1]+(q[1]-a[1])*k/nseg],B=[a[0]+(q[0]-a[0])*(k+1)/nseg,a[1]+(q[1]-a[1])*(k+1)/nseg]
   const sa=local(...A).s,sb=local(...B).s,ya=c.losa(sa),yb=c.losa(sb)
   const mid=local((A[0]+B[0])/2,(A[1]+B[1])/2)
   const hueco=i===0&&mid.d>escalera.d0&&mid.d<escalera.d1
   // Frente: de 0,15 m bajo la viga a la cara superior.
   pared(b,'cement',concreto,A,B,c.viga(sa)-.15,ya,c.viga(sb)-.15,yb,fuera)
   emitir(b,'cement',concretoOscuro,[[A[0],c.viga(sa)-.15,A[1]],[B[0],c.viga(sb)-.15,B[1]],[B[0]-ox*.3,c.viga(sb)-.15,B[1]-oz*.3],[A[0]-ox*.3,c.viga(sa)-.15,A[1]-oz*.3]],null,{abajo:true})
   pared(b,'cement',concreto,[A[0]-ox*.3,A[1]-oz*.3],[B[0]-ox*.3,B[1]-oz*.3],c.viga(sa)-.15,c.intrados(sa),c.viga(sb)-.15,c.intrados(sb),dentro)
   if(hueco)continue
   const Ai=[A[0]-ox*.25,A[1]-oz*.25],Bi=[B[0]-ox*.25,B[1]-oz*.25]
   pared(b,'cement',concreto,A,B,ya,ya+1.05,yb,yb+1.05,fuera)
   pared(b,'cement',concreto,Ai,Bi,ya,ya+1.05,yb,yb+1.05,dentro)
   emitir(b,'cement','#cfcac0',[[A[0],ya+1.05,A[1]],[B[0],yb+1.05,B[1]],[Bi[0],yb+1.05,Bi[1]],[Ai[0],ya+1.05,Ai[1]]])
  }
  if(i===0&&n){
   // Franja de avisos de la boca norte: banda oscura, flechas rojas y P azul.
   const y=c.viga(sc)-.1,o=t=>[punto(sNorte,t)[0]+ox*.03,punto(sNorte,t)[1]+oz*.03]
   pared(b,'solid','#2a2d31',o(-3.2),o(3.2),y+.15,y+.6,y+.15,y+.6,fuera)
   pared(b,'solid','#c8312b',o(-3.05),o(-2.55),y+.22,y+.53,y+.22,y+.53,fuera)
   pared(b,'solid','#c8312b',o(1.9),o(2.4),y+.22,y+.53,y+.22,y+.53,fuera)
   pared(b,'solid','#2457a6',o(2.5),o(3.05),y+.2,y+.55,y+.2,y+.55,fuera)
   if(n===2){
    const o2=t=>[punto(sNorte,t)[0]+ox*.04,punto(sNorte,t)[1]+oz*.04]
    pared(b,'solid','#f2f2f2',o2(2.66),o2(2.89),y+.27,y+.48,y+.27,y+.48,fuera)
    for(let t=-1.9;t<1.6;t+=.62)pared(b,'solid','#d9d4c8',o2(t),o2(t+.36),y+.27,y+.48,y+.27,y+.48,fuera)
   }
  }
  yield
 }
}
// Vigas transversales, viguetas, luminarias y tuberías.
function* estructura(b,n,altura){
 const c=cotas(altura),cortes=[sNorte,...vigas,sSur]
 for(const sv of vigas){
  const w=ancho(sv)
  if(!w)continue
  caja(b,'cement',concretoOscuro,sv-.22,sv+.22,w[0]+.05,w[1]-.05,c.viga(sv),c.vigueta(sv),{arriba:false,abajo:true})
  if(n)for(const d of [-2.1,2.1]){
   // Bombillo cálido bajo la viga, a cada lado de la calzada.
   const [x,z]=punto(sv,d),y=c.viga(sv)-.02
   emitir(b,'warm','#ffffff',[[x-.18,y,z-.18],[x+.18,y,z-.18],[x+.18,y,z+.18],[x-.18,y,z+.18]],null,{abajo:true})
   caja(b,'steel','#5f6366',sv-.05,sv+.05,d-.05,d+.05,y,c.viga(sv),{arriba:false})
  }
  yield
 }
 if(!n)return
 // Viguetas longitudinales cada 0,75 m (1,5 m en detalle medio) entre vigas;
 // en el cruce con la 26A, transversales.
 const sep=n===2?.75:1.5
 for(let k=0;k+1<cortes.length;k++){
  const s0=cortes[k]+.22,s1=cortes[k+1]-.22
  if(s1-s0<.5)continue
  if(s0>=sCruce){
   for(let s=s0+sep/2;s<s1;s+=sep){
    const w=ancho(s,.25)
    if(w)caja(b,'cement','#a29e95',s-.08,s+.08,w[0]+.1,w[1]-.1,c.vigueta(s),c.intrados(s),{arriba:false,abajo:true})
   }
   yield
   continue
  }
  const wa=ancho(s0),wb=ancho(s1)
  if(!wa||!wb)continue
  const d0=max(wa[0],wb[0])+.2,d1=min(wa[1],wb[1])-.2
  for(let d=d0+sep/2;d<d1;d+=sep){
   const ya=c.vigueta(s0),yb=c.vigueta(s1),ta=c.intrados(s0),tb=c.intrados(s1)
   const A=punto(s0,d-.08),B=punto(s1,d-.08),C=punto(s1,d+.08),D=punto(s0,d+.08)
   emitir(b,'cement','#a29e95',[[A[0],ya,A[1]],[B[0],yb,B[1]],[C[0],yb,C[1]],[D[0],ya,D[1]]],null,{abajo:true})
   if(n===2){
    pared(b,'cement','#a29e95',A,B,ya,ta,yb,tb,punto((s0+s1)/2,d-3))
    pared(b,'cement','#a29e95',D,C,ya,ta,yb,tb,punto((s0+s1)/2,d+3))
   }
  }
  yield
 }
 yield
 // Tuberías bajo las viguetas: dos al poniente y una al oriente de la calzada.
 for(const [d,r,tono] of [[-4.1,.12,'#8c9093'],[-3.75,.08,'#7d8a8f'],[3.9,.1,'#8c9093']]){
  for(let s=sNorte+.5;s<sCruce-.5;s+=4){
   const e=min(sCruce-.5,s+4),y=c.vigueta(s)-.18
   caja(b,'steel',tono,s,e,d-r,d+r,y-r,y+r,{abajo:true})
  }
  yield
 }
 // Bajantes en los pilares del poniente del cruce (pano Cl 26a).
 for(const p of pilares)if(p.s>sCruce-8&&p.s<sCruce+12)caja(b,'steel','#8c9093',p.s-.12,p.s+.12,p.d+ladoPilar/2,p.d+ladoPilar/2+.24,c.via(p.s)+.4,c.vigueta(p.s),{arriba:false})
 yield
}
// Pilares con base de franjas amarillas y negras, machón y señales.
function* apoyos(b,n,altura){
 const c=cotas(altura),h=ladoPilar/2
 for(const p of pilares){
  const suelo=min(...[[-h,-h],[h,-h],[h,h],[-h,h]].map(([u,v])=>altura(...punto(p.s+u,p.d+v))))-.15
  caja(b,'cement',concreto,p.s-h,p.s+h,p.d-h,p.d+h,suelo,c.viga(p.s),{arriba:false})
  if(n)for(let k=0;k<4;k++){
   const y0=suelo+.15+k*.25
   caja(b,'solid',k%2?'#1f1f1f':'#e2b21c',p.s-h-.012,p.s+h+.012,p.d-h-.012,p.d+h+.012,y0,y0+.25,{arriba:false})
  }
  yield
 }
 const {s0,s1,d0,d1}=machon
 const suelo=min(altura(...punto(s0,d0)),altura(...punto(s1,d1)),altura(...punto(s0,d1)),altura(...punto(s1,d0)))-.2
 caja(b,'cement',blanco,s0,s1,d0,d1,suelo,c.intrados(s0),{arriba:false})
 if(n){
  // Prohibido parquear en el pilar occidental frente a la Calle 27 y PARE en
  // el pilar suroccidental del cruce.
  const disco=(x,z,y,r,lados,color,mira,giro=0)=>{
   const pts=[]
   const [mx,mz]=[mira[0]-x,mira[1]-z],L=hypot(mx,mz),tx=-mz/L,tz=mx/L,ox=mx/L*.02,oz=mz/L*.02
   for(let i=0;i<lados;i++){const a=giro+i*2*PI/lados;pts.push([x+ox+tx*r*cos(a),y+r*sin(a),z+oz+tz*r*cos(a)])}
   for(let i=1;i+1<lados;i++)emitir(b,'solid',color,[pts[0],pts[i],pts[i+1]],null,{mira})
  }
  const porS=t=>pilares.filter(p=>p.d<0).reduce((m,p)=>!m||abs(p.s-t)<abs(m.s-t)?p:m,null)
  const pp=porS(local(1316,6992).s)
  if(pp){
   const [x,z]=punto(pp.s,pp.d+h+.01),y=c.via(pp.s)+2.3
   disco(x,z,y,.32,12,'#c8312b',punto(pp.s,0))
   disco(x,z,y,.25,12,'#2457a6',punto(pp.s,0))
   if(n===2){const [x2,z2]=punto(pp.s,pp.d+h+.03);disco(x2,z2,y,.24,4,'#c8312b',punto(pp.s,0),PI/4)}
  }
  const sw=pilares.reduce((m,p)=>!m||hypot(p.x-1302.9,p.z-7073)<hypot(m.x-1302.9,m.z-7073)?p:m,null)
  if(sw){
   const [x,z]=punto(sw.s-h-.01,sw.d),y=c.via(sw.s)+2.1
   disco(x,z,y,.36,8,'#c8312b',punto(sw.s-10,sw.d),PI/8)
   if(n===2)disco(...punto(sw.s-h-.03,sw.d),y,.27,8,'#eeeeee',punto(sw.s-10,sw.d),PI/8)
  }
 }
 yield
}
// Escalera nororiental: peldaños, descanso, muretes y baranda negra.
function* escaleraNorte(b,n,altura){
 const e=datosEscalera(altura),{d0,d1,huella,descanso}=escalera
 const pasos=[]
 let s=e.s0
 for(let k=1;k<=e.n;k++){
  const ancho2=k===e.medio?descanso:huella
  pasos.push([s,s+(k===e.n?sNorte-s:ancho2),e.pie+k*e.r])
  s+=ancho2
 }
 for(const [a,c2,y] of pasos){
  const A=punto(a,d0),B=punto(c2,d0),C=punto(c2,d1),D=punto(a,d1)
  emitir(b,'paving','#c7c1b4',[[A[0],y,A[1]],[B[0],y,B[1]],[C[0],y,C[1]],[D[0],y,D[1]]])
  pared(b,'cement','#b9b3a7',A,D,y-e.r-.02,y,y-e.r-.02,y,punto(a-3,(d0+d1)/2))
 }
 yield
 // Muretes laterales hasta 0,15 m sobre la rampa y cerrados hasta el suelo.
 const lados=[[d0,punto(e.s0+3,0)],[d1,punto(e.s0+3,12)]]
 for(const [d,mira] of lados){
  for(let a=e.s0;a<sNorte-1e-6;a+=1){
   const c2=min(sNorte,a+1),A=punto(a,d),B=punto(c2,d)
   const ya=e.cota(a)+.15,yb=e.cota(c2)+.15
   pared(b,'cement',blanco,A,B,altura(...A)-.2,ya,altura(...B)-.2,yb,mira)
   const di=d===d0?d+.18:d-.18,Ai=punto(a,di),Bi=punto(c2,di)
   pared(b,'cement',blanco,Ai,Bi,e.cota(a)-.02,ya,e.cota(c2)-.02,yb,punto(a,(d0+d1)/2))
   emitir(b,'cement','#d6d3cb',[[A[0],ya,A[1]],[B[0],yb,B[1]],[Bi[0],yb,Bi[1]],[Ai[0],ya,Ai[1]]])
  }
  // Testero del arranque.
  const A=punto(e.s0,d),Ai=punto(e.s0,d===d0?d+.18:d-.18)
  pared(b,'cement',blanco,A,Ai,altura(...A)-.2,e.cota(e.s0)+.15,altura(...Ai)-.2,e.cota(e.s0)+.15,punto(e.s0-5,d))
  if(n){
   const dr=d===d0?d+.09:d-.09
   for(let a=e.s0+.3;a<sNorte;a+=n===2?1.2:2.4)caja(b,'steel','#202326',a-.025,a+.025,dr-.025,dr+.025,e.cota(a)+.15,e.cota(a)+1.0,{arriba:false})
   for(let a=e.s0;a<sNorte-1e-6;a+=1){
    const c2=min(sNorte,a+1),A=punto(a,dr),B=punto(c2,dr)
    pared(b,'steel','#202326',A,B,e.cota(a)+.95,e.cota(a)+1.0,e.cota(c2)+.95,e.cota(c2)+1.0,mira)
   }
  }
  yield
 }
 // Cara inferior del ramal sobre el andén: sólo bajo el último tramo.
}
// Farolas de tres globos sobre la plaza.
function* faroles(b,n,altura){
 if(!n)return
 const c=cotas(altura)
 for(const [x,z] of farolas){
  const {s}=local(x,z),y=c.losa(s)
  caja(b,'steel','#2f3336',s-.07,s+.07,-5.27,-5.13,y,y+3.6,{arriba:true})
  for(const [u,v] of [[0,-.45],[-.4,.25],[.4,.25]]){
   const [gx,gz]=[x+u,z+v]
   const r=.17,yc=y+3.75
   const pts=[]
   for(let i=0;i<6;i++){const a=i*PI/3;pts.push([gx+r*cos(a),gz+r*sin(a)])}
   for(let i=0;i<6;i++){const A=pts[i],B=pts[(i+1)%6];pared(b,'warm','#fff6e0',A,B,yc-r,yc+r,yc-r,yc+r,[gx+(A[0]+B[0]-2*gx)*4,gz+(A[1]+B[1]-2*gz)*4])}
   emitir(b,'warm','#fff6e0',pts.map(([px,pz])=>[px,yc+r,pz]))
   caja(b,'steel','#2f3336',s-.03,s+.03,-5.23,-5.17,y+3.55,y+3.6,{arriba:false})
  }
  yield
 }
}
export function* dibujarCCI(b,n,altura){
 // Tablas de cotas y escalera en pasos propios (se calculan una vez).
 cotas(altura);yield
 datosEscalera(altura);yield
 yield* tablero(b,n,altura)
 yield* estructura(b,n,altura)
 yield* apoyos(b,n,altura)
 yield* escaleraNorte(b,n,altura)
 yield* faroles(b,n,altura)
}

// Grupo propio en la escena (registrado en pisos.js). Se construye al
// acercarse, en turnos de 1,2 ms, y se retira al alejarse.
export function cierreCCI(T,scene,altura){
 const centro=[1316,7015],cerca=300,lejos=420
 let grupo=null,detalle=-1,pendiente=null,cargando=false
 const modulos={render:null}
 function* construir(n){
  const {Batch}=modulos.render
  const g=new T.Group()
  g.name='Cubierta del CCI sobre la Cra 13A';g.matrixAutoUpdate=false
  const b=new Batch(g,false)
  yield* dibujarCCI(b,n,altura)
  yield* b.terminar()
  return g
 }
 function actualizar(x,z){
  const dist=hypot(x-centro[0],z-centro[1])
  if(dist>lejos){
   if(grupo){scene.remove(grupo);for(const o of grupo.children)o.geometry.dispose();grupo=null;detalle=-1}
   pendiente=null
   return
  }
  if(dist>cerca&&!grupo)return
  const n=dist<160?2:1
  if(n===detalle&&grupo&&!pendiente)return
  if(!modulos.render){
   if(!cargando){
    cargando=true
    Promise.all([import('./render.js'),import('./relieve.js').then(r=>r.cargarPagina(...centro))])
     .then(([r])=>{modulos.render=r}).finally(()=>{cargando=false})
   }
   return
  }
  if(!pendiente||pendiente.n!==n)pendiente={n,pasos:construir(n)}
  const limite=performance.now()+1.2
  let r
  do r=pendiente.pasos.next()
  while(!r.done&&performance.now()<limite)
  if(!r.done)return
  if(grupo){scene.remove(grupo);for(const o of grupo.children)o.geometry.dispose()}
  grupo=r.value;detalle=pendiente.n;pendiente=null
  grupo.updateMatrixWorld(true)
  scene.add(grupo)
 }
 return {actualizar,get grupo(){return grupo}}
}
