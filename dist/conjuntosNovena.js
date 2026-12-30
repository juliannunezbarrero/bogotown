// Conjuntos residenciales de la Carrera 9 entre calles 188 y 192: los que rodean a Torre Kepler (torresKepler.js usa las mismas fachadas).
// Huellas y pisos: Catastro de Bogotá (CC BY 4.0), tal como vienen en la cuadra. Color, orden de las franjas, balcones y testeros,
// vistos desde la calle; medidas estimadas. Patios, parqueaderos y linderos: conjuntosNovenaDatos.js; las rejas, en
// source/predios/cerramientos/conjuntosNovena-*.json. Sin materiales nuevos.
import {centro,desde,herramientas,horario} from './nacional.js'
import {celdaDe,dentro,dibujarLote,lados,lote,sede} from './almacenesMarcas.js'
import {piso} from './norteOriental.js'
import {tools} from './parquesSalitre.js'
import {en,porterias} from './genteNovena.js'
import {arboles,patios,pisosDe,predios} from './conjuntosNovenaDatos.js'
const {abs,atan2,cos,hypot,sin,max,min,round}=Math
const LAD='ladrilloFoto',vidrio='#4a5a63',marco='#ece9df',lejosVidrio='#7f8a90'
const naranja='#f2a47a',crema='#e6d3a8',arena='#d9c79c',cemento='#c9c8c2',negro='#3a3c3f',losa='#d8c79f'
export const PISO=2.75

// Franja: [ancho en metros, color, columnas de ventanas, medio ancho de cada una, {h0,h: antepecho y alto, balcon}].
// Una receta se repite a lo largo del costado y se estira un poco para cerrar justo.
const alcoba=[5.2,naranja,2,.62],sala=(c,balcon,a=1.25)=>[3.5,c,1,a,{h0:balcon?.12:.5,h:balcon?2.25:1.95,balcon}]
export const estilos={
 // Kepler y las torres que le siguen: ladrillo y crema, con el último piso y el primero claros.
 kepler:{muro:naranja,techo:'#64806f',claro:crema,remate:crema,base:crema,costado:[alcoba,sala(crema),sala(crema),alcoba,[2.6,naranja,1,1.05]],punta:[[3,naranja,0],[9,crema,4,0],[3,naranja,0]]},
 keplerBalcon:{muro:naranja,claro:crema,remate:crema,base:crema,costado:[alcoba,sala(crema,true),sala(crema,true),alcoba,[2.6,naranja,1,1.05]],punta:[[3,naranja,0],[9,crema,4,0],[3,naranja,0]]},
 // Sur de la pradera: franjas grises con ventanal, testero claro casi ciego.
 pradera:{muro:naranja,techo:'#a2a29f',claro:cemento,costado:[[2.4,naranja,1,.55],sala(cemento),[4.8,naranja,2,.55],sala(cemento),[2.4,naranja,1,.55]],punta:[[1,cemento,0],[8,'#d6d3c8',2,.3,{h0:1.3,h:.7}],[1,cemento,0]]},
 // Bloques de seis pisos.
 bloque:{muro:naranja,claro:'#a9a49a',costado:[alcoba,[3.2,'#5b544c',1,1.2,{h0:.12,h:2.2,balcon:'bajo'}],alcoba],punta:[[8,'#a9a49a',2,.42,{h0:1.1,h:1.1}]]},
 // Franja negra de balcones, sobre la 192 y la Carrera 13.
 franja:{muro:'#ee9468',claro:negro,techo:'#5fb2c9',costado:[[7,'#ee9468',3,.62],sala(negro,true,1.35),[7,'#ee9468',3,.62]],punta:[[1.4,negro,0],[8,'#ee9468',2,.6]]},
 // Ventanales dobles en franja gris, con el primer piso y el último también grises.
 gris:{muro:naranja,claro:cemento,remate:cemento,base:cemento,techo:'#93525a',costado:[[3.4,naranja,1,.6],[4.6,cemento,2,.95,{h0:.35,h:2.1}],[3.4,naranja,1,.6]],punta:[[2.6,naranja,1,.55],[4,cemento,1,.8],[2.6,naranja,1,.55]]},
 // Salones comunales y porterías, de uno a tres pisos.
 salon:{muro:naranja,claro:cemento,costado:[[6,naranja,1,2.1,{h0:.7,h:1.6}]],punta:[[5,naranja,1,1.5,{h0:.7,h:1.6}]]},
 beige:{muro:'#a8987a',claro:'#a8987a',costado:[[5,'#a8987a',1,2.1,{h0:.5,h:1.9}]],punta:[[5,'#a8987a',1,1.6,{h0:.7,h:1.6}]]},
 // Torres de Santa Lucía, de diecisiete.
 lucia:{muro:naranja,techo:'#7d8f84',claro:cemento,remate:cemento,costado:[alcoba,sala(cemento,true),[4.8,naranja,2,.55]],punta:[[2,naranja,0],[7,cemento,2,.5],[2,naranja,0]]},
 // Casas de tres pisos.
 casas:{muro:naranja,claro:crema,costado:[[4,naranja,1,.8],[3,crema,1,.7]],punta:[[4,naranja,1,.5]]}
}
const rango=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
export const conjuntos={
 kepler:rango(2214684175,2214684178),
 pradera:rango(2214688298,2214688305),
 bloque:[2214688307,2214688308,2214688309,2214688311,2214688312],
 franja:rango(2214299138,2214299143),
 gris:rango(2214299144,2214299151),
 salon:[2214684180,2214688306,2214688310,2214688314,2999820011,2999820013,2999820014,2999820015],
 beige:[2999820012],
 lucia:[2214684179,2214688313,2214299136],
 casas:rango(2214303239,2214303245)
}
const estiloDe=new Map(Object.entries(conjuntos).flatMap(([e,ids])=>ids.map(id=>[id,e])))
export const celdasConjuntos=['-10_-38','-10_-39','-11_-38','-11_-39']
export const parqueaderos=patios.map(p=>lote({id:p.id,pisos:[p.base],suelo:.2,filas:p.filas}))
const S=sede({predios,pisos:pisosDe,lotes:parqueaderos,nombre:'conjuntosNovena',otras:celdasConjuntos})
export function arboladoOnce(id,d){
 if(!celdasConjuntos.includes(id)||d[2].some(z=>z[3]==='conjuntosNovena'))return
 S.arboladoOnce(id,d)
 // Prado de lindero a lindero: encima van el patio, los carriles y los edificios.
 for(const p of patios)if(p.lindero&&celdaDe(centro(p.lindero))===id)d[2].push([1,p.lindero.map(q=>[...q])])
 for(const [i,p] of arboles.entries())if(celdaDe(p)===id&&d[3].every(q=>hypot(q[0]-p[0],q[1]-p[1])>4))d[3].push([...p,5+i*7%4,[0,3,5][i%3]])
}
export const sustituye=id=>estiloDe.has(id)

/** Dirección de los costados: la que más metros de muro suma, sin importar el sentido. */
export function ejeDe(r){
 let x=0,y=0
 for(const e of lados(horario(r))){const t=2*atan2(e.uz,e.ux);x+=e.largo**2*cos(t);y+=e.largo**2*sin(t)}
 const t=atan2(y,x)/2;return [cos(t),sin(t)]
}
function balcon(k,e,y,u,v,bajo){
 const F=(s,o)=>desde(e,s,o),c=bajo?'#8d867b':losa,o=1.05
 k.prisma([F(u,0),F(v,0),F(v,o),F(u,o)],y-.14,.16,c,c)
 if(k.n<2)return
 // Baranda de tubo: pasamanos, zócalo y barrotes; por los lados, sólo los dos largueros.
 for(const [h,a] of [[.98,.06],[.12,.04]]){
  k.paño(e,u,v,y+h,a,'#8f9597','solid',o)
  for(const s of [u,v]){const p=k.punto(F(s,0),y+h),q=k.punto(F(s,o),y+h),up=a;const f=[p,q,[q[0],q[1]+up,q[2]],[p[0],p[1]+up,p[2]]];k.b.face('solid',f,'#8f9597');k.b.face('solid',[...f].reverse(),'#8f9597')}
 }
 for(let s=u+.12;s<v;s+=.32)k.paño(e,s,s+.035,y+.14,.86,'#8f9597','solid',o)
}
/** Una columna de ventanas entre u y v, del piso p0 al p1. De lejos es una sola tira. */
function columna(k,e,y,u,v,p0,p1,{h0=.95,h=1.4,balcon:b}={}){
 if(!k.n){k.paño(e,u,v,y+p0*PISO+.6,(p1-p0)*PISO-1.2,lejosVidrio,'solid',.03);return}
 for(let i=p0;i<p1;i++){
  const q=y+i*PISO+h0
  if(k.n===2){k.paño(e,u-.05,v+.05,q-.06,h+.12,marco,'solid',.025);k.paño(e,u,v,q,h,vidrio,'glass',.045);if(v-u>1.8)k.paño(e,(u+v)/2-.03,(u+v)/2+.03,q,h,marco,'solid',.06)}
  else k.paño(e,u,v,q,h,lejosVidrio,'solid',.04)
  if(b&&i>0)balcon(k,e,y+i*PISO,u-.25,v+.25,b==='bajo')
 }
}
/** Una cara completa con la receta repartida entre sus extremos. */
export function vestir(k,e,y,pisos,est,receta,pie){
 const L=e.largo,U=receta.reduce((s,f)=>s+f[0],0),m=max(1,round(L/U)),g=L/(U*m),p1=est.remate?pisos-1:pisos,p0=est.base?1:0
 const tela=c=>k.n===2&&(c===naranja||c===est.muro)?LAD:'solid'
 const bajo=y+p0*PISO,tope=y+p1*PISO
 if(est.base)k.paño(e,0,L,y+pie,bajo-y-pie,est.base)
 if(est.remate)k.paño(e,0,L,tope,(pisos-p1)*PISO+.9,est.remate)
 let u=0
 for(let j=0;j<m;j++)for(const [w,c,n,a,o] of receta){
  const A=u,B=u+=w*g
  k.paño(e,A,B,est.base?bajo:y+pie,tope+(est.remate?0:.9)-(est.base?bajo:y+pie),c,tela(c))
  if(!n)continue
  // a=0: el testero de Kepler, dos columnas de alcoba y dos de ventanitas de baño.
  if(!a){for(const t of [.12,.88])columna(k,e,y,A+(B-A)*t-.55,A+(B-A)*t+.55,0,pisos);if(k.n)for(const t of [.4,.62])columna(k,e,y,A+(B-A)*t-.24,A+(B-A)*t+.24,0,pisos,{h0:1.4,h:.5});continue}
  for(let i=0;i<n;i++){
   const s=A+(B-A)*(i+.5)/n,x=min(a,(B-A)/n/2-.12);if(x<.15)continue
   if(o?.balcon&&est.base){columna(k,e,y,s-x,s+x,1,pisos,o);columna(k,e,y,s-x,s+x,0,1,{h0:.12,h:2.2})}
   else columna(k,e,y,s-x,s+x,0,pisos,o)
  }
 }
}
/** Edificio entero sobre su huella. vecinos: huellas pegadas igual de altas, cuyos muros medianeros no se dibujan. calle(e) cambia el estilo de una cara. */
export function* conjunto(k,r,pisos,nombre,vecinos=[],calle){
 const q=horario(r),y=min(...q.map(p=>k.altura(...p))),eje=ejeDe(q),pie=-.5,est=estilos[nombre],corto=nombre==='casas'?1.6:2.4
 for(const e of lados(q)){
  const p=desde(e,e.largo/2,.6);if(vecinos.some(v=>dentro(v,...p)))continue
  const c=calle?.(e)?estilos[calle(e)]:est,costado=abs(e.ux*eje[0]+e.uz*eje[1])>.7,L=e.largo
  // Los quiebres cortos sólo llevan ventana si cabe.
  if(L<corto)k.paño(e,0,L,y+pie,pisos*PISO+.9-pie,c.muro,k.n===2?LAD:'solid')
  else if(L<7)vestir(k,e,y,pisos,c,[[L,c.muro,1,min(1.05,L/2-.45)]],pie)
  else vestir(k,e,y,pisos,c,costado?c.costado:c.punta,pie)
  yield
 }
 k.piso(q,est.techo??'#a7a59d',()=>y+pisos*PISO+.45)
 // Cuarto de máquinas sobre la cubierta.
 if(k.n&&pisos>9){const [x,z]=centro(q),[u,w]=eje,P=(a,b)=>[x+a*u-b*w,z+a*w+b*u];if(dentro(q,...P(2.4,1.6))&&dentro(q,...P(-2.4,-1.6)))k.prisma([P(-2.4,-1.6),P(2.4,-1.6),P(2.4,1.6),P(-2.4,1.6)],y+pisos*PISO+.4,2.6,est.remate??est.muro,'#a7a59d')}
 yield
}
export function* dibujar(b,t,n,d,altura,T,mats){
 if(!celdasConjuntos.includes(t.id))return
 if(n===2&&typeof document!=='undefined'&&globalThis.window)import('./genteNovena.js').then(m=>m.iniciar()).catch(e=>console.warn('Porterías de la Novena',e))
 const mios=d[1].filter(p=>estiloDe.has(p[0])),k={...herramientas(b,altura,T),T,n},s=tools(b,altura,T,n),aqui=p=>celdaDe(centro(p))===t.id
 for(const p of mios)yield* conjunto(k,p[3],round(p[1]),estiloDe.get(p[0]),mios.filter(q=>q!==p&&q[1]>=p[1]).map(q=>q[3]),e=>p[0]===2214684175&&e.ux>.7&&'keplerBalcon')
 if(n)for(const g of porterias){const q=[en(g,-3,-g.medio+.3),en(g,-3,g.medio-.3),en(g,g.rampa,g.medio-.3),en(g,g.rampa,-g.medio+.3)];if(aqui(q))yield* piso(k,s,q,.185,'#a3a29c','paving')}
 for(const [i,p] of patios.entries()){
  if(aqui(p.base))yield* piso(k,s,p.base,.17,p.tono,p.tono[1]==='8'?'road':'paving')
  if(n)for(const [q,c] of p.zonas)if(aqui(q))yield* piso(k,s,q,.2,c,'solid')
  yield* dibujarLote(k,s,{...parqueaderos[i],pisos:[]},t.id,n===2?mats:null)
 }
}
