// Ferrocarril de La Sabana por el separador de la Carrera 9, desde la Calle 186 hasta donde acaba la ciudad, y su paso a nivel en la
// Avenida Calle 192: vía a ras entre losas de concreto, talanqueras, cruz de San Andrés con luces y PARE a cada lado
// y la caseta del guardavía con su cerca. Junto a la vía, la línea de postes de energía. Medidas y sitio de cada pieza, estimados.
// Trazado de OpenStreetMap (ODbL), vía 329398541. El tren y los brazos de las talanqueras son de trenNovena.js. Los rieles son los mismos de crucesEspeciales.js. Sin materiales nuevos.
import {dibujarRieles} from './crucesEspeciales.js'
import {celdaDe,disco,mover,palabra} from './almacenesMarcas.js'
import {borde,desde,herramientas,recta} from './nacional.js'
const {hypot,max,min,ceil,atan2}=Math

export const via=[[-2233.5,-9522.6],[-2372.6,-9808.1],[-2376.7,-9816.7],[-2466.6,-10000.5],[-2543.1,-10157.5],[-2547.3,-10166.1],[-2684,-10454]]
// Calles que cruzan la vía a nivel, la 192 y la 189: eje y medio ancho.
export const cruces=[{a:[-2557.9,-10164],b:[-2532.2,-10168.8],medio:3.6},{a:[-2391,-9810.7],b:[-2363.1,-9822.4],medio:3.6}]
export const aTramo=([x,z],[a,b],[c,d])=>{const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));return hypot(x-a-u*t,z-b-v*t)}
export const aVia=p=>via.reduce((m,q,i)=>i?min(m,aTramo(p,via[i-1],q)):m,Infinity)
// La losa tapa la calzada y las dos franjas de andén, que van 10 cm más arriba.
const enCruce=(p,m)=>cruces.some(c=>aTramo(p,c.a,c.b)<c.medio+m),enLosa=p=>enCruce(p,2.7)

// Pasos de tres metros, para seguir la pendiente; cada uno vive en la celda de su mitad. En el cruce, de a medio metro.
export const pasos=via.slice(1).flatMap((q,i)=>{
 const p=via[i],n=ceil(hypot(q[0]-p[0],q[1]-p[1])/3),en=t=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]
 return Array.from({length:n},(_,k)=>{
  const a=en(k/n),b=en((k+1)/n),c=en((k+.5)/n)
  if(!enCruce(c,4.4))return [{a,b,losa:false}]
  return Array.from({length:6},(_,j)=>({a:en((k+j/6)/n),b:en((k+(j+1)/6)/n),losa:enLosa(en((k+(j+.5)/6)/n)),alza:enCruce(en((k+(j+.5)/6)/n),.02)?0:.105}))
 }).flat()
}).map(s=>({...s,celda:celdaDe([(s.a[0]+s.b[0])/2,(s.a[1]+s.b[1])/2])}))
export const celdasCarrilera=[...new Set(pasos.map(s=>s.celda))]

// Marco del paso a nivel: s hacia el norte por la vía y d hacia el oriente, desde el centro del cruce.
const C=[-2547.3,-10166.1],U=[-.429,-.903],D=[.903,-.429],E=[.983,-.184],O=[-E[0],-E[1]]
export const enPaso=(s,d)=>[C[0]+s*U[0]+d*D[0],C[1]+s*U[1]+d*D[1]]
// `avance` es el sentido de marcha de quien llega por la 192 y lee la señal; `sola`, cruz sin PARE ni luces.
export const senales=[{p:enPaso(-3.4,-4.7),avance:E},{p:enPaso(4.5,5),avance:O},{p:enPaso(-5.7,4),avance:E,sola:true}]
export const talanqueras=[{p:enPaso(-4.45,-3.4),avance:E},{p:enPaso(4.25,3.5),avance:O}]
// Caseta y cerca: el eje va de sur a norte y v es positivo hacia el oriente. La cerca queda abierta por ese lado.
const eje=borde(enPaso(10.6,4.6),enPaso(11.6,4.6)),lado=desde(eje,0,1),haciaE=(lado[0]-eje.a[0])*D[0]+(lado[1]-eje.a[1])*D[1]>0?1:-1
export const caseta=recta(eje,0,0,4.4,2.8)
const en=(s,d)=>desde(eje,s,d*haciaE)
export const cerca=[en(3.2,2.2),en(3.2,-2.4),en(-3.4,-2.4),en(-3.4,2.2)]
// Postes de energía al oriente de la vía, por metros de vía recorridos: cada uno con el rumbo del tramo.
export const postes=(()=>{
 const metas=Array.from({length:18},(_,i)=>48+i*53.5),q=[];let m=0
 for(const s of pasos){
  const g=borde(s.a,s.b);m+=g.largo
  if(q.length<metas.length&&m>=metas[q.length])q.push({p:[s.b[0]-g.uz*3,s.b[1]+g.ux*3],u:[-g.uz,g.ux]})
 }
 return q
})()
const puntos=[...senales.map(s=>s.p),...talanqueras.map(s=>s.p),...postes.map(s=>s.p)]
// La ciclorruta de la Carrera 9 viene en el mapa hasta el eje de la 192: partía el andén y quedaba cortada en plena
// calzada. Termina donde empieza la franja del andén.
export const ciclorruta={celda:'-10_-39',de:[-2567.4,-10162.1],a:[-2564.4,-10156]}
export const celdaPaso=celdaDe(C)

export function arboladoOnce(id,d){
 if(!celdasCarrilera.includes(id))return
 if(id===ciclorruta.celda)for(const [tipo,r] of d[2])if(tipo===7&&r.length&&hypot(r[0][0]-ciclorruta.de[0],r[0][1]-ciclorruta.de[1])<.2)r[0]=[...ciclorruta.a]
 d[3]=d[3].filter(p=>aVia(p)>2.6&&hypot(p[0]-eje.a[0],p[1]-eje.a[1])>5.5&&puntos.every(q=>hypot(p[0]-q[0],p[1]-q[1])>2.6))
}
export function obstaculosFerroviarios(id,rect){
 for(const {p} of senales)if(celdaDe(p)===id)rect(...p,.14,.14,0)
 for(const {p} of postes)if(celdaDe(p)===id)rect(...p,.4,.4,0)
 const giro=atan2(E[1],E[0])
 for(const {p} of talanqueras)if(celdaDe(p)===id)rect(...p,.6,.6,giro)
 if(celdaDe(eje.a)!==id)return
 rect(...eje.a,4.4,2.8,atan2(eje.uz,eje.ux))
 for(let i=1;i<cerca.length;i++){const g=borde(cerca[i-1],cerca[i]);rect(...desde(g,g.largo/2),g.largo,.1,atan2(g.uz,g.ux))}
}

function* losa(b,lista,n){
 for(const {a,b:q,alza} of lista){
  const l=hypot(q[0]-a[0],q[1]-a[1]),u=(q[0]-a[0])/l,v=(q[1]-a[1])/l
  const s=(p,d,y)=>[p[0]-v*d,y,p[1]+u*d],tira=(m,c,d,e,y)=>b.face(m,[s(a,d,y+alza),s(a,e,y+alza),s(q,e,y+alza),s(q,d,y+alza)],c,[0,0,1,0,1,l/2,0,l/2])
  tira('paving','#dedbd2',-1.5,1.5,.225)
  for(const e of [-.49,.49])tira('steel','#6b6a6d',e-.04,e+.04,.242)
  if(n===2)for(const e of [-.39,.39])tira('solid','#4a4a4a',e-.035,e+.035,.235)
 }
 yield
}
// Lo que mira a quien llega: d hacia su derecha, h de alto y s hacia él, desde el pie de la pieza.
export const marco=([x,z],avance)=>{const m=[-avance[0],-avance[1]],u=[m[1],-m[0]];return (d,h,s)=>[x+u[0]*d+m[0]*s,h,z+u[1]*d+m[1]*s]}
function senal(b,{p,avance,sola},n){
 const alto=sola?2.9:3.05,P=marco(p,avance)
 b.rod('solid','#a9a69d',P(0,-.1,0),P(0,.42,0),.24,.17,6)
 if(n<2)b.rod('solid','#d8d8d4',P(0,.4,0),P(0,alto,0),.045,.045,6)
 else for(let y=.4,i=0;y<alto;y+=.4,i++)b.rod('solid',i%2?'#f2f2ee':'#1d1d1d',P(0,y,0),P(0,min(alto,y+.4),0),.05,.05,6)
 for(const g of [-1,1])for(const [c,r,s] of [['#151515',.1,.06],['#f6f6f1',.075,.09]])b.rod('solid',c,P(-.62,2.55-g*.38,s+(g>0?.02:0)),P(.62,2.55+g*.38,s+(g>0?.02:0)),r,r,4)
 if(sola)return
 // Par de luces apagadas: caja negra y lente rojo oscuro.
 for(const d of [-.19,.19]){
  b.rod('solid','#17181a',P(d,3.02,-.08),P(d,3.02,.14),.15,.15,8)
  for(const [c,q] of [...disco('#17181a',d,3.02,.15,8),...disco('#5a1518',d,3.02,.11,8)])b.face('solid',q.map(([u,h])=>P(u,h,c==='#17181a'?.142:.148)),c)
 }
 const placa=[...disco('#f2f2ee',0,1.88,.4,8),...disco('#b8202a',0,1.88,.365,8,1),...(n===2?mover(palabra('PARE','#f6f6f1',{w:.1,h:.19,g:.034}),0,1.785,1,2):[])]
 for(const [c,q,capa=0] of placa)b.face('solid',q.map(([d,h])=>P(d,h,.1+capa*.006)),c)
}
// Caja amarilla y su eje; el brazo, que sube y baja, lo pone trenNovena.js.
function talanquera(b,k,{p,avance},n){
 const P=marco(p,avance),y=k.altura(...p),q=[[-.28,-.28],[.28,-.28],[.28,.28],[-.28,.28]].map(([d,s])=>{const [x,,z]=P(d,0,s);return [x,z]})
 k.prisma(q,y-.1,1.3,'#e0a526');b.rod('solid','#e0a526',P(0,1.15,0),P(0,1.75,0),.12,.09,6)
}
// Caseta del guardavía: muros blancos, alero naranja, ventanas con reja y puerta al oriente.
function* guardavia(b,k,n){
 const y=k.altura(...eje.a)
 k.prisma(recta(eje,-.1,0,6.9,5),y-.3,.48,'#b9b6ad')
 const s=y+.18
 k.prisma(caseta,s,2.6,'#ecebe5');k.prisma(recta(eje,0,0,5.3,3.7),s+2.6,.28,'#e0902f','#b8b4aa')
 yield
 if(!n)return
 const centro=eje.a,caras=caseta.map((a,i)=>{const c=caseta[(i+1)%4],e=borde(a,c),f=desde(e,e.largo/2,1);return hypot(f[0]-centro[0],f[1]-centro[1])>hypot((a[0]+c[0])/2-centro[0],(a[1]+c[1])/2-centro[1])?e:borde(c,a)})
 for(const e of caras){
  const f=desde(e,e.largo/2,1),m=desde(e,e.largo/2),oriente=(f[0]-m[0])*D[0]+(f[1]-m[1])*D[1]>.7,norte=(f[0]-m[0])*U[0]+(f[1]-m[1])*U[1]>.7
  // Pintura azul de la base.
  k.paño(e,0,e.largo,s+.02,.34,'#2f6fa8','solid',.012)
  if(norte)continue
  const vanos=oriente?[[.35,1.75]]:e.largo>3?[[.35,1.95],[2.35,4.05]]:[[.4,2.4]]
  for(const [u,v] of vanos){
   k.paño(e,u-.06,v+.06,s+.94,1.42,'#d3d1ca','solid',.02);k.paño(e,u,v,s+1,1.3,'#3d474b','glass',.035)
   if(n===2)for(let w=u+.2;w<v-.05;w+=.2)k.paño(e,w-.01,w+.01,s+1,1.3,'#c9c8c2','solid',.05)
  }
  if(oriente){k.paño(e,2.45,3.4,s,2.1,'#d9d8d2','solid',.02);k.paño(e,2.6,3.25,s+1,.95,'#3d474b','glass',.035)}
 }
 yield
 // Cerca de malla blanca: parales y tres largueros; de cerca, la malla en alambres verticales.
 const w=(p,h)=>[p[0],y+.18+h-k.altura(...p),p[1]]
 for(let i=1;i<cerca.length;i++){
  const g=borde(cerca[i-1],cerca[i]),m=ceil(g.largo/2.3)
  for(let j=i>1?1:0;j<=m;j++){const p=desde(g,g.largo*j/m);b.rod('solid','#e9e8e3',w(p,-.2),w(p,1.9),.035,.035,4)}
  for(const h of [.1,1,1.87])b.rod('solid','#e9e8e3',w(g.a,h),w(g.q,h),.02,.02,4)
  if(n===2)for(let u=.25;u<g.largo;u+=.25)b.rod('solid','#d5d5d0',w(desde(g,u),.1),w(desde(g,u),1.87),.007,.007,3)
  yield
 }
}
// Poste metálico con tres crucetas alternas; de cada punta cuelga un cable hasta el poste siguiente.
const CRUCETAS=[[13,1.3],[11.9,-1.3],[10.8,1.3]]
function poste(b,i,n){
 const {p:[x,z],u:[u,v]}=postes[i],otro=postes[i+1]
 b.rod('steel','#8f9492',[x,-.2,z],[x,13.6,z],.19,.09,n===2?8:5)
 if(!n)return
 for(const [h,d] of CRUCETAS){
  b.rod('steel','#8f9492',[x,h-.25,z],[x+u*d,h,z+v*d],.05,.035,5)
  if(n===2)b.rod('solid','#6b4a3a',[x+u*d,h-.32,z+v*d],[x+u*d,h,z+v*d],.06,.06,5)
  if(!otro||n<2)continue
  const en=t=>[x+u*d+(otro.p[0]+otro.u[0]*d-x-u*d)*t,h-.32-4*.7*t*(1-t),z+v*d+(otro.p[1]+otro.u[1]*d-z-v*d)*t]
  for(let k=0;k<6;k++)b.rod('solid','#2a2b2c',en(k/6),en((k+1)/6),.014,.014,3)
 }
}
export function* dibujar(b,t,n,_d,altura,T){
 const propios=pasos.filter(s=>s.celda===t.id)
 // Los tramos seguidos sin losa van como un solo eje.
 let linea=null
 for(const s of propios){
  if(s.losa){if(linea)yield* dibujarRieles(b,linea,n);linea=null;continue}
  // De lejos basta un punto cada varios pasos.
  if(!linea)linea=[s.a,s.b]
  else if(n||linea.length<3||hypot(s.b[0]-linea.at(-2)[0],s.b[1]-linea.at(-2)[1])>20)linea.push(s.b)
  else linea[linea.length-1]=s.b
  // De cerca, otra capa de balasto: el pasto y el piso del separador se asomaban por encima de la primera.
  if(n===2){const g=borde(s.a,s.b),f=(e,d)=>{const [x,z]=desde(g,e,d);return [x,.189,z]};b.face('road',[f(0,1.35),f(0,-1.35),f(g.largo,-1.35),f(g.largo,1.35)],0x776d60,[0,0,1,0,1,g.largo/2,0,g.largo/2])}
 }
 if(linea)yield* dibujarRieles(b,linea,n)
 // Los rieles cuentan como una entrada: ni bolsas de basura, ni puestos, ni obras encima.
 for(const c of cruces){
  const s=propios.find(s=>s.losa&&aTramo(s.a,c.a,c.b)<8),l=s&&hypot(s.b[0]-s.a[0],s.b[1]-s.a[1])
  if(s)(b.accesos??=[]).push([s.a[0],s.a[1],-(s.b[1]-s.a[1])/l,(s.b[0]-s.a[0])/l,1.2,11,0])
 }
 yield* losa(b,propios.filter(s=>s.losa),n)
 for(let i=0;i<postes.length;i++)if(celdaDe(postes[i].p)===t.id){poste(b,i,n);yield}
 const k=herramientas(b,altura,T)
 if(celdaDe(eje.a)===t.id)yield* guardavia(b,k,n)
 if(!n)return
 for(const s of senales)if(celdaDe(s.p)===t.id)senal(b,s,n)
 for(const s of talanqueras)if(celdaDe(s.p)===t.id)talanquera(b,k,s,n)
}
