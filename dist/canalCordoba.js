// Canal Córdoba y Carrera 54, de la Calle 153 a la 163B: cauce en concreto, ciclorruta a nivel de calzada con
// segregadores, andén y baranda junto al canal, puente en arco de la 163B y CAI Mazurén.
// El cauce sale de source/canal_cordoba.py. Trazos: OpenStreetMap (ODbL); anchos, árboles y pintura: ortofoto
// distrital 2025 (CC BY 4.0) y fotos de calle de enero de 2025.
import {tramos,viejas,hilos,zanjas,prados} from './canalCordobaDatos.js'
import {trazarCanal,cortesDe} from './canalSanFrancisco.js'
import {cortarFranja} from './recortes.js'
import {tools} from './parquesSalitre.js'
import {letras,letrero} from './caiVirrey.js'
const {hypot,min,max,floor,ceil,round,abs,atan2,sin,cos,PI}=Math
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
const celdaDe=([x,z])=>floor((x+128)/256)+'_'+floor((z+243)/256)
const azar=(x,z,k=0)=>{const s=sin(x*12.9898+z*78.233+k*37.719)*43758.5453;return s-floor(s)}
const dentro=(x,z,r)=>{let d=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [a,b]=r[i],[c,e]=r[j];if((b>z)!==(e>z)&&x<(c-a)*(z-b)/(e-b)+a)d=!d}return d}
const cruce=([a,b],[c,d],[e,f],[g,h])=>{const D=(c-a)*(h-f)-(d-b)*(g-e),t=((e-a)*(h-f)-(f-b)*(g-e))/D;return [a+(c-a)*t,b+(d-b)*t]}

// --- Carrera 54: s avanza hacia el norte y o mide desde el eje, positivo hacia el canal ----------------
const linea=[[-3329.8,-6000.7],[-3339.3,-6092.6],[-3343.4,-6113],[-3348.6,-6129.4],[-3354.5,-6144],[-3452.5,-6359.8],[-3532.7,-6538.3],[-3597.7,-6679.7],[-3614.1,-6716.7],[-3622.2,-6736.2]]
// Vértices corridos sobre la bisectriz: las paralelas no se abren ni se montan en las curvas.
const ingletes=l=>l.map((p,i)=>{
 const d=(a,b)=>{const L=dist(a,b);return [-(b[1]-a[1])/L,(b[0]-a[0])/L]}
 const A=d(...(i?[l[i-1],p]:[p,l[1]])),B=d(...(i<l.length-1?[p,l[i+1]]:[l[i-1],p])),k=1+A[0]*B[0]+A[1]*B[1]
 return [(A[0]+B[0])/k,(A[1]+B[1])/k]
})
const largos=l=>l.reduce((r,p,i)=>(r.push(i?r[i-1]+dist(l[i-1],p):0),r),[])
const N54=ingletes(linea),S54=largos(linea),L54=S54.at(-1)
const F=(s,o)=>{
 let k=1;while(k<linea.length-1&&S54[k]<s)k++
 const t=(s-S54[k-1])/(S54[k]-S54[k-1]),[a,b]=mix(linea[k-1],linea[k],t),n=mix(N54[k-1],N54[k],t)
 return [a+n[0]*o,b+n[1]*o]
}
// Estación y desvío de un punto respecto a la 54.
function sobre54(x,z){
 let r=null
 for(let k=1;k<linea.length;k++){
  const [a,b]=linea[k-1],[c,d]=linea[k],l=S54[k]-S54[k-1],u=(c-a)/l,v=(d-b)/l,s=(x-a)*u+(z-b)*v,t=max(0,min(l,s)),e=hypot(x-a-u*t,z-b-v*t)
  if(!r||e<r.e)r={e,s:S54[k-1]+t,o:(z-b)*u-(x-a)*v}
 }
 return r
}
export {F as via54,G as puente163}
const VIA=3.6,ORILLA=5.65 // la ciclorruta va entre la calzada y el sardinel, corrido 2,05 m
const bocas=[4,5,6,7].map(k=>S54[k]) // calles 154, 159, 161 y 163, sólo al occidente
const enBoca=(s,g)=>bocas.some(q=>abs(s-q)<g)
const INICIO=20,FIN=L54-17 // entre las cebras de la 153 y la 163B
// Sardinel oriental que trae la celda y el corrido.
const viejo=[[-3326.8,-6006.7],[-3335.8,-6093.3],[-3339.8,-6113.7],[-3345.1,-6130.5],[-3351.3,-6145.5],[-3449.3,-6361.3],[-3529.4,-6539.8],[-3594.4,-6681.2],[-3617.2,-6733.7]]
const norte153=[[-3326.8,-6006.7],[-3295.4,-6014]],sur163=[[-3617.2,-6733.7],[-3456,-6774.5]]
const nuevo=(()=>{
 const n=ingletes(viejo),r=viejo.map((p,i)=>[p[0]+n[i][0]*(ORILLA-VIA),p[1]+n[i][1]*(ORILLA-VIA)])
 r[0]=cruce(r[0],r[1],...norte153);r[r.length-1]=cruce(r.at(-2),r.at(-1),...sur163)
 return r
})()
function correr(p){
 const x=p[0]/10,z=p[1]/10
 for(let k=1;k<viejo.length;k++){
  const a=viejo[k-1],b=viejo[k],l=dist(a,b),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,s=(x-a[0])*u+(z-a[1])*v
  if(s<-.1||s>l+.1||abs((z-a[1])*u-(x-a[0])*v)>.16)continue
  const q=mix(nuevo[k-1],nuevo[k],max(0,min(1,s/l)));return [q[0]*10,q[1]*10]
 }
 return p
}
// Asfalto también donde el barrio traía losas de concreto.
export const pisoVia=(nombre,x,z)=>nombre==='Carrera 54'&&sobre54(x,z).e<1||nombre==='Calle 163B'&&x<-3594?['road',0xbcbcbf,6.3]:null
// Andenes: tablilla roja contra los edificios y losa clara contra el canal. Los pide ciudad.js como separador duro.
export function separadorVerde(x,z){
 if(x>-3300||x<-3640||z>-6005||z<-6740)return 0
 const q=sobre54(x,z)
 return q.s>3&&q.s<L54-1&&(q.o>-6.3&&q.o<-3.4||q.o>5.45&&q.o<8.35)&&q.e<9?-2.56:0
}
separadorVerde.duro=(x,z)=>sobre54(x,z).o<0?['pavers',0xc8a693,2.08]:['cement',0xeedfc0,2.6]
separadorVerde.sinPintar=(x,z)=>{
 if(x>-3300||x<-3640||z>-6005||z<-6740)return 0
 const {s,o,e}=sobre54(x,z);return e>7||s<3||s>L54-1?0:abs(o+VIA)<.5?3:abs(o-ORILLA)<.5?2:0
}
// La ciclorruta de la 54 y la del puente las pinta este módulo.
const ciclo=[[-3326.9,-6009.3],[-3336.1,-6096.9],[-3341.9,-6122],[-3345.3,-6131],[-3350.5,-6144.9],[-3459.9,-6387],[-3575.6,-6643],[-3615.4,-6731],[-3623.1,-6751],[-3613.6,-6753.2],[-3601.6,-6756.1],[-3593.4,-6758]]
const enCiclo=(x,z)=>ciclo.some((b,i)=>{if(!i)return false;const a=ciclo[i-1],l=dist(a,b),u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,s=(x-a[0])*u+(z-a[1])*v;return s>-.4&&s<l+.4&&abs((z-a[1])*u-(x-a[0])*v)<.6})
export const ciclorutaOriginal=r=>r.every((p,i)=>enCiclo(...p)&&(!i||enCiclo(...mix(r[i-1],p,.5))))

// --- Puente de la 163B: a avanza al oriente sobre el sardinel norte, h hacia el norte --------------------
const B0=[-3605.6,-6744.05],U=[.9694,-.2457],G=(a,h)=>[B0[0]+a*U[0]+h*U[1],B0[1]+a*U[1]-h*U[0]]
const enPuente=(x,z)=>[(x-B0[0])*U[0]+(z-B0[1])*U[1],(x-B0[0])*U[1]-(z-B0[1])*U[0]]
const TABLERO={a0:-8.6,a1:11.6,h0:3.7,h1:13.3},GIRO=atan2(U[1],U[0]),ARCOS=[4,13]
const bordeOcc=h=>-14.86-.141*h // sardinel de la 54 que sigue al norte
const giroN=[U[1],-U[0]]

// --- Barandas y muros ------------------------------------------------------------------------------------
const [alSur,alSur2]=sur163.map(p=>[p[0]-giroN[0]*2.77,p[1]-giroN[1]*2.77])
const n153=(()=>{const [a,b]=norte153,l=dist(a,b);return [(b[1]-a[1])/l,-(b[0]-a[0])/l]})(),boca153=norte153.map(p=>[p[0]+n153[0]*2.77,p[1]+n153[1]*2.77])
const RIEL=8.42,esquina153=cruce(F(20,RIEL),F(80,RIEL),...boca153),esquina163=cruce(F(L54-22,RIEL),F(L54-6,RIEL),alSur,alSur2)
const tramoRiel=(()=>{const a=sobre54(...esquina153).s,b=sobre54(...esquina163).s,r=[esquina153];for(let k=0;k<S54.length;k++)if(S54[k]>a+1&&S54[k]<b-1)r.push(F(S54[k],RIEL));r.push(esquina163);return r})()
const GRIS=0x9aa3a6,AMARILLO=0xe0b23c
const barandas=[
 [tramoRiel,GRIS],
 // Boca del canal bajo la 153 y costado de la vía de servicio, hasta el cerco del club.
 [[esquina153,cruce(...boca153,[-3299.6,-6016],[-3304.9,-6071.3]),[-3304.9,-6071.3],[-3304.6,-6073.4],[-3303.2,-6075.3],[-3301.2,-6076],[-3293.4,-6080.6]],GRIS],
 [[esquina163,cruce(alSur,alSur2,[-3584,-6734],[-3583.4,-6739]),[-3584,-6734.3]],GRIS],
 [[G(-9.2,2.8),G(12,2.8)],GRIS],[[G(-8.3,4.35),G(11.3,4.35)],GRIS],[[G(-8.3,12.72),G(11.3,12.72)],AMARILLO],
 [[G(-9.2,2.8),G(-8.6,3.8)],GRIS],[[G(-8.5,13.4),G(bordeOcc(13.6)+2.7,13.6)],GRIS],[[G(12,2.8),G(11.6,3.8)],GRIS]
]
const partir=(a,b,m)=>{const n=max(1,ceil(dist(a,b)/m));return Array.from({length:n},(_,i)=>[mix(a,b,i/n),mix(a,b,(i+1)/n)])}
const piezas=barandas.flatMap(([l,c])=>l.slice(1).flatMap((b,i)=>partir(l[i],b,4).map(([p,q])=>({p,q,c,id:celdaDe(mix(p,q,.5))}))))
const barrera=[G(-9.5,-7.55),G(12.5,-7.55)]
// El cauce no se pisa: un muro por tramo, salvo bajo el tablero del puente en arco.
const fosos=Object.values(tramos).flat().filter(t=>t.abierto).flatMap(({perfiles:p})=>p.slice(1).flatMap((b,i)=>{
 const a=p[i],h=enPuente(a[0],a[1])[1],H=enPuente(b[0],b[1])[1],z0=TABLERO.h1+.2
 let u=0,v=1
 if(a[1]<-6735&&min(h,H)<z0&&max(h,H)>0){if(max(h,H)<=z0)return [];if(h>H)v=(h-z0)/(h-H);else u=(z0-h)/(H-h)}
 const A=mix(a,b,u),B=mix(a,b,v),w=(a[4]+a[5]+b[4]+b[5])/2-.8,d=(a[5]-a[4]+b[5]-b[4])/4
 return [[(A[0]+B[0])/2+d*a[2],(A[1]+B[1])/2+d*a[3],dist(A,B)+.03,w,atan2(b[1]-a[1],b[0]-a[0])]]
}))
export function murosInstitucionales(id,rect){
 const muro=(a,b,w)=>{for(const [p,q] of partir(a,b,24)){const m=mix(p,q,.5);if(celdaDe(m)===id)rect(...m,dist(p,q)+.05,w,atan2(q[1]-p[1],q[0]-p[0]))}}
 for(const [l] of barandas)for(let i=1;i<l.length;i++)muro(l[i-1],l[i],.16)
 for(const h of ARCOS)muro(G(TABLERO.a0,h),G(TABLERO.a1,h),.3)
 muro(...barrera,.34)
 for(const f of fosos)if(celdaDe(f)===id)rect(...f)
}

// --- Árboles ---------------------------------------------------------------------------------------------
// [estación sobre el eje del canal, desvío]: leídos en la ortofoto enderezada. Cero en (-3325.9,-6131.5).
const C0=[-3325.9,-6131.5],CU=[-.4129,-.9108],enCanal=(s,w)=>[C0[0]+CU[0]*s-CU[1]*w,C0[1]+CU[1]*s+CU[0]*w]
const orilla=[90,123,134,165,184,194,201,208,217,248,264,270,279,298,308,317,326,341,349,354,371,378,394,398,406,413,426,433,440,449,455,473,487,493,510,520,538,545,565,576,589,602]
const oriente=[164,218,235,243,252,269,283,290,317,326,330,340,345,391,396,401,430,443,456,468,478,487,497,502,506,524,534,537,565,587,594,624,630]
// Eje del seto: el lindero del Carmel (source/predios/cerramientos/carmel.json) corrido 1,7 m hacia el campo.
const lindero=[[-3269.6,-6025.8],[-3299.4,-6094.9],[-3314.1,-6134.4],[-3584,-6734.1]],NL=ingletes(lindero),SL=largos(lindero),LARGO=SL.at(-1)
const enSeto=(s,w)=>{let k=1;while(k<lindero.length-1&&SL[k]<s)k++;const t=(s-SL[k-1])/(SL[k]-SL[k-1]),p=mix(lindero[k-1],lindero[k],t),n=mix(NL[k-1],NL[k],t);return [p[0]+n[0]*(w+1.7),p[1]+n[1]*(w+1.7)]}
const sembrar=(()=>{
 const r=[],pon=(p,h,t,taxon,desde)=>r.push([round(p[0]*10)/10,round(p[1]*10)/10,h,t,taxon,desde])
  for(const [i,s] of orilla.entries())pon(enCanal(s,-10.4-.5*azar(s,1)),5.2+2.4*azar(s,2),3,[12,20,23][i%3])
 for(const [i,s] of oriente.entries())pon(enCanal(s,9.6+1.1*azar(s,3)),4.8+3.4*azar(s,4),3,[12,6,20][i%3])
 // Barrera de cipreses del Carmel, por dentro del cerco. De lejos basta uno de cada dos.
 // El pie lo llena el seto de dibujar(): aquí van las puntas que sobresalen.
 for(let i=0,s=5;s<LARGO-4;s+=4.4,i++)pon(enSeto(s+1.6*azar(s,5)-.8,.3*azar(s,6)),8.2+3.4*azar(s,7),7,13,i%2)
 // Saúcos y acacias del prado entre el andén occidental y los edificios.
 for(const [a,b] of [[158,365],[395,560],[572,712]])for(let s=a;s<b;s+=7.4)if(azar(s,8)>.16)pon(F(s,-8.4-1.5*azar(s,9)),4.6+3.4*azar(s,10),3,azar(s,11)<.6?23:12)
 return r
})()
const siembra={}
for(const a of sembrar)(siembra[celdaDe(a)]??=[]).push(a)
const aLinea=(x,z,[a,b])=>{const u=b[0]-a[0],v=b[1]-a[1],t=max(0,min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v)));return hypot(x-a[0]-u*t,z-a[1]-v*t)}
export const celdasCanalCordoba=[...new Set([...Object.keys(tramos),...Object.keys(prados),'-14_-24'])]
export function arboladoOnce(id,d){
 const sobra=viejas[id]
 // Las zonas llegan en metros; la marca del dato viejo, en decímetros.
 if(sobra)d[2]=d[2].filter(([t,r])=>!sobra.some(([k,x,z])=>k===t&&abs(r[0][0]-x/10)<.06&&abs(r[0][1]-z/10)<.06))
 for(const r of hilos[id]??[])d[2].push([9,r.map(p=>[...p])])
 for(const r of prados[id]??[])d[2].push([1,r.map(p=>[...p])])
 for(const r of zanjas[id]??[])d[2].push([3,r.map(p=>[...p]),'canal'])
 if(d[4])d[4]=d[4].map(r=>r.map(correr))
 const [i,j]=id.split('_').map(Number)
 const cubierto=(tramos[id]??[]).filter(t=>!t.abierto).flatMap(t=>t.perfiles)
 const estorba=(x,z)=>cubierto.some(p=>hypot(p[0]-x,p[1]-z)<9)||prados[id]?.some(r=>dentro(x,z,r))||zanjas[id]?.some(r=>dentro(x,z,r))||lindero.some((p,i)=>i&&aLinea(x,z,[lindero[i-1],p])<4)||(q=>q.e<ORILLA+3.2&&q.o>0&&q.s>4&&q.s<L54-4)(sobre54(x,z))
 // Al norte de la 163B los árboles de la orilla se quedan; allí sólo se despeja el cauce y el puente.
 d[3]=d[3].filter(([x,z])=>z>-6741?!estorba(x,z):!cubierto.some(p=>hypot(p[0]-x,p[1]-z)<6)&&!zanjas[id]?.some(r=>dentro(x,z,r))&&!(([a,h])=>a>-18&&a<14&&h>-9&&h<15)(enPuente(x,z)))
 for(const a of siembra[id]??[])if(!d[3].some(([x,z])=>(x-a[0])**2+(z-a[1])**2<5))d[3].push([...a])
 if(id===celdaDe(CAI))d[3]=d[3].filter(([x,z])=>dist([x,z],CAI)>6.5&&!(q=>q[1]>0&&q[1]<17&&q[0]>-6&&q[0]<6)(enCAI(x,z)))
}
export function pradoBase(id){
 const r=prados[id]
 return r&&((x,z,e=0)=>[-e,0,e].every(u=>r.some(q=>dentro(x+u,z,q)&&dentro(x,z+u,q))))
}
export const cortar127=cortarFranja(cortesDe(tramos),p=>[max(1,p[4]-.3),max(1,p[5]-.3)])
const seccion=(semi,hondo,p)=>({fondo:p[7],corona:min(p[7]+3.1,semi-.9),alto:min(1.75,hondo-.75)})

// --- Dibujo ----------------------------------------------------------------------------------------------
// Cara horizontal que siempre mira arriba, con el mismo despiece del suelo.
function piso(k,m,q,y,c,rep=6.3){
 const area=q.reduce((s,[x,z],i)=>{const [u,v]=q[(i+1)%q.length];return s+x*v-z*u},0),r=area>0?q.slice().reverse():q
 for(let i=2;i<r.length;i+=2){const f=i+1<r.length?[r[0],r[i-1],r[i],r[i+1]]:[r[0],r[i-1],r[i]];k.b.face(m,f.map(([x,z])=>[x,y,z]),c,f.flatMap(([x,z])=>[x/rep,z/rep]))}
}
const PASO=16,bloques=Array.from({length:ceil(L54/PASO)},(_,i)=>{const a=i*PASO,b=min(L54,a+PASO);return [a,b,celdaDe(F((a+b)/2,4))]})
// Franja entre dos desvíos, partida para seguir el terreno.
function franja(k,m,a,b,o,O,y,c,rep){
 const n=max(1,ceil((b-a)/(k.n===2?4:8)))
 for(let i=0;i<n;i++){const s=a+(b-a)*i/n,e=a+(b-a)*(i+1)/n;piso(k,m,[F(s,o),F(e,o),F(e,O),F(s,O)],y,c,rep)}
}
const Y=.2,TINTA=Y+.018,BLANCO=0xd6d4c8,AMARILLA=0xdcae48
const recorta=(a,b)=>{let t=[[max(a,INICIO),min(b,FIN)]];for(const q of bocas)t=t.flatMap(([s,e])=>q+5<s||q-5>e?[[s,e]]:[[s,q-5],[q+5,e]]);return t.filter(([s,e])=>e-s>.3)}
function bici(k,s,dir){
 // El mismo esténcil de ciudad.js, con cada ciclista por su derecha.
 const P=(x,z)=>{const [a,b]=F(s+dir*z*1.12,4.42+dir*(.56+x*.74));return [a,b]},tinta=q=>piso(k,'paint',q,TINTA+.002,BLANCO,1)
 for(const x of [-.369,.369]){const aro=(i,r)=>P(x+r*cos(i*PI/5),-.142+r*sin(i*PI/5));for(let i=0;i<10;i++)tinta([aro(i,.226),aro(i+1,.226),aro(i+1,.168),aro(i,.168)])}
 for(const [a,b,c,d] of [[-.37,-.142,-.021,-.142],[-.37,-.142,-.148,.176],[-.021,-.142,-.188,.307],[-.299,.307,-.087,.307],[-.021,-.142,.255,.184],[-.148,.176,.255,.184],[.37,-.142,.207,.342],[.182,.342,.36,.342],[0,.472,0,.796],[-.21,.631,0,.796],[.21,.631,0,.796]]){
  const w=.03/hypot(c-a,d-b),u=(d-b)*w,v=(a-c)*w;tinta([P(a+u,b+v),P(c+u,d+v),P(c-u,d-v),P(a-u,b-v)])
 }
}
function* calzada(k){
 // Asfalto entre el sardinel viejo y el corrido.
 for(let i=1;i<viejo.length;i++)for(const [t,T] of (n=>Array.from({length:n},(_,j)=>[j/n,(j+1)/n]))(ceil(dist(viejo[i-1],viejo[i])/(k.n===2?4:8)))){
  const a=mix(viejo[i-1],viejo[i],t),b=mix(viejo[i-1],viejo[i],T),c=mix(nuevo[i-1],nuevo[i],T),d=mix(nuevo[i-1],nuevo[i],t)
  if(celdaDe(mix(a,c,.5))!==k.id)continue
  const f=mix(a,d,-.08),g=mix(b,c,-.08);piso(k,'road',[f,g,c,d],Y,0xc4c8cf)
 }
 yield
 if(!k.n)return
 for(const [a,b,id] of bloques){
  if(id!==k.id)continue
  for(const [s,e] of recorta(a,b)){
   franja(k,'paint',s,e,-.06,.06,TINTA,AMARILLA,1)
   franja(k,'paint',s,e,-3.36,-3.26,TINTA,BLANCO,1)
  }
  const s0=max(a,INICIO),e0=min(b,FIN)
  if(e0-s0<.3)continue
  franja(k,'paint',s0,e0,2.86,2.96,TINTA,BLANCO,1);franja(k,'paint',s0,e0,5.4,5.5,TINTA,BLANCO,1)
  if(k.n<2)franja(k,'paint',s0,e0,3.02,3.2,TINTA+.05,AMARILLO,1)
  else for(let s=ceil(s0/1.25)*1.25;s<e0;s+=1.25){
   // Segregador de caucho: bloque amarillo de un metro con las puntas en rampa.
   const h=.13,q=[[s,3.01],[s+1,3.01],[s+1,3.21],[s,3.21]].map(p=>F(...p)),t=[[s+.16,3.05],[s+.84,3.05],[s+.84,3.17],[s+.16,3.17]].map(p=>F(...p))
   piso(k,'solid',t,Y+h,AMARILLO)
   for(let i=0;i<4;i++){const j=(i+1)%4,f=[q[i],q[j],t[j],t[i]].map(([x,z],m)=>[x,m<2?Y:Y+h,z]);k.b.face('solid',f.reverse(),i%2?0x5d5a50:0xc99a30)}
  }
  for(let s=ceil(s0/3.3)*3.3;s<e0;s+=3.3)franja(k,'paint',s,min(e0,s+1.15),4.36,4.48,TINTA,AMARILLA,1)
  yield
  if(k.n===2)for(let s=ceil(s0/44)*44+8;s<e0-1;s+=44)if(s>s0+1){bici(k,s,1);bici(k,s,-1)}
 }
 yield
}
// Cruce de la 163B: cebras de barra larga, cuadro amarillo, línea de pare y paso verde de la ciclorruta.
const V=[-.3821,-.9241],norte=(t,o)=>[linea.at(-1)[0]+V[0]*t-V[1]*o,linea.at(-1)[1]+V[1]*t+V[0]*o]
const VERDE=0x86b362
function* cruce163(k){
 if(celdaDe([-3621,-6737])!==k.id)return
 const a=L54-15.4,b=L54-10.2,pinta=(q,c,y=TINTA)=>piso(k,'paint',q,y,c,1),raya=(p,q,w,c)=>{const l=dist(p,q),u=(q[1]-p[1])/l*w/2,v=-(q[0]-p[0])/l*w/2;pinta([[p[0]+u,p[1]+v],[q[0]+u,q[1]+v],[q[0]-u,q[1]-v],[p[0]-u,p[1]-v]],c)}
 const D=[F(L54-9.8,2.75),F(L54-9.8,5.1),G(-12.3,-.02),G(-14.75,-.02)]
 for(const [p,q] of [[0,.5],[.5,1]])pinta([mix(D[0],D[3],p),mix(D[1],D[2],p),mix(D[1],D[2],q),mix(D[0],D[3],q)],VERDE)
 if(!k.n)return
 for(let o=-3.25;o<5.2;o+=.9)pinta([F(a,o),F(b,o),F(b,o+.45),F(a,o+.45)],BLANCO)
 for(let o=-3.2;o<3.1;o+=.9)pinta([norte(5,o),norte(10.4,o),norte(10.4,o+.45),norte(5,o+.45)],BLANCO)
 pinta([F(L54-18.6,.3),F(L54-18.2,.3),F(L54-18.2,2.75),F(L54-18.6,2.75)],BLANCO)
 const C=[[-3625.4,-6738.3],[-3622.2,-6739.6],[-3617.3,-6729.3],[-3621,-6727.6]]
 for(let i=0;i<4;i++)raya(C[i],C[(i+1)%4],.3,AMARILLA)
 raya(C[0],C[2],.3,AMARILLA);raya(C[1],C[3],.3,AMARILLA)
 yield
 if(k.n===2)for(const [p,q,l] of [[D[0],D[3],-1],[D[1],D[2],1]]){
  const L=dist(p,q),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],w=[-u[1]*l,u[0]*l]
  for(let t=.2;t<L-.5;t+=.95){const m=[p[0]+u[0]*t+w[0]*.1,p[1]+u[1]*t+w[1]*.1];pinta([m,[m[0]+u[0]*.48,m[1]+u[1]*.48],[m[0]+u[0]*.48+w[0]*.45,m[1]+u[1]*.48+w[1]*.45],[m[0]+w[0]*.45,m[1]+w[1]*.45]],BLANCO,TINTA+.003)}
 }
 yield
}
function* andenes(k){
 for(const [a,b,id] of bloques){
  if(id!==k.id)continue
  const s0=max(a,14),e0=min(b,L54-9)
  if(e0-s0<.3)continue
  // Remate de concreto al pie de la baranda.
  franja(k,'cement',s0,e0,8.05,8.66,.3,0xd6d3ca,3)
  if(!k.n)continue
  const n=ceil((e0-s0)/4)
  for(let i=0;i<n;i++){const p=F(s0+(e0-s0)*i/n,8.66),q=F(s0+(e0-s0)*(i+1)/n,8.66);k.b.face('solid',[[q[0],.3,q[1]],[p[0],.3,p[1]],[p[0],-.05,p[1]],[q[0],-.05,q[1]]],0xa9a69c)}
  for(const [s,e] of recorta(a,b)){
   if(enBoca((s+e)/2,7.5)&&e-s<4)continue
   const A=enBoca(s,6)?s+3:s,Z=enBoca(e,6)?e-3:e
   if(Z-A<.4)continue
   // Guía táctil y remate del andén de tablilla.
   franja(k,'paving',A,Z,-5.2,-4.82,.298,0xe3c078,1.1);franja(k,'cement',A,Z,-6.3,-6.12,.296,0xbdbab1,3)
   if(k.n===2)for(let t=ceil(A/8.4)*8.4;t<Z-.4;t+=8.4)piso(k,'paving',[F(t,-6.1),F(t+.36,-6.1),F(t+.36,-3.84),F(t,-3.84)],.302,0xb9c0c4,2.4)
  }
  if(k.n===2){
   franja(k,'paving',s0,e0,5.95,6.1,.298,0xe9c67e,1.1);franja(k,'paving',s0,e0,7.72,7.87,.298,0xe9c67e,1.1)
   for(let t=ceil(s0/5.6)*5.6;t<e0-.4;t+=5.6)piso(k,'paving',[F(t,6.1),F(t+.3,6.1),F(t+.3,7.72),F(t,7.72)],.301,0xe6e4dc,2.4)
  }
  yield
 }
}
function* rieles(k){
 if(!k.n)return
 let i=0
 for(const {p,q,c,id} of piezas){
  if(id!==k.id)continue
  if(k.n===2){
   k.segment(p,1.32,q,1.32,.032,c,true)
   for(const y of [.52,.72,.92,1.12])k.segment(p,y,q,y,.016,c,true)
   for(const m of [p,mix(p,q,.5)])k.segment(m,.2,m,1.32,.03,c,true)
  }else{k.segment(p,1.32,q,1.32,.035,c,true);k.segment(p,.82,q,.82,.025,c,true);k.segment(p,.2,p,1.32,.035,c,true)}
  if(++i%8===0)yield
 }
 yield
}
// Juntas del revestimiento, canto de las losas y matas en la orilla del agua.
function* cauce(k,mats){
 const {b,altura,n}=k
 yield* trazarCanal(b,tramos[k.id],n,altura,mats,seccion,true)
 for(const {abierto,perfiles} of tramos[k.id]??[]){
  if(!abierto)continue
  const A=(p,w,y)=>k.absolute([p[0]+w*p[2],p[1]+w*p[3]],y)
  if(n===2)for(const [i,p] of perfiles.entries()){
   const l=i<perfiles.length-1?perfiles[i+1]:null
   for(const t of l?[0,.5]:[0]){
    const q=l?p.map((v,j)=>v+(l[j]-v)*t):p,u=[-q[3]*.035,q[2]*.035]
    for(const r of [-1,1]){
     const s=seccion(q[r>0?5:4],altura(q[0],q[1])-q[6],q),m=q.slice();m[0]+=u[0];m[1]+=u[1]
     const f=[A(m,r*s.corona,q[6]+s.alto+.02),A(q,r*s.corona,q[6]+s.alto+.02),A(q,r*(s.fondo+.35),q[6]+.06),A(m,r*(s.fondo+.35),q[6]+.06)]
     b.face('solid',r>0?f:f.reverse(),0x6f6c62)
     // Pasto que agarra entre el concreto y el agua.
     const e=azar(q[0],q[1],r);if(e<.45)continue
     const [x,,z]=A(q,r*(s.fondo+.35),0),g=e*17,w=.5+.6*e,U=w*cos(g),V=w*sin(g),y=q[6]-.05-altura(x,z),h=.35+.4*e,N=[0,1,0]
     b.face('follaje',[[x-U,y,z-V],[x+U,y,z+V],[x+U,y+h,z+V],[x-U,y+h,z-V]],[0x7d8a55,0x7d8a55,0xbccf8c,0xa8bd78],[.506,.006,.622,.006,.622,.037,.506,.037],[N,N,N,N])
    }
   }
   if(i%6===5)yield
  }
 }
 yield
}
// Canto de concreto donde el canal entra bajo cada calle.
const portales=Object.values(tramos).flat().filter(t=>!t.abierto).flatMap(({perfiles:p,topes})=>[[p[0],p[1],topes[0]],[p.at(-1),p.at(-2),topes[1]]]).filter(q=>!q[2])
function* cantos(k){
 for(const [p,q] of portales){
  if(celdaDe(p)!==k.id||p[1]<-6900)continue
  const l=dist(p,q),u=(q[0]-p[0])/l,v=(q[1]-p[1])/l,w=p[4]+p[5]+1,d=(p[5]-p[4])/2,x=p[0]+d*p[2]+u*.17,z=p[1]+d*p[3]+v*.17
  k.b.box('cement',0xb9b6ad,x,-.36,z,w,1.22,.34,atan2(p[3],p[2]))
 }
 yield
}
// Barrera de ciprés recortada en pared, como la que tapa el campo de golf: núcleo oscuro, hoja por las dos
// caras y mechones en el remate. Mismo atlas que los setos de cerramientos.js.
const HOJA=[[.13,.73,.38,.9],[.55,.74,.8,.86],[.14,.16,.36,.33],[.16,.7,.41,.88]],MECHON=[[.004,.504,.496,.996],[.504,.504,.996,.996],[.004,.004,.496,.496]]
const uvHoja=([a,f,d,e])=>[a,f,d,f,d,e,a,e],VERDES=[0x6d8262,0x5f7456,0x758a67,0x566b4e],PIE=0x3c4b35
const PANO=3.4,altoSeto=i=>5.3+1.7*azar(i,7)+.7*sin(i*.37)
const panos=Array.from({length:floor((LARGO-4)/PANO)},(_,i)=>{const s=2.4+i*PANO;return [i,s,celdaDe(enSeto(s+PANO/2,0))]})
function* cipreses(k){
 const {b,n}=k,salto=n===2?1:2
 let hechos=0
 for(const [i,s,id] of panos){
  if(id!==k.id||i%salto&&panos[i-1]?.[2]===id)continue
  const e=s+PANO*(salto===2&&panos[i+1]?.[2]===id?2:1),y0=altoSeto(i),y1=altoSeto(i+round((e-s)/PANO))
  const A=w=>enSeto(s,w),B=w=>enSeto(e,w)
  // Cara de pie entre dos puntos; mira a la izquierda de quien va de p a q.
  const cara=(m,p,q,a0,a1,h0,h1,c,uv,N)=>b.face(m,[[p[0],a0,p[1]],[q[0],a1,q[1]],[q[0],h1,q[1]],[p[0],h0,p[1]]],c,uv,N)
  cara('solid',B(-.55),A(-.55),-.3,-.3,y1-.25,y0-.25,n?0x25321f:0x3a4b31)
  if(!n)continue
  cara('solid',A(.6),B(.6),-.3,-.3,y0-.25,y1-.25,0x25321f)
  b.face('solid',[A(-.55),B(-.55),B(.6),A(.6)].map(([x,z],j)=>[x,(j===0||j===3?y0:y1)-.25,z]).reverse(),0x3a4b31)
  const r=azar(i,3),c=VERDES[floor(r*4)],d=VERDES[floor(azar(i,5)*4)],O=[-.75,.55,.36],E=[.75,.55,-.36],cuatro=v=>[v,v,v,v]
  cara('follaje',B(-.95),A(-.95),0,0,3.1,3.1,[PIE,PIE,d,d],uvHoja(HOJA[floor(r*97)%4]),cuatro(O))
  cara('follaje',B(-.8),A(-.8),2.7,2.7,y1+.15,y0+.15,[d,d,c,c],uvHoja(HOJA[floor(r*61)%4]),cuatro(O))
  cara('follaje',A(.95),B(.95),0,0,y0+.1,y1+.1,[PIE,PIE,c,c],uvHoja(HOJA[floor(r*43)%4]),cuatro(E))
  if(n===2)for(let j=0;j<3;j++){
   const t=(j+.3+.4*azar(i,j+8))/3,q=enSeto(s+(e-s)*t,.6*azar(i,j+12)-.3),g=azar(i,j+16)*PI,u=1.15*cos(g),v=1.15*sin(g),y=y0+(y1-y0)*t-.75,h=1.7+1.1*azar(i,j+20)
   b.face('follaje',[[q[0]-u,y,q[1]-v],[q[0]+u,y,q[1]+v],[q[0]+u,y+h,q[1]+v],[q[0]-u,y+h,q[1]-v]],[d,d,c,c],uvHoja(MECHON[j]),cuatro([0,1,0]))
  }
  if(++hechos%5===0)yield
 }
 yield
}
const MOSAICO=[0xc9705a,0x5f8fb8,0xd9b65a,0xa9acaa,0x7f8a94,0xd28d5e]
function* arcos(k){
 if(celdaDe(G(1.5,8))!==k.id)return
 const {b,n}=k,{a0,a1,h0,h1}=TABLERO,LOSA=0xbfbeb7,ACERO=0xaab4b9
 const caja=(m,c,a,h,y,w,g,l)=>{const [x,z]=G(a,h);b.box(m,c,x,y,z,w,g,l,GIRO)}
 const R=(m,a,A,h,H,y,c,rep=3.2)=>{const c0=max(1,ceil((A-a)/5));for(let i=0;i<c0;i++){const s=a+(A-a)*i/c0,e=a+(A-a)*(i+1)/c0;piso(k,m,[G(s,h),G(e,h),G(e,H),G(s,H)],y,c,rep)}}
 // Tablero: canto a cada lado, losa y las dos franjas.
 for(const h of [h0+.12,h1-.12])caja('cement',0xb4b2aa,(a0+a1)/2,h,-.08,a1-a0,.74,.24)
 for(const a of [a0+.1,a1-.1])caja('cement',0xb4b2aa,a,(h0+h1)/2,-.2,.2,.9,h1-h0)
 R('cement',a0,a1,h0,h1,.304,LOSA)
 b.face('solid',[G(a0,h0),G(a1,h0),G(a1,h1),G(a0,h1)].map(([x,z])=>[x,-.3,z]).reverse(),0x5f5d57)
 // Plazoleta de llegada desde la 54 y empate con la otra calzada.
 piso(k,'cement',[G(bordeOcc(.15)+.4,.15),G(a0,.15),G(a0,h1),G(bordeOcc(h1)+.4,h1)],.301,0xc9c8c1,2.6)
 piso(k,'cement',[G(a1,h0),G(a1+1.7,h0-.6),G(a1+2.6,h1),G(a1,h1)],.301,0xc9c8c1,2.6)
 yield
 // Ciclorruta verde: por el tablero, en curva sobre la plazoleta y cruzando la 163B.
 R('paint',-12.4,a1,9.3,12.5,.312,VERDE,1)
 piso(k,'paint',[G(-16,8.8),G(-12.4,9.3),G(-12.4,12.5),G(-14.6,12.2)],.312,VERDE,1)
 piso(k,'paint',[G(-15.4,6.2),G(-12.7,6.2),G(-12.4,9.3),G(-16,8.8)],.311,VERDE,1)
 // Andenes en concreto a los dos lados de la calzada.
 R('cement',a0,13,.12,2.55,.302,0xcfcdc5,2.6);piso(k,'cement',[G(-11.3,-7.42),G(-8.6,-7.42),G(-8.6,-10.05),G(-10.6,-10.05)],.301,0xcfcdc5,2.6)
 R('cement',-8.6,13,-10.05,-7.42,.302,0xcfcdc5,2.6)
 if(!n)return
 for(let a=-11.6;a<a1-1;a+=3.1)piso(k,'paint',[G(a,10.84),G(a+1.2,10.84),G(a+1.2,10.96),G(a,10.96)],.322,AMARILLA,1)
 for(const h of [9.36,12.36])R('paint',-12.4,a1,h,h+.09,.32,BLANCO,1)
 // Cebra de la plazoleta y pintura de la 163B, leídas en la ortofoto.
 for(let j=0;j<4;j++)piso(k,'paint',[G(-14.8+j*.95,.6),G(-14.35+j*.95,.6),G(-15.1+j*.95,5.6),G(-15.55+j*.95,5.6)],.324,BLANCO,1)
 for(const h of [-3.74,-3.5])R('paint',-6.6,10,h,h+.1,.222,AMARILLA,1)
 for(const [a,h,H] of [[-7.6,-3.4,-.3],[10.5,-7,-3.9]])R('paint',a,a+.4,h,H,.222,BLANCO,1)
 for(const [a,h] of [[4.6,-1.9],[.1,-5.5]])piso(k,'paint',[G(a-1.9,h),G(a,h-.85),G(a+1.9,h),G(a,h+.85)],.222,AMARILLA,1)
 yield
 // Murales de la mitad peatonal: mosaico con media luna en las puntas y círculo azul al centro.
 const disco=(a,h,r,c,de,cuanto,y)=>{const m=n===2?10:5;for(let i=0;i<m;i++){const t=(de+cuanto*i/m)*PI,T=(de+cuanto*(i+1)/m)*PI;piso(k,'paint',[G(a,h),G(a+r*cos(t),h+r*sin(t)),G(a+r*cos(T),h+r*sin(T))],y,c,1)}}
 for(const [a,l] of [[-3.4,1],[6.6,-1]]){
  disco(a,6.4,1.85,0xc9745c,l>0?-.5:.5,1,.314)
  for(let i=0;i<5;i++)for(let j=0;j<(n===2?4:1);j++){
   const x=a-l*(i+1)*.82,p=min(x,x+l*.82),y=4.7+j*.86+(i%2)*.3,g=n===2?.86:3.4
   piso(k,'paint',[G(p,y),G(p+.8,y),G(p+.8,y+g-.03),G(p,y+g-.03)],.315,MOSAICO[floor(azar(x*3,j)*6)],1)
  }
 }
 disco(1.6,6.4,1.9,0x4f86b4,0,2,.314);disco(1.9,6.9,.8,0xc9745c,0,2,.316)
 yield
 // Cerchas: cordón en arco, montantes y diagonales que se cruzan hacia el centro.
 const E0=a0+.7,E1=a1-.7,P=n===2?8:4,alto=t=>.42+3.45*(1-(2*t-1)**2)
 for(const h of ARCOS){
  const punto=(t,y)=>{const [x,z]=G(E0+(E1-E0)*t,h);return [x,y,z]},barra=(a,c,r,t=ACERO)=>b.rod('steel',t,a,c,r,r,n===2?6:4)
  caja('steel',ACERO,(E0+E1)/2,h,.36,E1-E0,.2,.18)
  for(let i=0;i<P*(n===2?2:1);i++){const m=P*(n===2?2:1);barra(punto(i/m,alto(i/m)),punto((i+1)/m,alto((i+1)/m)),.12)}
  for(let i=1;i<P;i++){
   barra(punto(i/P,.4),punto(i/P,alto(i/P)),.06)
   if(n===2){const j=i<P/2?i+1:i>P/2?i-1:0;if(j)barra(punto(j/P,.4),punto(i/P,alto(i/P)),.045)}
  }
  yield
 }
 // Barrera amarilla de la calzada, con las puntas rebajadas, y bolardos de la esquina.
 const [p,q]=barrera
 for(const [a,c] of partir(p,q,6)){const m=mix(a,c,.5);b.box('solid',0xdcb451,m[0],.72,m[1],dist(a,c)+.01,.9,.2,GIRO);b.box('solid',0xcfa748,m[0],.42,m[1],dist(a,c)+.01,.3,.36,GIRO)}
 for(let i=0;i<9;i++){const h=1.4+i*1.35,m=G(bordeOcc(h)+.55,h);k.segment(m,.2,m,1.02,.07,0x24292d,true)}
 yield
}

// --- CAI Mazurén: s hacia el sur sobre el frente, d hacia la carrera ---------------------------------------
const CAI=[-3641.7,-6728.1],E=[.94,-.341],giroCAI=atan2(E[0],-E[1]),K=(s,d)=>[CAI[0]-s*E[1]+d*E[0],CAI[1]+s*E[0]+d*E[1]]
const enCAI=(x,z)=>[-(x-CAI[0])*E[1]+(z-CAI[1])*E[0],(x-CAI[0])*E[0]+(z-CAI[1])*E[1]]
export const sustituye=id=>id===2213012992
const glifos={...letras,M:[.8,[[.06,0],[.06,1],[.4,.35],[.74,1],[.74,0]]],Z:[.62,[[.04,1],[.58,1],[.04,0],[.58,0]]],U:[.68,[[.06,1],[.06,.28],[.2,.03],[.48,.03],[.62,.28],[.62,1]]]}
function* cai(k){
 if(celdaDe(CAI)!==k.id)return
 const {b,n}=k,C=k.altura(...CAI),caja=(m,c,s,d,y,w,h,l)=>{const [x,z]=K(s,d);b.box(m,c,x,C-k.altura(x,z)+y,z,w,h,l,giroCAI)}
 const V=(s,d,y)=>k.absolute(K(s,d),C+y)
 caja('cement',0xa7a49a,0,0,.12,8.4,.3,7.4)
 // Caseta al norte y patio de motos cercado al sur.
 caja('solid',0xb9ae95,-1.5,-.6,1.5,4.6,2.6,5.2);caja('solid',0xc6bc9f,2.7,-3.3,1.4,2.5,2.3,.2);caja('solid',0xc6bc9f,3.9,-.4,1.4,.2,2.3,5.8)
 caja('solid',0x27418f,.95,2.15,1.5,.5,2.6,.5)
 // Losa inclinada que vuela sobre el frente.
 const c=[[-4.4,-3.6,2.72],[1.6,-3.6,2.72],[1.6,4.1,3.42],[-4.4,4.1,3.42]],T=c.map(([s,d,y])=>V(s,d,y+.36)),J=c.map(([s,d,y])=>V(s,d,y))
 b.face('solid',T,0xbdb9a8);b.face('solid',J.slice().reverse(),0x8b877a)
 for(let i=0;i<4;i++){const j=(i+1)%4;b.face('solid',[J[i],J[j],T[j],T[i]],[0xa8a494,0xb0ac9c,0xcfcbbb,0xa8a494][i])}
 yield
 if(!n){return}
 // Vidrio del frente con marcos, antepecho azul y nombre.
 caja('glass',0x35474d,-1.6,2.05,1.85,4.1,1.5,.08);caja('solid',0x2b5fb0,-1.6,2.08,.82,4.2,.5,.1)
 if(n===2){
  for(const s of [-3.65,-2.3,-.95,.45])caja('solid',0x2f3436,s,2.12,1.85,.08,1.56,.08)
  for(const y of [1.1,2.6])caja('solid',0x2f3436,-1.6,2.12,y,4.2,.08,.08)
  const texto=(t,s,y,w,h,g)=>letrero(b,t,(u,v)=>V(s-u,2.17,y+v),w,h,g,0xf2f1ea,[E[0],0,E[1]],glifos)
  texto('CAI',-.25,2.2,.7,.3,.055);texto('MAZUREN',-1.62,2.22,1.12,.19,.032)
 }
 // Asta de Bogotá, Colombia y Policía.
 for(const [i,t] of [[0xf4c423,0xf4c423,0xc72930],[0xf4c423,0x1554a0,0xc72930],[0x1d7a45,0xf1f0e8,0x1d7a45]].entries()){
  const s=2+i*.75,p=V(s,-2.7,.2),q=V(s,-2.7,5.4);b.rod('steel',0x8b9191,p,q,.04,.03,6)
  for(let j=0;j<3;j++)for(let m=0;m<2;m++){
   const f=[[m,j],[m,j+1],[m+1,j+1],[m+1,j]].map(([u,v])=>V(s+.42*u,-2.7+.1*sin(3*u),5.3-.26*v-.08*u))
   b.face('solid',f,t[j]);b.face('solid',f.slice().reverse(),t[j])
  }
 }
 yield
 // Entrada en losa y jardín de setos recortados frente al vidrio.
 for(let d=3.7;d<15.4;d+=3.9)piso(k,'paving',[K(1.9,d),K(5.2,d),K(5.2,min(15.6,d+3.9)),K(1.9,min(15.6,d+3.9))],.27,0xb7bab8,2.4)
 for(const [s,d,w,l,h,c] of [[-1.6,5.4,5.6,.9,.85,0xc4e88a],[1,7.2,.9,3.4,.85,0xc4e88a],[-4,7.2,.9,3.4,.85,0xc4e88a],[-1.5,6.9,3.6,.9,.55,0xffee7a],[-1.5,8.3,3.8,.9,.35,0xb8587a]]){
  const [x,z]=K(s,d);b.box('grass',c,x,.15+h/2,z,w,h,l,giroCAI)
 }
 yield
}
export function* dibujar(b,t,n,_d,altura,T,mats){
 if(!celdasCanalCordoba.includes(t.id))return
 const k=tools(b,altura,T,n);k.id=t.id
 yield* cauce(k,mats)
 yield* cantos(k)
 yield* calzada(k)
 yield* cruce163(k)
 yield* andenes(k)
 yield* rieles(k)
 yield* cipreses(k)
 yield* arcos(k)
 yield* cai(k)
}
