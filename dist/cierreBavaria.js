// Cierre del Parque Central Bavaria: la Carrera 13A pasa bajo la plaza.
// Fotos de calle de abril de 2025 (panos 2870, 2871, 2872, 2899 y 2930 Cra 13a):
// boca sur unos 8 m al norte del giro hacia la Calle 28, boca norte al pie del
// giro hacia la Calle 31, unos 74 m de losa continua con vigas transversales,
// pilares en las bocas, andenes de ladrillo bajo la losa, locales cerrados y
// grafitis. Encima, la plaza de adoquín terracota con franjas grises, el
// anfiteatro circular junto al costado occidental (arco del predio 2220107278,
// foto esférica de nov. 2019 y toma aérea de ago. 2022) y una fuente octogonal
// de borde de piedra cerca de la boca sur (imagen satelital). La cubierta del
// CCI, al sur de la Calle 28, es otra obra.
//
// La vía del juego (OSM 360/0 «Carrera 13A» de la celda 5_27) baja como paso
// inferior registrado en desniveles.js: el tráfico y el jugador siguen la
// rasante con offsetPaso y pasoDeRuta, la vía deja de dibujarse a ras y la
// máscara del suelo retira el relieve dentro del corredor. La estructura se
// dibuja aquí, en un grupo propio fuera de la máscara de la celda.
import {registrarPaso} from './desniveles.js'
import {lejana} from './relieve.js'
const {abs,ceil,cos,floor,hypot,max,min,PI,sin,sqrt,atan2}=Math

// Eje de la vía (celda 5_27, de la Calle 31 hacia la Calle 28).
export const eje=[[1280,6753.8],[1293.7,6782.5],[1295.4,6788],[1296.2,6794.5],[1297.1,6828.2]]
export const claveVia='360/0/Carrera 13A/12800,67538,12971,68282'
const tramos=[]
let recorrido=0
for(let i=1;i<eje.length;i++){
 const [a,b]=[eje[i-1],eje[i]],l=hypot(b[0]-a[0],b[1]-a[1])
 tramos.push({a,l,s:recorrido,u:(b[0]-a[0])/l,v:(b[1]-a[1])/l});recorrido+=l
}
export const largo=recorrido
// Cotas del MDT en los extremos: la rasante empalma a ras con las calzadas de
// superficie (h = 0) y es lineal entre ellas (1,9 %).
export const cotaNorte=38.265,cotaSur=39.782
export const rasante=s=>cotaNorte+(cotaSur-cotaNorte)*max(0,min(1,s/largo))
// cars.js asienta las ruedas a 0,187 m: el gálibo se cuenta desde ese plano.
export const rodadura=.187,galibo=4.35,cantoVigas=.45,espesorLosa=.35
export const bajoVigas=s=>rasante(s)+rodadura+galibo
export const cotaLosa=s=>bajoVigas(s)+cantoVigas+espesorLosa
// Bocas (recorrido sobre el eje) y secciones laterales (d > 0 al oriente).
export const bocaNorte=2.5,bocaSur=largo-4.5
export const semiCalzada=3.6,semiPaso=5.75,caraMuro=6.1,bordeLosa=6.5
const anden=.15,pendienteFranja=.1,sobreSuelo=.25

// Marco local: recorrido s y desplazamiento lateral d (oriente positivo).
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
// Punto del mundo a partir de (s, d). En los vértices se usa la bisectriz.
export function punto(s,d=0){
 let k=0
 while(k<tramos.length-1&&s>tramos[k].s+tramos[k].l)k++
 const t=tramos[k],q=s-t.s
 let nx=t.v,nz=-t.u,f=1
 const junta=(o,p)=>{const x=o.v+p.v,z=-o.u-p.u,n=hypot(x,z);nx=x/n;nz=z/n;f=1/(nx*o.v-nz*o.u)}
 if(q<.01&&k>0)junta(tramos[k-1],t)
 else if(q>t.l-.01&&k<tramos.length-1)junta(t,tramos[k+1])
 return [t.a[0]+t.u*q+nx*d*f,t.a[1]+t.v*q+nz*d*f]
}

// Paso inferior: rasante relativa al MDT cada 2 m (cotas del relieve del juego
// calculadas con relieve.js; prueba_cierreBavaria las verifica). La calzada y
// los andenes bajo la losa forman un solo ancho transitable: offsetPaso lo
// limita a ±5,63 m, y con el radio de 0,29 m de una persona queda libre la
// pilastra (cara a 5,95 m).
export const mdtEje=[38.265,38.384,38.523,38.683,38.864,39.064,39.283,39.52,39.772,40.035,40.307,40.584,40.862,41.137,41.405,41.661,41.903,42.132,42.339,42.521,42.67,42.788,42.877,42.931,42.956,42.951,42.916,42.849,42.749,42.613,42.44,42.229,41.977,41.69,41.377,41.048,40.713,40.379,40.057,39.782]
export const estaciones=mdtEje.map((m,i)=>{
 const s=i===mdtEje.length-1?largo:2*i,[x,z]=punto(s)
 const h=i===0||i===mdtEje.length-1?0:+(rasante(s)-m).toFixed(3)
 return [+x.toFixed(3),+z.toFixed(3),h]
})
// Desnivel de la calzada en un punto, con la misma proyección sobre las
// cuerdas entre estaciones que desniveles.js: la cota dibujada es la cota
// física (relieve + desnivel).
export function desnivelEn(x,z){
 let mejor=Infinity,h=0
 for(let i=1;i<estaciones.length;i++){
  const [ax,az,ha]=estaciones[i-1],[bx,bz,hb]=estaciones[i],L=hypot(bx-ax,bz-az),u=(bx-ax)/L,v=(bz-az)/L
  const t=max(0,min(L,(x-ax)*u+(z-az)*v)),d=hypot(x-ax-u*t,z-az-v*t)
  if(d<mejor){mejor=d;h=ha+(hb-ha)*t/L}
 }
 return h
}
export const cotaVia=(x,z,altura)=>altura(x,z)+desnivelEn(x,z)

// ── Escalera occidental (pano 2872) ──────────────────────────────────────
// Del andén occidental bajo la losa a la plaza del poniente: tres peldaños,
// descanso y un tramo recto entre muros con grafitis, a cielo abierto fuera
// de la losa (fotos de calle de abril de 2025, rumbo 300). Trece contrahuellas
// de unos 0,16 m con el relieve del juego; huella de 0,30 m.
export const escalon={s:66,s0:64.7,s1:67.3,peldanos:13,huella:.3,descanso:1.2}
escalon.fin=-caraMuro-(.6+escalon.descanso+(escalon.peldanos-3)*escalon.huella)
// Recorrido a pie por el eje de la escalera: desnivel sobre el relieve del
// juego (prueba_cierreBavaria lo verifica). Arranca en el andén con la cota
// del paso, sube los tres peldaños, sigue el descanso y llega a ras.
export const rutaEscalera=[[1290.737,6816.546,-2.138],[1290.087,6816.563,-1.632],[1288.887,6816.595,-1.638],[1285.888,6816.675,0],[1285.189,6816.694,0]]
const enHueco=(s,e)=>e>escalon.s0&&s<escalon.s1
// Tramos de [s, e] fuera del hueco de la escalera.
const fueraHueco=(s,e)=>enHueco(s,e)?[[s,escalon.s0],[escalon.s1,e]].filter(([a,b])=>b-a>.02&&a>=s-1e-9&&b<=e+1e-9):[[s,e]]
const enZanja=(s,d)=>s>=escalon.s0-.1&&s<=escalon.s1+.1&&d<-bordeLosa+.01&&d>=escalon.fin-.1

// Máscara del suelo de la celda 5_27 (cuadrícula de 0,25 m): todo el corredor
// entre las caras exteriores de los muros, de extremo a extremo de la vía, y
// la zanja de la escalera occidental.
export function mascara(ancho=bordeLosa){
 let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity
 const extremos=[]
 for(let s=0;s<=largo;s+=1)for(const d of [-ancho,ancho])extremos.push(punto(s,d))
 for(const s of [escalon.s0-.1,escalon.s1+.1])extremos.push(punto(s,escalon.fin-.1))
 for(const [x,z] of extremos){x0=min(x0,x);z0=min(z0,z);x1=max(x1,x);z1=max(z1,z)}
 x0=floor(x0*4)/4-.5;z0=floor(z0*4)/4-.5
 const w=ceil((x1-x0)*4)+4,h=ceil((z1-z0)*4)+4,tiras=[]
 let inicio=-1
 for(let j=0;j<h;j++)for(let i=0;i<=w;i++){
  let dentro=false
  if(i<w){
   const {s,d}=local(x0+(i+.5)*.25,z0+(j+.5)*.25)
   dentro=s>=-.1&&s<=largo+.1&&abs(d)<=ancho||ancho===bordeLosa&&enZanja(s,d)
  }
  const k=j*w+i
  if(dentro&&inicio<0)inicio=k
  if(!dentro&&inicio>=0){tiras.push(inicio,k-inicio);inicio=-1}
 }
 return [x0,z0,w,h,tiras]
}
export const nombrePaso='Carrera 13A · Parque Central Bavaria'
// La escalera es una ruta peatonal estrecha (±0,83 m transitables) del mismo
// paso: no la usan el tráfico ni los vehículos.
registrarPaso(nombrePaso,[[semiPaso,2,false,0,0,estaciones,false,false],[.95,1,false,0,0,rutaEscalera,false,true]],
 {celda:'5_27',niveles:{[claveVia]:-2},excavacion:mascara()})
// Corredor excavado (losa, muros y zanja): los caminantes de vida.js no
// trazan rutas de andén a la cota del terreno sobre él.
export function enCorredor(x,z){
 if(x<1268||x>1310||z<6748||z>6835)return false
 const {s,d}=local(x,z)
 return s>=-.1&&s<=largo+.1&&abs(d)<=bordeLosa||enZanja(s,d)
}

// ── Plaza sobre la losa ───────────────────────────────────────────────────
// Franja oriental: rampa suave (10 %) desde la losa hasta el relieve, en el
// espacio público entre la vía y la torre de Allianz (cara occidental de su
// huella catastral) o, más al sur, hasta 18 m del eje.
const caraAllianz=[[1290.8,6750.8],[1302.5,6773.2],[1308.2,6779.3],[1315.1,6784],[1319.6,6786]]
export const limiteEste=(()=>{
 const tabla=[]
 for(let s=0;s<=largo+1e-6;s+=1){
  const [x,z]=punto(s),[nx,nz]=(()=>{const [a,b]=punto(s,1);return [a-x,b-z]})()
  let mejor=18
  for(let i=1;i<caraAllianz.length;i++){
   const [a,b]=[caraAllianz[i-1],caraAllianz[i]],ex=b[0]-a[0],ez=b[1]-a[1]
   const den=nx*ez-nz*ex
   if(abs(den)<1e-9)continue
   const t=((a[0]-x)*ez-(a[1]-z)*ex)/den,r=((a[0]-x)*nz-(a[1]-z)*nx)/den
   if(t>0&&r>=0&&r<=1)mejor=min(mejor,t-.12)
  }
  tabla.push(mejor)
 }
 return s=>{const i=max(0,min(tabla.length-2,floor(s))),f=max(0,min(1,s-i));return tabla[i]*(1-f)+tabla[i+1]*f}
})()

// Anfiteatro: centro sobre el arco del predio 2220107278 (que lo limita por el
// occidente) y el contorno visible en la sombra de la cenital. Gradas en el
// semicírculo que mira a la losa, de la plataforma hasta la cota de la plaza.
export const centroAnfiteatro=[1284.5,6796]
const ca=local(...centroAnfiteatro)
export const anfiteatro={s:ca.s,d:ca.d,interior:2,exterior:8,gradas:5}
const marco=(()=>{const [a,b]=punto(ca.s),[c,e]=punto(ca.s,1);return {nx:c-a,nz:e-b}})()
const radioLosa=bordeLosa+ca.d<0?-(ca.d+bordeLosa):0
// Plataforma ovalada al poniente de las gradas.
export const escenario={c:[centroAnfiteatro[0]-marco.nx*2.2,centroAnfiteatro[1]-marco.nz*2.2],a:2.2,b:3.6}
const enEscenario=(x,z)=>{
 const dx=x-escenario.c[0],dz=z-escenario.c[1],p=dx*marco.nx+dz*marco.nz,q=-dx*marco.nz+dz*marco.nx
 return (p/escenario.a)**2+(q/escenario.b)**2<=1
}
// Cotas de las gradas: la primera a 0,45 m o menos sobre el relieve de su borde
// interior (se sube desde la plaza); la última en la cota de la losa.
const memoria=new WeakMap()
export function cotasGradas(altura){
 if(memoria.has(altura))return memoria.get(altura)
 const {interior,gradas}=anfiteatro,[cx,cz]=centroAnfiteatro
 let bajo=Infinity
 for(let a=-PI/2;a<=PI/2+1e-6;a+=PI/24){
  const ux=marco.nx*cos(a)-marco.nz*sin(a),uz=marco.nz*cos(a)+marco.nx*sin(a)
  bajo=min(bajo,altura(cx+ux*interior,cz+uz*interior))
 }
 const tope=cotaLosa(ca.s),primera=bajo+.42,paso=(tope-primera)/(gradas-1)
 const huella=(radioLosa-interior)/gradas
 const r={primera,paso,tope,huella,cota:k=>k<=0?null:k>=gradas?tope:primera+(k-1)*paso}
 // Sin memorizar mientras el relieve fino no está cargado (altura = lejana).
 if(altura(cx,cz)!==lejana(cx,cz))memoria.set(altura,r)
 return r
}
// Índice de grada de un punto (0 fuera, 1..gradas), o null si no está en el semicírculo.
export function grada(x,z,altura){
 const [cx,cz]=centroAnfiteatro,dx=x-cx,dz=z-cz,r=hypot(dx,dz)
 const {interior,exterior,gradas}=anfiteatro
 if(r<interior||r>exterior||dx*marco.nx+dz*marco.nz<0)return null
 const {huella}=cotasGradas(altura)
 return min(gradas,ceil((r-interior)/huella-1e-9))
}

// Fuente octogonal sobre la losa (imagen satelital): borde de piedra de 0,55 m.
export const fuente={c:[1300.6,6817.5],r:3.4,borde:.45,alto:.55,agua:.32}
export function enFuente(x,z,m=0){
 const dx=x-fuente.c[0],dz=z-fuente.c[1],a=atan2(dz,dx)
 const sector=floor((a+PI/8)/(PI/4)),centro=sector*PI/4
 return dx*cos(centro)+dz*sin(centro)<=(fuente.r+m)*cos(PI/8)
}

// Cota absoluta transitable sobre la losa, la franja oriental y las gradas.
// Fuera de ellas, null.
export function cotaPeatonal(x,z,altura){
 const {s,d}=local(x,z)
 if(s<bocaNorte||s>bocaSur)return null
 if(enFuente(x,z))return null
 if(abs(d)<=bordeLosa)return cotaLosa(s)
 if(d>bordeLosa){
  if(d>limiteEste(s))return null
  const y=cotaLosa(s)-pendienteFranja*(d-bordeLosa),suelo=altura(x,z)+sobreSuelo
  return y>suelo?y:null
 }
 const k=grada(x,z,altura)
 if(k)return cotasGradas(altura).cota(k)
 if(enEscenario(x,z))return altura(x,z)+.42
 return null
}
// Consulta de pasarelas.js: desnivel sobre el relieve. Un salto de más de
// medio metro no se sube, como en los demás pisos.
export const cajaPiso=[1265,1325,6745,6835]
export function pisoBavaria(x,z,previo,altura){
 const y=cotaPeatonal(x,z,altura)
 if(y===null)return 0
 const h=y-altura(x,z)
 if(h<.03)return 0
 return abs(h-previo)<.49?h:0
}

// ── Colisiones a ras de suelo ────────────────────────────────────────────
// Muros y caras que suben más de 0,45 m sobre el relieve vecino. Sobre la
// plaza manda pisoBavaria y bajo la losa, el ancho del paso.
export function solidos(altura){
 const lista=[]
 const pieza=(a,b,grosor)=>{
  const L=hypot(b[0]-a[0],b[1]-a[1])
  if(L<.05)return
  lista.push([(a[0]+b[0])/2,(a[1]+b[1])/2,L,grosor,atan2(b[1]-a[1],b[0]-a[0])])
 }
 const {s:sc}=anfiteatro,cuerda=sqrt(max(0,anfiteatro.exterior**2-radioLosa**2))
 // Muro occidental, salvo donde empalman las gradas.
 for(let s=bocaNorte;s<bocaSur-1e-6;s+=2){
  const e=min(bocaSur,s+2)
  if(e>sc-cuerda&&s<sc+cuerda)continue
  // Hueco de la escalera occidental.
  for(const [a,b] of fueraHueco(s,e))pieza(punto(a,-bordeLosa+.2),punto(b,-bordeLosa+.2),.4)
 }
 // Muretes de la zanja de la escalera, fuera de la losa.
 for(const s of [escalon.s0-.1,escalon.s1+.1])pieza(punto(s,-bordeLosa),punto(s,escalon.fin),.2)
 // Frentes de las bocas sobre los muros y la franja oriental.
 for(const s of [bocaNorte,bocaSur]){
  pieza(punto(s,-bordeLosa),punto(s,-caraMuro+.02),.5)
  pieza(punto(s,caraMuro-.02),punto(s,limiteEste(s)),.5)
 }
 // Borde de la franja oriental donde queda alta sobre el relieve.
 for(let s=bocaNorte;s<bocaSur-1e-6;s+=2){
  const e=min(bocaSur,s+2),dm=limiteEste((s+e)/2),[x,z]=punto((s+e)/2,dm)
  if(cotaLosa((s+e)/2)-pendienteFranja*(dm-bordeLosa)-altura(x,z)>.45)pieza(punto(s,limiteEste(s)),punto(e,limiteEste(e)),.4)
 }
 // Contorno exterior de las gradas y sus costados.
 const [cx,cz]=centroAnfiteatro,{exterior,interior}=anfiteatro
 const dir=a=>[marco.nx*cos(a)-marco.nz*sin(a),marco.nz*cos(a)+marco.nx*sin(a)]
 for(let a=-PI/2;a<PI/2-1e-6;a+=PI/16){
  const [u1,v1]=dir(a),[u2,v2]=dir(a+PI/16)
  const A=[cx+u1*exterior,cz+v1*exterior],B=[cx+u2*exterior,cz+v2*exterior]
  // Sólo el tramo al poniente de la losa: donde la toca, la grada alta empalma con ella.
  if(local(...A).d>-bordeLosa-.2||local(...B).d>-bordeLosa-.2)continue
  pieza(A,B,.35)
 }
 const {huella}=cotasGradas(altura)
 for(const a of [-PI/2,PI/2]){
  const [u,v]=dir(a)
  pieza([cx+u*(interior+huella),cz+v*(interior+huella)],[cx+u*exterior,cz+v*exterior],.35)
 }
 return lista
}
// Gancho de sedes.js (murosSector): rectángulos de colisión de la celda 5_27.
let alturaColision=null
export function obstaculosTerrazas(id,rect){
 if(id!=='5_27'||!alturaColision)return
 for(const [x,z,ancho,largo2,giro] of solidos(alturaColision))rect(x,z,ancho,largo2,giro)
}
// La celda se registra en sedes.js para sus colisiones; la estructura vive en
// su propio grupo (ver cierreBavaria más abajo) y aquí no se dibuja nada.
export function* dibujar(){}
export async function prepararCelda(id){
 if(id!=='5_27'||alturaColision)return
 const relieve=await import('./relieve.js')
 await relieve.cargarPagina(1290,6790)
 alturaColision=relieve.altura
}

// ── Geometría ────────────────────────────────────────────────────────────
// Caras en coordenadas absolutas: b.face(material, puntos, color, uv). Batch
// toma la normal de (B − A) × (C − A); cada cara declara hacia dónde mira.
const muroLadrillo='#a5573e',concreto='#b3afa5',concretoOscuro='#99958c',pretil='#cdc8bc'
const terracota='#cbb299',franjaGris='#b9b3a8',andenLadrillo='#b0705a'
function emitir(b,m,c,p,uv,{mira,abajo}={}){
 const [A,B,C]=p
 const ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=C[0]-A[0],vy=C[1]-A[1],vz=C[2]-A[2]
 const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
 let invertir=false
 if(mira){
  const cx=p.reduce((s,q)=>s+q[0],0)/p.length,cz=p.reduce((s,q)=>s+q[2],0)/p.length
  invertir=nx*(mira[0]-cx)+nz*(mira[1]-cz)<0
 }else invertir=abajo?ny>0:ny<0
 if(invertir){
  p=p.slice().reverse()
  if(uv){const r=[];for(let i=uv.length-2;i>=0;i-=2)r.push(uv[i],uv[i+1]);uv=r}
 }
 b.face(m,p,c,uv??p.flatMap(([x,,z])=>[x*.42,z*.42]))
}
// Paño vertical de A a B con base y remate en cada extremo, mirando hacia 'mira'.
function pared(b,m,c,A,B,y0a,y1a,y0b,y1b,mira){
 if(y1a-y0a<.005&&y1b-y0b<.005)return
 const L=hypot(B[0]-A[0],B[1]-A[1])
 emitir(b,m,c,[[A[0],y0a,A[1]],[B[0],y0b,B[1]],[B[0],y1b,B[1]],[A[0],y1a,A[1]]],
  [0,y0a*.58,L*.52,y0b*.58,L*.52,y1b*.58,0,y1a*.58],{mira})
}
// Cara horizontal (o con cota variable) hacia arriba o, con 'abajo', hacia abajo.
function plano(b,m,c,p,y,abajo=false,uv){
 const q=p.map(([x,z])=>[x,typeof y==='function'?y(x,z):y,z])
 if(q.length<=4){emitir(b,m,c,q,uv?.(q),{abajo});return}
 // Polígono convexo: abanico de triángulos.
 for(let i=1;i+1<q.length;i++)emitir(b,m,c,[q[0],q[i],q[i+1]],null,{abajo})
}
const hacia=(s,d)=>punto(s,d)
function* calzadaYAndenes(b,n,altura){
 const paso=n===2?2:4,road=q=>q.flatMap(([x,,z])=>[x/6.3,z/6.3])
 const via=(t,d)=>{const [x,z]=punto(t,d);return cotaVia(x,z,altura)+.185}
 for(let s=0;s<largo-1e-6;s+=paso){
  const e=min(largo,s+paso)
  const fila=(d0,d1,dy)=>[[s,d0],[e,d0],[e,d1],[s,d1]].map(([t,d])=>{const [x,z]=punto(t,d);return [x,via(t,d)+dy,z]})
  emitir(b,'road','#bcbcbf',fila(-semiCalzada,semiCalzada,0),road(fila(-semiCalzada,semiCalzada,0)))
  if(n){
   // Línea central interrumpida y bordes de calzada.
   if(floor(s/4)%2===0)emitir(b,'paint','#e6e4d8',fila(-.06,.06,.016))
   emitir(b,'paint','#e6e4d8',fila(-semiCalzada+.23,-semiCalzada+.35,.016))
   emitir(b,'paint','#e6e4d8',fila(semiCalzada-.35,semiCalzada-.23,.016))
  }
  for(const sg of [-1,1]){
   // Andén de ladrillo y sardinel hacia la calzada.
   emitir(b,'pavers',andenLadrillo,fila(sg<0?-caraMuro:semiCalzada,sg<0?-semiCalzada:caraMuro,anden))
   const i0=punto(s,sg*semiCalzada),i1=punto(e,sg*semiCalzada),ys=via(s,sg*semiCalzada),ye=via(e,sg*semiCalzada)
   pared(b,'cement','#b4afa4',i0,i1,ys-.02,ys+anden,ye-.02,ye+anden,hacia(s,0))
  }
  if(s%8===0)yield
 }
}
// Muros del corredor: dentro, del andén al intradós; en las aproximaciones,
// del andén al relieve vecino si éste queda por encima.
function* muros(b,n,altura){
 const paso=n===2?2:4
 const tonos=['#c23b5a','#3a8fb7','#e0b437','#4aa36b','#7b4aa3']
 for(let s=0;s<largo-1e-6;s+=paso){
  const e=min(largo,s+paso),centro=hacia((s+e)/2,0)
  for(const sg of [-1,1]){
   const A=punto(s,sg*caraMuro),B=punto(e,sg*caraMuro)
   const ya=cotaVia(...A,altura)+.185+anden,yb=cotaVia(...B,altura)+.185+anden
   const cubierto=s>=bocaNorte-1e-6&&e<=bocaSur+1e-6
   let ta,tb
   if(cubierto){ta=bajoVigas(s)+cantoVigas;tb=bajoVigas(e)+cantoVigas}
   else{
    // Coronación a 0,3 m sobre el relieve vecino, como un sardinel: nunca a ras del suelo.
    const ex=t=>{const [x,z]=punto(t,sg*(caraMuro+.4));return altura(x,z)+.3}
    ta=max(ya,ex(s));tb=max(yb,ex(e))
   }
   const za=min(1.1,ta-ya),zb=min(1.1,tb-yb)
   const hueco=sg<0&&cubierto&&enHueco(s,e)
   if(hueco){
    // Abertura de la escalera occidental: muro sólo a sus lados.
    for(const [a,c] of fueraHueco(s,e)){
     const P=punto(a,-caraMuro),Q=punto(c,-caraMuro),y0=cotaVia(...P,altura)+.185+anden,y1=cotaVia(...Q,altura)+.185+anden
     const t0=bajoVigas(a)+cantoVigas,t1=bajoVigas(c)+cantoVigas
     pared(b,'cement','#77736c',P,Q,y0,y0+1.1,y1,y1+1.1,centro)
     pared(b,'cement',concreto,P,Q,y0+1.1,t0,y1+1.1,t1,centro)
    }
   }else{
    pared(b,'cement','#77736c',A,B,ya,ya+za,yb,yb+zb,centro)
    pared(b,'cement',concreto,A,B,ya+za,ta,yb+zb,tb,centro)
   }
   if(!cubierto&&n){
    const C=punto(s,sg*(caraMuro+.4)),D=punto(e,sg*(caraMuro+.4))
    emitir(b,'cement',pretil,[[A[0],ta,A[1]],[B[0],tb,B[1]],[D[0],tb,D[1]],[C[0],ta,C[1]]])
   }
   if(cubierto&&n&&floor(s/paso)%3===1&&!hueco){
    // Al oriente, persianas de locales cerrados; al poniente, grafitis sin texto.
    const off=sg*(caraMuro-.03),Q=t=>punto(t,off),u0=s+.5,u1=e-.5
    if(u1-u0>.8){
     if(sg>0){
      pared(b,'steel','#8f9392',Q(u0),Q(u1),ya+.02,ya+2.7,yb+.02,yb+2.7,centro)
      pared(b,'solid','#3b3f42',Q(u0),Q(u1),ya+2.7,ya+2.95,yb+2.7,yb+2.95,centro)
     }else{
      const w=u1-u0,t=tonos[floor(s)%tonos.length],t2=tonos[(floor(s)+2)%tonos.length]
      pared(b,'solid',t,Q(u0),Q(u0+w*.62),ya+.5,ya+1.9,yb+.4,yb+1.7,centro)
      pared(b,'solid',t2,Q(u0+w*.5),Q(u1),ya+.9,ya+2.3,yb+.8,yb+2.1,centro)
     }
    }
   }
  }
  if(s%8===0)yield
 }
}
// Losa: intradós, vigas transversales cada 5,55 m, pilastras, luminarias y frentes.
function* estructura(b,n,altura){
 const sv=[]
 for(let s=bocaNorte+.3;s<bocaSur-1;s+=5.55)sv.push(s)
 sv.push(bocaSur-.3)
 const marcos=[bocaNorte,...sv,bocaSur]
 for(let i=0;i+1<marcos.length;i++){
  const s=marcos[i],e=marcos[i+1]
  const P=(t,d)=>{const [x,z]=punto(t,d);return [x,bajoVigas(t)+cantoVigas,z]}
  emitir(b,'cement','#a29e95',[P(s,-caraMuro),P(e,-caraMuro),P(e,caraMuro),P(s,caraMuro)],null,{abajo:true})
 }
 yield
 for(const s of sv){
  const a=s-.22,c=s+.22,yb=bajoVigas(s),yt=yb+cantoVigas
  const A=punto(a,-caraMuro),B=punto(a,caraMuro),C=punto(c,caraMuro),D=punto(c,-caraMuro)
  plano(b,'cement',concretoOscuro,[A,B,C,D],yb,true)
  pared(b,'cement',concretoOscuro,A,B,yb,yt,yb,yt,hacia(s-2,0))
  pared(b,'cement',concretoOscuro,D,C,yb,yt,yb,yt,hacia(s+2,0))
  for(const sg of [-1,1]){
   // Pilastra adosada al muro, fuera del ancho transitable.
   const o=sg*caraMuro,i=sg*(caraMuro-.15),piso=cotaVia(...punto(s,o),altura)+.185+anden
   const P1=punto(a-.08,o),P2=punto(a-.08,i),P3=punto(c+.08,i),P4=punto(c+.08,o)
   pared(b,'cement','#a39f95',P1,P2,piso,yb,piso,yb,hacia(s-3,sg*caraMuro))
   pared(b,'cement','#a39f95',P2,P3,piso,yb,piso,yb,hacia(s,0))
   pared(b,'cement','#a39f95',P3,P4,piso,yb,piso,yb,hacia(s+3,sg*caraMuro))
   if(n){
    // Luminaria cálida bajo la viga, sobre la pilastra.
    const l0=punto(s-.35,sg*(caraMuro-.22)),l1=punto(s+.35,sg*(caraMuro-.22))
    pared(b,'warm','#ffffff',l0,l1,yb-.5,yb-.25,yb-.5,yb-.25,hacia(s,0))
   }
  }
 }
 yield
 // Frentes de las bocas: viga de borde de 1,3 m con pretil y baranda.
 for(const [s,sentido] of [[bocaNorte,-1],[bocaSur,1]]){
  const yb=bajoVigas(s)-.1,yt=cotaLosa(s),A=punto(s,-bordeLosa),B=punto(s,bordeLosa)
  const fuera=hacia(s+sentido*5,0),dentro=hacia(s-sentido*5,0)
  const a2=punto(s-sentido*.25,-bordeLosa),b2=punto(s-sentido*.25,bordeLosa)
  pared(b,'cement','#bdb8ad',A,B,yb,yt+.95,yb,yt+.95,fuera)
  pared(b,'cement','#bdb8ad',a2,b2,yt,yt+.95,yt,yt+.95,dentro)
  plano(b,'cement',pretil,[A,B,b2,a2],yt+.95)
  const c2=punto(s-sentido*.6,-bordeLosa),d2=punto(s-sentido*.6,bordeLosa)
  plano(b,'cement',concretoOscuro,[A,B,d2,c2],yb,true)
  pared(b,'cement',concretoOscuro,c2,d2,yb,yb+.1,yb,yb+.1,dentro)
  if(n){
   // Aviso «Parqueadero Público · Parque Central Bavaria»: solo en la boca sur
   // (foto 2871 Cra 13a, abr. 2025, rumbo 15), en la mitad oriental de la viga.
   // En la boca norte (foto 2932 Cra 13a) el frente es de concreto sin aviso.
   if(sentido>0){
    const A=punto(s+.03,.6),B=punto(s+.03,6),y0=yb+.55,y1=yb+1.6
    if(materialAviso())emitir(b,'avisoBavaria','#ffffff',[[A[0],y0,A[1]],[B[0],y0,B[1]],[B[0],y1,B[1]],[A[0],y1,A[1]]],[0,0,1,0,1,1,0,1],{mira:fuera})
    else pared(b,'solid','#1f7a44',A,B,y0,y1,y0,y1,fuera)
   }
   // Baranda metálica sobre el pretil.
   for(let d=-bordeLosa+.1;d<bordeLosa;d+=n===2?1.2:2.4)
    pared(b,'steel','#3b3f42',punto(s-sentido*.12,d),punto(s-sentido*.12,d+.06),yt+.95,yt+1.25,yt+.95,yt+1.25,fuera)
   pared(b,'steel','#3b3f42',punto(s-sentido*.12,-bordeLosa),punto(s-sentido*.12,bordeLosa),yt+1.2,yt+1.26,yt+1.2,yt+1.26,fuera)
  }
 }
 yield
}
// Plaza sobre la losa y la franja oriental, con franjas grises cada 6 m
// alineadas al mundo (como las de la plaza de centroIntegral.js).
const cotaPlaza=(s,d,altura)=>{
 if(d<=bordeLosa)return cotaLosa(s)
 const [x,z]=punto(s,d)
 return max(cotaLosa(s)-pendienteFranja*(d-bordeLosa),altura(x,z)+sobreSuelo)
}
function* plaza(b,n,altura){
 const ds=n===2?2:4
 for(let s=bocaNorte;s<bocaSur-1e-6;s+=ds){
  const e=min(bocaSur,s+ds),cortes=[-bordeLosa,-3.25,0,3.25,bordeLosa]
  const de=min(limiteEste(s),limiteEste(e))
  for(let d=bordeLosa+1.5;d<de-.3;d+=1.5)cortes.push(d)
  cortes.push(de)
  for(let i=0;i+1<cortes.length;i++){
   const d0=cortes[i],d1=cortes[i+1]
   const v=[[s,d0],[e,d0],[e,d1],[s,d1]].map(([t,d])=>{const [x,z]=punto(t,d);return [x,cotaPlaza(t,d,altura),z]})
   // Donde la franja ya está a ras, el suelo lo dibuja la ciudad.
   if(d0>bordeLosa&&v.every(([x,y,z])=>y<=altura(x,z)+sobreSuelo+.005))continue
   emitir(b,'pavers',terracota,v)
  }
  if(floor(s/ds)%4===0)yield
 }
 if(!n)return
 // Franjas grises de 0,4 m sobre la losa, 2 cm por encima del adoquín.
 const xs=[],zs=[]
 for(let s=bocaNorte;s<=bocaSur;s+=2)for(const d of [-bordeLosa,bordeLosa]){const [x,z]=punto(s,d);xs.push(x);zs.push(z)}
 for(const eje of [0,1]){
  const lo=Math.ceil(min(...(eje?zs:xs))/6)*6,hi=max(...(eje?zs:xs))
  const o0=min(...(eje?xs:zs)),o1=max(...(eje?xs:zs))
  for(let t=lo;t<hi;t+=6){
   const pts=[]
   for(let o=o0;o<=o1;o+=.5){
    const [x,z]=eje?[o,t]:[t,o],{s,d}=local(x,z)
    if(s>=bocaNorte+.4&&s<=bocaSur-.4&&abs(d)<=bordeLosa-.3&&!enFuente(x,z,.3))pts.push(o)
   }
   let i=0
   while(i<pts.length){
    let j=i
    while(j+1<pts.length&&pts[j+1]-pts[j]<.6)j++
    if(pts[j]-pts[i]>=1){
     const r=eje?[[pts[i],t-.2],[pts[j],t-.2],[pts[j],t+.2],[pts[i],t+.2]]:[[t-.2,pts[i]],[t+.2,pts[i]],[t+.2,pts[j]],[t-.2,pts[j]]]
     plano(b,'paving',franjaGris,r,(x,z)=>cotaLosa(local(x,z).s)+.02)
    }
    i=j+1
   }
  }
  yield
 }
}
// Pretiles y paños exteriores: occidente (salvo las gradas), borde de la
// franja donde queda alta sobre el relieve y paños de las bocas.
function* bordes(b,n,altura){
 const {s:sc}=anfiteatro,cuerda=sqrt(max(0,anfiteatro.exterior**2-radioLosa**2))
 const paso=n===2?2:4
 for(let s=bocaNorte;s<bocaSur-1e-6;s+=paso){
  const e=min(bocaSur,s+paso),libre=e>sc-cuerda&&s<sc+cuerda
  const ya=cotaLosa(s),yb=cotaLosa(e),oeste=hacia((s+e)/2,-40),centro=hacia((s+e)/2,0)
  if(!libre){
   const A=punto(s,-bordeLosa),B=punto(e,-bordeLosa)
   // Sobre la escalera occidental el muro es un dintel desde el intradós.
   for(const [a,c] of [[s,e]].flatMap(([a,c])=>enHueco(a,c)?[[a,max(a,escalon.s0)],[max(a,escalon.s0),min(c,escalon.s1)],[min(c,escalon.s1),c]]:[[a,c]])){
    if(c-a<.01)continue
    const P=punto(a,-bordeLosa),Q=punto(c,-bordeLosa),dintel=enHueco(a+.001,c-.001)&&a>=escalon.s0-1e-9&&c<=escalon.s1+1e-9
    pared(b,'brick',muroLadrillo,P,Q,dintel?bajoVigas(a)+cantoVigas:altura(...P)-.3,cotaLosa(a),dintel?bajoVigas(c)+cantoVigas:altura(...Q)-.3,cotaLosa(c),oeste)
   }
   if(n){
    const C=punto(s,-bordeLosa+.25),D=punto(e,-bordeLosa+.25)
    pared(b,'cement',pretil,A,B,ya,ya+.95,yb,yb+.95,oeste)
    pared(b,'cement',pretil,C,D,ya,ya+.95,yb,yb+.95,centro)
    plano(b,'cement',pretil,[A,B,D,C],(x,z)=>cotaLosa(local(x,z).s)+.95)
   }
  }
  // Borde oriental de la franja.
  const da=limiteEste(s),db=limiteEste(e),E=punto(s,da),F=punto(e,db)
  const ta=cotaPlaza(s,da,altura),tb=cotaPlaza(e,db,altura)
  const sa=altura(...E),sb=altura(...F),este=hacia((s+e)/2,60)
  if(ta>sa+sobreSuelo+.02||tb>sb+sobreSuelo+.02){
   pared(b,'brick',muroLadrillo,E,F,sa-.3,ta,sb-.3,tb,este)
   if(n&&(ta>sa+.7||tb>sb+.7)){
    const G=punto(s,da-.25),H=punto(e,db-.25)
    pared(b,'cement',pretil,E,F,ta,ta+.9,tb,tb+.9,este)
    pared(b,'cement',pretil,G,H,ta-.02,ta+.9,tb-.02,tb+.9,centro)
    plano(b,'cement',pretil,[E,F,H,G],(x,z)=>{const q=local(x,z);return cotaPlaza(q.s,limiteEste(q.s),altura)+.9})
   }
  }
  if(floor(s/paso)%4===0)yield
 }
 // Paños de las bocas sobre la franja oriental y el muro occidental.
 for(const [s,sentido] of [[bocaNorte,-1],[bocaSur,1]]){
  const fuera=hacia(s+sentido*20,0),de=limiteEste(s),pts=[]
  for(let d=bordeLosa;d<de-.2;d+=1)pts.push(d)
  pts.push(de)
  for(let i=0;i+1<pts.length;i++){
   const A=punto(s,pts[i]),B=punto(s,pts[i+1]),ta=cotaPlaza(s,pts[i],altura),tb=cotaPlaza(s,pts[i+1],altura)
   pared(b,'brick',muroLadrillo,A,B,altura(...A)-.3,ta,altura(...B)-.3,tb,fuera)
   if(n&&ta-altura(...A)>.7){
    const C=punto(s-sentido*.25,pts[i]),D=punto(s-sentido*.25,pts[i+1])
    pared(b,'cement',pretil,A,B,ta,ta+.9,tb,tb+.9,fuera)
    pared(b,'cement',pretil,C,D,ta-.02,ta+.9,tb-.02,tb+.9,hacia(s-sentido*20,pts[i]))
    plano(b,'cement',pretil,[A,B,D,C],(ta+tb)/2+.9)
   }
  }
  // Muro del túnel bajo la franja: del andén al intradós, entre la cara y el borde.
  const E0=punto(s,caraMuro),E1=punto(s,bordeLosa),W0=punto(s,-bordeLosa),W1=punto(s,-caraMuro)
  const pie=cotaVia(...E0,altura)+.185+anden,y=cotaLosa(s)
  pared(b,'cement',concreto,E0,E1,pie,y-espesorLosa,pie,y-espesorLosa,fuera)
  pared(b,'brick',muroLadrillo,W0,W1,altura(...W0)-.3,y,altura(...W1)-.3,y,fuera)
  const pieO=cotaVia(...W1,altura)+.185+anden
  pared(b,'cement',concreto,W1,W0,pieO,altura(...W1)-.3,pieO,altura(...W0)-.3,fuera)
 }
 yield
}
// Gradas del anfiteatro y plataforma ovalada.
function* teatro(b,n,altura){
 const [cx,cz]=centroAnfiteatro,{interior,exterior,gradas}=anfiteatro
 const {huella,cota}=cotasGradas(altura)
 const seg=n===2?24:12
 const dir=a=>[marco.nx*cos(a)-marco.nz*sin(a),marco.nz*cos(a)+marco.nx*sin(a)]
 const radios=[]
 for(let k=0;k<=gradas;k++)radios.push(interior+k*huella)
 radios.push(exterior)
 // Recorte por el borde de la losa: las gradas sólo al poniente de d = −6,5.
 const recortar=p=>{
  const f=q=>-bordeLosa-local(q[0],q[1]).d,out=[]
  for(let i=0;i<p.length;i++){
   const A=p[i],B=p[(i+1)%p.length],fa=f(A),fb=f(B)
   if(fa>=0)out.push(A)
   if(fa>=0!==fb>=0){const t=fa/(fa-fb);out.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t])}
  }
  return out
 }
 const fuera=q=>local(q[0],q[1]).d<=-bordeLosa+1e-6
 for(let i=0;i<seg;i++){
  const a0=-PI/2+i*PI/seg,a1=a0+PI/seg,[u0,v0]=dir(a0),[u1,v1]=dir(a1)
  for(let k=1;k<radios.length;k++){
   const r0=radios[k-1],r1=radios[k],y=cota(min(k,gradas))
   const q=recortar([[cx+u0*r0,cz+v0*r0],[cx+u0*r1,cz+v0*r1],[cx+u1*r1,cz+v1*r1],[cx+u1*r0,cz+v1*r0]])
   if(q.length>=3)plano(b,k%2?'paving':'pavers',k%2?'#c9c2b4':terracota,q,y)
   // Contrahuella en el borde interior, mirando al escenario.
   const A=[cx+u0*r0,cz+v0*r0],B=[cx+u1*r0,cz+v1*r0]
   if(k<=gradas&&fuera(A)&&fuera(B)){
    const pie=k===1?min(altura(...A),altura(...B))-.1:cota(k-1)
    if(y>pie)pared(b,'cement','#b9b2a5',A,B,pie,y,pie,y,centroAnfiteatro)
   }
  }
  // Cara exterior del semicírculo hasta el relieve, con pretil.
  const A=[cx+u0*exterior,cz+v0*exterior],B=[cx+u1*exterior,cz+v1*exterior]
  if(fuera(A)&&fuera(B)){
   const y=cota(gradas),lejos=[cx+(u0+u1)*exterior,cz+(v0+v1)*exterior]
   pared(b,'brick',muroLadrillo,A,B,altura(...A)-.3,y,altura(...B)-.3,y,lejos)
   if(n)pared(b,'cement',pretil,A,B,y,y+.9,y,y+.9,lejos)
  }
  if(i%6===5)yield
 }
 // Costados escalonados sobre el diámetro, vistos desde el escenario.
 const oeste=[cx-marco.nx*20,cz-marco.nz*20]
 for(const a of [-PI/2,PI/2]){
  const [u,v]=dir(a)
  for(let k=1;k<radios.length;k++){
   const A=[cx+u*radios[k-1],cz+v*radios[k-1]],B=[cx+u*radios[k],cz+v*radios[k]]
   if(!fuera(A)||!fuera(B))continue
   const y=cota(min(k,gradas))
   pared(b,'brick',muroLadrillo,A,B,altura(...A)-.2,y,altura(...B)-.2,y,oeste)
  }
 }
 yield
 // Plataforma ovalada de losetas claras, 0,42 m sobre el relieve.
 const lados=n===2?28:14,{c,a:ea,b:eb}=escenario,borde=[]
 for(let i=0;i<lados;i++){
  const t=i*2*PI/lados,p=ea*cos(t),q=eb*sin(t)
  borde.push([c[0]+marco.nx*p-marco.nz*q,c[1]+marco.nz*p+marco.nx*q])
 }
 for(let i=0;i<lados;i++){
  const A=borde[i],B=borde[(i+1)%lados],lejos=[c[0]+(A[0]+B[0]-2*c[0])*3,c[1]+(A[1]+B[1]-2*c[1])*3]
  plano(b,'paving','#d8d2c4',[c,A,B],(x,z)=>altura(x,z)+.42)
  pared(b,'cement','#b9b2a5',A,B,altura(...A)+.1,altura(...A)+.42,altura(...B)+.1,altura(...B)+.42,lejos)
 }
 yield
}
// Fuente octogonal sobre la losa.
function* fuenteOctogonal(b,n){
 const {c,r,borde,alto,agua}=fuente,y=cotaLosa(local(...c).s)
 const anillo=radio=>Array.from({length:8},(_,i)=>{const a=PI/8+i*PI/4;return [c[0]+radio*cos(a),c[1]+radio*sin(a)]})
 const exterior=anillo(r),interior=anillo(r-borde)
 for(let i=0;i<8;i++){
  const A=exterior[i],B=exterior[(i+1)%8],C=interior[i],D=interior[(i+1)%8]
  const lejos=[c[0]+(A[0]+B[0]-2*c[0])*3,c[1]+(A[1]+B[1]-2*c[1])*3]
  pared(b,'cement','#d9d0bf',A,B,y,y+alto,y,y+alto,lejos)
  pared(b,'cement','#cfc5b2',C,D,y+agua,y+alto,y+agua,y+alto,c)
  plano(b,'cement','#e3dccb',[A,B,D,C],y+alto)
 }
 plano(b,'solid','#2f5a5c',interior,y+agua)
 if(n===2){
  const s=anillo(.5),lejos=i=>[c[0]+(s[i][0]+s[(i+1)%8][0]-2*c[0])*5,c[1]+(s[i][1]+s[(i+1)%8][1]-2*c[1])*5]
  for(let i=0;i<8;i++)pared(b,'cement','#d9d0bf',s[i],s[(i+1)%8],y+agua,y+agua+.5,y+agua,y+agua+.5,lejos(i))
  plano(b,'cement','#e3dccb',s,y+agua+.5)
 }
 yield
}
// Escalera occidental: peldaños del andén a la plaza, muretes de concreto con
// grafitis, intradós sobre la abertura y baranda negra arriba.
export function cotasEscalon(altura){
 const {s,peldanos:N}=escalon
 const V0=cotaVia(...punto(s,-caraMuro),altura)+.185+anden,Vtop=altura(...punto(s,escalon.fin))+.05
 const r=(Vtop-V0)/N
 // Huella k (1..N): [t0, t1] medidos desde la cara del muro hacia el poniente.
 const huellas=[]
 for(let k=1;k<=N;k++){
  const t0=k<=3?(k-1)*.3:1.8+(k-4)*.3,t1=k<3?k*.3:k===3?1.8:1.8+(k-3)*.3
  huellas.push({k,t0,t1,y:V0+k*r})
 }
 return {V0,Vtop,r,huellas}
}
function* escaleraOeste(b,n,altura){
 const {s0,s1,fin}=escalon,{V0,huellas}=cotasEscalon(altura),dT=t=>-caraMuro-t
 for(const {t0,t1,y} of huellas){
  const A=punto(s0,dT(t0)),B=punto(s1,dT(t0)),C=punto(s1,dT(t1)),D=punto(s0,dT(t1))
  emitir(b,'paving','#b9b2a5',[[A[0],y,A[1]],[B[0],y,B[1]],[C[0],y,C[1]],[D[0],y,D[1]]])
  pared(b,'cement','#a8a196',A,B,y-(huellas[1].y-huellas[0].y)-.02,y,y-(huellas[1].y-huellas[0].y)-.02,y,hacia(escalon.s,0))
 }
 yield
 // Muretes laterales: bajo la losa hasta el intradós; fuera, 1 m sobre el relieve.
 const tLosa=bordeLosa-caraMuro,tFin=-caraMuro-fin
 for(const [s,lado] of [[s0,-1],[s1,1]]){
  const dentro=hacia(escalon.s,-8),afuera=t=>punto(s+lado*3,dT(t))
  const cortes=[0,tLosa]
  for(let t=tLosa+1;t<tFin;t+=1)cortes.push(t)
  cortes.push(tFin)
  for(let i=0;i+1<cortes.length;i++){
   const a=cortes[i],c=cortes[i+1],P=punto(s,dT(a)),Q=punto(s,dT(c))
   const bajo=c<=tLosa+1e-6
   const ya=bajo?bajoVigas(s)+cantoVigas:altura(...P)+1,yc=bajo?bajoVigas(s)+cantoVigas:altura(...Q)+1
   pared(b,'cement','#a7a39a',P,Q,V0-.3,ya,V0-.3,yc,dentro)
   if(bajo)continue
   const P2=punto(s+lado*.2,dT(a)),Q2=punto(s+lado*.2,dT(c))
   pared(b,'cement','#a7a39a',P2,Q2,altura(...P2)-.3,ya,altura(...Q2)-.3,yc,afuera(a))
   emitir(b,'cement',pretil,[[P[0],ya,P[1]],[Q[0],yc,Q[1]],[Q2[0],yc,Q2[1]],[P2[0],ya,P2[1]]])
   if(n===2){
    // Baranda negra sobre el murete.
    const R=punto(s+lado*.1,dT(a)),S=punto(s+lado*.1,dT(c))
    pared(b,'steel','#202326',R,S,ya+.85,ya+.9,yc+.85,yc+.9,dentro)
    pared(b,'steel','#202326',R,[R[0]+(S[0]-R[0])*.04,R[1]+(S[1]-R[1])*.04],ya,ya+.88,ya,ya+.88,dentro)
   }
  }
  if(n){
   // Grafitis sin texto en las caras interiores (pano 2872).
   const g=lado<0?['#3a8fb7','#e0b437']:['#c23b5a','#4aa36b']
   const P=punto(s+(-lado)*.02,dT(.9)),Q=punto(s+(-lado)*.02,dT(2.6))
   pared(b,'solid',g[0],P,Q,V0+.6,V0+1.7,V0+.6,V0+1.7,dentro)
   const P3=punto(s+(-lado)*.02,dT(2.4)),Q3=punto(s+(-lado)*.02,dT(3.6))
   pared(b,'solid',g[1],P3,Q3,V0+1.1,V0+2.2,V0+1.1,V0+2.2,dentro)
  }
 }
 // Intradós sobre la abertura, entre la cara del muro y el borde de la losa.
 const y=bajoVigas(escalon.s)+cantoVigas
 const A=punto(s0,-caraMuro),B=punto(s1,-caraMuro),C=punto(s1,-bordeLosa),D=punto(s0,-bordeLosa)
 emitir(b,'cement','#a29e95',[[A[0],y,A[1]],[B[0],y,B[1]],[C[0],y,C[1]],[D[0],y,D[1]]],null,{abajo:true})
 if(n){
  // Aplique redondo sobre la abertura.
  pared(b,'warm','#ffffff',punto(escalon.s-.18,-caraMuro+.03),punto(escalon.s+.18,-caraMuro+.03),y-.55,y-.25,y-.55,y-.25,hacia(escalon.s,0))
 }
 yield
}
export function* dibujarCierre(b,n,altura){
 yield* calzadaYAndenes(b,n,altura)
 yield* muros(b,n,altura)
 yield* estructura(b,n,altura)
 yield* plaza(b,n,altura)
 yield* bordes(b,n,altura)
 yield* teatro(b,n,altura)
 yield* fuenteOctogonal(b,n)
 yield* escaleraOeste(b,n,altura)
}

// Material del aviso de la boca sur, pintado una vez en un lienzo. Sin lienzo
// (pruebas en Node) se dibuja el tablero verde liso.
const refAviso={T:null,mats:null}
function materialAviso(){
 const {T,mats}=refAviso
 if(mats?.avisoBavaria)return true
 if(!T?.CanvasTexture||!mats||typeof document==='undefined')return false
 const c=document.createElement('canvas');c.width=1024;c.height=200
 const g=c.getContext('2d')
 if(!g)return false
 g.fillStyle='#1e7444';g.fillRect(0,0,1024,200)
 g.strokeStyle='#f2f5f0';g.lineWidth=9;g.strokeRect(10,10,1004,180)
 g.fillStyle='#f4f7f2';g.textAlign='center';g.textBaseline='alphabetic'
 g.font='bold 104px Arial, Helvetica, sans-serif'
 const t='Parqueadero Público',w=g.measureText(t).width
 g.save();g.translate(512,128);g.scale(Math.min(1,930/w),1);g.fillText(t,0,0);g.restore()
 g.font='bold 30px Arial, Helvetica, sans-serif'
 g.fillText('PARQUE   CENTRAL   BAVARIA',512,172)
 const mapa=new T.CanvasTexture(c)
 mapa.anisotropy=8;mapa.colorSpace=T.SRGBColorSpace
 mats.avisoBavaria=new T.MeshLambertMaterial({map:mapa})
 return true
}
// Grupo propio en la escena (registrado en pisos.js). Se construye al
// acercarse, en turnos de 1,2 ms, y se retira al alejarse.
export function cierreBavaria(T,scene,altura){
 const centro=[1292,6792],cerca=300,lejos=420
 let grupo=null,detalle=-1,pendiente=null,cargando=false
 function* construir(n){
  const {Batch}=await0.render
  refAviso.T=T;refAviso.mats=await0.render.mats
  const g=new T.Group()
  g.name='Cierre Parque Central Bavaria';g.matrixAutoUpdate=false
  const b=new Batch(g,false)
  yield* dibujarCierre(b,n,altura)
  yield* b.terminar()
  return g
 }
 const await0={render:null}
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
  if(!await0.render){
   if(!cargando){
    cargando=true
    Promise.all([import('./render.js'),import('./relieve.js').then(r=>r.cargarPagina(...centro))])
     .then(([r])=>{await0.render=r}).finally(()=>{cargando=false})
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
