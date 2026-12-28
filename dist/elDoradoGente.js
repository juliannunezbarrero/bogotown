// Gente de la Terminal 1: filas que avanzan, viajeros que jalan su maleta, quienes
// esperan en Llegadas y el personal. Las poses se hornean una vez por modelo
// (elDoradoPoses.js) en una textura de huesos y cada persona es una instancia, así
// que doscientas cuestan unas pocas llamadas de dibujo.
//
// CONTRATO con elDoradoAcceso.js
//  reparto(n,movil) entrega personas con guion propio: {u,v,y,a,anim,control(q,dt,t)}.
//  control mueve q.u, q.v, q.y, q.a y devuelve la velocidad de marcha en m/s; la
//  zancada sale de lo que avanzó de verdad. También manda en q.alfa y q.maleta
//  (0 nada, 1 de ruedas en la mano, 2 suelta al lado).
//  q.anim es la pose quieta: quieto, quieto2, espera, brazos, celular, manija, lado,
//   habla, habla2, escucha, tablero, cafe, busca, saluda, abrazo, cartel, tableta,
//   graba, flores, globos, toca, atiende, guardia, mano, hombros, sentado, sentadoCel,
//   sentadoHabla, carga (baúl), sube (al carro), agachado, tendido.
//  q.marcha es la de caminar; sin ella se escoge según lo que lleve: anda, jala,
//   empuja, morral, andaCel, jalaCel, andaCafe, andaMano, lento, lentoJala, corre.
//  q.mira=[u,v] gira la cabeza hacia ahí. q.morral=true le pone morral.
//  Relevo al entrar: control pone q.entra={puerta,nivel} en el umbral y desde ahí la
//   lleva este módulo; cuando termina fuera de la vista borra q.entra, pone
//   q.vuelve=true y vuelve a llamar a control.
//  Relevo al salir: recibir(q,{puerta,nivel}) devuelve otra función como control, que
//   se usa hasta que devuelva null. Sin ella la persona espera en el andén.
import {F1,F2,F3,rampas,mostradores,filas,bancas,mesas,locales,informacion,modulos1,quioscos,puertas,ida,chocaT1} from './elDoradoPlano.js'
import * as Plano from './elDoradoPlano.js'
import * as Movil from './elDoradoMovil.js'
import * as Acceso from './elDoradoAcceso.js'
import {luz} from './elDoradoLuz.js'
import {ANIM,inicio,FILAS,HUESOS,hornear,pielManos,zancada} from './elDoradoPoses.js'
import {MALETAS,TONOS,CARTELES,TABLETAS,utileria} from './elDoradoUtileria.js'
import {modeloPersona} from './modelosPersonas.js'
import {mobile as movil} from './telefono.js'
export {ANIM}
const {PI,sin,cos,min,max,atan2,floor,abs,sqrt}=Math,hypot=(a,b)=>sqrt(a*a+b*b) // Math.hypot es diez veces más lenta
// Primero los viajeros adultos, luego el personal (el último es vigilante) y al final
// los niños: elDoradoAcceso.js cuenta con ese orden.
const viajeros=movil?['hombre20','mujer07','oficina06','mujer14','hombre03']:['hombre20','mujer07','hombre17','mujer14','oficina06','mujer04','hombre07','mujer05','hombre12','mujer09','hombre03','mujer11','hombre05']
const personal=movil?['oficinaf04','vigilante01']:['oficinaf04','oficina05','oficinaf01','vigilante01'],niños=movil?['nina01']:['nina01','nino01']
export const modelos=[...viajeros,...personal,...niños]
const adultos=viajeros.length,primerNiño=adultos+personal.length
const CERCA=movil?6:12,TOPE_CERCA=movil?7:24,LEJOS=movil?55:105,VISTA=60
const mayor=k=>k==='hombre03'||k==='hombre05'
const niño=i=>i>=primerNiño
// A los niños nada les hace daño, ni a quien lleva uno de la mano o en los hombros.
export const intocable=q=>niño(q.modelo)||!!q.hijo||q.anim==='hombros'

// --- Azar repetible -------------------------------------------------------------
let semilla=20261221;const azar=()=>(semilla=semilla*16807%2147483647)/2147483647
const entre=(a,b)=>a+(b-a)*azar(),alguno=l=>l[floor(azar()*l.length)]
const unNiño=()=>primerNiño+floor(azar()*niños.length)
const angulo=e=>atan2(sin(e),cos(e))

// --- Rutas ----------------------------------------------------------------------
// Punto: [u, v, y, tras, rampa, enPunta]. tras: el tramo que llega ahí cruza un torniquete, una
// puerta de baño o el tabique de equipaje; rampa: es una escalera; enPunta: se
// llega y se sale recto, sin redondear, como ante un mostrador.
// Redondea las esquinas y guarda normales continuas para desviarse sin saltos.
export function trazar(puntos,y){
 const Q=puntos.map(p=>[p[0],p[1],p[2]??y,p[3]??0,p[4]??null,p[5]]).filter((p,i,l)=>!i||hypot(p[0]-l[i-1][0],p[1]-l[i-1][1])>.02),p=[]
 for(let i=0;i<Q.length;i++){
  const B=Q[i],A=Q[i-1],C=Q[i+1]
  if(!A||!C||B[4]||C[4]||B[5]){p.push(B);continue}
  const a=hypot(A[0]-B[0],A[1]-B[1]),c=hypot(C[0]-B[0],C[1]-B[1]),giro=abs(angulo(atan2(C[1]-B[1],C[0]-B[0])-atan2(B[1]-A[1],B[0]-A[0])))
  if(giro<.12){p.push(B);continue}
  if(giro>2.6){ // media vuelta: un semicírculo, para que quien va a un lado no salte al otro
   const x=(B[0]-A[0])/a,z=(B[1]-A[1])/a,R=min(.55,c*.3)
   for(let k=0;k<=8;k++){const g=k/8*PI;p.push([B[0]+x*(sin(g)-1)*R+z*(1-cos(g))*R,B[1]+z*(sin(g)-1)*R-x*(1-cos(g))*R,B[2],B[3],null])}
   continue
  }
  const r=min(1.15,a*.46,c*.46),P=[B[0]+(A[0]-B[0])*r/a,B[1]+(A[1]-B[1])*r/a],R=[B[0]+(C[0]-B[0])*r/c,B[1]+(C[1]-B[1])*r/c]
  for(let k=0;k<=5;k++){const t=k/5,m=1-t;p.push([m*m*P[0]+2*m*t*B[0]+t*t*R[0],m*m*P[1]+2*m*t*B[1]+t*t*R[1],B[2],k?max(0,B[3]&&C[3]):B[3],null])}
 }
 const r={p,y,acum:[0],n:[]};let l=0
 for(let i=1;i<p.length;i++)r.acum.push(l+=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))
 for(let i=0;i<p.length;i++){const A=p[max(0,i-1)],B=p[min(p.length-1,i+1)],h=hypot(B[0]-A[0],B[1]-A[1])||1;r.n.push([-(B[1]-A[1])/h,(B[0]-A[0])/h])}
 r.largo=l;return r
}
const enRuta=(r,s,o,des=0)=>{
 const a=r.acum,p=r.p;let i=o.tramo??1;if(i>=p.length||a[i-1]>s)i=1
 while(i<p.length-1&&a[i]<s)i++
 o.tramo=i
 const l=a[i]-a[i-1]||1,t=max(0,min(1,(s-a[i-1])/l)),A=p[i-1],B=p[i],N=r.n[i-1],M=r.n[i]
 o.u=A[0]+(B[0]-A[0])*t+(N[0]+(M[0]-N[0])*t)*des;o.v=A[1]+(B[1]-A[1])*t+(N[1]+(M[1]-N[1])*t)*des
 const y0=A[2]??r.y,y1=B[2]??r.y;o.y=y0+(y1-y0)*t;o.rampa=B[4];o.sR=s-a[i-1]
 o.rumboR=atan2(B[1]-A[1],B[0]-A[0]);return o
}
// Punto a d metros hacia adentro de una puerta y l a lo largo. Las de la curva traen
// normal y tangente; las rectas, sólo eje y posición. El número cambia con el piso.
const umbral=(p,d,l=0)=>p.nu!==undefined&&p.u!==undefined?[p.u-p.nu*d+p.tu*l,p.v-p.nv*d+p.tv*l]:p.eje==='u'?[p.c+l,Plano.NORTE-d]:[-d,p.c+l]
const numero=(p,nivel)=>p.num?.[nivel]??p.n
// Red de pasillos. Cada nodo es [u,v,cota]; los tramos se revisan en la prueba.
const N={
 A0:[24,-58.6,F2],A1:[36,-55.3,F2],A2:[73.4,-55.3,F2],A3:[110,-55.3,F2],A4:[146,-55.3,F2],A5:[183.6,-55.3,F2],A6:[200.4,-55.6,F2],
 B2:[73.4,-50.8,F2],B3:[110,-50.8,F2],B4:[146,-50.8,F2],B5:[183.6,-50.6,F2],D2:[73.4,-36,F2],D3:[110,-36,F2],D4:[146,-36,F2],D5:[183.6,-36.4,F2],
 E1:[31,-54,F2],E2:[30.2,-43.6,F2],E3:[9,-38.6,F2],E4:[2.6,-34,F2],E5:[-4,-26,F2],E6:[-9.4,-18,F2],S1:[-13.6,-10.4,F2],S2:[-13.8,10,F2],S3:[-13.6,28.7,F2],S4:[-14,42.2,F2],S5:[-14.65,58,F2],S6:[-14.7,69,F2],S7:[-15.4,77.4,F2],
 P6:[-4,28,F2],P7:[-3.2,41.6,F2],P8:[-5.4,77.2,F2],W1:[-66.8,-9.6,F2],W1b:[-66.8,4,F2],W2:[-66.8,16,F2],W3:[-66.8,28.8,F2],W4:[-66.8,42.4,F2],W5:[-66.8,52.9,F2],W5b:[-66.8,64,F2],W6:[-66.4,77.4,F2],M1:[-42,28.7,F2],M2:[-42,42.4,F2],M0:[-40,-10.3,F2],
 K1:[183,-35.8,F1],K2:[163,-36.3,F1],K3:[146,-36.2,F1],K4:[139.6,-36,F1],K5:[126,-35.8,F1],K6:[110,-35.8,F1],K7:[90,-35.6,F1],K8:[73.4,-35.8,F1],K9:[50,-38.8,F1],K10:[30,-42,F1],K11:[14,-44.6,F1],K12:[-6,-43.2,F1],K13:[-8.6,-20,F1],K14:[-4.4,-6,F1],K15:[-3.9,12,F1],K16:[-4,28,F1],K17:[-4.4,41.2,F1],K18:[-9.3,44,F1],K19:[-9.3,61,F1],K20:[-7.4,72,F1],K21:[-4,79,F1],K22:[1.6,-22,F1]
}
const UNEN='A0-A1 A0-E1 A1-A2 A2-A3 A3-A4 A4-A5 A5-A6 A1-E1 A2-B2 A3-B3 A4-B4 A5-B5 B2-B3 B3-B4 B4-B5 B2-D2 B3-D3 B4-D4 B5-D5 E1-E2 E2-E3 E3-E4 E4-E5 E5-E6 E6-S1 S1-S2 S2-S3 S3-S4 S4-S5 S5-S6 S6-S7 P6-S3 P7-S4 P8-S7 S1-M0 M0-W1 W1-W1b W1b-W2 W2-W3 W3-W4 W4-W5 W5-W5b W5b-W6 S3-M1 M1-W3 S4-M2 M2-W4 M1-M2 S7-W6 K1-K2 K2-K3 K3-K4 K4-K5 K5-K6 K6-K7 K7-K8 K8-K9 K9-K10 K10-K11 K11-K12 K12-K13 K13-K14 K14-K15 K15-K16 K16-K17 K17-K18 K18-K19 K19-K20 K20-K21 K13-K22 K14-K22'
// Eléctricas: se aborda y se deja la banda por el eje, 1,7 m fuera del quiebre.
const EMBARQUE=1.7,bandas=rampas.filter(r=>r.sube)
const viaBanda=r=>{
 const s=r.sube,P=x=>[r.a[0]+r.u*x,r.a[1]+r.v*x],[a,b]=s>0?[-EMBARQUE,r.l+EMBARQUE]:[r.l+EMBARQUE,-EMBARQUE],[c,d]=s>0?[-.85,r.l+.85]:[r.l+.85,-.85]
 const y=x=>x<r.l/2?r.y0:r.y1
 return [[...P(a),y(a)],[...P(c),y(c)],[...P(s>0?0:r.l),y(c),0,r],[...P(s>0?r.l:0),y(d),0,r],[...P(d),y(d),0,r],[...P(b),y(b)]]
}
const ENLACE={0:['K2','D5'],1:['K19','S4'],2:['K11','E2']}
// Vecinos de cada nodo con los puntos intermedios del tramo.
const red=(()=>{
 const g={};for(const k in N)g[k]=[];const une=(a,b,pasos=[])=>{let l=0,p=N[a];for(const q of [...pasos,N[b]]){l+=hypot(q[0]-p[0],q[1]-p[1]);p=q}g[a].push({b,pasos,l})}
 for(const e of UNEN.split(' ')){const [a,b]=e.split('-');une(a,b);une(b,a)}
 bandas.forEach((r,i)=>{const [abajo,arriba]=ENLACE[i>>1],p=viaBanda(r),R=floor(i/2)
  // El par del norte queda entre dos vacíos y el del sur entre barandas: se sale por el eje.
  // El de la esquina termina en un puente de cuatro metros.
  const alto=R===0?[[181.4,r.b[1],F2]]:R===1?[[r.b[0]-.3,43.8,F2]]:[[r.a[0]+r.u*(r.l+5),r.a[1]+r.v*(r.l+5),F2]],bajo=R===2?[[10.4,-37.6,F1]]:[]
  r.sube>0?une(abajo,arriba,[...bajo,...p,...alto]):une(arriba,abajo,[...alto,...p,...bajo])
 })
 return g
})()
const seVe=(a,b,r=.24)=>{const l=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,Math.ceil(l/.35));for(let i=0;i<=n;i++)if(chocaT1(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,r,a[2]))return false;return true}
const vecinos=p=>{const l=Object.entries(N).filter(([,q])=>abs(q[2]-p[2])<.5).map(([k,q])=>[hypot(q[0]-p[0],q[1]-p[1]),k]).sort((a,b)=>a[0]-b[0]),r=[];for(const [d,k] of l.slice(0,9))if(d<.05||seVe(p,N[k])){r.push([k,d]);if(r.length===2)break}return r}
// Camino más corto entre dos puntos cualesquiera de la zona pública, o null.
export function camino(desde,hasta){
 if(abs(desde[2]-hasta[2])<.5&&hypot(desde[0]-hasta[0],desde[1]-hasta[1])<16&&seVe(desde,hasta))return [desde,hasta]
 const A=vecinos(desde),B=new Map(vecinos(hasta));if(!A.length||!B.size)return null
 const d={},prev={},listo=new Set();for(const [k,l] of A)d[k]=l
 for(;;){
  let k=null;for(const j in d)if(!listo.has(j)&&(k===null||d[j]<d[k]))k=j
  if(k===null)break
  listo.add(k);for(const e of red[k]){const l=d[k]+e.l*(1+.18*azar());if(l<(d[e.b]??1e9)){d[e.b]=l;prev[e.b]=[k,e]}}
 }
 let fin=null,mejor=1e9;for(const [k,l] of B)if(d[k]+l<mejor){mejor=d[k]+l;fin=k}
 if(!fin)return null
 const p=[hasta];for(let k=fin;k;k=prev[k]?.[0]){p.unshift(N[k]);const e=prev[k]?.[1];if(e)p.unshift(...e.pasos)}
 p.unshift(desde);return p
}
// Finales fuera de la zona pública. Se cruzan por el hueco de un torniquete.
const huecoI=()=>-68+.775+1.55*floor(azar()*10),huecoN=()=>-79.6+.775+1.55*floor(azar()*9)
const tras={
 internacional(){const v=huecoI(),u=entre(-7,5);return [[18.2,v,F2],[14.6,v,F2,1],[11,v+entre(-.5,.5),F2,1],[u,entre(-68,-58),F2,1]]},
 nacional(){const u=huecoN(),v=entre(-19.5,-16.2);return [[u,-11.6,F2],[u,-14.6,F2,1],[u+entre(-.4,.4),v,F2,1]]},
 baño(i){const v=i?52.9:4;return [[-65.6,v,F2],[-62.6,v,F2,1],[-60,v+entre(-1.5,1.5),F2,1]]}
}
const irTras=(desde,cual,i)=>{const f=tras[cual](i),c=camino(desde,f[0]);return c&&trazar([...c,...f.slice(1)],desde[2])}

// --- Reparto --------------------------------------------------------------------
const ropas=[0x1b1d22,0x23262c,0x2b3547,0x1f3a63,0x3b4d6b,0x5c1f2a,0x7a2430,0x3d4a34,0x54593a,0x8d8577,0xb9ab92,0xc9c6bd,0x6f7680,0x9a5a34,0xb08a2e,0x2f5a5a,0x5a3b5e,0x9aa7b5,0xa8505a,0x2a2320]
const pantalones=[0x16181c,0x1d2430,0x26344c,0x2f4360,0x3a3f47,0x55514a,0x7b7060,0x2b2724]
// Uniforme por aerolínea: chaqueta y pantalón o falda.
const uniformes={avianca:[0xb01226,0x23181b],LATAM:[0x241b74,0x17152e],wingo:[0x5e2a96,0x1f1a2b],JetSMART:[0x1b4f9c,0x16202f],SATENA:[0x174a9c,0x1a2233],'Copa Airlines':[0x0c3f7d,0x101c2e],IBERIA:[0x9c1420,0x2a1d1d],'AIR FRANCE':[0x142a63,0x10182e],Lufthansa:[0x12204a,0x0f1730],'TURKISH AIRLINES':[0xa31426,0x1d1d22]}
// Todas las personas con los mismos campos y en el mismo orden: con mil objetos de
// formas distintas el motor de JS tarda cuatro veces más en leerlos.
class Persona{constructor(){
 this.u=this.v=this.y=this.a=this.uL=this.vL=this.uA=this.vA=0;this.modelo=0;this.escala=this.alfa=this.ritmo=this.mz=1
 this.fase=this.f0=this.vr=this.gy=this.d=this.alfaV=this.s=this.sR=this.des=this.mV=this.vel=this.lado=this.rumboR=this.f0a=this.f1a=this.fa=this.f0b=this.f1b=this.fb=this.pA=this.pB=0
 this.anim='quieto';this.pose=this.poseA=this.marcha=this.rumbo=this.control=this.caido=this.salud=this.sobre=this.cHombro=this.brazo=this.desB=this.bandaDe=this.avanzaB=this.rev=this.quiere=this.tope=this.id=this.entra=this.vuelve=this.espero=undefined
 this.tramo=1;this.susto=this.paciencia=this.rato=this.maleta=this.tipoM=this.tonoM=this.ds=this.hasta=0
 this.ruta=this.cola=this.rampa=this.mano=this.junto=this.pareja=this.pareja2=this.fuera=this.menu=this.mira=this.espera=this.b=this.luz=this.meta=this.corro=this.salida=this.recibe=this.ropa=this.pantalon=null
 this.anda=this.enBanda=this.camina=this.dentro=this.lento=this.morral=this.deAcceso=this.cerca=this.fijo=false;this.est=''
}}
export function repartir(){
 semilla=20261221
 const gente=[],rutas=[],corros=[],colas=[],k=movil?.45:1
 // Modelo que no se repita cerca: así no se ven gemelos.
 const modelo=(u,v,y,hombre)=>{let m=0;for(let i=0;i<7;i++){m=floor(azar()*adultos);if(hombre&&viajeros[m].startsWith('mujer'))continue;if(!gente.some(q=>q.modelo===m&&abs(q.y-y)<1&&hypot(q.u-u,q.v-v)<5))break}return m}
 const poner=q=>{
  const m=q.modelo??modelo(q.u,q.v,q.y,q.hombre)
  gente.push(Object.assign(new Persona(),{modelo:m,fase:azar(),f0:azar(),ritmo:entre(.86,1.14),escala:niño(m)?entre(.80,.93):entre(.95,1.06),maleta:0,tipoM:azar()<.5?(azar()<.6?0:3):azar()<.6?1:2,tonoM:floor(azar()*TONOS.length),ropa:azar()<.72?alguno(ropas):null,pantalon:azar()<.55?alguno(pantalones):null,lento:mayor(modelos[m])&&azar()<.8,vel:entre(.98,1.24)},q))
  const g=gente.at(-1);g.modelo=m;if(g.lento)g.vel=entre(.60,.74);g.alfa=1;return g
 }
 const empleado=(u,v,y,a,anim='atiende',n=floor(azar()*(personal.length-1)),uni)=>poner({u,v,y,a,anim,modelo:viajeros.length+n,ropa:uni?.[0]??null,pantalon:uni?.[1]??null,escala:entre(.97,1.04),fijo:1})
 const guardia=(u,v,y,a)=>empleado(u,v,y,a,'guardia',personal.length-1)
 const MENU=['quieto','quieto2','celular','espera','brazos','celular','cafe'],conMaleta=['manija','celManija','manija','espera']
 const quieto=q=>poner({anim:alguno(q.maleta===1?conMaleta:MENU),menu:q.maleta===1?conMaleta:MENU,rato:azar()*14,...q})
 // Corrillo: se turnan la palabra y los demás miran a quien habla.
 const corro=(u,v,y,n,{maletas=.4,niños:hijos=0}={})=>{
  const c={gente:[],habla:0,reloj:azar()*3},a0=azar()*6
  for(let i=0;i<n;i++){const a=a0+i/n*2*PI+entre(-.12,.12),r=(n>3?.80:.62)+azar()*.1;c.gente.push(poner({u:u+cos(a)*r,v:v+sin(a)*r,y,a:a+PI,anim:'escucha',corro:c,maleta:azar()<maletas?2:0,gusta:alguno(['brazos','escucha','quieto','quieto2','espera']),...(i>=n-hijos&&n>2?{modelo:unNiño(),maleta:0,gusta:'quieto'}:{})}))}
  corros.push(c);return c
 }
 // Personal de los counters, tres de cada cuatro abiertos, con el color de su aerolínea.
 for(const [i,m] of mostradores.entries())if(i%4!==2)empleado(m.u-.1,m.v-m.cara*1.15,F2,m.cara>0?PI/2:-PI/2,'atiende',undefined,uniformes[m.aerolinea])
 // --- Filas: serpentina, counter y salida son una sola ruta que se recorre a turnos.
 for(const [j,q] of filas.entries()){
  const p=[],n=q.carriles,h=(q.v1-q.v0)/n,s=q.cara
  for(let c=0;c<n;c++){const i=s>0?n-1-c:c,v=q.v0+(i+.5)*h,va=ida(q,i);p.push(va?[q.u0+.55,v]:[q.u1-.55,v],va?[q.u1-.55,v]:[q.u0+.55,v])}
  const cerca=mostradores.map((m,i)=>({m,i})).filter(({m})=>m.cara===s&&m.u>q.u0-1&&m.u<q.u1+1&&abs(m.v-(s>0?q.v0:q.v1))<4)
  if(!cerca.length)continue
  const {m}=cerca[floor(cerca.length*.4)],frente=[m.u-.1,m.v+s*.62],fin=p.at(-1),boca=s>0?q.v0-.35:q.v1+.35,atras=s>0?q.v1:q.v0
  p.unshift([p[0][0],atras+s*1.1]);p.push([fin[0],boca],[...frente,F2,0,null,1],[m.u+1.7,m.v+s*1.0],[q.u1+.95,m.v+s*1.3],[q.u1+.95,atras+s*1.9])
  const r=trazar(p,F2);rutas.push(r)
  // Distancia sobre la ruta del punto más cercano a uno dado.
  const sobre=([u,v])=>{let d=1e9,s=0;r.p.forEach((e,i)=>{const l=hypot(e[0]-u,e[1]-v);if(l<d){d=l;s=r.acum[i]}});return s}
  const llega=sobre(frente),ultimo=sobre([fin[0],s>0?q.v0+.5:q.v1-.5]),lleno=min(floor(ultimo/1.02),movil?6:12+j%4)
  const c={ruta:r,llega,lleno,espera:entre(16,34),reloj:azar()*16,gente:[],vienen:0,mira:s>0?-PI/2:PI/2,entrada:[...r.p[0].slice(0,2),F2],sale:[...r.p.at(-1).slice(0,2),F2],ala:q.v0<-50?'internacional':'nacional',j}
  c.meta=i=>i===0?llega:max(0,ultimo-(i-1)*1.02)
  const total=max(4,floor(lleno*entre(.5,.9)))
  for(let i=0;i<total;i++){const g=poner({u:0,v:0,y:F2,a:0,cola:c,turno:i,ruta:r,s:c.meta(i),est:'fila',camina:true,maleta:azar()<.86?1:0,morral:azar()<.25,lado:0,des:0,mV:0,menu:['quieto','celular','quieto2'],rato:azar()*12});enRuta(r,g.s,g);g.a=g.rumboR;c.gente.push(g)}
  colas.push(c)
  // Clientes en los demás counters abiertos de la fila.
  for(const {m:e,i} of cerca)if(e!==m&&i%4!==2&&azar()<.72){
   poner({u:e.u-.1,v:e.v+s*.68,y:F2,a:s>0?-PI/2:PI/2,anim:azar()<.4?'habla2':'quieto',menu:['quieto','habla2','quieto2'],rato:azar()*9,maleta:azar()<.6?1:0})
   if(azar()<.3)quieto({u:e.u+.62,v:e.v+s*.98,y:F2,a:s>0?-PI/2:PI/2})
  }
 }
 // Autoservicio: teclean en la pantalla.
 quioscos.forEach(([u,v,a],i)=>{if(azar()<.34){const s=a?-1:1;poner({u:u+entre(-.05,.05),v:v+s*.80,y:F2,a:-s*PI/2,anim:'toca',maleta:azar()<.6?2:0,morral:azar()<.3})}})
 // --- Sentados: bancas y mesas.
 for(const [u,v,a,n,y] of bancas)for(let i=0;i<n;i++)if(azar()<.62){const d=(i-(n-1)/2)*.62;poner({u:u+cos(a)*d,v:v+sin(a)*d,y,a:a+PI/2,anim:azar()<.45?'sentadoCel':'sentado',maleta:azar()<.45?2:0,escala:entre(.96,1.03)})}
 for(const [u,v,y] of mesas){const l=[0,PI/2,PI,PI*1.5].filter(()=>azar()<(y===F3?.42:.36));l.forEach((a,i)=>poner({u:u+.72*cos(a),v:v+.72*sin(a),y,a:a+PI,anim:l.length>1&&i===0?'sentadoHabla':azar()<.4?'sentadoCel':'sentado',mira:l.length>1?[u,v]:null}))}
 // --- Locales: quien atiende y una fila corta.
 for(const [u0,v0,u1,v1,n,cara,,color,tipo] of locales){
  const y=[0,F1,F2,F3][n],m=(cara==='e'?v0+v1:u0+u1)/2,f=cara==='n'?[0,-1]:cara==='s'?[0,1]:[1,0],b=cara==='n'?v0:cara==='s'?v1:u1
  const P=(s,d)=>cara==='e'?[b+d,m+s]:[m+s,b+f[1]*d],a=atan2(f[1],f[0])
  if(tipo!=='tienda'){const [u,v]=P(.4,-1.08);empleado(u,v,y,a,'atiende',undefined,[color,0x1d1f22])}
  const c=1+floor(azar()*2.6);for(let i=0;i<c;i++){const [u,v]=P(.3+i*.12,.45+i*.95);quieto({u,v,y,a:a+PI,maleta:azar()<.35?1:0,menu:i?undefined:['quieto','habla2','quieto2'],...(i?{}:{anim:'quieto'})})}
  if(tipo==='cafe'&&azar()<.8){const [u,v]=P(-1.9,1.5);poner({u,v,y,a:azar()*6,anim:'cafe'})}
 }
 for(const [u,v,y] of informacion){empleado(u,v-.2,y,PI/2);poner({u:u+.4,v:v+1.8,y,a:-PI/2,anim:'habla2',menu:['habla2','quieto'],rato:4,maleta:1})}
 for(const [a,b,c,d] of modulos1){empleado((a+c)/2-1.4,b-.6,F1,PI/2);quieto({u:(a+c)/2-1.2,v:d+.6,y:F1,a:-PI/2,maleta:1})}
 // Vigilancia en torniquetes, puertas y salidas.
 for(const [u,v,a] of [[18.6,-51.2,.3],[18.6,-68.2,0],[-64.4,-10.6,PI/2],[-80.2,-11.2,PI/2],[70,-36,2.2],[-3.4,36.6,PI]])guardia(u,v,F2,a)
 for(const [u,v,a] of [[136.9,-43.5,.3],[-13.2,8.6,.4],[113.6,-34.4,2]])guardia(u,v,F1,a)
 // Equipaje tras el vidrio, mirando la banda.
 for(let i=0;i<(movil?7:24);i++){const [a,b]=alguno([[60,81],[98,118],[156,178]]);poner({u:entre(a,b),v:-52.55+azar()*.5,y:F1,a:-PI/2,anim:alguno(['quieto','brazos','celular','espera','quieto2']),menu:MENU,rato:azar()*9})}
 for(let i=0;i<(movil?3:12);i++){const v=alguno([-24,29.5,48,66.5]);poner({u:entre(-41,-26),v:v+2,y:F1,a:-PI/2,anim:alguno(['quieto','brazos','celular']),menu:MENU,rato:azar()*9})}
 // Quienes miran los tableros de vuelos.
 for(const [u,v,y,a,n] of [[-16.8,-14.6,F2,-2.05,3],[30.6,-61.2,F2,-PI/2,3],[-72,18.4,F2,PI,2],[150.6,-37.4,F1,PI/2,0],[-5.4,-41.8,F1,-PI/2,2],[-6.4,34.4,F1,0,2]])for(let i=0;i<n;i++)poner({u:u+(i-(n-1)/2)*.85*abs(sin(a))+entre(-.1,.1),v:v+(i-(n-1)/2)*.85*abs(cos(a))+entre(-.1,.1),y,a,anim:'tablero',maleta:azar()<.6?1:0,morral:azar()<.3})
 // Cargando el celular en las columnas con repisa, en la barra alta de la terraza y en
 // las dispensadoras.
 for(const [u,v,y] of [[-3.4,-14.5,F2],[94.7,-49.4,F2],[60.7,-34.4,F1],[-1.4,54,F1]]){const a0=azar()*6;for(let i=0;i<2;i++){const a=a0+i*2.2+azar()*.4;if(!chocaT1(u+cos(a)*.82,v+sin(a)*.82,.2,y))poner({u:u+cos(a)*.82,v:v+sin(a)*.82,y,a:a+PI,anim:'celular',maleta:azar()<.4?1:0,morral:azar()<.4})}}
 for(let u=-59;u<-24;u+=entre(1.4,5))if(!chocaT1(u,44.62,.2,F3))poner({u,v:44.62,y:F3,a:-PI/2,anim:alguno(['celular','cafe','quieto2','cafe'])})
 poner({u:-13.1,v:-16.2,y:F1,a:PI,anim:'toca'})
 // Grupos que se despiden o esperan.
 for(const [u,v,y,n,h] of [[-23,-13.6,F2,4,1],[-7.4,-22.4,F2,3],[-33,-14.2,F2,3],[-50,-13.2,F2,4,1],[26.8,-50.4,F2,3],[29,-64.2,F2,2],[126.4,-48.8,F2,3],[196,-51.4,F2,4,1],[-10.4,-29,F1,3],[22,-40.2,F1,3],[196,-37.2,F1,4,1],[-11.6,37.6,F1,3],[-10.8,70.8,F1,3]])if(!movil||n>2)corro(u,v,y,n,{niños:h??0})
 // Abrazos de despedida cerca del filtro.
 for(const [u,v,a] of [[21.4,-52.6,.4],[-60.8,-10.7,2.6]])abrazados(u,v,F2,a)
 function abrazados(u,v,y,a){for(const s of [0,PI])poner({u:u-cos(a+s)*.185,v:v-sin(a+s)*.185,y,a:a+s,anim:'abrazo',modelo:s?modelo(u,v,y):modelo(u+9,v,y),maleta:s?0:2})}
 // Detrás de los torniquetes: fila en los filtros y agentes en las bandas.
 for(let i=0;i<(movil?6:20);i++)quieto({u:-79+(i%4)*4.6+azar()*.5,v:-20.6-floor(i/4)*1.05-azar()*.2,y:F2,a:-PI/2,maleta:azar()<.6?1:0})
 for(let i=0;i<4;i++)guardia(-76.6+i*4.6,-31+(i%2)*3,F2,i%2?PI:0)
 const salidas=llegadas(poner,k)
 // --- Caminantes. Vueltas cerradas: nadie nace ni desaparece en ellas.
 const vuelta=(n,nodos)=>{
  // Cada par de nodos seguidos se une por el camino más corto de la red.
  const p=[];nodos.forEach((a,i)=>{const b=nodos[(i+1)%nodos.length],c=camino(N[a],N[b]);p.push(...c.slice(0,-1))})
  // La costura va a mitad de un tramo recto, donde no hay giro que cortar.
  p.push(N[nodos[0]]);let i=1;while(p[i][4]||p[i-1][4]||p[i][3]||hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])<4)i++
  const M=[(p[i][0]+p[i-1][0])/2,(p[i][1]+p[i-1][1])/2,p[i][2]],q=trazar([M,...p.slice(i,-1),...p.slice(0,i),M],M[2]);q.cerrada=true;rutas.push(q)
  const sinBanda=!q.p.some(e=>e[4])
  for(let i=0;i<max(1,floor(n*k+.5));i++){
   const s=(i+azar()*.7)/n/k*q.largo%q.largo,tipo=azar(),base={ruta:q,s,camina:true,est:'vuelta',u:0,v:0,y:0,a:0,des:0,mV:0,anim:'quieto',lado:entre(.15,.95)}
   const ponerEn=e=>{const g=poner({...base,...e});g.des=g.lado;enRuta(q,g.s,g,g.des);g.a=g.rumboR;if(!sinBanda&&MALETAS[g.tipoM].giran)g.tipoM=azar()<.5?0:3;return g}
   if(tipo<.16&&sinBanda){ // adulto con un niño de la mano
    const g=ponerEn({marcha:'andaMano',anim:'mano',vel:entre(.66,.78),lado:entre(.6,1),lento:false});g.vel=entre(.66,.78)
    g.hijo=poner({modelo:unNiño(),mano:g,u:g.u,v:g.v,y:g.y,a:g.a,anim:'manoNino',marcha:'andaNino',camina:true,ropa:null,pantalon:null})
   }else if(tipo<.42){ // pareja que camina conversando
    const g=ponerEn({maleta:azar()<.6?1:0,lado:entre(.1,.4)});g.pareja2=ponerEn({s:g.s,maleta:azar()<.4?1:0,junto:g,lado:g.lado+.78});g.pareja2.vel=g.vel;g.pareja2.lento=g.lento
   }else{const x=azar();ponerEn(x<.56?{maleta:1,distrae:azar()<.18}:x<.72?{morral:true,marcha:azar()<.5?'morral':undefined}:x<.84?{marcha:'andaCel'}:x<.92?{marcha:'andaCafe',anim:'cafe'}:{})}
  }
 }
 vuelta(15,['A1','A3','A5','B5','B3','B2']);vuelta(11,['A2','A4','A6','A5','B4','A3'])
 vuelta(10,['E1','E3','E6','S2','S3','S1','E5','E2','A1','A0']);vuelta(9,['S1','M0','W1','W3','M1','S3','S2'])
 vuelta(9,['S4','M2','W4','W6','S7','S5']);vuelta(7,['P7','S3','W3','W5','W6','S6','S4'])
 vuelta(8,['K1','K3','K6','K8','K7','K4','K2']);vuelta(8,['K8','K10','K12','K13','K15','K14','K12','K11','K9'])
 vuelta(7,['K15','K17','K19','K21','K20','K18','K16'])
 vuelta(8,['K18','K19','S4','S3','P7','S4','K19','K17']);vuelta(8,['K3','K2','D5','B5','A4','B4','B5','D5','K2','K5'])
 vuelta(8,['K12','K10','E2','E4','S1','E5','E2','K10','K13'])
 {const e=rampas.at(-1),q=trazar([[-60,79,F2],[-17,80,F2],[-14.65,64,F2],[e.a[0],e.a[1]-.7,F2],[...e.a,F2],[...e.b,F3,0,e],[e.b[0],76.6,F3],[-14,80,F3],[-22,80.8,F3],[-22.4,60,F3],[-58,59.4,F3]],F2);rutas.push(q);q.ida=1
  for(let i=0;i<max(1,4*k|0);i++){const g=poner({ruta:q,s:(i+azar()*.5)/4*q.largo,camina:true,est:'vaiven',u:0,v:0,y:F2,a:0,des:0,lado:entre(-.2,.2),mV:0,anim:'quieto'});enRuta(q,g.s,g);g.a=g.rumboR}}
 // Ya en camino: quienes van al filtro y quienes llegan a su fila.
 for(const c of colas)for(let i=0;i<(movil?1:2);i++){const g=poner({u:0,v:0,y:F2,a:0,camina:true,maleta:azar()<.8?1:0,morral:azar()<.3,lado:entre(.1,.9),des:0,mV:0,anim:'quieto',est:'filtro',ruta:irTras(c.sale,c.ala)});g.des=g.lado;g.s=azar()*max(1,g.ruta.largo-6);enRuta(g.ruta,g.s,g,g.des);g.a=g.rumboR}
 // Los tramos de la red también se prueban contra los obstáculos.
 for(const a in red)for(const e of red[a])rutas.push(trazar([N[a],...e.pasos,N[e.b]],N[a][2]))
 // Nadie se planta en el umbral de una puerta.
 for(let i=gente.length;i--;){const q=gente[i];if(!q.camina&&!q.corro&&!q.mano&&!q.sobre&&!q.fijo&&!q.anim.startsWith('sentado')&&puertas.some(p=>p.niveles.includes(q.y>F2-1?2:1)&&hypot(umbral(p,.8)[0]-q.u,umbral(p,.8)[1]-q.v)<2.5))gente.splice(i,1)}
 // Si un mueble nuevo quedó encima de alguien, se corre al sitio libre más cercano.
 for(const q of gente)if(!q.fijo&&!q.ruta&&!q.mano&&!q.sobre&&!q.anim.startsWith('sentado')&&chocaT1(q.u,q.v,.12,q.y)&&Plano.pisoT1(q.u,q.v,q.y)!==null)
  for(let i=0;i<24;i++){const r=.3+.3*floor(i/8),a=i*PI/4,u=q.u+cos(a)*r,v=q.v+sin(a)*r;if(!chocaT1(u,v,.2,q.y)&&!gente.some(o=>o!==q&&abs(o.y-q.y)<1&&hypot(o.u-u,o.v-v)<.5)){q.u=u;q.v=v;break}}
 // Los que llegan en carro o se van en él.
 for(const q of Acceso.reparto(adultos,movil)??[]){const g=poner(q);g.deAcceso=true;g.camina??=false}
 return {gente,rutas,corros,colas,salidas}
}
// --- Llegadas -------------------------------------------------------------------
// Quienes esperan detrás de las vallas y las dos salidas de pasajeros.
function llegadas(poner,k){
 const publico=(u,v,mira,i,{hombro=true}={})=>{
  const x=azar(),a=atan2(mira[1]-v,mira[0]-u)+entre(-.12,.12),q={u,v,y:F1,a,espera:mira,camina:false}
  if(i%9===0)return poner({...q,anim:'tableta',util:CARTELES.length+floor(azar()*TABLETAS.length),modelo:viajeros.indexOf('oficina06'),ropa:0x1b1d22,pantalon:0x16181c})
  if(x<.24)return poner({...q,anim:'cartel',util:floor(azar()*CARTELES.length)})
  if(x<.30)return poner({...q,anim:'flores'})
  if(x<.335)return poner({...q,anim:'globos'})
  if(x<.42)return poner({...q,anim:'graba',menu:['graba','quieto','graba'],rato:azar()*9})
  if(x<.47&&hombro&&!movil){ // niño sobre los hombros
   const g=poner({...q,anim:'hombros',hombre:true,escala:1.04});poner({u,v,y:F1,a,anim:'aupado',sobre:g,modelo:unNiño(),escala:.80,espera:mira});return g
  }
  if(x<.53)return poner({...q,modelo:unNiño(),anim:'quieto',menu:['quieto','saluda','quieto2','quieto'],rato:azar()*8})
  const M=['quieto','brazos','celular','espera','quieto2','quieto','brazos'];return poner({...q,anim:alguno(M),menu:M,rato:azar()*16})
 }
 const bloque=(u0,v0,u1,v1,pu,pv,mira,falta=.1)=>{let i=floor(azar()*7),f=0;for(let v=v0;v<=v1+.01;v+=pv,f++)for(let u=u0+(f%2)*pu*.45;u<=u1+.01;u+=pu)if(azar()>falta+(movil?.55:0))publico(u+entre(-.11,.11),v+entre(-.10,.10),mira,i++)}
 const intl=[140,-43.6],nal=[-13.2,12]
 // Internacional: contra las dos vallas y a los lados de la escalera fija.
 bloque(143.0,-40.85,150.6,-37.6,.80,.80,intl,.24)
 bloque(132.8,-40.92,137.0,-40.5,.76,.8,intl,.05)
 bloque(127.8,-40.9,130.8,-37.7,.84,.84,intl,.35)
 // Nacional: dos alas, de la valla hacia el centro del hall.
 for(const [v0,v1] of [[4.0,9.5],[14.6,20.2]])for(let u=-10.55,f=0;u<-8;u+=.80,f++)for(let v=v0+(f%2)*.35;v<=v1;v+=.78)if(azar()>.30+(movil?.45:0))publico(u+entre(-.1,.1),v+entre(-.1,.1),nal,floor(azar()*99))
 // Cada salida: recorrido desde el fondo de equipaje, sitio donde buscan con la mirada
 // y puestos de quienes reciben.
 const S=[
  {eje:intl,fondo:[[138,-78,F1,1],[138,-62,F1,1]],bandas:[[119,-52.4],[122,-52.5],[125,-52.4],[128,-52.6],[131.6,-52.2],[146,-52.5],[149,-52.4],[152,-52.6]],puerta:[[139.6,-48.6,F1,1],[140,-44.9,F1,1],[140,-42.4,F1,1]],busca:()=>[entre(139.3,140.6),entre(-40.4,-39.2),F1],
   puestos:[[142.0,-39.6],[142.1,-38.7],[142.1,-37.8],[141.7,-36.9]],sale:[1,2,2,3,3],cada:[4.5,8]},
  {eje:nal,fondo:[[-63.4,2.6,F1,1],[-46,2.6,F1,1]],bandas:[[-40,14.3],[-37,14.2],[-34,14.3],[-31,14.2],[-28,14.3],[-22.8,9.6],[-22,14.6]],puerta:[[-19,12,F1,1],[-14.8,12,F1,1],[-12,12,F1,1]],busca:()=>[entre(-9.6,-8.6),entre(11.5,12.5),F1],
   puestos:[[-6.7,10.2],[-5.9,10.6],[-6.7,13.8],[-5.9,13.4]],sale:[8,9,9,10],cada:[4.5,8]}
 ]
 for(const s of S){
  s.reloj=0;s.proximo=2;s.pasajeros=[];s.reciben=[];s.libres=[...s.bandas]
  for(let i=0;i<(movil?5:11);i++){
   const b=s.libres.splice(floor(azar()*s.libres.length),1)[0]??[s.bandas[i%s.bandas.length][0]+entre(-.5,.5),s.bandas[i%s.bandas.length][1]+.9]
   s.pasajeros.push(poner({u:b[0],v:b[1],y:F1,a:-PI/2,anim:alguno(['quieto','celular','brazos']),menu:['quieto','celular','brazos','quieto2'],rato:azar()*9,salida:s,est:'banda',banda:b,camina:true,lado:0,des:0,mV:0,maleta:0,llevaM:azar()<.88?1:0,morral:azar()<.35}))
  }
  for(const [i,p] of s.puestos.entries())if(!movil||i<2)s.reciben.push(poner({u:p[0],v:p[1],y:F1,a:atan2(s.eje[1]-p[1],s.eje[0]-p[0]),anim:'quieto',menu:['quieto','espera','celular','quieto2'],rato:azar()*9,recibe:s,puesto:p,est:'aguarda',espera:s.eje,camina:true,lado:0,des:0,mV:0,maleta:0,lleva:i===1?'flores':null}))
 }
 return S
}

// --- Modelo: textura de poses, zonas de ropa y material ---------------------------
async function prepararModelo(T,gltf){
 let piel;gltf.scene.traverse(o=>{if(o.isSkinnedMesh)piel=o});gltf.scene.updateMatrixWorld(true)
 const v=new T.Vector3(),reposo=piel.skeleton.bones.map(h=>h.getWorldPosition(v).toArray()),pausa=()=>new Promise(r=>typeof requestAnimationFrame==='function'?requestAnimationFrame(r):setTimeout(r,0))
 const pasos=hornear(reposo.map(p=>[...p]));let q
 for(;;){const fin=performance.now()+1.4;do q=pasos.next();while(!q.done&&performance.now()<fin);if(q.done)break;await pausa()}
 const H=q.value,t=new T.DataTexture(H.datos,HUESOS*3,FILAS,T.RGBAFormat,T.FloatType);t.needsUpdate=true
 await pausa()
 const g=piel.geometry,a=g.attributes,n=a.position.count,{I,W}=pielManos(a.position,a.skinIndex,a.skinWeight,n,reposo,H.kb)
 await pausa()
 const zona=zonas(a,g.index,n,reposo),imagen=await(gltf.lamina?.()??piel.material.map.image),media=tonoMedio(T,imagen,a.uv,zona,n)
 // Espalda y pecho a la altura del morral, para que no flote ni se hunda.
 let atras=0,ancho=0;const yM=reposo[5][1]-.12;for(let i=0;i<n;i++){const y=a.position.getY(i),x=a.position.getX(i);if(abs(y-yM)<.09&&abs(x)<.10&&zona[i]===1){atras=min(atras,a.position.getZ(i));ancho=max(ancho,a.position.getZ(i))}}
 return {H,textura:t,piel,reposo,indice:new T.BufferAttribute(I,4),peso:new T.BufferAttribute(W,4),zona:new T.BufferAttribute(zona,1),media,atras,pecho:ancho}
}
// Islas de textura: 1 torso y mangas, 2 pantalón, 0 piel, pelo, manos y zapatos.
function zonas(a,indice,n,R){
 const padre=new Int32Array(n).map((_,i)=>i),raiz=i=>{while(padre[i]!==i)i=padre[i]=padre[padre[i]];return i},ix=indice.array
 for(let i=0;i<ix.length;i+=3){const r=raiz(ix[i]);padre[raiz(ix[i+1])]=r;padre[raiz(ix[i+2])]=r}
 const isla=new Map(),cuello=R[3][1]+.035,cadera=R[0][1],tobillo=R[13][1]
 for(let i=0;i<n;i++){
  const r=raiz(i);let q=isla.get(r);if(!q)isla.set(r,q={n:0,y:0,alto:-9,bajo:9,mano:0,pierna:0})
  const y=a.position.getY(i);q.n++;q.y+=y;q.alto=max(q.alto,y);q.bajo=min(q.bajo,y)
  for(let j=0;j<4;j++){const h=a.skinIndex.getComponent(i,j),w=a.skinWeight.getComponent(i,j);if(h===7||h===10)q.mano+=w;if(h>10)q.pierna+=w}
 }
 for(const q of isla.values()){q.y/=q.n;q.zona=q.alto>cuello&&!(q.alto<R[4][1]+.05&&q.bajo<R[2][1]+.06)||q.mano/q.n>.5||q.alto<tobillo*2.6||q.n<6?0:q.pierna/q.n>.55&&q.y<cadera?q.alto<R[12][1]*1.12?0:2:1}
 const z=new Uint8Array(n);for(let i=0;i<n;i++)z[i]=isla.get(raiz(i)).zona
 return z
}
function tonoMedio(T,imagen,uv,zona,n){
 const m=[.05,.05];let g=null;try{const c=document.createElement('canvas');c.width=c.height=128;g=c.getContext('2d',{willReadFrequently:true});g.drawImage(imagen,0,0,128,128);const d=g.getImageData(0,0,128,128).data,s=[0,0],k=[0,0],lin=e=>(e/255)**2.2
  for(let i=0;i<n;i+=3){const z=zona[i];if(!z)continue;const o=(min(127,max(0,floor(uv.getY(i)*128)))*128+min(127,max(0,floor(uv.getX(i)*128))))*4;s[z-1]+=.2126*lin(d[o])+.7152*lin(d[o+1])+.0722*lin(d[o+2]);k[z-1]++}
  for(const j of [0,1])if(k[j])m[j]=max(.008,s[j]/k[j])
 }catch{}
 return new T.Vector2(...m)
}
function materialGente(T,M,uniformes){
 const o=M.piel.material,m=new T.MeshBasicMaterial({map:o.map,alphaTest:o.alphaTest,side:o.side})
 m.customProgramCacheKey=()=>'genteDorado2'
 m.onBeforeCompile=s=>{
  s.uniforms.poses={value:M.textura};s.uniforms.cuello={value:new T.Vector3(...M.reposo[3])};s.uniforms.media={value:M.media};s.uniforms.diaNoche=uniformes.diaNoche;s.uniforms.colorCielo=uniformes.colorCielo
  // pose y poseB: fotograma, siguiente y fracción de la animación actual y de la que
  // se va; pose.w es la opacidad y poseB.w cuánto queda de la anterior.
  s.vertexShader=`uniform highp sampler2D poses; uniform vec3 cuello; attribute vec4 skinIndex; attribute vec4 skinWeight; attribute float zona;
attribute vec4 pose; attribute vec4 poseB; attribute vec4 luzP; attribute vec4 ropa; attribute vec2 mirada;
varying vec4 vLuzP; varying vec3 vNP; varying float vAlfa; varying vec4 vTinte; varying float vZona;
mat4 huesoEn(float i,int fila){int x=int(i+.5)*3;vec4 a=texelFetch(poses,ivec2(x,fila),0),b=texelFetch(poses,ivec2(x+1,fila),0),c=texelFetch(poses,ivec2(x+2,fila),0);
 return mat4(a.x,b.x,c.x,0.,a.y,b.y,c.y,0.,a.z,b.z,c.z,0.,a.w,b.w,c.w,1.);}
mat4 pielEn(float f){int k=int(f+.5);return huesoEn(skinIndex.x,k)*skinWeight.x+huesoEn(skinIndex.y,k)*skinWeight.y+huesoEn(skinIndex.z,k)*skinWeight.z+huesoEn(skinIndex.w,k)*skinWeight.w;}
vec3 abre(float c){vec3 k=mod(floor(vec3(c/65536.,c/256.,c)),256.)/255.;return pow(k,vec3(2.2));}
`+s.vertexShader.replace('#include <begin_vertex>',`mat4 P=pielEn(pose.x)*(1.-pose.z)+pielEn(pose.y)*pose.z;
 if(poseB.w>.004)P=P*(1.-poseB.w)+(pielEn(poseB.x)*(1.-poseB.z)+pielEn(poseB.y)*poseB.z)*poseB.w;
 vec3 transformed=(P*vec4(position,1.)).xyz,nM=mat3(P)*normal;
 // La mirada gira cabeza y cuello sobre la base del cuello.
 float cab=dot(vec4(equal(ivec4(skinIndex+.5),ivec4(4))),skinWeight)+.45*dot(vec4(equal(ivec4(skinIndex+.5),ivec4(3))),skinWeight);
 if(cab>.01&&abs(mirada.x)+abs(mirada.y)>.004){vec3 e=(huesoEn(3.,int(pose.x+.5))*vec4(cuello,1.)).xyz,d=transformed-e;float g=mirada.x*cab,h=mirada.y*cab,c=cos(g),q=sin(g),ch=cos(h),qh=sin(h);
  d.yz=vec2(d.y*ch-d.z*qh,d.y*qh+d.z*ch);d.xz=vec2(d.x*c+d.z*q,-d.x*q+d.z*c);nM.xz=vec2(nM.x*c+nM.z*q,-nM.x*q+nM.z*c);transformed=e+d;}
 vNP=normalize(mat3(instanceMatrix)*nM); vLuzP=luzP; vAlfa=pose.w; vZona=zona;
 vTinte=zona>1.5?vec4(abre(ropa.y),ropa.w):zona>.5?vec4(abre(ropa.x),ropa.z):vec4(0.);`)
  s.fragmentShader='uniform vec4 diaNoche; uniform vec3 colorCielo; uniform vec2 media; varying vec4 vLuzP; varying vec3 vNP; varying float vAlfa; varying vec4 vTinte; varying float vZona;\n'+s.fragmentShader
   .replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n if(vAlfa<1.&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=vAlfa)discard;')
   // La tela conserva pliegues y costuras: sólo cambia de color.
   .replace('#include <map_fragment>',`#include <map_fragment>
 {float l=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),m=vZona>1.5?media.y:media.x;diffuseColor.rgb=mix(diffuseColor.rgb,vTinte.rgb*clamp(.25+.75*l/m,.3,1.9),vTinte.a);}`)
   .replace('#include <opaque_fragment>',`vec3 nP=normalize(vNP)*(gl_FrontFacing?1.:-1.);float arriba=.5+.5*nP.y,lado=.72+.28*max(nP.x*step(vLuzP.a,2.)+nP.z*.4,-.6);
 outgoingLight=diffuseColor.rgb*(vLuzP.rgb*diaNoche.y*(.62+.62*arriba)+vLuzP.a*colorCielo*diaNoche.x*lado*(.8+.3*arriba))*1.12;
 #include <opaque_fragment>`)
 }
 return m
}

// --- Movimiento y dibujo ----------------------------------------------------------
const AGARRA=new Set(['jala','jalaCel','lentoJala','empuja','manija','lado','celManija','celLado','escala','escalaB'])
// Qué lleva en la mano cada pose: [cajón, mano 0 izquierda o 1 derecha].
const EN_MANO={celular:['celular',0],celManija:['celular',0],celLado:['celular',0],andaCel:['celular',0],jalaCel:['celular',0],sentadoCel:['celular',0],graba:['celular',1],cafe:['cafe',1],andaCafe:['cafe',1],flores:['flores',1],globos:['globos',1],cartel:['cartel',2],tableta:['cartel',2]}
// Pose quieta y de marcha según lo que la persona lleva en este momento.
function poseDe(q,anda,asustado){
 if(q.caido!==undefined)return 'tendido'
 const rueda=q.maleta===1,gira=rueda&&MALETAS[q.tipoM].giran
 if(anda){
  if(asustado)return 'corre'
  if(q.marcha&&ANIM[q.marcha]?.z&&!(rueda&&q.marcha==='andaCel'))return q.marcha
  if(rueda)return gira?'empuja':q.lento?'lentoJala':q.distrae?'jalaCel':'jala'
  return q.lento?'lento':q.morral&&q.f0<.35?'morral':'anda'
 }
 if(asustado&&!q.anim.startsWith('sentado')&&!q.control)return 'agachado'
 let a=q.anim;if(a==='busca')a='quieto';if(!ANIM[a]||ANIM[a].z)a='quieto'
 if(!rueda)return a==='manija'||a==='lado'||a==='celManija'||a==='celLado'?a.startsWith('cel')?'celular':'quieto':a
 // Con la maleta todavía inclinada la mano no la suelta.
 const libre=!q.b||q.b.ang<.05
 if(q.enBanda&&!gira)return q.rampa?.sube<0?'escalaB':'escala'
 if(a==='celular'||a==='celManija'||a==='celLado')return gira?'celLado':'celManija'
 if(a==='quieto'||a==='quieto2'||a==='manija'||a==='lado'||!libre)return gira?'lado':'manija'
 return a
}
// mundo: otro reparto con la misma forma, para el visor de poses.
export function genteDorado(T,grupo,lista,mats,mundo=repartir()){
 const {gente,corros,colas,salidas}=mundo,listos=[]
 const m=new T.Matrix4(),mb=new T.Matrix4(),mp=new T.Matrix4(),q4=new T.Quaternion(),pos=new T.Vector3(),esc=new T.Vector3(),Y=new T.Vector3(0,1,0),X=new T.Vector3(1,0,0),frente=new T.Vector3(),qx=new T.Quaternion(),uno=new T.Vector3(1,1,1),K=new T.Color()
 const empacar=c=>{K.set(c);const g=K.getHex(T.SRGBColorSpace);return g}
 for(const q of gente){q.luz=luz(q.u,q.y+1,q.v,0,0,1);q.uL=q.uA=q.u;q.vL=q.vA=q.v;q.vr=0;q.fase*=1;q.mz=1;q.gy=q.gp=0;q.pA=q.ropa===null?0:empacar(q.ropa);q.pB=q.pantalon===null?0:empacar(q.pantalon)}
 // Fuera de esta envolvente y del radio visible no hay a quién animar.
 let u0=Infinity,v0=Infinity,u1=-Infinity,v1=-Infinity
 for(const q of gente)if(q.y>-20){u0=min(u0,q.u);v0=min(v0,q.v);u1=max(u1,q.u);v1=max(v1,q.v)}
 const util=utileria(T,grupo,lista.uniformes,movil),caj=util.cajones
 // Sombra de contacto.
 const c=typeof document==='undefined'?null:document.createElement('canvas');let mancha=null
 if(c){c.width=c.height=64;const g=c.getContext('2d');if(g?.createRadialGradient){const d=g.createRadialGradient(32,32,2,32,32,31);d.addColorStop(0,'rgba(0,0,0,.62)');d.addColorStop(.5,'rgba(0,0,0,.3)');d.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=d;g.fillRect(0,0,64,64);mancha=new T.CanvasTexture(c)}}
 const plano=new T.PlaneGeometry(1,1);plano.rotateX(-PI/2)
 const topeS=movil?160:520,sombras=new T.InstancedMesh(plano,new T.MeshBasicMaterial({map:mancha,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),topeS)
 sombras.name='El Dorado interior · sombras';sombras.frustumCulled=false;sombras.count=0;sombras.castShadow=sombras.receiveShadow=false;sombras.instanceMatrix.setUsage(T.DynamicDrawUsage);sombras.renderOrder=1;grupo.add(sombras)
 // Un modelo a la vez, sin frenar el cuadro.
 async function cargar(){
  for(const [i,k] of modelos.entries()){
   try{
    const gltf=await modeloPersona(k);await new Promise(r=>setTimeout(r,30))
    const M=await prepararModelo(T,gltf),n=max(1,gente.filter(q=>q.modelo===i).length)
    const indice=await fetch(new URL('./calle/'+k+'.lejos.bin',import.meta.url),{priority:'low'}).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null)
    const mat=materialGente(T,M,lista.uniformes)
    const hacer=(idx,n)=>{
     const g=new T.BufferGeometry(),A={};for(const a of ['position','normal','uv'])g.setAttribute(a,M.piel.geometry.attributes[a])
     g.setAttribute('skinIndex',M.indice);g.setAttribute('skinWeight',M.peso);g.setAttribute('zona',M.zona);g.setIndex(idx)
     for(const [a,w] of [['pose',4],['poseB',4],['luzP',4],['ropa',4],['mirada',2]]){A[a]=new T.InstancedBufferAttribute(new Float32Array(n*w),w);A[a].setUsage(T.DynamicDrawUsage);g.setAttribute(a,A[a])}
     const o=new T.InstancedMesh(g,mat,n);o.name='El Dorado interior · '+k;o.frustumCulled=false;o.castShadow=o.receiveShadow=false;o.count=0;o.instanceMatrix.setUsage(T.DynamicDrawUsage);grupo.add(o);o.updateMatrixWorld(true);return {o,A,M}
    }
    const cerca=hacer(M.piel.geometry.index,indice?min(n,TOPE_CERCA+2):n),par=[cerca,indice?hacer(new T.BufferAttribute(new Uint16Array(indice),1),n):cerca]
    // La textura y el programa suben antes de que la persona aparezca.
    const r=mats.renderizador;if(mat.map)r?.initTexture?.(mat.map);r?.initTexture?.(M.textura);if(r?.compileAsync&&mats.camara)await r.compileAsync(par[0].o,mats.camara,grupo.parent??undefined).catch(()=>{})
    listos[i]=par
    if(listos.filter(Boolean).length>=min(6,modelos.length))avisar()
   }catch(e){console.warn('Persona del aeropuerto '+k,e)}
  }
 }
 // primeros se cumple con seis modelos listos: suficiente para no ver el hall vacío.
 let avisar;const primeros=new Promise(r=>{avisar=r}),carga=cargar().finally(()=>avisar())
 let t=0,ju=0,jv=0,jy=0,fu=1,fv=0,revisa=0
 const relojB=()=>Movil.relojBandas?.()??t
 const visto=(u,v,y=jy)=>{const a=u-ju,b=v-jv,d=hypot(a,b);return d<VISTA&&(d<5||(a*fu+b*fv)/d>.42)}

 // --- Quién hace qué ---------------------------------------------------------------
 const seguir=(q,ruta,est,s=0)=>{q.ruta=ruta;q.s=s;q.tramo=1;q.est=est;q.meta=null;q.camina=true;q.des??=0;q.mV??=0;q.lado??=0}
 const ir=(q,hasta,est,extra=[])=>{const c=camino([q.u,q.v,q.y],hasta);if(!c)return false;seguir(q,trazar([...c,...extra],q.y),est);q.des=0;return true}
 // Rutas largas por la red con cupo por cuadro, para no gastar de golpe.
 let cupo=0
 const alFiltro=(q,ala=q.v<-30||q.u>-8&&q.v<-20?'internacional':'nacional')=>{const r=irTras([q.u,q.v,q.y],ala);if(r){q.lado=entre(.1,.9);seguir(q,r,'filtro');q.des=0}return !!r}
 const aPuerta=(q,n)=>{
  const nivel=q.y>F2-1?2:1,l=puertas.filter(p=>p.niveles.includes(nivel)).map(p=>[hypot(umbral(p,0)[0]-q.u,umbral(p,0)[1]-q.v),p]).sort((a,b)=>a[0]-b[0])
  const p=l.find(([d,p])=>numero(p,nivel)===n&&d<60)?.[1]??l[0][1];q.puerta=p;return ir(q,[...umbral(p,1.2),q.y],'puerta')
 }
 // Sitio de reaparición fuera de cuadro o a más de 60 m.
 const NACE2=[[202,-55.6,F2],[183.4,-37,F2],[146,-37,F2],[110,-37,F2],[73.4,-37,F2],[31,-54,F2],[-5.4,77.2,F2],[-4,28,F2],[-3.2,41.6,F2]],NACE1=[[183,-35.6,F1],[73.4,-35.8,F1],[14,-44.6,F1],[-4,79,F1],[-9.3,61,F1],[-8.6,-20,F1]]
 const nace=(l,cerca)=>{const r=l.filter(p=>!visto(p[0],p[1])).sort((a,b)=>hypot(a[0]-cerca[0],a[1]-cerca[1])-hypot(b[0]-cerca[0],b[1]-cerca[1]));return r[0]}
 const colocar=(q,p)=>{q.u=q.uA=p[0];q.v=q.vA=p[1];q.y=p[2];q.b=null;q.vr=0;q.mV=0;q.uL=1e9}
 const buscaFila=q=>{let m=null,d=1e9;for(const c of colas){if(abs(q.y-F2)>.5||c.gente.length+c.vienen>=c.lleno)continue;const l=hypot(c.entrada[0]-q.u,c.entrada[1]-q.v)+(c.gente.length+c.vienen)*5;if(l<d){d=l;m=c}}return m}
 const aFila=(q,c=buscaFila(q))=>{if(!c||!ir(q,c.entrada,'aFila'))return false;q.colaV=c;c.vienen++;q.lado=entre(.1,.7);return true}
 // Fin de un recorrido que ya no se ve: vuelve a empezar como otra persona.
 function renacer(q){
  if(q.deAcceso){if(visto(q.u,q.v))return;q.entra=null;q.dentro=null;q.fuera=null;q.vuelve=true;q.ruta=null;q.camina=false;q.anim='quieto';q.alfa=0;return}
  if(cupo--<=0)return
  if(q.recibe){
   const s=q.recibe,p=nace(NACE1,q.puesto);if(!p)return
   colocar(q,p);q.pareja=null;q.maleta=0;if(!ir(q,[q.puesto[0],q.puesto[1],F1],'aPuesto'))q.est='fin';return
  }
  if(q.salida){ // el siguiente pasajero sale de detrás del muro del fondo
   const s=q.salida;if(!s.libres.length)return
   q.banda=s.libres.splice(floor(azar()*s.libres.length),1)[0];colocar(q,s.fondo[0]);q.maleta=0;q.pareja=null
   seguir(q,trazar([...s.fondo,[q.banda[0],q.banda[1],F1,1]],F1),'aBanda');q.des=0;q.lado=0;return
  }
  // Viajero nuevo: sale de un baño, que siempre está tapado, o de donde nadie mira.
  const c=alguno(colas.filter(c=>c.gente.length+c.vienen<c.lleno-1));if(!c)return
  const i=azar()<.5?0:1,baño=c.ala==='nacional'&&!visto(-62,i?52.9:4)
  const p=baño?[-60,i?52.9:4,F2]:nace(NACE2,c.entrada);if(!p)return
  colocar(q,p);q.maleta=azar()<.85?1:0;q.tipoM=floor(azar()*4);q.anim='quieto'
  if(baño){const b=[-65.6,i?52.9:4,F2],r=camino(b,c.entrada);if(!r){q.est='fin';return}seguir(q,trazar([p,[-62.6,b[1],F2,1],[b[0],b[1],F2,1],...r.slice(1)],F2),'aFila');q.colaV=c;c.vienen++;q.des=0}
  else if(!aFila(q,c))q.est='fin'
 }
 // Llegó al final de su ruta.
 function llego(q){
  const e=q.est;q.mV=0
  if(e==='aFila'){const c=q.colaV;q.colaV=null;c.vienen--;q.cola=c;q.turno=c.gente.length;c.gente.push(q);seguir(q,c.ruta,'fila');q.lado=0;q.menu=['quieto','celular','quieto2'];q.rato=azar()*9}
  else if(e==='sale')alFiltro(q,q.cola2?.ala)||(q.est='fin')
  else if(e==='aBanda'){q.ruta=null;q.est='banda';q.rumbo=-PI/2;q.espero=t+entre(3,10)}
  else if(e==='saliendo'){q.ruta=null;q.est='buscando';q.anim='busca';q.hasta=t+(q.pareja?entre(.5,1.1):entre(1.6,3.2))}
  else if(e==='aPuesto'){q.ruta=null;q.est='aguarda';q.anim='quieto';q.rumbo=atan2(q.recibe.eje[1]-q.v,q.recibe.eje[0]-q.u)}
  else if(e==='encuentro'){q.ruta=null;q.est='listo'}
  else if(e==='puerta'){
   const p=q.puerta,nivel=q.y>F2-1?2:1,d={puerta:numero(p,nivel),nivel},f=Acceso.recibir?.(q,d)
   if(f){q.fuera=f;q.ruta=null;q.est='fuera'}
   else{ // sin relevo: cruza y espera en el andén hasta que nadie mire
    const s=azar()<.5?-1:1,l=entre(3.5,9),P=[umbral(p,1.2),umbral(p,-1.3),umbral(p,-1.9-azar(),s*l)]
    seguir(q,trazar(P.map((e,i)=>[...e,q.y,1]),q.y),'anden')
   }
  }else if(e==='anden'){q.est='fin';q.ruta=null;q.anim=alguno(['celular','quieto','brazos'])}
  else if(e==='vaiven'){q.ruta=q.vuelta??=trazar([...q.ruta.p].reverse().map((p,i,l)=>[p[0],p[1],p[2],p[3],i?l[i-1][4]:null]),q.y);const o=q.ruta;q.vuelta=q.ida;q.ida=o;q.s=0;q.tramo=1;q.espero=t+entre(4,14)}
  else{q.est='fin';q.ruta=null;q.anim='celular'}
 }
 // Persona de ACCESO que acaba de cruzar la puerta.
 function adoptar(q){
  q.dentro=true;q.des=0;q.mV=q.vr
  const arriba=q.entra.nivel===2
  if(arriba){if(q.maleta&&azar()<.75&&aFila(q))return;if(alFiltro(q))return}
  else if(azar()<.5&&alFiltroDesdeAbajo(q))return
  // Abajo se viene a recoger a alguien: espera cerca y al rato sale por otra puerta.
  const l=q.v<-30?[[153.4,-38.2,F1],[154.2,-39.2,F1],[125.6,-37.4,F1],[153.2,-37.2,F1]]:[[-3.4,8.6,F1],[-3.2,15.6,F1],[-5,22.4,F1],[-9.6,23.2,F1]]
  if(!ir(q,alguno(l),'visita'))q.est='fin'
 }
 function alFiltroDesdeAbajo(q){const ala=q.v<-30?'internacional':'nacional',r=irTras([q.u,q.v,q.y],ala);if(!r||r.p.some(p=>p[4])&&q.maleta===1&&MALETAS[q.tipoM].giran)return false;seguir(q,r,'filtro');q.lado=entre(.1,.6);return true}

 // --- Vecinos: rejilla de 1,6 m que se rehace diez veces por segundo -----------------
 const LADO=1.6,rejilla=new Map(),clave=(u,v,y)=>floor(u/LADO)*8192+floor(v/LADO)*4+(y<2?0:y<7.5?1:2)
 const jugador={u:0,v:0,y:0,a:0,mV:0}
 function rehacer(){
  rejilla.clear();const pon=q=>{const k=clave(q.u,q.v,q.y),l=rejilla.get(k);l?l.push(q):rejilla.set(k,[q])}
  for(const q of gente)if(!q.sobre&&q.alfa>.1&&hypot(q.u-ju,q.v-jv)<48)pon(q)
  jugador.u=ju;jugador.v=jv;jugador.y=jy;pon(jugador)
 }
 // Desvío lateral y freno ante quien venga de frente, esté quieto o vaya más lento.
 function esquivar(q){
  let empuje=0,tope=9;const ca=cos(q.rumboR),sa=sin(q.rumboR)
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   const l=rejilla.get(clave(q.u+i*LADO,q.v+j*LADO,q.y));if(!l)continue
   for(const o of l){
    if(o===q||o===q.junto||o.junto===q||o.mano===q||o===q.pareja||o===q.pareja2||q.cola&&o.cola===q.cola)continue
    const du=o.u-q.u,dv=o.v-q.v,f=du*ca+dv*sa,d=-du*sa+dv*ca
    if(f<-.15||f>3||abs(d)>.85)continue
    const vo=(o.mV??0)*cos((o.rumboR??o.a)-q.rumboR),cierra=max(.05,q.vel-vo),tt=f/cierra
    if(tt>3.2&&f>.8)continue
    const ancho=q.maleta===1||o.maleta===1?.74:.62
    if(abs(d)<ancho)empuje+=(abs(d)<.10?-1:d>0?-1:1)*(ancho-abs(d)+.12)*(1-f/3.4)*(abs(d)<.10?-1:1)
    if(f<.75&&f>0&&abs(d)<.36&&!(q.paciencia>1.6))tope=min(tope,max(0,vo))
   }
  }
  // Muebles y muros: se prueba adónde llevaría el desvío.
  let e=max(-1.15,min(1.15,empuje));const cabe=x=>{if(q.ruta.p[q.tramo]?.[3]||q.rampa)return true;for(const s of [.3,1.1]){enRuta(q.ruta,min(q.ruta.largo,q.s+s),prueba,x);if(prueba.rampa)continue;if(!q.ruta.p[prueba.tramo][3]&&chocaT1(prueba.u,prueba.v,.24,prueba.y))return false}return true}
  let x=q.lado+e;if(!cabe(x)){x=e?-e*.8+q.lado*.3:q.lado*.4;if(!cabe(x)){x=q.lado*.3;if(!cabe(x))x=0}}
  q.quiere=x;q.tope=tope
 }
 const prueba={}
 function caminar(q,dt,asustado){
  const r=q.ruta,fin=q.meta??r.largo
  let quiere=asustado?q.vel*2.4:q.vel*(q.ritmoV??1)
  if(q.junto){ // pareja: va al paso de quien la guía
   // En la eléctrica no caben dos: se pone detrás al acercarse y vuelve al lado al salir.
   const g=q.junto,R=g.ruta;let i=g.tramo,fila=!!g.rampa;while(!fila&&i<R.p.length&&R.acum[i-1]-g.s<3)fila=!!R.p[i++][4]
   q.ds=(q.ds??0)+max(-.7*dt,min(.5*dt,(fila?.8:0)-(q.ds??0)));q.ruta=R;q.mV=g.mV
   let s=g.s-q.ds;if(s<0)s+=R.cerrada?R.largo:-s;q.s=s
   const x=fila?0:g.des+.76;q.des+=max(-.7*dt,min(.7*dt,x-q.des));enRuta(R,s,q,q.des);q.rumbo=q.rumboR;q.enBanda=false
   if(q.rampa?.sube)subirBanda(q)
   return
  }
  if(q.espero>t&&!asustado)quiere=0
  if(q.rampa?.sube&&!asustado){ // sobre la banda no se camina
   q.s+=dt*(Movil.VEL_BANDA??.5);q.mV=0;enRuta(r,q.s,q,q.des*=1-min(1,dt*4));if(q.rampa?.sube)subirBanda(q)
   if(q.s>=fin&&!r.cerrada)llego(q);return
  }
  q.enBanda=false
  const d=hypot(q.u-ju,q.v-jv)
  if(d<46){
   if((q.rev=(q.rev??azar()*.12)-dt)<=0){q.rev=.1+azar()*.04;esquivar(q)}
   quiere=min(quiere,q.tope??9)
   // Antes de abordar espera a que se libere el primer peldaño.
   const sig=r.p[min(r.p.length-1,q.tramo+1)];if(sig?.[4]?.sube&&r.acum[q.tramo]-q.s<.5&&sig[4].ultimo&&sig[4].ultimo!==q&&sig[4].ultimo.rampa===sig[4]&&(sig[4].ultimo.avanzaB??9)<.95)quiere=0
   q.paciencia=quiere<.1&&q.mV<.15&&!(q.espero>t)?(q.paciencia??0)+dt:max(0,(q.paciencia??0)-dt*.7)
  }else{q.quiere=q.lado;q.tope=9}
  const falta=fin-q.s;if(!r.cerrada)quiere=min(quiere,falta*2.2+.06)
  q.mV+=max(-3.2*dt,min(1.9*dt,quiere-q.mV))
  q.s+=q.mV*dt
  // Al llegar a la fila se centra antes de doblar: si no, el corrimiento gira con ella.
  const meta=q.rampa||q.est==='aFila'&&q.ruta.largo-q.s<4.5?0:q.quiere??q.lado,paso=dt*max(.25,q.mV)*.75;q.des+=max(-paso,min(paso,(meta-q.des)*min(1,dt*3.5)))
  if(r.cerrada&&q.s>=r.largo)q.s-=r.largo
  enRuta(r,q.s,q,q.des)
  if(q.mV>.12)q.rumbo=q.rumboR+atan2(((meta-q.des)*3.5*.75),max(.6,q.mV)*3)
  if(!r.cerrada&&falta<.03&&q.meta==null)llego(q)
 }
 // Ajusta a la persona al centro de su peldaño.
 function subirBanda(q){
  const r=q.rampa;q.enBanda=true;const l=(q.u-r.a[0])*r.u+(q.v-r.a[1])*r.v;q.avanzaB=r.sube>0?l+.85:r.l+.85-l
  if(q.avanzaB<.6)r.ultimo=q
  const e=peldano(r,l);if(!e)return
  if(q.desB===undefined||q.bandaDe!==r){q.desB=0;q.bandaDe=r}
  const quiere=e.s-l;q.desB+=max(-.25,min(.25,quiere-q.desB))*.12;q.u+=r.u*q.desB;q.v+=r.v*q.desB;q.y=max(r.y0,min(r.y1+.01,e.y));q.rumbo=q.rumboR
 }
 const peldano=(r,l)=>{
  if(Movil.peldano)return Movil.peldano(r,l,relojB())
  const f=(relojB()*.5*r.sube-.6)%.4,s=f+Math.round((l-f)/.4)*.4;return {s,y:r.y0+(r.y1-r.y0)*max(0,min(1,s/r.l))+.005}
 }

 // --- Escenas ------------------------------------------------------------------------
 function moverColas(dt){
  for(const c of colas){
   c.reloj+=dt;const p=c.gente[0]
   if(!p||c.reloj<c.espera||p.s<c.llega-.1)continue
   c.reloj=0;c.espera=entre(24,52);c.gente.shift();for(const g of c.gente)g.turno--
   // La maleta grande se queda en la banda del counter, si nadie está mirando.
   if(p.maleta===1&&MALETAS[p.tipoM].giran&&!visto(p.u,p.v)){p.maleta=0;p.b=null}
   p.cola2=c;p.cola=null;p.est='sale';p.meta=null;p.anim='quieto';p.menu=null;p.lado=0
  }
 }
 function moverCorros(dt){
  for(const c of corros){
   if((c.reloj-=dt)>0)continue
   const n=c.gente.length;let h=floor(azar()*n);if(h===c.habla)h=(h+1)%n;c.habla=h;c.reloj=entre(2.6,6.5)
   c.gente.forEach((q,i)=>{const H=c.gente[h];if(i===h){q.anim=niño(q.modelo)?'quieto':azar()<.5?'habla':'habla2';const o=c.gente[(h+1+floor(azar()*(n-1)))%n];q.mira=[o.u,o.v]}else{q.anim=azar()<.16?'celular':azar()<.5?q.gusta:'escucha';q.mira=q.anim==='celular'?null:[H.u,H.v]}})
  }
 }
 function moverSalidas(dt){
  for(const s of salidas){
   s.reloj+=dt
   if(s.reloj>s.proximo){
    const q=s.pasajeros.find(q=>q.est==='banda'&&!(q.espero>t));
    if(q){
     s.reloj=0;s.proximo=entre(...s.cada)*(movil?1.6:1);s.libres.push(q.banda);q.maleta=q.llevaM??1;q.b=null;q.tipoM=floor(azar()*4);q.anim='quieto';q.lado=0
     const r=s.reciben.filter(g=>g.est==='aguarda');if(r.length&&azar()<.72){const g=alguno(r);q.pareja=g;g.pareja=q;g.est='atento'}
     seguir(q,trazar([[q.u,q.v,F1],...s.puerta,s.busca()],F1),'saliendo');q.des=0;s.ultimo=q
    }else s.reloj=s.proximo-1
   }
   for(const q of s.pasajeros){
    const g=q.pareja
    if(q.est==='buscando'){
     if(g&&g.est==='atento'){ // quien recibe sale a su encuentro
      const a=atan2(g.v-q.v,g.u-q.u),f=[q.u+cos(a)*.40,q.v+sin(a)*.40,F1];q.rumbo=a
      if(t>q.hasta){seguir(g,trazar([[g.u,g.v,F1],f],F1),'encuentro');g.des=0;g.lado=0;g.anim='quieto';q.est='recibe'}
     }else if(t>q.hasta){q.anim='quieto';q.mira=null;q.lado=entre(.1,.6);aPuerta(q,alguno(s.sale))||(q.est='fin')}
    }else if(q.est==='recibe'){
     q.rumbo=atan2(g.v-q.v,g.u-q.u);g.rumbo=q.rumbo+PI
     if(g.est==='listo'){q.est='abrazo';g.est='abrazados';q.anim=g.anim='abrazo';q.hasta=t+entre(2.6,4.4)}
    }else if(q.est==='abrazo'){
     if(t>q.hasta&&q.anim==='abrazo'){q.anim='quieto';g.anim='habla';q.hasta=t+entre(1.4,3);q.mira=[g.u,g.v];g.mira=[q.u,q.v];q.hablo=true}
     else if(t>q.hasta){ // se van juntos
      q.mira=g.mira=null;g.anim=q.anim='quieto';q.lado=.1;const n=alguno(s.sale)
      if(aPuerta(q,n)){g.lado=.86;g.vel=q.vel;aPuerta(g,numero(q.puerta,1))||(g.est='fin');q.pareja2=g}else{q.est='fin';g.est='fin'}
     }
    }
   }
   for(const g of s.reciben)if(g.est==='atento'&&g.pareja){const q=g.pareja,d=hypot(q.u-g.u,q.v-g.v);g.rumbo=atan2(q.v-g.v,q.u-g.u);g.anim=d<9&&d>2?'saluda':'quieto'}
  }
 }
 // Cambios de pose, miradas y reacciones de quien está quieto.
 function vida(q,dt,d){
  if(q.menu&&(q.rato-=dt)<=0){q.rato=entre(6,20);q.anim=alguno(q.menu);if(q.lleva&&q.est==='aguarda')q.anim=q.lleva}
  let mu=null,mv=0
  if(q.mira){mu=q.mira[0];mv=q.mira[1]}
  else if(q.anim==='busca'){const a=q.a+.95*sin(t*2.1+q.f0*6);mu=q.u+cos(a)*4;mv=q.v+sin(a)*4}
  else if(q.espera&&q.anim!=='celular'){ // la multitud sigue con la mirada a quien sale
   const s=salidas[q.v<-30?0:1],p=s?.ultimo,ve=p&&(p.est==='saliendo'&&p.s>4||p.est==='buscando');if(ve){mu=p.u;mv=p.v}else{const a=atan2(q.espera[1]-q.v,q.espera[0]-q.u)+.5*sin(t*.31+q.f0*40);mu=q.u+cos(a)*4;mv=q.v+sin(a)*4}
  }else if(!q.camina&&d<3.4&&!q.fijo&&sin(t*.45+q.f0*30)>.35){mu=ju;mv=jv}
  else if(q.junto||q.pareja2){const o=q.junto??q.pareja2;if(sin(t*.7+(q.junto??q).f0*20)>(q.junto?-.1:.25)&&o.est===q.est){mu=o.u;mv=o.v}}
  let g=0;if(mu!==null&&d<30){g=-angulo(atan2(mv-q.v,mu-q.u)-q.a);if(abs(g)>1.9)g=0;g=max(-1.05,min(1.05,g))}
  q.gy+=(g-q.gy)*min(1,dt*4.5)
 }

 // --- Manos, maletas y accesorios ------------------------------------------------------
 const A=[0,0,0],D=[0,0,0],P=[0,0,0]
 // Mezcla de los mismos fotogramas que usa el sombreador: la mano queda exacta.
 const leer=(tabla,paso,des,q,s)=>{for(let k=0;k<3;k++){const o=des+k,a=tabla[q.f0a*paso+o]*(1-q.fa)+tabla[q.f1a*paso+o]*q.fa;s[k]=q.mz>=1?a:a*q.mz+(tabla[q.f0b*paso+o]*(1-q.fb)+tabla[q.f1b*paso+o]*q.fb)*(1-q.mz)}return s}
 const alMundo=(q,p)=>{const g=PI/2-q.a,c=cos(g),s=sin(g),e=q.escala,x=p[0]*e,z=p[2]*e;return [q.u+x*c+z*s,q.y+p[1]*e,q.v-x*s+z*c]}
 function llevarMaleta(q,M,dt,marcha){
  const T0=MALETAS[q.tipoM],r=T0.r,G=alMundo(q,leer(M.H.manos,18,9,q,A)),gira=T0.giran,agarra=AGARRA.has(q.pose),grados=gira?q.a-PI/2:q.a
  let b=q.b
  if(!b||hypot(b.u-G[0],b.v-G[2])>2.4){const l=marcha&&!gira?.5:.03,a=grados;b=q.b={u:G[0]-cos(a)*l,v:G[2]-sin(a)*l,y:q.y,rumbo:a,giro:azar()*6,ag:agarra?1:0,ang:0,H:G[1]-q.y,pu:0,pv:0}}
  // En la escalera la maleta viaja de pie en el peldaño de atrás.
  let piso=q.y;if(q.enBanda&&q.rampa){const R=q.rampa,l=(q.u-R.a[0])*R.u+(q.v-R.a[1])*R.v-R.sube*.4;piso=max(R.y0,min(R.y1,peldano(R,l).y))}
  b.y+=(piso-b.y)*min(1,dt*(q.enBanda?14:9));if(abs(piso-b.y)<.002)b.y=piso
  b.ag=agarra?min(1,b.ag+dt*5):max(0,b.ag-dt*7)
  if(b.ag>0){
   // Al tomarla o soltarla la manija pasa de su sitio a la mano en una fracción de segundo.
   const w=b.ag*b.ag*(3-2*b.ag);if(w<1&&b.tip){G[0]=b.tip[0]+(G[0]-b.tip[0])*w;G[1]=b.tip[1]+(G[1]-b.tip[1])*w;G[2]=b.tip[2]+(G[2]-b.tip[2])*w}
   const h=max(.2,G[1]-b.y-r),largo=hypot(T0.base+.47-r,.03),x=G[0]-b.u,z=G[2]-b.v,l=hypot(x,z)||1e-6
   let n
   if(gira)n=.03
   else if(marcha&&!q.enBanda&&agarra)n=min(l,sqrt(max(.0009,largo*largo-h*h)))   // remolque: la rueda sigue a la mano
   else n=max(.03,min(l,.75)-dt*1.15)
   let dx=x/l,dz=z/l
   if(gira||l<.07||n<=.031){b.rumbo+=angulo(grados-b.rumbo)*min(1,dt*7);dx=cos(b.rumbo);dz=sin(b.rumbo)}else b.rumbo+=angulo(atan2(z,x)-b.rumbo)*min(1,dt*20),b.exacto=1
   if(n>.07){b.rumbo=atan2(dz,dx)}
   const U=G[0]-dx*n,V=G[2]-dz*n,av=(U-b.u)*cos(b.rumbo)+(V-b.v)*sin(b.rumbo),lat=hypot(U-b.u,V-b.v);if(lat<.6)b.giro+=(gira?lat:av)/r
   b.u=U;b.v=V;b.H=r+sqrt(max(.01,n*n+h*h-.0009));b.ang=atan2(n,h)-atan2(.03,b.H-r)
  }else b.ang*=1-min(1,dt*6)
  const y=b.H-r,c=cos(b.ang),s=sin(b.ang),adelante=.03*c+y*s;b.tip=[b.u+cos(b.rumbo)*adelante,b.y+r+y*c-.03*s,b.v+sin(b.rumbo)*adelante];return b
 }
 function dibujarMaleta(q,d){
  const b=q.b,Q=MALETAS[q.tipoM]
  q4.setFromAxisAngle(Y,PI/2-b.rumbo).multiply(qx.setFromAxisAngle(X,b.ang));m.compose(pos.set(b.u,b.y+Q.r,b.v),q4,uno);mb.makeTranslation(0,-Q.r,.03);m.multiply(mb)
  if(d<(movil?14:24))caj['maleta '+q.tipoM].poner(m,q.luz,TONOS[q.tonoM],b.giro%(2*PI),max(-.015,b.H-Q.base))
  else{mb.makeScale(Q.ancho,Q.alto,Q.fondo).setPosition(0,Q.piso,-.014);caj['maleta lejana'].poner(m.multiply(mb),q.luz,TONOS[q.tonoM])}
  if(d<30&&sombras.count<topeS){q4.setFromAxisAngle(Y,PI/2-b.rumbo);const atras=.13+.25*sin(b.ang);sombras.setMatrixAt(sombras.count++,m.compose(pos.set(b.u-cos(b.rumbo)*atras,b.y+.011,b.v-sin(b.rumbo)*atras),q4,esc.set(Q.ancho*1.35,1,(Q.fondo+.3*sin(b.ang))*1.7)))}
 }
 // Marco de la mano: columnas X lateral, Y pulgar, Z dedos.
 function enMano(q,M,j,persona){
  const o=j*9;leer(M.H.manos,18,o,q,A);leer(M.H.manos,18,o+3,q,D);leer(M.H.manos,18,o+6,q,P)
  const s=j?1:-1,x=[(D[1]*P[2]-D[2]*P[1])*s,(D[2]*P[0]-D[0]*P[2])*s,(D[0]*P[1]-D[1]*P[0])*s];return x
 }
 const base=(a,b,c,o)=>{const n=v=>{const l=sqrt(v[0]*v[0]+v[1]*v[1]+v[2]*v[2])||1;return [v[0]/l,v[1]/l,v[2]/l]};b=n(b);const k=a[0]*b[0]+a[1]*b[1]+a[2]*b[2];a=n([a[0]-b[0]*k,a[1]-b[1]*k,a[2]-b[2]*k]);const z=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];return mp.set(a[0],b[0],z[0],o[0],a[1],b[1],z[1],o[1],a[2],b[2],z[2],o[2],0,0,0,1)}
 function accesorios(q,M,persona,d){
  const e=EN_MANO[q.pose]
  if(e&&(q.mz>.6)&&d<34){
   const [k,j]=e
   if(j===2){ // a dos manos: el cartel queda entre los dos puños
    leer(M.H.manos,18,0,q,A);leer(M.H.manos,18,9,q,D);const tab=q.pose==='tableta',f=tab?.58:1
    mp.makeRotationX(tab?-.5:-.16).scale(esc.setScalar(f)).setPosition((A[0]+D[0])/2,(A[1]+D[1])/2+(tab?.05:.085),(A[2]+D[2])/2+.012)
    caj.cartel.poner(mb.multiplyMatrices(persona,mp),q.luz,0xffffff,0,0,q.util??0)
   }else{
    const pulgar=enMano(q,M,j)
    if(k==='celular')base([-(D[1]*P[2]-D[2]*P[1]),-(D[2]*P[0]-D[0]*P[2]),-(D[0]*P[1]-D[1]*P[0])],D,0,[A[0]+P[0]*-.006,A[1],A[2]+P[2]*-.006]),voltear(P)
    else if(k==='globos')mp.makeRotationZ(.05*sin(t*.9+q.f0*9)).setPosition(A[0],A[1],A[2])
    else base(D,k==='cafe'?[pulgar[0]*.5,pulgar[1]*.5+.5,pulgar[2]*.5]:[pulgar[0]*.4,pulgar[1]*.4+.6,pulgar[2]*.4+.12],0,A)
    caj[k].poner(mb.multiplyMatrices(persona,mp),q.luz)
   }
  }
  if(q.morral&&d<40&&!q.anim.startsWith('sentado')&&q.pose!=='tendido'){
   const V=k=>leer(M.H.torax,12,k,q,[0,0,0]),O=V(0),a=V(3),b=V(6),c=V(9),h=M.reposo[5][1]-M.reposo[2][1]
   // Filas de la rotación del tórax; el origen baja de los hombros a la espalda.
   mp.set(a[0],a[1],a[2],O[0],b[0],b[1],b[2],O[1],c[0],c[1],c[2],O[2],0,0,0,1);mb.multiplyMatrices(persona,mp)
   const f=min(1,M.H.kb)*(.94+.06*M.H.kb),z=M.atras-M.reposo[2][2];m.copy(mb).multiply(mp.makeScale(f,f,f).setPosition(0,h-.165,z+.012));caj.morral.poner(m,q.luz,TONOS[(q.tonoM+3)%TONOS.length])
   if(d<16){const ancho=(M.reposo[5][0])/.2;m.copy(mb).multiply(mp.makeScale(ancho,f,M.pecho-M.atras+.02).setPosition(0,h+.035,z-.008));caj.correas.poner(m,q.luz)}
  }
 }
 // La pantalla mira a la palma; si el marco quedó al revés, media vuelta.
 const vuelta180=new T.Matrix4().makeRotationY(PI)
 const voltear=p=>{const e=mp.elements;if(e[8]*p[0]+e[9]*p[1]+e[10]*p[2]<0)mp.multiply(vuelta180)}

 const visibles=[],lejosD=[]
 const api={
  gente,colas,corros,salidas,carga,primeros,dibujadas:0,cercanas:0,listos,util,visibles,
  // El jugador no atraviesa a la gente, pero nunca queda atrapado por ella.
  choca(u,v,r,y){
   for(const q of gente){
    // Los caminantes ceden el paso; sólo estorba quien está quieto.
    if(q.caido!==undefined||q.ruta||q.sobre||q.mano||q.vr>.3||abs(q.y-y)>.9||!listos[q.modelo]||q.alfa<.5)continue
    const d=hypot(q.u-u,q.v-v);if(d<r+.17&&d<hypot(q.u-ju,q.v-jv)-1e-4)return 1
   }
   return 0
  },
  // Quien oye un tiro se agacha; quien camina sale corriendo.
  alarma(u,v,y,radio=42){
   let oido=false
   for(const q of gente)if(q.caido===undefined&&abs(q.y-y)<3.2&&hypot(q.u-u,q.v-v)<radio){oido=true;q.susto=t+7+(q.fase*97%5)}
   return oido
  },
  tocar(u,y,v,U,Y1,V,r){
   const a=U-u,b=V-v,L=a*a+b*b;let mejor=null,tm=1.0001
   for(const q of gente){
    if(q.caido!==undefined||!listos[q.modelo]||q.alfa<.5||intocable(q))continue
    const x=u-q.u,z=v-q.v,R=.27+r,B=x*a+z*b,C=x*x+z*z-R*R
    let h;if(C<=0)h=0;else{const D=B*B-L*C;if(!L||D<0)continue;h=(-B-Math.sqrt(D))/L;if(h<0)continue}
    const alto=y+(Y1-y)*h-q.y,cima=(q.anim.startsWith('sentado')?1.32:niño(q.modelo)?1.4:1.74)*q.escala
    if(h<=1&&h<tm&&alto>0&&alto<cima){tm=h;mejor=q}
   }
   if(!mejor)return null
   let usado=false
   return {t:tm,golpe(d){
    if(usado||mejor.caido!==undefined||!(d>0))return
    usado=true;const primera=(mejor.salud??100)===100;mejor.salud=max(0,(mejor.salud??100)-d)
    api.alarma(mejor.u,mejor.v,mejor.y,26)
    if(!mejor.salud){mejor.caido=t;return 'bajaPeaton'}
    return primera?'peaton':'herida'
   }}
  },
  actualizar(dt,u,v,y,camara){
   if(u<u0-LEJOS||u>u1+LEJOS||v<v0-LEJOS||v>v1+LEJOS){
    if(api.dibujadas){
     for(const l of listos)if(l)for(const e of l){e.o.count=0;e.o.visible=false}
     util.vaciar();util.listo();api.dibujadas=sombras.count=0
    }
    return
   }
   t+=dt;ju=u;jv=v;jy=y;cupo=1
   camara?.getWorldDirection?.(frente)
   const g=.1642;fu=frente.x*cos(g)+frente.z*sin(g);fv=frente.z*cos(g)-frente.x*sin(g);{const l=hypot(fu,fv)||1;fu/=l;fv/=l}
   if((revisa-=dt)<=0){revisa=.1;rehacer()}
   moverColas(dt);moverCorros(dt);moverSalidas(dt)
   for(const l of listos)if(l)for(const e of l)e.o.count=0
   util.vaciar();sombras.count=0;visibles.length=lejosD.length=0
   for(const q of gente){
    let vel=0
    // Los caídos se retiran cuando el jugador se aleja.
    if(q.caido!==undefined&&t-q.caido>25&&hypot(q.u-u,q.v-v)>32){q.caido=undefined;q.salud=100;q.susto=0}
    const asustado=q.susto>t,cae=q.caido!==undefined
    if(cae)vel=0
    else if(q.fuera){const r=asustado?0:q.fuera(q,dt,t);if(r===null){q.fuera=null;q.est='fin';q.alfa=q.deAcceso?0:1}else vel=r??0}
    else if(q.control&&!q.dentro){vel=asustado?0:q.control(q,dt,t)??0;if(q.entra&&!q.dentro)adoptar(q)}
    else if(q.sobre){const s=q.sobre;q.a=s.a;q.u=s.u-cos(s.a)*.06;q.v=s.v-sin(s.a)*.06;q.y=s.y+(s.cHombro??1.36)*s.escala-.50*q.escala;q.caido=s.caido}
    else if(q.mano){const s=q.mano,MA=listos[s.modelo]?.[0].M.H,MB=listos[q.modelo]?.[0].M.H
     // Lado a lado, a la distancia justa para que las dos manos coincidan.
     if(!q.brazo&&MA&&MB)q.brazo=MA.manos[inicio.andaMano*18]*s.escala-MB.manos[inicio.andaNino*18+9]*q.escala
     const l=q.brazo??.62,du=sin(s.a)*l,dv=-cos(s.a)*l;q.u=s.u+du;q.v=s.v+dv;q.y=s.y;q.a=s.a;vel=s.mV??0}
    else if(q.cola){q.meta=q.cola.meta(q.turno);if(q.turno===0&&q.s>q.meta-.05){q.rumbo=q.cola.mira;q.mira=[q.cola.ruta.p[0][0]*0+q.u,q.v+(q.cola.mira<0?-2:2)]}else q.mira=null;if(!asustado){caminar(q,dt,false);vel=q.mV}}
    else if(q.ruta){caminar(q,dt,asustado);vel=q.mV}
    else if(q.est==='fin'){if(!visto(q.u,q.v))renacer(q)}
    else if(q.est==='visita'){q.est='fin'}
    if(q.est==='filtro'&&q.ruta&&q.ruta.largo-q.s<5&&!visto(q.u,q.v)){q.est='fin';q.ruta=null}
    const du=q.u-u,dv=q.v-v,d=hypot(du,dv)
    if(q.rumbo!==undefined&&!cae&&!(q.control&&!q.dentro)&&!q.fuera)q.a+=angulo(q.rumbo-q.a)*min(1,dt*(vel>.1?9:4.5))
    // La zancada sale del avance real: los pies no patinan.
    let paso=hypot(q.u-q.uA,q.v-q.vA);q.uA=q.u;q.vA=q.v;if(paso>1.2||q.enBanda)paso=0
    if(q.control||q.fuera)paso=min(paso,vel*dt*1.6)
    q.vr+=((dt?paso/dt:0)-q.vr)*min(1,dt*12)
    const l=listos[q.modelo];if(!l)continue
    const kp=l[0].M.H.kp*q.escala
    q.anda=q.enBanda?false:q.anda?q.vr>.10:q.vr>.20
    const pose=poseDe(q,q.anda,asustado)
    if(pose!==q.pose){
     // Mezclar desde lo que se veía: si se devuelve a la anterior, se invierte la mezcla.
     if(q.pose===undefined)q.mz=1
     else if(pose===q.poseA&&q.mz<1)q.mz=1-q.mz
     else q.mz=0
     q.poseA=q.pose??pose;q.pose=pose
    }
    const Z=ANIM[pose].z,dur=Z&&ANIM[q.poseA].z?.45:Z?.24:.42
    if(q.mz<1)q.mz=min(1,q.mz+dt/dur)
    q.fase+=paso/((Z??ANIM[q.poseA].z??ANIM.anda.z).L*kp)
    let alfa=q.alfa??1;if(d>LEJOS-14)alfa*=max(0,(LEJOS-d)/14)
    if(d>LEJOS||d>6&&du*fu+dv*fv<-3||abs(q.y-y)>3&&d>62||alfa<=.02){if(q.b&&d>8)q.b=null;continue}
    vida(q,dt,d)
    if(!q.sobre&&q.pose==='hombros')q.cHombro=l[0].M.reposo[5][1]
    q.d=d;q.alfaV=alfa;visibles.push(q);if(d<CERCA)lejosD.push(d)
   }
   // Sólo los más próximos usan la malla completa.
   let corte=CERCA;if(lejosD.length>TOPE_CERCA){lejosD.sort((a,b)=>a-b);corte=lejosD[TOPE_CERCA]}
   let cercanas=0
   for(const q of visibles){
    const par=listos[q.modelo],cerca=q.d<corte*(q.cerca?1:.95);let e=par[cerca?0:1],i=e.o.count
    if(i>=e.o.instanceMatrix.count){e=par[1];i=e.o.count;if(i>=e.o.instanceMatrix.count)continue}
    q.cerca=cerca;if(cerca)cercanas++
    e.o.count++;const M=e.M
    if(hypot(q.u-q.uL,q.v-q.vL)>1.2){q.luz=luz(q.u,q.y+1,q.v,0,0,1);q.uL=q.u;q.vL=q.v}
    // Fotogramas de la pose actual y de la que se va.
    const cuadro=(n)=>{const N=ANIM[n],f=(N.z?((q.fase%1)+1)%1:(t/N.seg*q.ritmo+q.f0)%1)*N.n,a=floor(f)%N.n;return [inicio[n]+a,inicio[n]+(a+1)%N.n,f-floor(f)]}
    const ca=cuadro(q.pose),mz=q.mz*q.mz*(3-2*q.mz),guarda=q.mz;[q.f0a,q.f1a,q.fa]=ca
    if(q.mz<1)[q.f0b,q.f1b,q.fb]=cuadro(q.poseA)
    // El modelo mira hacia +Z: girar para que ese eje apunte al rumbo.
    q4.setFromAxisAngle(Y,PI/2-q.a);const persona=matrices[q.id??=ids++]??=new T.Matrix4();persona.compose(pos.set(q.u,q.y,q.v),q4,esc.setScalar(q.escala));e.o.setMatrixAt(i,persona)
    e.A.pose.setXYZW(i,q.f0a,q.f1a,q.fa,q.alfaV);e.A.poseB.setXYZW(i,q.f0b??0,q.f1b??0,q.fb??0,q.mz<1?1-mz:0);e.A.luzP.setXYZW(i,q.luz[0],q.luz[1],q.luz[2],q.luz[3])
    e.A.ropa.setXYZW(i,q.pA,q.pB,q.ropa===null||q.ropa===undefined?0:.92,q.pantalon===null||q.pantalon===undefined?0:.92);e.A.mirada.setXY(i,q.pose==='tendido'||q.pose==='abrazo'?0:q.gy,0)
    const sienta=q.anim.startsWith('sentado');if(q.d<45&&q.alfaV>.5&&!q.sobre&&sombras.count<topeS)sombras.setMatrixAt(sombras.count++,m.compose(pos.set(q.u,q.y+.012,q.v),q4,esc.set(sienta?.8:.62,1,sienta?.95:.5)))
    if(q.alfaV>.5&&q.pose!=='tendido'){
     q.mz=mz // accesorios y maleta con la misma mezcla que el sombreador
     if(q.maleta===1){llevarMaleta(q,M,dt,q.anda);dibujarMaleta(q,q.d)}
     else if(q.maleta===2){if(!q.b||hypot(q.b.u-q.u,q.b.v-q.v)>1.4){const Q=MALETAS[q.tipoM],s=sienta?.10:-.12,o=.44;q.b={u:q.u+cos(q.a)*s-sin(q.a)*o,v:q.v+sin(q.a)*s+cos(q.a)*o,y:q.y,rumbo:q.a+PI+(q.f0-.5)*.7,giro:0,ang:0,ag:0,H:Q.base+(q.f0<.4?.36:0)};q.b.tip=[q.b.u,q.b.y+q.b.H,q.b.v]}dibujarMaleta(q,q.d)}
     accesorios(q,M,persona,q.d);q.mz=guarda
    }
   }
   for(const l of listos)if(l)for(let j=0;j<2;j++){const e=l[j];if(j&&e===l[0])continue;e.o.visible=e.o.count>0;if(e.o.count){e.o.instanceMatrix.needsUpdate=true;for(const k in e.A)e.A[k].needsUpdate=true}}
   api.dibujadas=visibles.length;api.cercanas=cercanas
   util.listo();sombras.instanceMatrix.needsUpdate=true
  }
 }
 const matrices=[];let ids=0
 return api
}
